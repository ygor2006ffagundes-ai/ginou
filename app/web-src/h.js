/* h.js: Apple Health / Health Connect sync (installed apps only) and cardio on the finish screen.
   One way: Ginou writes finished workouts. It never reads other health data. */
var HC=(()=>{try{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform())return C.registerPlugin?C.registerPlugin('Health'):(C.Plugins&&C.Plugins.Health)||null}catch(e){}return null})();
let HCS=null,HC_BUSY=false,HC_T=0;
const hcName=()=>HCS&&HCS.platform==='ios'?'Apple Health':'Health Connect';
function hcOn(){return !!(HC&&ST.health&&ST.health.on)}

/* cardio parts that were really done in a workout */
function cardioDone(r){const out=[];((r&&r.sections)||[]).forEach(s=>(s.exs||[]).forEach(e=>{if(!isCardio(e))return;const sec=(e.sets||[]).filter(x=>x.done&&x.sec>0).reduce((a,x)=>a+x.sec,0);let km=null;try{km=e.cx&&e.cx.dist!=null?e.cx.dist:(e.sets||[]).filter(x=>x.done).reduce((a,x)=>{const d=cSegDist(x,e);return d!=null?(a||0)+d:a},null)}catch(_){}
  if(sec>0||km>0)out.push({n:e.n,key:cProfKeyC(e.n)||'generic',sec,km:km>0?km:null})}));return out}
function liftDone(r){return ((r&&r.sections)||[]).some(s=>(s.exs||[]).some(e=>!isCardio(e)&&(e.sets||[]).some(x=>x.done)))}

/* what kind of workout the health app should show */
function hcKind(r){const c=cardioDone(r);if(c.length&&!liftDone(r)){const ks=[...new Set(c.map(x=>{if(x.key==='treadmill'||x.key==='run'){const kmh=x.km&&x.sec?x.km/(x.sec/3600):null;return /\bhik|ruck/i.test(x.n)?'hiking':/walk/i.test(x.n)||(kmh!=null&&kmh<6.5)?'walking':'running'}return({bike:'cycling',rower:'rowing',swim:'swimming',stair:'stairs',elliptical:'elliptical'})[x.key]||'cardio'}))];return ks.length===1?ks[0]:'cardio'}
  if(!liftDone(r))return({cardio:'cardio',mobility:'mobility',core:'core'})[r.type]||'strength';
  const es=[];r.sections.forEach(s=>(s.exs||[]).forEach(e=>{if(!isCardio(e)&&(e.sets||[]).some(x=>x.done))es.push(e)}));
  if(es.every(e=>e.mode==='mobility'))return'mobility';if(!c.length&&es.every(e=>cProfKeyC(e.n)==='rope'))return'rope';if(es.every(e=>e.mode==='interval'))return'hiit';if(r.type==='core')return'core';return'strength'}
/* the record as the health app gets it; null when there is no honest start and end */
function hcPayload(k){const r=ST.workoutLog[k];if(!r||!r.completed||r.type==='rest')return null;const s=startMs(r,k),m=recMins(r,k);if(!s||!(m>=1)||m>24*60)return null;const now=Date.now();let e=r.endedAt&&!r.timeOut?Date.parse(r.endedAt):s+m*60000;if(!(e>s))e=s+m*60000;if(e>now)e=now;if(s>=e)return null;
  const E=energyOf(r,k),kind=hcKind(r),o={id:'ginou-'+k,kind,title:String(r.name||'Workout').slice(0,80),start:Math.round(s),end:Math.round(e)};if(E&&E.ok&&E.active>0)o.kcal=Math.round(E.active);
  if(['running','walking','hiking','cycling','swimming','rowing'].includes(kind)){const km=cardioDone(r).reduce((a,x)=>a+(x.km||0),0);if(km>0)o.meters=Math.round(km*1000)}return o}
