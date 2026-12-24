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

const TCAT={active:'Strength sets',cardio:'Cardio',sched:'Planned rest',ext:'Extra rest',wait:'Waiting for equipment',trans:'Changing exercise',paused:'Paused',prep:'Preparation',unclassified:'Not classified'};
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
let TP=null;const PK_ROW=44;
function is24h(){try{const o=new Intl.DateTimeFormat([], {hour:'numeric'}).resolvedOptions();return o.hourCycle==='h23'||o.hourCycle==='h24'||o.hour12===false}catch(_){return false}}
function pkEl(){let el=$('pk');if(!el){el=document.createElement('div');el.id='pk';el.className='pk';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}return el}
/* clock time: draft only until "Set" is pressed */
function openTimePicker(o){const v=(o.value&&/^\d\d?:\d\d$/.test(o.value))?o.value:msToHM(nowMs());const [h,m]=v.split(':').map(Number);TP={kind:'time',o,h,m,orig:o.value||''};pkRender()}
function openDurPicker(o){const s=Math.max(0,Math.round(o.sec||0));TP={kind:'dur',o,sec:s,orig:o.sec};pkRender()}
function pkHM(){return String(TP.h).padStart(2,'0')+':'+String(TP.m).padStart(2,'0')}
function pkCols(){if(TP.kind==='time'){const h24=is24h();const hrs=h24?[...Array(24).keys()].map(i=>({v:i,t:String(i).padStart(2,'0')})):[12,1,2,3,4,5,6,7,8,9,10,11].map(i=>({v:i,t:String(i)}));
    const cols=[{id:'h',items:hrs,lab:'Hour'},{id:'m',items:[...Array(60).keys()].map(i=>({v:i,t:String(i).padStart(2,'0')})),lab:'Minute'}];if(!h24)cols.push({id:'ap',items:[{v:0,t:'AM'},{v:1,t:'PM'}],lab:'AM or PM'});return cols}
  const mh=TP.o.maxH==null?5:TP.o.maxH;const cols=[];if(mh>0)cols.push({id:'H',items:[...Array(mh+1).keys()].map(i=>({v:i,t:i+' h'})),lab:'Hours'});cols.push({id:'M',items:[...Array(60).keys()].map(i=>({v:i,t:i+' min'})),lab:'Minutes'});if(TP.o.secs!==false)cols.push({id:'S',items:[...Array(60).keys()].map(i=>({v:i,t:i+' s'})),lab:'Seconds'});return cols}
function pkVal(id){if(TP.kind==='time'){const h24=is24h();if(id==='h')return h24?TP.h:(TP.h%12===0?12:TP.h%12);if(id==='m')return TP.m;if(id==='ap')return TP.h>=12?1:0}const s=TP.sec;if(id==='H')return Math.floor(s/3600);if(id==='M')return TP.o.maxH===0?Math.min(59,Math.floor(s/60)):Math.floor(s%3600/60);if(id==='S')return s%60}
function pkSetCol(id,v){if(!TP)return;if(TP.kind==='time'){if(id==='m')TP.m=v;else if(id==='h'){if(is24h())TP.h=v;else{const pm=TP.h>=12;TP.h=(v%12)+(pm?12:0)}}else if(id==='ap'){const h12=TP.h%12;TP.h=h12+(v?12:0)}}
  else{const H=Math.floor(TP.sec/3600),M=TP.o.maxH===0?Math.floor(TP.sec/60):Math.floor(TP.sec%3600/60),S=TP.sec%60;const n={H,M,S};n[id]=v;TP.sec=(TP.o.maxH===0?0:n.H*3600)+n.M*60+(TP.o.secs===false?0:n.S)}
  pkReadout()}
function pkLabel(){if(TP.kind==='time')return clock12(pkHM());return fmtDurL(TP.sec)}
function pkErr(){const o=TP.o;if(o.validate){const v=TP.kind==='time'?pkHM():TP.sec;return o.validate(v)||''}return''}
function pkNote(){const o=TP.o;if(o.note){return o.note(TP.kind==='time'?pkHM():TP.sec)||''}return''}
function pkRender(){const el=pkEl();const o=TP.o;const cols=pkCols();
  el.innerHTML=`<div class="pk-scrim" onclick="pkCancel()"></div><div class="pk-sheet glass" tabindex="-1" aria-label="${H(o.title)}">
  <div class="pk-h"><button class="pk-tb" onclick="pkCancel()">Cancel</button><div class="pk-t">${H(o.title)}</div><button class="pk-tb pk-ok" id="pk-ok" onclick="pkOk()">Set</button></div>
  <div class="pk-ro"><input id="pk-in" class="pk-in" value="${H(pkLabel())}" aria-label="Type a ${TP.kind==='time'?'time, like 9:25 am':'duration, like 25:00 or 45 min'}" inputmode="text" autocomplete="off" onfocus="this.select()" onkeydown="if(event.key==='Enter'){pkTyped(this.value);this.blur()}" onblur="pkTyped(this.value)"><div class="pk-note" id="pk-note">${H(pkNote())}</div></div>
  <div class="pk-wheels" style="grid-template-columns:repeat(${cols.length},1fr)"><div class="pk-hl" aria-hidden="true"></div>${cols.map(c=>`<div class="pk-col" id="pkc-${c.id}" data-col="${c.id}" tabindex="0" role="listbox" aria-label="${c.lab}" onkeydown="pkKey(event,'${c.id}')">${'<div class="pk-pad"></div>'.repeat(2)}${c.items.map((it,i)=>`<div class="pk-it" role="option" data-v="${it.v}" onclick="pkTap('${c.id}',${i})">${it.t}</div>`).join('')}${'<div class="pk-pad"></div>'.repeat(2)}</div>`).join('')}</div>
  <div class="pk-q">${TP.kind==='time'?`<button onclick="pkBump(-5)">−5</button><button onclick="pkBump(-1)">−1</button><button class="pk-now" onclick="pkNow()">Now</button><button onclick="pkBump(1)">+1</button><button onclick="pkBump(5)">+5</button>`
    :`<button onclick="pkBump(-60)">−1 m</button><button onclick="pkBump(-15)">−15 s</button><button class="pk-now" onclick="pkReset()">Reset</button><button onclick="pkBump(15)">+15 s</button><button onclick="pkBump(60)">+1 m</button>`}</div>
  ${TP.kind==='dur'&&o.presets?`<div class="pk-pre">${o.presets.map(s=>`<button class="chip" onclick="TP.sec=${s};pkSync(true);pkReadout()">${fmtDurL(s)}</button>`).join('')}</div>`:''}
  <div class="pk-err" id="pk-err" role="alert"></div></div>`;
  el.classList.add('show');document.body.classList.add('pk-open');
  requestAnimationFrame(()=>{if(!TP)return;pkSync(false);cols.forEach(c=>{const col=$('pkc-'+c.id);if(!col)return;let tmr=null;col.addEventListener('scroll',()=>{clearTimeout(tmr);tmr=setTimeout(()=>pkFromScroll(c.id),90)},{passive:true});if('onscrollend' in window)col.addEventListener('scrollend',()=>pkFromScroll(c.id))});pkReadout();const sh=el.querySelector('.pk-sheet');sh&&sh.focus({preventScroll:true})})}
/* scrolling only changes the draft; nothing is saved and the sheet stays open */
function pkFromScroll(id){if(!TP)return;const col=$('pkc-'+id);if(!col)return;const items=col.querySelectorAll('.pk-it');const i=Math.max(0,Math.min(items.length-1,Math.round(col.scrollTop/PK_ROW)));pkSetCol(id,+items[i].dataset.v);items.forEach((it,j)=>it.classList.toggle('sel',j===i))}
function pkSync(smooth){if(!TP)return;pkCols().forEach(c=>{const col=$('pkc-'+c.id);if(!col)return;const items=[...col.querySelectorAll('.pk-it')];const v=pkVal(c.id);const i=Math.max(0,items.findIndex(it=>+it.dataset.v===v));col.scrollTo({top:i*PK_ROW,behavior:smooth&&!RM()?'smooth':'auto'});items.forEach((it,j)=>{it.classList.toggle('sel',j===i);it.setAttribute('aria-selected',j===i)})})}
function pkTap(id,i){if(!TP)return;const col=$('pkc-'+id);col.scrollTo({top:i*PK_ROW,behavior:RM()?'auto':'smooth'});const it=col.querySelectorAll('.pk-it')[i];pkSetCol(id,+it.dataset.v)}
function pkKey(ev,id){if(ev.key!=='ArrowUp'&&ev.key!=='ArrowDown')return;ev.preventDefault();const col=$('pkc-'+id);const items=col.querySelectorAll('.pk-it');let i=Math.round(col.scrollTop/PK_ROW)+(ev.key==='ArrowDown'?1:-1);i=Math.max(0,Math.min(items.length-1,i));pkTap(id,i)}
function pkReadout(){if(!TP)return;const inp=$('pk-in');if(inp&&document.activeElement!==inp)inp.value=pkLabel();const n=$('pk-note');if(n)n.textContent=pkNote();const e=pkErr(),eb=$('pk-err'),ok=$('pk-ok');if(eb)eb.textContent=e;if(ok)ok.disabled=!!e}
function pkBump(d){if(TP.kind==='time'){let t=TP.h*60+TP.m+d;t=((t%1440)+1440)%1440;TP.h=Math.floor(t/60);TP.m=t%60}else{const max=TP.o.maxSec||((TP.o.maxH==null?5:TP.o.maxH)*3600+3599);TP.sec=Math.max(TP.o.minSec||0,Math.min(max,TP.sec+d))}pkSync(true);pkReadout()}
function pkNow(){const d=new Date();TP.h=d.getHours();TP.m=d.getMinutes();pkSync(true);pkReadout()}
function pkReset(){TP.sec=Math.max(0,Math.round(TP.orig||0));pkSync(true);pkReadout()}
/* typed entry: "9:25", "9:25 pm", "2125", "25:00", "45 min", "1h 5m", "90s" */
function pkTyped(txt){if(!TP)return;const s=String(txt||'').trim().toLowerCase();if(!s){pkReadout();return}
  if(TP.kind==='time'){const m=s.match(/^(\d{1,2})(?::|\.|h)?(\d{2})?\s*(a|am|p|pm)?$/);if(!m){pkReadout();return}let h=+m[1],mi=m[2]?+m[2]:0;const ap=m[3];if(ap){if(h>12){pkReadout();return}h=h%12+(ap[0]==='p'?12:0)}else if(!m[2]&&s.length>=3){pkReadout();return}if(h>23||mi>59){pkReadout();return}TP.h=h;TP.m=mi}
  else{let sec=null;let m;if((m=s.match(/^(\d+):(\d{1,2}):(\d{1,2})$/)))sec=+m[1]*3600+ +m[2]*60+ +m[3];else if((m=s.match(/^(\d+):(\d{1,2})$/)))sec=+m[1]*60+ +m[2];else{let t=0,any=false;s.replace(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hours?|m|min|mins|minutes?|s|sec|secs|seconds?)\b/g,(_,n,u)=>{any=true;t+=+n*(u[0]==='h'?3600:u[0]==='m'?60:1)});if(any)sec=Math.round(t);else if(/^\d+(\.\d+)?$/.test(s))sec=Math.round(+s*(TP.o.maxH===0&&+s>=15?1:60))}
    if(sec==null){pkReadout();return}const max=TP.o.maxSec||((TP.o.maxH==null?5:TP.o.maxH)*3600+3599);TP.sec=Math.max(0,Math.min(max,sec))}
  pkSync(true);pkReadout()}
