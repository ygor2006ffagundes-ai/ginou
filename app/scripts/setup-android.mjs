// Adds Ginou's native Android pieces to the Capacitor project. Safe to run again.
import { cpSync, readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const and = join(app, 'android');
if (!existsSync(and)) { console.error('Run `npx cap add android` first'); process.exit(1); }
const main = join(and, 'app/src/main');
const pkgDir = join(main, 'java/com/ygorfagundes/ginou');
mkdirSync(pkgDir, { recursive: true });
for (const f of readdirSync(join(app, 'native-src/android/java'))) cpSync(join(app, 'native-src/android/java', f), join(pkgDir, f));
cpSync(join(app, 'native-src/android/res'), join(main, 'res'), { recursive: true });

// manifest: permissions + receiver
const mp = join(main, 'AndroidManifest.xml');
let m = readFileSync(mp, 'utf8');
const perms = ['android.permission.POST_NOTIFICATIONS', 'android.permission.SCHEDULE_EXACT_ALARM', 'android.permission.VIBRATE', 'android.permission.POST_PROMOTED_NOTIFICATIONS',
  'android.permission.health.WRITE_EXERCISE', 'android.permission.health.WRITE_ACTIVE_CALORIES_BURNED', 'android.permission.health.WRITE_DISTANCE'];
for (const p of perms) if (!m.includes(p)) m = m.replace(/<\/manifest>\s*$/, `    <uses-permission android:name="${p}" />\n</manifest>\n`);
if (!m.includes('.RestReceiver')) m = m.replace('</application>', '        <receiver android:name=".RestReceiver" android:exported="false" />\n    </application>');
// Health Connect only grants access to apps with a screen that explains how the data is used
if (!m.includes('.HealthPrivacyActivity')) m = m.replace('</application>', `        <activity android:name=".HealthPrivacyActivity" android:exported="true" android:label="Ginou and Health Connect" android:theme="@android:style/Theme.DeviceDefault.NoActionBar">
                <intent-filter><action android:name="androidx.health.ACTION_SHOW_PERMISSIONS_RATIONALE" /></intent-filter>
            </activity>
            <activity-alias android:name="ViewHealthPermissionUsage" android:exported="true" android:targetActivity=".HealthPrivacyActivity" android:permission="android.permission.START_VIEW_PERMISSION_USAGE">
                <intent-filter>
                    <action android:name="android.intent.action.VIEW_PERMISSION_USAGE" />
                    <category android:name="android.intent.category.HEALTH_PERMISSIONS" />
                </intent-filter>
            </activity-alias>
    </application>`);
writeFileSync(mp, m);

// the same signing key for every test build, so updates install over the old app and keep your data
const gp = join(and, 'app/build.gradle');
let g = readFileSync(gp, 'utf8');
if (!g.includes('ginouDebug')) {
  g = g.replace(/android\s*\{/, `android {
    signingConfigs {
        ginouDebug {
            storeFile file('../../ginou-debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }`);
  g = g.replace(/buildTypes\s*\{/, `buildTypes {
        debug {
            signingConfig signingConfigs.ginouDebug
        }`);
}
writeFileSync(gp, g);

// app name
const sp = join(main, 'res/values/strings.xml');
if (existsSync(sp)) writeFileSync(sp, readFileSync(sp, 'utf8').replace(/<string name="app_name">[^<]*</, '<string name="app_name">Ginou<').replace(/<string name="title_activity_main">[^<]*</, '<string name="title_activity_main">Ginou<'));
console.log('Ginou Android setup done');
