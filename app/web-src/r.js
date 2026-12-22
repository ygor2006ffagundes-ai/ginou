
/* ================= REST TIMER 2: one shared timer, rest card, floating pill, notifications ================= */
/* ST.timer = {id,end,dur,paused,left,fired,k,si,ei,ti,readyAt}. The end timestamp is the source of truth,
   so the countdown stays right after the app is hidden, frozen, refreshed or reopened. */
I.mail=I.mail||'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>';
I.bolt=I.bolt||'<path d="M13 3 5 13h6l-1 8 8-10h-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
const RS_DEF={restStep:15,restSound:true,restHaptic:true,restWake:false,restNotif:false};
function rset(n){const v=ST.settings[n];return v===undefined?RS_DEF[n]:v}
function restStep(){const s=+rset('restStep');return[10,15,30].indexOf(s)>=0?s:15}
function exRestFor(e){if(e&&e.rest)return e.rest;const m=ST.exRest||{};const v=e&&m[String(e.n||'').toLowerCase()];return v||ST.settings.rest||90}
let RC_N=0,RC_SEEN={},RC_PREV=null,RC_FINAL=false,RS_REV_SEEN=0;

function restLeft(){const T=ST.timer;if(!T)return 0;if(T.paused)return Math.max(0,Math.round(T.left));return Math.max(0,Math.ceil((T.end-Date.now())/1000))}
function restState(){const T=ST.timer;if(!T)return null;if(T.paused)return'paused';return restLeft()>0?'resting':'ready'}
function restChange(){ST.restRev=(ST.restRev||0)+1;save();restSyncOut();restRenderAll()}

function restStart(sec){const c=JUST&&JUST.t&&Date.now()-JUST.t<3000&&ST.workoutLog[JUST.k]?Object.assign({},JUST):{};
  sec=Math.max(5,Math.min(900,Math.round(sec||90)));
  if(c.k==null&&SESS&&ST.workoutLog[SESS]){let best=null;ST.workoutLog[SESS].sections.forEach((s,si)=>s.exs.forEach((e,ei)=>(e.sets||[]).forEach((x,ti)=>{if(x.done&&x.at&&(!best||x.at>best.at))best={at:x.at,k:SESS,si,ei,ti}})));if(best)Object.assign(c,best)}
  ST.timer={id:'r'+Date.now().toString(36)+(++RC_N),end:Date.now()+sec*1000,dur:sec,paused:false,left:sec,fired:false,k:c.k||SESS||null,si:c.si,ei:c.ei,ti:c.ti};
  RC_FINAL=false;restChange();wakeSync()}
function restAdj(d){const T=ST.timer;if(!T)return;const now=Date.now();
  if(T.paused){T.left=Math.max(0,restLeft()+d);if(d>0)T.dur=Math.max(T.dur,T.left)}
  else if(restLeft()===0){if(d<=0)return;T.end=now+d*1000;T.dur=d;T.fired=false;T.readyAt=null}
  else{T.end=Math.max(now,T.end+d*1000);T.dur=Math.max(restLeft(),T.dur+d,1)}
  if(!T.paused&&restLeft()===0){T.fired=false}
  RC_BUMP=d;restChange()}
let RC_BUMP=0;
function restToggle(){const T=ST.timer;if(!T)return;if(restState()==='ready')return;if(T.paused){T.end=Date.now()+T.left*1000;T.paused=false}else{T.left=restLeft();T.paused=true}restChange()}
function restSkip(){ST.timer=null;RC_FINAL=false;restChange();notifClose();wakeSync()}
function renderTimer(){restRenderAll()}

/* what this rest is for: exercise, set count, what comes next */
function restCtx(){const T=ST.timer;const r=T&&T.k&&ST.workoutLog[T.k];if(!r)return{ex:'Rest',set:'',next:''};
  const e=r.sections[T.si]&&r.sections[T.si].exs[T.ei];const ex=e?e.n:'Rest';const set=e&&T.ti!=null?`Set ${T.ti+1} of ${e.sets.length} done`:'';
  const L=gSets(r);const i=L.findIndex(p=>p.si===T.si&&p.ei===T.ei&&p.ti===T.ti);const open=p=>!r.sections[p.si].exs[p.ei].sets[p.ti].done;
  const nx=L.slice(i+1).find(open)||L.find(open);let next='Last set done. Finish when you’re ready.';
  if(nx){const ne=r.sections[nx.si].exs[nx.ei];next=nx.si===T.si&&nx.ei===T.ei?`Next: set ${nx.ti+1} of ${ne.sets.length}`:`Next: ${ne.n} · set ${nx.ti+1} of ${ne.sets.length}`}
  return{ex,set,next}}

const RING=2*Math.PI*44;
function restPct(){const T=ST.timer;if(!T)return 0;return Math.max(0,Math.min(1,restLeft()/(T.dur||1)))}
function restDigits(l){return fmtClock(l)}

/* the full rest card. where: 's' session footer, 'g' guided mode, 'sh' expanded sheet */
function restCompact(where){where=where||'s';const T=ST.timer;const st=restState(),l=restLeft(),c=restCtx(),step=restStep(),P=2*Math.PI*15;const fin=st==='resting'&&l<=5;
  const key=T.id+'c'+where,enter=!RC_SEEN[key];RC_SEEN[key]=1;
  return `<div class="rc rcc ${st} ${fin?'final':''} ${enter&&!RM()?'enter':''}" data-rc="${where}" role="timer" aria-label="Rest timer">
  <button class="rcc-main" onclick="${where==='g'?'restOpen()':'ST.settings.restBig=true;save();restRenderAll()'}" aria-label="Show the full rest timer"><svg class="rcc-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="rc-tr"/><circle cx="18" cy="18" r="15" class="rc-pr" data-rs="ring" data-c="${P.toFixed(2)}" stroke-dasharray="${P.toFixed(2)}" stroke-dashoffset="${(P*(1-restPct())).toFixed(2)}"/></svg>
  <span class="rcc-tx"><b data-rs="t">${st==='ready'?'Ready':restDigits(l)}</b><span>${st==='ready'?'Next set':st==='paused'?'Paused':H(c.ex==='Rest'?'Rest':c.ex)}</span></span></button>
  <div class="rcc-ctl">${st==='ready'?`<button class="cap-b" onclick="restAdj(${step})" aria-label="Add ${step} seconds">+${step}</button><button class="cap-b solid" onclick="restSkip()">Done</button>`
   :`<button class="cap-b" onclick="restAdj(-${step})" aria-label="${step} seconds less">−${step}</button><button class="cap-b" onclick="restAdj(${step})" aria-label="${step} seconds more">+${step}</button><button class="cap-b ic" onclick="restToggle()" aria-label="${T.paused?'Resume':'Pause'}">${T.paused?ic('play',15,'fill'):ic('pause',15)}</button><button class="cap-b solid" onclick="restSkip()" aria-label="Skip rest">Skip</button>`}</div></div>`}
