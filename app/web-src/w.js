/* ===================== WORKOUT TIME ENGINE + PICKERS (w.js) =====================
   Times are stored as timestamps; every total is rebuilt from them, so a refresh, a locked phone
   or a closed app never loses or double-counts time.

   Time categories (each second of a workout belongs to exactly ONE of these):
     active   – a set you timed with Start set → Complete set (Precision mode)
     cardio   – recorded cardio parts (live timer)
     sched    – rest taken within the planned rest
     ext      – rest beyond the planned rest (counts up after 0:00)
     wait     – you marked "waiting for equipment"
     trans    – you chose "switch exercise" until the next set
     paused   – workout paused, a paused rest timer, or a personal break
     prep     – only when you mark time as preparation
     unclassified – everything Ginou can't place for sure
   Enclosing totals (never added to the parts): Gym time (arrived → left) and Workout (start → finish). */

const TCAT={active:'Strength sets',cardio:'Cardio',sched:'Rest',ext:'Extra rest',wait:'Waiting for equipment',trans:'Changing exercise',paused:'Paused',prep:'Preparation',unclassified:'Not classified'};
const TCAT_ORDER=['active','cardio','sched','ext','wait','trans','paused','prep','unclassified'];
const tms=x=>x==null||x===''?null:typeof x==='number'?x:(isNaN(+x)?Date.parse(x):+x);
const nowMs=()=>Date.now();
function hmToMs(k,hm){return hm?Date.parse(k+'T'+hm+':00'):null}
function msToHM(ms){if(ms==null)return'';const d=new Date(ms);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function fmtDur(sec,short){sec=Math.max(0,Math.round(sec||0));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;if(h)return `${h}h ${String(m).padStart(2,'0')}m`;if(m)return short||m>=10?`${m}m`+(s&&!short&&m<10?` ${s}s`:''):`${m}m ${String(s).padStart(2,'0')}s`;return `${s}s`}
function fmtHMin(sec){const m=Math.round((sec||0)/60);const h=Math.floor(m/60);return h?`${h}h ${String(m%60).padStart(2,'0')}m`:`${m} min`}
function fmtDurL(sec){sec=Math.max(0,Math.round(sec||0));const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return h?`${h}h ${m}m`:m?`${m}m ${s}s`:`${s}s`}

/* ---------- event log (append-only, de-duplicated) ---------- */
function logEv(k,t,meta,key){const r=ST.workoutLog[k];if(!r)return null;r.ev=Array.isArray(r.ev)?r.ev:[];if(key&&r.ev.some(e=>e.key===key))return null;const e=Object.assign({id:uid('v'),t,at:nowMs()},meta||{});if(key)e.key=key;r.ev.push(e);if(r.ev.length>3000)r.ev.splice(0,r.ev.length-3000);return e}

/* ===================== PICKERS ===================== */
let PK=null;const PK_ROW=44;
function is24h(){try{const o=new Intl.DateTimeFormat([], {hour:'numeric'}).resolvedOptions();return o.hourCycle==='h23'||o.hourCycle==='h24'||o.hour12===false}catch(_){return false}}
function pkEl(){let el=$('pk');if(!el){el=document.createElement('div');el.id='pk';el.className='pk';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}return el}
/* clock time: draft only until "Set" is pressed */
function openTimePicker(o){const v=(o.value&&/^\d\d?:\d\d$/.test(o.value))?o.value:msToHM(nowMs());const [h,m]=v.split(':').map(Number);PK={kind:'time',o,h,m,orig:o.value||''};pkRender()}
function openDurPicker(o){const s=Math.max(0,Math.round(o.sec||0));PK={kind:'dur',o,sec:s,orig:o.sec};pkRender()}
function pkHM(){return String(PK.h).padStart(2,'0')+':'+String(PK.m).padStart(2,'0')}
function pkCols(){if(PK.kind==='time'){const h24=is24h();const hrs=h24?[...Array(24).keys()].map(i=>({v:i,t:String(i).padStart(2,'0')})):[12,1,2,3,4,5,6,7,8,9,10,11].map(i=>({v:i,t:String(i)}));
    const cols=[{id:'h',items:hrs,lab:'Hour'},{id:'m',items:[...Array(60).keys()].map(i=>({v:i,t:String(i).padStart(2,'0')})),lab:'Minute'}];if(!h24)cols.push({id:'ap',items:[{v:0,t:'AM'},{v:1,t:'PM'}],lab:'AM or PM'});return cols}
  const mh=PK.o.maxH==null?5:PK.o.maxH;const cols=[];if(mh>0)cols.push({id:'H',items:[...Array(mh+1).keys()].map(i=>({v:i,t:i+' h'})),lab:'Hours'});cols.push({id:'M',items:[...Array(60).keys()].map(i=>({v:i,t:i+' min'})),lab:'Minutes'});if(PK.o.secs!==false)cols.push({id:'S',items:[...Array(60).keys()].map(i=>({v:i,t:i+' s'})),lab:'Seconds'});return cols}
function pkVal(id){if(PK.kind==='time'){const h24=is24h();if(id==='h')return h24?PK.h:(PK.h%12===0?12:PK.h%12);if(id==='m')return PK.m;if(id==='ap')return PK.h>=12?1:0}const s=PK.sec;if(id==='H')return Math.floor(s/3600);if(id==='M')return PK.o.maxH===0?Math.min(59,Math.floor(s/60)):Math.floor(s%3600/60);if(id==='S')return s%60}
function pkSetCol(id,v){if(!PK)return;if(PK.kind==='time'){if(id==='m')PK.m=v;else if(id==='h'){if(is24h())PK.h=v;else{const pm=PK.h>=12;PK.h=(v%12)+(pm?12:0)}}else if(id==='ap'){const h12=PK.h%12;PK.h=h12+(v?12:0)}}
  else{const H=Math.floor(PK.sec/3600),M=PK.o.maxH===0?Math.floor(PK.sec/60):Math.floor(PK.sec%3600/60),S=PK.sec%60;const n={H,M,S};n[id]=v;PK.sec=(PK.o.maxH===0?0:n.H*3600)+n.M*60+(PK.o.secs===false?0:n.S)}
  pkReadout()}
function pkLabel(){if(PK.kind==='time')return clock12(pkHM());return fmtDurL(PK.sec)}
function pkErr(){const o=PK.o;if(o.validate){const v=PK.kind==='time'?pkHM():PK.sec;return o.validate(v)||''}return''}
function pkNote(){const o=PK.o;if(o.note){return o.note(PK.kind==='time'?pkHM():PK.sec)||''}return''}
function pkRender(){const el=pkEl();const o=PK.o;const cols=pkCols();
  el.innerHTML=`<div class="pk-scrim" onclick="pkCancel()"></div><div class="pk-sheet glass" tabindex="-1" aria-label="${H(o.title)}">
  <div class="pk-h"><button class="pk-tb" onclick="pkCancel()">Cancel</button><div class="pk-t">${H(o.title)}</div><button class="pk-tb pk-ok" id="pk-ok" onclick="pkOk()">Set</button></div>
  <div class="pk-ro"><input id="pk-in" class="pk-in" value="${H(pkLabel())}" aria-label="Type a ${PK.kind==='time'?'time, like 9:25 am':'duration, like 25:00 or 45 min'}" inputmode="text" autocomplete="off" onfocus="this.select()" onkeydown="if(event.key==='Enter'){pkTyped(this.value);this.blur()}" onblur="pkTyped(this.value)"><div class="pk-note" id="pk-note">${H(pkNote())}</div></div>
  <div class="pk-wheels" style="grid-template-columns:repeat(${cols.length},1fr)"><div class="pk-hl" aria-hidden="true"></div>${cols.map(c=>`<div class="pk-col" id="pkc-${c.id}" data-col="${c.id}" tabindex="0" role="listbox" aria-label="${c.lab}" onkeydown="pkKey(event,'${c.id}')">${'<div class="pk-pad"></div>'.repeat(2)}${c.items.map((it,i)=>`<div class="pk-it" role="option" data-v="${it.v}" onclick="pkTap('${c.id}',${i})">${it.t}</div>`).join('')}${'<div class="pk-pad"></div>'.repeat(2)}</div>`).join('')}</div>
  <div class="pk-q">${PK.kind==='time'?`<button onclick="pkBump(-5)">−5</button><button onclick="pkBump(-1)">−1</button><button class="pk-now" onclick="pkNow()">Now</button><button onclick="pkBump(1)">+1</button><button onclick="pkBump(5)">+5</button>`
    :`<button onclick="pkBump(-60)">−1 m</button><button onclick="pkBump(-15)">−15 s</button><button class="pk-now" onclick="pkReset()">Reset</button><button onclick="pkBump(15)">+15 s</button><button onclick="pkBump(60)">+1 m</button>`}</div>
  ${PK.kind==='dur'&&o.presets?`<div class="pk-pre">${o.presets.map(s=>`<button class="chip" onclick="PK.sec=${s};pkSync(true);pkReadout()">${fmtDurL(s)}</button>`).join('')}</div>`:''}
  <div class="pk-err" id="pk-err" role="alert"></div></div>`;
  el.classList.add('show');document.body.classList.add('pk-open');
  requestAnimationFrame(()=>{if(!PK)return;pkSync(false);cols.forEach(c=>{const col=$('pkc-'+c.id);if(!col)return;let tmr=null;col.addEventListener('scroll',()=>{clearTimeout(tmr);tmr=setTimeout(()=>pkFromScroll(c.id),90)},{passive:true});if('onscrollend' in window)col.addEventListener('scrollend',()=>pkFromScroll(c.id))});pkReadout();const sh=el.querySelector('.pk-sheet');sh&&sh.focus({preventScroll:true})})}
/* scrolling only changes the draft; nothing is saved and the sheet stays open */
function pkFromScroll(id){if(!PK)return;const col=$('pkc-'+id);if(!col)return;const items=col.querySelectorAll('.pk-it');const i=Math.max(0,Math.min(items.length-1,Math.round(col.scrollTop/PK_ROW)));pkSetCol(id,+items[i].dataset.v);items.forEach((it,j)=>it.classList.toggle('sel',j===i))}
function pkSync(smooth){if(!PK)return;pkCols().forEach(c=>{const col=$('pkc-'+c.id);if(!col)return;const items=[...col.querySelectorAll('.pk-it')];const v=pkVal(c.id);const i=Math.max(0,items.findIndex(it=>+it.dataset.v===v));col.scrollTo({top:i*PK_ROW,behavior:smooth&&!RM()?'smooth':'auto'});items.forEach((it,j)=>{it.classList.toggle('sel',j===i);it.setAttribute('aria-selected',j===i)})})}
function pkTap(id,i){if(!PK)return;const col=$('pkc-'+id);col.scrollTo({top:i*PK_ROW,behavior:RM()?'auto':'smooth'});const it=col.querySelectorAll('.pk-it')[i];pkSetCol(id,+it.dataset.v)}
function pkKey(ev,id){if(ev.key!=='ArrowUp'&&ev.key!=='ArrowDown')return;ev.preventDefault();const col=$('pkc-'+id);const items=col.querySelectorAll('.pk-it');let i=Math.round(col.scrollTop/PK_ROW)+(ev.key==='ArrowDown'?1:-1);i=Math.max(0,Math.min(items.length-1,i));pkTap(id,i)}
function pkReadout(){if(!PK)return;const inp=$('pk-in');if(inp&&document.activeElement!==inp)inp.value=pkLabel();const n=$('pk-note');if(n)n.textContent=pkNote();const e=pkErr(),eb=$('pk-err'),ok=$('pk-ok');if(eb)eb.textContent=e;if(ok)ok.disabled=!!e}
function pkBump(d){if(PK.kind==='time'){let t=PK.h*60+PK.m+d;t=((t%1440)+1440)%1440;PK.h=Math.floor(t/60);PK.m=t%60}else{const max=PK.o.maxSec||((PK.o.maxH==null?5:PK.o.maxH)*3600+3599);PK.sec=Math.max(PK.o.minSec||0,Math.min(max,PK.sec+d))}pkSync(true);pkReadout()}
function pkNow(){const d=new Date();PK.h=d.getHours();PK.m=d.getMinutes();pkSync(true);pkReadout()}
function pkReset(){PK.sec=Math.max(0,Math.round(PK.orig||0));pkSync(true);pkReadout()}
/* typed entry: "9:25", "9:25 pm", "2125", "25:00", "45 min", "1h 5m", "90s" */
function pkTyped(txt){if(!PK)return;const s=String(txt||'').trim().toLowerCase();if(!s){pkReadout();return}
  if(PK.kind==='time'){const m=s.match(/^(\d{1,2})(?::|\.|h)?(\d{2})?\s*(a|am|p|pm)?$/);if(!m){pkReadout();return}let h=+m[1],mi=m[2]?+m[2]:0;const ap=m[3];if(ap){if(h>12){pkReadout();return}h=h%12+(ap[0]==='p'?12:0)}else if(!m[2]&&s.length>=3){pkReadout();return}if(h>23||mi>59){pkReadout();return}PK.h=h;PK.m=mi}
  else{let sec=null;let m;if((m=s.match(/^(\d+):(\d{1,2}):(\d{1,2})$/)))sec=+m[1]*3600+ +m[2]*60+ +m[3];else if((m=s.match(/^(\d+):(\d{1,2})$/)))sec=+m[1]*60+ +m[2];else{let t=0,any=false;s.replace(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hours?|m|min|mins|minutes?|s|sec|secs|seconds?)\b/g,(_,n,u)=>{any=true;t+=+n*(u[0]==='h'?3600:u[0]==='m'?60:1)});if(any)sec=Math.round(t);else if(/^\d+(\.\d+)?$/.test(s))sec=Math.round(+s*60)}
    if(sec==null){pkReadout();return}const max=PK.o.maxSec||((PK.o.maxH==null?5:PK.o.maxH)*3600+3599);PK.sec=Math.max(0,Math.min(max,sec))}
  pkSync(true);pkReadout()}