function pkClose(){const el=$('pk');if(el){el.classList.remove('show');el.innerHTML=''}document.body.classList.remove('pk-open');TP=null}
function pkCancel(){const o=TP&&TP.o;pkClose();o&&o.onCancel&&o.onCancel()}
function pkOk(){if(!TP)return;const inp=$('pk-in');if(inp&&document.activeElement===inp)pkTyped(inp.value);if(pkErr())return;const v=TP.kind==='time'?pkHM():TP.sec;const o=TP.o;pkClose();o.onOk(v)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&TP){e.stopPropagation();pkCancel()}},true);

/* ===================== REST: planned + extra rest ===================== */
/* The rest timer counts down the planned rest, then keeps counting UP (+0:15, +1:15 …) until you act.
   On closing, the rest is saved on the set it followed: planned part, extra part, waiting, paused. */
function rClosePart(T,at){const o=T.open;if(!o)return;T.parts=T.parts||[];const a=o.a;if(at>a){if(o.cat==='sched'){const e=T.end;if(at<=e)T.parts.push({cat:'sched',a,b:at});else if(a>=e)T.parts.push({cat:'ext',a,b:at});else{T.parts.push({cat:'sched',a,b:e});T.parts.push({cat:'ext',a:e,b:at})}}else T.parts.push({cat:o.cat,a,b:at})}T.open=null}
function restOpenPart(T,cat,at){T.open={cat,a:at}}
function restOver(){const T=ST.timer;if(!T||T.paused)return 0;return Math.max(0,Math.floor((nowMs()-T.end)/1000))}
function restRecord(T,how,at){const P=(T.parts||[]).filter(p=>p.a<at).map(p=>({cat:p.cat,a:p.a,b:Math.min(p.b,at)}));const sum=c=>P.filter(p=>p.cat===c).reduce((s,p)=>s+(p.b-p.a)/1000,0);
  if(how==='auto')P.forEach(p=>{if(p.cat==='ext')p.cat='unclassified'});if(how==='corrected'){const T0=P.length?P[0].a:at;P.length=0;const pe=Math.min(at,T.end);if(pe>T.start)P.push({cat:'sched',a:T.start,b:pe});if(at>T.end)P.push({cat:'ext',a:T.end,b:at})}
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
function restNext(){const T=ST.timer;if(!T)return;if(precOn()&&T.k&&T.k===SESS){const r=ST.workoutLog[T.k];let hit=null;r.sections.forEach((s,si)=>s.exs.forEach((e,ei)=>{if(hit||isCardio(e))return;const ti=nextOpenSet(e);if(ti>=0&&si*100+ei>=T.si*100+T.ei)hit=[si,ei,ti]}));if(hit){startSet(T.k,hit[0],hit[1],hit[2]);if(OV.indexOf('o-guided')>=0)ovRefresh();return}}restClose('next');_restSkip();const r=SESS&&ST.workoutLog[SESS];if(r&&OV.indexOf('o-session')>=0){const el=document.querySelector('.xc.open .sx-row:not(.done) input, .sx-row:not(.done) input');el&&el.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})}}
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
    else if(f==='wEnd'){const prev=r.endedAt||null;const ws=startMs(r,k);let ms=hmToMs(k,v);if(ws&&ms<ws)ms+=86400000;if(ws&&ms-ws>12*3600000){toast('Finish has to be after the start');return}r.endedAt=new Date(ms).toISOString();logEv(k,'manual_time_correction',{field:'endedAt',prev,v});save();r.completed&&typeof energyStore==='function'&&energyStore(k);upd()}}})}
setTime=function(f,v){const k=SESS,r=ST.workoutLog[k];if(!r)return;if(f==='timeOut'&&v&&!r.timeIn&&r.startedAt)r.timeIn=msToHM(Date.parse(r.startedAt));r[f]=v;if(f==='timeIn'&&v&&!r.startedAt){r.startedAt=new Date(hmToMs(k,v)).toISOString()}
  if(f==='timeOut'){if(v&&r.timeIn&&r.completed&&!r.endedAt){r.endedAt=new Date(hmToMs(k,r.timeIn)+durMins(r.timeIn,v)*60000).toISOString()}}
  save();const c=document.querySelector('.gt');if(c){const x=document.createElement('div');x.innerHTML=gymCard(r,k);c.replaceWith(x.firstElementChild)}};

/* ===================== DURATION PICKER entry points ===================== */
function xmRestCustom(){const e=gx(XM.k,XM.si,XM.ei);openDurPicker({title:'Rest after each set',sec:e.rest||ST.settings.rest||90,maxH:0,minSec:5,maxSec:900,presets:[30,45,60,90,120,150,180,240,300],validate:v=>v<5?'At least 5 seconds':v>900?'Up to 15 minutes':'',onOk:v=>{xmRest(v)}})}
function restDefPick(){openDurPicker({title:'Default rest',sec:ST.settings.rest||90,maxH:0,minSec:15,maxSec:600,presets:[30,45,60,90,120,180,240,300],validate:v=>v<15?'At least 15 seconds':v>600?'Up to 10 minutes':'',onOk:v=>{ST.settings.rest=v;save();rProfile&&rProfile();toast('Default rest '+fmtSec(v))}})}
/* cardio typed-in minutes use the duration picker */
const _cManual=cManual;cManual=function(k,si,ei){_cManual(k,si,ei);const inp=$('cm-min');if(!inp)return;inp.setAttribute('readonly','');inp.placeholder='Tap to choose';inp.classList.add('cm-dur');inp.onclick=()=>openDurPicker({title:'How long?',sec:Math.round((num(inp.value)||0)*60)||1200,maxH:5,secs:true,presets:[30,60,300,600,900,1200,1800,2700,3600],validate:v=>v<1?'Pick a duration':'',onOk:v=>{inp.value=String(Math.round(v/60*100)/100);inp.dataset.sec=v;const lab=inp.previousElementSibling;if(lab)lab.textContent='Duration · '+fmtDurL(v)}})};
const _cManualSave=cManualSave;cManualSave=function(k,si,ei){const inp=$('cm-min');if(inp&&inp.dataset.sec){const n=inp.dataset.sec/60;inp.value=String(n)}_cManualSave(k,si,ei)};

/* ===================== PRECISION MODE: Start set → Complete set ===================== */
function precOn(){return ST.settings.timeMode==='precise'}
function nextOpenSet(e){return(e.sets||[]).findIndex(s=>!s.done)}
function startSet(k,si,ei,ti){const r=ST.workoutLog[k],e=gx(k,si,ei),s=e&&e.sets[ti];if(!s||s.done||s.st)return;const t=nowMs();if(r.pauseOpen){(r.pauses=r.pauses||[]).push({a:r.pauseOpen,b:t});r.pauseOpen=null;logEv(k,'workout_resumed',{})}
  if(ST.timer&&ST.timer.start&&ST.timer.k===k){restClose('next',t);_restSkip()}
  if(r.transOpen){(r.trans=r.trans||[]).push({a:r.transOpen,b:t});r.transOpen=null}
  if(ST.act&&ST.act.k===k){const o=gx(ST.act.k,ST.act.si,ST.act.ei);const os=o&&o.sets[ST.act.ti];if(os&&!os.done&&os.st){(r.acts=r.acts||[]).push({a:os.st,b:t,si:ST.act.si,ei:ST.act.ei,ti:ST.act.ti});delete os.st}}
  s.st=t;ST.act={k,si,ei,ti};r.started=true;if(!r.startedAt)r.startedAt=new Date(t).toISOString();logEv(k,'set_started',{si,ei,ti,set:s.id},'ss:'+s.id+':'+t);save();upd()}
function completeSet(k,si,ei,ti){const s=(gx(k,si,ei)||{sets:[]}).sets[ti];if(s&&s.st&&nowMs()-s.st<1500)return;toggleSet(k,si,ei,ti)}
function precBar(r,k,si,ei){const e=r.sections[si].exs[ei];const ti=nextOpenSet(e);if(ti<0)return'';const s=e.sets[ti];const on=ST.act&&ST.act.k===k&&ST.act.si===si&&ST.act.ei===ei&&ST.act.ti===ti&&s.st;
  return `<div class="prec ${on?'on':''}">${on?`<button class="btn btn-p btn-w prec-b" onclick="completeSet('${k}',${si},${ei},${ti})">${ic('check',20)}Complete set ${ti+1} · <span data-act>${fmtClock((nowMs()-s.st)/1000)}</span></button>`
    :`<button class="btn ${ST.timer&&ST.timer.start&&ST.timer.k===k&&restLeft()>0?'btn-s':'btn-p'} btn-w prec-b" onclick="startSet('${k}',${si},${ei},${ti})">${ic('play',20,'fill')}Start set ${ti+1}</button>`}<div class="prec-n">${on?'Timing this set. Fill in weight and reps, then complete it.':'Precision timing: tap when you start lifting.'}</div></div>`}
const _setRows=setRows;setRows=function(r,k,si,ei){const h=_setRows(r,k,si,ei);if(!precOn()||r.completed||SESS!==k)return h;return precBar(r,k,si,ei)+h};
const _toggleSet2=toggleSet;toggleSet=function(k,si,ei,ti){const rr=ST.workoutLog[k];if(rr&&rr.pauseOpen){const g=gx(k,si,ei),ss=g&&g.sets[ti];if(ss&&!ss.done){(rr.pauses=rr.pauses||[]).push({a:rr.pauseOpen,b:nowMs()});rr.pauseOpen=null;logEv(k,'workout_resumed',{})}}_toggleSet2(k,si,ei,ti);const e=gx(k,si,ei),s=e&&e.sets[ti];if(s&&s.done&&ST.act&&ST.act.k===k&&ST.act.si===si&&ST.act.ei===ei&&ST.act.ti===ti){ST.act=null;save()}
  if(s&&s.done){const r=ST.workoutLog[k];if(r&&r.transOpen){(r.trans=r.trans||[]).push({a:r.transOpen,b:tms(s.at)||nowMs(),est:!s.st});r.transOpen=null;save()}}};
