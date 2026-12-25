// Runs on an Android emulator in GitHub Actions: drives the real Ginou app (WebView via Chrome DevTools)
// and checks the system notification with adb. Each check prints PASS/FAIL.
import { execSync } from 'node:child_process';
const PKG = 'com.ygorfagundes.ginou';
const sh = c => execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const T = (n, ok, x) => { console.log((ok ? 'PASS' : 'FAIL') + ' - ' + n + (x !== undefined ? ' (' + String(typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 300) + ')' : '')); ok ? pass++ : fail++; };
const notif = () => { let d = ''; try { d = sh('adb shell dumpsys notification --noredact'); } catch (e) { return ''; } const i = d.indexOf('pkg=' + PKG); return i < 0 ? '' : d.slice(i, i + 6000); };
const until = async (fn, ms = 8000) => { const t = Date.now(); let v; while (Date.now() - t < ms) { v = fn(); if (v) return v; await sleep(400); } return v; };

async function connect() {
  let sock = null;
  for (let i = 0; i < 40 && !sock; i++) {
    const m = sh('adb shell cat /proc/net/unix').match(/@?(webview_devtools_remote_\d+|chrome_devtools_remote)/);
    if (m) sock = m[1]; else await sleep(1000);
  }
  console.log('devtools socket:', sock);
  if (!sock) throw new Error('No WebView devtools socket (is web debugging on?)');
  sh(`adb forward tcp:9222 localabstract:${sock}`);
  let page = null;
  for (let i = 0; i < 30 && !page; i++) {
    try { const list = await (await fetch('http://127.0.0.1:9222/json/list')).json(); page = list.find(x => x.type === 'page' && x.webSocketDebuggerUrl); if (!page) console.log('targets:', JSON.stringify(list).slice(0, 300)); } catch (e) { console.log('json/list:', e.message); }
    if (!page) await sleep(1000);
  }
  if (!page) throw new Error('Could not reach the Ginou WebView');
  console.log('page:', page.url);
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const wait = new Map();
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } };
  const send = (method, params) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const p = {
    async evaluate(fn, arg) {
      const expr = `(${fn.toString()})(${arg === undefined ? '' : JSON.stringify(arg)})`;
      const m = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      if (m.result && m.result.exceptionDetails) throw new Error('page error: ' + JSON.stringify(m.result.exceptionDetails).slice(0, 400));
      return m.result && m.result.result ? m.result.result.value : undefined;
    },
    async waitForFunction(fn, _a, o) { const t = Date.now(); while (Date.now() - t < (o && o.timeout || 30000)) { try { if (await p.evaluate(fn)) return; } catch (e) {} await sleep(500); } throw new Error('timeout waiting for app'); }
  };
  return { b: { close: async () => ws.close() }, p };
}

