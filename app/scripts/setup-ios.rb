# Adds Ginou's native iPhone pieces to the Capacitor Xcode project. Safe to run again.
#  - RestTimerPlugin + MainViewController in the App target
#  - RestWidget extension (Live Activity, Dynamic Island, Home Screen widget), embedded in the app
#  - shared rest engine + Lock Screen button intents in both targets
#  - HealthPlugin + the HealthKit capability (Apple Health)
#  - NSSupportsLiveActivities, scene life cycle (iOS 27), iOS 17 minimum, app icon and splash
require 'xcodeproj'
require 'fileutils'

ROOT = File.expand_path('..', __dir__)
SRC = File.join(ROOT, 'native-src/ios')
IOS = File.join(ROOT, 'ios/App')
APP_ID = 'com.ygorfagundes.ginou'

abort('Run `npx cap add ios` first') unless File.exist?(File.join(IOS, 'App.xcodeproj'))

# 1. copy sources (native-src is the single source of truth)
{ 'App' => 'App', 'Shared' => 'Shared', 'RestWidget' => 'RestWidget' }.each do |from, to|
  FileUtils.mkdir_p(File.join(IOS, to))
  Dir[File.join(SRC, from, '*')].each { |f| FileUtils.cp(f, File.join(IOS, to)) }
end

proj = Xcodeproj::Project.open(File.join(IOS, 'App.xcodeproj'))
app = proj.targets.find { |t| t.name == 'App' } or abort('App target missing')

def group_for(proj, name)
  proj.main_group.children.find { |g| g.respond_to?(:path) && g.path == name } ||
    proj.main_group.new_group(name, name)
end

def ensure_ref(group, file)
  group.files.find { |r| r.path == file } || group.new_reference(file)
end

def ensure_in_sources(target, ref)
  return if target.source_build_phase.files_references.include?(ref)
  target.source_build_phase.add_file_reference(ref)
end

# iOS 17 is the lowest supported version (newer Xcode drops 14; Lock Screen buttons need 17)
MIN_IOS = '17.0'
proj.build_configurations.each { |c| c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = MIN_IOS }
app.build_configurations.each { |c| c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = MIN_IOS }

# 2. widget extension target
widget = proj.targets.find { |t| t.name == 'RestWidget' }
unless widget
  widget = proj.new_target(:app_extension, 'RestWidget', :ios, '16.2', nil, :swift)
end
widget.build_configurations.each do |c|
  s = c.build_settings
  s['PRODUCT_BUNDLE_IDENTIFIER'] = "#{APP_ID}.RestWidget"
  s['PRODUCT_NAME'] = '$(TARGET_NAME)'
  s['INFOPLIST_FILE'] = 'RestWidget/Info.plist'
  s['GENERATE_INFOPLIST_FILE'] = 'NO'
  s['SWIFT_VERSION'] = '5.0'
  s['TARGETED_DEVICE_FAMILY'] = '1,2'
  s['IPHONEOS_DEPLOYMENT_TARGET'] = MIN_IOS
  s['CODE_SIGN_STYLE'] = 'Automatic'
  s['SKIP_INSTALL'] = 'YES'
  s['APPLICATION_EXTENSION_API_ONLY'] = 'YES'
  s['LD_RUNPATH_SEARCH_PATHS'] = ['$(inherited)', '@executable_path/Frameworks', '@executable_path/../../Frameworks']
  s['MARKETING_VERSION'] = '1.0'
  s['CURRENT_PROJECT_VERSION'] = '1'
  s['SWIFT_EMIT_LOC_STRINGS'] = 'YES'
end
widget.add_system_frameworks(%w[WidgetKit SwiftUI ActivityKit AppIntents]) rescue nil

# keep the app's version numbers in step with the extension
app.build_configurations.each do |c|
  c.build_settings['MARKETING_VERSION'] ||= '1.0'
  c.build_settings['CURRENT_PROJECT_VERSION'] ||= '1'
  c.build_settings['MARKETING_VERSION'] = '1.0'
  c.build_settings['CURRENT_PROJECT_VERSION'] = '1'