const _gDone=gDone;gDone=function(){const r=ST.workoutLog[SESS];if(precOn()&&GP&&GP.ti>=0){const e=r.sections[GP.si].exs[GP.ei],s=e.sets[GP.ti];if(s&&!s.done&&!s.st){startSet(SESS,GP.si,GP.ei,GP.ti);ovRefresh();return}if(s&&!s.done&&s.st&&nowMs()-s.st<1500)return}_gDone()};
setInterval(()=>{if(!ST.act)return;const e=gx(ST.act.k,ST.act.si,ST.act.ei);const s=e&&e.sets[ST.act.ti];if(!s||!s.st)return;const v=fmtClock((nowMs()-s.st)/1000);document.querySelectorAll('[data-act]').forEach(el=>{if(el.textContent!==v)el.textContent=v})},1000);
/* switch exercise / pause workout from the rest options */
function restSwitch(){const T=ST.timer;const k=(T&&T.k)||SESS;if(T&&T.start){restClose('switch');_restSkip()}const r=ST.workoutLog[k];if(r){r.transOpen=nowMs();logEv(k,'transition_started',{});save()}toast('Changing exercise: timed until your next set')}
function wPause(){const k=SESS||(ST.timer&&ST.timer.k);const r=k&&ST.workoutLog[k];if(!r||r.completed)return;if(ST.timer&&ST.timer.start&&ST.timer.k===k){restClose('pause');_restSkip()}if(!r.pauseOpen){r.pauseOpen=nowMs();logEv(k,'workout_paused',{})}save();upd();toast('Workout paused')}
function wResume(){const k=SESS;const r=k&&ST.workoutLog[k];if(!r||!r.pauseOpen)return;(r.pauses=r.pauses||[]).push({a:r.pauseOpen,b:nowMs()});r.pauseOpen=null;logEv(k,'workout_resumed',{});save();upd()}
const _restMore=restMore;restMore=function(){_restMore();const l=document.querySelector('#sheet-p .rm-list');if(l)l.insertAdjacentHTML('beforeend',`<button class="rm-it" onclick="closeSheet();restSwitch()">${ic('swap',18)}<span><b>Switch exercise</b><small>Time until your next set counts as changing exercise</small></span></button><button class="rm-it" onclick="closeSheet();wPause()">${ic('clock',18)}<span><b>Pause workout</b><small>Stops counting rest; resume from the workout screen</small></span></button>`)};

/* ===================== "YOU WERE AWAY" ===================== */
const AWAY_MIN=10;
function awayMark(){try{localStorage.setItem('ginou.hiddenAt',String(nowMs()))}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)awayMark();else setTimeout(awayCheck,400)});
window.addEventListener('pagehide',awayMark);setTimeout(()=>{try{awayCheck()}catch(_){}},1200);
function awayCheck(){let h=ST&&ST.hiddenAt;if(!h){try{h=+localStorage.getItem('ginou.hiddenAt')||0}catch(_){}}if(ST)ST.hiddenAt=null;try{localStorage.removeItem('ginou.hiddenAt')}catch(_){}if(!h)return;const k=ST.openSess;const r=k&&ST.workoutLog[k];if(!r||r.completed||!r.started)return;const gap=(nowMs()-h)/1000;if(gap<AWAY_MIN*60)return;awaySheet(k,h,nowMs())}
function awaySheet(k,a,b){const mins=Math.round((b-a)/60000);const inRest=ST.timer&&ST.timer.start&&ST.timer.k===k;
  const opt=(cat,t,sub,hi)=>`<button class="rm-it${hi?' rm-hi':''}" onclick="awaySet('${k}',${a},${b},'${cat}')"><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span></button>`;
  openSheet(`<div class="sh-t">You were away for ${mins<60?mins+' minutes':fmtHMin(mins*60)}</div><div class="small" style="margin-top:4px">How should Ginou record this time? Nothing is assumed.</div><div class="rm-list">
  ${opt('ext','Extra rest',inRest?'Suggested: your rest timer was running':'',inRest)}${opt('active','Training','You were lifting')}${opt('wait','Waiting for equipment','')}${opt('trans','Changing exercise','')}${opt('paused','Personal break','Counts as paused')}
  <div class="rm-div"></div><button class="rm-it" onclick="closeSheet();openTimeline('${k}')"><span><b>Edit manually</b><small>Open the timeline</small></span></button>${opt('unclassified','Leave it unclassified','')}</div>`)}
function awaySet(k,a,b,cat){const r=ST.workoutLog[k];if(!r)return;(r.cls=r.cls||[]).push({id:uid('c'),a,b,cat,at:nowMs(),how:'away'});logEv(k,'manual_time_correction',{a,b,cat,how:'away'});save();closeSheet();toast('Saved as '+TCAT[cat].toLowerCase());upd()}

/* ===================== TIMELINE: where every second went ===================== */
function wEnd(r,k){const S=startMs(r,k);if(!S)return null;if(r.endedAt)return Date.parse(r.endedAt);if(r.completed&&r.timeIn&&r.timeOut)return S+durMins(r.timeIn,r.timeOut)*60000;if(!r.completed){if(k===ST.openSess&&nowMs()-S<16*3600000)return nowMs();const L=lastActMs(r);return L&&L>S?L:null}return null}
function lastActMs(r){let m=0;r.sections.forEach(s=>s.exs.forEach(e=>(e.sets||[]).forEach(x=>{const a=tms(x.at);if(x.done&&a>m)m=a;if(x.rest&&x.rest.end>m)m=x.rest.end})));return m||null}
const TPRI={paused:90,cardio:80,active:70,wait:60,ext:50,sched:40,trans:30,prep:25,unclassified:20};
function buildTL(r,k){const S=startMs(r,k),E=wEnd(r,k);const res={S,E,segs:[],tot:{},gymA:null,gymB:null,gymSec:0,workSec:0,untimedCardio:0,detail:false,est:false};
  if(r.timeIn){res.gymA=hmToMs(k,r.timeIn);if(r.timeOut){let b=hmToMs(k,r.timeOut);if(b<res.gymA)b+=86400000;res.gymB=b;res.gymSec=(b-res.gymA)/1000}}
  if(!S||!E||E<=S)return res;res.workSec=(E-S)/1000;const iv=[];
  const add=(a,b,cat,src,meta)=>{a=Math.max(a,S);b=Math.min(b,E);if(b>a)iv.push(Object.assign({a,b,cat,pr:src==='manual'?100:TPRI[cat]||20,src},meta||{}))};
  r.sections.forEach((sec,si)=>sec.exs.forEach((e,ei)=>{
    if(isCardio(e)){(e.sets||[]).forEach((s,ti)=>{if(!s.done||!(s.sec>0))return;const at=tms(s.at);if(s.man||!at){res.untimedCardio+=s.sec;return}add(at-s.sec*1000,at,'cardio','recorded',{si,ei,ti,label:e.n})});
      if(e.live&&e.live.on&&!r.completed){const ls=liveSec(e);add(nowMs()-ls*1000,nowMs(),'cardio','recorded',{si,ei,ti:-1,label:e.n})}return}
    (e.sets||[]).forEach((s,ti)=>{const at=tms(s.at);if(s.done&&s.st&&at&&at>s.st)add(s.st,at,'active','recorded',{si,ei,ti,label:e.n});
      if(!s.done&&s.st&&ST.act&&ST.act.k===k&&ST.act.si===si&&ST.act.ei===ei&&ST.act.ti===ti)add(s.st,nowMs(),'active','recorded',{si,ei,ti,label:e.n});
      const R=s.rest;if(R&&R.parts)R.parts.forEach(p=>add(p.a,p.b,p.cat,R.corrected?'manual':R.how==='auto'?'estimated':'recorded',{si,ei,ti,label:e.n,rest:1}))})}));
  const T=ST.timer;if(T&&T.start&&T.k===k&&!r.completed){const tmp={end:T.end,parts:(T.parts||[]).slice(),open:T.open?Object.assign({},T.open):null};rClosePart(tmp,nowMs());tmp.parts.forEach(p=>add(p.a,p.b,p.cat,'recorded',{si:T.si,ei:T.ei,ti:T.ti,label:(restCtx().ex),rest:1}))}
  (r.acts||[]).forEach(p=>add(p.a,p.b,'active','recorded',{si:p.si,ei:p.ei,ti:p.ti,label:(r.sections[p.si]&&r.sections[p.si].exs[p.ei]||{}).n}));(r.pauses||[]).forEach(p=>add(p.a,p.b,'paused','recorded',{label:'Workout paused'}));if(r.pauseOpen)add(r.pauseOpen,nowMs(),'paused','recorded',{label:'Workout paused'});
  (r.trans||[]).forEach(p=>add(p.a,p.b,'trans',p.est?'estimated':'recorded',{label:'Changing exercise'}));if(r.transOpen)add(r.transOpen,nowMs(),'trans','recorded',{label:'Changing exercise'});
  (r.cls||[]).forEach(p=>add(p.a,p.b,p.cat,'manual',{label:'Your correction',cid:p.id}));res.hasCls=true;
  res.detail=iv.length>0;const u=[...new Set([S,E].concat(...iv.map(v=>[v.a,v.b])))].sort((x,y)=>x-y);
  for(let i=0;i<u.length-1;i++){const a=u[i],b=u[i+1];if(b<=a)continue;let best=null;for(const v of iv)if(v.a<=a&&v.b>=b&&(!best||v.pr>best.pr))best=v;
    const seg=best?{a,b,cat:best.cat,src:best.src,label:best.label,si:best.si,ei:best.ei,ti:best.ti}:{a,b,cat:'unclassified',src:'unclassified'};const L=res.segs[res.segs.length-1];
    if(L&&L.cat===seg.cat&&L.label===seg.label&&L.ti===seg.ti&&L.src===seg.src&&L.b===a)L.b=b;else res.segs.push(seg)}
  res.segs.forEach(s=>{res.tot[s.cat]=(res.tot[s.cat]||0)+(s.b-s.a)/1000});if(res.segs.some(s=>s.src==='estimated'))res.est=true;return res}

/* per exercise and per set */
function exTiming(e){const out={n:e.n,cardio:isCardio(e),done:0,active:0,activeN:0,sched:0,ext:0,wait:0,rests:[],start:null,end:null,dur:0,durSrc:'none',sets:[]};
  if(isCardio(e)){out.done=e.cdone?1:0;out.dur=cTotalSec(e);out.durSrc=out.dur?'recorded':'none';const segs=(e.sets||[]).filter(s=>s.done&&s.sec>0&&s.at);if(segs.length){out.start=Math.min(...segs.map(s=>tms(s.at)-s.sec*1000));out.end=Math.max(...segs.map(s=>tms(s.at)))}return out}
  const done=(e.sets||[]).filter(s=>s.done);out.done=done.length;
  done.forEach((s,i)=>{const at=tms(s.at);const act=s.st&&at&&at>s.st?(at-s.st)/1000:null;if(act!=null){out.active+=act;out.activeN++}const R=s.rest;if(R){out.sched+=R.sched||0;out.ext+=R.ext||0;out.wait+=R.wait||0;out.rests.push((R.sched||0)+(R.ext||0))}
    const st=s.st||at,en=(R&&R.end)||at;if(st&&(out.start==null||st<out.start))out.start=st;if(en&&(out.end==null||en>out.end))out.end=en;
    out.sets.push({i:(e.sets||[]).indexOf(s),txt:setTxt(s,e.mode),active:act,sched:R?R.sched:null,ext:R?R.ext:null,wait:R?R.wait:null,rest:!!R})});
  if(out.start&&out.end&&out.end>out.start){out.dur=(out.end-out.start)/1000;out.durSrc=done[0]&&done[0].st?'recorded':'estimated'}return out}