const hcSig=o=>JSON.stringify([o.kind,o.title,o.start,o.end,o.kcal||0,o.meters||0]);
function hcPending(from){const S=(ST.health&&ST.health.sent)||{};return Object.keys(ST.workoutLog).sort().filter(k=>k>=from&&(()=>{const o=hcPayload(k);return o&&(!S[k]||S[k].sig!==hcSig(o))})())}

async function hcStatus(){if(!HC)return null;try{HCS=await HC.status()}catch(e){HCS=null}return HCS}
async function hcSync(){if(!hcOn()||HC_BUSY)return 0;HC_BUSY=true;let n=0;const H0=ST.health;try{await hcStatus();if(!HCS||HCS.permission!=='granted'){HC_BUSY=false;hcCard();return 0}
  H0.sent=H0.sent||{};H0.err=null;
  for(const k of Object.keys(H0.sent)){if(hcPayload(k))continue;const r=ST.workoutLog[k];if(r&&r.completed&&r.type!=='rest')continue;await HC.deleteWorkout({id:'ginou-'+k});delete H0.sent[k];n++}
  for(const k of hcPending(H0.from||todayS())){const o=hcPayload(k);if(!o)continue;const rev=((H0.sent[k]&&H0.sent[k].rev)||H0.revs&&H0.revs[k]||0)+1;await HC.saveWorkout(Object.assign({rev},o));H0.sent[k]={sig:hcSig(o),rev};(H0.revs=H0.revs||{})[k]=rev;n++}
  if(n)H0.at=Date.now()}catch(e){H0.err=String(e&&e.message||e).slice(0,140)}
  HC_BUSY=false;save();hcCard();return n}
/* any change to a finished workout reaches the health app a few seconds later */
function hcSoon(ms){if(!hcOn())return;clearTimeout(HC_T);HC_T=setTimeout(hcSync,ms||4000)}
if(HC){const _hcSave=save;save=function(){const r=_hcSave.apply(this,arguments);if(!HC_BUSY)hcSoon();return r};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)hcStatus().then(()=>{hcCard();hcSoon(800)})});
  setTimeout(()=>hcStatus().then(()=>{hcCard();hcSoon(1500)}),1200)}

async function hcToggle(on){ST.health=ST.health||{sent:{}};if(!on){ST.health.on=false;save();hcCard();toast(`${hcName()} sync is off. Workouts already there stay.`);return}
  await hcStatus();if(!HCS||!HCS.available){hcCard();return}
  if(HCS.permission!=='granted'){try{HCS=await HC.requestPermission()}catch(e){HCS=null}}
  if(!HCS||HCS.permission!=='granted'){ST.health.on=false;save();hcCard();openSheet(`<div class="sh-t">Ginou needs permission</div><div class="sh-s">To save workouts, allow Ginou to write Exercise${HCS&&HCS.platform==='ios'?' (Workouts)':''} and Active calories in ${hcName()}.</div><button class="btn btn-p btn-w" style="margin-top:16px" onclick="closeSheet();HC.openSettings({})">Open ${hcName()}</button><button class="btn btn-s btn-w" style="margin-top:10px" onclick="closeSheet()">Not now</button>`);return}
  ST.health.on=true;if(!ST.health.from)ST.health.from=todayS();save();hcCard();const past=hcPending('0000').filter(k=>k<ST.health.from).length;const n=await hcSync();toast(`${hcName()} sync is on`+(n?`. ${n} workout${n===1?'':'s'} added`:''));
  if(past)openSheet(`<div class="sh-t">Add your past workouts too?</div><div class="sh-s">${past} finished workout${past===1?' has':'s have'} a start and end time and can go to ${hcName()}. New ones are added on their own.</div><button class="btn btn-p btn-w" style="margin-top:16px" onclick="closeSheet();hcPast()">Add ${past} past workout${past===1?'':'s'}</button><button class="btn btn-s btn-w" style="margin-top:10px" onclick="closeSheet()">Only new ones</button>`)}