function restCard(where){const T=ST.timer;if(!T)return'';if(where==='g'||(where==='s'&&!ST.settings.restBig))return restCompact(where);const st=restState(),l=restLeft(),c=restCtx(),step=restStep();
  const key=T.id+where,enter=!RC_SEEN[key];RC_SEEN[key]=1;const fin=st==='resting'&&l<=5;
  const lab={resting:'Resting',paused:'Paused',ready:'Ready'}[st];
  return `<div class="rc ${st} ${fin?'final':''} ${enter&&!RM()?'enter':''}" data-rc="${where}" role="timer" aria-label="Rest timer">
  <div class="rc-top"><span class="rc-st" data-rs="st"><i class="rc-dot"></i>${lab}</span>${where==='s'?`<button class="rc-min" onclick="ST.settings.restBig=false;save();restRenderAll()" aria-label="Make the rest timer smaller">${ic('down',16)}</button>`:''}${c.ex!=='Rest'?`<span class="rc-ex">${H(c.ex)}</span>`:''}</div>
  <div class="rc-mid"><div class="rc-txt"><div class="rc-t${st==='ready'?' rdy':''}" data-rs="t" aria-live="off">${st==='ready'?'Ready for your next set':restDigits(l)}</div>
  <div class="rc-sub" data-rs="sub">${st==='ready'?'Take a breath, then go.':H(c.set)}</div><div class="rc-nx">${H(c.next)}</div></div>
  <svg class="rc-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="rc-tr"/><circle cx="50" cy="50" r="44" class="rc-pr" data-rs="ring" stroke-dasharray="${RING.toFixed(1)}" stroke-dashoffset="${(RING*(1-restPct())).toFixed(1)}"/></svg>
  <span class="rc-ok" aria-hidden="true">${ic('check',30)}</span></div>
  <div class="rc-ctl">${st==='ready'
   ?`<button class="cap-b" onclick="restAdj(${step})" aria-label="Add ${step} seconds">+${step} s</button><button class="cap-b solid" onclick="restSkip()">Dismiss</button>`
   :`<button class="cap-b" onclick="restAdj(-${step})" aria-label="${step} seconds less">−${step}</button><button class="cap-b" onclick="restAdj(${step})" aria-label="${step} seconds more">+${step}</button><button class="cap-b" onclick="restToggle()" aria-label="${T.paused?'Resume':'Pause'}">${T.paused?ic('play',16,'fill'):ic('pause',16)}<span>${T.paused?'Resume':'Pause'}</span></button><button class="cap-b solid" onclick="restSkip()" aria-label="Skip rest">Skip</button>`}
  ${where==='sh'&&T.k&&ST.workoutLog[T.k]?`<button class="cap-b wide" onclick="closeSheet();startSession('${T.k}')">${ic('dumbbell',16)}Open workout</button>`:''}</div></div>`}

/* compact floating pill above the tab bar */
function restSheetOpen(){const s=$('sheet');return!!(s&&s.classList.contains('show')&&!s.classList.contains('closing')&&document.querySelector('[data-rsheet]'))}
function restMiniShow(){return!!(ST.timer&&OV.indexOf('o-session')<0&&OV.indexOf('o-guided')<0&&!restSheetOpen())}
function restMini(){const el=$('rmini');if(!el)return;const show=restMiniShow();el.classList.toggle('show',show);if(!show){el.innerHTML='';return}
  const st=restState(),l=restLeft(),c=restCtx(),P=2*Math.PI*9;
  el.innerHTML=`<button class="rm-b ${st} ${st==='resting'&&l<=5?'final':''}" onclick="restOpen()" aria-label="${H(restMiniLabel())}"><svg class="rm-ring" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" class="rc-tr"/><circle cx="12" cy="12" r="9" class="rc-pr" data-rs="ring" data-c="${P.toFixed(2)}" stroke-dasharray="${P.toFixed(2)}" stroke-dashoffset="${(P*(1-restPct())).toFixed(2)}"/></svg><b data-rs="t">${st==='ready'?'Ready':restDigits(l)}</b><span class="rm-x">${st==='paused'?'Paused · ':''}${c.ex!=='Rest'?H(c.ex):(st==='ready'?'Next set':'Rest')}</span>${ic('up',16)}</button>`}
function restMiniLabel(){const st=restState(),l=restLeft(),c=restCtx();return `Rest timer: ${st==='ready'?'ready for your next set':fmtClock(l)+(st==='paused'?' left, paused':' left')}, ${c.ex}. Open controls`}
function restOpen(){openSheet(`<div data-rsheet>${restCard('sh')}</div>`);stripRender()}