function prevExTiming(name,k){const keys=Object.keys(ST.workoutLog).filter(x=>x<k).sort().reverse();for(const kk of keys){const r=ST.workoutLog[kk];if(!r||!r.completed)continue;for(const s of r.sections)for(const e of s.exs){if(e.n===name){const t=exTiming(e);if(t.dur)return Object.assign(t,{k:kk})}}}return null}
const SRCL={recorded:'Recorded',estimated:'Estimated',manual:'Your correction',unclassified:'Not recorded'};

/* stacked bar for one workout */
function tlBar(tl,cls){const tot=tl.workSec||1;return `<div class="tl-bar ${cls||''}" aria-hidden="true">${TCAT_ORDER.filter(c=>tl.tot[c]>0).map(c=>`<i class="tc-${c}" style="width:${(tl.tot[c]/tot*100).toFixed(2)}%"></i>`).join('')}</div>`}
function tlLegend(tl){return `<div class="tl-lg">${TCAT_ORDER.filter(c=>tl.tot[c]>=1).map(c=>`<div class="tl-li"><i class="tc-${c}"></i><span>${TCAT[c]}</span><b>${tl.tot[c]>=3600?fmtHMin(tl.tot[c]):fmtDurL(tl.tot[c])}</b></div>`).join('')}</div>`}
/* summary inside the Gym time card */
function timeSummaryHTML(r,k){const tl=buildTL(r,k);if(!tl.workSec)return'';const sb=TCAT_ORDER.filter(c=>c!=='unclassified'&&tl.tot[c]>=1);
  return `<div class="ts"><div class="ts-h"><span>Where the time went</span><button class="link" onclick="openTimeline('${k}')">Timeline ${ic('chev',14)}</button></div>${tlBar(tl)}
  ${sb.length?tlLegend(tl):`<div class="small ts-old">${r.completed?'Detailed timing wasn’t recorded for this workout. Use Start set and the rest timer to see it next time.':'Rest and timed sets will show here as you train.'}</div>`}</div>`}
const _gymCard=gymCard;gymCard=function(r,k){const h=_gymCard(r,k);const pause=r.pauseOpen&&!r.completed?`<div class="wp"><span>${ic('clock',16)}Workout paused</span><button class="btn btn-p btn-sm" onclick="wResume()">Resume</button></div>`:'';return h.replace(/<\/div>$/,'')+timeSummaryHTML(r,k)+'</div>'+pause};

/* full timeline + exercise breakdown */
let TLK=null,TLSEL=null;
function openTimeline(k){TLK=k;TLSEL=null;ovShow('o-time',oTimeline)}
function oTimeline(){const k=TLK,r=ST.workoutLog[k];if(!r)return otop("ovClose('o-time')",'Time');const tl=buildTL(r,k);const S=tl.S,E=tl.E;
  let h=otop("ovClose('o-time')",'Time breakdown')+`<div class="obody tlv"><div class="tl-hero"><div class="tl-big">${tl.gymSec?fmtHMin(tl.gymSec):tl.workSec?fmtHMin(tl.workSec):'—'}</div><div class="small">${tl.gymSec?'at the gym':'workout'} · ${H(r.name||'Workout')} · ${fmtDate?fmtDate(k):k}</div></div>`;
  h+=`<div class="tl-sum">${tl.gymSec?`<div><span>Arrived → left</span><b>${clock12(r.timeIn)} → ${clock12(r.timeOut)}</b></div>`:''}${tl.workSec?`<div><span>Workout</span><b>${fmtHMin(tl.workSec)}</b></div>`:''}${['active','sched','ext','cardio','trans','wait','paused','unclassified'].map(c=>tl.tot[c]>=1?`<div><span><i class="dot tc-${c}"></i>${TCAT[c]}</span><b>${fmtDurL(tl.tot[c])}</b></div>`:'').join('')}${tl.untimedCardio?`<div><span>Cardio typed in (no clock time)</span><b>${fmtDurL(tl.untimedCardio)}</b></div>`:''}</div>`;
  if(S&&E&&tl.segs.length){const W=E-S;h+=`<div class="sec">Timeline</div><div class="tl-track" role="list" aria-label="Workout timeline" onclick="tlPickX(event,${S},${W})">${tl.segs.map((s,i)=>`<button role="listitem" class="tl-seg tc-${s.cat} ${TLSEL===i?'sel':''} ${s.src==='estimated'?'est':''}" style="left:${((s.a-S)/W*100).toFixed(3)}%;width:${Math.max(.6,(s.b-s.a)/W*100).toFixed(3)}%" onclick="TLSEL=${i};ovRefresh()" aria-label="${TCAT[s.cat]}${s.label?', '+H(s.label):''}, ${fmtDurL((s.b-s.a)/1000)}"></button>`).join('')}</div><div class="tl-ax"><span>${clock12(msToHM(S))}</span><span>${clock12(msToHM(E))}</span></div>`;
    const s=TLSEL!=null&&tl.segs[TLSEL];h+=s?`<div class="tl-det"><div class="tl-dt"><i class="dot tc-${s.cat}"></i><b>${TCAT[s.cat]}</b><span class="tl-src ${s.src}">${SRCL[s.src]||''}</span></div>${s.label&&s.label!=='Your correction'?`<div>${H(s.label)}${s.ti!=null&&s.ti>=0?' · set '+(s.ti+1):''}</div>`:''}<div class="small">${segRange(s.a,s.b)} · ${fmtDurL((s.b-s.a)/1000)}</div><button class="btn btn-s btn-sm" style="margin-top:10px" onclick="tlRecat(${s.a},${s.b})">${ic('edit',15)}Change category</button></div>`:`<div class="small tl-hint">Tap a part of the timeline to see what it was${tl.detail?'':'. This workout has no detailed timing, so it’s all “not classified”'}.</div>`;
    if((r.cls||[]).length)h+=`<button class="link" style="margin-top:8px" onclick="tlUndo('${k}')">Undo last correction</button>`}
  else h+=`<div class="small" style="margin-top:12px">No start and finish time for this workout, so there’s no timeline.</div>`;
  h+=`<div class="sec">Exercises</div>`;r.sections.forEach(sec=>sec.exs.forEach(e=>{const t=exTiming(e);if(!t.done&&!t.dur)return;const pv=prevExTiming(e.n,k);
    const parts=[t.dur?`<b>${fmtDurL(t.dur)}</b> ${t.durSrc==='estimated'?'<span class="tl-src estimated">est.</span>':''}`:'<b>—</b>',t.activeN?`${fmtDurL(t.active)} sets`:'',t.sched?`${fmtDurL(t.sched)} rest`:'',t.ext?`${fmtDurL(t.ext)} extra`:''].filter(Boolean).join(' · ');
    h+=`<details class="tx"><summary><span class="tx-n">${H(e.n)}</span><span class="tx-s">${parts}</span></summary><div class="tx-b">
    ${t.cardio?`<div class="small">${t.dur?'Cardio time '+fmtDurL(t.dur):'No time recorded'}.</div>`:`<div class="tx-g"><div><span>Sets</span><b>${t.done}</b></div><div><span>Avg set</span><b>${t.activeN?fmtDurL(t.active/t.activeN):'not recorded'}</b></div><div><span>Avg rest</span><b>${t.rests.length?fmtDurL(t.rests.reduce((a,b)=>a+b,0)/t.rests.length):'not recorded'}</b></div><div><span>Longest rest</span><b>${t.rests.length?fmtDurL(Math.max(...t.rests)):'—'}</b></div></div>
    ${t.start?`<div class="small">${clock12(msToHM(t.start))} – ${clock12(msToHM(t.end))}${t.durSrc==='estimated'?' · from your first logged set (start wasn’t timed)':''}</div>`:''}
    ${pv?`<div class="small">Last time (${sDate(pv.k)}): ${fmtDurL(pv.dur)}</div>`:''}
    <div class="tx-sets">${t.sets.map(s=>`<div class="tx-set"><b>Set ${s.i+1}</b><span>${H(s.txt)}</span><span>Active ${s.active!=null?fmtDurL(s.active):'<em>not recorded</em>'}</span><span>${s.rest?`Rest ${fmtDurL(s.sched)}${s.ext?` · extra ${fmtDurL(s.ext)}`:''}${s.wait?` · waiting ${fmtDurL(s.wait)}`:''}`:'Rest <em>not recorded</em>'}</span></div>`).join('')}</div>`}</div></details>`}));
  return h+`<div class="small" style="margin:18px 0 8px">Gym time and workout time contain the parts above; they’re never added on top. Recorded = timed by Ginou; estimated = worked out from other times; not recorded = Ginou doesn’t know, so nothing is made up.</div></div>`}
function tlRecat(a,b){const k=TLK;openSheet(`<div class="sh-t">What was this time?</div><div class="small" style="margin-top:4px">${clock12(msToHM(a))} – ${clock12(msToHM(b))} · ${fmtDurL((b-a)/1000)}. Your original data is kept; this only changes how it’s counted.</div><div class="rm-list">${['active','sched','ext','cardio','wait','trans','paused','prep','unclassified'].map(c=>`<button class="rm-it" onclick="awaySet('${k}',${a},${b},'${c}');ovRefresh()"><i class="dot tc-${c}"></i><span><b>${TCAT[c]}</b></span></button>`).join('')}</div>`)}
function tlUndo(k){const r=ST.workoutLog[k];if(!r||!(r.cls||[]).length)return;const c=r.cls.pop();(r.clsUndone=r.clsUndone||[]).push(Object.assign(c,{undoneAt:nowMs()}));save();ovRefresh();upd()}

/* ===================== STAIRMASTER: calibrate once ===================== */
function stairShape(L){return 24+7*(Math.max(1,Math.min(20,L))-1)}
function stairSPM(L){const c=(ST.settings.stairCal||[]).filter(p=>p.lvl>0&&p.spm>0).sort((a,b)=>a.lvl-b.lvl);if(!c.length||!(L>0))return null;
  const ex=c.find(p=>p.lvl===L);if(ex)return ex.spm;if(c.length===1)return c[0].spm*stairShape(L)/stairShape(c[0].lvl);
  let a=c[0],b=c[1];for(let i=0;i<c.length-1;i++){if(L>=c[i].lvl&&L<=c[i+1].lvl){a=c[i];b=c[i+1];break}if(L>c[i+1].lvl){a=c[i];b=c[i+1]}}
  return Math.max(1,a.spm+(b.spm-a.spm)*(L-a.lvl)/(b.lvl-a.lvl))}