async function hcPast(){ST.health.from='0000';save();const n=await hcSync();toast(ST.health.err?'Some workouts could not be added':`${n} past workout${n===1?'':'s'} added`)}
function hcCardHTML(){const s=HCS,on=hcOn(),nm=hcName(),h=ST.health||{};if(!s)return'';
  let sub;if(!s.available)sub=s.reason==='version'?'Needs Android 14 or newer.':`${nm} isn’t available on this device.`;
  else if(on&&s.permission!=='granted')sub=`${nm} access was turned off. Turn sync off and on again to allow it.`;
  else if(on){const n=Object.keys(h.sent||{}).length;sub=h.err?`Last sync didn’t finish. Ginou will try again.`:n?`${n} workout${n===1?'':'s'} in ${nm}${h.at?' · '+new Date(h.at).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):''}`:'Your next finished workout goes there on its own.'}
  else sub=s.platform==='ios'?'Send finished workouts, time and estimated calories to Apple Health.':'Send finished workouts, time and estimated calories to Health Connect, where apps like Samsung Health can read them.';
  const past=on&&s.permission==='granted'&&(h.from||'')>'0000'?hcPending('0000').filter(k=>k<h.from).length:0;
  return `<div class="sgroup">${nm}</div><div class="set"><div class="set-r">${ic('heart',20)}<span class="set-l">Sync workouts<div class="small" style="font-weight:500">${H(sub)}</div></span>${s.available?tg(on,'hcToggle(v)','Sync workouts with '+nm):''}</div>
   ${past?`<button class="set-r" onclick="hcPast()">${ic('plus',20)}<span class="set-l">Add ${past} past workout${past===1?'':'s'}</span>${ic('chev',16)}</button>`:''}
   ${on?`<button class="set-r" onclick="HC.openSettings({})">${ic('globe',20)}<span class="set-l">Open ${nm}</span>${ic('chev',16)}</button>`:''}</div>
   <div class="small hc-n">${on&&kcalOn()&&!bodyKg()?'Add your body weight above to include calories. ':''}Ginou only writes your workouts. Calories are estimates.</div>`}
function hcCard(){const b=document.getElementById('hc-box');if(b)b.innerHTML=hcCardHTML()}
if(HC){const _hcProf=rProfile;rProfile=function(){_hcProf();const el=$('t-profile');if(!el||document.getElementById('hc-box'))return;const b=document.createElement('div');b.id='hc-box';b.innerHTML=hcCardHTML();const kc=el.querySelector('.kc-pf');const host=kc&&kc.parentElement!==el?kc.parentElement:kc;if(host)host.after(b);else el.appendChild(b);if(!HCS)hcStatus().then(hcCard)}}

/* ---- finish screen: what you did on cardio ---- */
function cardioFinHTML(r){const c=cardioDone(r);if(!c.length)return'';const row=x=>{const kmh=x.km&&x.sec?x.km/(x.sec/3600):null;const v=[x.sec?fmtDur2(x.sec):'',x.km?distStr(x.km):'',kmh?(x.key==='bike'||x.key==='elliptical'?spdDisp(kmh)+' '+spdU():x.key==='swim'?pace100(x):x.key==='rower'?pace500({sets:[{done:true,sec:x.sec,dist:x.km}],mode:'cycle'}):paceTxt(kmh)):''].filter(Boolean);
    return `<div class="fx-cr"><span class="fx-ci">${ic('heart',17)}</span><div><b>${H(x.n)}</b><span>${v.map(H).join(' · ')}</span></div></div>`};
  return `<div class="fx-ca fx-in" style="--i:4"><div class="fx-cap">Cardio</div>${c.map(row).join('')}</div>`}