function pkClose(){const el=$('pk');if(el){el.classList.remove('show');el.innerHTML=''}document.body.classList.remove('pk-open');PK=null}
function pkCancel(){const o=PK&&PK.o;pkClose();o&&o.onCancel&&o.onCancel()}
function pkOk(){if(!PK)return;const inp=$('pk-in');if(inp&&document.activeElement===inp)pkTyped(inp.value);if(pkErr())return;const v=PK.kind==='time'?pkHM():PK.sec;const o=PK.o;pkClose();o.onOk(v)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&PK){e.stopPropagation();pkCancel()}},true);

/* ===================== REST: planned + extra rest ===================== */
/* The rest timer counts down the planned rest, then keeps counting UP (+0:15, +1:15 …) until you act.
   On closing, the rest is saved on the set it followed: planned part, extra part, waiting, paused. */
function rClosePart(T,at){const o=T.open;if(!o)return;T.parts=T.parts||[];const a=o.a;if(at>a){if(o.cat==='sched'){const e=T.end;if(at<=e)T.parts.push({cat:'sched',a,b:at});else if(a>=e)T.parts.push({cat:'ext',a,b:at});else{T.parts.push({cat:'sched',a,b:e});T.parts.push({cat:'ext',a:e,b:at})}}else T.parts.push({cat:o.cat,a,b:at})}T.open=null}
function restOpenPart(T,cat,at){T.open={cat,a:at}}
function restOver(){const T=ST.timer;if(!T||T.paused)return 0;return Math.max(0,Math.floor((nowMs()-T.end)/1000))}
function restRecord(T,how,at){const P=(T.parts||[]).slice();const sum=c=>P.filter(p=>p.cat===c).reduce((s,p)=>s+(p.b-p.a)/1000,0);
  if(how==='auto')P.forEach(p=>{if(p.cat==='ext')p.cat='unclassified'});
  return{start:T.start,end:at,plan:T.plan,parts:P,sched:Math.round(sum('sched')),ext:how==='auto'?0:Math.round(sum('ext')),wait:Math.round(sum('wait')),paused:Math.round(sum('paused')),unk:Math.round(P.filter(p=>p.cat==='unclassified').reduce((s,p)=>s+(p.b-p.a)/1000,0)),how}}