stairSteps=function(e){let n=0,ok=false;(e.sets||[]).forEach(s=>{if(s.done&&s.lvl>0&&s.sec>0){const v=stairSPM(s.lvl);if(v){n+=v*s.sec/60;ok=true}}});return ok?Math.round(n/10)*10:null};
function stairCalSheet(){const c=(ST.settings.stairCal||[])[0]||{};openSheet(`<div class="sh-t">StairMaster steps</div><div class="sh-s">Climb one minute at a level you use and count your steps (or read them off the machine). Ginou only estimates steps from this; without it, steps show as not recorded.</div>
  <div class="cal-row" style="margin-top:14px"><label class="f"><div class="lbl">Level</div><input id="sc-l" class="inp" inputmode="numeric" value="${c.lvl||''}" placeholder="8"></label><label class="f"><div class="lbl">Steps per minute</div><input id="sc-s" class="inp" inputmode="numeric" value="${c.spm||''}" placeholder="70"></label></div>
  <button class="btn btn-p btn-w" style="margin-top:14px" onclick="stairCalSave()">Save calibration</button>${c.lvl?`<button class="btn btn-s btn-w" style="margin-top:8px" onclick="ST.settings.stairCal=[];save();closeSheet();rProfile();toast('Calibration removed')">Remove calibration</button>`:''}`)}
function stairCalSave(){const l=Math.round(num($('sc-l').value)),s=Math.round(num($('sc-s').value));if(!(l>=1&&l<=20)){toast('Level must be 1–20');return}if(!(s>=10&&s<=200)){toast('Steps per minute must be 10–200');return}ST.settings.stairCal=[{lvl:l,spm:s,at:nowMs()}];save();closeSheet();rProfile();toast('Saved: level '+l+' = '+s+' steps/min')}

/* ===================== SETTINGS: timing ===================== */
const _restSetHTML=restSetHTML;restSetHTML=function(){const se=ST.settings,c=(se.stairCal||[])[0];const pm=precOn();
  const row=(l,s,ctl)=>`<div class="set-r"><span class="set-l">${l}${s?`<div class="small" style="font-weight:500">${s}</div>`:''}</span>${ctl}</div>`;
  return _restSetHTML()+`<div class="sgroup">Workout timing</div><div class="set">
  ${row('Set timing',pm?'Tap Start set when you begin lifting and Complete set when you finish':'Records when you tick sets; set length isn’t timed',`<div class="seg seg-sm" role="group" aria-label="Set timing"><button class="${pm?'':'on'}" aria-pressed="${!pm}" onclick="ST.settings.timeMode='auto';save();rProfile()">Automatic</button><button class="${pm?'on':''}" aria-pressed="${pm}" onclick="ST.settings.timeMode='precise';save();rProfile()">Precision</button></div>`)}
  ${row('StairMaster steps',c?`Level ${c.lvl} = ${c.spm} steps/min`:'Not calibrated, so steps aren’t estimated',`<button class="btn btn-s btn-sm" onclick="stairCalSheet()">${c?'Change':'Calibrate'}</button>`)}
  ${row('Gym time','Time at the gym, rest and sets over any period',`<button class="btn btn-s btn-sm" onclick="openGymDash()">Open</button>`)}</div>`};

/* ===================== GYM TIME DASHBOARD ===================== */
let GD={p:'week',a:null,b:null};
function gdRange(){const t=pd(todayS());const D=x=>ds(x);let a,b=new Date(t),pa,pb;
  if(GD.p==='today'){a=new Date(t);pa=new Date(t);pa.setDate(pa.getDate()-1);pb=new Date(pa)}
  else if(GD.p==='week'){a=new Date(t);const w=(a.getDay()+6)%7;a.setDate(a.getDate()-w);b=new Date(a);b.setDate(b.getDate()+6);pa=new Date(a);pa.setDate(pa.getDate()-7);pb=new Date(a);pb.setDate(pb.getDate()-1)}
  else if(GD.p==='month'){a=new Date(t.getFullYear(),t.getMonth(),1,12);b=new Date(t.getFullYear(),t.getMonth()+1,0,12);pa=new Date(t.getFullYear(),t.getMonth()-1,1,12);pb=new Date(t.getFullYear(),t.getMonth(),0,12)}
  else if(GD.p==='year'){a=new Date(t.getFullYear(),0,1,12);b=new Date(t.getFullYear(),11,31,12);pa=new Date(t.getFullYear()-1,0,1,12);pb=new Date(t.getFullYear()-1,11,31,12)}
  else if(GD.p==='custom'&&GD.a&&GD.b){a=pd(GD.a<GD.b?GD.a:GD.b);b=pd(GD.a<GD.b?GD.b:GD.a);const n=Math.round((b-a)/864e5)+1;pb=new Date(a);pb.setDate(pb.getDate()-1);pa=new Date(pb);pa.setDate(pa.getDate()-n+1)}
  else{const ks=Object.keys(ST.workoutLog).sort();a=ks.length?pd(ks[0]):new Date(t);b=new Date(t);pa=pb=null}
  return{a:D(a),b:D(b),pa:pa&&D(pa),pb:pb&&D(pb)}}
function gdStats(a,b){const z={n:0,gym:0,gymN:0,work:0,workN:0,cat:{},rests:[],ks:[],longest:null,ext:0,un:0};if(!a)return z;
  Object.keys(ST.workoutLog).filter(k=>k>=a&&k<=b).sort().forEach(k=>{const r=ST.workoutLog[k];if(!r||!r.started&&!r.completed)return;if(typeof isWorkout==='function'&&!isWorkout(r))return;
    const tl=buildTL(r,k);if(!tl.workSec&&!tl.gymSec)return;z.n++;z.ks.push(k);if(tl.gymSec){z.gym+=tl.gymSec;z.gymN++}if(tl.workSec){z.work+=tl.workSec;z.workN++}
    Object.keys(tl.tot).forEach(c=>z.cat[c]=(z.cat[c]||0)+tl.tot[c]);const L=tl.gymSec||tl.workSec;if(!z.longest||L>z.longest.s)z.longest={k,s:L};
    r.sections.forEach(s=>s.exs.forEach(e=>(e.sets||[]).forEach(st=>{if(st.rest)z.rests.push((st.rest.sched||0)+(st.rest.ext||0))})))});
  z.ext=z.cat.ext||0;z.un=z.cat.unclassified||0;return z}
function gdPct(cur,prev){if(!prev)return'';const d=(cur-prev)/prev*100;if(Math.abs(d)<1)return'same as before';return(d>0?'+':'')+Math.round(d)+'% vs before'}
function gdBuckets(R){const out=[];const A=pd(R.a),B=pd(R.b);const days=Math.round((B-A)/864e5)+1;const byDay=days<=31;
  if(byDay){for(let i=0;i<days;i++){const d=new Date(A);d.setDate(d.getDate()+i);const k=ds(d);out.push({a:k,b:k,l:days<=7?['Mo','Tu','We','Th','Fr','Sa','Su'][(d.getDay()+6)%7]:(d.getDate()===1||d.getDate()%5===0?String(d.getDate()):'')})}}
  else{let d=new Date(A.getFullYear(),A.getMonth(),1,12);while(d<=B&&out.length<60){const e=new Date(d.getFullYear(),d.getMonth()+1,0,12);out.push({a:ds(d)<R.a?R.a:ds(d),b:ds(e)>R.b?R.b:ds(e),l:['J','F','M','A','M','J','J','A','S','O','N','D'][d.getMonth()]});d=new Date(d.getFullYear(),d.getMonth()+1,1,12)}if(out.length>24)out.splice(0,out.length-24)}
  return out.map(x=>Object.assign(x,{s:gdStats(x.a,x.b)}))}
function gdInsights(z,p){const I=[];if(!z.n)return I;const work=z.work||1;const rest=(z.cat.sched||0)+(z.cat.ext||0);
  if(z.ext>60&&rest)I.push(`Rest past your timer: <b>${fmtDurL(z.ext)}</b> (${Math.round(z.ext/rest*100)}% of all rest).`);
  if(z.un/work>.3)I.push(`<b>${Math.round(z.un/work*100)}%</b> of workout time isn’t classified. Using the rest timer (or Precision timing) fills this in.`);
  if(z.cat.active&&rest)I.push(`For every minute of lifting you rested <b>${(rest/z.cat.active).toFixed(1)} min</b>.`);
  if(p&&p.n&&z.workN&&p.workN){const a=z.work/z.workN,b=p.work/p.workN;if(Math.abs(a-b)>120)I.push(`Average workout was <b>${fmtDurL(Math.abs(a-b))} ${a>b?'longer':'shorter'}</b> than the period before.`)}
  if(z.cat.wait>60)I.push(`You waited for equipment <b>${fmtDurL(z.cat.wait)}</b> in total.`);
  if(!I.length)I.push('Keep using the rest timer and Ginou will show where your time goes.');return I}