function fmtDur2(s){s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h} h ${m} min`:m?(x?`${m} min ${x} s`:`${m} min`):`${x} s`}
function pace100(x){const p=x.sec/(x.km*10);const m=Math.floor(p/60),s=Math.round(p%60);return `${m}:${String(s).padStart(2,'0')}/100m`}
/* cardio-only sessions swap the empty Reps and Volume tiles for distance and pace */
function cardioTiles(r,tile){const c=cardioDone(r);if(!c.length||liftDone(r))return null;const km=c.reduce((a,x)=>a+(x.km||0),0),sec=c.reduce((a,x)=>a+x.sec,0);const one=[...new Set(c.map(x=>x.key))].length===1?c[0].key:null;
  const t=[tile(1,'clock',fmtHM(Math.max(1,Math.round(sec/60))),'Cardio time')];if(km>0)t.push(tile(2,'target',H(distStr(km)),'Distance'));
  if(km>0&&sec>0&&one&&one!=='elliptical'){const kmh=km/(sec/3600);t.push(one==='bike'?tile(3,'bolt',H(spdDisp(kmh)+' '+spdU()),'Average speed'):tile(3,'bolt',H(one==='swim'?pace100({sec,km}):one==='rower'?pace500({sets:[{done:true,sec,dist:km}],mode:'cycle'}):paceTxt(kmh)),'Average pace'))}
  return t.join('')}

/* Weight preferences are UI state. The workout log and all calculations stay in kg. */
const validUnit = u => u === 'kg' || u === 'lb';
const unitName = u => u === 'lb' ? 'pounds' : 'kilograms';
const unitSlug = n => String(n || '').normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ');
const unitLibrary = new Map(EX_LIB.filter(x => x.id).map(x => [unitSlug(x.name), String(x.id)]));
const historyUnits = new WeakMap();

function weightKey(e, create = false) {
  const name = unitSlug(e.n);
  const c = ST.customExercises.find(x => unitSlug(x.name) === name);
  if (c) {
    if (create && !c.unitId && !c.id) c.unitId = uid('u');
    return 'custom:' + (c.unitId || c.id || name);
  }
  return unitLibrary.has(name) ? 'lib:' + unitLibrary.get(name) : 'name:' + name;
}
function logUnit(e, r) {
  if (r.completed) return historyUnits.get(e) || unit();
  const slots = ST.unitSession;
  const local = slots && slots.id === r.id && slots.cards?.['e:' + e.id];
  if (validUnit(local)) return local;
  const pref = ST.exUnit?.[weightKey(e)];
  return validUnit(pref) ? pref : unit();
}
function rememberUnit(e, r, u) {
  if (r.completed) { historyUnits.set(e, u); return; }
  const key = weightKey(e, true);
  const peers = r.sections.flatMap(s => s.exs).filter(x =>
    fieldsFor(x.mode).includes('w') && weightKey(x) === key);
  // Duplicate stations share a future preference, but never flip each other mid-session.
  if (peers.length > 1 || (ST.unitSession?.id === r.id && ST.unitSession?.cards?.['e:' + e.id])) {
    if (ST.unitSession?.id !== r.id || !ST.unitSession?.cards)
      ST.unitSession = {id:r.id, cards:{}};
    for (const x of peers) ST.unitSession.cards['e:' + x.id] = x === e ? u : logUnit(x,r);
  }
  if (!ST.exUnit || typeof ST.exUnit !== 'object' || Array.isArray(ST.exUnit)) ST.exUnit = {};
  if (u === appUnit()) delete ST.exUnit[key];
  else ST.exUnit[key] = u;
  save();
}
function resetLogUnits() {
  delete ST.exUnit;
  delete ST.unitSession;
  save();
  upd();
  toast('Exercises follow the weight setting');
}
function weightControl(e, u) {
  return `<div class="wu-switch" role="group" aria-label="Weight unit for ${H(e.n)}" data-unit="${u}">
    <span class="wu-well" aria-hidden="true"><i></i></span>
    <span class="wu-3d" aria-hidden="true"><span class="wu-ball"><i class="wu-tex"></i><b class="k">kg</b><b class="l">lb</b></span><span class="wu-glass"><i></i><i></i></span></span>
    ${['kg','lb'].map(v => `<button type="button" data-choice="${v}" aria-pressed="${v===u}"
      aria-label="${unitName(v)}">${v}</button>`).join('')}
  </div><span class="sr-only" data-w-announce role="status" aria-atomic="true"></span>`;
}
function weightAddress(k,si,ei,e) {
  return `data-wu="${H(k)}:${si}:${ei}" data-wu-id="${H(e.id)}"`;
}
function weightCaption(e,u) {
  const what = e.mode==='bw' ? 'Added weight' : e.mode==='assist' ? 'Assistance' : 'Weight';
  return what + (e.uni ? ' per side' : '') + ' in ' + unitName(u);
}
function loadText(kg, m, u) {
  return (m==='bw' ? '+' : m==='assist' ? '−' : '') + fmtW(kg,u);
}
function prevShort(s,m,u) {
  if (!s) return '—';
  return s.w == null ? weightSet(s,m,u) : (m==='bw' ? '+' : m==='assist' ? '−' : '') + toDisp(s.w,u) + ' × ' + (s.r ?? '—');
}
function weightSet(s,m,u) {
  if (!s) return '—';
  return (s.w == null ? '' : loadText(s.w,m,u) + ' × ') + (s.r ?? '—') + (s.w == null ? ' reps' : '');
}
function prevLabel(s,e,u) {
  if (!s) return 'No previous set';
  const kind = e.mode==='bw' ? ' added' : e.mode==='assist' ? ' assistance' : '';
  const w = s.w == null ? '' : toDisp(s.w,u) + ' ' + unitName(u) + kind + (e.uni?' per side':'') + ', ';
  return 'Copy previous set, ' + w + (s.r ?? 'unknown') + ' reps';
}
function weightHint(s,p,u) {
  return toDisp(p?.w ?? s.tw, u) || u;
}
function weightInput(e,s,p,u,k,si,ei,ti,guided) {
  const label = weightCaption(e,u) + ', set ' + (ti+1);
  return `<input class="${guided?'inp':'sx-i'}" inputmode="decimal" autocomplete="off"
    data-w-input="${ti}" data-input-unit="${u}" aria-label="${H(label)}"
    value="${toDisp(s.w,u)}" placeholder="${weightHint(s,p,u)}"
    oninput="setField('${k}',${si},${ei},${ti},'w',this.value,this)"
    ${guided && s.done ? 'disabled' : ''}>`;
}
function logWeightReady(k,si,ei,ti) {
  for (const root of document.querySelectorAll('[data-wu]')) {
    if (root.dataset.wu !== k+':'+si+':'+ei) continue;
    for (const input of root.querySelectorAll('[data-w-input][aria-invalid="true"]')) {
      if ((ti == null || +input.dataset.wInput === ti) && input.getClientRects().length) {
        input.reportValidity();
        return false;
      }
    }
  }
  return true;
}
/* everything about one exercise is shown in its own unit; totals across exercises stay in the app's unit */
function exerciseUnit(n) {
  const pref = ST.exUnit?.[weightKey({n})];
  return validUnit(pref) ? pref : appUnit();
}
function inExerciseUnit(n, fn) {
  const was = UNIT_CTX;
  UNIT_CTX = n ? exerciseUnit(n) : was;
  try { return fn(); } finally { UNIT_CTX = was; }
}
{ const page = oEx, sheet = daExSheet;
  oEx = function () { return inExerciseUnit(EXC && EXC.name, page); };
  daExSheet = function (name, metric) { return inExerciseUnit(name, () => sheet(name, metric)); }; }
function unitPose(g, p) {
  if (!g.style) return;
  const c = Math.max(0, Math.min(1, p));
  g._p = p;
  g.style.setProperty('--p', p.toFixed(4));
  g.style.setProperty('--s', Math.sin(Math.PI * c).toFixed(4));
  const turn = Math.PI * p, wide = Math.abs(Math.cos(turn)), edge = Math.abs(Math.sin(turn));
  g.style.setProperty('--c', wide.toFixed(4));
  g.style.setProperty('--t', edge.toFixed(4));
  g.style.setProperty('--o', (p < .5 ? edge : -edge).toFixed(4));
  g.style.setProperty('--z', p < .5 ? '3' : '1');
  g.style.setProperty('--f', (c * c * (1.9 - .9 * c)).toFixed(4));
}
function unitRest(g) {
  g._p = g._run = null;
  for (const v of ['--p','--s','--f','--c','--t','--o','--z']) g.style?.removeProperty(v);
}
/* a light spring from wherever the ball is now to its new side; a new tap or drag can interrupt it */
function unitRoll(g) {
  const to = g.dataset.unit === 'lb' ? 1 : 0;
  let p = g._p ?? 1 - to, v = 0, last = 0;
  if (RM() || typeof performance === 'undefined' || !g.style) return unitRest(g);
  const run = g._run = {};
  unitPose(g, p);
  const step = t => {
    if (g._run !== run) return;
    let dt = Math.min(.05, last ? (t - last) / 1000 : 1 / 60);
    last = t;
    for (; dt > 0; dt -= .004) { const h = Math.min(dt, .004); v += ((to - p) * 150 - v * 18) * h; p += v * h; }
    if (!g.isConnected || (Math.abs(to - p) < .002 && Math.abs(v) < .02)) return unitRest(g);
    unitPose(g, p);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function applyLogUnit(control, u) {
  const host = control.closest('[data-wu]');
  if (!host?.isConnected || !validUnit(u)) return;
  const [k,si,ei] = host.dataset.wu.split(':');
  const r = ST.workoutLog[k], e = r?.sections[si]?.exs[ei];
  if (!e || String(e.id ?? '') !== host.dataset.wuId || !fieldsFor(e.mode).includes('w')) return;
  if (u === logUnit(e,r) || !logWeightReady(k,si,ei)) return;
  rememberUnit(e,r,u);
  const prev = prevSets(e.n,k)?.sets || [];
  // Update the open card, guided overlay and detail log without replacing the focused button.
  for (const root of document.querySelectorAll('[data-wu]')) {
    if (root.dataset.wu !== host.dataset.wu || root.dataset.wuId !== host.dataset.wuId) continue;
    for (const group of root.querySelectorAll('.wu-switch')) {
      group.dataset.unit = u;
      unitRoll(group);
      for (const btn of group.querySelectorAll('[data-choice]'))
        btn.setAttribute('aria-pressed', String(btn.dataset.choice === u));
    }
    for (const el of root.querySelectorAll('[data-w-label]'))
      el.textContent = fLabel('w',e.mode,u);
    for (const input of root.querySelectorAll('[data-w-input]')) {
      const i = Number(input.dataset.wInput), s = e.sets[i];
      if (!s) continue;
      input.dataset.inputUnit = u;
      input.value = toDisp(s.w,u);
      if (!RM() && input.animate) input.animate([{opacity:.15,transform:'translateY('+(u==='lb'?6:-6)+'px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'});
      input.placeholder = weightHint(s,prev[i],u);
      input.setAttribute('aria-label',weightCaption(e,u)+', set '+(i+1));
      input.setCustomValidity('');
      input.removeAttribute('aria-invalid');
    }
    for (const el of root.querySelectorAll('[data-w-prev]')) {
      const p = prev[el.dataset.wPrev];
      el.textContent = prevShort(p,e.mode,u);
      el.setAttribute('aria-label',prevLabel(p,e,u));
    }
    for (const el of root.querySelectorAll('[data-w-target]'))
      el.textContent = loadText(e.sets[el.dataset.wTarget].tw,e.mode,u);
    for (const el of root.querySelectorAll('[data-w-legacy]'))
      el.textContent = legacyTxt(e,u);
    const summary = root.closest('.xc')?.querySelector('.xc-s');
    if (summary) summary.textContent = xcSummary(e,r) || e.s;
  }
  if (host.closest?.('#o-ex')) setTimeout(() => { if (!host.contains(document.activeElement) || !document.activeElement.matches('input')) lxRe(); }, 260);
  const announcement = host.querySelector('[data-w-announce]');
  if (announcement) announcement.textContent = e.n + ', weights in ' + unitName(u);
  const t = ST.timer;
  if (t && t.k===k && +t.si===+si && +t.ei===+ei) {
    for (const el of document.querySelectorAll('.rk-did')) el.innerHTML = rcDid(t);
  }
}

(() => {
  let gesture = null, suppress = null;
  function end(ev) {
    const g = gesture;
    if (!g || ev.pointerId !== g.id) return;
    gesture = null;
    const dx = ev.clientX - g.x, dy = ev.clientY - g.y;
    if (g.drag) setTimeout(() => { if (g.control._p != null && !g.control._run) unitRoll(g.control); }, 0);
    if (ev.type !== 'pointerup' || g.vertical || g.moved || Math.hypot(dx,dy) >= 9) {
      suppress = g.control;
      if (ev.type === 'pointerup' && !g.vertical && Math.abs(dx) >= 18 && Math.abs(dx) > Math.abs(dy)*1.5)
        applyLogUnit(g.control,dx>0 ? 'lb' : 'kg');
    }
  }
  document.addEventListener('pointerdown',ev => {
    suppress = null;
    if (gesture) { gesture.vertical = true; return; }
    const btn = ev.target.closest?.('.wu-switch button');
    if (!btn || !ev.isPrimary || ev.button !== 0) return;
    gesture = {id:ev.pointerId,x:ev.clientX,y:ev.clientY,control:btn.parentElement};
    if (btn.setPointerCapture && !btn.hasPointerCapture?.(ev.pointerId)) {
      try { btn.setPointerCapture(ev.pointerId); } catch { gesture = null; }
    }
  },{passive:true});
  document.addEventListener('pointermove',ev => {
    const g = gesture;
    if (!g || g.id !== ev.pointerId) return;
    const dx = Math.abs(ev.clientX-g.x), dy = Math.abs(ev.clientY-g.y);
    if (Math.hypot(dx,dy)>=9) g.moved = true;
    if (dy>=8 && dy>=dx && !g.drag) g.vertical = true;
    if (!g.vertical && (g.drag || (dx>=5 && dx>dy))) {
      g.drag = true;
      const from = g.control.dataset.unit === 'lb' ? 1 : 0;
      g.control._run = null;
      unitPose(g.control, Math.max(0, Math.min(1, from + (ev.clientX-g.x)/48)));
    }
  },{passive:true});
  for (const type of ['pointerup','pointercancel','lostpointercapture'])
    document.addEventListener(type,end,{passive:true});
  window.addEventListener('blur',() => { gesture = null; suppress = null; });
  document.addEventListener('click',ev => {
    const btn = ev.target.closest?.('.wu-switch button');
    if (!btn) return;
    if (suppress === btn.parentElement && ev.detail !== 0) {
      suppress = null;
      ev.preventDefault();
      return;
    }
    applyLogUnit(btn.parentElement,btn.dataset.choice);
  });
  document.addEventListener('keydown',ev => {
    const btn = ev.target.closest?.('.wu-switch button');
    if (!btn || ev.altKey || ev.metaKey || ev.ctrlKey) return;
    const u = {ArrowLeft:'kg',Home:'kg',ArrowRight:'lb',End:'lb'}[ev.key];
    if (!validUnit(u)) return;
    ev.preventDefault();
    const group = btn.parentElement;
    applyLogUnit(group,u);
    if (group.dataset.unit === u) group.querySelector('[data-choice="'+u+'"]').focus({preventScroll:true});
  });
})();