function restRenderAll(){const s=$('rt');if(s)s.innerHTML=restCard('s');const g=$('g-rt');if(g)g.innerHTML=restCard('g');const gb=$('g-rest2');if(gb){if(ST.timer)gb.innerHTML=restCard('gb');else{gb.innerHTML='';if(OV.indexOf('o-guided')>=0)setTimeout(ovRefresh,0)}}
  const sh=document.querySelector('[data-rsheet]');if(sh){if(ST.timer)sh.innerHTML=restCard('sh');else closeSheet()}
  if(RC_BUMP){const b=RC_BUMP;RC_BUMP=0;if(!RM())document.querySelectorAll('.rc,.rm-b').forEach(c=>{c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');const f=c.querySelector('.rc-txt');if(f){const t=document.createElement('span');t.className='rc-delta';t.textContent=(b>0?'+':'−')+Math.abs(b)+' s';f.appendChild(t);setTimeout(()=>t.remove(),900)}})}
  stripRender()}
function timerHTML(){return restCard('s')}

/* one tick for every place the timer shows */
function restTick(){const T=ST.timer;if(!T){if(RC_PREV){RC_PREV=null;ST.restRev=(ST.restRev||0)+1;save();restSyncOut();restRenderAll()}return}
  const st=restState(),l=restLeft();
  if(st==='ready'&&!T.fired){T.fired=true;T.readyAt=Date.now();save();restSyncOut();restDone();RC_PREV=st;restRenderAll();return}
  if(st==='ready'&&T.readyAt&&Date.now()-T.readyAt>180000){ST.timer=null;restChange();return} /* a stale “ready” clears itself */
  const fin=st==='resting'&&l<=5;if(st!==RC_PREV||fin!==RC_FINAL){RC_PREV=st;RC_FINAL=fin;restRenderAll();return}
  const off=1-restPct(),txt=st==='ready'?null:restDigits(l);
  document.querySelectorAll('[data-rs="t"]').forEach(e=>{const v=e.closest('.rm-b')&&st==='ready'?'Ready':txt;if(v!=null&&e.textContent!==v)e.textContent=v});document.querySelectorAll('.rm-b').forEach(b=>{const L=restMiniLabel();if(b.getAttribute('aria-label')!==L)b.setAttribute('aria-label',L)});
  document.querySelectorAll('[data-rs="ring"]').forEach(e=>{const C=+(e.dataset.c||RING);e.setAttribute('stroke-dashoffset',(C*off).toFixed(2))})}
setInterval(restTick,250);
document.addEventListener('visibilitychange',()=>{if(document.hidden){notifShow()}else{notifClose();restPull().then(()=>{restTick();restRenderAll()});wakeSync()}});
window.addEventListener('pageshow',()=>{restPull().then(restTick)});
/* other tabs or windows of Ginou share the same timer */
window.addEventListener('storage',ev=>{if(ev.key!==KEY||!ev.newValue)return;try{const o=JSON.parse(ev.newValue);if((o.restRev||0)>(ST.restRev||0)){ST.timer=o.timer||null;ST.restRev=o.restRev;restRenderAll()}}catch(e){}});

/* finish: sound, vibration, notification when hidden */
let ACX=null;
function audioUnlock(){if(!rset('restSound'))return;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!ACX)ACX=new A();if(ACX.state==='suspended')ACX.resume()}catch(e){}}
document.addEventListener('pointerdown',audioUnlock,{passive:true});
function chime(){try{if(!ACX)return;const t=ACX.currentTime;[[784,0],[1175,.14]].forEach(([f,d])=>{const o=ACX.createOscillator(),g=ACX.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.22,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.55);o.connect(g).connect(ACX.destination);o.start(t+d);o.stop(t+d+.6)})}catch(e){}}
function restDone(){if(rset('restSound'))chime();if(rset('restHaptic'))try{navigator.vibrate&&navigator.vibrate([160,80,160])}catch(e){}
  if(document.hidden)notifShow(true);else{const a=$('rs-live');if(a)a.textContent='Rest over. Ready for your next set.'}}

/* keep the screen on during a workout (where the browser allows it) */
let WL=null;
async function wakeSync(){const want=rset('restWake')&&!document.hidden&&(ST.timer||OV.indexOf('o-session')>=0||OV.indexOf('o-guided')>=0);
  try{if(want&&!WL&&navigator.wakeLock){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}else if(!want&&WL){await WL.release();WL=null}}catch(e){WL=null}}

/* ---- notifications: shared state lives in Cache Storage so the service worker can change it ---- */
const RS_CACHE='gn-rest-state';
function notifOK(){return'Notification' in window&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)}
function restSyncOut(){natPush();if(!('caches' in window)||NAT)return;const T=ST.timer,c=T?restCtx():null;
  const s={rev:ST.restRev||0,timer:T,step:restStep(),title:c?(c.ex==='Rest'?'Resting':'Resting · '+c.ex):'',sub:c?[c.set,c.next.replace(/^Next: /,'Next: ')].filter(Boolean).join(' · '):''};
  caches.open(RS_CACHE).then(cc=>cc.put('state',new Response(JSON.stringify(s),{headers:{'Content-Type':'application/json'}}))).catch(()=>{})}
async function restPull(){if(!('caches' in window))return;try{const cc=await caches.open(RS_CACHE);const r=await cc.match('state');if(!r)return;const s=await r.json();
  if(s.from==='sw'&&(s.rev||0)>(ST.restRev||0)){ST.timer=s.timer||null;ST.restRev=s.rev;if(ST.timer){const T=ST.timer;if(!T.paused&&T.end>Date.now())T.fired=false}save();restRenderAll()}}catch(e){}}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',ev=>{if(ev.data&&ev.data.type==='rest-sync')restPull()});
async function notifShow(done){const T=ST.timer;if(NAT||!T||!rset('restNotif')||!notifOK()||Notification.permission!=='granted')return;
  try{const reg=await navigator.serviceWorker.ready;const c=restCtx(),st=restState();const at=new Date(T.paused?Date.now()+T.left*1000:T.end).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});const step=restStep();
    if(done||st==='ready'){await reg.showNotification('Ready for your next set',{tag:'ginou-rest',renotify:true,body:c.next.replace(/^Next: /,'Up next: '),icon:'icons/icon-192.png',badge:'assets/brand/mono.png',data:{rest:1}});return}
    await reg.showNotification(st==='paused'?'Rest paused · '+c.ex:'Resting · '+c.ex,{tag:'ginou-rest',renotify:false,silent:true,body:(st==='paused'?`${fmtClock(T.left)} left · paused`:`Ready at ${at}`)+(c.set?' · '+c.set:''),timestamp:T.paused?Date.now():T.end,icon:'icons/icon-192.png',badge:'assets/brand/mono.png',data:{rest:1},actions:st==='paused'?[{action:'skip',title:'Skip'}]:[{action:'add',title:'+'+step+' s'},{action:'skip',title:'Skip'}]});
    if(st==='resting'){clearTimeout(notifShow._t);notifShow._t=setTimeout(()=>{if(document.hidden&&ST.timer&&restLeft()===0)restTick()},restLeft()*1000+300)}}catch(e){}}
async function notifClose(){clearTimeout(notifShow._t);if(!notifOK())return;try{const reg=await navigator.serviceWorker.getRegistration();if(!reg)return;(await reg.getNotifications({tag:'ginou-rest'})).forEach(n=>n.close())}catch(e){}}
function notifStatus(){if(!notifOK())return/iPhone|iPad/.test(navigator.userAgent)?'On iPhone, add Ginou to your Home Screen first.':'This browser doesn’t support notifications.';const p=Notification.permission;return p==='denied'?'Blocked. Allow notifications for Ginou in your browser settings.':p==='granted'?'Shows the time your rest ends, with +'+restStep()+' s and Skip on Android. Alerts can arrive late while the phone is locked.':'Asks for permission when you turn it on.'}
async function notifToggle(v){if(!v){ST.settings.restNotif=false;save();notifClose();return}
  if(!notifOK()){ST.settings.restNotif=false;save();toast(notifStatus());return}
  let p=Notification.permission;if(p==='default'){try{p=await Notification.requestPermission()}catch(e){p='denied'}}
  ST.settings.restNotif=p==='granted';save();if(p!=='granted')toast('Notifications are blocked. Allow them in your browser settings.');else toast('Rest notifications on');if(TAB==='profile')setTimeout(rProfile,560)}