function restClose(how,at){const T=ST.timer;if(!T)return null;at=at==null?nowMs():at;if(!T.start){return null}rClosePart(T,at);const rec=restRecord(T,how,at);
  const r=T.k&&ST.workoutLog[T.k];const e=r&&r.sections[T.si]&&r.sections[T.si].exs[T.ei];const s=e&&T.ti!=null&&T.ti>=0&&e.sets[T.ti];
  if(s){s.rest=rec;logEv(T.k,'rest_ended',{si:T.si,ei:T.ei,ti:T.ti,how,sched:rec.sched,ext:rec.ext},'re:'+T.id)}
  return rec}
const _restStart=restStart;restStart=function(sec){if(ST.timer&&ST.timer.start)restClose('auto');_restStart(sec);const T=ST.timer;if(T){const t=nowMs();T.start=t;T.plan=T.dur;T.parts=[];restOpenPart(T,'sched',t);if(T.k)logEv(T.k,'rest_started',{si:T.si,ei:T.ei,ti:T.ti,plan:T.plan},'rs:'+T.id);save()}};
const _restSkip=restSkip;restSkip=function(){const T=ST.timer;if(T&&T.start)restClose(restLeft()>0&&!T.paused?'skip':'done');_restSkip()};
const _restAdj=restAdj;restAdj=function(d){const T=ST.timer;if(!T)return;const t=nowMs();
  if(T.start&&!T.paused&&restLeft()===0&&d>0){rClosePart(T,t);T.ext=(T.ext||0);_restAdj(d);restOpenPart(T,'sched',t);if(T.k)logEv(T.k,'rest_adjusted',{d,after:'expired'});save();return}
  _restAdj(d);if(T.k)logEv(T.k,'rest_adjusted',{d})};