function openGymDash(){if(typeof closeSheet==='function')closeSheet();ovShow('o-gym',oGymDash)}
function gdSet(p){GD.p=p;if(p==='custom'&&!GD.a){const t=pd(todayS());const a=new Date(t);a.setDate(a.getDate()-29);GD.a=ds(a);GD.b=ds(t)}ovRefresh()}
function oGymDash(){const R=gdRange(),z=gdStats(R.a,R.b),P=R.pa?gdStats(R.pa,R.pb):null;const per=[['today','Today'],['week','Week'],['month','Month'],['year','Year'],['life','Lifetime'],['custom','Custom']];
  let h=otop("ovClose('o-gym')",'Gym time')+`<div class="obody"><div class="gd-per" role="group" aria-label="Period">${per.map(([k,l])=>`<button class="chip ${GD.p===k?'on':''}" aria-pressed="${GD.p===k}" onclick="gdSet('${k}')">${l}</button>`).join('')}</div>`;
  if(GD.p==='custom')h+=`<div class="cal-row" style="margin-top:10px"><label class="f"><div class="lbl">From</div><input type="date" class="inp" value="${GD.a}" max="${todayS()}" onchange="GD.a=this.value;ovRefresh()"></label><label class="f"><div class="lbl">To</div><input type="date" class="inp" value="${GD.b}" max="${todayS()}" onchange="GD.b=this.value;ovRefresh()"></label></div>`;
  if(!z.n)return h+`<div class="gd-in" style="margin-top:16px">No timed workouts in this period. Arrive and leave times, the rest timer and finished workouts all show up here.</div></div>`;
  const T=(l,v,sub,up)=>`<div class="gd-t"><span>${l}</span><b>${v}</b>${sub?`<small class="${up?'gd-up':''}">${sub}</small>`:''}</div>`;const rest=(z.cat.sched||0)+(z.cat.ext||0);
  h+=`<div class="gd-hero"><span>At the gym</span><b>${z.gymN?fmtHMin(z.gym):'Not recorded'}</b><small>${P&&P.gym?gdPct(z.gym,P.gym):z.gymN<z.n?`${z.gymN} of ${z.n} visits have arrive and leave times`:''}</small></div><div class="gd-big">${''&&T('At the gym',z.gymN?fmtHMin(z.gym):'not recorded',P&&P.gym?gdPct(z.gym,P.gym):z.gymN<z.n?`${z.gymN} of ${z.n} visits have times`:'')}${T('Workouts',String(z.n),P?gdPct(z.n,P.n):'')}
  ${T('Avg workout',z.workN?fmtHMin(z.work/z.workN):'—',P&&P.workN?gdPct(z.work/z.workN,P.work/P.workN):'')}${T('Avg at gym',z.gymN?fmtHMin(z.gym/z.gymN):'—','')}
  ${T('Lifting',z.cat.active?fmtHMin(z.cat.active):'not recorded',z.cat.active?'':'Use Precision timing')}${T('Rest',rest?fmtHMin(rest):'—',z.ext?fmtDurL(z.ext)+' past the timer':'',z.ext>0)}
  ${z.cat.cardio?T('Cardio',fmtHMin(z.cat.cardio),''):''}${z.longest?T('Longest',fmtHMin(z.longest.s),sDate(z.longest.k)):''}</div>`;
  const B=gdBuckets(R);const mx=Math.max(1,...B.map(x=>x.s.work||x.s.gym));
  if(B.length>1){h+=`<div class="sec">Time per ${B[0].a===B[0].b?'day':'month'}</div><div class="gd-bars" role="img" aria-label="Workout time per ${B[0].a===B[0].b?'day':'month'}">${B.map(x=>{const w=x.s.work||x.s.gym;const H=w/mx*100;return `<button class="gd-col" onclick="${x.s.ks.length===1?`openTimeline('${x.s.ks[0]}')`:x.s.ks.length?`GD.p='custom';GD.a='${x.a}';GD.b='${x.b}';ovRefresh()`:''}" aria-label="${x.l}: ${w?fmtDurL(w):'no workout'}"><div class="gd-stack" style="height:${H.toFixed(1)}%">${w?TCAT_ORDER.filter(c=>x.s.cat[c]>0).map(c=>`<i class="tc-${c}" style="flex:${x.s.cat[c].toFixed(0)}"></i>`).join(''):''}</div><div class="gd-lab">${x.l}</div></button>`}).join('')}</div>`}
  const tot={tot:z.cat,workSec:z.work};h+=`<div class="sec">Where the time went</div>${tlBar(tot)}${tlLegend(tot)}`;
  if(z.rests.length>2){const bins=[[0,60,'< 1 min'],[60,120,'1–2 min'],[120,180,'2–3 min'],[180,300,'3–5 min'],[300,1e9,'5+ min']];const cs=bins.map(b=>z.rests.filter(v=>v>=b[0]&&v<b[1]).length);const m=Math.max(1,...cs);
    h+=`<div class="sec">Rest lengths</div><div class="gd-dist">${bins.map((b,i)=>`<div class="gd-dr"><span>${b[2]}</span><i style="width:${(cs[i]/m*100).toFixed(0)}%"></i><b>${cs[i]}</b></div>`).join('')}</div>`}
  h+=`<div class="sec">Insights</div><div class="gd-ins">${gdInsights(z,P).map(t=>`<div class="gd-in">${t}</div>`).join('')}</div>`;
  h+=`<div class="sec">Workouts</div>${z.ks.slice().reverse().slice(0,40).map(k=>{const r=ST.workoutLog[k],tl=buildTL(r,k);return `<button class="gd-row" onclick="openTimeline('${k}')"><span><b>${H(r.name||'Workout')}</b><small>${sDate(k)}${r.timeIn?` · ${hmRange(r.timeIn,r.timeOut)}`:''}</small></span><span style="display:flex;align-items:center;gap:4px"><b>${fmtHMin(tl.gymSec||tl.workSec)}</b>${ic('chev',16)}</span></button>`}).join('')}`;
  return h+'</div>'}
/* entry from Progress */
const _rProgressW=rProgress;rProgress=function(){_rProgressW();const el=$('t-progress');if(!el||el.querySelector('.gd-entry'))return;const any=Object.keys(ST.workoutLog).some(k=>ST.workoutLog[k]&&(ST.workoutLog[k].timeIn||ST.workoutLog[k].startedAt));if(!any)return;
  const head=el.querySelector('.pagehead');const anchor=head&&head.nextElementSibling;const html=`<button class="gd-row gd-entry" onclick="openGymDash()"><span><b>Gym time</b><small>Time at the gym, lifting, rest and where it all went</small></span>${ic('chev',18)}</button>`;
  if(anchor)anchor.insertAdjacentHTML('beforebegin',html);else el.insertAdjacentHTML('beforeend',html)};

const _restCompactW=restCompact;restCompact=function(where){const T=ST.timer;if(T&&T.k&&SESS&&T.k!==SESS&&(where||'s')==='s')return'';return _restCompactW(where)};
function tlPickX(ev,S,W){if(ev.target.classList.contains('tl-seg'))return;const r=ev.currentTarget.getBoundingClientRect();const t=S+(ev.clientX-r.left)/r.width*W;const tl=buildTL(ST.workoutLog[TLK],TLK);let bi=0,bd=1e15;tl.segs.forEach((s,i)=>{const d=t<s.a?s.a-t:t>s.b?t-s.b:0;if(d<bd){bd=d;bi=i}});TLSEL=bi;ovRefresh()}