/* ---- per-exercise rest that carries over to future workouts ---- */
function xmRest(v){const e=gx(XM.k,XM.si,XM.ei);e.rest=v||null;ST.exRest=ST.exRest||{};const n=e.n.toLowerCase();if(v)ST.exRest[n]=v;else delete ST.exRest[n];save();exMenu(XM.k,XM.si,XM.ei)}
function exRestClear(n){if(ST.exRest)delete ST.exRest[n];save();rProfile()}

/* ---- settings ---- */
function restSetHTML(){const se=ST.settings,step=restStep(),vib='vibrate' in navigator,wl='wakeLock' in navigator,ex=ST.exRest||{},ek=Object.keys(ex).sort();
  const row=(l,s,ctl)=>`<div class="set-r"><span class="set-l">${l}${s?`<div class="small" style="font-weight:500">${s}</div>`:''}</span>${ctl}</div>`;
  return `<div class="sgroup">Rest timer</div><div class="set">
  ${row('Default rest','Starts after each completed set',`<div class="stepper"><button onclick="setRestDur(-15)" aria-label="Shorter rest">${ic('down',18)}</button><button class="st-v" onclick="restDefPick()" aria-label="Default rest ${fmtSec(se.rest||90)}. Change">${fmtSec(se.rest||90)}</button><button onclick="setRestDur(15)" aria-label="Longer rest">${ic('up',18)}</button></div>`)}
  ${row('Adjust by','For the − and + buttons',`<div class="seg seg-sm" role="group" aria-label="Adjust by">${[10,15,30].map(v=>`<button class="${step===v?'on':''}" aria-pressed="${step===v}" onclick="ST.settings.restStep=${v};save();rProfile()">${v} s</button>`).join('')}</div>`)}
  ${row('Start automatically','',tg(se.autoRest!==false,"ST.settings.autoRest=v;save()",'Start rest timer automatically'))}
  ${row('Sound when rest ends','A short chime',tg(rset('restSound'),"ST.settings.restSound=v;save();if(v){audioUnlock();setTimeout(chime,60)}",'Sound when rest ends'))}
  ${row('Vibration',vib?'':'Not available on this device (iPhone doesn’t allow it for web apps)',vib?tg(rset('restHaptic'),"ST.settings.restHaptic=v;save()",'Vibration'):'<span class="small">—</span>')}
  ${row('Keep screen on',wl?'During workouts and rest, so the timer stays visible':'Not supported on this device',wl?tg(rset('restWake'),"ST.settings.restWake=v;save();wakeSync()",'Keep screen on during workouts'):'<span class="small">—</span>')}
  ${NAT?natRow(row):''}${NAT?'':row('Rest notifications',notifStatus(),notifOK()?tg(rset('restNotif')&&Notification.permission==='granted',"notifToggle(v)",'Rest notifications'):'<span class="small">—</span>')}
  <div class="set-r" style="display:block"><span class="set-l">Rest per exercise</span><div class="small" style="margin-top:4px">Set it from an exercise’s menu during a workout. It’s used every time you do that exercise.</div>${ek.length?`<div class="chipset" style="margin-top:10px">${ek.map(n=>`<button class="chip on" onclick="exRestClear(${J(n)})" aria-label="Remove custom rest for ${H(n)}">${H(n.replace(/\b\w/g,c=>c.toUpperCase()))} · ${fmtSec(ex[n])} ${ic('x',12)}</button>`).join('')}</div>`:''}</div>
  </div>`}

function closeSheet(){const s=$('sheet');if(!s.classList.contains('show'))return;s.classList.add('closing');clearTimeout(SHT);SHT=setTimeout(()=>{s.classList.remove('show','closing');restMini();stripRender()},190);setTimeout(()=>{restMini();stripRender()},0)}
function stripRender(){restMini();const el=$('astrip');if(!el)return;const k=stripKey(),r=k&&ST.workoutLog[k];const mini=restMiniShow();const show=!!(r&&!r.completed&&OV.indexOf('o-session')<0&&OV.indexOf('o-guided')<0&&TAB!=='home'&&!mini);el.classList.toggle('show',show);document.body.classList.toggle('has-strip',show||mini);if(!show)return;const st=sessStats(r);
  el.innerHTML=`<button class="as-b" onclick="startSession('${k}')" aria-label="Resume ${H(r.name)}"><span class="as-dot" aria-hidden="true"></span><span class="as-t"><b>${H(r.name)}</b><span id="as-el">${fmtClock(elapsedSec(r,k))}</span> · ${st.done}/${st.sets} sets</span><span class="as-r">Resume</span></button>`}
setInterval(wakeSync,2000);

/* ================= NATIVE APP: Lock Screen timer (iPhone Live Activity, Android countdown notification) ================= */
/* Only inside the Ginou app from the App Store / Play Store builds. On the website NAT is null and nothing here runs. */
var NAT=(()=>{try{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform())return C.registerPlugin?C.registerPlugin('RestTimer'):(C.Plugins&&C.Plugins.RestTimer)||null}catch(e){}return null})();
var NST=null,NAT_ASKED=false;
function natPayload(){const T=ST.timer;if(!T||rset('restLock')===false)return null;const c=restCtx(),l=restLeft();
  return{id:String(T.id),end:Math.round(T.paused?Date.now()+l*1000:T.end),dur:Math.max(1,Math.round(T.dur||1)),paused:!!T.paused,left:Math.round(l),rev:ST.restRev||0,step:restStep(),
    exercise:c.ex,setText:c.set,nextText:c.next,sound:!!rset('restSound'),vibrate:!!rset('restHaptic'),fired:!!T.fired}}
function natPush(){if(!NAT)return;const s=natPayload();
  if(s&&!NAT_ASKED&&NST&&NST.notifications==='prompt'){NAT_ASKED=true;natAsk()}
  try{NAT.update({state:s,rev:ST.restRev||0}).catch(()=>{})}catch(e){}}
/* a change made on the Lock Screen while Ginou was in the background */
function natApply(o){if(!o)return;const rev=+o.rev||0;if(rev<=(ST.restRev||0))return;ST.restRev=rev;const s=o.state;
  if(!s){ST.timer=null}else{const old=ST.timer&&ST.timer.id===s.id?ST.timer:null;
    ST.timer=Object.assign({},old||{id:s.id,k:SESS||ST.openSess||null},{end:+s.end,dur:+s.dur||1,paused:!!s.paused,left:+s.left||0,fired:!!s.fired&&!s.paused&&+s.end<=Date.now(),readyAt:old&&old.readyAt||null})}
  save();restRenderAll();restTick()}