const _restToggle=restToggle;restToggle=function(){const T=ST.timer;if(!T||restState()==='ready')return;const t=nowMs();if(T.start){if(!T.paused){rClosePart(T,t);restOpenPart(T,'paused',t)}else{rClosePart(T,t)}}_restToggle();if(T.start&&!T.paused&&!T.open)restOpenPart(T,'sched',t);save()};
function restWait(){const T=ST.timer;if(!T||!T.start)return;const t=nowMs();rClosePart(T,t);restOpenPart(T,'wait',t);T.waiting=true;if(T.k)logEv(T.k,'equipment_wait_started',{});restChange();toast('Marked as waiting for equipment')}
function restNext(){const T=ST.timer;if(!T)return;restClose('next');_restSkip();const r=SESS&&ST.workoutLog[SESS];if(r&&OV.indexOf('o-session')>=0){const el=document.querySelector('.xc.open .sx-row:not(.done) input, .sx-row:not(.done) input');el&&el.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})}}
function restCorrect(){const T=ST.timer;if(!T||!T.start)return;const so=Math.round((nowMs()-T.start)/1000);openDurPicker({title:'How long did you rest?',sec:so,maxH:1,presets:[60,90,120,180,240,300],validate:v=>v<1?'Pick a time':v>so?'That’s longer than this rest has run':'',note:v=>{const p=T.plan||0;return v>p?`${fmtDurL(p)} planned + ${fmtDurL(v-p)} extra`:`${fmtDurL(v)} of ${fmtDurL(p)} planned`},
  onOk:v=>{const at=T.start+v*1000;const rec=restClose('corrected',at);if(rec){rec.corrected={at:nowMs(),ranFor:so};}_restSkip();toast('Rest saved: '+fmtDurL(v))}})}