end

# 3. files and target membership
app_group = proj.main_group.children.find { |g| g.respond_to?(:path) && g.path == 'App' } || group_for(proj, 'App')
%w[RestTimerPlugin.swift HealthPlugin.swift MainViewController.swift SceneDelegate.swift].each { |f| ensure_in_sources(app, ensure_ref(app_group, f)) }

# Apple Health: capability + framework
ensure_ref(app_group, 'App.entitlements')
app.build_configurations.each { |c| c.build_settings['CODE_SIGN_ENTITLEMENTS'] = 'App/App.entitlements' }
unless app.frameworks_build_phase.files_references.any? { |r| r.path.to_s.include?('HealthKit') }
  app.add_system_framework('HealthKit')
end

shared = group_for(proj, 'Shared')
%w[RestShared.swift RestIntents.swift].each do |f|
  ref = ensure_ref(shared, f)
  ensure_in_sources(app, ref)
  ensure_in_sources(widget, ref)
end

wg = group_for(proj, 'RestWidget')
%w[RestLiveActivity.swift GinouWidgets.swift].each { |f| ensure_in_sources(widget, ensure_ref(wg, f)) }
ensure_ref(wg, 'Info.plist')

# 4. embed the extension in the app
embed = app.copy_files_build_phases.find { |p| p.name == 'Embed Foundation Extensions' } ||
        app.new_copy_files_build_phase('Embed Foundation Extensions')
embed.symbol_dst_subfolder_spec = :plug_ins
unless embed.files_references.include?(widget.product_reference)
  bf = embed.add_file_reference(widget.product_reference, true)
  bf.settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }
end
app.add_dependency(widget) unless app.dependencies.any? { |d| d.target == widget }

proj.save

# 5. Info.plist: Live Activities on, app name
plist_path = File.join(IOS, 'App/Info.plist')
plist = Xcodeproj::Plist.read_from_path(plist_path)
plist['NSSupportsLiveActivities'] = true
plist['CFBundleDisplayName'] = 'Ginou'
plist['NSHealthUpdateUsageDescription'] = 'Ginou saves the workouts you finish, with their time, estimated calories and distance, to Apple Health.'
plist['NSHealthShareUsageDescription'] = 'Ginou does not read your health data. It only saves your own workouts.'
# scene-based life cycle (required from iOS 27)
plist['UIApplicationSceneManifest'] = {
  'UIApplicationSupportsMultipleScenes' => false,
  'UISceneConfigurations' => {
    'UIWindowSceneSessionRoleApplication' => [{
      'UISceneConfigurationName' => 'Default Configuration',
      'UISceneDelegateClassName' => '$(PRODUCT_MODULE_NAME).SceneDelegate',
      'UISceneStoryboardFile' => 'Main'
    }]
  }
}
Xcodeproj::Plist.write_to_path(plist, plist_path)

# 6. use MainViewController (registers RestTimerPlugin)
sb = File.join(IOS, 'App/Base.lproj/Main.storyboard')
if File.exist?(sb)
  t = File.read(sb)
  t = t.gsub(/customClass="CAPBridgeViewController" customModule="Capacitor"/,
             'customClass="MainViewController" customModule="App" customModuleProvider="target"')
  File.write(sb, t)
end

# 7. icon and splash
res = File.join(ROOT, 'resources')
icon_dir = File.join(IOS, 'App/Assets.xcassets/AppIcon.appiconset')
if Dir.exist?(icon_dir) && File.exist?(File.join(res, 'icon-1024.png'))
  Dir[File.join(icon_dir, '*.png')].each { |f| FileUtils.cp(File.join(res, 'icon-1024.png'), f) }
end
splash_dir = File.join(IOS, 'App/Assets.xcassets/Splash.imageset')
if Dir.exist?(splash_dir) && File.exist?(File.join(res, 'splash-2732.png'))
  Dir[File.join(splash_dir, '*.png')].each { |f| FileUtils.cp(File.join(res, 'splash-2732.png'), f) }
end

puts 'Ginou iOS setup done'