async function natStatus(){if(!NAT)return null;try{NST=await NAT.status()}catch(e){NST=null}return NST}
async function natAsk(){if(!NAT)return;try{NST=await NAT.requestPermission()}catch(e){}if(TAB==='profile')rProfile()}
if(NAT){
  try{NAT.addListener('restChanged',natApply)}catch(e){}
  const pull=()=>{try{NAT.getState().then(natApply).catch(()=>{})}catch(e){}};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){pull();natStatus().then(()=>{if(TAB==='profile')rProfile()})}});
  natStatus().then(()=>{pull();if(ST.timer)natPush()});
}
function natRow(row){const s=NST||{};const ios=s.platform==='ios';const on=rset('restLock')!==false;let sub,btn='';
  if(s.notifications==='denied'){sub='Notifications are off for Ginou, so the end-of-rest alert can’t reach you.';btn=`<button class="btn btn-s btn-sm" style="margin-top:8px" onclick="NAT.openSettings({what:'notifications'})">Open notification settings</button>`}
  else if(ios&&s.liveActivitiesSupported&&!s.liveActivities){sub='Live Activities are off for Ginou. Turn them on to see the countdown on the Lock Screen.';btn=`<button class="btn btn-s btn-sm" style="margin-top:8px" onclick="NAT.openSettings({})">Open Settings</button>`}
  else if(ios){sub=s.liveActivitiesSupported?`Countdown on the Lock Screen and Dynamic Island${s.buttons?', with −/+, pause and skip':''}. An alert when rest ends.`:'Your iOS version doesn’t support Live Activities. You still get an alert when rest ends.'}
  else{sub='Countdown on the Lock Screen and in notifications, with −/+ and Skip. An alert when rest ends.'+(s.liveUpdatesSupported&&!s.liveUpdates?' Allow “Live notifications” to show it in the status bar and Now Bar.':'')}
  let h=`<div class="set-r" style="display:block"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><span class="set-l">Lock Screen timer</span>${tg(on,"ST.settings.restLock=v;save();if(v)natAsk();natPush()",'Lock Screen timer')}</div><div class="small" style="margin-top:4px">${sub}</div>${btn}`;
  if(!ios&&on){
    if(s.liveUpdatesSupported&&!s.liveUpdates)h+=`<button class="btn btn-s btn-sm" style="margin-top:8px;margin-right:6px" onclick="NAT.openSettings({what:'liveUpdates'})">Allow live notifications</button>`;
    if(s.exactAlarms===false)h+=`<div class="small" style="margin-top:10px">To get the alert exactly when rest ends, allow “Alarms &amp; reminders”.</div><button class="btn btn-s btn-sm" style="margin-top:6px" onclick="NAT.openSettings({what:'exact'})">Allow exact alerts</button>`;
    if(s.batteryUnrestricted===false)h+=`<div class="small" style="margin-top:10px">If alerts arrive late, set Ginou’s battery use to <b>Unrestricted</b>.</div><button class="btn btn-s btn-sm" style="margin-top:6px" onclick="NAT.openSettings({what:'battery'})">Battery settings</button>`}
  return h+'</div>'}


/* ================= In-app confirmation (replaces the browser's OK/Cancel pop-up) ================= */
let ASK_PASS=null,ASK_FOCUS=null;
function askSync(fn,args,msg){if(ASK_PASS===msg){ASK_PASS=null;return true}const a=[...args];askShow(msg,()=>{ASK_PASS=msg;try{fn.apply(null,a)}finally{ASK_PASS=null}});return false}
function askThen(msg,cb){askShow(msg,cb)}
function askShow(msg,ok){let m=$('askm');if(!m){m=document.createElement('div');m.id='askm';document.body.appendChild(m)}
  const w=(String(msg).match(/^(Delete|Remove|Erase|Replace|Start fresh|Change)/i)||[])[1];const label=w?w[0].toUpperCase()+w.slice(1).toLowerCase():'Continue';const danger=/^(Delete|Remove|Erase)/i.test(msg);
  ASK_FOCUS=document.activeElement;
  m.innerHTML=`<div class="askm-bg" onclick="askClose()"></div><div class="askm-b" role="alertdialog" aria-modal="true" aria-labelledby="askm-t"><div class="askm-t" id="askm-t">${H(msg)}</div><div class="askm-r"><button class="btn btn-s" onclick="askClose()">Cancel</button><button class="btn ${danger?'btn-dd':'btn-p'}" id="askm-ok">${label}</button></div></div>`;
  m.classList.add('show');$('askm-ok').onclick=()=>{askClose();ok()};setTimeout(()=>{const b=$('askm-ok');b&&b.focus()},30)}
function askClose(){const m=$('askm');if(m)m.classList.remove('show');try{ASK_FOCUS&&ASK_FOCUS.focus&&ASK_FOCUS.focus()}catch(e){}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('askm')&&$('askm').classList.contains('show')){e.stopPropagation();askClose()}},true);
/* toasts never linger across screens */
function toastsClear(){const t=$('toast');if(t){t.classList.remove('show');t.textContent=''}if(typeof hideUndo==='function')hideUndo()}


/* ================= Fix list (Dec 4) ================= */
/* 1. A workout planned for a later day can't be logged as if it were today: offer to move it */
function futureStart(k){const r=ST.workoutLog[k];if(!r)return;const t=todayS(),cur=ST.workoutLog[t];const busy=cur&&recLogged(cur);
  openSheet(`<div class="sh-t">${H(r.name)} is planned for ${H(fmtDate(k))}</div><div class="sh-s">Workouts are logged on the day you do them. Move it to today to start it now.</div>${busy?`<div class="tip" style="margin-top:14px">You already logged ${H(cur.name)} today. Finish or move that one first.</div>`:''}
  <button class="btn btn-p btn-w" style="margin-top:16px" ${busy?'disabled':''} onclick="futureMove('${k}')">${ic('play',16,'fill')}Move to today and start</button><button class="btn btn-s btn-w" style="margin-top:10px" onclick="closeSheet()">Not now</button>`)}
function futureMove(k){const t=todayS(),cur=ST.workoutLog[t],r=ST.workoutLog[k];if(!r)return;const go=()=>{ST.workoutLog[t]=r;delete ST.workoutLog[k];save();closeSheet();closeAllOv();startSession(t)};
  if(cur&&cur.type!=='rest'&&!recLogged(cur))askThen(`Today already has ${cur.name}. Replace it with ${r.name}? ${cur.name} goes back to ${fmtDate(k)}.`,()=>{ST.workoutLog[k]=cur;ST.workoutLog[t]=r;save();closeSheet();closeAllOv();startSession(t)});else go()}