function restMore(){const T=ST.timer;if(!T)return;openSheet(`<div class="sh-t">Rest options</div><div class="small" style="margin-top:4px">Ginou keeps planned rest and extra rest separately. Nothing here is counted against you.</div>
  <div class="rm-list"><button class="rm-it" onclick="closeSheet();restWait()">${ic('clock',18)}<span><b>Waiting for equipment</b><small>Count the time from now as waiting, not rest</small></span></button>
  <button class="rm-it" onclick="closeSheet();restCorrect()">${ic('edit',18)}<span><b>Correct the rest time</b><small>Set how long you actually rested</small></span></button>
  <button class="rm-it" onclick="closeSheet();restAdj(restStep())">${ic('plus',18)}<span><b>Extend rest +${restStep()} s</b><small>Extra rest so far stays recorded</small></span></button></div>`)}

/* timer markup when the planned rest is over */
function otTxt(){return '+'+fmtClock(restOver())}
const _restCard=restCard;restCard=function(where){const T=ST.timer;if(!T)return'';if(restState()!=='ready'||!T.start)return _restCard(where);if(where==='g'||(where==='s'&&!ST.settings.restBig))return restCompact(where);const c=restCtx();const w=T.waiting;
  return `<div class="rc ready ot ${w?'wait':''}" data-rc="${where}" role="timer" aria-label="Rest complete, extra rest ${otTxt()}">
  <div class="rc-top"><span class="rc-st"><i class="rc-dot"></i>${w?'Waiting for equipment':'Rest complete'}</span>${where==='s'?`<button class="rc-min" onclick="ST.settings.restBig=false;save();restRenderAll()" aria-label="Make the rest timer smaller">${ic('down',16)}</button>`:''}${c.ex!=='Rest'?`<span class="rc-ex">${H(c.ex)}</span>`:''}</div>
  <div class="rc-ot"><div class="rc-otn" data-rs="ot">${otTxt()}</div><div class="rc-sub">${w?'Waiting time':'Extra rest'} · planned ${fmtClock(T.plan||T.dur)}</div><div class="rc-nx">${H(c.next)}</div></div>
  <div class="rc-ctl ot"><button class="cap-b solid wide" onclick="restNext()">Start next set</button><button class="cap-b" onclick="restAdj(restStep())" aria-label="Extend rest by ${restStep()} seconds">+${restStep()} s</button><button class="cap-b" onclick="restMore()" aria-label="More rest options">More</button></div></div>`};