function sDate(k){const d=pd(k);return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
function hmRange(a,b){const A=clock12(a),B=b?clock12(b):'';if(!B)return A;return (A.slice(-2)===B.slice(-2)?A.slice(0,-3):A)+'–'+B}
function segRange(a,b){const o={hour:'numeric',minute:'2-digit'};if(b-a<120000)o.second='2-digit';const f=x=>new Date(x).toLocaleTimeString('en-US',o);return f(a)+' – '+f(b)}

/* ===================== REST CLOCK v2 (Liquid Glass) ===================== */
function rcDid(T){const r=T.k&&ST.workoutLog[T.k];const e=r&&r.sections[T.si]&&r.sections[T.si].exs[T.ei];const s=e&&T.ti!=null&&e.sets[T.ti];if(!e||T.ti==null||T.ti<0)return'';
  const m=e.mode||'weight';const v=s&&s.done?(m==='time'?(s.sec||0)+'s':m==='dist'?(s.dist||0)+dunit():(s.w?toDisp(s.w)+' '+unit()+' × ':'')+(s.r||0)):'';return `${H(e.n)} · set ${T.ti+1}/${e.sets.length}${v?' · '+v:''}`}
function rcEnds(T){if(T.paused)return'Paused';const d=new Date(T.end);return 'Ends '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
restCard=function(where){const T=ST.timer;if(!T)return'';if(where==='g'||(where==='s'&&!ST.settings.restBig))return restCompact(where);
  const st=restState(),ready=st==='ready'&&T.start,step=restStep(),c=restCtx();const gid='rcg-'+where;const nx=String(c.next||'').replace(/^Next: /,'');const did=rcDid(T);
  const fin=st==='resting'&&restLeft()<=5;const pct=ready?1:restPct();
  const ring=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F59E0B"/><stop offset="1" stop-color="#EA6113"/></linearGradient></defs><circle cx="50" cy="50" r="44" class="rk-tr"/><circle cx="50" cy="50" r="44" class="rk-pr" stroke="url(#${gid})" ${ready?'':'data-rs="ring"'} stroke-dasharray="${RING.toFixed(1)}" stroke-dashoffset="${(RING*(1-pct)).toFixed(1)}" transform="rotate(-90 50 50)"/></svg>`;
  const min=where==='s'?`<button class="rk-min" onclick="ST.settings.restBig=false;save();restRenderAll()" aria-label="Make the rest timer smaller">${ic('down',16)}</button>`:'';
  const ctx=`<div class="rk-ctx">${did?`<span class="rk-did">${did}</span>`:''}${nx?`<span class="rk-nx">${ic('chev',13)}${H(nx)}</span>`:''}</div>`;
  if(ready){const w=T.waiting;return `<div class="rk glass ready ${w?'wait':''}" data-rc="${where}" role="timer" aria-label="Rest complete, extra rest ${otTxt()}">${min}
    <div class="rk-top"><span class="rk-chip ot"><i></i>${w?'Waiting for equipment':'Rest complete'}</span></div>
    <div class="rk-ring">${ring}<div class="rk-in"><span class="rk-cap">${w?'Waiting':'Extra rest'}</span><b class="rk-t ot" data-rs="ot">${otTxt()}</b><span class="rk-sub">Planned ${fmtClock(T.plan||T.dur)}</span></div></div>${ctx}
    <div class="rk-ctl two"><button class="rk-b" onclick="restAdj(${step})" aria-label="Extend rest by ${step} seconds">+${step}s</button><button class="rk-b" onclick="restMore()">More</button></div>
    <button class="rk-go" onclick="restNext()">${ic('play',17,'fill')}Start next set</button></div>`}
  return `<div class="rk glass ${st} ${fin?'final':''}" data-rc="${where}" role="timer" aria-label="Rest timer">${min}
  <div class="rk-top"><span class="rk-chip"><i></i>${T.paused?'Paused':'Resting'}</span></div>
  <div class="rk-ring">${ring}<div class="rk-in"><span class="rk-cap">${ic('bell',13)}${rcEnds(T)}</span><b class="rk-t" data-rs="t" aria-live="off">${restDigits(restLeft())}</b><span class="rk-sub">of ${fmtClock(T.plan||T.dur)}</span></div></div>${ctx}
  <div class="rk-ctl"><button class="rk-b" onclick="restAdj(-${step})" aria-label="${step} seconds less">−${step}</button><button class="rk-pp" onclick="restToggle()" aria-label="${T.paused?'Resume':'Pause'}">${T.paused?ic('play',22,'fill'):ic('pause',22)}</button><button class="rk-b" onclick="restAdj(${step})" aria-label="${step} seconds more">+${step}</button></div>
  <div class="rk-ctl two"><button class="rk-b" onclick="restMore()">More</button><button class="rk-b" onclick="restSkip()">Skip rest</button></div>
  ${where==='sh'&&T.k&&ST.workoutLog[T.k]?`<button class="rk-b wide" onclick="closeSheet();startSession('${T.k}')">${ic('dumbbell',16)}Open workout</button>`:''}</div>`};

/* ===================== MUSCLE MAP (Progress · Sets per muscle) =====================
   Artwork: assets/muscle-map/body.png (supplied, unchanged) + SVG masks in the same 1254×1254 space.
   Masks are the left half of each figure; each is mirrored around its figure's centerline (x=330 front, x=927 back).
   Map region → Ginou muscle id (REGIONS):
     Chest→Chest · Shoulders→Shoulders · Biceps→Biceps · Triceps→Triceps · Forearms→Forearms
     Abs + Obliques→Core · Traps + Upper back + Lats + Lower back→Back (one Back total here, no invented sub-totals;
     the separate Traps mask is used by Muscle discovery's back sub-filters)
     Glutes→Glutes · Quads→Quads · Hamstrings→Hamstrings · Calves→Calves · Adductors→Hips   */
const MM_REG=[
['Chest','Chest',330,'M327 235 Q325 216 257 220 Q217 252 215 293 Q240 351 314 325 Q334 319 327 235Z'],
['Shoulders','Shoulders',330,'M250 226 C208 199 145 244 157 321 Q179 299 209 293 Q220 251 250 226Z'],
['Shoulders','Shoulders',927,'M849 231 C811 191 747 249 752 311 Q767 292 799 287 Q831 267 849 231Z'],
['Biceps','Biceps',330,'M208 301 Q164 317 143 389 Q149 438 176 411 Q221 344 208 301Z'],
['Forearms','Forearms',330,'M131 395 Q102 419 91 468 L60 560 L88 574 Q119 525 147 495 Q167 459 171 423 Q142 439 131 395Z'],
['Forearms','Forearms',927,'M722 401 Q696 427 684 486 L658 568 L684 577 Q718 522 743 495 Q763 469 771 418 Q746 460 722 401Z'],
['Abs','Core',330,'M326 329 Q298 332 276 352 Q282 392 282 424 Q281 490 307 523 L327 524Z'],
['Obliques','Core',330,'M230 350 Q252 382 239 446 Q229 486 294 516 Q273 472 273 409Z'],
['Quads','Quads',330,'M204 643 Q186 733 216 802 Q239 767 260 811 Q294 796 294 738 L281 652 Q246 640 204 643Z'],
['Adductors','Hips',330,'M289 654 L324 661 Q316 702 302 733Z'],
['Calves','Calves',330,'M200 858 Q186 880 186 915 Q188 948 200 966 Q210 940 212 905 Q211 878 200 858Z M258 872 Q272 895 272 925 Q270 952 260 968 Q248 945 247 915 Q248 890 258 872Z'],
['Traps','Back',927,'M889 173 L818 213 Q866 214 924 349 L924 231Z'],
['Upper back','Back',927,'M852 236 Q829 273 803 293 Q819 337 882 304Z'],
['Lats','Back',927,'M814 322 Q830 342 884 308 L912 355 L882 422 Q835 398 814 322Z'],
['Lower back','Back',927,'M888 425 L920 358 L923 493 L912 493Z'],
['Triceps','Triceps',927,'M796 295 Q744 308 733 392 Q740 460 771 411 Q819 347 796 295Z'],
['Glutes','Glutes',927,'M922 503 Q832 495 827 529 L814 590 Q848 638 913 617 Q928 609 922 503Z'],
['Hamstrings','Hamstrings',927,'M801 644 Q785 725 815 807 Q847 784 866 852 Q885 796 899 655Z'],
['Adductors','Hips',927,'M906 654 L922 659 L898 737Z'],
['Calves','Calves',927,'M816 839 C763 903 765 975 799 1002 Q817 1017 827 978 Q866 1020 865 930 Q861 879 845 850Z']];
const MM_COL=['#8A3F22','#C9501C','#EA6113','#F59E0B'];
/* totals: each completed working set counts once per primary muscle (secondary kept separate, half weight shown as +n). Cardio never counts. */
function mmTotals(a,b){const P={},S={},EX={},DAYS={};let unmapped=0;REGIONS.forEach(m=>{P[m]=0;S[m]=0;EX[m]={};DAYS[m]=new Set()});
  if(a)Object.keys(ST.workoutLog).forEach(k=>{if(k<a||k>b)return;const r=ST.workoutLog[k];if(!r||!Array.isArray(r.sections))return;r.sections.forEach(s=>(s.exs||[]).forEach(e=>{if(isCardio(e))return;
    const n=(e.sets||[]).filter(x=>x&&x.done&&x.t!=='warm').length;if(!n)return;const mm=exMuscles(e.n)||{prim:[],sec:[]};const prim=[...new Set(mm.prim||[])].filter(m=>P[m]!=null);const sec=[...new Set(mm.sec||[])].filter(m=>P[m]!=null&&prim.indexOf(m)<0);
    if(!prim.length&&!sec.length){unmapped+=n;return}
    prim.forEach(m=>{P[m]+=n;DAYS[m].add(k);const x=EX[m][e.n]=EX[m][e.n]||{n:0,last:k};x.n+=n;if(k>x.last)x.last=k});sec.forEach(m=>{S[m]+=n/2})}))});
  return{P,S,EX,DAYS,unmapped}}
function mmWeeks(a,b){const end=Math.min(pd(b),pd(todayS()));return Math.max(1,Math.round(((end-pd(a))/864e5+1)/7))}
function mmThr(a,b){const k=mmWeeks(a,b);return[3,7,11].map(x=>Math.round(x*k))}
function mmLevel(v,T){return!v?-1:v<=T[0]?0:v<=T[1]?1:v<=T[2]?2:3}
let MM=null;
function muscleSection(a,b,lab,pa,pb){if(!pa){const pr=typeof DP!=='undefined'&&DP.id?null:(typeof prevRange==='function'&&typeof PRG!=='undefined'?prevRange(PRG,a,b):null);if(pr){pa=pr[0];pb=pr[1]}}
  const T=mmTotals(a,b),PV=pa?mmTotals(pa,pb):null,TH=mmThr(a,b);MM={a,b,lab,T,PV,TH};const tot=REGIONS.reduce((s,m)=>s+T.P[m],0);
  let h=`<div class="sec"><div class="h2">Sets per muscle</div><span class="small">${lab}</span></div>`;
  if(!tot&&!REGIONS.some(m=>T.S[m]))return h+`<div class="empty">No working sets logged in this period.${T.unmapped?` ${T.unmapped} set${T.unmapped===1?'':'s'} came from exercises without muscle information.`:''}</div>`;
  const lvl=m=>mmLevel(T.P[m],TH);
  const paths=MM_REG.map(([sub,m,x,d])=>{const L=lvl(m);const only2=L<0&&T.S[m]>0;return [0,1].map(mi=>`<path d="${d}"${mi?` transform="translate(${2*x} 0) scale(-1 1)"`:''} data-m="${m}" class="mm-p ${L>=0?'l'+L:only2?'l2nd':'l0n'} ${MSEL===m?'sel':''}" onclick="mmSel('${m}')"><title>${sub}</title></path>`).join('')}).join('');
  const order=REGIONS.slice().sort((x,y)=>T.P[y]-T.P[x]||T.S[y]-T.S[x]||REGIONS.indexOf(x)-REGIONS.indexOf(y));
  h+=`<div class="card mm-card"><div class="mm-stage"><div class="mm-map"><img src="assets/muscle-map/body.png" alt="" width="1254" height="1254" decoding="async"><svg viewBox="0 0 1254 1254" class="mm-svg" aria-hidden="true">${paths}</svg></div>
  <div class="mm-views" aria-hidden="true"><span>Front</span><span>Back</span></div></div>
  <div class="mm-scale" role="img" aria-label="Colour scale: ${['1 to '+TH[0],(TH[0]+1)+' to '+TH[1],(TH[1]+1)+' to '+TH[2],(TH[2]+1)+' or more'].join(', ')} sets">${[['0',null],['1–'+TH[0],0],[(TH[0]+1)+'–'+TH[1],1],[(TH[1]+1)+'–'+TH[2],2],[(TH[2]+1)+'+',3]].map(([l,i])=>`<span><i style="background:${i==null?'var(--mm-zero)':MM_COL[i]}"></i>${l}</span>`).join('')}</div>
  <div class="mm-note small">Sets in ${H(lab.toLowerCase())}${mmWeeks(a,b)>1?` · scale grows with the ${mmWeeks(a,b)} weeks shown`:''}</div>
  <output class="mm-out" aria-live="polite">${MSEL?mmOut(MSEL):''}</output>
  <div class="mm-list" role="group" aria-label="Muscles">${order.map(m=>{const L=lvl(m);return `<button class="mm-b ${MSEL===m?'on':''}" data-m="${m}" aria-pressed="${MSEL===m}" onclick="mmSel('${m}')"><i style="background:${L>=0?MM_COL[L]:'var(--mm-zero)'}"></i><span>${m}</span><b>${T.P[m]}</b>${T.S[m]?`<em>+${Math.round(T.S[m]*10)/10}</em>`:''}</button>`}).join('')}</div></div>`;
  h+=`<div class="small" style="margin-top:6px">Colour shows completed working sets where it’s a main muscle. “+” is an estimate from sets where it helps (half a set each). Not recovery, injury risk or growth.${T.unmapped?` ${T.unmapped} set${T.unmapped===1?'':'s'} from exercises without muscle information aren’t shown.`:''}</div>`;
  return h}
function mmOut(m){if(!MM)return'';const v=MM.T.P[m];return `${m} · ${v} set${v===1?'':'s'}`}
function mmSel(m){MSEL=m;document.querySelectorAll('.mm-p').forEach(p=>p.classList.toggle('sel',p.dataset.m===m));document.querySelectorAll('.mm-b').forEach(b=>{const on=b.dataset.m===m;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});const o=document.querySelector('.mm-out');if(o)o.textContent=mmOut(m);mmSheet(m)}
function mmSheet(m){if(!MM)return;const T=MM.T,v=T.P[m],s=T.S[m],pv=MM.PV?MM.PV.P[m]:null;const ex=Object.entries(T.EX[m]).sort((x,y)=>y[1].n-x[1].n);
  const d=pv==null?'':v===pv?'Same as the previous period':`${v>pv?'+':'−'}${Math.abs(v-pv)} vs the previous period (${pv})`;
  const subs=[...new Set(MM_REG.filter(r=>r[1]===m).map(r=>r[0]))];
  openSheet(`<div class="mm-sh"><div class="mm-sh-h"><div><div class="sh-t">${m}</div>${subs.length>1||subs[0]!==m?`<div class="sh-s">${subs.join(' · ')}${m==='Back'?' · one total for the whole back':''}</div>`:''}</div><div class="mm-sh-n"><b>${v}</b><span>set${v===1?'':'s'}</span></div></div>
  <div class="mm-sh-meta">${d?`<span class="${pv!=null&&v>pv?'up':''}">${d}</span>`:''}${s?`<span>+${Math.round(s*10)/10} estimated from helper sets</span>`:''}<span>${MM.lab}</span></div>
  ${ex.length?`<div class="cap" style="margin:14px 0 6px">Exercises</div><div class="mm-ex">${ex.map(([n,x])=>`<button class="mm-exb" onclick="closeSheet();openEx(${J(n)})"><span><b>${H(n)}</b><small>Last ${sDate(x.last)}</small></span><span class="mm-exn">${x.n}${ic('chev',15)}</span></button>`).join('')}</div>`:`<div class="small" style="margin-top:12px">${v?'':'No sets for this muscle in this period.'}</div>`}</div>`)}
/* names like "Calf raise" fell back to the broad Legs group (counted as Quads); map calf work to Calves */
const _exMuscles=exMuscles;exMuscles=function(n){const k=String(n||'').toLowerCase();if(/\bcalf|\bcalves/.test(k)&&!MEDIA_L[k]&&!PRIM_EXTRA[k]){const c=customEx(n);if(!(c&&c.meta&&(c.meta.prim||[]).length))return{prim:['Calves'],sec:[]}}return _exMuscles(n)};
/* ===================== DESIGN REFRESH (reference-inspired) ===================== */
const CAT_IC={strength:'dumbbell',hypertrophy:'body',functional:'bolt',cardio:'heart',mobility:'leaf',core:'target',calisthenics:'run',endurance:'flame',yours:'user'};
function catIc(k){return CAT_IC[k]?ic(CAT_IC[k],15):''}
/* Schedule: compact "Today's focus" card with icon meta and photo on the right */
function focusCard(r,k){const t=todayS(),st=dayStatus(k),tot=totalEx(r),dn=doneEx(r);const p=r.planId&&getProg(r.planId);const lead=k===t?"Today's focus":k<t?'Logged':'Planned';
  const dur=durMins(r.timeIn,r.timeOut)?fmtHM(durMins(r.timeIn,r.timeOut)):est(r);const first=(r.sections.find(s=>s.exs.length)||{exs:[]}).exs[0];
  const img=p?art(progKind(p),'prog:'+p.id,'fc-img'):first?art(exKind(exInfo(first.n).muscle),'ex:'+first.n.toLowerCase(),'fc-img'):'';
  return `<div class="card fc"><div class="fc-top"><div class="fc-b"><span class="fc-chip"><i></i>${lead}${st!=='up'&&st!=='planned'?' · '+DSL[st]:''}</span><div class="fc-n">${H(r.name)}</div>${p?`<div class="fc-p">${H(p.name)}</div>`:''}
  <div class="fc-meta"><span>${ic('clock',14)}${dur}</span><span>${ic('dumbbell',14)}${dn?dn+'/':''}${tot} exercise${tot===1?'':'s'}</span>${r.level&&r.level!=='Custom'?`<span>${ic('bolt',14)}${H(r.level)}</span>`:''}</div></div>${img?`<div class="fc-art">${img}</div>`:''}</div>
  <div class="mus fc-mus">${musclesOf(r).map(m=>`<span class="tag">${H(m)}</span>`).join('')}</div>
  <button class="btn btn-p btn-w" onclick="startSession('${k}')">${ic('play',16,'fill')}${r.completed?'View or edit log':r.started?'Continue workout':'Start workout'}</button>${dayActions(k)}</div>`}
const _rScheduleRD=rSchedule;rSchedule=function(){_rScheduleRD();const r=ST.workoutLog[SEL];if(!r||r.type==='rest')return;const el=$('t-schedule');if(!el)return;const btn=[...el.querySelectorAll('.card')].find(c=>c.querySelector('.meta3')&&c.querySelector('.sday-n'));if(btn)btn.outerHTML=focusCard(r,SEL);
  const sec=[...el.querySelectorAll('.sec')].find(s=>/Exercises/.test(s.textContent));if(sec){const tot=totalEx(r),dn=doneEx(r);const sp=sec.querySelector('.small');if(sp)sp.outerHTML=`<span class="sec-pill">${dn} of ${tot} done</span>`}};
const _xcardRD=xcard;xcard=function(r,k,si,ei,n){return _xcardRD(r,k,si,ei,n).replace(/<span class="spill (sp-[a-z]+)">/,(m,c)=>m+(c==='sp-done'?ic('check',12):c==='sp-up'?ic('clock',12):c==='sp-progress'?ic('play',11,'fill'):''))};

/* ===================== HOME (simplified, reference layout) =====================
   Order: greeting → search → weekly goal → two stats → today's workout → programs → recent. */
function homeToday(t){const r=ST.workoutLog[t];if(!r||r.type==='rest')return todayHero(t);
  const tot=totalEx(r),st=sessStats(r),p=r.planId&&getProg(r.planId);const first=(r.sections.find(s=>s.exs.length)||{exs:[]}).exs[0];
  const img=p?art(progKind(p),'prog:'+p.id,''):first?art(exKind(exInfo(first.n).muscle),'ex:'+first.n.toLowerCase(),''):'';
  const lab=r.completed?'Done':r.started?'In progress':(r.level&&r.level!=='Custom'?r.level:'Scheduled');
  return `<div class="ht th-h" role="button" tabindex="0" onclick="startSession('${t}')" onkeydown="if(event.key==='Enter')startSession('${t}')">
  <div class="ht-b"><span class="fc-chip today-tag"><i></i>${H(lab)}</span><div class="ht-n">${H(r.name)}</div>
  <div class="fc-meta"><span>${ic('clock',14)}${est(r)}</span><span>${ic('dumbbell',14)}${tot} exercise${tot===1?'':'s'}</span></div>
  ${r.started&&!r.completed?`<div class="ht-sd">${st.done} of ${st.sets} sets done</div>`:''}${r.started&&!r.completed?`<div class="ht-pr"><i style="width:${st.sets?Math.round(st.done/st.sets*100):0}%"></i></div>`:''}
  <div class="ht-act"><span class="ht-go" aria-hidden="true">${ic(r.completed?'check':'play',18,r.completed?'':'fill')}</span><span class="ht-cta th-go">${r.completed?'View log':r.started?'Resume workout':'Start workout'}</span></div></div>
  ${img?`<div class="ht-art">${img}</div>`:''}</div>`}
function rHome(){const t=todayS(),p=ST.profile,w=weekStats();const unread=notifs().filter(n=>!ST.notifRead[n.id]).length;
  const hr=(ST.hr||[]).slice().sort((a,b)=>(a.d+a.t)<(b.d+b.t)?1:-1)[0];
  let h=`<div class="hm-top"><button onclick="go('profile')" aria-label="Profile">${avatar()}</button><div class="hm-greet"><div class="hm-hello">${p.name?greeting()+',':'Welcome to Ginou'}</div><div class="hm-name">${p.name?H(p.name):'Set up your profile'}</div></div>${streakChip()}<button class="icon-btn" onclick="openNotifs()" aria-label="Notifications${unread?', '+unread+' unread':''}">${ic('bell',21)}${unread?`<span class="badge">${unread}</span>`:''}</button></div>`;
  h+=`<div class="srow"><button class="searchbar" onclick="openSearch()">${ic('search',18)}<span>Search exercises, routines, programs</span></button><button class="icon-btn srow-f" onclick="go('programs');setTimeout(()=>{typeof pgFilters==='function'&&pgFilters()},250)" aria-label="Filter programs">${ic('list',18)}</button></div>`;
  activeWorkouts().filter(k=>k!==t).slice(0,2).forEach(k=>{const r=ST.workoutLog[k],st=sessStats(r);h+=`<button class="cont" style="margin:0 0 12px" onclick="startSession('${k}')"><span class="cont-ic">${ic('play',18,'fill')}</span><div class="lrow-b"><div class="lrow-t">Resume ${H(r.name)}</div><div class="lrow-s">${st.done} of ${st.sets} sets done · ${relDay(k)}</div></div>${ic('chev',18)}</button>`});
  const left=Math.max(0,w.target-w.done);
  const ws=weekStart(t);const dots=[0,1,2,3,4,5,6].map(i=>{const k=addD(ws,i),D=pd(k),r=ST.workoutLog[k];const s=dayDone(k)?'done':r&&r.type==='rest'?'rest':r?'plan':'';return `<span class="hg-d ${s} ${k===t?'today':''}" title="${fmtDate(k)}"><i>${D.toLocaleDateString('en-US',{weekday:'narrow'})}</i><b>${D.getDate()}</b></span>`}).join('');
  h+=`<button class="hg" onclick="selDayGo('${t}')" aria-label="${H(dailyLine())} This week: ${w.done} of ${w.target} workouts, ${w.pct}%. Open schedule"><div class="hg-top"><div class="hg-b"><div class="hg-t wc-msg">${H(dailyLine())}</div><div class="hg-s">${w.done} of ${w.target} workouts this week${left?` · ${left} to go`:' · goal reached'}</div></div>${ring(w.pct,76,8,'currentColor','rgba(0,0,0,.16)',17)}</div><div class="hg-w" aria-hidden="true">${dots}</div></button>`;
  h+=`<div class="stats2"><button class="stat" onclick="go('progress')"><div class="stat-h"><span>Training time</span><span class="stat-ic">${ic('clock',16)}</span></div><div class="stat-v">${fmtHM(w.mins)}</div><div class="stat-s">this week${(()=>{try{const K=daRings(daRange('week',0)).kcal;return K&&!K.need&&K.v?` · <span class="stat-kcal">≈ ${K.v.toLocaleString('en-US')} kcal</span>`:''}catch(_){return''}})()}</div></button><button class="stat" onclick="logHR()"><div class="stat-h"><span>Heart rate</span><span class="stat-ic">${ic('heart',16)}</span></div>${hr?`<div class="stat-v">${hr.bpm}<small> bpm</small></div><div class="stat-s">${H(hr.kind)} · ${relDay(hr.d)}</div>`:`<div class="stat-v" style="color:var(--muted2)">—</div><div class="stat-s">Tap to add</div>`}</button></div>`;
  h+=`<div class="sec"><div class="h2">Today's workout</div><button class="link" onclick="selDayGo('${t}')">Schedule ${ic('chev',14)}</button></div>${homeToday(t)}`;
  h+=`<div class="sec"><div class="h2">Programs</div><button class="link" onclick="PF.cat='${HCAT}';go('programs')">See all ${ic('chev',14)}</button></div>`;
  h+=`<div class="hscroll">${['all'].concat(CATS).map(k=>`<button class="chip ${HCAT===k?'on':''}" onclick="HCAT='${k}';rHome()">${k==='all'?'All':catIc(k)+CAT[k]}</button>`).join('')}</div>`;
  const shelf=allProgs().filter(x=>HCAT==='all'?!x.own:x.cat===HCAT);h+=`<div class="shelf" style="margin-top:12px">${shelf.map(scard).join('')||'<div class="empty" style="flex:1">No programs in this category yet.</div>'}</div>`;
  if(ST.coach&&typeof coachCard==='function')h+=coachCard();
  const hc=typeof habitCard==='function'?habitCard():'';if(hc)h+=hc;
  const recent=Object.keys(ST.workoutLog).filter(k=>ST.workoutLog[k].completed&&ST.workoutLog[k].type!=='rest').sort().reverse().slice(0,3);
  if(recent.length)h+=`<div class="sec"><div class="h2">Recent activity</div><button class="link" onclick="go('progress')">History ${ic('chev',14)}</button></div><div class="card" style="padding:4px 16px">${recent.map(histRow).join('')}</div>`;
  $('t-home').innerHTML=h;const th=$('t-home').querySelector('.th');if(th&&typeof thPhoto==='function')thPhoto(th)}