/* 3. The sidebar / tab bar always shows the tab you picked */
function navTo(t){if(OV.indexOf('o-session')>=0)closeSession();if(OV.indexOf('o-guided')>=0&&typeof gStop==='function')gStop();if(OV.length)closeAllOv();closeSheet();go(t)}
/* 4. The goal leads the match: a program built for your goal is never ranked below an unrelated one */
function matchPrograms(s,relax){relax=relax||{};const progs=allProgs().filter(p=>p.builtin);const res=progs.map(p=>evalProgram(p,s,relax));let ok=res.filter(r=>r.ok);
  const cats=GOAL_CATS[s.goal]||[];
  if(s.goal&&!ok.some(r=>r.goalHit)){progs.filter(p=>cats.indexOf(p.cat)>=0).forEach(p=>{const base=res.find(x=>x.p===p);if(!base||base.ok)return;const onlyEq=base.why.every(w=>/equipment|swaps/i.test(w));if(!onlyEq||!Array.isArray(s.equip))return;const have=s.equip,ex=progExercises(p),used=[],sw=[];for(const n of ex){if(exFeasible(n,have))continue;const alt=swapFor(n,have,ex.concat(used));if(!alt)return;sw.push([n,alt]);used.push(alt)}const x=evalProgram(p,s,Object.assign({},relax,{equip:1}));if(!x.ok)return;x.swaps=sw;x.score-=sw.length*0.5;x.reasons=x.reasons.filter(t=>!/equipment you have/.test(t));x.reasons.push(`Works with your equipment (${sw.length} swap${sw.length>1?'s':''})`);x.needsSwap=true;ok.push(x)})}
  const near=r=>r.reasons.some(t=>/^Close to your goal/.test(t));
  ok.forEach(r=>{if(s.goal&&!r.goalHit&&!near(r))r.reasons.unshift(`Not built for ${goalLabel(s.goal)}`)});
  ok.sort((a,b)=>(b.goalHit?1:0)-(a.goalHit?1:0)||(near(b)?1:0)-(near(a)?1:0)||(a.needsSwap?1:0)-(b.needsSwap?1:0)||b.score-a.score||a.p.name.localeCompare(b.p.name));
  return{ok,out:res.filter(r=>!r.ok&&!ok.some(o=>o.p===r.p)),n:progs.length}}

/* 4. Real swaps for small gyms and home setups: two staple exercises the library was missing */
(function(){const add=[
  {name:"Glute bridge",muscle:"Legs",equip:"Bodyweight",instr:["Lie on your back, knees bent, feet flat and hip-width apart.","Drive through your heels to lift your hips until your body is straight from shoulders to knees.","Pause and squeeze your glutes, then lower with control."],tip:"Hold a dumbbell on your hips to make it harder.",req:[],prim:['glutes'],sec:['hamstrings']},
  {name:"DB Romanian deadlift",muscle:"Legs",equip:"Dumbbell",instr:["Stand tall with a dumbbell in each hand in front of your thighs.","Push your hips back with a slight knee bend, sliding the weights down your legs.","Stop when you feel a stretch in your hamstrings, then drive your hips forward to stand."],tip:"Keep your back flat and the dumbbells close to your legs.",req:[['dumbbell']],prim:['hamstrings','lower back'],sec:['glutes','forearms']}];
  const pics={'glute bridge':['glute-bridge','Butt_Lift_Bridge','body only'],'db romanian deadlift':['db-romanian-deadlift','Stiff-Legged_Dumbbell_Deadlift','dumbbell']};
  add.forEach(x=>{if(EX_LIB.some(e=>e.name.toLowerCase()===x.name.toLowerCase()))return;EX_LIB.push({name:x.name,muscle:x.muscle,equip:x.equip,instr:x.instr,tip:x.tip});const k=x.name.toLowerCase();EQ_REQ[k]=x.req;PRIM_EXTRA[k]={prim:x.prim,sec:x.sec};
    const ph=pics[k];if(ph&&!MEDIA_L[k]){MEDIA_L[k]={src:x.name,id:ph[1],img:[0,1].map(i=>`assets/thumbs/ex/${ph[0]}/${i}.webp`),level:'beginner',prim:x.prim,sec:x.sec,equip:ph[2],cat:'strength'};XHI[k]=[0,1].map(i=>`assets/instructional/${ph[0]}/${i}.webp`)}})})();

/* ================= Streaks: show up every day, protect it with shields ================= */
I.run=I.run||'<circle cx="13.5" cy="4.5" r="1.8"/><path d="m9 21 2.5-5.5L14 17v4M8 11l3-3 4 1.5 2 3.5M11 8l-1.5 5.5"/>';
I.leaf=I.leaf||'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>';
I.moon=I.moon||'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>';
I.shield=I.shield||'<path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6z"/>';
function dayDone(d){const r=ST.workoutLog[d];return!!(r&&r.completed&&r.type!=='rest')}
function dayActive(d){return dayDone(d)||!!(ST.checkins&&ST.checkins[d])}
function weekGoalMet(ws){const tgt=ST.settings.weeklyTarget||4;let n=0;for(let i=0;i<7;i++)if(dayDone(addD(ws,i)))n++;return n>=tgt}
function streakInfo(){const t=todayS();const ds=Object.keys(ST.workoutLog).filter(dayDone).concat(Object.keys(ST.checkins||{})).filter(d=>d<=t).sort();
  const out={cur:0,best:0,shields:0,shielded:{},todayDone:dayActive(t),weeks:0};if(!ds.length)return out;
  let cur=0,best=0,sh=0;for(let d=ds[0];d<=t;d=addD(d,1)){if(dayActive(d)){cur++;if(cur>best)best=cur}else if(d!==t){if(sh>0&&cur>0){sh--;out.shielded[d]=1}else cur=0}
    const nx=addD(d,1);if(weekStart(nx)===nx&&weekGoalMet(weekStart(d)))sh=Math.min(2,sh+1)}
  out.cur=cur;out.best=best;out.shields=sh;
  let w=0,ws=weekStart(t);if(weekGoalMet(ws))w++;ws=addD(ws,-7);while(weekGoalMet(ws)){w++;ws=addD(ws,-7)}out.weeks=w;return out}