const _restCompact=restCompact;restCompact=function(where){const T=ST.timer;if(!T)return'';if(restState()!=='ready'||!T.start)return _restCompact(where);where=where||'s';const c=restCtx();
  return `<div class="rc rcc ready ot ${T.waiting?'wait':''}" data-rc="${where}" role="timer" aria-label="Rest complete, extra rest ${otTxt()}"><button class="rcc-main" onclick="${where==='g'?'restOpen()':'ST.settings.restBig=true;save();restRenderAll()'}" aria-label="Show the full rest timer"><span class="rcc-ot" aria-hidden="true">${ic('clock',16)}</span><span class="rcc-tx"><b data-rs="ot">${otTxt()}</b><span>${T.waiting?'Waiting for equipment':'Rest complete · extra'}</span></span></button>
  <div class="rcc-ctl"><button class="cap-b" onclick="restMore()" aria-label="More rest options">More</button><button class="cap-b solid" onclick="restNext()">Next set</button></div></div>`};
/* tick: never clears an expired timer by itself; updates the +m:ss counter */
function restTick(){const T=ST.timer;if(!T){if(RC_PREV){RC_PREV=null;ST.restRev=(ST.restRev||0)+1;save();restSyncOut();restRenderAll()}return}
  const st=restState(),l=restLeft();
  if(st==='ready'&&!T.fired){T.fired=true;T.readyAt=T.end;save();restSyncOut();restDone();RC_PREV=st;restRenderAll();return}
  if(st==='ready'&&!T.start&&T.readyAt&&Date.now()-T.readyAt>180000){ST.timer=null;restChange();return}
  const fin=st==='resting'&&l<=5;if(st!==RC_PREV||fin!==RC_FINAL){RC_PREV=st;RC_FINAL=fin;restRenderAll();return}
  if(st==='ready'){const v=otTxt();document.querySelectorAll('[data-rs="ot"]').forEach(e=>{if(e.textContent!==v)e.textContent=v});return}
  const off=1-restPct(),txt=restDigits(l);
  document.querySelectorAll('[data-rs="t"]').forEach(e=>{if(e.textContent!==txt)e.textContent=txt});document.querySelectorAll('.rm-b').forEach(b=>{const L=restMiniLabel();if(b.getAttribute('aria-label')!==L)b.setAttribute('aria-label',L)});
  document.querySelectorAll('[data-rs="ring"]').forEach(e=>{const C=+(e.dataset.c||RING);e.setAttribute('stroke-dashoffset',(C*off).toFixed(2))})}