sh(`adb shell pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
try { sh(`adb shell appops set ${PKG} SCHEDULE_EXACT_ALARM allow`); } catch (e) {}
sh(`adb shell am start -W -n ${PKG}/.MainActivity`);
await sleep(6000);
const { b, p } = await connect();
await p.waitForFunction(() => typeof ST !== 'undefined' && typeof restStart === 'function', null, { timeout: 30000 });

let r = await p.evaluate(() => ({ nat: !!NAT, sw: !!(navigator.serviceWorker && navigator.serviceWorker.controller) }));
T('app runs Ginou with the native rest timer bridge', r.nat && !r.sw, r);
r = await p.evaluate(async () => await NAT.status());
T('plugin reports Android status', r && r.platform === 'android' && r.notifications === 'granted', r);

await p.evaluate(() => { sessionStorage.setItem('ginou-splash', '1'); ST.setup = { done: true }; document.querySelectorAll('.wel,#wel').forEach(e => e.remove()); const t = todayS(); ST.workoutLog[t] = recFromDay(getProg('ppl'), 0); save(); startSession(t); const e = gx(t, 0, 0); e.sets[0].r = 8; e.sets[0].w = 40; toggleSet(t, 0, 0, 0); });
let n = await until(() => { const x = notif(); return /Resting · Chest press/.test(x) ? x : ''; });
T('Lock Screen notification: exercise, sets and next set', /Resting · Chest press/.test(n) && /Set 1 of 4 done/.test(n) && /Next: set 2 of 4/.test(n), n.slice(0, 600));
console.log('--- notification extras ---\n' + (n.match(/extras=\{[\s\S]*?\n\s*\}/) || [n.slice(0, 3000)])[0]);
T('notification counts down by itself (chronometer)', /chronometerCountDown\W+(Boolean\W+)?true/i.test(n) && /showChronometer\W+(Boolean\W+)?true/i.test(n));
T('notification is ongoing and public on the Lock Screen', /ONGOING_EVENT|flags=0x[0-9a-f]*2/.test(n) && /vis=PUBLIC/.test(n));
T('buttons: −15, +15, Skip', /"−15"/.test(n) && /"\+15"/.test(n) && /"Skip"/.test(n), (n.match(/actions=\{[\s\S]{0,400}/) || [''])[0]);
T('asks to be promoted to a Live Update (Android 16 status bar chip)', /requestPromotedOngoing\W+(Boolean\W+)?true/i.test(n));
const alarms = sh('adb shell dumpsys alarm');
T('end-of-rest alarm scheduled', alarms.includes(PKG) && /REST_END/.test(alarms));

// a slow emulator can need minutes to find the button: make sure the rest can't run out meanwhile
await p.evaluate(() => restAdj(900)); await sleep(1500);
const end0 = await p.evaluate(() => ST.timer.end);
// tap +15 in the notification shade, like a person would
sh('adb shell cmd statusbar expand-notifications'); await sleep(3000);
let tapped = false;
for (let i = 0; i < 4 && !tapped; i++) {
  if (i === 2) { sh('adb shell cmd statusbar collapse'); await sleep(1000); sh('adb shell cmd statusbar expand-notifications'); await sleep(3000); }
  let ui = '';
  for (const cmd of ['uiautomator dump --compressed /sdcard/ui.xml', 'uiautomator dump /sdcard/ui.xml']) {
    try { const out = sh(`adb shell ${cmd} 2>&1 || true`); ui = sh('adb shell cat /sdcard/ui.xml 2>/dev/null || true'); if (ui.includes('<node')) break; console.log('ui dump:', out.trim().slice(0, 200)); } catch (e) { console.log('ui dump failed:', String(e.stderr || e.message).slice(0, 200)); }
    await sleep(1000);
  }
  const m = ui.match(/text="\+15"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/) || ui.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"[^>]*text="\+15"/);
  if (m) { const [x1, y1, x2, y2] = m.slice(1).map(Number); sh(`adb shell input tap ${(x1 + x2) >> 1} ${(y1 + y2) >> 1}`); tapped = true; }
  else {
    console.log('ui texts:', [...ui.matchAll(/text="([^"]+)"[^>]*bounds="([^"]+)"/g)].map(x => x[1] + ' ' + x[2]).join(' | ').slice(0, 1500));
    // expand our notification (actions can be hidden while collapsed): swipe down on its title
    const t = ui.match(/text="Resting · Chest press"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
    if (t) { const [x1, y1, x2, y2] = t.slice(1).map(Number); sh(`adb shell input swipe ${(x1 + x2) >> 1} ${y1} ${(x1 + x2) >> 1} ${y2 + 400} 300`); }
    await sleep(1500);
  }
}
// uiautomator can't read the shade while the countdown text changes every second ("could not get idle state").
// Then send exactly what the button sends: the same receiver and action its PendingIntent targets.
let how = 'tapped in the shade';
if (!tapped) {
  how = 'sent the button\'s own action (shade could not be read)';
  const out = sh(`adb shell "su 0 am broadcast -n ${PKG}/.RestReceiver -a ${PKG}.REST_ADD" 2>&1 || true`);
  console.log(out.trim().slice(0, 300)); tapped = /Broadcast completed/.test(out);
}
T('+15 button reached: ' + how, tapped);
await sleep(2000);
sh('adb shell cmd statusbar collapse');
r = await p.evaluate(() => ST.timer && ST.timer.end);
T('+15 tapped in the notification updates the workout in the app', r - end0 >= 14000 && r - end0 <= 16000, r - end0);

await p.evaluate(() => restToggle());
n = await until(() => { const x = notif(); return /Paused · Chest press/.test(x) ? x : ''; });
T('pause in the app shows Paused with Resume on the Lock Screen', /Paused · Chest press/.test(n) && /"Resume"/.test(n));
await p.evaluate(() => restToggle());

await p.evaluate(() => restSkip());
n = await until(() => !/ginou/.test(notif().slice(0, 200)) || !/Resting|Paused|Ready/.test(notif()) ? 'gone' : '');
T('skip in the app removes the notification', n === 'gone');

// rest ends while Ginou is in the background
await p.evaluate(() => { restStart(6); });
await sleep(800);
sh('adb shell input keyevent KEYCODE_HOME');
n = await until(() => { const x = notif(); return /Ready for your next set/.test(x) ? x : ''; }, 20000);
T('rest ending in the background shows “Ready for your next set”', /Ready for your next set/.test(n), n.slice(0, 400));
T('the ready alert uses the sound channel', /rest_done\b/.test(n) || /channel=rest_done[^_]/.test(n), (n.match(/channel=[^\s,]*/) || [''])[0]);
sh(`adb shell am start -n ${PKG}/.MainActivity`); await sleep(2500);
r = await p.evaluate(() => ({ st: restState(), card: !!document.querySelector('.rc.ready, #rmini.show .rm-b.ready') }));
T('back in the app, the rest card shows Ready', r.st === 'ready', r);

// Health Connect: save, edit and delete a workout in the phone's real health store
r = await p.evaluate(async () => await HC.status());
T('Health Connect is available and off until you allow it', r && r.available === true && r.permission !== 'granted', r);
for (const x of ['WRITE_EXERCISE', 'WRITE_ACTIVE_CALORIES_BURNED', 'WRITE_DISTANCE']) sh(`adb shell pm grant ${PKG} android.permission.health.${x}`);
r = await p.evaluate(async () => await HC.status());
T('Health Connect permission is seen', r.permission === 'granted' && r.calories && r.distance, r);
r = await p.evaluate(async () => {
  const k = addD(todayS(), -1), e = newEx('Outdoor run', '20 min'), s = new Date(k + 'T08:00:00').getTime();
  e.sets = [Object.assign(blankSet(e), { sec: 1800, done: true, man: 1, at: new Date(s + 1800000).toISOString() })]; e.cx = { dist: 5 }; e.cdone = true;
  ST.profile.wkg = 80; ST.workoutLog = { [k]: { name: 'Test run', type: 'cardio', started: true, completed: true, startedAt: new Date(s).toISOString(), endedAt: new Date(s + 1800000).toISOString(), sections: [{ label: 'Main', exs: [e] }] } }; energyStore(k);
  ST.health = { on: true, from: '0000', sent: {} }; save(); clearTimeout(HC_T); const n = await hcSync(); const c = await HC.check({ id: 'ginou-' + k });
  return { k, s, n, err: ST.health.err, c };
});
T('finished workout is saved to Health Connect', r.n === 1 && !r.err && r.c.found === 1 && r.c.title === 'Test run' && r.c.start === r.s && r.c.end === r.s + 1800000, r);
r = await p.evaluate(async k => { ST.workoutLog[k].name = 'Evening run'; save(); clearTimeout(HC_T); await hcSync(); return { err: ST.health.err, c: await HC.check({ id: 'ginou-' + k }) }; }, r.k);
T('editing it updates the same entry', !r.err && r.c.found === 1 && r.c.title === 'Evening run' && r.c.rev === 2, r);
r = await p.evaluate(async () => { const k = Object.keys(ST.workoutLog)[0]; ST.workoutLog = {}; save(); clearTimeout(HC_T); await hcSync(); return { err: ST.health.err, c: await HC.check({ id: 'ginou-' + k }) }; });
T('deleting it removes the entry', !r.err && r.c.found === 0, r);
r = sh(`adb shell cmd package query-activities -a android.intent.action.VIEW_PERMISSION_USAGE -c android.intent.category.HEALTH_PERMISSIONS`);
T('the health privacy screen is registered', r.includes(PKG), r.slice(0, 200));

console.log(`\n${pass} pass, ${fail} fail`);
await b.close().catch(() => {});
process.exit(fail ? 1 : 0);