function streakChip(){const s=streakInfo();const risk=s.cur>0&&!s.todayDone;return `<button class="icon-btn streak-chip ${s.todayDone?'on':''} ${risk?'risk':''}" onclick="openStreak()" aria-label="${s.cur}-day streak${s.todayDone?', done today':risk?', check in today to keep it':''}">${ic('bolt',20)}<b>${s.cur}</b></button>`}
function openStreak(){const s=streakInfo(),t=todayS(),ws=addD(weekStart(t),-28);const today=ST.workoutLog[t];
  let cal='';for(let i=0;i<35;i++){const d=addD(ws,i);const st=d>t?'fut':dayDone(d)?'wk':(ST.checkins||{})[d]?'ci':s.shielded[d]?'sh':'no';cal+=`<span class="sk-d ${st} ${d===t?'today':''}" title="${fmtDate(d)}">${st==='sh'?ic('shield',12):pd(d).getDate()}</span>`}
  const ci=(k,l,icn)=>`<button class="sk-ci" onclick="checkIn('${k}')">${ic(icn,18)}<span>${l}</span></button>`;
  openSheet(`<div class="sk-top"><span class="sk-bolt ${s.todayDone?'on':''}">${ic('bolt',30)}</span><div><div class="sk-n">${s.cur}<span> day${s.cur===1?'':'s'}</span></div><div class="sk-sub">${s.todayDone?'You showed up today.':s.cur?'Check in today to keep it going.':'Start your streak today.'}</div></div></div>
  <div class="sk-stats"><div><b>${s.best}</b><span>Best streak</span></div><div><b>${s.weeks}</b><span>Week${s.weeks===1?'':'s'} on goal</span></div><div><b class="sk-shields">${[0,1].map(i=>`<i class="${i<s.shields?'on':''}">${ic('shield',16)}</i>`).join('')}</b><span>Shields</span></div></div>
  <div class="sk-cal" role="img" aria-label="Your last five weeks"><div class="sk-wd">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<span>${x}</span>`).join('')}</div><div class="sk-grid">${cal}</div>
  <div class="sk-key"><span><i class="sk-d wk"></i>Workout</span><span><i class="sk-d ci"></i>Check-in</span><span><i class="sk-d sh">${ic('shield',10)}</i>Shield</span></div></div>
  ${s.todayDone?`<div class="tip" style="margin-top:14px">${dayDone(t)?'Workout logged. That counts for today.':'Checked in for today. Nice.'}</div>`:`<div class="lbl" style="margin-top:16px">Not training today? Check in</div><div class="sk-cis">${ci('walk','I walked','run')}${ci('stretch','I stretched','leaf')}${ci('rest','Rest day','moon')}</div>${today&&today.type!=='rest'&&!today.completed?`<button class="btn btn-p btn-w" style="margin-top:12px" onclick="closeSheet();startSession('${t}')">${ic('play',15,'fill')}Start ${H(today.name)}</button>`:''}`}
  <div class="small" style="margin-top:14px;line-height:1.5">A workout or a quick check-in counts as showing up. Hit your weekly goal to earn a shield (up to 2). A shield saves your streak if you miss a day.</div>`)}
function checkIn(k){const t=todayS();ST.checkins=ST.checkins||{};ST.checkins[t]=k;save();toast({walk:'Walk counted. Streak kept.',stretch:'Stretch counted. Streak kept.',rest:'Rest day counted. Recovery is training too.'}[k]);openStreak();if(typeof upd==='function')upd()}

/* ================= Daily message: a different, honest nudge each day ================= */
const DAILY={
general:["Small steps, repeated, change everything.","You don’t need motivation. You need a start.","The best workout is the one you actually do.","Strong is built one ordinary day at a time.","Show up for 10 minutes. The rest usually follows.","Progress hides in boring consistency.","Your body keeps the score of every rep.","Nobody regrets the workout once it’s done.","Discipline is choosing what you want most over what you want now.","Energy creates energy. Move a little.","You’re one session away from a better mood.","Consistency beats intensity every time.","Today counts. Make it a little better than yesterday.","You don’t have to be extreme. Just consistent.","A short workout beats a perfect plan you skip.","Your future self is built by what you do today.","Train for the person you’re becoming.","Done is better than perfect.","Every rep is a vote for who you want to be.","Strength is a habit before it’s a number.","Start where you are. Use what you have.","Slow progress is still progress.","Hard days build the easy ones.","The weights don’t care about excuses, and neither does progress.","Move your body, clear your head.","Make it easy to start: shoes on, water ready.","You’ve done hard things before. This is one more.","It’s not about being the best. It’s about being better.","Little by little becomes a lot.","Showing up is the skill.","Good things come to those who lift.","Your only competition is yesterday’s you.","Breathe, focus, begin.","Rest well, train well, repeat.","Today is a good day to get stronger.","Fitness is a long game. Keep playing.","One workout won’t change you. A hundred will.","Effort compounds.","The hardest part is the first five minutes.","Keep the promise you made to yourself.","Your pace is fine. Keep going.","Feel strong, not perfect.","Build the habit first. Results follow.","Today’s sweat is tomorrow’s strength.","Be patient with your progress and stubborn with your habits.","A little better every week adds up fast.","Make your warm-up the easy win.","You’re allowed to start small.","Trust the process, track the progress.","Become the person who doesn’t skip."],
due:["Today’s session is ready. Future you is already grateful.","You planned this workout. Now go meet it.","Your workout is waiting. Start with the warm-up.","Today’s plan: show up and do the first set.","Lace up. Today’s session won’t take long.","Your plan says today. Your body says yes.","Training day. Let’s get one in the bank.","Today is a training day. Make it count.","Start the first exercise and let momentum do the rest.","You don’t need to feel ready. Just begin.","Today’s workout is your appointment with yourself.","Ready when you are. The plan is set.","One session closer to your goal. Start it today.","Today’s the day you planned for."],
rest:["Rest day. Muscles grow while you recover.","Recovery is part of the plan. Enjoy it.","Take it easy today. A walk still counts.","Rest well today so tomorrow hits harder.","Stretch, hydrate, sleep. That’s training too.","No workout today. Your body is rebuilding.","A light walk keeps the streak and the legs happy.","Recovery day. Check in to keep your streak.","Today’s job: rest and refuel.","Good training needs good rest. Today is that day.","Rest isn’t quitting. It’s how you come back stronger.","Easy day. Breathe, move gently, recharge."],
risk:["Your {n}-day streak is still open today. One check-in keeps it.","Don’t let {n} days slip. A quick workout or a check-in counts.","{n} days strong. Keep it alive before midnight.","Your streak is waiting for today’s check-in.","Even a 10-minute walk keeps your {n}-day streak going.","Keep the chain going: day {m} is one tap away."],
after:["Workout done. That’s a win for today.","Logged and done. Recover well.","You showed up today. That’s how it’s built.","Today’s work is in the bank. Rest up.","Done for today. Hydrate and sleep well.","Another session complete. Keep stacking them.","That’s today handled. Proud of the effort.","Great work today. Tomorrow you’ll be stronger for it."],
comeback:["It’s been a few days. Today is a great day to restart.","Welcome back. Start light and build again.","No guilt, just a fresh start. One workout today.","Breaks happen. Coming back is what counts.","Start again with something short and easy.","Your progress didn’t disappear. Pick it back up today.","Every comeback starts with one session."],
monday:["New week. Same mission: show up.","Monday sets the tone. Start strong.","Fresh week, fresh start. Plan your sessions.","Week one of the rest of your progress.","Win Monday and the week gets easier.","Monday reminder: progress loves a plan.","A new week to get stronger. Let’s go.","Start the week with a promise you keep."],
close:["One more workout and you hit your weekly goal.","You’re one session away from this week’s goal.","Almost there: {left} more to hit your goal this week.","So close. Finish the week strong."],
goal:["Weekly goal reached. That’s who you’re becoming.","Goal hit this week. Everything else is a bonus.","Weekly goal hit. A streak shield is yours when the week ends.","Weekly goal done. Enjoy the momentum."]};
function dailyPick(pool,salt){const L=DAILY[pool];const t=todayS();let h=0;for(const c of t+pool+(salt||''))h=(h*31+c.charCodeAt(0))>>>0;return L[h%L.length]}
function dailyLine(){const t=todayS(),r=ST.workoutLog[t],s=streakInfo(),tgt=ST.settings.weeklyTarget||4,ws=weekStart(t);let n=0;for(let i=0;i<7;i++)if(dayDone(addD(ws,i)))n++;
  const ks=Object.keys(ST.workoutLog).filter(k=>k<t&&dayDone(k)).sort();const last=ks[ks.length-1];const gap=last?Math.round((new Date(t+'T12:00')-new Date(last+'T12:00'))/864e5):0;
  const hr=new Date().getHours();let pool='general';
  if(dayDone(t))pool='after';else if(s.cur>=2&&!s.todayDone&&hr>=17)pool='risk';else if(n>=tgt)pool='goal';else if(r&&r.type!=='rest'&&!r.completed)pool='due';else if(r&&r.type==='rest')pool='rest';else if(last&&gap>=5)pool='comeback';else if(new Date(t+'T12:00').getDay()===1)pool='monday';else if(tgt-n===1)pool='close';
  dailyLine.pool=pool;return dailyPick(pool).replace('{n}',s.cur).replace('{m}',s.cur+1).replace('{left}',Math.max(1,tgt-n))}
function dailyCard(){const txt=dailyLine(),pool=dailyLine.pool,t=todayS(),r=ST.workoutLog[t];
  const day=new Date(t+'T12:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  let act='';
  if(pool==='risk'||pool==='rest')act=`<button class="dl-act ghost" onclick="openStreak()">${ic('bolt',14)}Check in for today</button>`;
  const D=new Date(t+'T12:00');const wd=D.toLocaleDateString('en-US',{weekday:'short'}),mo=D.toLocaleDateString('en-US',{month:'short'});
  return `<section class="daily" aria-label="Today’s message, ${day}"><div class="dl-cal" aria-hidden="true"><span>${wd}</span><b>${D.getDate()}</b><span>${mo}</span></div><div class="dl-body"><p class="dl-msg">${H(txt)}</p>${act}</div></section>`}
function becomeLine(){return dailyLine()}

/* ================= Badge art (illustrated where available, icon otherwise) ================= */
const PW_ART=new Proxy({},{get:(_,n)=>typeof n==='string'&&POWER.some(p=>p.n===n)?n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''):undefined});
const pwBadge=(p,sz,locked)=>{const a=PW_ART[p.n];if(a)return `<span class="pw-badge pw-art ${locked?'locked':''}" style="width:${sz}px;height:${sz}px;border-radius:${Math.round(sz*.32)}px"><img src="assets/badges/${a}.webp" alt="" width="${Math.round(sz*.86)}" height="${Math.round(sz*.86)}" loading="lazy" decoding="async"></span>`;
  return `<span class="pw-badge ${locked?'locked':''}" style="width:${sz}px;height:${sz}px;border-radius:${Math.round(sz*.32)}px">${pwIcon(p.ic,Math.round(sz*.56))}</span>`};

/* ================= Accessibility pass ================= */
function a11yPass(){
  document.querySelectorAll('.hm-greet:not([role])').forEach(e=>{e.setAttribute('role','heading');e.setAttribute('aria-level','1')});
  document.querySelectorAll('.h1:not([role])').forEach(e=>{e.setAttribute('role','heading');e.setAttribute('aria-level','1')});
  document.querySelectorAll('.h2:not([role]),.otop-t:not([role])').forEach(e=>{e.setAttribute('role','heading');e.setAttribute('aria-level','2')});
  document.querySelectorAll('[onclick]:not(button):not(a):not(input):not(select):not(label):not(textarea):not([role]):not(.sheet):not(.ov):not([id$="-bg"])').forEach(e=>{if(e.querySelector('button,a,input'))return;e.setAttribute('role','button');if(!e.hasAttribute('tabindex'))e.tabIndex=0});
  const sp=$('sheet-p');if(sp&&!sp.hasAttribute('role')){sp.setAttribute('role','dialog');sp.setAttribute('aria-modal','true');sp.tabIndex=-1}
  if(sp){const t=sp.querySelector('.h2,.sk-n,h2,h3,.sh-t,b');sp.setAttribute('aria-label',t?t.textContent.trim().slice(0,60):'Details')}
}
let A11Y_Q=0;new MutationObserver(()=>{if(A11Y_Q)return;A11Y_Q=requestAnimationFrame(()=>{A11Y_Q=0;a11yPass()})}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('keydown',e=>{
  const t=e.target;if((e.key==='Enter'||e.key===' ')&&t&&t.getAttribute&&t.getAttribute('role')==='button'&&!/^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(t.tagName)){e.preventDefault();t.click();return}
  const s=$('sheet');if(!s||!s.classList.contains('show'))return;
  if(e.key==='Escape'&&!($('askm')&&$('askm').classList.contains('show'))){e.preventDefault();closeSheet();return}
  if(e.key==='Tab'){const f=[...$('sheet-p').querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}else if(!$('sheet-p').contains(document.activeElement)){e.preventDefault();a.focus()}}
});
(function(){let opener=null,was=false;const s=$('sheet');if(!s)return;new MutationObserver(()=>{const open=s.classList.contains('show')&&!s.classList.contains('closing');if(open&&!was){opener=document.activeElement;a11yPass();requestAnimationFrame(()=>{const p=$('sheet-p');if(p&&!p.contains(document.activeElement))p.focus({preventScroll:true})})}if(!open&&was&&opener&&document.contains(opener)){try{opener.focus({preventScroll:true})}catch(_){}}was=open}).observe(s,{attributes:true,attributeFilter:['class']})})();

/* ================= One streak everywhere ================= */
function streaks(){const s=streakInfo();return{cur:s.cur,best:s.best}}