/* rest timer label/next text: safe with cardio steps */
function restCtx(){const T=ST.timer;const r=T&&T.k&&ST.workoutLog[T.k];if(!r)return{ex:'Rest',set:'',next:''};
  const e=r.sections[T.si]&&r.sections[T.si].exs[T.ei];const ex=e?e.n:'Rest';const set=e&&T.ti!=null&&T.ti>=0?`Set ${T.ti+1} of ${e.sets.length} done`:'';
  const L=gSets(r);const i=L.findIndex(p=>p.si===T.si&&p.ei===T.ei&&p.ti===T.ti);const open=p=>!gStepDone(r,p);
  const nx=L.slice(i+1).find(open)||L.find(open);let next='Last set done. Finish when you’re ready.';
  if(nx){const ne=r.sections[nx.si].exs[nx.ei];next=nx.ti<0?`Next: ${ne.n}`:nx.si===T.si&&nx.ei===T.ei?`Next: set ${nx.ti+1} of ${ne.sets.length}`:`Next: ${ne.n} · set ${nx.ti+1} of ${ne.sets.length}`}
  return{ex,set,next}}
/* finishing the workout closes an open rest */
const _finishNow=finishNow;finishNow=function(){const T=ST.timer;if(T&&T.start&&T.k===SESS){restClose(restState()==='ready'?'done':'skip');ST.timer=null;restChange()}if(SESS)logEv(SESS,'workout_completed',{},'wc:'+SESS);_finishNow()};

/* fast repeated taps on ✓ never undo a set */
let TG_LAST={key:'',t:0};
const _toggleSet=toggleSet;toggleSet=function(k,si,ei,ti){const key=k+'|'+si+'|'+ei+'|'+ti;const t=nowMs();if(TG_LAST.key===key&&t-TG_LAST.t<700)return;TG_LAST={key,t};
  const e=gx(k,si,ei),s=e&&e.sets[ti];const was=s&&s.done;_toggleSet(k,si,ei,ti);if(s&&!was&&s.done)logEv(k,'set_completed',{si,ei,ti,set:s.id},'sc:'+s.id+':'+(s.at||''))};

/* ===================== GYM TIME CARD with the new picker ===================== */
function gymCard(r,k){const g=gymTimes(r,k);const ws=startMs(r,k),we=r.endedAt?Date.parse(r.endedAt):null;
  const note=g.live?'Running since you arrived. Tap Left when you leave.':g.tin&&g.tout?'Your time at the gym.':g.tin?'Tap Left when you leave.':'Tap Arrived to add when you got to the gym.';
  const tile=(f,lab,v,extra)=>`<button class="gt-t ${v?'':'empty'}" onclick="gtPick('${f}')" aria-label="${lab}: ${v?clock12(v):'not set'}. Change"><span class="gt-l">${lab}</span><span class="gt-v">${v?clock12(v):f==='timeOut'&&g.live?'In progress':'Add'}</span>${extra||''}</button>`;
  const nextDay=g.tin&&g.tout&&g.tout<g.tin?'<span class="gt-x">next day</span>':'';
  return `<div class="card gt" style="margin-top:14px"><div class="gt-h"><span class="gt-tt">${ic('clock',17)}Gym time</span><span class="gt-d ${g.live?'live':''}" id="gt-dur">${gymDurTxt(g.sec,g.live)}</span></div>
  <div class="gt-g">${tile('timeIn','Arrived',g.tin)}${tile('timeOut','Left',g.tout,nextDay)}</div>
  ${!r.completed&&!g.tout?`<div class="gt-q">${!g.tin?`<button class="chip" onclick="setTime('timeIn',msToHM(nowMs()))">Arrived now</button>`:''}${g.tin?`<button class="chip" onclick="setTime('timeOut',msToHM(nowMs()))">Left now</button>`:''}</div>`:''}
  <div class="small gt-n" id="sess-dur">${note}</div>
  ${ws?`<div class="gt-w"><button class="gt-wr" onclick="gtPick('wStart')"><span>Workout started</span><b>${clock12(msToHM(ws))}</b>${ic('edit',14)}</button>${r.completed&&we?`<button class="gt-wr" onclick="gtPick('wEnd')"><span>Workout finished</span><b>${clock12(msToHM(we))}</b>${ic('edit',14)}</button><div class="gt-wr gt-wd"><span>Workout length</span><b>${fmtHMin((we-ws)/1000)}</b></div>`:''}</div>`:''}</div>`}
function gtPick(f){const k=SESS,r=ST.workoutLog[k];if(!r)return;const g=gymTimes(r,k);const today=k===todayS();const nowHM=msToHM(nowMs());
  const cur=f==='timeIn'?g.tin:f==='timeOut'?g.tout:f==='wStart'?msToHM(startMs(r,k)):msToHM(r.endedAt?Date.parse(r.endedAt):null);
  const title={timeIn:'Arrived at the gym',timeOut:'Left the gym',wStart:'Workout started',wEnd:'Workout finished'}[f];
  const future=v=>today&&(f==='timeIn'||f==='wStart')&&v>nowHM?'That time hasn’t happened yet':'';
  const note=v=>{if(f==='timeOut'&&g.tin&&v<g.tin)return 'Next day: '+fmtHMin(durMins(g.tin,v)*60)+' at the gym';if(f==='timeOut'&&g.tin)return fmtHMin(durMins(g.tin,v)*60)+' at the gym';if(f==='wEnd'){const ws=startMs(r,k);if(ws){const a=msToHM(ws);return (v<a?'Next day · ':'')+fmtHMin(durMins(a,v)*60)+' workout'}}return''};
  openTimePicker({title,value:cur||nowHM,validate:future,note,onOk:v=>{
    if(f==='timeIn'||f==='timeOut'){const prev=r[f]||'';setTime(f,v);logEv(k,'manual_time_correction',{field:f,prev,v})}
    else if(f==='wStart'){const prev=r.startedAt||null;const ms=hmToMs(k,v);r.startedAt=new Date(ms).toISOString();if(r.endedAt&&Date.parse(r.endedAt)<ms)r.endedAt=new Date(Date.parse(r.endedAt)+86400000).toISOString();logEv(k,'manual_time_correction',{field:'startedAt',prev,v});save();upd()}
    else if(f==='wEnd'){const prev=r.endedAt||null;const ws=startMs(r,k);let ms=hmToMs(k,v);if(ws&&ms<ws)ms+=86400000;r.endedAt=new Date(ms).toISOString();logEv(k,'manual_time_correction',{field:'endedAt',prev,v});save();r.completed&&typeof energyStore==='function'&&energyStore(k);upd()}}})}
setTime=function(f,v){const k=SESS,r=ST.workoutLog[k];if(!r)return;if(f==='timeOut'&&v&&!r.timeIn&&r.startedAt)r.timeIn=msToHM(Date.parse(r.startedAt));r[f]=v;if(f==='timeIn'&&v&&!r.startedAt){r.startedAt=new Date(hmToMs(k,v)).toISOString()}
  if(f==='timeOut'){if(v&&r.timeIn&&r.completed&&!r.endedAt){r.endedAt=new Date(hmToMs(k,r.timeIn)+durMins(r.timeIn,v)*60000).toISOString()}}
  save();const c=document.querySelector('.gt');if(c){const x=document.createElement('div');x.innerHTML=gymCard(r,k);c.replaceWith(x.firstElementChild)}};
