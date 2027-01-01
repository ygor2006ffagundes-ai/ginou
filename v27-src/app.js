/* ---- from c ---- */

/* ================= ICONS ================= */
const I={
home:'<path d="M3 10.8 12 3l9 7.8"/><path d="M5 9.6V21h5v-6h4v6h5V9.6"/>',
grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
chart:'<path d="M4 20V11M10 20V5M16 20v-6M3 20h18"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
play:'<path d="M7.5 5.5v13l10.5-6.5z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
chev:'<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
back:'<path d="M14.5 5.5 8 12l6.5 6.5"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
flame:'<path d="M12 22a6.5 6.5 0 0 0 6.5-6.5c0-4.2-3-5.5-3-9.5-2 1-3.2 3-3.2 5.2-1-1-1.3-2.2-1.3-3.4-2.2 1.3-3.2 3.5-3.2 7.7A6.5 6.5 0 0 0 12 22z"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
edit:'<path d="M4 20l4-.5L19 8.5a2.1 2.1 0 0 0-3-3L5 16.5z"/>',
swap:'<path d="M5 8h13l-3.5-3.5M19 16H6l3.5 3.5"/>',
move:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 15h7M12.5 12.5 15 15l-2.5 2.5"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M20 15l-5-5-8 8"/>',
upload:'<path d="M12 15V3M8 7l4-4 4 4M4 21h16"/>',
download:'<path d="M12 3v12M8 11l4 4 4-4M4 21h16"/>',
up:'<path d="M7 14l5-5 5 5"/>',
down:'<path d="M7 10l5 5 5-5"/>',
bookmark:'<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3"/>',
coach:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14c2 .8 3 3 3 6"/>',
link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
dumbbell:'<path d="M6.5 7v10M3.5 9v6M17.5 7v10M20.5 9v6M6.5 12h11"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9"/>',
trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20.5h7M10 17h4"/>'
};
const ART={
strength:'<path d="M2.5 12h19M5.5 8v8M8.5 6.5v11M15.5 6.5v11M18.5 8v8"/>',
hypertrophy:I.dumbbell,
functional:'<path d="M9 9.6A3.2 3.2 0 1 1 15 9.6"/><circle cx="12" cy="15" r="5.5"/>',
cardio:'<path d="M2.5 12h4.5l2-4.5 4 9 2-4.5h6.5"/>',
mobility:'<circle cx="12" cy="4.5" r="1.8"/><path d="M4 9.5c3 1.2 5.5 1.5 8 1.5s5-.3 8-1.5M12 11v4l-4 5.5M12 15l4 5.5"/>',
core:I.target,
calisthenics:'<path d="M3 4h18M8 4v3M16 4v3"/><circle cx="12" cy="9.5" r="1.8"/><path d="M8 7l4 4.5L16 7M12 11.5V17l-3 4M12 17l3 4"/>',
endurance:'<path d="M5 20c0-4 4-4 7-7s7-3 7-7"/><circle cx="5" cy="20" r="1.6"/><circle cx="19" cy="6" r="1.6"/>',
yours:'<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M3.5 9.5h17M8 2.5v4M16 2.5v4M9 15l2 2 4-4"/>'
};
const ic=(n,s=20,cls='')=>`<svg class="ico ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||''}</svg>`;

/* ================= HELPERS ================= */
const $=id=>document.getElementById(id);
const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J=v=>H(JSON.stringify(v));
const deep=o=>JSON.parse(JSON.stringify(o));
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
const MS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const DLONG=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const D3=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const DL=["M","T","W","T","F","S","S"];
const pad2=n=>String(n).padStart(2,'0');
const ds=d=>{d=d||new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
const pd=s=>new Date(s+'T12:00:00');
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ds(d)};
const todayS=()=>ds();
const weekStart=s=>{const d=pd(s||todayS());const w=d.getDay();d.setDate(d.getDate()-(w===0?6:w-1));return ds(d)};
const fmtDate=s=>{const d=pd(s);return DAYS[d.getDay()]+', '+MONTHS[d.getMonth()]+' '+d.getDate()};
const shortDate=s=>{const d=pd(s);return MS[d.getMonth()]+' '+d.getDate()};
const relDay=s=>{const t=todayS();if(s===t)return'Today';if(s===addD(t,-1))return'Yesterday';if(s===addD(t,1))return'Tomorrow';return D3[pd(s).getDay()]+', '+shortDate(s)};
const nowHM=()=>{const d=new Date();return pad2(d.getHours())+':'+pad2(d.getMinutes())};
function fmtHM(m){m=Math.round(m||0);if(!m)return'0m';const h=Math.floor(m/60),mm=m%60;return h?(h+'h'+(mm?' '+mm+'m':'')):mm+'m'}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>{t.classList.remove('show');setTimeout(()=>{if(!t.classList.contains('show'))t.textContent=''},300)},2300)}

/* ================= STATE ================= */
const KEY='forge1';
const DEF=()=>({schema:3,activePlanId:'ppl',workoutLog:{},customRoutines:[],customExercises:[],profile:{name:'',email:'',photo:''},settings:{theme:'system',weeklyTarget:4},saved:{},activeProgram:null,hr:[],coach:null,notifRead:{},prEvents:[],photos:{},favorites:[],habits:{on:[],log:{}},feel:{},setup:null});
let ST=DEF();

/* ================= EXERCISES & PROGRAMS ================= */
const allEx=()=>EX_LIB.concat(ST.customExercises);
function exInfo(name){const n=(name||'').toLowerCase().trim();const all=allEx();let f=all.find(e=>e.name.toLowerCase()===n);if(!f)f=all.find(e=>{const en=e.name.toLowerCase();return n.length>3&&(n.indexOf(en)>=0||en.indexOf(n)>=0)});return f||{name:name,muscle:'General',equip:'—'}}
const exKind=m=>({Legs:'strength',Core:'core',Cardio:'cardio',Mobility:'mobility','Full body':'functional'})[m]||'hypertrophy';
const typeKind=t=>({push:'hypertrophy',pull:'hypertrophy',upper:'hypertrophy',legs:'strength',lower:'strength',full:'functional',cardio:'cardio',mobility:'mobility',core:'core',rest:'mobility'})[t]||'hypertrophy';
const est=d=>{const m=estMins(d);return m?'~'+m+' min':'No exercises yet'};
const pest=p=>{const m=progMins(p);return m?'~'+m+' min':'—'};
const tcol=t=>TYPECOL[t]||'#7A808C';
const typeTag=t=>`<span class="tag"><span class="dot" style="background:${tcol(t)}"></span>${H(t)}</span>`;
const totalEx=d=>(d&&d.sections?d.sections.reduce((a,s)=>a+s.exs.length,0):0);
function setsOf(s){const m=String(s||'').match(/^\s*(\d+)\s*[×x]/i);return m?+m[1]:null}
function repsHint(s){const m=String(s||'').match(/[×x]\s*([\d–\-]+)/i);return m?m[1]:''}
/* Estimated minutes: ~2.5 min per set (work + rest), timed items use their minutes, plus 5 min warm-up. */
function estMins(day){if(!day||!day.sections)return 0;let t=0;day.sections.forEach(sec=>sec.exs.forEach(e=>{const s=String(e.s||'');const mm=s.match(/(\d+)\s*(?:[–-]\s*\d+\s*)?min/i);const sets=setsOf(s);if(mm&&sets)t+=sets*(+mm[1])+sets*2;else if(mm)t+=+mm[1];else t+=(sets||3)*2.5}));if(!t)return 0;return Math.max(10,Math.round((t+5)/5)*5)}
function musclesOf(day){const out=[];(day&&day.sections||[]).forEach(s=>s.exs.forEach(e=>{const m=exInfo(e.n).muscle;if(m&&m!=='General'&&out.indexOf(m)<0)out.push(m)}));return out}
function allProgs(){return PROGRAMS.map(p=>Object.assign({builtin:true},p)).concat(Object.keys(PLANS).map(k=>Object.assign({id:k,cat:'yours',level:'Intermediate',own:true,builtin:true},PLANS[k])),ST.customRoutines.map(r=>Object.assign({cat:'yours',level:'Custom',desc:''},r,{custom:true,own:true})))}
const getProg=id=>allProgs().find(p=>p.id===id);
const getCustom=id=>ST.customRoutines.find(r=>r.id===id);
const sessionsOf=p=>p.days.filter(d=>d.type!=='rest').length;
function exCount(n){return n+(n===1?' exercise':' exercises')}
function progMins(p){const d=p.days.filter(x=>x.type!=='rest'&&(x.sections||[]).some(s=>(s.exs||[]).length));if(!d.length)return 0;return Math.round(d.reduce((a,x)=>a+estMins(x),0)/d.length/5)*5}
const progKind=p=>CATS.indexOf(p.cat)>=0?p.cat:'yours';

/* image slots: your own photo (from device or a link) or a clean illustration */
const recKind=r=>(r&&r.cat&&ART[r.cat]&&r.cat!=='yours')?r.cat:typeKind(r&&r.type);
const recPhotoKey=r=>r&&r.planId?'prog:'+r.planId:'';

/* ================= RECORDS ================= */
function suggestion(k){const p=getProg(ST.activePlanId);if(!p||!p.days.length)return null;const w=pd(k).getDay();const i=(w===0?6:w-1)%p.days.length;return{p,i,day:p.days[i]}}
function ensureRec(k){let r=ST.workoutLog[k];if(r)return r;const sg=suggestion(k);r=sg?recFromDay(sg.p,sg.i):{planId:null,name:'Custom workout',type:'full',level:'',cat:'',sections:[{label:'Exercises',exs:[]}],timeIn:'',timeOut:'',completed:false,started:false};ST.workoutLog[k]=r;save();return r}
const DSL={done:'Completed',progress:'In progress',planned:'Scheduled',missed:'Missed',rest:'Rest day',none:''};
const DSC={done:'sp-done',progress:'sp-progress',planned:'sp-planned',missed:'sp-missed',rest:'sp-rest',none:''};
const XSL={done:'Completed',progress:'In progress',up:'Upcoming',skipped:'Not logged',partial:'Partly done'};
const XSC={done:'sp-done',progress:'sp-progress',up:'sp-up',skipped:'sp-skipped',partial:'sp-progress'};

/* ================= STATS (only from logged data) ================= */
/* Consistency = completed training sessions ÷ training sessions scheduled Monday→today.
   Rest days, empty days and future days are not counted. */
function consistency(ref){const t=todayS(),s=weekStart(ref||t);let due=0,done=0;for(let i=0;i<7;i++){const k=addD(s,i);if(k>t)break;const r=ST.workoutLog[k];if(!r||r.type==='rest')continue;due++;if(r.completed)done++}return{due,done,pct:due?Math.round(done/due*100):null}}
function recMins(r,k){return durMins(r.timeIn,r.timeOut)||(r.startedAt&&r.endedAt?Math.round(elapsedSec(r,k)/60):0)}
function weekStats(ref){const s=weekStart(ref||todayS());let done=0,mins=0;const days=[];for(let i=0;i<7;i++){const k=addD(s,i);const r=ST.workoutLog[k];days.push({k,st:dayStatus(k)});if(r&&r.completed){mins+=recMins(r,k);if(r.type!=='rest')done++}}const target=ST.settings.weeklyTarget||4;return{start:s,end:addD(s,6),done,mins,target,pct:Math.min(100,Math.round(done/target*100)),days}}
/* Streak: consecutive days with a completed workout. Scheduled rest days keep the streak going; today never breaks it. */
function streaks(){const L=ST.workoutLog,t=todayS();let cur=0,k=t;for(let i=0;i<1000;i++){const r=L[k];if(r&&r.completed&&r.type!=='rest')cur++;else if(r&&r.type==='rest'){}else if(k!==t)break;k=addD(k,-1)}let best=0,run=0;const keys=Object.keys(L).filter(x=>L[x].completed).sort();if(keys.length){let d=keys[0];while(d<=t){const r=L[d];if(r&&r.completed&&r.type!=='rest'){run++;if(run>best)best=run}else if(r&&r.type==='rest'){}else if(d!==t)run=0;d=addD(d,1)}}return{cur,best:Math.max(best,cur)}}
const prList=()=>Object.values(prMap()).sort((a,b)=>b.w-a.w);
function weekDots(w){return `<div class="wdots">${w.days.map((d,i)=>{const st=d.st,t=d.k===todayS();const inner=st==='done'?ic('check',15):st==='missed'?ic('x',13):st==='rest'?'<span style="font-size:12px;font-weight:700">R</span>':'';return `<button class="wd ${t?'today':''}" onclick="selDayGo('${d.k}')" aria-label="${fmtDate(d.k)}: ${DSL[st]||'Nothing planned'}"><span class="wd-l">${DL[i]}</span><span class="wd-c ${st==='none'?'':st}">${inner}</span></button>`}).join('')}</div>`}
const legendHTML=()=>`<div class="legend"><span><i class="dot st-done"></i>Completed</span><span><i class="dot st-planned"></i>Scheduled</span><span><i class="dot st-missed"></i>Missed</span><span><i class="dot st-rest"></i>Rest (never counts against you)</span></div>`;

/* ================= NAVIGATION ================= */
let TAB='home';
const TABS=[['home','home','Home'],['programs','grid','Train'],['schedule','cal','Schedule'],['progress','chart','Progress'],['profile','user','Profile']];
function go(t){const pvTab=TAB;TAB=t;if(pvTab!==t&&typeof toastsClear==='function')toastsClear();document.querySelectorAll('.screen').forEach(e=>e.classList.toggle('active',e.id==='t-'+t));renderNav();render(t);motionEnter(t,pvTab);const sc=$('t-'+t);if(sc)sc.scrollTop=0;try{window.scrollTo(0,0)}catch(e){}}
function render(t){({home:rHome,programs:rPrograms,schedule:rSchedule,progress:rProgress,profile:rProfile})[t||TAB]()}
const OV=[],OVR={};
function ovShow(id,fn){OVR[id]=fn;const el=$(id);const fresh=OV.indexOf(id)<0;if(fresh)OV.push(id);el.style.zIndex=100+OV.indexOf(id);el.innerHTML=fn();el.classList.add('show');if(fresh)el.scrollTop=0;document.body.classList.add('locked')}
function ovClose(id){const el=$(id);el.classList.remove('show');const i=OV.indexOf(id);if(i>=0)OV.splice(i,1);if(!OV.length)document.body.classList.remove('locked');if(id==='o-session'){SESS=null}upd()}
function ovRefresh(){OV.forEach(id=>{const el=$(id);const st=el.scrollTop;el.innerHTML=OVR[id]();el.scrollTop=st})}
function closeAllOv(){OV.slice().forEach(id=>$(id).classList.remove('show'));OV.length=0;SESS=null;document.body.classList.remove('locked')}
function upd(){render(TAB);ovRefresh()}
function selDayGo(k){SEL=k;closeSheet();closeAllOv();go('schedule')}
function otop(back,title,sub,right){return `<div class="otop"><button class="ob" onclick="${back}" aria-label="Back">${ic('back',24)}</button><div style="flex:1;min-width:0"><div class="otop-t">${title}</div>${sub?`<div class="otop-s">${sub}</div>`:''}</div>${right||''}</div>`}

/* ================= HOME ================= */
let HCAT='all';
function greeting(){const h=new Date().getHours();return h<12?'Good morning':h<18?'Good afternoon':'Good evening'}
function initials(n){return (n||'').trim().split(/\s+/).map(x=>x[0]||'').join('').slice(0,2).toUpperCase()}
function avatar(cls){const p=ST.profile;const st=p.photo?` style="background-image:url('${H(p.photo.replace(/'/g,'%27'))}')"`:'';return `<span class="avatar ${cls||''}"${st}>${p.photo?'':(initials(p.name)||ic('user',20))}</span>`}
function todayCard(t){const r=ST.workoutLog[t];
  if(r&&r.type==='rest')return `<div class="card" style="display:flex;gap:14px;align-items:center">${art('mobility','','sq56')}<div style="flex:1"><div class="h2">Rest day</div><div class="small" style="margin-top:3px">Recovery is part of the plan. It won't lower your consistency.</div></div></div>`;
  if(r){const st=dayStatus(t);const mus=musclesOf(r).slice(0,3).join(' · ');return `<div class="tcard">${art(recKind(r),recPhotoKey(r),'')}<div class="today-c"><span class="today-tag">${DSL[st]}</span><div class="today-n">${H(r.name)}</div><div class="today-m">${est(r)}${r.level&&r.level!=='Custom'?' · '+H(r.level):''} · ${exCount(totalEx(r))}${mus?' · '+H(mus):''}</div><div class="today-b"><button class="pill pill-p" onclick="startSession('${t}')">${ic('play',15,'fill')}${r.completed?'View workout':r.started?'Continue':'Start workout'}</button><button class="pill pill-g" onclick="selDayGo('${t}')">Details</button></div></div></div>`}
  const sg=suggestion(t);
  return `<div class="card"><div class="h2" style="font-size:17px">Nothing scheduled today</div><div class="small" style="margin-top:4px">${sg&&sg.day.type!=='rest'?`Your ${H(sg.p.name)} plan suggests <b style="color:var(--text)">${H(sg.day.name)}</b>.`:'Pick a workout, or enjoy a rest day.'}</div><div class="row" style="margin-top:14px">${sg&&sg.day.type!=='rest'?`<button class="btn btn-p btn-sm" onclick="addSuggested('${t}')">${ic('plus',16)}Add ${H(sg.day.name)}</button>`:''}<button class="btn btn-s btn-sm" onclick="openAssign('${t}')">Choose a workout</button></div></div>`}
function addSuggested(k){const sg=suggestion(k);if(!sg)return;ST.workoutLog[k]=recFromDay(sg.p,sg.i);save();upd();toast(sg.day.name+' scheduled')}
function scard(p){return `<button class="scard" onclick="openProgram('${p.id}')">${art(progKind(p),'prog:'+p.id,'')}<div class="scard-b"><div class="scard-t">${H(p.name)}</div><div class="scard-m">${H(p.level)} · ${sessionsOf(p)} session${sessionsOf(p)===1?'':'s'} · ${pest(p)}</div></div></button>`}
function histRow(k){const r=ST.workoutLog[k];const du=durMins(r.timeIn,r.timeOut);const st=dayStatus(k);return `<button class="lrow" onclick="selDayGo('${k}')"><span class="dot st-${st}" style="width:9px;height:9px"></span><div class="lrow-b"><div class="lrow-t">${H(r.name)}</div><div class="lrow-s">${relDay(k)} · ${H(r.type)}${du?' · '+fmtHM(du):''} · ${DSL[st]}</div></div>${ic('chev',16)}</button>`}
function explainConsistency(){const c=consistency(),w=weekStats();openSheet(`<div class="sh-t">How consistency is calculated</div><div class="sh-s" style="margin-bottom:14px">Ginou only uses workouts you have scheduled and logged. Nothing is estimated.</div>
<div class="tip"><b>Weekly consistency</b> = training sessions you completed ÷ training sessions scheduled from Monday through today.</div>
<div style="margin:14px 0;font-size:14px;line-height:1.6">
<div class="step"><span class="step-n">1</span><span>Only days that have a scheduled workout count.</span></div>
<div class="step"><span class="step-n">2</span><span>Rest days and days with nothing planned are left out, so they never lower your score.</span></div>
<div class="step"><span class="step-n">3</span><span>Future days don't count until they arrive.</span></div>
<div class="step"><span class="step-n">4</span><span>A workout you add and finish on the same day counts as scheduled and completed.</span></div></div>
<div class="card" style="box-shadow:none"><div class="small">This week</div><div style="font-size:17px;font-weight:700;margin-top:3px">${c.due?`${c.done} of ${c.due} session${(c.due)===1?'':'s'} → ${c.pct}%`:'No sessions due yet → no score'}</div><div class="small" style="margin-top:10px">Weekly progress is separate: it compares completed workouts (${w.done}) with your weekly target (${w.target}), which you can change in Profile.</div></div>
<button class="btn btn-s btn-w" style="margin-top:16px" onclick="closeSheet()">Got it</button>`)}

/* ================= PROGRAMS ================= */
let PF={level:'all',cat:'all'};
function rPrograms0(){
  const list=allProgs().filter(p=>(PF.level==='all'||p.level===PF.level)&&(PF.cat==='all'||(PF.cat==='saved'?ST.saved[p.id]:PF.cat==='yours'?(p.cat==='yours'||p.custom):p.cat===PF.cat))&&progExtraOK(p));
  let h=`<div class="pagehead"><div><div class="h1">Programs</div><div class="sub">Preview a plan, make it yours, and put it on your schedule.</div></div><button class="icon-btn" onclick="openSearch()" aria-label="Search">${ic('search',20)}</button></div>`;
  const ap=ST.activeProgram&&getProg(ST.activeProgram.id);
  if(ap){const pr=progProgress(ST.activeProgram);h+=`<button class="active-prog" onclick="openProgram('${ap.id}')">${art(progKind(ap),'prog:'+ap.id,'')}<div class="lrow-b"><div class="cap" style="color:var(--coral-text)">Active program</div><div class="lrow-t" style="font-size:15px;margin-top:2px">${H(ap.name)}</div><div class="bar" style="margin-top:7px;height:5px"><i style="width:${pr.total?pr.done/pr.total*100:0}%"></i></div><div class="lrow-s" style="margin-top:4px">${pr.done} of ${pr.total} session${(pr.total)===1?'':'s'} completed</div></div>${ic('chev',18)}</button>`}
  h+=`<div class="seg" role="tablist">${['all'].concat(LEVELS).map(l=>`<button class="${PF.level===l?'on':''}" onclick="PF.level='${l}';rPrograms()">${l==='all'?'All levels':l}</button>`).join('')}</div>`;
  h+=`<div class="hscroll" style="margin-top:12px">${['all','saved','yours'].concat(CATS).map(k=>`<button class="chip ${PF.cat===k?'on':''}" onclick="PF.cat='${k}';rPrograms()">${k==='all'?'All':k==='saved'?ic('bookmark',14)+'Saved':catIc(k)+CAT[k]}</button>`).join('')}</div>`;
  h+=`<div class="row" style="margin:14px 0 14px"><button class="btn btn-s btn-sm" onclick="openImport()">${ic('upload',16)}Import a plan</button><button class="btn btn-s btn-sm" onclick="openCreate()">${ic('plus',16)}Create your own</button></div>`;
  h+=progFilterBar(list.length);h+=list.length?'<div class="pgrid">'+list.map(pcard).join('')+'</div>':`<div class="empty">${PF.cat==='saved'?'Save programs with the bookmark button to find them here.':'No programs match these filters.'}</div>`;
  $('t-programs').innerHTML=h;
}
function pcard(p){const sv=ST.saved[p.id];const asg=ST.coach&&(ST.coach.assigned||[]).indexOf(p.id)>=0;return `<button class="pcard" onclick="openProgram('${p.id}')">${art(progKind(p),'prog:'+p.id,'')}<div class="pcard-b"><div class="pcard-t"><span>${H(p.name)}</span>${sv?`<span style="flex:0;color:var(--coral-text)">${ic('bookmark',16,'fill')}</span>`:''}</div><div class="pcard-tags">${p.level!=='Custom'?`<span class="tag lvl-${p.level}">${H(p.level)}</span>`:'<span class="tag">Custom</span>'}<span class="tag tag-acc">${sessionsOf(p)} session${(sessionsOf(p))===1?'':'s'}</span><span class="tag">${pest(p)}</span>${asg?'<span class="tag sp-done">From coach</span>':''}</div><div class="pcard-d">${H(p.desc||(p.custom?`Your own plan · ${exCount(p.days.reduce((s,d)=>s+totalEx(d),0))}`:CAT[p.cat])||'')}</div></div></button>`}
function progProgress(ap){let total=0,done=0;Object.keys(ST.workoutLog).forEach(k=>{const r=ST.workoutLog[k];if(r.planId===ap.id&&k>=ap.start&&k<=ap.end&&r.type!=='rest'){total++;if(r.completed)done++}});return{total,done}}
let PV=null,PVO={};
function openProgram(id){PV=id;PVO={0:true};closeSheet();ovShow('o-prog',oProg)}
function oProg(){const p=getProg(PV);if(!p)return otop("ovClose('o-prog')",'Not found');const key='prog:'+p.id,sv=!!ST.saved[p.id];
  let h=otop("ovClose('o-prog')",'','',`<button class="ob" onclick="toggleSave('${p.id}')" aria-label="${sv?'Remove from saved':'Save'}" style="color:${sv?'var(--coral-text)':'inherit'}">${ic('bookmark',22,sv?'fill':'')}</button>`);
  h+=`<div class="obody"><div class="hero-w">${art(progKind(p),key,'hero')}<button class="hero-btn" onclick="choosePhoto(${J(key)})">${ic('image',15)}${photoOf(key)?'Change photo':'Add photo'}</button></div>`;
  h+=`<div class="h1" style="font-size:25px">${H(p.name)}</div><div class="mus"><span class="tag">${H(CAT[p.cat]||'Custom')}</span>${p.level!=='Custom'?`<span class="tag lvl-${p.level}">${H(p.level)}</span>`:''}${ST.coach&&(ST.coach.assigned||[]).indexOf(p.id)>=0?'<span class="tag sp-done">Assigned by your coach</span>':''}</div>`;
  h+=`<div class="meta3"><div class="m3"><div class="m3-l">Sessions</div><div class="m3-v">${sessionsOf(p)}${p.days.length>sessionsOf(p)?` <span class="small">+${p.days.length-sessionsOf(p)} rest</span>`:''}</div></div><div class="m3"><div class="m3-l">Per session</div><div class="m3-v">${pest(p)}</div></div><div class="m3"><div class="m3-l">Level</div><div class="m3-v">${H(p.level)}</div></div></div>${progEquipHTML(p)}`;
  if(p.desc)h+=`<div style="font-size:14px;color:var(--muted);line-height:1.55">${H(p.desc)}</div>`;
  if(ST.activeProgram&&ST.activeProgram.id===p.id){const pr=progProgress(ST.activeProgram);h+=`<div class="card" style="margin-top:14px;box-shadow:none"><div class="small">Active since ${shortDate(ST.activeProgram.start)}</div><div class="bar" style="margin-top:8px"><i style="width:${pr.total?pr.done/pr.total*100:0}%"></i></div><div class="small" style="margin-top:6px">${pr.done} of ${pr.total} session${(pr.total)===1?'':'s'} completed</div></div>`}
  h+=`<button class="btn btn-p btn-w" style="margin-top:16px" onclick="openStart('${p.id}')">${ic('cal',16)}Add to schedule</button><div class="row" style="margin-top:10px"><button class="btn btn-s" onclick="toggleSave('${p.id}')">${ic('bookmark',17,sv?'fill':'')}${sv?'Saved':'Save'}</button><button class="btn btn-s" onclick="${p.custom?`openRoutineEditor('${p.id}')`:`customize('${p.id}')`}">${ic('edit',17)}${p.custom?'Edit':'Customize'}</button></div>`;
  if(p.own)h+=`<div class="row" style="margin-top:10px">${ST.activePlanId===p.id?'<div class="btn btn-o" style="opacity:.7">Used for suggestions</div>':`<button class="btn btn-o" onclick="useSuggest('${p.id}')">Use for suggestions</button>`}${p.custom?`<button class="btn btn-d" onclick="deleteRoutine('${p.id}')">${ic('trash',17)}Delete</button>`:''}</div>`;
  h+=`<div class="sec"><div class="h2">Sessions</div><span class="small">Tap to preview</span></div>`;
  p.days.forEach((d,i)=>{const open=!!PVO[i];let n=0;h+=`<div class="card" style="padding:0;overflow:hidden;margin-top:10px"><button style="width:100%;display:flex;align-items:center;gap:12px;padding:14px 16px" onclick="PVO[${i}]=!PVO[${i}];ovRefresh()"><span class="rank">${i+1}</span><div class="lrow-b"><div class="lrow-t" style="font-size:15px">${H(d.name)}</div><div class="lrow-s">${d.type==='rest'?'Rest / recovery':`${est(d)} · ${exCount(totalEx(d))} · ${H(musclesOf(d).slice(0,3).join(', '))}`}</div></div>${ic(open?'up':'down',18)}</button>${open?`<div style="padding:0 16px 14px">${dayEquipHTML(d)}${d.sections.map(s=>`<div class="cap" style="margin:8px 0 6px">${H(s.label)}</div>`+s.exs.map(e=>{n++;return `<button class="lrow" style="padding:8px 0" onclick="openEx(${J(e.n)})">${art(exKind(exInfo(e.n).muscle),'ex:'+e.n.toLowerCase(),'thumb-s')}<div class="lrow-b"><div class="lrow-t">${n}. ${H(e.n)}</div><div class="lrow-s">${H(e.s)} · ${H(exInfo(e.n).muscle)}</div></div>${ic('chev',15)}</button>`}).join('')).join('')}<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="openSchedSession('${p.id}',${i})">${ic('cal',16)}Add this session to a date</button></div>`:''}</div>`});
  return h+'</div>';
}
function useSuggest(id){ST.activePlanId=id;save();upd();toast('Empty days now suggest '+getProg(id).name)}
function toggleSave(id){if(ST.saved[id])delete ST.saved[id];else ST.saved[id]=1;save();upd();toast(ST.saved[id]?'Saved to your programs':'Removed from saved')}
function customize(id){const p=getProg(id);const pic=imgFor('prog:'+id,'full');const c=deep({id:'c_'+Date.now(),name:p.name+' (my version)',sub:p.days.length+' days',desc:p.desc||'',level:p.level,cat:p.cat,days:p.days});if(pic&&pic.src&&!pic.hidden)ST.photos['prog:'+c.id]=pic.src;ST.customRoutines.push(c);save();PV=c.id;openRoutineEditor(c.id);toast('Copy created. Your changes only affect your version.')}
function deleteRoutine(id){if(!askSync(deleteRoutine,arguments,'Delete this plan? Workouts already on your schedule stay.'))return;ST.customRoutines=ST.customRoutines.filter(r=>r.id!==id);if(ST.activePlanId===id)ST.activePlanId='ppl';delete ST.saved[id];save();ovClose('o-prog');toast('Plan deleted')}
let SP=null;
function openStart(id){const p=getProg(id);const daily=p.days.length===7&&p.days.some(d=>d.type==='rest');SP={id,start:todayS(),days:defaultDays(sessionsOf(p)),weeks:4,keep:true,daily};renderStart()}
function renderStart(){const p=getProg(SP.id);const n=startPlan().length;openSheet(`<div class="sh-t">Add ${H(p.name)} to your schedule</div><div class="sh-s">Sessions are added to your schedule. You can edit, move or remove any of them later.</div>
<label class="lbl">Schedule from</label><input type="date" class="inp" value="${SP.start}" onchange="SP.start=this.value||todayS();renderStart()">
${p.days.length===7&&p.days.some(d=>d.type==='rest')?`<label class="check"><input type="checkbox" ${SP.daily?'checked':''} onchange="SP.daily=this.checked;renderStart()">Follow the plan day by day, including its rest days</label>`:''}
${SP.daily?'':`<label class="lbl">Training days</label><div class="wk7">${DL.map((l,i)=>`<button class="${SP.days.indexOf(i)>=0?'on':''}" onclick="toggleSPDay(${i})" aria-label="${DLONG[i]}" aria-pressed="${SP.days.indexOf(i)>=0}">${l}</button>`).join('')}</div><div class="small" style="margin-top:6px">Sessions rotate in order: ${p.days.filter(d=>d.type!=='rest').map(d=>H(d.name)).join(' → ')}</div>`}
<label class="lbl">Length</label><div class="stepper"><button onclick="SP.weeks=Math.max(1,SP.weeks-1);renderStart()" aria-label="Fewer weeks">${ic('down',18)}</button><b>${SP.weeks}</b><span class="muted">week${SP.weeks>1?'s':''}</span><button onclick="SP.weeks=Math.min(16,SP.weeks+1);renderStart()" aria-label="More weeks">${ic('up',18)}</button></div>
<label class="check"><input type="checkbox" ${SP.keep?'checked':''} onchange="SP.keep=this.checked;renderStart()">Keep workouts already on my schedule</label>
${(()=>{const pl=startPlan(),f=pl[0];if(!f)return`<div class="first-s none">${SP.days.length?'No sessions fit these settings.':'Pick at least one training day.'}</div>`;const t=todayS();return`<div class="first-s"><span class="first-ic">${ic('cal',18)}</span><div><div class="first-l">First session</div><div class="first-d">${f[0]===t?'Today':f[0]===addD(t,1)?'Tomorrow':fmtDate(f[0])} · ${H(p.days[f[1]].name)}</div>${f[0]!==SP.start?`<div class="small">${startWhy()}</div>`:''}</div></div>`})()}
<button class="btn btn-p btn-w" style="margin-top:14px" onclick="confirmStart()" ${n?'':'disabled style="margin-top:14px;opacity:.5"'}>Add ${n} session${n===1?'':'s'} to schedule</button>
${(()=>{const t=todayS(),f=startPlan()[0];const busy=ST.workoutLog[t]&&recLogged(ST.workoutLog[t]);return f&&f[0]===t||busy?'':`<button class="btn btn-s btn-w" style="margin-top:10px" onclick="trainToday()">${ic('play',15,'fill')}Train today: ${H(p.days[p.days.findIndex(d=>d.type!=='rest')].name)}</button><div class="small" style="margin-top:6px;text-align:center">Starts the first session now, without changing the schedule.</div>`})()}`)}
function trainToday(){const p=getProg(SP.id),t=todayS();const ex=ST.workoutLog[t];const go=()=>{const i=p.days.findIndex(d=>d.type!=='rest');ST.workoutLog[t]=recFromDay(p,i);save();closeSheet();closeAllOv();startSession(t)};if(ex&&!recLogged(ex)&&ex.type!=='rest')askThen(`Today already has ${ex.name}. Replace it with ${p.days[p.days.findIndex(d=>d.type!=='rest')].name}?`,go);else go()}
function toggleSPDay(i){const j=SP.days.indexOf(i);if(j>=0)SP.days.splice(j,1);else SP.days.push(i);SP.days.sort();renderStart()}
function confirmStart(){const p=getProg(SP.id);const plan=startPlan();if(!plan.length)return;const sw=SWAPS_PENDING&&SWAPS_PENDING.id===p.id?SWAPS_PENDING.swaps:[];plan.forEach(([k,i])=>{const rec=recFromDay(p,i);sw.forEach(([from,to])=>rec.sections.forEach(s=>s.exs.forEach(e=>{if(e.n===from){e.n=to;e.swappedFrom=from;e.mode=defMode(to,e.s);e.sets=planSets(e)}})));ST.workoutLog[k]=rec});SWAPS_PENDING=null;ST.activeProgram={id:p.id,start:SP.start,end:addD(SP.start,SP.weeks*7-1)};save();closeSheet();toast(plan.length+' sessions added to your schedule');selDayGo(plan[0][0])}
function openSchedSession(pid,i){openSheet(`<div class="sh-t">Add to a date</div><div class="sh-s">${H(getProg(pid).days[i].name)}</div><label class="lbl">Date</label><input type="date" class="inp" id="ss-d" value="${todayS()}"><button class="btn btn-p btn-w" style="margin-top:16px" onclick="schedSession('${pid}',${i})">Add to schedule</button>`)}
function openCreate(){openSheet(`<div class="sh-t">Create your own plan</div><label class="lbl" for="cr-n">Name</label><input class="inp" id="cr-n" placeholder="My plan" maxlength="60"><div class="small" style="margin-top:4px">Leave it blank and it’s called “My plan”. You can rename it later.</div><label class="lbl" for="cr-d">Days in the plan</label><select class="inp" id="cr-d">${[1,2,3,4,5,6,7].map(n=>`<option value="${n}" ${n===3?'selected':''}>${n}</option>`).join('')}</select><label class="lbl" for="cr-l">Level</label><select class="inp" id="cr-l">${['Custom','Beginner','Intermediate','Advanced'].map(v=>`<option value="${v}">${v==='Custom'?'Not set':v}</option>`).join('')}</select><label class="lbl" for="cr-g">Focus or note (optional)</label><input class="inp" id="cr-g" placeholder="e.g. Strength, 3 days a week" maxlength="120"><button class="btn btn-p btn-w" style="margin-top:18px" onclick="createRoutine()">Create and add exercises</button>`);setTimeout(()=>{const e=$('cr-n');if(e)e.focus()},80)}
function createRoutine(){const n=($('cr-n').value||'').trim()||'My plan';const d=+$('cr-d').value||3;const lv=($('cr-l')&&$('cr-l').value)||'Custom',ds=(($('cr-g')&&$('cr-g').value)||'').trim();const r={id:'c_'+Date.now(),name:n,sub:d+' days',desc:ds,level:lv,cat:'yours',days:[]};for(let i=0;i<d;i++)r.days.push({name:'Day '+(i+1),type:'full',sections:[{label:'Exercises',exs:[]}]});ST.customRoutines.push(r);save();closeSheet();PV=r.id;openRoutineEditor(r.id)}

/* ================= SCHEDULE ================= */
let SEL=todayS();
function rSchedule(){
  const t=todayS();let start=addD(weekStart(t),-28);if(SEL<start)start=addD(weekStart(SEL),-7);let end=addD(weekStart(t),13*7-1);if(SEL>end)end=addD(weekStart(SEL),13);
  let strip='';for(let k=start;k<=end;k=addD(k,1)){const d=pd(k);const st=dayStatus(k);strip+=`<button class="dc ${k===SEL?'on':''} ${k===t?'today':''}" id="dc-${k}" onclick="SEL='${k}';rSchedule()" aria-label="${fmtDate(k)}${st!=='none'?', '+DSL[st]:''}" aria-pressed="${k===SEL}"><span class="dc-w">${D3[d.getDay()]}</span><span class="dc-d">${d.getDate()}</span><span class="dc-s st-${st}"></span></button>`}
  const sd=pd(SEL);
  let h=`<div class="pagehead"><div><div class="h1">Schedule</div><div class="sub">Plan any day. Edit, move or repeat workouts.</div></div><button class="icon-btn" onclick="openCal()" aria-label="Month view">${ic('cal',20)}</button></div>`;
  h+=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><div style="font-size:15px;font-weight:700">${MONTHS[sd.getMonth()]} ${sd.getFullYear()}</div>${SEL!==t?`<button class="link" onclick="SEL=todayS();rSchedule()">Today</button>`:''}</div>`;
  h+=`<div class="dstrip" id="dstrip">${strip}</div>`;
  h+=`<div style="display:flex;align-items:center;gap:8px;margin:16px 0 10px"><div class="h2">${fmtDate(SEL)}</div>${SEL===t?'<span class="spill sp-done">Today</span>':''}</div>`;
  const r=ST.workoutLog[SEL];
  if(!r){const sg=SEL>=t?suggestion(SEL):null;h+=`<div class="card" style="text-align:center;padding:24px 18px"><div style="width:52px;height:52px;border-radius:16px;background:var(--soft);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:var(--muted)">${ic('cal',24)}</div><div class="h2" style="font-size:17px">${SEL<t?'Nothing logged':'Nothing planned'}</div><div class="small" style="margin-top:4px">${SEL<t?'Add the workout you did to keep your history accurate.':'Pick any workout for this day. Your plan is only a suggestion.'}</div><button class="btn btn-p btn-w" style="margin-top:16px" onclick="openAssign(SEL)">${ic('plus',17)}${SEL<t?'Log a workout':'Plan a workout'}</button>${sg&&sg.day.type!=='rest'?`<button class="btn btn-s btn-w" style="margin-top:8px" onclick="addSuggested(SEL)">Add suggested: ${H(sg.day.name)}</button>`:''}<button class="btn btn-o btn-w" style="margin-top:8px" onclick="setRest(SEL)">Mark as rest day</button></div>`}
  else if(r.type==='rest'){h+=`<div class="card"><span class="spill sp-rest">Rest day</span><div class="sday-n">${H(r.name)}</div><div class="small" style="margin-top:4px">Rest days never lower your consistency or break your streak.</div>${totalEx(r)?`<div class="small" style="margin-top:8px">Optional: ${r.sections.map(s=>s.exs.map(e=>H(e.n)+' '+H(e.s)).join(', ')).join(', ')}</div>`:''}${dayActions(SEL)}</div>`}
  else{const st=dayStatus(SEL),tot=totalEx(r),dn=doneEx(r);
    h+=`<div class="card"><div style="display:flex;gap:8px;align-items:center"><span class="spill ${DSC[st]}">${DSL[st]}</span>${r.planId&&getProg(r.planId)?`<span class="small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${H(getProg(r.planId).name)}</span>`:''}</div><div class="sday-n">${H(r.name)}</div><div class="mus">${musclesOf(r).map(m=>`<span class="tag">${H(m)}</span>`).join('')||'<span class="small">No exercises yet</span>'}</div>`;
    h+=`<div class="meta3"><div class="m3"><div class="m3-l">Duration</div><div class="m3-v">${durMins(r.timeIn,r.timeOut)?fmtHM(durMins(r.timeIn,r.timeOut)):est(r)}</div></div><div class="m3"><div class="m3-l">Difficulty</div><div class="m3-v">${H(r.level&&r.level!=='Custom'?r.level:'Custom')}</div></div><div class="m3"><div class="m3-l">Exercises</div><div class="m3-v">${dn?dn+' / ':''}${tot}</div></div></div>`;
    h+=`<button class="btn btn-p btn-w" onclick="startSession(SEL)">${ic('play',16,'fill')}${r.completed?'View or edit log':r.started?'Continue workout':'Start workout'}</button>${dayActions(SEL)}</div>`;
    h+=`<div class="sec"><div class="h2">Exercises</div><span class="small">${dn} of ${tot} done</span></div>`;
    if(!tot)h+=`<div class="empty">No exercises yet. <button class="link" onclick="openDayEditor(SEL)">Add some</button></div>`;
    let n=0;r.sections.forEach((s,si)=>s.exs.forEach((e,ei)=>{n++;h+=xcard(r,SEL,si,ei,n)}));
  }
  $('t-schedule').innerHTML=h;
  requestAnimationFrame(()=>{const s=$('dstrip'),e=$('dc-'+SEL);if(s&&e){s.style.scrollBehavior='auto';s.scrollLeft=e.offsetLeft-s.clientWidth/2+e.clientWidth/2;s.style.scrollBehavior=''}});
}
function dayActions(k){return `<div class="acts"><button class="act" onclick="openDayEditor('${k}')">${ic('edit',19)}Edit</button><button class="act" onclick="openAssign('${k}')">${ic('swap',19)}Replace</button><button class="act" onclick="openMove('${k}',false)">${ic('move',19)}Move</button><button class="act" onclick="openMove('${k}',true)">${ic('copy',19)}Duplicate</button><button class="act del" onclick="deleteDay('${k}')">${ic('trash',19)}Delete</button></div>`}
function setRest(k){ST.workoutLog[k]={planId:null,name:'Rest day',type:'rest',level:'',cat:'',sections:[],timeIn:'',timeOut:'',completed:false,started:false};save();upd();toast('Marked as rest day')}
function deleteDay(k){const r=ST.workoutLog[k];if(!r)return;if(!askSync(deleteDay,arguments,`Delete ${r.name} from ${relDay(k)}?${r.completed?' Its logged sets will be removed from your history.':''}`))return;delete ST.workoutLog[k];save();upd();toast('Workout deleted')}
function nextFree(from,skip){let d=from;for(let i=0;i<120;i++){if(d!==skip&&!ST.workoutLog[d])return d;d=addD(d,1)}return from}
function openMove(k,copy){openSheet(`<div class="sh-t">${copy?'Duplicate workout':'Move workout'}</div><div class="sh-s">${H(ST.workoutLog[k].name)} · ${relDay(k)}</div><label class="lbl">${copy?'Copy to':'New date'}</label><input type="date" class="inp" id="mv-d" value="${nextFree(copy?addD(k,7):addD(k>todayS()?k:todayS(),1),k)}">${copy?'<div class="small" style="margin-top:8px">The copy keeps the exercises and planned sets, without your logged weights.</div>':''}<button class="btn btn-p btn-w" style="margin-top:16px" onclick="doMove('${k}',${copy})">${copy?'Duplicate':'Move'}</button>`)}

/* assign / replace a workout */
let AS=null;
function openAssign(k){AS={k,pid:null};renderAssign()}
function renderAssign(){const k=AS.k;
  if(!AS.pid){const ps=allProgs();const own=ps.filter(p=>p.own),pr=ps.filter(p=>!p.own);const row=p=>`<button class="pick" onclick="AS.pid='${p.id}';renderAssign()">${art(progKind(p),'prog:'+p.id,'')}<div class="pick-b"><div class="pick-t">${H(p.name)}</div><div class="pick-s">${H(p.level)} · ${sessionsOf(p)} session${(sessionsOf(p))===1?'':'s'}</div></div>${ic('chev',16)}</button>`;
    openSheet(`<div class="sh-t">${ST.workoutLog[k]?'Replace workout':'Choose a workout'}</div><div class="sh-s">${fmtDate(k)}</div><div style="margin-top:14px"><button class="pick" onclick="openImport()" style="border-style:dashed"><span class="stat-ic" style="width:42px;height:42px;border-radius:10px">${ic('link',19)}</span><div class="pick-b"><div class="pick-t">Import a plan from the web</div><div class="pick-s">Link, paste or upload</div></div></button><button class="pick" onclick="emptyWorkout('${k}')"><span class="stat-ic" style="width:42px;height:42px;border-radius:10px">${ic('plus',19)}</span><div class="pick-b"><div class="pick-t">Build your own</div><div class="pick-s">Start empty and add exercises</div></div></button></div><div class="cap" style="margin:18px 0 8px">Your plans</div>${own.map(row).join('')}<div class="cap" style="margin:18px 0 8px">Programs</div>${pr.map(row).join('')}`)}
  else{const p=getProg(AS.pid);openSheet(`<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px"><button class="ob" onclick="AS.pid=null;renderAssign()" aria-label="Back">${ic('back',22)}</button><div class="sh-t">${H(p.name)}</div></div>${p.days.map((d,i)=>`<button class="pick" onclick="assignDay(${i})"><span class="dot" style="background:${tcol(d.type)};width:10px;height:10px;margin:0 4px"></span><div class="pick-b"><div class="pick-t">${H(d.name)}</div><div class="pick-s">${d.type==='rest'?'Rest / recovery':`${est(d)} · ${exCount(totalEx(d))}`}</div></div></button>`).join('')}`)}}
function emptyWorkout(k){ST.workoutLog[k]={planId:null,name:'Custom workout',type:'full',level:'Custom',cat:'',sections:[{label:'Exercises',exs:[]}],timeIn:'',timeOut:'',completed:false,started:false};save();closeSheet();SEL=k;upd();openDayEditor(k)}

/* month view */
let CALM=null;
function openCal(){CALM=SEL.slice(0,7)+'-01';ovShow('o-cal',oCal)}
function oCal(){const m=pd(CALM),y=m.getFullYear(),mo=m.getMonth(),t=todayS();const first=new Date(y,mo,1),dim=new Date(y,mo+1,0).getDate();const sd=first.getDay()===0?6:first.getDay()-1;let g=DL.map(l=>`<div class="cg-h">${l}</div>`).join('');for(let i=0;i<sd;i++)g+='<div class="cg-d x"></div>';for(let d=1;d<=dim;d++){const k=ds(new Date(y,mo,d));const st=dayStatus(k);g+=`<button class="cg-d ${k===t?'today':''} ${k===SEL?'on':''}" onclick="SEL='${k}';ovClose('o-cal')" aria-label="${fmtDate(k)}${st!=='none'?', '+DSL[st]:''}">${d}<span class="dc-s st-${st}"></span></button>`}
  return otop("ovClose('o-cal')",MONTHS[mo]+' '+y,'Tap a day to open it',`<button class="ob" onclick="CALM=ds(new Date(${y},${mo-1},1));ovRefresh()" aria-label="Previous month">${ic('back',22)}</button><button class="ob" onclick="CALM=ds(new Date(${y},${mo+1},1));ovRefresh()" aria-label="Next month">${ic('chev',22)}</button>`)+`<div class="obody"><div class="cg">${g}</div>${legendHTML()}</div>`}

/* ================= DAY & ROUTINE EDITOR ================= */
let ED=null;
function openDayEditor(k){if(!ST.workoutLog[k])return;ED={mode:'day',k};closeSheet();ovShow('o-edit',oEdit)}
function openRoutineEditor(id){if(!getCustom(id))return;ED={mode:'routine',id};closeSheet();ovShow('o-edit',oEdit)}
function secsFor(di){return ED.mode==='day'?ST.workoutLog[ED.k].sections:getCustom(ED.id).days[di].sections}
function exRows(di){const secs=secsFor(di);let h='';secs.forEach((s,si)=>{if(secs.length>1||s.label!=='Exercises')h+=`<div class="cap" style="margin:12px 0 6px">${H(s.label)}</div>`;s.exs.forEach((e,ei)=>{h+=`<div class="erow"><div class="erow-o"><button onclick="edMove(${di},${si},${ei},-1)" aria-label="Move up">${ic('up',16)}</button><button onclick="edMove(${di},${si},${ei},1)" aria-label="Move down">${ic('down',16)}</button></div><button class="erow-n" onclick="openEx(${J(e.n)})">${H(e.n)}</button><input class="erow-s" value="${H(e.s)}" aria-label="Sets and reps for ${H(e.n)}" onchange="secsFor(${di})[${si}].exs[${ei}].s=this.value;save()"><button class="ob" style="width:36px;height:36px;color:var(--danger)" onclick="edDel(${di},${si},${ei})" aria-label="Remove ${H(e.n)}">${ic('trash',17)}</button></div>`})});if(!secs.some(s=>s.exs.length))h+='<div class="empty" style="padding:14px">No exercises yet.</div>';return h+`<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="openPicker({di:${di}})">${ic('plus',16)}Add exercise</button>`}
function typeSelect(cur,on){return `<select class="inp" aria-label="Workout type" style="width:auto;height:44px" onchange="${on}">${TYPES.map(t=>`<option value="${t}" ${t===cur?'selected':''}>${t}</option>`).join('')}</select>`}
function oEdit(){
  if(ED.mode==='day'){const r=ST.workoutLog[ED.k];if(!r)return otop("ovClose('o-edit')",'Removed');return otop("ovClose('o-edit')",'Edit workout',relDay(ED.k),`<button class="link" style="padding:0 8px;font-size:15px" onclick="ovClose('o-edit')">Done</button>`)+`<div class="obody"><label class="lbl" style="margin-top:0" for="ed-wn">Workout name</label><div class="row"><input class="inp" id="ed-wn" style="flex:3" value="${H(r.name)}" onchange="ST.workoutLog[ED.k].name=this.value||'Workout';save()">${typeSelect(r.type,"ST.workoutLog[ED.k].type=this.value;save()")}</div><div class="small" style="margin-top:8px">Changes apply to this day only. Your plan template stays the same.</div><div class="sec" style="margin-top:20px"><div class="h2">Exercises</div><span class="small">Use arrows to reorder</span></div>${exRows(-1)}</div>`}
  const c=getCustom(ED.id);if(!c)return otop("ovClose('o-edit')",'Removed');
  let h=otop("ovClose('o-edit')",'Edit plan',H(c.name),`<button class="link" style="padding:0 8px;font-size:15px" onclick="ovClose('o-edit')">Done</button>`)+`<div class="obody"><label class="lbl" style="margin-top:0" for="ed-pn">Plan name</label><input class="inp" id="ed-pn" value="${H(c.name)}" onchange="getCustom(ED.id).name=this.value||'My plan';save()"><label class="lbl" for="ed-pd">Description</label><textarea class="inp" id="ed-pd" style="min-height:70px" onchange="getCustom(ED.id).desc=this.value;save()">${H(c.desc||'')}</textarea><div class="row"><div><label class="lbl" for="ed-pl">Level</label><select class="inp" id="ed-pl" onchange="getCustom(ED.id).level=this.value;save()">${['Custom'].concat(LEVELS).map(l=>`<option ${c.level===l?'selected':''}>${l}</option>`).join('')}</select></div><div><label class="lbl" for="ed-pc">Category</label><select class="inp" id="ed-pc" onchange="getCustom(ED.id).cat=this.value;save()">${['yours'].concat(CATS).map(k=>`<option value="${k}" ${c.cat===k?'selected':''}>${CAT[k]}</option>`).join('')}</select></div></div>`;
  c.days.forEach((d,di)=>{h+=`<div class="card" style="margin-top:16px"><div class="row" style="align-items:center"><input class="inp" style="flex:3;font-weight:700" aria-label="Name of day ${di+1}" value="${H(d.name)}" onchange="getCustom(ED.id).days[${di}].name=this.value;save()">${typeSelect(d.type,`getCustom(ED.id).days[${di}].type=this.value;save()`)}${c.days.length>1?`<button class="ob" style="flex:0 0 40px;color:var(--danger)" onclick="edDelDay(${di})" aria-label="Delete day">${ic('trash',18)}</button>`:''}</div>${exRows(di)}</div>`});
  return h+`<button class="btn btn-o btn-w" style="margin-top:16px" onclick="edAddDay()">${ic('plus',17)}Add a day</button></div>`}
function edMove(di,si,ei,dir){const a=secsFor(di)[si].exs,j=ei+dir;if(j<0||j>=a.length)return;const t=a[ei];a[ei]=a[j];a[j]=t;save();ovRefresh()}
function edAddDay(){const c=getCustom(ED.id);c.days.push({name:'Day '+(c.days.length+1),type:'full',sections:[{label:'Exercises',exs:[]}]});c.sub=c.days.length+' days';save();ovRefresh()}
function edDelDay(di){const c=getCustom(ED.id);if(!askSync(edDelDay,arguments,'Delete '+c.days[di].name+'?'))return;c.days.splice(di,1);c.sub=c.days.length+' days';save();ovRefresh()}

/* exercise picker */
const EXP={target:null,q:'',m:'all'};/* exercise picker state (separate from the time picker's TP) */
function openPicker(target){EXP.target=target;EXP.q='';EXP.m='all';const ms=['all'].concat(ST.favorites.length?['fav']:[]).concat([...new Set(allEx().map(e=>e.muscle))]);openSheet(`<div class="sh-t">Add exercise</div><input class="inp" style="margin:12px 0" placeholder="Search exercises" oninput="EXP.q=this.value;$('pk-l').innerHTML=pickerList()"><div class="hscroll" id="pk-m">${ms.map(m=>`<button class="chip ${m==='all'?'on':''}" onclick="EXP.m='${m}';document.querySelectorAll('#pk-m .chip').forEach(c=>c.classList.toggle('on',c===this));$('pk-l').innerHTML=pickerList()">${m==='all'?'All':m==='fav'?'Favorites':H(m)}</button>`).join('')}</div><div id="pk-l" style="margin-top:12px">${pickerList()}</div>`)}
function newCustomEx(){const n=EXP.q.trim();if(!n)return;ST.customExercises.push({name:n,muscle:'General',equip:'—',instr:['Perform with controlled form through a full range of motion.'],tip:'Custom exercise. Add your own photo from its detail page.'});pickEx(n)}

/* ================= SESSION (logging) ================= */
let SESS=null;
setInterval(()=>{const e=$('sess-el');if(e&&SESS&&ST.workoutLog[SESS]){const v=elapsed(ST.workoutLog[SESS],SESS);if(v)e.innerHTML=ic('clock',13)+v}},30000);

/* ================= EXERCISE DETAIL ================= */
let EXC=null;
function openWeb(kind,name){const u=kind==='yt'?'https://www.youtube.com/results?search_query='+encodeURIComponent(name+' exercise proper form'):'https://www.google.com/search?tbm=isch&q='+encodeURIComponent(name+' exercise');window.open(u,'_blank','noopener')}

/* photos for programs, exercises and profile */
let PH=null;
function pickPhotoFile(){const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=()=>{const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const img=new Image();img.onload=()=>{const M=PH==='profile'?320:720;const sc=Math.min(1,M/Math.max(img.width,img.height));const cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);setPhoto(cv.toDataURL('image/jpeg',.78))};img.onerror=()=>toast("That image couldn't be read");img.src=rd.result};rd.readAsDataURL(f)};inp.click()}
function savePhotoUrl(){const u=($('ph-u').value||'').trim();if(!/^https?:\/\//i.test(u)){toast('Enter a link starting with https://');return}setPhoto(u)}

/* ================= PROGRESS ================= */
let HF='all',HS='new';
function weeksChart(){const t=todayS(),ws=weekStart(t),target=ST.settings.weeklyTarget||4;const data=[];for(let i=7;i>=0;i--){const s=addD(ws,-7*i);let n=0;for(let j=0;j<7;j++){const r=ST.workoutLog[addD(s,j)];if(r&&r.completed&&r.type!=='rest')n++}data.push({s,n})}const mx=Math.max(target,...data.map(d=>d.n),1);const bw=26,gap=(300-8*bw)/7;let bars='';data.forEach((d,i)=>{const hgt=d.n/mx*72;const x=i*(bw+gap);bars+=`<rect x="${x.toFixed(1)}" y="${(90-hgt).toFixed(1)}" width="${bw}" height="${Math.max(hgt,2).toFixed(1)}" rx="5" style="fill:${i===7?'var(--coral)':'var(--soft2)'}"/>${d.n?`<text x="${(x+bw/2).toFixed(1)}" y="${(86-hgt).toFixed(1)}" text-anchor="middle" style="fill:var(--muted);font-size:10px;font-weight:700">${d.n}</text>`:''}`});const ty=90-target/mx*72;return `<div class="card"><svg viewBox="0 0 300 104" style="width:100%;display:block" role="img" aria-label="Completed workouts per week for the last 8 weeks: ${data.map(d=>d.n).join(', ')}"><line x1="0" x2="300" y1="${ty.toFixed(1)}" y2="${ty.toFixed(1)}" style="stroke:var(--coral)" stroke-dasharray="4 4" stroke-width="1" opacity=".6"/>${bars}<text x="0" y="102" style="fill:var(--muted2);font-size:9px">${shortDate(data[0].s)}</text><text x="300" y="102" text-anchor="end" style="fill:var(--muted2);font-size:9px">This week</text></svg><div class="small" style="margin-top:6px">Dashed line: your weekly target (${target}).</div></div>`}

/* ================= PROFILE ================= */
function setTarget(d){ST.settings.weeklyTarget=Math.max(1,Math.min(14,(ST.settings.weeklyTarget||4)+d));save();rProfile()}
function logHR(){openSheet(`<div class="sh-t">Log heart rate</div><div class="sh-s">Enter a reading from your watch, a monitor or a manual pulse count.</div><label class="lbl">Beats per minute</label><input class="inp" id="hr-b" type="number" inputmode="numeric" min="25" max="250" placeholder="e.g. 62" aria-describedby="hr-err" oninput="hrCheck()"><div class="ferr" id="hr-err" role="alert"></div><label class="lbl">Type</label><div class="seg" id="hr-k">${['Resting','After workout','Other'].map((k,i)=>`<button class="${i===0?'on':''}" onclick="document.querySelectorAll('#hr-k button').forEach(b=>b.classList.toggle('on',b===this))">${k}</button>`).join('')}</div><div class="row"><div><label class="lbl">Date</label><input class="inp" id="hr-d" type="date" value="${todayS()}"></div><div><label class="lbl">Time</label><input class="inp" id="hr-t" type="time" value="${nowHM()}"></div></div><button class="btn btn-p btn-w" style="margin-top:18px" id="hr-save" disabled onclick="saveHR()">Save reading</button>`);setTimeout(()=>{const e=$('hr-b');if(e)e.focus()},80)}
function hrCheck(){const v=$('hr-b').value.trim(),b=parseInt(v,10),ok=b>=25&&b<=250,e=$('hr-err');e.textContent=v&&!ok?'Enter a number from 25 to 250 bpm.':'';$('hr-b').setAttribute('aria-invalid',v&&!ok?'true':'false');$('hr-save').disabled=!ok}
function saveHR(){const b=parseInt($('hr-b').value,10);if(!(b>=25&&b<=250)){hrCheck();return}const kb=document.querySelector('#hr-k button.on');ST.hr.push({bpm:b,kind:kb?kb.textContent:'Resting',d:$('hr-d').value||todayS(),t:$('hr-t').value||''});save();closeSheet();upd();toast('Heart rate saved')}
function delHR(i){if(i<0)return;ST.hr.splice(i,1);save();upd()}

/* coaching (only real, user-entered information) */
function coachSettings(){const c=ST.coach;if(!c)return `<div class="card"><div style="display:flex;gap:12px;align-items:center"><span class="stat-ic" style="width:42px;height:42px;border-radius:12px">${ic('coach',20)}</span><div style="flex:1"><div style="font-weight:700">Working with a coach?</div><div class="small" style="margin-top:2px">Add them to keep their feedback and assigned programs in one place.</div></div></div><button class="btn btn-s btn-w" style="margin-top:14px" onclick="coachForm()">${ic('plus',17)}Add a coach</button></div>`;
  return `<div class="card"><div style="display:flex;gap:12px;align-items:center"><span class="avatar" style="width:44px;height:44px">${H(initials(c.name))||ic('coach',20)}</span><div style="flex:1;min-width:0"><div style="font-weight:700">${H(c.name)}</div>${c.contact?`<div class="small">${H(c.contact)}</div>`:''}</div><button class="ob" onclick="coachForm()" aria-label="Edit coach">${ic('edit',18)}</button></div>${c.about?`<div class="small" style="margin-top:10px">${H(c.about)}</div>`:''}
  <div class="cap" style="margin:16px 0 6px">Feedback & recommendations</div>${(c.notes||[]).length?c.notes.slice().reverse().map(n=>`<div class="lrow" style="align-items:flex-start"><div class="lrow-b"><div class="lrow-s">${n.type==='rec'?'Recommendation':'Feedback'} · ${relDay(n.d)}</div><div style="font-size:14px;margin-top:2px;white-space:pre-wrap">${H(n.text)}</div></div><button class="ob" style="width:32px;height:32px;color:var(--muted2)" onclick="delNote('${n.id}')" aria-label="Delete note">${ic('x',15)}</button></div>`).join(''):'<div class="small">Nothing saved yet. Add what your coach tells you.</div>'}<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="noteForm()">${ic('plus',16)}Add feedback from your coach</button>
  <div class="cap" style="margin:16px 0 6px">Assigned programs</div>${(c.assigned||[]).filter(getProg).map(id=>`<button class="lrow" onclick="openProgram('${id}')"><div class="lrow-b"><div class="lrow-t">${H(getProg(id).name)}</div></div>${ic('chev',16)}</button>`).join('')||'<div class="small">None assigned.</div>'}<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="assignForm()">Choose assigned programs</button><button class="btn btn-d btn-sm btn-w" style="margin-top:10px" onclick="askThen('Remove your coach and their notes?',()=>{ST.coach=null;save();upd()})">Remove coach</button></div>`}
function coachCard(){const c=ST.coach,n=(c.notes||[]).slice(-1)[0];const asg=(c.assigned||[]).filter(getProg);return `<div class="sec"><div class="h2">Your coach</div><button class="link" onclick="go('profile')">Manage ${ic('chev',14)}</button></div><div class="card"><div style="display:flex;gap:12px;align-items:center"><span class="avatar" style="width:44px;height:44px">${H(initials(c.name))||ic('coach',20)}</span><div style="flex:1;min-width:0"><div style="font-weight:700">${H(c.name)}</div><div class="small">${n?(n.type==='rec'?'Recommendation':'Feedback')+' · '+relDay(n.d):'No feedback saved yet'}</div></div></div>${n?`<div class="tip" style="margin-top:12px">${H(n.text)}</div>`:''}${asg.length?`<div class="mus" style="margin-top:12px">${asg.map(id=>`<button class="tag sp-done" onclick="openProgram('${id}')">${H(getProg(id).name)}</button>`).join('')}</div>`:''}</div>`}
function coachForm(){const c=ST.coach||{};openSheet(`<div class="sh-t">${ST.coach?'Edit coach':'Add a coach'}</div><label class="lbl">Name</label><input class="inp" id="co-n" value="${H(c.name)}" placeholder="Coach's name" maxlength="50"><label class="lbl">Contact (optional)</label><input class="inp" id="co-c" value="${H(c.contact)}" placeholder="Email, phone or handle"><label class="lbl">About (optional)</label><textarea class="inp" id="co-a" style="min-height:70px" placeholder="e.g. Strength coach, check-ins on Sundays">${H(c.about)}</textarea><button class="btn btn-p btn-w" style="margin-top:16px" onclick="saveCoach()">Save</button>`)}
function saveCoach(){const n=$('co-n').value.trim();if(!n){toast('Add your coach’s name');return}ST.coach=Object.assign({notes:[],assigned:[]},ST.coach||{},{name:n,contact:$('co-c').value.trim(),about:$('co-a').value.trim()});save();closeSheet();upd()}
function noteForm(){openSheet(`<div class="sh-t">Add from your coach</div><div class="seg" id="nt-k" style="margin-top:12px"><button class="on" data-v="fb" onclick="document.querySelectorAll('#nt-k button').forEach(b=>b.classList.toggle('on',b===this))">Feedback</button><button data-v="rec" onclick="document.querySelectorAll('#nt-k button').forEach(b=>b.classList.toggle('on',b===this))">Recommendation</button></div><label class="lbl">What did they say?</label><textarea class="inp" id="nt-t" placeholder="Write it in your own words"></textarea><button class="btn btn-p btn-w" style="margin-top:16px" onclick="saveNote()">Save</button>`)}
function saveNote(){const t=$('nt-t').value.trim();if(!t)return;const k=document.querySelector('#nt-k button.on');ST.coach.notes=ST.coach.notes||[];ST.coach.notes.push({id:'n'+Date.now(),d:todayS(),type:k?k.dataset.v:'fb',text:t});save();closeSheet();upd()}
function delNote(id){ST.coach.notes=(ST.coach.notes||[]).filter(n=>n.id!==id);save();upd()}
function assignForm(){const a=ST.coach.assigned||[];openSheet(`<div class="sh-t">Assigned programs</div><div class="sh-s">Mark the programs your coach gave you.</div><div style="margin-top:14px">${allProgs().map(p=>`<label class="pick"><input type="checkbox" style="width:20px;height:20px;accent-color:var(--coral)" ${a.indexOf(p.id)>=0?'checked':''} onchange="toggleAssigned('${p.id}',this.checked)"><div class="pick-b"><div class="pick-t">${H(p.name)}</div><div class="pick-s">${H(p.level)} · ${sessionsOf(p)} session${(sessionsOf(p))===1?'':'s'}</div></div></label>`).join('')}</div><button class="btn btn-p btn-w" style="margin-top:16px" onclick="closeSheet();upd()">Done</button>`)}
function toggleAssigned(id,on){const a=ST.coach.assigned=ST.coach.assigned||[];const i=a.indexOf(id);if(on&&i<0)a.push(id);if(!on&&i>=0)a.splice(i,1);save()}

/* ================= NOTIFICATIONS (derived from your data only) ================= */
let NL=[];
function openNotifs(){ovShow('o-notif',oNotif)}
function oNotif(){NL=notifs();const un=NL.filter(n=>!ST.notifRead[n.id]).length;return otop("ovClose('o-notif')",'Notifications',un?un+' unread':'All caught up',un?`<button class="btn btn-s btn-sm" style="min-height:40px" onclick="NL.forEach(n=>ST.notifRead[n.id]=1);save();upd()">Mark all read</button>`:'')+`<div class="obody">${NL.length?NL.map((n,i)=>`<button class="lrow" onclick="tapNotif(${i})"><span class="stat-ic" style="width:40px;height:40px;border-radius:12px">${ic(n.icon,18)}</span><div class="lrow-b"><div class="lrow-t" style="white-space:normal">${H(n.title)}</div><div class="lrow-s">${H(n.body)}</div></div>${ST.notifRead[n.id]?'':'<span class="dot" style="background:var(--coral);width:9px;height:9px"></span>'}</button>`).join(''):`<div class="empty" style="margin-top:20px">You’re all caught up. Reminders about your schedule, missed sessions and new records show up here.</div><button class="btn btn-s btn-w" style="margin-top:12px" onclick="ovClose('o-notif');go('schedule')">${ic('cal',16)}Open your schedule</button>`}</div>`}

/* ================= SEARCH ================= */
let SQ='';
function openSearch(){SQ='';ovShow('o-search',oSearch);setTimeout(()=>{const e=$('sq');if(e)e.focus()},80)}
function oSearch(){return `<div class="otop"><div class="searchbar" style="margin:0;flex:1;height:44px">${ic('search',18)}<input id="sq" type="search" placeholder="Search exercises, routines, programs" value="${H(SQ)}" oninput="SQ=this.value;$('sr').innerHTML=searchRes()" style="flex:1;border:none;background:none;outline:none;font-size:16px;min-width:0;color:var(--text)" aria-label="Search"></div><button class="link" style="padding:0 8px;font-size:15px" onclick="ovClose('o-search')">Cancel</button></div><div class="obody" id="sr">${searchRes()}</div>`}
/* ================= IMPORT / EXPORT ================= */
function openImport(){openSheet(`<div class="sh-t">Import a plan</div><div class="sh-s">Bring in a routine from a link, pasted text or a file. It becomes a plan you can edit and schedule.</div>
<label class="lbl">From a link</label><div class="row"><input class="inp" style="flex:3" id="im-u" placeholder="https://…/plan.json" inputmode="url"><button class="btn btn-p" style="flex:1" onclick="importUrl()">Fetch</button></div>
<label class="lbl">Paste plan data (JSON)</label><textarea class="inp" id="im-t" placeholder='{"name":"My plan","days":[...]}'></textarea><button class="btn btn-s btn-w" style="margin-top:10px" onclick="importPaste()">Import pasted plan</button>
<button class="btn btn-o btn-w" style="margin-top:10px" onclick="importFile()">${ic('upload',17)}Upload a .json file</button><div id="im-m" class="small" style="margin-top:12px;line-height:1.5"></div>
<div class="tip" style="margin-top:12px">Format: <b>{"name":"My plan","days":[{"name":"Day 1","type":"push","exercises":[{"name":"Bench press","sets":"4×8"}]}]}</b>. Type can be push, pull, legs, upper, lower, full, cardio, mobility, core or rest.</div>`)}
function imMsg(t,err){const e=$('im-m');if(e){e.textContent=t;e.style.color=err?'var(--danger)':'var(--muted)'}}
function importUrl(){const u=($('im-u').value||'').trim();if(!/^https?:\/\//i.test(u)){imMsg('Enter a link that starts with https://',true);return}imMsg('Fetching…');fetch(u).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{let o;try{o=JSON.parse(t)}catch(e){imMsg('The link loaded, but it isn’t plan data (JSON).',true);return}handleImported(o)}).catch(()=>imMsg('That link couldn’t be loaded. The site may block apps from reading it, or you may be offline. Try pasting or uploading instead.',true))}
function importPaste(){const t=($('im-t').value||'').trim();if(!t){imMsg('Paste some plan data first.',true);return}let o;try{o=JSON.parse(t)}catch(e){imMsg('That isn’t valid plan data (JSON). Check it and try again.',true);return}handleImported(o)}
function importFile(){const inp=document.createElement('input');inp.type='file';inp.accept='application/json,.json';inp.onchange=()=>{const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{let o;try{o=JSON.parse(rd.result)}catch(e){imMsg('That file isn’t valid plan data.',true);return}handleImported(o)};rd.readAsText(f)};inp.click()}
const normType=t=>{t=String(t||'').toLowerCase();return TYPES.indexOf(t)>=0?t:'full'};
function normEx(e){if(typeof e==='string')return{n:e,s:'3×10–12'};if(!e||typeof e!=='object')return{n:'Exercise',s:'3×10–12'};return{n:String(e.n||e.name||'Exercise'),s:String(e.s||e.sets||e.scheme||e.reps||'3×10–12')}}
function normalizePlan(o){if(!o||typeof o!=='object')return null;const src=Array.isArray(o)?o:(o.days||o.workouts||o.routine||o.sessions);if(!Array.isArray(src)||!src.length)return null;const days=src.map((d,i)=>{d=d&&typeof d==='object'?d:{};const g=d.sections||d.groups;const sections=Array.isArray(g)&&g.length?g.map(s=>({label:String((s&&(s.label||s.name))||'Exercises'),exs:((s&&(s.exs||s.exercises))||[]).map(normEx)})):[{label:'Exercises',exs:(d.exs||d.exercises||[]).map(normEx)}];return{name:String(d.name||'Day '+(i+1)),type:normType(d.type),sections}});const lv=LEVELS.indexOf(o.level)>=0?o.level:'Custom';return{id:'c_'+Date.now(),name:String(o.name||'Imported plan'),sub:days.length+' days',desc:String(o.description||o.desc||'Imported plan'),level:lv,cat:CATS.indexOf(o.category)>=0?o.category:'yours',days}}
let PENDING=null;
function handleImported(o){const p=normalizePlan(o);if(!p){imMsg('This doesn’t look like a plan. It needs a list of days with exercises.',true);return}PENDING=p;openSheet(`<div class="sh-t">Import this plan?</div><div class="card" style="margin-top:14px;box-shadow:none"><div style="font-weight:700;font-size:16px">${H(p.name)}</div><div class="small" style="margin-top:2px">${p.days.length} days · ${exCount(p.days.reduce((a,d)=>a+totalEx(d),0))}</div><div class="mus">${p.days.map(d=>`<span class="tag"><span class="dot" style="background:${tcol(d.type)}"></span>${H(d.name)}</span>`).join('')}</div></div><div class="row" style="margin-top:16px"><button class="btn btn-s" onclick="openImport()">Back</button><button class="btn btn-p" onclick="confirmImport()">Add plan</button></div>`)}
function confirmImport(){if(!PENDING)return;ST.customRoutines.push(PENDING);const id=PENDING.id;PENDING=null;save();closeSheet();toast('Plan imported');openProgram(id)}
function dl(name,content,type){const b=new Blob([content],{type});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}

/* ================= THEME & BOOT ================= */
const MQ=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
function applyTheme(){const s=ST.settings.theme;const dark=s==='dark'||(s==='system'&&MQ&&MQ.matches);document.documentElement.setAttribute('data-theme',dark?'dark':'light');const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?'#121212':'#F4F4F2'}
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',()=>{if(ST.settings.theme==='system')applyTheme()});

/* ---- from d ---- */

/* =====================================================================
   PHASE 1 — data v2, set tracking, active workout, Ginou Power
   ===================================================================== */
I.pause='<path d="M8.5 5v14M15.5 5v14"/>';
const SCHEMA=3;
const LB=2.2046226218, KM_MI=0.621371;
const SET_DEF={unit:'kg',rest:90,autoRest:true,goal:'',prefDays:[],showPower:true,nudges:true};
const uid=p=>(p||'x')+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=v=>{if(v==null||v==='')return null;const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const int=v=>{if(v==null||v==='')return null;const n=parseInt(v,10);return isFinite(n)?n:null};
let UNIT_CTX=null;
const appUnit=()=>ST.settings&&ST.settings.unit==='lb'?'lb':'kg';
const unit=()=>UNIT_CTX||appUnit();
const dunit=()=>ST.settings&&ST.settings.dist?(ST.settings.dist==='mi'?'mi':'km'):(appUnit()==='lb'?'mi':'km');
const bunit=()=>ST.settings&&ST.settings.body==='in'?'in':'cm';
const toDisp = (kg,u=unit()) => {
  if (kg == null || kg === '' || !Number.isFinite(+kg)) return '';
  const v = u === 'lb' ? kg * LB : +kg;
  return String(Math.round(v * 10) / 10);
};
const fromDisp = (v,u=unit()) => {
  const text = String(v ?? '').trim().replace(',','.');
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
  const kg = u === 'lb' ? Number(text) / LB : Number(text);
  const stored = Math.round(kg * 10000) / 10000;
  return Number.isFinite(stored) ? stored : null;
};
const fmtW = (kg,u=unit()) => toDisp(kg,u) + ' ' + u;
const fmtMass=kg=>Math.round((unit()==='lb'?kg*LB:kg)||0).toLocaleString('en-US')+' '+unit();
const fmtSec=s=>{s=s||0;const m=Math.floor(s/60),x=s%60;return m?m+':'+pad2(x):x+'s'};
const fmtClock=s=>{s=Math.max(0,Math.floor(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+pad2(m):m)+':'+pad2(x)};
const distStr=km=>km==null?'—':(dunit()==='mi'?Math.round(km*KM_MI*100)/100+' mi':Math.round(km*100)/100+' km');
DSL.partial='Partially done';DSC.partial='sp-partial';

/* ---------- exercise modes & planned sets ---------- */
const MODES={weight:'Weight & reps',bw:'Bodyweight reps',assist:'Assisted (machine helps you)',time:'Duration',dist:'Distance & time'};
function defMode(name,s){const sc=String(s||'');const info=exInfo(name);if(/\d\s*m\b/i.test(sc)&&!/min/i.test(sc))return'dist';if(/\d\s*(s|sec|min)\b|\d+s\b|\d+s\//i.test(sc))return'time';if(info.equip==='Bodyweight')return'bw';return'weight'}
function targetOf(s){const sc=String(s||'');const t={tr:repsHint(sc),tsec:null,tdist:null};const mm=sc.match(/(\d+)\s*(?:[–-]\s*\d+\s*)?min/i);const ss=sc.match(/[×x]\s*(\d+)\s*(?:[–-]\s*\d+)?\s*s\b/i)||sc.match(/^(\d+)\s*s\b/i);const dm=sc.match(/(\d+)\s*m\b/i);if(mm)t.tsec=+mm[1]*60;else if(ss)t.tsec=+ss[1];if(dm&&!mm)t.tdist=+dm[1]/1000;if(t.tsec||t.tdist)t.tr='';return t}
function blankSet(e,t){const g=targetOf(e.s);return{id:uid('t'),t:t||'work',w:null,r:null,sec:null,dist:null,rpe:null,rir:null,done:false,at:null,note:'',tr:g.tr,tsec:g.tsec,tdist:g.tdist}}
function planSets(e){const n=setsOf(e.s)||((e.mode==='time'||e.mode==='dist')?1:3);const a=[];for(let i=0;i<Math.min(n,12);i++)a.push(blankSet(e));return a}
function newEx(n,s){const e={id:uid('e'),n:n,s:s||'3×10–12'};e.mode=defMode(n,e.s);e.sets=planSets(e);return e}
const exDone=e=>(e.sets&&e.sets.length)?e.sets.every(s=>s.done):!!(e.legacy&&e.legacy.done);
const anyLogged=e=>(e.sets||[]).some(s=>s.done)||!!(e.legacy&&(e.legacy.done||e.legacy.w||e.legacy.r));
const recLogged=r=>!!r&&(r.completed||r.sections.some(s=>s.exs.some(anyLogged)));
const doneEx=d=>(d&&d.sections?d.sections.reduce((a,s)=>a+s.exs.filter(exDone).length,0):0);

/* ---------- migration (v1 -> v2) — never invents sets or reps ---------- */
function migrateEx(e){if(!e||typeof e!=='object')e={n:String(e||'Exercise')};const x={id:e.id||uid('e'),n:String(e.n||e.name||'Exercise'),s:String(e.s||'')};if(e.note)x.note=String(e.note);x.mode=MODES[e.mode]?e.mode:defMode(x.n,x.s);if(e.rest)x.rest=int(e.rest)||null;if(e.group)x.group=String(e.group).slice(0,2);
  x.sets=Array.isArray(e.sets)?e.sets.filter(z=>z&&typeof z==='object').map(z=>({id:z.id||uid('t'),t:['warm','work','drop','fail'].indexOf(z.t)>=0?z.t:'work',w:num(z.w),r:int(z.r),sec:int(z.sec),dist:num(z.dist),rpe:num(z.rpe),rir:int(z.rir),done:!!z.done,at:z.at||null,note:z.note?String(z.note):'',tr:z.tr?String(z.tr):'',tsec:int(z.tsec),tdist:num(z.tdist)})):[];
  if(e.legacy&&typeof e.legacy==='object')x.legacy={w:num(e.legacy.w),r:e.legacy.r==null?'':String(e.legacy.r),done:!!e.legacy.done};
  else if((e.w!=null&&e.w!=='')||(e.r!=null&&e.r!=='')||e.done)x.legacy={w:num(e.w),r:e.r==null?'':String(e.r),done:!!e.done};
  return x}
function migrateRec(r,k){if(!r||typeof r!=='object'||Array.isArray(r))throw new Error('The workout on '+k+' is damaged');const o=Object.assign({planId:null,name:'Workout',type:'full',level:'',cat:'',timeIn:'',timeOut:'',completed:false,started:false,note:''},r);o.id=o.id||'s'+k.replace(/-/g,'')+Math.random().toString(36).slice(2,6);o.name=String(o.name||'Workout');if(TYPES.indexOf(o.type)<0)o.type='full';o.completed=!!o.completed;o.started=!!o.started||o.completed;if(!Array.isArray(o.sections))o.sections=[];o.sections=o.sections.map(sec=>({label:String((sec&&sec.label)||'Exercises'),exs:(sec&&Array.isArray(sec.exs)?sec.exs:[]).map(migrateEx)}));return o}
function migrateState(o){if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('This isn’t Ginou data');if(o.workoutLog==null||typeof o.workoutLog!=='object'||Array.isArray(o.workoutLog))throw new Error('Workout history is missing or damaged');const s=Object.assign(DEF(),o);s.settings=Object.assign({},SET_DEF,DEF().settings,o.settings||{});if(s.settings.unit!=='lb')s.settings.unit='kg';s.profile=Object.assign(DEF().profile,o.profile||{});['saved','notifRead','photos','exUnit'].forEach(k=>{if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={}});['hr','customRoutines','customExercises'].forEach(k=>{if(!Array.isArray(s[k]))s[k]=[]});if(s.unitSession&&(!s.unitSession.id||!s.unitSession.cards||typeof s.unitSession.cards!=='object'||Array.isArray(s.unitSession.cards)))delete s.unitSession;const L={};Object.keys(o.workoutLog).forEach(k=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(k))throw new Error('Unexpected date “'+k+'” in history');L[k]=migrateRec(o.workoutLog[k],k)});s.workoutLog=L;if(!s.settings.dist)s.settings.dist=s.settings.unit==='lb'?'mi':'km';if(!s.settings.body)s.settings.body='cm';if(!s.setup||typeof s.setup!=='object')s.setup=null;if(!Array.isArray(s.favorites))s.favorites=[];if(!s.habits||typeof s.habits!=='object')s.habits={on:[],log:{}};if(!s.feel||typeof s.feel!=='object')s.feel={};delete s.prEvents;delete s.streak;delete s._readonly;delete s.migratedFrom;s.schema=SCHEMA;return s}

/* ---------- load / save with protection ---------- */
let LOAD_ISSUE=null,LOAD_RAW=null,SAVE_WARN=0;
function load(){let raw=null;try{raw=localStorage.getItem(KEY)}catch(e){LOAD_ISSUE='This browser is blocking storage (for example, a private window). Your changes can’t be saved here.';return}if(!raw)return;
  try{const o=JSON.parse(raw);const before=o.schema||1;ST=migrateState(o);if(before<SCHEMA){try{localStorage.setItem(KEY+'-v'+before+'-copy',raw)}catch(e){}try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}ST.migratedFrom=before}}
  catch(e){LOAD_RAW=raw;try{localStorage.setItem(KEY+'-unreadable-'+Date.now(),raw)}catch(x){}LOAD_ISSUE='Your saved data couldn’t be read ('+e.message+'). Nothing has been deleted.';ST=DEF();ST.settings=Object.assign({},SET_DEF,ST.settings);ST._readonly=true}}
function save(){if(ST._readonly){return false}try{const c=Object.assign({},ST);delete c.migratedFrom;localStorage.setItem(KEY,JSON.stringify(c));return true}catch(e){if(Date.now()-SAVE_WARN>15000){SAVE_WARN=Date.now();storageSheet()}return false}}
function storageSheet(){const ph=Object.keys(ST.photos||{}).length+(ST.profile&&ST.profile.photo?1:0);openSheet(`<div class="sh-t">Your last change wasn’t saved</div><div class="sh-s">This device’s storage for Ginou is full or unavailable. Your workout is still on screen, so nothing is lost yet.</div><button class="btn btn-p btn-w" style="margin-top:16px" onclick="exportData()">${ic('download',17)}Download a backup now</button>${ph?`<button class="btn btn-s btn-w" style="margin-top:10px" onclick="askThen('Remove all ${ph} photo(s) you added? Workouts are not affected.',()=>{ST.photos={};ST.profile.photo='';if(save()){closeSheet();toast('Photos removed. Saving works again.');upd()}})">Free space by removing ${ph} photo${ph>1?'s':''}</button>`:''}<button class="btn btn-o btn-w" style="margin-top:10px" onclick="if(save()){closeSheet();toast('Saved')}else toast('Still can’t save')">Try again</button>`)}
function loadIssueSheet(){openSheet(`<div class="sh-t">We couldn’t open your data</div><div class="sh-s">${H(LOAD_ISSUE)}</div>${LOAD_RAW?`<button class="btn btn-p btn-w" style="margin-top:16px" onclick="dl('ginou-unreadable-data.json',LOAD_RAW,'application/json')">${ic('download',17)}Download the saved data</button><button class="btn btn-s btn-w" style="margin-top:10px" onclick="importData()">Restore from a backup file</button><button class="btn btn-d btn-w" style="margin-top:10px" onclick="askThen('Start fresh? A copy of the unreadable data stays on this device.',()=>{delete ST._readonly;save();closeSheet();upd()})">Start fresh</button>`:'<button class="btn btn-s btn-w" style="margin-top:16px" onclick="closeSheet()">OK</button>'}`)}

/* ---------- durations (midnight-safe) ---------- */
function durMins(i,o){if(!i||!o)return 0;const a=i.split(':'),b=o.split(':');let m=(+b[0]*60+ +b[1])-(+a[0]*60+ +a[1]);if(m<0)m+=1440;return m>0?m:0}
function startMs(r,k){if(r.startedAt)return Date.parse(r.startedAt);if(r.timeIn)return Date.parse(k+'T'+r.timeIn+':00');return null}
function elapsedSec(r,k){const s=startMs(r,k);if(!s)return 0;const e=r.endedAt?Date.parse(r.endedAt):(r.completed&&r.timeOut?startMs(r,k)+durMins(r.timeIn,r.timeOut)*60000:Date.now());return Math.max(0,(e-s)/1000)}
function elapsed(){return''}
function setTime(f,v){const k=SESS,r=ST.workoutLog[k];if(!r)return;r[f]=v;if(f==='timeIn'){r.startedAt=v?new Date(k+'T'+v+':00').toISOString():null}if(f==='timeOut'){if(v&&r.timeIn){const st=Date.parse(k+'T'+r.timeIn+':00');r.endedAt=new Date(st+durMins(r.timeIn,v)*60000).toISOString()}else r.endedAt=null}save();const e=$('sess-dur');if(e)e.textContent=durTxt(r)}

/* ---------- records ---------- */
function recFromDay(p,i){const d=p.days[i];return{id:uid('s'),planId:p.id,dayIdx:i,name:d.name,type:d.type,level:p.level||'',cat:p.cat||'',sections:d.sections.map(s=>({label:s.label,exs:s.exs.map(e=>newEx(e.n,e.s))})),timeIn:'',timeOut:'',completed:false,started:false,note:''}}
function dayStatus(k){const r=ST.workoutLog[k];if(!r)return'none';if(r.type==='rest')return'rest';if(r.completed)return'done';const t=todayS();const any=r.sections.some(s=>s.exs.some(anyLogged));if(r.started&&(k===t||ST.openSess===k))return'progress';if(r.started&&any)return k<t?'partial':'progress';if(k<t)return'missed';return'planned'}
function firstUndone(r){for(let si=0;si<r.sections.length;si++)for(let ei=0;ei<r.sections[si].exs.length;ei++)if(!exDone(r.sections[si].exs[ei]))return[si,ei];return null}
function exStatus(r,si,ei){const e=r.sections[si].exs[ei];if(exDone(e))return'done';if(r.completed)return(e.sets||[]).some(s=>s.done)?'partial':'skipped';if(r.started){if((e.sets||[]).some(s=>s.done))return'progress';const f=firstUndone(r);if(f&&f[0]===si&&f[1]===ei)return'progress'}return'up'}
function activeWorkouts(){const t=todayS();return Object.keys(ST.workoutLog).filter(k=>{const r=ST.workoutLog[k];return r.started&&!r.completed&&r.type!=='rest'&&k<=t}).sort().reverse()}
function activeWorkout(){return activeWorkouts()[0]||null}
function blockLogged(k,what){openSheet(`<div class="sh-t">${relDay(k)} has logged training</div><div class="sh-s">${what} would overwrite the sets you logged on this day, so Ginou won’t do it. Move or duplicate that workout first, or choose another date.</div><div class="row" style="margin-top:16px"><button class="btn btn-s" onclick="closeSheet()">OK</button><button class="btn btn-p" onclick="openMove('${k}',false)">Move it</button></div>`)}
function assignDay(i){const p=getProg(AS.pid),prev=ST.workoutLog[AS.k];if(prev&&recLogged(prev)){blockLogged(AS.k,'Replacing it');return}const r=recFromDay(p,i);if(prev){r.timeIn=prev.timeIn||'';r.timeOut=prev.timeOut||''}ST.workoutLog[AS.k]=r;save();closeSheet();SEL=AS.k;upd();toast(r.name+' on '+relDay(AS.k))}
function schedSession(pid,i){const k=$('ss-d').value;if(!k)return;const ex=ST.workoutLog[k];if(ex&&recLogged(ex)){blockLogged(k,'Adding a session there');return}if(ex&&!askSync(schedSession,arguments,`${relDay(k)} already has ${ex.name}. Replace it?`))return;ST.workoutLog[k]=recFromDay(getProg(pid),i);save();toast('Added to '+relDay(k));selDayGo(k)}
function startWhy(){const k=SP.start,t=todayS();const nm=k===t?'Today':k===addD(t,1)?'Tomorrow':pd(k).toLocaleDateString('en-US',{weekday:'long'});const w=pd(k).getDay(),wi=w===0?6:w-1;const sel=SP.daily||SP.days.indexOf(wi)>=0;const busy=ST.workoutLog[k]&&(SP.keep||recLogged(ST.workoutLog[k]));
  if(sel&&busy)return `${nm} already has a workout${SP.keep&&!recLogged(ST.workoutLog[k])?' (you chose to keep it)':''}, so your plan starts on the next training day.`;
  return `${nm} isn’t one of your training days.`}
function startPlan(){const p=getProg(SP.id);const out=[];const tot=SP.weeks*7;const skip=k=>ST.workoutLog[k]&&(SP.keep||recLogged(ST.workoutLog[k]));if(SP.daily){for(let i=0;i<tot;i++){const k=addD(SP.start,i);if(skip(k))continue;out.push([k,i%p.days.length])}}else{const idx=p.days.map((d,i)=>d.type!=='rest'?i:-1).filter(i=>i>=0);if(!idx.length||!SP.days.length)return out;let c=0;for(let i=0;i<tot;i++){const k=addD(SP.start,i);const w=pd(k).getDay();const wi=w===0?6:w-1;if(SP.days.indexOf(wi)<0)continue;if(skip(k))continue;out.push([k,idx[c%idx.length]]);c++}}return out}
function doMove(k,copy){const t=$('mv-d').value;if(!t||(t===k&&!copy)){closeSheet();return}if(t===k){toast('Pick a different date');return}const tg=ST.workoutLog[t];if(tg&&recLogged(tg)){blockLogged(t,copy?'Copying onto it':'Moving onto it');return}if(tg&&!askSync(doMove,arguments,`${relDay(t)} already has ${tg.name}. Replace it?`))return;const r=deep(ST.workoutLog[k]);if(copy){r.id=uid('s');r.completed=false;r.started=false;r.timeIn='';r.timeOut='';r.startedAt=null;r.endedAt=null;r.note='';r.sections.forEach(s=>s.exs.forEach(e=>{e.id=uid('e');delete e.legacy;e.sets=(e.sets&&e.sets.length?e.sets:planSets(e)).map(z=>Object.assign(blankSet(e,z.t)))}))}else if(r.startedAt&&r.timeIn){r.startedAt=new Date(t+'T'+r.timeIn+':00').toISOString();if(r.timeOut)r.endedAt=new Date(Date.parse(r.startedAt)+durMins(r.timeIn,r.timeOut)*60000).toISOString()}ST.workoutLog[t]=r;if(!copy){delete ST.workoutLog[k];if(ST.openSess===k)ST.openSess=t}save();closeSheet();SEL=t;upd();toast(copy?'Copied to '+relDay(t):'Moved to '+relDay(t))}
function edDel(di,si,ei){const e=secsFor(di)[si].exs[ei];if(anyLogged(e)&&!askSync(edDel,arguments,'Remove '+e.n+'? Its logged sets will be deleted from your history.'))return;secsFor(di)[si].exs.splice(ei,1);save();ovRefresh()}
function pickEx(name){if(EXP.target.sub){const r=ST.workoutLog[EXP.target.k],a=r.sections[EXP.target.si].exs,old=a[EXP.target.ei];if(anyLogged(old)){const n=newEx(name,old.s);a.splice(EXP.target.ei+1,0,n);toast('Logged sets stay with '+old.n+'. '+name+' added after it.')}else{const n=newEx(name,old.s);n.rest=old.rest;n.group=old.group;n.sets=old.sets.map(z=>blankSet(n,z.t));if(!n.sets.length)n.sets=planSets(n);a[EXP.target.ei]=n;toast('Swapped to '+name)}save();closeSheet();upd();return}
  const secs=EXP.target.k?ST.workoutLog[EXP.target.k].sections:secsFor(EXP.target.di);if(!secs.length)secs.push({label:'Exercises',exs:[]});secs[secs.length-1].exs.push(newEx(name,'3×10–12'));save();closeSheet();upd();toast(name+' added')}

/* ---------- stats from completed sets only ---------- */
function exBest(e){const b={w:0,e1:0,r:0,vol:0,sec:0,dist:0,sets:0,reps:0};const m=e.mode||'weight';(e.sets||[]).forEach(s=>{if(!s.done)return;b.sets++;const w=s.w||0,r=s.r||0;b.reps+=r;if((m==='weight'||m==='bw')&&w>0&&r>0){if(w>b.w)b.w=w;if(s.t!=='warm')b.vol+=w*r*(e.uni?2:1);if(r<=12){const x=w*(1+r/30);if(x>b.e1)b.e1=x}}if(r>b.r)b.r=r;if((s.sec||0)>b.sec)b.sec=s.sec;if((s.dist||0)>b.dist)b.dist=s.dist});
  if(e.legacy&&e.legacy.done){const w=e.legacy.w||0,r=parseInt(e.legacy.r,10)||0;b.reps+=r;if(w>b.w)b.w=w;if(w&&r){b.vol+=w*r;if(r<=12){const x=w*(1+r/30);if(x>b.e1)b.e1=x}}if(r>b.r)b.r=r}return b}
function sessStats(r){const o={sets:0,done:0,reps:0,vol:0};r.sections.forEach(s=>s.exs.forEach(e=>{o.sets+=(e.sets||[]).length;const b=exBest(e);o.done+=b.sets;o.reps+=b.reps;o.vol+=b.vol}));return o}
function prAll(skip){const map={},events=[];Object.keys(ST.workoutLog).sort().forEach(k=>{if(k===skip)return;const r=ST.workoutLog[k];r.sections.forEach(s=>s.exs.forEach(e=>{const b=exBest(e),key=e.n.toLowerCase();if(!map[key])map[key]={n:e.n,w:{v:0},e1:{v:0},r:{v:0},vol:{v:0},sec:{v:0},dist:{v:0}};const M=map[key];['w','e1','r','vol','sec','dist'].forEach(f=>{if(b[f]>M[f].v){if(M[f].v>0&&(f==='w'||(f==='r'&&e.mode==='bw')||(f==='sec'&&e.mode==='time')||(f==='dist'&&e.mode==='dist')))events.push({d:k,n:e.n,kind:f,v:b[f],prev:M[f].v});M[f]={v:b[f],k}}})}))});return{map,events}}
function prMap(skip){const m={},A=prAll(skip).map;Object.keys(A).forEach(key=>{if(A[key].w.v>0)m[key]={n:A[key].n,w:A[key].w.v,k:A[key].w.k}});return m}
function sessionPRs(r,k){const before=prAll(k).map,out=[];r.sections.forEach(s=>s.exs.forEach(e=>{const b=exBest(e),p=before[e.n.toLowerCase()];if(!p)return;if(b.w>0&&p.w.v>0&&b.w>p.w.v)out.push({n:e.n,txt:fmtW(b.w)+' (was '+fmtW(p.w.v)+')'});else if(e.mode==='bw'&&b.r>p.r.v&&p.r.v>0)out.push({n:e.n,txt:b.r+' reps (was '+p.r.v+')'});else if(e.mode==='time'&&b.sec>p.sec.v&&p.sec.v>0)out.push({n:e.n,txt:fmtSec(b.sec)+' (was '+fmtSec(p.sec.v)+')'});else if(e.mode==='dist'&&b.dist>p.dist.v&&p.dist.v>0)out.push({n:e.n,txt:distStr(b.dist)+' (was '+distStr(p.dist.v)+')'})}));return out}
function prevSets(name,k){const n=name.toLowerCase();const keys=Object.keys(ST.workoutLog).filter(x=>x<k).sort().reverse();for(const x of keys){for(const s of ST.workoutLog[x].sections)for(const e of s.exs){if(e.n.toLowerCase()!==n)continue;const d=(e.sets||[]).filter(z=>z.done);if(d.length)return{k:x,sets:d,mode:e.mode}}}return null}
function exHistory(name){const n=name.toLowerCase(),rows=[];Object.keys(ST.workoutLog).sort().forEach(k=>{ST.workoutLog[k].sections.forEach(s=>s.exs.forEach(e=>{if(e.n.toLowerCase()!==n)return;const b=exBest(e);if(b.sets||(e.legacy&&e.legacy.done)||e.note)rows.push({k,e,b})}))});return rows}

/* ---------- set table ---------- */
const SET_LBL={warm:'W',drop:'D',fail:'F'},SET_NAME={warm:'Warm-up',work:'Working set',drop:'Drop set',fail:'To failure'};
function fieldsFor(m){return({weight:['w','r'],assist:['w','r'],bw:['r','w'],time:['sec'],dist:['dist','min']})[m]||['w','r']}
function fLabel(f,m){if(f==='w')return m==='assist'?'−'+unit():m==='bw'?'+'+unit():unit();if(f==='r')return'reps';if(f==='sec')return'sec';if(f==='min')return'min';return dunit()}
function fGet(s,f,u=unit()){if(!s)return'';if(f==='w')return s.w==null?'':toDisp(s.w,u);if(f==='r')return s.r==null?'':String(s.r);if(f==='sec')return s.sec==null?'':String(s.sec);if(f==='min')return s.sec==null?'':String(Math.round(s.sec/6)/10);if(f==='dist'){if(s.dist==null)return'';return String(Math.round((dunit()==='mi'?s.dist*KM_MI:s.dist)*100)/100)}return''}
function fPut(s,f,v,u=unit()){
  v=String(v==null?'':v).trim();
  if (f==='w') {
    if (v==='') { s.w = null; return true; }
    const kg = fromDisp(v,u);
    if (kg == null || kg > 1000) return false;
    s.w = kg;
    return true;
  }
  const lim={r:500,sec:36000,min:600,dist:1000}[f];if(v!==''&&lim){const n=parseFloat(v.replace(',','.'));if(isFinite(n)){if(n<0)v='0';else if(n>lim){v=String(lim);toast('That looks too high. Capped at '+lim+'.')}}}if(f==='r'){const n=int(v);s.r=n==null||n<0?null:n}else if(f==='sec'){const n=int(v);s.sec=n==null||n<0?null:n}else if(f==='min'){const n=num(v);s.sec=n==null||n<0?null:Math.round(n*60)}else if(f==='dist'){const n=num(v);s.dist=n==null||n<0?null:Math.round((dunit()==='mi'?n/KM_MI:n)*1000)/1000}}
function fTarget(s,f){if(f==='r')return s.tr||'';if(f==='sec')return s.tsec?String(s.tsec):'';if(f==='min')return s.tsec?String(Math.round(s.tsec/6)/10):'';if(f==='dist')return s.tdist?String(dunit()==='mi'?Math.round(s.tdist*KM_MI*100)/100:s.tdist):'';return''}
function setTxt(s,m){if(!s)return'—';if(m==='time')return s.sec!=null?fmtSec(s.sec):'—';if(m==='dist')return distStr(s.dist)+(s.sec?' · '+fmtSec(s.sec):'');if(m==='bw')return(s.r!=null?s.r:'—')+' reps'+(s.w?' +'+toDisp(s.w):'');if(m==='assist')return(s.r!=null?s.r:'—')+' · −'+(s.w!=null?toDisp(s.w):'—');return(s.w!=null?toDisp(s.w):'—')+' × '+(s.r!=null?s.r:'—')}
function historySet(s,m) {
  return fieldsFor(m).includes('w') ? weightSet(s,m,unit()) : setTxt(s,m);
}
function legacyTxt(e,u=unit()){const L=e.legacy;return[(L.w?fmtW(L.w,u):''),(L.r?L.r+' reps':'')].filter(Boolean).join(' × ')||'checked off'}
function setRows(r,k,si,ei) {
  const e = r.sections[si].exs[ei], m = e.mode || 'weight', F = fieldsFor(m);
  const weighted = F.includes('w'), u = weighted ? logUnit(e,r) : unit();
  const pv = prevSets(e.n,k), cl = F.length === 1 ? 'sx-row one' : 'sx-row';
  let h = '';
  if (e.legacy) h += `<div class="small" style="margin-top:8px">${ic('info',13)} Logged before set tracking: <b data-w-legacy style="color:var(--text)">${H(legacyTxt(e,u))}</b>${e.legacy.done?'':' (not marked done)'}</div>`;
  if (!e.sets.length) return h + `<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="addSet('${k}',${si},${ei})">${ic('plus',15)}Add a set</button>`;
  h += `<div class="sx${weighted?' wu-table '+m:''}"><div class="${cl} sx-hd">
    <span>Set</span><span>Previous</span>${F.map(f => `<span ${f==='w'?'data-w-label':''} style="text-align:center">${fLabel(f,m,u)}</span>`).join('')}<span></span></div>`;
  let wn = 0;
  e.sets.forEach((s,ti) => {
    const lab = s.t==='work' ? String(++wn) : SET_LBL[s.t], p = pv?.sets[ti];
    const ex = [s.rpe!=null?'RPE '+s.rpe:'',s.rir!=null?'RIR '+s.rir:'',s.note].filter(Boolean).join(' · ');
    const just = s.done && JUST && JUST.k===k && JUST.si===si && JUST.ei===ei && JUST.ti===ti && Date.now()-JUST.t<700;
    const args = `'${k}',${si},${ei},${ti}`;
    const previous = weighted ? prevShort(p,m,u) : setTxt(p,m);
    const prevAria = weighted ? prevLabel(p,e,u) : p ? 'Copy previous set, '+previous : 'No previous set';
    h += `<div data-set="${k}-${si}-${ei}-${ti}" class="${cl} ${s.done?'done':''} ${just?'just':''}">
      <button class="sx-l ${s.t}" onclick="setMenu(${args})" aria-label="${SET_NAME[s.t]} ${ti+1}: options">${lab}</button>
      <button class="sx-p" ${weighted?`data-w-prev="${ti}"`:''} ${p?`onclick="usePrev(${args})" title="Tap to copy"`:'disabled'} aria-label="${H(prevAria)}">${H(previous)}</button>
      ${F.map(f => {
        if (f==='w') return weightInput(e,s,p,u,k,si,ei,ti,false);
        const hint = fGet(p,f) || (f==='r'?'reps':f==='sec'?'sec':f==='dist'?dunit():'');
        return `<input class="sx-i" inputmode="${f==='r'||f==='sec'?'numeric':'decimal'}" value="${H(fGet(s,f))}" placeholder="${H(hint)}" aria-label="${fLabel(f,m)}, set ${ti+1}" oninput="setField(${args},'${f}',this.value)">`;
      }).join('')}
      <button class="sx-c" onclick="toggleSet(${args})" aria-label="${s.done?'Undo':'Complete'} set ${ti+1}" aria-pressed="${s.done}">${ic('check',18)}</button></div>`;
    if (weighted && s.tw != null)
      h += `<div class="wu-goal">Target <b data-w-target="${ti}">${loadText(s.tw,m,u)}</b>${s.tr?' × '+H(s.tr):''}</div>`;
    if (ex) h += `<div class="sx-x">${H(ex)}</div>`;
  });
  return h + `<button class="btn btn-s btn-sm" style="margin-top:8px" onclick="addSet('${k}',${si},${ei})">${ic('plus',15)}Add set</button></div>`;
}
function logPanel(r,k,si,ei,detail=false) {
  const e = r.sections[si].exs[ei];
  const info = detail ? '' : `<button class="xc-info" onclick="openEx(${J(e.n)},'${k}',${si},${ei})">${ic('info',14)}How to do it</button><span class="xc-tgt">Target ${H(e.s)}</span>`;
  if (isCardio(e) && !detail) return info + cardioBody(r,k,si,ei);
  const rows = setRows(r,k,si,ei);
  if (!fieldsFor(e.mode).includes('w')) return info + rows;
  return `<div class="wu-log" ${weightAddress(k,si,ei,e)}>
    <div class="wu-bar"><div class="wu-meta">${detail?'<b>Weight unit</b>':info}</div>${weightControl(e,logUnit(e,r))}</div>
    ${rows}</div>`;
}
const gx=(k,si,ei)=>ST.workoutLog[k].sections[si].exs[ei];
function setField(k,si,ei,ti,f,v,input) {
  const r = ST.workoutLog[k], e = r?.sections[si]?.exs[ei], s = e?.sets[ti];
  if (!s) return;
  const u = f === 'w' ? logUnit(e,r) : unit();
  if (input && (input.dataset.inputUnit !== u || input.closest('[data-wu]')?.dataset.wuId !== String(e.id ?? ''))) return;
  const ok = fPut(s,f,v,u);
  if (input) {
    if (ok === false) {
      input.setAttribute('aria-invalid','true');
      input.setCustomValidity('Enter a weight from 0 to '+fmtW(1000,u)+'.');
      const message = input.closest('[data-wu]').querySelector('[data-w-announce]');
      if (message) message.textContent = input.validationMessage;
      return;
    }
    input.removeAttribute('aria-invalid');
    input.setCustomValidity('');
  }
  if (ok === false) return;
  save();
  liveStats();
}
function usePrev(k,si,ei,ti) {
  const e = gx(k,si,ei), p = prevSets(e.n,k)?.sets[ti], s = e.sets[ti];
  if (!p || !s) return;
  for (const f of fieldsFor(e.mode)) {
    if (f==='w') s.w = p.w ?? null;
    else fPut(s,f,fGet(p,f));
  }
  save();
  upd();
}
function isLastOpen(r){return!r.sections.some(s=>s.exs.some(e=>(e.sets||[]).some(z=>!z.done)))}
function toggleSet(k,si,ei,ti){const r=ST.workoutLog[k],e=gx(k,si,ei),s=e.sets[ti];if(!s.done){const pv=prevSets(e.n,k),p=pv&&pv.sets[ti];const above=e.sets.slice(0,ti).reverse().find(z=>z.t===s.t&&z.done)||e.sets.slice(0,ti).reverse().find(z=>z.done);fieldsFor(e.mode).forEach(f=>{
  if(f==='w'){
    // Never round-trip a weight through a displayed number.
    if(s.w==null)s.w=above?.w ?? p?.w ?? s.tw ?? null;
    return;
  }
  if(fGet(s,f)!==''){return}if(above&&fGet(above,f)!=='')fPut(s,f,fGet(above,f));else if(p&&fGet(p,f)!=='')fPut(s,f,fGet(p,f));else{const tg=String(fTarget(s,f)||'').match(/\d+(?:\.\d+)?/);if(tg)fPut(s,f,tg[0])}});if((e.mode||'weight')==='weight'&&s.w==null){toast('Enter the weight for this set');const inp=document.querySelector(`[data-set="${k}-${si}-${ei}-${ti}"] input`);if(inp){inp.focus();inp.classList.add('need');setTimeout(()=>inp.classList.remove('need'),1600)}return}const m=e.mode||'weight';if((m==='weight'||m==='bw'||m==='assist')&&s.r==null){toast('Enter your reps first');return}if(m==='time'&&s.sec==null){toast('Enter the duration first');return}if(m==='dist'&&s.dist==null&&s.sec==null){toast('Enter distance or time first');return}
  s.done=true;s.at=Date.now();UNDO={k,si,ei,ti,n:e.n};JUST={k,si,ei,ti,t:Date.now()};if(!r.started)r.started=true;if(!r.startedAt&&k===todayS()){r.startedAt=new Date().toISOString();if(!r.timeIn)r.timeIn=nowHM()}if(ST.settings.autoRest!==false&&SESS===k&&!isLastOpen(r)&&!(e.group&&nextInGroup(r,si,ei)))restStart(exRestFor(e))}else{s.done=false;s.at=null}save();upd();if(s.done)undoToast(ti)}
function nextInGroup(r,si,ei){const a=r.sections[si].exs,e=a[ei];const nx=a[ei+1];return!!(nx&&nx.group&&nx.group===e.group&&(nx.sets||[]).some(z=>!z.done))}
function addSet(k,si,ei){const e=gx(k,si,ei);const last=e.sets[e.sets.length-1];const s=blankSet(e,last?last.t:'work');if(last){s.w=last.w;s.r=last.r;s.sec=last.sec;s.dist=last.dist;s.tr=last.tr;s.tsec=last.tsec;s.tdist=last.tdist}e.sets.push(s);save();upd()}
function setMenu(k,si,ei,ti){const e=gx(k,si,ei),s=e.sets[ti];const ch=(arr,cur,fn)=>`<div class="chipset">${arr.map(([v,l])=>`<button class="chip ${String(cur)===String(v)?'on':''}" onclick="${fn}(${JSON.stringify(v)===undefined?'null':H(JSON.stringify(v))})">${l}</button>`).join('')}</div>`;SM={k,si,ei,ti};
  openSheet(`<div class="sh-t">${H(e.n)} · set ${ti+1}</div><label class="lbl">Set type</label>${ch([['warm','Warm-up'],['work','Working'],['drop','Drop set'],['fail','To failure']],s.t,'smType')}<label class="lbl">RPE (effort, optional)</label>${ch([[null,'—'],[6,'6'],[7,'7'],[8,'8'],[9,'9'],[10,'10']],s.rpe,'smRpe')}<label class="lbl">Reps in reserve (optional)</label>${ch([[null,'—'],[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4+']],s.rir,'smRir')}<label class="lbl">Note</label><input class="inp" value="${H(s.note)}" placeholder="e.g. paused reps" onchange="SMset().note=this.value;save()"><div class="row" style="margin-top:16px"><button class="btn btn-s btn-sm" onclick="smMove(-1)">${ic('up',16)}Up</button><button class="btn btn-s btn-sm" onclick="smMove(1)">${ic('down',16)}Down</button><button class="btn btn-s btn-sm" onclick="smDup()">${ic('copy',16)}Duplicate</button></div><button class="btn btn-d btn-w" style="margin-top:10px" onclick="smDel()">${ic('trash',17)}Delete set</button><button class="btn btn-p btn-w" style="margin-top:10px" onclick="closeSheet();upd()">Done</button>`)}
let SM=null;const SMset=()=>gx(SM.k,SM.si,SM.ei).sets[SM.ti];
function smType(v){SMset().t=v;save();setMenu(SM.k,SM.si,SM.ei,SM.ti);upd()}
function smRpe(v){SMset().rpe=v;save();setMenu(SM.k,SM.si,SM.ei,SM.ti)}
function smRir(v){SMset().rir=v;save();setMenu(SM.k,SM.si,SM.ei,SM.ti)}
function smMove(d){const a=gx(SM.k,SM.si,SM.ei).sets,j=SM.ti+d;if(j<0||j>=a.length)return;const t=a[SM.ti];a[SM.ti]=a[j];a[j]=t;SM.ti=j;save();upd();setMenu(SM.k,SM.si,SM.ei,SM.ti)}
function smDup(){const a=gx(SM.k,SM.si,SM.ei).sets;const c=Object.assign({},a[SM.ti],{id:uid('t'),done:false,at:null});a.splice(SM.ti+1,0,c);save();closeSheet();upd();toast('Set duplicated')}
function smDel(){const a=gx(SM.k,SM.si,SM.ei).sets;if(a[SM.ti].done&&!askSync(smDel,arguments,'Delete this completed set? It will be removed from your history.'))return;a.splice(SM.ti,1);save();closeSheet();upd()}
/* exercise menu inside a workout */
let XM=null;
function exMenu(k,si,ei){XM={k,si,ei};const e=gx(k,si,ei),a=ST.workoutLog[k].sections[si].exs;openSheet(`<div class="sh-t">${H(e.n)}</div><div class="row" style="margin-top:14px"><button class="btn btn-s btn-sm" onclick="xmMove(-1)" ${ei===0?'disabled style="opacity:.4"':''}>${ic('up',16)}Move up</button><button class="btn btn-s btn-sm" onclick="xmMove(1)" ${ei===a.length-1?'disabled style="opacity:.4"':''}>${ic('down',16)}Move down</button></div><button class="btn btn-s btn-w" style="margin-top:10px" onclick="EXP.target={k:'${k}',si:${si},ei:${ei},sub:true};openPicker(EXP.target);EXP.target.sub=true;EXP.target.k='${k}';EXP.target.si=${si};EXP.target.ei=${ei}">${ic('swap',17)}Substitute exercise</button><div class="tgrow" style="margin-top:14px"><span><b>Log each side separately</b><span class="small" style="display:block">For one-arm or one-leg work. Weight is per side; volume counts both sides.</span></span>${tg(!!e.uni,"xmUni(v)",'Log each side separately')}</div>
<label class="lbl">Tracking</label><div class="chipset">${Object.keys(MODES).map(m=>`<button class="chip ${e.mode===m?'on':''}" onclick="xmMode('${m}')">${MODES[m]}</button>`).join('')}</div>
<label class="lbl">Rest after each set</label><div class="chipset">${[[0,'Default ('+fmtSec(ST.settings.rest||90)+')'],[30,'0:30'],[60,'1:00'],[90,'1:30'],[120,'2:00'],[180,'3:00'],[240,'4:00']].map(([v,l])=>`<button class="chip ${(e.rest||0)===v?'on':''}" onclick="xmRest(${v})">${l}</button>`).join('')}<button class="chip ${e.rest&&[30,60,90,120,180,240].indexOf(e.rest)<0?'on':''}" onclick="xmRestCustom()">${e.rest&&[30,60,90,120,180,240].indexOf(e.rest)<0?fmtSec(e.rest):'Custom…'}</button></div>
<label class="lbl">Superset group</label><div class="chipset">${['','A','B','C','D'].map(g=>`<button class="chip ${(e.group||'')===g?'on':''}" onclick="xmGroup('${g}')">${g||'None'}</button>`).join('')}</div><div class="small" style="margin-top:6px">Give back-to-back exercises the same letter. Two make a superset, three or more a giant set. Rest starts after the last one in the group.</div>
<button class="btn btn-d btn-w" style="margin-top:16px" onclick="xmRemove()">${ic('trash',17)}Remove from this workout</button>`)}
function xmMove(d){const a=ST.workoutLog[XM.k].sections[XM.si].exs,j=XM.ei+d;if(j<0||j>=a.length)return;const t=a[XM.ei];a[XM.ei]=a[j];a[j]=t;XM.ei=j;save();upd();exMenu(XM.k,XM.si,XM.ei)}
function xmMode(m){const e=gx(XM.k,XM.si,XM.ei);if(e.mode===m)return;if(e.sets.some(s=>s.done)&&!askSync(xmMode,arguments,'Change tracking type? Completed sets keep their numbers, but fields that don’t apply will be hidden.'))return;e.mode=m;save();upd();exMenu(XM.k,XM.si,XM.ei)}
function xmRest(v){const e=gx(XM.k,XM.si,XM.ei);e.rest=v||null;save();exMenu(XM.k,XM.si,XM.ei)}
function xmGroup(g){gx(XM.k,XM.si,XM.ei).group=g||null;save();upd();exMenu(XM.k,XM.si,XM.ei)}
function xmRemove(){const a=ST.workoutLog[XM.k].sections[XM.si].exs,e=a[XM.ei];if(anyLogged(e)&&!askSync(xmRemove,arguments,'Remove '+e.n+'? Its logged sets will be deleted.'))return;a.splice(XM.ei,1);save();closeSheet();upd()}

/* ---------- rest timer (survives closing the app) ---------- */
function restStart(sec){ST.timer={end:Date.now()+sec*1000,dur:sec,paused:false,left:sec,fired:false};save();renderTimer()}
function restLeft(){const T=ST.timer;if(!T)return 0;return T.paused?T.left:Math.max(0,Math.ceil((T.end-Date.now())/1000))}
function restAdj(d){const T=ST.timer;if(!T)return;if(T.paused)T.left=Math.max(0,T.left+d);else T.end=Math.max(Date.now(),T.end+d*1000);T.dur=Math.max(1,T.dur+d);T.fired=false;save();renderTimer()}
function restToggle(){const T=ST.timer;if(!T)return;if(T.paused){T.end=Date.now()+T.left*1000;T.paused=false}else{T.left=restLeft();T.paused=true}save();renderTimer()}
function restSkip(){ST.timer=null;save();renderTimer()}
function renderTimer(){const el=$('rt');if(el)el.innerHTML=timerHTML()}
setInterval(()=>{if(SESS&&ST.workoutLog[SESS]){const e=$('sess-el-t');if(e)e.textContent=fmtClock(elapsedSec(ST.workoutLog[SESS],SESS))}},500);

/* ---------- active workout screen ---------- */
function startSession(k){if(k>todayS()&&!(ST.workoutLog[k]&&ST.workoutLog[k].completed)){futureStart(k);return}const r=ensureRec(k);if(r.type==='rest'&&!totalEx(r)){toast('Rest day. Nothing to log.');return}r.sections.forEach(s=>s.exs.forEach(e=>{if(!e.id)e.id=uid('e');if(!e.mode)e.mode=defMode(e.n,e.s);if(!Array.isArray(e.sets))e.sets=[];if(!e.sets.length&&!e.legacy)e.sets=planSets(e)}));if(!r.started&&!r.completed){r.started=true;if(k===todayS()&&!r.startedAt){r.startedAt=new Date().toISOString();if(!r.timeIn)r.timeIn=nowHM()}}if(!r.completed)ST.openSess=k;save();SESS=k;closeSheet();ovShow('o-session',oSession)}
function closeSession(){if(ST.openSess===SESS)ST.openSess=null;save();ovClose('o-session')}
function liveStats(){const r=SESS&&ST.workoutLog[SESS];const e=$('sess-stat');if(r&&e){const st=sessStats(r);e.textContent=`${st.done} of ${st.sets} sets · ${fmtMass(st.vol)} volume`;const hs=$('sess-hstat');if(hs)hs.textContent=`${st.done}/${st.sets} sets · ${fmtMass(st.vol)}`}}
function durTxt(r){const m=durMins(r.timeIn,r.timeOut);return m?fmtHM(m)+' in the gym':r.timeIn?'Leave time fills in when you finish.':'Add your arrival time to track training time.'}
function oSession(){const k=SESS,r=ST.workoutLog[k];if(!r)return otop('closeSession()','Workout removed');const st=sessStats(r);
  let h=`<div class="otop"><button class="ob" onclick="closeSession()" aria-label="Minimize. Your workout is saved">${ic('down',24)}</button><div style="flex:1;min-width:0"><div class="otop-t">${H(r.name)}</div><div class="otop-s">${relDay(k)}${r.completed?' · Completed':` · <span id="sess-hstat">${st.done}/${st.sets} sets · ${fmtMass(st.vol)}</span>`}</div></div><span class="tag" style="font-size:13px;font-variant-numeric:tabular-nums">${ic('clock',14)}<span id="sess-el-t">${fmtClock(elapsedSec(r,k))}</span></span></div><div class="obody" style="padding-bottom:40px">`;
  h+=`<div style="display:flex;justify-content:space-between;font-size:13px;font-weight:650;margin-bottom:8px"><span id="sess-stat">${st.done} of ${st.sets} sets · ${fmtMass(st.vol)} volume</span><span class="muted">${st.sets?Math.round(st.done/st.sets*100):0}%</span></div><div class="bar"><i style="width:${st.sets?st.done/st.sets*100:0}%"></i></div>`;
  let n=0;r.sections.forEach((s,si)=>{if(!s.exs.length)return;h+=`<div class="cap" style="margin:20px 0 10px">${H(s.label)}</div>`;s.exs.forEach((e,ei)=>{n++;const info=exInfo(e.n),xs=exStatus(r,si,ei);h+=`<div class="lx ${exDone(e)?'done':''}"><div class="lx-h"><div class="xthumb">${art(exKind(info.muscle),'ex:'+e.n.toLowerCase(),'')}<span class="xnum">${n}</span></div><button class="xb" onclick="openEx(${J(e.n)},'${k}',${si},${ei})"><div class="xn">${H(e.n)}${e.group?`<span class="lx-g">${H(e.group)}</span>`:''}${e.uni?'<span class="lx-g lx-side">Per side</span>':''}</div><div class="xm">${H(e.s)} · ${H(info.muscle)}${e.rest?' · rest '+fmtSec(e.rest):''}</div><span class="spill ${XSC[xs]}" style="margin-top:5px">${XSL[xs]}</span></button><button class="ob" onclick="exMenu('${k}',${si},${ei})" aria-label="Options for ${H(e.n)}" style="background:var(--soft)">${ic('edit',18)}</button></div>${setRows(r,k,si,ei)}</div>`})});
  if(!totalEx(r))h+='<div class="empty" style="margin-top:16px">No exercises yet.</div>';
  h+=`<button class="btn btn-s btn-sm btn-w" style="margin-top:14px" onclick="openPicker({k:'${k}'})">${ic('plus',16)}Add exercise</button>`;
  h+=`<label class="lbl" style="margin-top:20px">Session notes</label><textarea class="inp" placeholder="How did it feel? Anything to remember next time?" oninput="ST.workoutLog['${k}'].note=this.value;save()">${H(r.note)}</textarea>`;
  h+=`<div class="card" style="margin-top:14px"><div style="display:flex;align-items:center;gap:7px;font-weight:700">${ic('clock',17)}Gym time</div><div class="row" style="margin-top:6px"><div><label class="lbl" style="margin-top:6px">Arrived</label><input type="time" class="inp" value="${H(r.timeIn)}" onchange="setTime('timeIn',this.value)"></div><div><label class="lbl" style="margin-top:6px">Left</label><input type="time" class="inp" value="${H(r.timeOut)}" onchange="setTime('timeOut',this.value)"></div></div><div class="small" id="sess-dur" style="margin-top:8px">${durTxt(r)}</div></div>${r.completed?'':`<button class="btn btn-d btn-sm btn-w" style="margin-top:18px" onclick="discardSheet()">${ic('trash',16)}Discard workout</button>`}</div>`;
  h+=`<div class="ofoot"><div id="rt">${timerHTML()}</div>${!r.completed&&totalEx(r)?`<button class="btn btn-s btn-w" style="margin-bottom:8px" onclick="openGuided()">${ic('play',16,'fill')}Guided mode</button>`:''}${r.completed?`<button class="btn btn-s btn-w" onclick="reopen('${k}')">Mark as not completed</button>`:`<button class="btn btn-p btn-w" onclick="finishSession()">${ic('check',18)}Finish workout</button>`}</div>`;
  return h}
function reopen(k){const r=ST.workoutLog[k];r.completed=false;r.endedAt=null;save();upd()}
function finishNow(){const k=SESS,r=ST.workoutLog[k];if(!r||r.completed)return;const st=sessStats(r);
  const lifeBefore=volBetween('0000','9999')-st.vol;const prs=sessionPRs(r,k);
  r.completed=true;r.started=true;if(k===todayS()&&!r.endedAt){r.endedAt=new Date().toISOString();if(r.timeIn&&!r.timeOut)r.timeOut=nowHM()}ST.openSess=null;ST.timer=null;save();
  const m=durMins(r.timeIn,r.timeOut)||(r.startedAt&&r.endedAt?Math.round(elapsedSec(r,k)/60):0);const life=lifeBefore+st.vol;const P=powerOf(st.vol),newly=POWER.filter(p=>p.kg>lifeBefore&&p.kg<=life);const s=streaks();
  $('finish').innerHTML=`<div style="width:100%;max-width:380px;max-height:100%;overflow-y:auto;padding:8px 0"><div class="fbadge" style="margin:0 auto 10px">${ic('check',46)}</div><div class="h1">Workout complete</div><div class="muted" style="margin-top:4px">${H(r.name)} · ${relDay(k)}</div><div class="fin-line">${finishLine(k)}</div>
  <div class="fstats" style="grid-template-columns:1fr 1fr;margin:16px 0 10px"><div class="m3"><div class="m3-l">Duration</div><div class="m3-v">${m?fmtHM(m):'—'}</div></div><div class="m3"><div class="m3-l">Sets</div><div class="m3-v">${st.done}</div></div><div class="m3"><div class="m3-l">Reps</div><div class="m3-v">${st.reps}</div></div><div class="m3"><div class="m3-l">Volume</div><div class="m3-v">${fmtMass(st.vol)}</div></div></div>
  ${prs.length?`<div class="tip" style="text-align:left;margin-bottom:10px"><b>New personal record${prs.length>1?'s':''}:</b> ${prs.map(p=>H(p.n)+' '+H(p.txt)).join(', ')}</div>`:''}
  ${st.vol>0&&ST.settings.showPower!==false?`<div class="pw-mini">${pwBadge(P.ref||POWER[0],44,!P.ref)}<div style="flex:1;text-align:left"><div class="cap">Ginou Power · this workout</div><div style="font-weight:800;font-size:17px;margin-top:2px">${P.ref?'≈ '+fmtCount(P.count)+' × '+H(P.ref.n):'On the way to '+H(POWER[0].n)}</div><div class="small">${fmtMass(st.vol)} total volume, added up across your sets. Not a single lift.</div></div></div>`:''}
  ${newly.length?`<div class="pw-mini" style="border-color:var(--coral)">${pwBadge(newly[newly.length-1],44)}<div style="flex:1;text-align:left"><div class="cap" style="color:var(--coral-text)">Lifetime milestone unlocked</div><div style="font-weight:800;font-size:17px;margin-top:2px">${H(newly[newly.length-1].n)}</div><div class="small">${fmtMass(life)} lifted in total since you started.</div></div></div><button class="btn btn-s btn-w" style="margin-top:10px" onclick="shareCard('milestone',${J(newly[newly.length-1].n)})">${ic('upload',17)}Share milestone</button>`:st.vol>0?`<button class="btn btn-s btn-w" style="margin-top:10px" onclick="shareCard('session','${k}')">${ic('upload',17)}Share this workout</button>`:''}
  <div class="small" style="margin-top:12px">${s.cur>1?s.cur+'-day streak. ':''}Rest and recovery are part of the plan too.</div>
  ${feelHTML(k)}${newMilestonesHTML(k)}<div class="fin-done"><button class="btn btn-p btn-w" onclick="$('finish').classList.remove('show');closeSession()">Done</button></div></div>`;
  $('finish').classList.add('show');celebrate()}

/* ---------- schedule exercise card ---------- */
function xcard(r,k,si,ei,n){const e=r.sections[si].exs[ei];const info=exInfo(e.n);const st=exStatus(r,si,ei);const b=exBest(e);const ns=(e.sets||[]).length;const lg=b.sets?(b.w?'Best '+fmtW(b.w)+(b.r?' × '+b.r:''):b.sec?'Best '+fmtSec(b.sec):b.r?'Best '+b.r+' reps':'')+' · '+b.sets+'/'+ns+' sets':e.legacy?'Logged: '+legacyTxt(e):'';return `<button class="xcard" onclick="openEx(${J(e.n)},'${k}',${si},${ei})"><div class="xthumb">${art(exKind(info.muscle),'ex:'+e.n.toLowerCase(),'')}<span class="xnum">${n}</span></div><div class="xb"><div class="xn">${H(e.n)}${e.group?`<span class="lx-g">${H(e.group)}</span>`:''}${e.uni?'<span class="lx-g lx-side">Per side</span>':''}</div><div class="xm">${ns?ns+' sets':''}${ns?' · ':''}${H(e.s)} · ${H(info.muscle)}</div>${lg?`<div class="xl">${H(lg)}</div>`:''}</div><span class="spill ${XSC[st]}">${XSL[st]}</span></button>`}

/* ---------- exercise detail with logging, history, records ---------- */
let EXH=12;

/* ---------- notifications (derived, so edits and deletions update them) ---------- */
function notifs(){const t=todayS(),out=[],L=ST.workoutLog;const r=L[t];
  if(r&&r.type!=='rest'&&!r.completed)out.push({id:'today-'+t,d:t,icon:'cal',title:`${r.name} is scheduled today`,body:`${est(r)} · ${exCount(totalEx(r))}`,go:t});
  const tm=addD(t,1),rt=L[tm];if(rt&&rt.type!=='rest')out.push({id:'tom-'+tm,d:t,icon:'cal',title:`Tomorrow: ${rt.name}`,body:`${est(rt)} · ${musclesOf(rt).slice(0,3).join(', ')}`,go:tm});
  activeWorkouts().filter(k=>k<t).forEach(k=>out.push({id:'open-'+k,d:k,icon:'play',title:`${L[k].name} from ${relDay(k)} isn’t finished`,body:'Resume it, or finish it with the sets you logged.',go:k}));
  for(let i=1;i<=6;i++){const k=addD(t,-i);if(k<weekStart(t))break;const x=L[k];if(x&&x.type!=='rest'&&!x.completed&&!x.started)out.push({id:'miss-'+k,d:k,icon:'info',title:`${x.name} on ${D3[pd(k).getDay()]} wasn't logged`,body:'Move it to another day, or log it if you trained.',go:k})}
  prAll().events.filter(e=>e.d>=addD(t,-14)).forEach(e=>out.push({id:'pr-'+e.d+'-'+e.n+'-'+e.kind,d:e.d,icon:'trophy',title:`New personal record: ${e.n}`,body:e.kind==='w'?`${fmtW(e.v)} (previous best ${fmtW(e.prev)})`:e.kind==='r'?`${e.v} reps (previous best ${e.prev})`:e.kind==='sec'?`${fmtSec(e.v)} (previous best ${fmtSec(e.prev)})`:`${distStr(e.v)} (previous best ${distStr(e.prev)})`,ex:e.n}));
  const ms=milestones(),pwd={};Object.keys(ms.got).forEach(n=>{const d=ms.got[n];if(d>=addD(t,-14))(pwd[d]=pwd[d]||[]).push(n)});Object.keys(pwd).forEach(d=>{const ns=pwd[d].sort((x,y)=>(POWER.find(p=>p.n===x)||{kg:0}).kg-(POWER.find(p=>p.n===y)||{kg:0}).kg),top=ns[ns.length-1];out.push({id:'pw-'+d+'-'+ns.length,d,icon:'trophy',title:ns.length>1?`${ns.length} Ginou Power milestones passed`:`Ginou Power milestone: ${top}`,body:ns.length>1?`Your biggest: ${top}. Lifetime volume ${fmtMass(volBetween('0000-00-00',d))}.`:`Lifetime volume ${fmtMass(volBetween('0000-00-00',d))}.`,power:1})});
  const s=streaks().cur;if([3,5,7,10,14,21,30,50,100].indexOf(s)>=0)out.push({id:'streak-'+s+'-'+t,d:t,icon:'flame',title:`${s}-day streak`,body:'Scheduled rest days never break it.'});
  return out.sort((a,b)=>a.d<b.d?1:-1)}
function tapNotif(i){const n=NL[i];if(!n)return;ST.notifRead[n.id]=1;save();if(n.go){if(n.id.indexOf('open-')===0){closeAllOv();startSession(n.go)}else selDayGo(n.go)}else if(n.ex){ovClose('o-notif');openEx(n.ex)}else if(n.power){closeAllOv();goPower()}else upd()}

/* =====================================================================
   GINOU POWER EQUIVALENTS
   Volume = sum of (weight × reps) for completed sets. Not a single lift.
   Reference weights are documented approximations (see POWER .src).
   ===================================================================== */
const CIRC=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const PIC={
paw:CIRC(7,9.5,1.7)+CIRC(10.5,6,1.7)+CIRC(14.5,6,1.7)+CIRC(18,9.5,1.7)+'M12 11.5c-3 0-5.5 3-5.5 5.5 0 1.6 1.3 2.4 2.8 2.4 1.1 0 1.8-.6 2.7-.6s1.6.6 2.7.6c1.5 0 2.8-.8 2.8-2.4 0-2.5-2.5-5.5-5.5-5.5z',
ball:CIRC(12,12,8.5)+CIRC(10,8.8,.9)+CIRC(13.6,8.6,.9)+CIRC(12,11.6,.9),
piano:'M3 6.5h18v11H3zM3 12.5h18M7.5 6.5v6M12 6.5v6M16.5 6.5v6',
car:'M3.5 15.5v-3l2-4.2A2 2 0 0 1 7.3 7h9.4a2 2 0 0 1 1.8 1.3l2 4.2v3zM3.5 12.5h17'+CIRC(7.5,17,1.6)+CIRC(16.5,17,1.6),
truck:'M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3.2v2.8h-7'+CIRC(6.5,17.2,1.7)+CIRC(17,17.2,1.7),
bus:'M5 3.5h14A1.5 1.5 0 0 1 20.5 5v11.5h-17V5A1.5 1.5 0 0 1 5 3.5zM3.5 11h17M7.5 16.5v3M16.5 16.5v3',
plane:'M12 2.5c.8 0 1.3.8 1.3 2v5.2l7.2 4.3v1.8l-7.2-2.2v4.6l2 1.5v1.5l-3.3-.9-3.3.9v-1.5l2-1.5v-4.6l-7.2 2.2V14l7.2-4.3V4.5c0-1.2.5-2 1.3-2z',
rocket:'M12 2.5c3 2.2 4.5 5.5 4.5 9.5v4h-9v-4c0-4 1.5-7.3 4.5-9.5zM7.5 13l-3 3v3l3-1.5M16.5 13l3 3v3l-3-1.5M10 19.5l2 2 2-2'+CIRC(12,9.5,1.6),
ship:'M3 15.5l2 4h14l2-4zM6 15.5v-5h12v5M9 10.5v-4h6v4M12 6.5v-3',
whale:'M3 13c0 3.5 3.5 6 8.5 6 4.6 0 7.5-2.4 8.4-6.2.3-1.2 1.6-2.3 2.6-3.3-1.4-.2-2.7.2-3.5 1.1C18 8.3 15.4 7 12 7 6.5 7 3 9.6 3 13z'+CIRC(8,12,.8),
tree:'M12 21v-4.5M12 3 6.5 11h3L6 16.5h12L14.5 11h3z',
cloud:'M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.4 4.5 4.5 0 0 0 7 18.5z',
tower:'M12 2.5v3M9.8 5.5h4.4L17.5 21h-11zM8.3 13h7.4M9.6 9h4.8',
monument:'M3.5 21h17M5.5 21V10M18.5 21V10M10 21V10M14 21V10M3 10l9-6.5 9 6.5z'
};
const POWER=[
{n:'House cat',kg:4.5,ic:'paw',c:'Animal',src:'Typical adult domestic cat, about 4–5 kg'},
{n:'Bowling ball',kg:7.3,ic:'ball',c:'Object',src:'Heaviest regulation ball: 16 lb (7.3 kg)'},
{n:'Golden retriever',kg:30,ic:'paw',c:'Animal',src:'Typical adult, about 25–34 kg'},
{n:'Giant panda',kg:100,ic:'paw',c:'Animal',src:'Adult, about 70–125 kg'},
{n:'Lion',kg:190,ic:'paw',c:'Animal',src:'Adult male, about 150–250 kg'},
{n:'Grizzly bear',kg:270,ic:'paw',c:'Animal',src:'Adult male, about 180–360 kg'},
{n:'Grand piano',kg:450,ic:'piano',c:'Object',src:'Concert grand, about 400–500 kg'},
{n:'Horse',kg:500,ic:'paw',c:'Animal',src:'Average adult riding horse, about 450–550 kg'},
{n:'Dairy cow',kg:680,ic:'paw',c:'Animal',src:'Adult Holstein, about 600–700 kg'},
{n:'Compact car',kg:1300,ic:'car',c:'Vehicle',src:'Typical curb weight, about 1,200–1,400 kg'},
{n:'Hippopotamus',kg:1500,ic:'paw',c:'Animal',src:'Adult, about 1,300–1,800 kg'},
{n:'Pickup truck',kg:2500,ic:'truck',c:'Vehicle',src:'Full-size, curb weight about 2,000–2,700 kg'},
{n:'African elephant',kg:6000,ic:'paw',c:'Animal',src:'Adult bull, about 4,500–6,500 kg'},
{n:'Tyrannosaurus rex',kg:8000,ic:'paw',c:'Animal',src:'Scientific estimates range from about 5,000 to 9,000 kg'},
{n:'School bus',kg:11000,ic:'bus',c:'Vehicle',src:'Full-size, empty, about 10,000–13,500 kg'},
{n:'Humpback whale',kg:30000,ic:'whale',c:'Animal',src:'Adult, about 25,000–40,000 kg'},
{n:'Loaded semi-truck',kg:36300,ic:'truck',c:'Vehicle',src:'US legal maximum gross weight, 80,000 lb (about 36,300 kg)'},
{n:'Passenger jet',kg:42000,ic:'plane',c:'Aircraft',src:'Empty weight of a Boeing 737-800 or Airbus A320, about 41,000–43,000 kg'},
{n:'Space Shuttle orbiter',kg:78000,ic:'rocket',c:'Aircraft',src:'Dry weight, about 78,000 kg'},
{n:'Blue whale',kg:150000,ic:'whale',c:'Animal',src:'Adult, about 100,000–190,000 kg'},
{n:'Jumbo jet',kg:180000,ic:'plane',c:'Aircraft',src:'Empty Boeing 747-400, about 180,000 kg'},
{n:'Statue of Liberty',kg:204000,ic:'monument',c:'Landmark',src:'About 225 US tons of copper and steel (about 204,000 kg)'},
{n:'Cumulus cloud',kg:500000,ic:'cloud',c:'Nature',src:'A commonly cited estimate for the water in an average fair-weather cumulus cloud'},
{n:'Giant sequoia',kg:1900000,ic:'tree',c:'Nature',src:'The General Sherman tree, estimated at about 1,900,000 kg'},
{n:'Eiffel Tower',kg:7300000,ic:'tower',c:'Landmark',src:'Iron structure, about 7,300,000 kg'},
{n:'RMS Titanic',kg:52310000,ic:'ship',c:'Ship',src:'Displacement, about 52,310,000 kg'},
{n:'Aircraft carrier',kg:100000000,ic:'ship',c:'Ship',src:'Nimitz-class at full load, about 100,000,000 kg'}
];
const fmtCount=c=>c>=10?Math.round(c).toLocaleString('en-US'):String(Math.round(c*10)/10);
const pwIcon=(ic_,sz)=>`<svg class="ico" width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true" style="stroke-width:1.6"><path d="${PIC[ic_]}"/></svg>`;
const pwBadge=(p,sz,locked)=>`<span class="pw-badge ${locked?'locked':''}" style="width:${sz}px;height:${sz}px;border-radius:${Math.round(sz*.32)}px">${pwIcon(p.ic,Math.round(sz*.56))}</span>`;
function volBetween(a,b){let v=0;Object.keys(ST.workoutLog).forEach(k=>{const r=ST.workoutLog[k];if(k>=a&&k<=b&&(r.completed||k===SESS))r.sections.forEach(s=>s.exs.forEach(e=>{v+=exBest(e).vol}))});return v}
function periodRange(p){const t=todayS();if(p==='day')return[t,t,'Today'];if(p==='week'){const s=weekStart(t);return[s,addD(s,6),'This week']}if(p==='month'){const d=pd(t);return[ds(new Date(d.getFullYear(),d.getMonth(),1)),ds(new Date(d.getFullYear(),d.getMonth()+1,0)),MONTHS[d.getMonth()]]}return['0000','9999','Lifetime']}
function powerOf(v){let ref=null,next=null;for(const p of POWER){if(p.kg<=v)ref=p;else{next=p;break}}return{v,ref,next,count:ref?v/ref.kg:0,pct:next?Math.min(100,v/next.kg*100):100}}
function milestones(){const keys=Object.keys(ST.workoutLog).sort();let cum=0,i=0;const got={};for(const k of keys){ST.workoutLog[k].sections.forEach(s=>s.exs.forEach(e=>{cum+=exBest(e).vol}));while(i<POWER.length&&cum>=POWER[i].kg){got[POWER[i].n]=k;i++}}return{cum,got}}
let PWP='week';
function powerHero(period,big){const [a,b,label]=periodRange(period);const v=volBetween(a,b);const P=powerOf(v);const life=period==='life'?P:powerOf(volBetween('0000','9999'));
  if(!v)return `<div class="pw-card"><div style="display:flex;gap:14px;align-items:center">${pwBadge(POWER[0],big?64:52,true)}<div style="flex:1"><div class="cap">${H(label)}</div><div class="pw-big">Nothing logged yet</div><div class="small" style="margin-top:3px">${period==='life'?'Complete sets with weight and reps to start building your Ginou Power.':'Your total for '+H(label.toLowerCase())+' appears once you complete weighted sets.'}</div></div></div>${life.v?nextLine(life):''}</div>`;
  const hd=P.ref?`≈ ${fmtCount(P.count)} × ${H(P.ref.n)}`:`${Math.round(P.pct)}% of a ${H(P.next.n)}`;
  return `<div class="pw-card"><div style="display:flex;gap:14px;align-items:center">${pwBadge(P.ref||P.next,big?64:52,!P.ref)}<div style="flex:1;min-width:0"><div class="cap">${H(label)} · total volume</div><div class="pw-big">${hd}</div><div class="small" style="margin-top:3px">${fmtMass(v)} moved across all your completed sets</div></div></div>${nextLine(period==='life'?P:life)}</div>`}
function nextLine(L){if(!L.next)return `<div class="small" style="margin-top:12px">You’ve passed every milestone. Remarkable consistency.</div>`;return `<div style="margin-top:14px"><div style="display:flex;justify-content:space-between" class="small"><span>Next lifetime milestone: <b style="color:var(--text)">${H(L.next.n)}</b></span><span>${Math.floor(L.pct)}%</span></div><div class="bar" style="margin-top:6px;height:6px"><i style="width:${L.pct}%"></i></div><div class="small" style="margin-top:5px">${fmtMass(L.next.kg-L.v)} to go</div></div>`}
function goPower(){go('progress');setTimeout(()=>{const e=$('power');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},150)}
function powerSection(){if(ST.settings.showPower===false)return'';const ms=milestones();let h=`<div class="sec" id="power"><div class="h2">Ginou Power</div><button class="link" onclick="explainPower()">${ic('info',15)} How it works</button></div>`;
  h+=`<div class="seg" style="margin-bottom:12px">${[['day','Day'],['week','Week'],['month','Month'],['life','Lifetime']].map(([v,l])=>`<button class="${PWP===v?'on':''}" onclick="PWP='${v}';rProgress()">${l}</button>`).join('')}</div>`;
  h+=powerHero(PWP,true)+`<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="shareCard('period','${PWP}')">${ic('upload',16)}Share as image</button>`;
  h+=`<div class="sec" style="margin-top:22px"><div class="h2" style="font-size:16px">Lifetime milestones</div><span class="small">${Object.keys(ms.got).length} of ${POWER.length}</span></div><div class="bdg-grid">${POWER.map(p=>{const on=ms.got[p.n];const pct=on?100:Math.min(99,Math.floor(ms.cum/p.kg*100));return `<button class="bdg ${on?'on':''}" onclick="milestoneSheet(${J(p.n)})" aria-label="${H(p.n)}, ${on?'unlocked':pct+' percent'}">${pwBadge(p,46,!on)}<div class="bdg-n">${H(p.n)}</div><div class="bdg-s">${on?shortDate(on):pct+'%'}</div></button>`}).join('')}</div><div class="small" style="margin-top:10px">Milestones count everything you’ve lifted since you started, so they grow with steady weeks, not with one big day.</div>`;
  return h}
function milestoneSheet(n){const p=POWER.find(x=>x.n===n);const ms=milestones();const on=ms.got[n];openSheet(`<div style="display:flex;gap:14px;align-items:center;margin-bottom:6px">${pwBadge(p,64,!on)}<div><div class="sh-t">${H(p.n)}</div><div class="sh-s" style="margin-top:2px">≈ ${fmtMass(p.kg)} · ${H(p.c)}</div></div></div><div class="tip" style="margin-top:12px">${H(p.src)}. Reference weights are typical approximations.</div><div style="margin-top:14px;font-size:14px">${on?`Unlocked on ${fmtDate(on)}, when your lifetime training volume passed ${fmtMass(p.kg)}.`:`${fmtMass(Math.max(0,p.kg-ms.cum))} of total volume to go. You’re at ${fmtMass(ms.cum)}.`}</div>${on?`<button class="btn btn-p btn-w" style="margin-top:16px" onclick="shareCard('milestone',${J(n)})">${ic('upload',17)}Share this milestone</button>`:''}<button class="btn btn-s btn-w" style="margin-top:10px" onclick="closeSheet()">Close</button>`)}
function explainPower(){openSheet(`<div class="sh-t">How Ginou Power works</div><div class="sh-s" style="margin-bottom:12px">A fun way to see your effort add up.</div><div class="tip"><b>Total volume</b> = weight × reps, added up for every completed set. 4 sets of 10 reps at 50 kg is 2,000 kg of volume. That is <b>not</b> a single lift. It’s everything you moved, one rep at a time.</div><div style="margin:14px 0;font-size:14px;line-height:1.6"><div class="step"><span class="step-n">1</span><span>Only sets you check off count. Bodyweight sets count only the extra weight you add, and assisted, timed and distance sets aren’t included.</span></div><div class="step"><span class="step-n">2</span><span>Day, week and month show that period. Lifetime milestones grow over months, so steady training beats squeezing more into one session.</span></div><div class="step"><span class="step-n">3</span><span>Rest days are part of progress. Train within your limits; there are no leaderboards here.</span></div></div><div class="cap" style="margin:16px 0 8px">Reference weights (approximate)</div><div class="card" style="padding:4px 14px;box-shadow:none">${POWER.map(p=>`<div class="lrow" style="padding:9px 0"><span style="color:var(--coral-text)">${pwIcon(p.ic,20)}</span><div class="lrow-b"><div class="lrow-t">${H(p.n)} · ${fmtMass(p.kg)}</div><div class="lrow-s" style="white-space:normal">${H(p.src)}</div></div></div>`).join('')}</div><button class="btn btn-s btn-w" style="margin-top:16px" onclick="closeSheet()">Got it</button>`)}
/* shareable card, drawn locally (works offline) */
function wrapText(x,t,maxW){const w=t.split(' ');const out=[];let line='';w.forEach(word=>{const test=line?line+' '+word:word;if(x.measureText(test).width>maxW&&line){out.push(line);line=word}else line=test});if(line)out.push(line);return out}
function rrect(x,X,Y,W,Hh,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+Hh,R);x.arcTo(X+W,Y+Hh,X,Y+Hh,R);x.arcTo(X,Y+Hh,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
function shareCard(kind,arg){let label,v,ref,head;if(kind==='milestone'){ref=POWER.find(p=>p.n===arg);const ms=milestones();v=ms.cum;label='Lifetime milestone';head=ref.n}else if(kind==='session'){const r=ST.workoutLog[arg];v=sessStats(r).vol;label=r.name+' · '+shortDate(arg);const P=powerOf(v);ref=P.ref||POWER[0];head=P.ref?'≈ '+fmtCount(P.count)+' × '+P.ref.n:fmtMass(v)}else{const R=periodRange(arg);v=volBetween(R[0],R[1]);label=R[2]+' total volume';const P=powerOf(v);ref=P.ref||P.next||POWER[0];head=P.ref?'≈ '+fmtCount(P.count)+' × '+P.ref.n:fmtMass(v)}
  const W=1080,Hh=1350,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const x=cv.getContext('2d');const F='-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",system-ui,sans-serif';
  const g=x.createLinearGradient(0,0,W,Hh);g.addColorStop(0,'#F0613A');g.addColorStop(1,'#C9441C');x.fillStyle=g;x.fillRect(0,0,W,Hh);x.fillStyle='rgba(255,255,255,.07)';x.beginPath();x.arc(W*.86,Hh*.14,420,0,Math.PI*2);x.fill();
  x.fillStyle='#fff';x.font='800 46px '+F;x.fillText('GINOU POWER',90,150);
  x.fillStyle='rgba(255,255,255,.16)';rrect(x,90,290,300,300,84);x.fill();x.save();x.translate(90+30,290+30);x.scale(240/24,240/24);x.strokeStyle='#fff';x.lineWidth=1.3;x.lineCap='round';x.lineJoin='round';x.stroke(new Path2D(PIC[ref.ic]));x.restore();
  x.fillStyle='#fff';x.globalAlpha=.9;x.font='600 40px '+F;wrapText(x,label,900).slice(0,2).forEach((l,i)=>x.fillText(l,90,700+i*52));x.globalAlpha=1;x.font='800 104px '+F;const hl=wrapText(x,head,900).slice(0,3);hl.forEach((l,i)=>x.fillText(l,90,830+i*116));
  let y=830+hl.length*116+20;x.font='700 50px '+F;x.fillText(fmtMass(v)+' total volume',90,y);x.globalAlpha=.85;x.font='500 32px '+F;wrapText(x,'The sum of every completed set (weight × reps). Not a single lift.',900).forEach((l,i)=>x.fillText(l,90,y+64+i*44));x.globalAlpha=.75;x.font='500 28px '+F;x.fillText(fmtDate(todayS())+(ST.profile.name?' · '+ST.profile.name:''),90,Hh-90);x.globalAlpha=1;
  cv.toBlob(b=>{if(!b){toast('Couldn’t create the image');return}let f=null;try{f=new File([b],'ginou-power.png',{type:'image/png'})}catch(e){}if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Ginou Power'}).catch(()=>{})}else{const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download='ginou-power.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);toast('Image saved')}},'image/png')}

/* ---------- Home (adds Ginou Power + all unfinished workouts) ---------- */
function rHome0(){
  const t=todayS(),p=ST.profile,c=consistency(),w=weekStats();
  const unread=notifs().filter(n=>!ST.notifRead[n.id]).length;
  const hr=ST.hr.slice().sort((a,b)=>(a.d+a.t)<(b.d+b.t)?1:-1)[0];
  let h=`<div class="hm-top"><button onclick="go('profile')" aria-label="Profile">${avatar()}</button><div class="hm-greet"><div class="hm-hello">${p.name?greeting()+',':'Welcome to Ginou'}</div><div class="hm-name">${p.name?H(p.name):'Set up your profile'}</div></div>${streakChip()}<button class="icon-btn" onclick="openNotifs()" aria-label="Notifications${unread?', '+unread+' unread':''}">${ic('bell',21)}${unread?`<span class="badge">${unread}</span>`:''}</button></div>${dailyCard()}`;
  h+=`<div class="srow"><button class="searchbar" onclick="openSearch()">${ic('search',18)}<span>Search exercises, routines, programs</span></button><button class="icon-btn srow-f" onclick="go('programs');setTimeout(()=>{typeof pgFilters==='function'&&pgFilters()},250)" aria-label="Filter programs">${ic('list',18)}</button></div>`;
  const acts=activeWorkouts();acts.slice(0,3).forEach(k=>{const r=ST.workoutLog[k],st=sessStats(r);h+=`<button class="cont" style="margin:0 0 12px" onclick="startSession('${k}')"><span class="cont-ic">${ic('play',18,'fill')}</span><div class="lrow-b"><div class="lrow-t">Resume ${H(r.name)}</div><div class="lrow-s">${st.done} of ${st.sets} sets done · ${relDay(k)}</div></div>${ic('chev',18)}</button>`});
  h+=`<div class="hscroll">${['all'].concat(CATS).map(k=>`<button class="chip ${HCAT===k?'on':''}" onclick="HCAT='${k}';rHome()">${k==='all'?'All':catIc(k)+CAT[k]}</button>`).join('')}</div>`;
  const shelf=allProgs().filter(p=>HCAT==='all'?!p.own:p.cat===HCAT);
  h+=`<div class="sec" style="margin-top:16px"><div class="h2">${HCAT==='all'?'Programs':CAT[HCAT]+' programs'}</div><button class="link" onclick="PF.cat='${HCAT}';go('programs')">See all ${ic('chev',14)}</button></div>`;
  h+=`<div class="shelf">${shelf.map(scard).join('')||'<div class="empty" style="flex:1">No programs in this category yet.</div>'}</div>`;
  h+=`<div class="cons"><div class="cons-txt"><div class="cons-t">Weekly consistency</div><div class="cons-s">${c.due?`Planned sessions done so far: ${c.done} of ${c.due}. Your weekly goal is separate: ${weekStats().done} of ${weekStats().target}.`:'No training sessions are due yet this week. Your score starts with your first scheduled session.'}</div><button class="cons-how" onclick="explainConsistency()">How it's calculated ${ic('info',14)}</button></div>${ring(c.pct,92,9,'#fff','rgba(255,255,255,.28)')}</div>`;
  h+=`<div class="stats2"><button class="stat" onclick="logHR()"><div class="stat-h"><span>Heart rate</span><span class="stat-ic">${ic('heart',16)}</span></div>${hr?`<div class="stat-v">${hr.bpm}<small> bpm</small></div><div class="stat-s">${H(hr.kind)} · ${relDay(hr.d)}</div>`:`<div class="stat-v" style="color:var(--muted2)">—</div><div class="stat-s">Not logged · tap to add</div>`}</button><button class="stat" onclick="go('progress')"><div class="stat-h"><span>Training time</span><span class="stat-ic">${ic('clock',16)}</span></div><div class="stat-v">${fmtHM(w.mins)}</div><div class="stat-s">${w.done&&!w.mins?'Add arrival/leave times':'this week'}</div></button></div>`;
  h+=`<div class="sec"><div class="h2">Today's workout</div><button class="link" onclick="selDayGo('${t}')">Schedule ${ic('chev',14)}</button></div>`+todayCard(t);
  if(ST.settings.showPower!==false)h+=`<div class="sec"><div class="h2">Ginou Power</div><button class="link" onclick="goPower()">Milestones ${ic('chev',14)}</button></div><div role="button" tabindex="0" style="cursor:pointer" onclick="goPower()">${powerHero('week',false)}</div>`;
  h+=`<div class="sec"><div class="h2">Weekly progress</div><span class="small">${w.done} of ${w.target} workouts</span></div><div class="card" role="button" tabindex="0" style="cursor:pointer" onclick="if(!event.target.closest('.wd'))go('progress')"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px"><span style="font-size:22px;font-weight:800;letter-spacing:-.03em">${w.pct}%</span><span class="small">${fmtHM(w.mins)} trained</span></div><div class="bar"><i style="width:${w.pct}%"></i></div>${weekDots(w)}</div>`;
  if(ST.coach)h+=coachCard();
  const recent=Object.keys(ST.workoutLog).filter(k=>ST.workoutLog[k].completed).sort().reverse().slice(0,4);
  h+=`<div class="sec"><div class="h2">Recent activity</div>${recent.length?`<button class="link" onclick="go('progress')">History ${ic('chev',14)}</button>`:''}</div>`;
  h+=recent.length?`<div class="card" style="padding:4px 16px">${recent.map(histRow).join('')}</div>`:'<div class="empty">Completed workouts will show up here.</div>';
  $('t-home').innerHTML=h}

/* ---------- Progress (records in your units, Ginou Power, full history) ---------- */
let HLIM=40;
function rProgress0(){const w=weekStats(),c=consistency(),s=streaks(),prs=prList().slice(0,8);
  let h=`<div class="pagehead"><div><div class="h1">Progress</div><div class="sub">Measured only from what you logged.</div></div></div>`;
  h+=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div class="cap">This week · ${shortDate(w.start)} – ${shortDate(w.end)}</div><div style="font-size:30px;font-weight:800;letter-spacing:-.03em;margin-top:6px">${w.done} <span style="font-size:16px;color:var(--muted);font-weight:600">/ ${w.target} workouts</span></div></div>${ring(w.pct,64,7,'var(--coral)','var(--soft2)',15)}</div><div class="bar" style="margin-top:12px"><i style="width:${w.pct}%"></i></div><div class="meta3" style="margin-bottom:4px"><div class="m3"><div class="m3-l">Target</div><div class="m3-v">${w.pct}%</div></div><div class="m3"><div class="m3-l">Time</div><div class="m3-v">${fmtHM(w.mins)}</div></div><div class="m3"><div class="m3-l">Consistency</div><div class="m3-v">${c.pct==null?'—':c.pct+'%'}</div></div></div>${weekDots(w)}${legendHTML()}<div class="row" style="margin-top:14px"><button class="btn btn-s btn-sm" onclick="explainConsistency()">${ic('info',16)}How it's calculated</button><button class="btn btn-s btn-sm" onclick="go('profile')">Change target</button></div></div>`;
  h+=`<div class="stats2"><button class="stat stat-btn" onclick="openStreak()" aria-label="Current streak ${s.cur} day${s.cur===1?'':'s'}. Open streak details"><div class="stat-h"><span>Current streak</span><span class="stat-ic">${ic('bolt',16)}</span></div><div class="stat-v">${s.cur}<small> day${s.cur===1?'':'s'}</small></div><div class="stat-s">${(()=>{const k=streakInfo().shields;return k?k+' shield'+(k===1?'':'s')+' ready':'Workouts and check-ins count'})()}</div></button><button class="stat stat-btn" onclick="openStreak()" aria-label="Best streak ${s.best} day${s.best===1?'':'s'}. Open streak details"><div class="stat-h"><span>Best streak</span><span class="stat-ic">${ic('trophy',16)}</span></div><div class="stat-v">${s.best}<small> day${s.best===1?'':'s'}</small></div><div class="stat-s">All time</div></button></div>`;
  h+=powerSection();
  h+=`<div class="sec"><div class="h2">Last 8 weeks</div><span class="small">Workouts per week</span></div>`+weeksChart();
  h+=`<div class="sec"><div class="h2">Personal records</div><span class="small">Heaviest completed set</span></div>`+(prs.length?`<div class="card" style="padding:4px 16px">${prs.map((p,i)=>`<button class="lrow" onclick="openEx(${J(p.n)})"><span class="rank">${i+1}</span><div class="lrow-b"><div class="lrow-t">${H(p.n)}</div><div class="lrow-s">${relDay(p.k)}</div></div><span style="font-weight:800;color:var(--coral-text);font-variant-numeric:tabular-nums">${fmtW(p.w)}</span></button>`).join('')}</div>`:'<div class="empty">Complete a set with weight and reps and your best lifts will appear here.</div>');
  const present=TYPES.filter(t=>Object.keys(ST.workoutLog).some(k=>ST.workoutLog[k].type===t));
  const tday=todayS();let ks=Object.keys(ST.workoutLog).filter(k=>k<=tday&&(HF==='all'||ST.workoutLog[k].type===HF));const L=ST.workoutLog;ks.sort(({new:(a,b)=>a<b?1:-1,old:(a,b)=>a<b?-1:1,name:(a,b)=>L[a].name.localeCompare(L[b].name)||(a<b?1:-1),type:(a,b)=>L[a].type.localeCompare(L[b].type)||(a<b?1:-1),dur:(a,b)=>durMins(L[b].timeIn,L[b].timeOut)-durMins(L[a].timeIn,L[a].timeOut)})[HS]);
  h+=`<div class="sec"><div><div class="h2">History</div><div class="small" style="margin-top:2px">Past sessions. Upcoming ones are on your Schedule.</div></div><select class="inp" style="width:auto;height:36px;font-size:13px;padding:0 12px" onchange="HS=this.value;rProgress()" aria-label="Sort history">${[['new','Newest first'],['old','Oldest first'],['name','Name A–Z'],['type','Type'],['dur','Longest first']].map(([v,l])=>`<option value="${v}" ${HS===v?'selected':''}>${l}</option>`).join('')}</select></div>`;
  if(present.length>1)h+=`<div class="hscroll" style="margin-bottom:12px">${['all'].concat(present).map(t=>`<button class="chip ${HF===t?'on':''}" onclick="HF='${t}';rProgress()">${t==='all'?'All':t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div>`;
  h+=ks.length?`<div class="card" style="padding:4px 16px">${ks.slice(0,HLIM).map(histRow).join('')}</div>${ks.length>HLIM?`<button class="btn btn-s btn-sm btn-w" style="margin-top:8px" onclick="HLIM+=100;rProgress()">Show ${Math.min(100,ks.length-HLIM)} more (${ks.length} total)</button>`:''}<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="exportCSV()">${ic('download',16)}Export sets as CSV</button>`:'<div class="empty">Your sessions will appear here after you plan or log a workout.</div>';
  $('t-progress').innerHTML=h}

/* ---------- Profile (units, rest timer, goals, storage, privacy) ---------- */
function unitRow(lab,key,opts,cur){return `<div class="urow"><span class="urow-l">${lab}</span><div class="seg" role="group" aria-label="${lab} unit">${opts.map(([v,l])=>`<button class="${cur===v?'on':''}" aria-pressed="${cur===v}" onclick="ST.settings.${key}='${v}';save();upd()">${l}</button>`).join('')}</div></div>`}
function rProfile0(){const p=ST.profile,se=ST.settings;
  let h=`<div class="pagehead"><div><div class="h1">Profile</div><div class="sub">No account needed. Everything stays on this device.</div></div></div>`;
  h+=`<div style="text-align:center"><button onclick="choosePhoto('profile')" aria-label="Change profile photo">${avatar('pf-photo')}</button><button class="link" style="display:block;margin:0 auto 6px" onclick="choosePhoto('profile')">${p.photo?'Change photo':'Add photo'}</button></div>`;
  h+=`<div class="set" style="margin-top:12px"><label class="set-r">${ic('user',20)}<span class="set-l">Name</span><input placeholder="Your name" value="${H(p.name)}" onchange="ST.profile.name=this.value.trim();save()" maxlength="40"></label><label class="set-r">${ic('mail',20)}<span class="set-l">Email</span><input type="email" class="em-i" aria-label="Email" placeholder="Optional" value="${H(p.email)}" onchange="ST.profile.email=this.value.trim();save()"></label></div>`;
  h+=`<div class="sgroup">Appearance</div><div class="seg">${[['system','System'],['light','Light'],['dark','Dark']].map(([v,l])=>`<button class="${se.theme===v?'on':''}" onclick="ST.settings.theme='${v}';save();applyTheme();rProfile()">${l}</button>`).join('')}</div>`;
  h+=`<div class="sgroup">Units</div>${unitRow('Weight','unit',[['kg','kg'],['lb','lb']],unit())}${unitRow('Distance','dist',[['km','km'],['mi','mi']],dunit())}${unitRow('Body','body',[['cm','cm'],['in','in']],bunit())}<div class="small" style="margin:8px 4px 0">Weight sets the default for exercises, history and totals. Pick a different unit while logging to remember it for that exercise. Switch back to the default to clear the preference.</div>${Object.keys(ST.exUnit||{}).length||ST.unitSession?'<button class="wu-reset" onclick="resetLogUnits()">Reset exercise units</button>':''}`;
  const plans=allProgs();
  h+=`<div class="sgroup">Training</div><div class="set"><div class="set-r"><span class="set-l">Weekly target<div class="small" style="font-weight:500">Workouts per week</div></span><div class="stepper"><button onclick="setTarget(-1)" aria-label="Lower target">${ic('down',18)}</button><b>${se.weeklyTarget}</b><button onclick="setTarget(1)" aria-label="Raise target">${ic('up',18)}</button></div></div><label class="set-r" style="flex-wrap:wrap"><span class="set-l">Training goal</span><select class="inp" style="width:auto;max-width:56%;height:40px;font-size:14px" onchange="ST.settings.goal=this.value;save()">${[['','Not set'],['strength','Get stronger'],['muscle','Build muscle'],['endurance','Improve endurance'],['mobility','Move better'],['consistency','Train consistently']].map(([v,l])=>`<option value="${v}" ${se.goal===v?'selected':''}>${l}</option>`).join('')}</select></label><div class="set-r" style="display:block"><span class="set-l">Preferred training days</span><div class="wk7" style="margin-top:10px">${DL.map((l,i)=>`<button class="${(se.prefDays||[]).indexOf(i)>=0?'on':''}" onclick="togglePref(${i})" aria-label="${DLONG[i]}" aria-pressed="${(se.prefDays||[]).indexOf(i)>=0}">${l}</button>`).join('')}</div><div class="small" style="margin-top:6px">Used as the default days when you start a program.</div></div><label class="set-r" style="flex-wrap:wrap"><span class="set-l">Suggestions<div class="small" style="font-weight:500">Plan used for empty days</div></span><select class="inp" style="width:auto;max-width:56%;height:40px;font-size:14px" onchange="ST.activePlanId=this.value;save()">${plans.map(x=>`<option value="${x.id}" ${ST.activePlanId===x.id?'selected':''}>${H(x.name)}</option>`).join('')}</select></label></div>${restSetHTML()}`;
  const hr=ST.hr.slice().sort((a,b)=>(a.d+a.t)<(b.d+b.t)?1:-1);
  h+=`<div class="sgroup">Heart rate</div><div class="set">${hr.slice(0,5).map(x=>`<div class="set-r"><span class="stat-ic">${ic('heart',16)}</span><span class="set-l">${x.bpm} bpm<div class="small" style="font-weight:500">${H(x.kind)} · ${relDay(x.d)}${x.t?' · '+x.t:''}</div></span><button class="ob" style="color:var(--danger)" onclick="delHR(${ST.hr.indexOf(x)})" aria-label="Delete reading">${ic('trash',17)}</button></div>`).join('')}<button class="set-r" onclick="logHR()">${ic('plus',20)}<span class="set-l" style="color:var(--coral-text)">Log a reading</span></button></div><div class="small" style="margin:8px 4px 0">Entered by you. This version can't read heart-rate sensors or health apps.</div>`;
  h+=`<div class="sgroup">Coaching</div>`+coachSettings();
  let bytes=0;try{bytes=(localStorage.getItem(KEY)||'').length}catch(e){}
  h+=`<div class="sgroup">Your data</div><div class="set"><button class="set-r" onclick="exportData()">${ic('download',20)}<span class="set-l">Export backup (JSON)</span>${ic('chev',16)}</button><button class="set-r" onclick="importData()">${ic('upload',20)}<span class="set-l">Restore or merge a backup</span>${ic('chev',16)}</button><button class="set-r" onclick="exportCSV()">${ic('download',20)}<span class="set-l">Export sets (CSV)</span>${ic('chev',16)}</button><button class="set-r" onclick="openImport()">${ic('link',20)}<span class="set-l">Import a plan from the web</span>${ic('chev',16)}</button><button class="set-r" onclick="openDiscover()">${ic('globe',20)}<span class="set-l">Discover exercises</span>${ic('chev',16)}</button><button class="set-r" onclick="mediaSheet()">${ic('image',20)}<span class="set-l">Exercise photos & videos</span>${ic('chev',16)}</button><div class="set-r" style="display:block"><span class="set-l">Storage</span><div class="small" style="margin-top:4px" id="st-est">Ginou data uses about ${Math.max(1,Math.round(bytes/1024))} KB on this device.</div><button class="btn btn-s btn-sm" style="margin-top:10px" onclick="persistAsk()">Protect data from automatic cleanup</button></div></div>`;
  h+=`<div class="sgroup">Privacy</div><div class="card" style="font-size:14px;line-height:1.55;color:var(--muted)">Ginou has no account, servers, ads or tracking. Your workouts, heart-rate readings and photos are saved only in this browser on this device. They leave it only when you export a file or share an image yourself. Clearing your browser’s website data erases them, so export a backup now and then.</div>`;
  h+=`<button class="btn btn-d btn-w" style="margin-top:24px" onclick="eraseAll()">${ic('trash',17)}Erase all data on this device</button><div class="prof-brand"><span class="wm" role="img" aria-label="Ginou"></span><div class="small">Ginou means <i>become</i>. Train today for who you’re becoming.</div><div class="small" style="margin-top:4px;opacity:.7">Data format v${SCHEMA} · works offline</div></div>`;
  $('t-profile').innerHTML=h;
  try{if(navigator.storage&&navigator.storage.persisted)navigator.storage.persisted().then(p=>{const e=$('st-est');if(e&&p)e.textContent+=' Protected from automatic cleanup.'})}catch(e){}}
function setRestDur(d){ST.settings.rest=Math.max(15,Math.min(600,(ST.settings.rest||90)+d));save();rProfile()}
function togglePref(i){const a=ST.settings.prefDays=ST.settings.prefDays||[];const j=a.indexOf(i);if(j>=0)a.splice(j,1);else a.push(i);a.sort();save();rProfile()}
function persistAsk(){if(!(navigator.storage&&navigator.storage.persist)){toast('This browser doesn’t support that. Export backups regularly.');return}navigator.storage.persist().then(ok=>{toast(ok?'Done. The browser will keep your data.':'The browser declined. Adding Ginou to your Home Screen usually helps.');rProfile()})}
function defaultDays(n){const pref=ST.settings.prefDays||[];if(pref.length)return pref.slice();return({1:[0],2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,4,5],6:[0,1,2,3,4,5]})[n]||[0,1,2,3,4,5,6]}

/* ---------- backups: validated, merge or replace, never silent ---------- */
let PEND_BK=null;
function importData(){const inp=document.createElement('input');inp.type='file';inp.accept='application/json,.json';inp.onchange=()=>{const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{let o;try{o=JSON.parse(rd.result)}catch(e){openSheet(`<div class="sh-t">That file can’t be read</div><div class="sh-s">It isn’t valid JSON. Nothing on this device was changed.</div><button class="btn btn-s btn-w" style="margin-top:16px" onclick="closeSheet()">OK</button>`);return}let m;try{m=migrateState(deep(o))}catch(e){openSheet(`<div class="sh-t">This backup didn’t pass the check</div><div class="sh-s">${H(e.message)}. Nothing on this device was changed.</div><button class="btn btn-s btn-w" style="margin-top:16px" onclick="closeSheet()">OK</button>`);return}PEND_BK=m;const ks=Object.keys(m.workoutLog).sort();const clash=ks.filter(k=>ST.workoutLog[k]).length;
  openSheet(`<div class="sh-t">Backup checked</div><div class="card" style="margin-top:12px;box-shadow:none"><div style="font-weight:700">${ks.length} workout day${ks.length===1?'':'s'}${ks.length?` · ${shortDate(ks[0])} – ${shortDate(ks[ks.length-1])}`:''}</div><div class="small" style="margin-top:3px">${m.customRoutines.length} custom plan${m.customRoutines.length===1?'':'s'} · ${m.hr.length} heart-rate reading${m.hr.length===1?'':'s'}</div></div><div class="small" style="margin-top:12px;line-height:1.5"><b style="color:var(--text)">Merge</b> adds what’s missing and keeps your current data where dates overlap${clash?` (${clash} overlapping day${clash>1?'s':''})`:''}.<br><b style="color:var(--text)">Replace</b> swaps everything for the backup. A copy of your current data is downloaded first.</div><button class="btn btn-p btn-w" style="margin-top:16px" onclick="applyBackup('merge')">Merge into my data</button><button class="btn btn-s btn-w" style="margin-top:10px" onclick="applyBackup('replace')">Replace my data</button><button class="btn btn-o btn-w" style="margin-top:10px" onclick="PEND_BK=null;closeSheet()">Cancel</button>`)};rd.readAsText(f)};inp.click()}
function applyBackup(mode){const B=PEND_BK;if(!B)return;if(mode==='replace'){if(Object.keys(ST.workoutLog).length){dl('ginou-before-restore-'+todayS()+'.json',JSON.stringify(ST),'application/json')}ST=B}else{let added=0,kept=0;Object.keys(B.workoutLog).forEach(k=>{if(ST.workoutLog[k])kept++;else{ST.workoutLog[k]=B.workoutLog[k];added++}});B.customRoutines.forEach(r=>{if(!ST.customRoutines.some(x=>x.id===r.id))ST.customRoutines.push(r)});B.customExercises.forEach(e=>{if(!ST.customExercises.some(x=>x.name.toLowerCase()===String(e.name).toLowerCase()))ST.customExercises.push(e)});B.hr.forEach(x=>{if(!ST.hr.some(y=>y.d===x.d&&y.t===x.t&&y.bpm===x.bpm))ST.hr.push(x)});Object.keys(B.photos).forEach(k=>{if(!ST.photos[k])ST.photos[k]=B.photos[k]});if(!ST.coach&&B.coach)ST.coach=B.coach;PEND_BK=null;delete ST._readonly;const ok=save();closeSheet();upd();toast(ok?`Merged: ${added} day${added===1?'':'s'} added, ${kept} kept as they were`:'Merge failed to save');return}
  PEND_BK=null;delete ST._readonly;const ok=save();applyTheme();closeSheet();closeAllOv();go('home');toast(ok?'Backup restored':'Restore couldn’t be saved')}
function exportData(){const c=Object.assign({},ST);delete c._readonly;delete c.migratedFrom;dl('ginou-backup-'+todayS()+'.json',JSON.stringify(c),'application/json');toast('Backup downloaded')}
const csvCell=v=>{let s=String(v==null?'':v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
function exportCSV(){const rows=[['Date','Workout','Status','Exercise','Set','Set type','Weight (kg)','Weight (lb)','Reps','Duration (s)','Distance (km)','RPE','RIR','Completed','Set note','Session duration (min)','Session note']];Object.keys(ST.workoutLog).sort().forEach(k=>{const r=ST.workoutLog[k];const dur=durMins(r.timeIn,r.timeOut)||'';let any=false;r.sections.forEach(s=>s.exs.forEach(e=>{(e.sets||[]).forEach((z,i)=>{any=true;rows.push([k,r.name,DSL[dayStatus(k)]||'',e.n,i+1,SET_NAME[z.t]||'',z.w!=null?Math.round(z.w*100)/100:'',z.w!=null?Math.round(z.w*LB*10)/10:'',z.r!=null?z.r:'',z.sec!=null?z.sec:'',z.dist!=null?z.dist:'',z.rpe!=null?z.rpe:'',z.rir!=null?z.rir:'',z.done?'yes':'no',z.note||'',dur,r.note||''])});if(e.legacy){any=true;rows.push([k,r.name,DSL[dayStatus(k)]||'',e.n,'','Logged before set tracking',e.legacy.w!=null?e.legacy.w:'',e.legacy.w!=null?Math.round(e.legacy.w*LB*10)/10:'',e.legacy.r,'','','','',e.legacy.done?'yes':'no',e.note||'',dur,r.note||''])}}));if(!any)rows.push([k,r.name,DSL[dayStatus(k)]||'','','','','','','','','','','','','',dur,r.note||''])});dl('ginou-sets-'+todayS()+'.csv',rows.map(r=>r.map(csvCell).join(',')).join('\n'),'text/csv');toast('CSV downloaded')}
function eraseAll(){if(!askSync(eraseAll,arguments,'Erase all workouts, plans, photos and settings on this device? This can’t be undone. A backup file will download first.'))return;exportData();ST=DEF();ST.settings=Object.assign({},SET_DEF,ST.settings);ST.schema=SCHEMA;save();closeAllOv();applyTheme();go('home');toast('All data erased. A backup was downloaded.')}


/* ---- from e ---- */

/* =====================================================================
   MEDIA, DISCOVER EXERCISES, ANIMATION POLISH
   ===================================================================== */
const FEDB='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/';
const MEDIA_L={};Object.keys(MEDIA).forEach(k=>{MEDIA_L[k.toLowerCase()]=MEDIA[k]});
const VIDEO_L={};Object.keys(VIDEOS).forEach(k=>{VIDEO_L[k.toLowerCase()]=VIDEOS[k]});
I.film='<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M10 9.5v5l4.5-2.5z"/>';
I.globe='<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>';
I.restore='<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>';

/* which picture an exercise shows: your photo > imported photo > bundled photo > illustration */
function customEx(name){const n=String(name||'').toLowerCase();return ST.customExercises.find(e=>e.name.toLowerCase()===n)}
/* Image resolver. Precedence: user hide > your photo > imported photo > generated cover > real technique frames > illustration.
   Built-in defaults are referenced, never copied into ST.photos / localStorage. */
const PLANK_THUMB={plank:1};
const RM=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function imgFor(key,size){if(!key)return null;const own=key==='profile'?(ST.profile||{}).photo:ST.photos[key];if(own==='none')return{hidden:true};if(own)return{src:own,lo:own,kind:'own',alt:'Your photo'};
  if(key.indexOf('prog:')===0){const c=PCOVER[key.slice(5)];return c?{src:size==='full'?c.f:c.t,lo:c.t,kind:'cover',alt:((getProg(key.slice(5))||{}).name||'Program')+' cover photo'}:null}
  if(key.indexOf('ex:')!==0)return null;const n=key.slice(3),ce=customEx(n);
  if(ce&&Array.isArray(ce.img)&&ce.img.length)return{src:ce.img[0],lo:ce.img[0],kind:'imported',alt:ce.name+' photo'};
  const xc=XCOVER[n];if(xc)return{src:size==='full'?xc.f:xc.t,lo:xc.t,kind:'cover',alt:exInfo(n).name+' photo'};
  const m=MEDIA_L[n];if(m){const i=Math.min(PLANK_THUMB[n]||0,m.img.length-1);return{src:size==='full'&&XHI[n]?XHI[n][i]:m.img[i],lo:m.img[i],kind:'photo',alt:exInfo(n).name+' technique photo'}}return null}
const photoOf=k=>{const r=imgFor(k,'thumb');return r&&r.src||''};
function exFrames(name){const n=String(name||'').toLowerCase();const own=ST.photos['ex:'+n];if(own==='none')return[];if(own)return[own];const c=customEx(name);if(c&&Array.isArray(c.img)&&c.img.length)return c.img;if(XCOVER[n])return[XCOVER[n].t];const m=MEDIA_L[n];return m?m.img:[]}
const cssu=u=>H(String(u).replace(/'/g,'%27').replace(/"/g,'%22'));
function art(kind,key,cls){const hero=/\bhero\b/.test(cls||'');const r=imgFor(key,hero?'full':/\b(wk-art|lx-alt-i)\b/.test(cls||'')?'card':'thumb');
  if(r&&r.src){const ty=key.indexOf('prog:')===0?'prog-art':'ex-art';const lo=r.lo&&r.lo!==r.src?` style="background-image:url('${cssu(r.lo)}')"`:'';const fy=key.indexOf('prog:')===0&&r.kind==='cover'?` style="object-position:center ${PFOCUS[key.slice(5)]!=null?PFOCUS[key.slice(5)]:20}%"`:'';
    return `<div class="art photo ${ty} k-${r.kind} ${cls||''}"${lo}><img src="${H(r.src)}"${fy} alt="${H(r.alt||'')}" ${hero?'decoding="async"':'loading="lazy" decoding="async"'} onload="this.classList.add('ld');artFit(this)" onerror="artErr(this)"></div>`}
  return `<div class="art ${cls||''}" aria-hidden="true"><svg class="ico art-ic" viewBox="0 0 24 24">${ART[kind]||ART.hypertrophy}</svg></div>`}
/* sharper copies of a picture, smallest first: list size, card size, full size */
function artTiers(s){let m=s.match(/^(assets\/ex-gs\/[^/]+\/)([tm]?)(\d\.webp)$/);if(m)return m[2]==='t'?[m[1]+'m'+m[3],m[1]+m[3]]:m[2]==='m'?[m[1]+m[3]]:[];
  m=s.match(/^assets\/thumbs\/(programs|covers|ex)\/(.+)$/);return m?['assets/'+{programs:'programs',covers:'exercise-covers',ex:'instructional'}[m[1]]+'/'+m[2]]:[]}
/* a picture shown larger than its file looks blurry: load the next size up. Offline, the small one stays. */
function artFit(im){const w=im.offsetWidth,h=im.offsetHeight,d=Math.min(3,window.devicePixelRatio||1);if(!w||!im.naturalWidth)return;
  const k=Math.max(w/im.naturalWidth,h/im.naturalHeight)*d;if(k<=1.15)return;const t=artTiers(im.getAttribute('src')||'');if(!t.length)return;
  const up=t.length>1&&k>640*1.15/im.naturalWidth?t[1]:t[0],n=new Image();n.onload=()=>{if(im.isConnected)im.src=up};n.src=up}
function artErr(im){const p=im.parentNode;im.remove();if(p&&!p.style.backgroundImage){p.classList.remove('photo');p.classList.add('img-err');p.innerHTML='<svg class="ico art-ic" viewBox="0 0 24 24">'+ART.hypertrophy+'</svg>'}}
function setPhoto(v){if(PH==='profile')ST.profile.photo=v;else if(v)ST.photos[PH]=v;else delete ST.photos[PH];if(!save()){return}closeSheet();upd();toast(v==='none'?'Photo hidden':v?'Photo saved':'Default restored')}
function defaultOf(key){if(key.indexOf('prog:')===0)return!!PCOVER[key.slice(5)];if(key.indexOf('ex:')!==0)return false;const n=key.slice(3);return!!(XCOVER[n]||MEDIA_L[n]||((customEx(n)||{}).img||[]).length)}
function choosePhoto(key){PH=key;const isProg=key.indexOf('prog:')===0;const own=key==='profile'?ST.profile.photo:ST.photos[key];const hasDefault=key!=='profile'&&defaultOf(key);const what=isProg?'cover':'photo';
  openSheet(`<div class="sh-t">${own&&own!=='none'?'Change photo':'Add your own photo'}</div><div class="sh-s">Your picture is compressed and saved on this device, so it works offline.</div><button class="btn btn-p btn-w" style="margin-top:16px" onclick="pickPhotoFile()">${ic('image',18)}Choose from device</button>${key==='profile'?'':`<label class="lbl">Or use an image link (shows when online)</label><div class="row"><input class="inp" style="flex:3" id="ph-u" placeholder="https://…" inputmode="url"><button class="btn btn-s" style="flex:1" onclick="savePhotoUrl()">Use</button></div>`}
  ${own&&own!=='none'?`<button class="btn btn-s btn-w" style="margin-top:16px" onclick="setPhoto('')">${ic(hasDefault?'restore':'trash',17)}${hasDefault?'Restore the default '+what:'Remove photo'}</button>`:''}${hasDefault&&own!=='none'?`<button class="btn btn-o btn-w" style="margin-top:10px" onclick="setPhoto('none')">Hide the ${isProg?'cover':'photos'}</button>`:''}${own==='none'?`<button class="btn btn-s btn-w" style="margin-top:16px" onclick="setPhoto('')">${ic('restore',17)}Show the default ${what} again</button>`:''}`)}

/* ---------- videos ---------- */
const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);return m?m[1]:null};
function exVideos(name){const n=String(name||'').toLowerCase();const out=[];const v=VIDEO_L[n];if(v)out.push({id:v[0],title:v[1],src:'NASM',page:'https://www.nasm.org/resource-center/exercise-library/'+v[2],note:v[3]||'',builtin:true});const v2=VIDEOS2[n];if(v2)out.push({id:v2[0],title:v2[1],src:v2[2],note:v2[3]||'',builtin:true});const c=customEx(name);if(c&&Array.isArray(c.videos))c.videos.forEach(x=>out.push(Object.assign({src:x.src||'Imported'},x)));(ST.exVideos&&ST.exVideos[n]||[]).forEach((x,i)=>out.push(Object.assign({src:'Added by you',mine:i},x)));return out}
let VPLAY=null;
function videoCard(v,i,name){const id=v.id||ytId(v.url);const url=id?'https://www.youtube.com/watch?v='+id:v.url;const playing=VPLAY===name+'#'+i;
  return `<div class="vid">${id?(playing?`<div class="vid-f"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${H(v.title||'Video')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`:`<button class="vid-t" onclick="VPLAY=${J(name+'#'+i)};ovRefresh()" aria-label="Play ${H(v.title||'video')} here"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.style.display='none'"><span class="vid-p">${ic('play',22,'fill')}</span><span class="vid-on">Needs internet</span></button>`):''}
  <div class="vid-b"><div class="vid-tt">${H(v.title||'Video')}</div><div class="small">${H(v.src)}${id?' · YouTube':''}${v.note?' · '+H(v.note):''}</div><div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn btn-s btn-sm" onclick="window.open(${J(url)},'_blank','noopener')">${ic('video',15)}Open original</button>${v.page?`<button class="btn btn-s btn-sm" onclick="window.open(${J(v.page)},'_blank','noopener')">${ic('globe',15)}NASM guide</button>`:''}${v.mine!=null?`<button class="btn btn-d btn-sm" onclick="delVideo(${J(name)},${v.mine})">${ic('trash',15)}Remove</button>`:''}</div></div></div>`}
function addVideoSheet(name){openSheet(`<div class="sh-t">Add a video</div><div class="sh-s">Paste a link to a technique video you trust (YouTube links can play inside Ginou).</div><label class="lbl">Video link</label><input class="inp" id="av-u" placeholder="https://www.youtube.com/watch?v=…" inputmode="url"><label class="lbl">Title (optional)</label><input class="inp" id="av-t" placeholder="e.g. Coach’s cue for depth"><button class="btn btn-p btn-w" style="margin-top:16px" onclick="saveVideo(${J(name)})">Save video</button>`)}
function saveVideo(name){const u=($('av-u').value||'').trim();if(!/^https?:\/\//i.test(u)){toast('Paste a link that starts with https://');return}const n=name.toLowerCase();ST.exVideos=ST.exVideos||{};(ST.exVideos[n]=ST.exVideos[n]||[]).push({url:u,id:ytId(u),title:($('av-t').value||'').trim()||'My video'});if(save()){closeSheet();upd();toast('Video added')}}
function delVideo(name,i){const n=name.toLowerCase();if(!askSync(delVideo,arguments,'Remove this video link?'))return;ST.exVideos[n].splice(i,1);save();VPLAY=null;upd()}

/* ---------- exercise detail: photos, muscles, videos, log, history ---------- */
const MUS_NICE=m=>String(m).replace(/\b\w/g,c=>c.toUpperCase());
function oEx(){const {name,k,si,ei}=EXC;const info=exInfo(name),key='ex:'+name.toLowerCase();const A=prAll().map[name.toLowerCase()];const hist=exHistory(name);const fr=exFrames(name);const md=MEDIA_L[name.toLowerCase()];const ce=customEx(name);const meta=md||(ce&&ce.meta)||null;
  let h=otop("ovClose('o-ex')",H(info.name),H(info.muscle)+' · '+H(info.equip||'—'))+`<div class="obody">`;
  h+=exHero(name,info,key,md,ce);
  h+=`<div class="exhead"><div class="h1" style="font-size:24px">${H(info.name)}</div><button class="ob fav ${isFav(info.name)?'on':''}" onclick="toggleFav(${J(info.name)})" aria-pressed="${isFav(info.name)}" aria-label="${isFav(info.name)?'Remove from':'Add to'} favorites">${ic('star',20)}</button></div><div class="mus"><span class="tag">${H(info.muscle)}</span><span class="tag">${H(info.equip||'—')}</span>${meta&&meta.level?`<span class="tag lvl-${MUS_NICE(meta.level)==='Expert'?'Advanced':MUS_NICE(meta.level)}">${H(MUS_NICE(meta.level))}</span>`:''}</div>`;
  if(meta&&((meta.prim||[]).length||(meta.sec||[]).length))h+=`<div class="card" style="margin-top:12px;box-shadow:none;padding:12px 14px"><div class="small"><b style="color:var(--text)">Primary:</b> ${H((meta.prim||[]).map(MUS_NICE).join(', ')||'—')}</div>${(meta.sec||[]).length?`<div class="small" style="margin-top:4px"><b style="color:var(--text)">Also works:</b> ${H(meta.sec.map(MUS_NICE).join(', '))}</div>`:''}</div>`;
  if(A&&(A.w.v||A.r.v||A.sec.v||A.dist.v)){const cells=[];if(A.w.v)cells.push(['Heaviest',fmtW(A.w.v)]);if(A.e1.v)cells.push(['Est. 1RM',fmtW(Math.round(A.e1.v*10)/10)]);if(A.r.v)cells.push(['Most reps',A.r.v]);if(A.vol.v)cells.push(['Best volume',fmtMass(A.vol.v)]);if(A.sec.v)cells.push(['Longest',fmtSec(A.sec.v)]);if(A.dist.v)cells.push(['Farthest',distStr(A.dist.v)]);h+=`<div class="meta3" style="grid-template-columns:repeat(${Math.min(3,cells.length)},1fr)">${cells.slice(0,6).map(c=>`<div class="m3"><div class="m3-l">${c[0]}</div><div class="m3-v">${H(c[1])}</div></div>`).join('')}</div>${A.e1.v?'<div class="small">Est. 1RM uses the Epley formula on completed sets of 12 reps or fewer. It’s an estimate, not a lift you did.</div>':''}`}
  const r=k&&ST.workoutLog[k];const e=r&&r.sections[si]&&r.sections[si].exs[ei];
  if(e&&e.n===name){if(!e.sets)e.sets=[];h+=`<div class="card" style="margin-top:16px"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><div class="h2" style="font-size:16px">Log · ${relDay(k)}</div><span class="tag">Planned ${H(e.s)}</span></div>${setRows(r,k,si,ei)}</div>`}
  const vids=exVideos(name);
  h+=`<div class="sec"><div class="h2">Video demonstration</div><button class="link" onclick="addVideoSheet(${J(name)})">${ic('plus',14)} Add</button></div>`;
  h+=vids.length?vids.map((v,i)=>videoCard(v,i,name)).join(''):`<div class="empty" style="text-align:left">No verified video is linked for this exercise yet. You can add one you trust, or search:<div class="row" style="margin-top:10px"><button class="btn btn-s btn-sm" onclick="openWeb('yt',${J(info.name)})">${ic('video',15)}Search YouTube</button><button class="btn btn-s btn-sm" onclick="openWeb('img',${J(info.name)})">${ic('image',15)}Images</button></div></div>`;
  const ins=info.instr||['Perform with controlled form through a full range of motion.'];
  h+=`<div class="sec"><div class="h2">How to do it</div></div>${ins.map((s,i)=>`<div class="step"><span class="step-n">${i+1}</span><span>${H(s)}</span></div>`).join('')}${info.tip?`<div class="tip"><b>Tip:</b> ${H(info.tip)}</div>`:''}${(info.mistakes||[]).length?`<div class="cap" style="margin:16px 0 8px">Common mistakes</div>${info.mistakes.map(m=>`<div class="step"><span class="step-n" style="background:var(--danger-soft);color:var(--danger)">${ic('x',13)}</span><span>${H(m)}</span></div>`).join('')}`:''}`;
  const pm=(meta&&meta.prim)||[];const mOf=n=>{const z=MEDIA_L[n.toLowerCase()]||((customEx(n)||{}).meta);return z&&z.prim||[]};
  const alts=allEx().filter(x=>x.name.toLowerCase()!==info.name.toLowerCase()&&(x.muscle===info.muscle||(pm.length&&mOf(x.name).some(m=>pm.includes(m))))).map(x=>({x,s:(pm.length?(mOf(x.name)[0]===pm[0]?3:mOf(x.name).some(m=>pm.includes(m))?2:0):1)+(x.muscle===info.muscle?1:0)})).filter(o=>!pm.length||o.s>=2).sort((a,b)=>b.s-a.s||a.x.name.localeCompare(b.x.name)).slice(0,6).map(o=>o.x);
  if(alts.length)h+=`<div class="sec"><div class="h2">Alternatives</div><span class="small">Similar muscles</span></div><div class="alts">${alts.map(x=>`<button class="alt" onclick="openEx(${J(x.name)})">${art(exKind(x.muscle),'ex:'+x.name.toLowerCase(),'')}<span>${H(x.name)}</span><span class="small">${H(x.equip||'—')}</span></button>`).join('')}</div>`;
  h+=`<div class="sec"><div class="h2">Performance history</div>${hist.length?`<span class="small">${hist.length} session${hist.length>1?'s':''}</span>`:''}</div>`;
  if(!hist.length)h+='<div class="empty">No history yet. Complete a set of this exercise to start tracking.</div>';
  else{const pts=hist.filter(x=>x.b.w>0);if(pts.length>1){const vals=pts.map(p=>+toDisp(p.b.w));const mx=Math.max(...vals),mn=Math.min(...vals),sp=mx-mn||1;const P=pts.map((p,i)=>[(i/(pts.length-1))*300,90-((vals[i]-mn)/sp)*75]);h+=`<div class="card" style="padding:14px 14px 8px"><div class="small">Heaviest completed set per session (${unit()})</div><svg viewBox="0 0 300 100" preserveAspectRatio="none" style="width:100%;height:110px;display:block;margin-top:6px" role="img" aria-label="From ${mn} to ${mx} ${unit()}"><polyline class="draw" pathLength="1" fill="none" style="stroke:var(--coral)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" points="${P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}"/>${P.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" style="fill:var(--coral)"/>`).join('')}</svg><div style="display:flex;justify-content:space-between" class="small"><span>${shortDate(pts[0].k)}</span><span>${shortDate(pts[pts.length-1].k)}</span></div></div>`}
    const rows=hist.slice().reverse();h+=`<div class="card" style="padding:4px 16px;margin-top:10px">${rows.slice(0,EXH).map(x=>{const ds_=(x.e.sets||[]).filter(z=>z.done);return `<button class="lrow" onclick="selDayGo('${x.k}')"><div class="lrow-b"><div class="lrow-t">${ds_.length?ds_.map(z=>setTxt(z,x.e.mode)).join(', '):x.e.legacy?H(legacyTxt(x.e)):'Note only'}</div><div class="lrow-s">${relDay(x.k)}${x.b.vol?' · '+fmtMass(x.b.vol):''}${x.e.note?' · '+H(x.e.note):''}</div></div>${x.b.w&&A&&x.b.w===A.w.v?'<span class="tag lvl-Advanced">Best</span>':''}</button>`}).join('')}</div>${rows.length>EXH?`<button class="btn btn-s btn-sm btn-w" style="margin-top:8px" onclick="EXH+=50;ovRefresh()">Show older sessions</button>`:''}`}
  if(ce)h+=`<button class="btn btn-o btn-sm btn-w" style="margin-top:20px" onclick="editCustomEx(${J(ce.name)})">${ic('edit',15)}Edit this exercise</button>`;
  return h+'</div>'}
/* exercise media block: technique photos (selectable positions) / illustrative cover / your photo */
let POS=0,PLAYT=null;
function exHero(name,info,key,md,ce){const n=name.toLowerCase(),own=ST.photos[key],btn=`<button class="hero-btn" onclick="choosePhoto(${J(key)})">${ic('image',15)}${own&&own!=='none'?'Change photo':'Add photo'}</button>`;
  const credit=`<a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener" class="link" style="font-size:12px">Free Exercise DB</a> (“${H((md||{}).src||'')}”), public domain`;
  const lab=(t,s)=>`<div class="mlab"><span class="mlab-t">${t}</span>${s?`<span class="small">${s}</span>`:''}</div>`;
  if(own==='none')return `<div class="hero-w">${art(exKind(info.muscle),'','hero ex-hero')}${btn}</div>${lab('Photos hidden','Tap “Your photo” to add one or restore the default.')}`;
  if(own)return `<div class="hero-w">${art(exKind(info.muscle),key,'hero ex-hero')}${btn}</div>${lab('Your photo','Saved on this device.')}`;
  if(ce&&Array.isArray(ce.img)&&ce.img.length)return posBlock(ce.img,ce.img,btn,info)+lab('Technique photos',ce.source?`Imported from ${H(ce.source.name)}${ce.source.license?' · '+H(ce.source.license):''}`:'');
  const xc=XCOVER[n];
  if(xc){let h=`<div class="hero-w">${art(exKind(info.muscle),key,'hero ex-hero')}${btn}</div>`+lab('Illustrative cover','Generated image of one position, not a technique demonstration. Use the steps and video for form.');
    if(md)h+=`<details class="refph"><summary>Reference photos (different variant)</summary><div class="small" style="margin:6px 0 10px">${H(XNOTE[n]||'')}</div><div class="refgrid">${(XHI[n]||md.img).map((u,i)=>`<img src="${H(u)}" alt="${H(info.name)} reference position ${i+1}" loading="lazy" decoding="async" style="background-image:url('${cssu(md.img[i])}')">`).join('')}</div><div class="small" style="margin-top:8px">Photos: ${credit}.</div></details>`;
    return h}
  if(md){const hi=XHI[n]||md.img;return posBlock(hi,md.img,btn,info)+lab('Technique photos',`${credit}.`)+(XNOTE[n]?`<div class="tip" style="margin:-4px 0 14px"><b>Photo note:</b> ${H(XNOTE[n])}</div>`:'')}
  return `<div class="hero-w">${art(exKind(info.muscle),'','hero ex-hero')}${btn}</div>${lab('No photo yet','No licensed photo is available for this exercise. Add your own to see it here.')}`}
function posBlock(hi,lo,btn,info){POS=Math.min(POS,hi.length-1);const two=hi.length>1;
  return `<div class="hero-w"><div class="demo" id="demo">${hi.map((u,i)=>`<img src="${H(u)}" alt="${H(info.name)}, position ${i+1} of ${hi.length}" decoding="async" class="${i===POS?'on':''}" style="background-image:url('${cssu(lo[i]||lo[0])}')" onerror="this.src=${J(lo[i]||lo[0])};this.onerror=null">`).join('')}</div>${btn}</div>
  ${two?`<div class="posbar" role="group" aria-label="Photo position"><div class="seg">${hi.map((_,i)=>`<button class="${i===POS?'on':''}" aria-pressed="${i===POS}" onclick="setPos(${i})">Position ${i+1}</button>`).join('')}</div>${RM()?'':`<button class="seg-play" id="posplay" onclick="togglePlay()" aria-label="Alternate positions automatically" aria-pressed="false">${ic('play',14,'fill')}</button>`}</div>`:''}`}
function setPos(i,keep){if(!keep)stopPlay();POS=i;const d=$('demo');if(!d)return;d.querySelectorAll('img').forEach((im,j)=>im.classList.toggle('on',j===i));document.querySelectorAll('.posbar .seg button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)})}
function stopPlay(){clearInterval(PLAYT);PLAYT=null;const b=$('posplay');if(b){b.innerHTML=ic('play',14,'fill');b.setAttribute('aria-pressed','false')}}
function togglePlay(){if(PLAYT){stopPlay();return}const b=$('posplay');if(b){b.innerHTML=ic('pause',14);b.setAttribute('aria-pressed','true')}PLAYT=setInterval(()=>{if(!$('demo')||!$('o-ex').classList.contains('show')){stopPlay();return}setPos(POS?0:1,true)},1300)}
function openEx(name,k,si,ei){EXC={name,k:k||null,si,ei};EXH=12;VPLAY=null;POS=0;stopPlay();closeSheet();ovShow('o-ex',oEx)}

/* =====================================================================
   DISCOVER EXERCISES — live search of Free Exercise DB (public domain).
   Results come from the real dataset; nothing is simulated.
   ===================================================================== */
const DQ={q:'',mus:'',eq:'',lv:'',cat:''};let DDB=null,DERR=null,DLOAD=false;
const FMUS={chest:'Chest',lats:'Back','middle back':'Back','lower back':'Back',traps:'Back',shoulders:'Shoulders',neck:'Shoulders',biceps:'Biceps',triceps:'Triceps',forearms:'Forearms',quadriceps:'Legs',hamstrings:'Legs',glutes:'Legs',calves:'Legs',adductors:'Legs',abductors:'Legs',abdominals:'Core'};
const FEQ={barbell:'Barbell',dumbbell:'Dumbbell',cable:'Cable',machine:'Machine','body only':'Bodyweight',kettlebells:'Kettlebell',bands:'Band','medicine ball':'Medicine ball','exercise ball':'Exercise ball','e-z curl bar':'EZ bar','foam roll':'Foam roller',other:'Other'};
function fedbMuscle(x){if(x.category==='cardio')return'Cardio';if(x.category==='stretching')return'Mobility';return FMUS[(x.primaryMuscles||[])[0]]||'General'}
function idbGet(){return new Promise(res=>{try{const r=indexedDB.open('forge-cache',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{try{const t=r.result.transaction('kv').objectStore('kv').get('fedb');t.onsuccess=()=>res(t.result||null);t.onerror=()=>res(null)}catch(e){res(null)}};r.onerror=()=>res(null)}catch(e){res(null)}})}
function idbPut(v){try{const r=indexedDB.open('forge-cache',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{try{r.result.transaction('kv','readwrite').objectStore('kv').put(v,'fedb')}catch(e){}}}catch(e){}}
function loadDB(force){if(DDB&&!force)return Promise.resolve(DDB);DLOAD=true;DERR=null;return idbGet().then(c=>{if(c&&c.data&&!force){DDB=c.data;DLOAD=false;return DDB}return fetch(FEDB+'dist/exercises.json').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(d=>{if(!Array.isArray(d)||!d.length)throw new Error('Unexpected data');DDB=d;idbPut({data:d,at:Date.now()});DLOAD=false;return d})}).catch(e=>{DLOAD=false;DERR=navigator.onLine===false?'You’re offline. Discover needs an internet connection the first time.':'The exercise database couldn’t be reached ('+(e.message||'network error')+').';throw e})}
function openDiscover(q){DQ.q=q||'';closeSheet();ovShow('o-disc',oDisc);loadDB().then(()=>discRes()).catch(()=>discRes());setTimeout(()=>{const e=$('dq');if(e)e.focus()},120)}
function oDisc(){const opts=(arr,cur,key,lab)=>`<select class="inp dsel" aria-label="${lab}" onchange="DQ.${key}=this.value;discRes()"><option value="">${lab}</option>${arr.map(v=>`<option value="${H(v)}" ${cur===v?'selected':''}>${H(MUS_NICE(v))}</option>`).join('')}</select>`;
  return otop("ovClose('o-disc')",'Discover exercises','Free Exercise DB · 875+ exercises, public domain')+`<div class="obody"><div class="searchbar" style="margin-bottom:10px">${ic('search',18)}<input id="dq" type="search" placeholder="Name, muscle, equipment…" value="${H(DQ.q)}" oninput="DQ.q=this.value;clearTimeout(window._dt);window._dt=setTimeout(discRes,160)" style="flex:1;border:none;background:none;outline:none;font-size:16px;min-width:0;color:var(--text)" aria-label="Search exercises online"></div>
  <div class="dfilt">${opts(['chest','lats','middle back','lower back','traps','shoulders','biceps','triceps','forearms','quadriceps','hamstrings','glutes','calves','adductors','abductors','abdominals','neck'],DQ.mus,'mus','Muscle')}${opts(['barbell','dumbbell','cable','machine','body only','kettlebells','bands','medicine ball','exercise ball','e-z curl bar','foam roll','other'],DQ.eq,'eq','Equipment')}${opts(['beginner','intermediate','expert'],DQ.lv,'lv','Level')}${opts(['strength','powerlifting','olympic weightlifting','strongman','plyometrics','cardio','stretching'],DQ.cat,'cat','Category')}</div>
  <div id="dres" style="margin-top:14px">${skel(5)}</div>
  <div class="card" style="margin-top:18px;box-shadow:none"><div style="font-weight:700">Can’t find it?</div><div class="small" style="margin-top:3px">Search the web, import an exercise from a link, or create it yourself.</div><div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn btn-s btn-sm" onclick="openWeb('yt',DQ.q||'exercise')">${ic('video',15)}YouTube</button><button class="btn btn-s btn-sm" onclick="window.open('https://www.google.com/search?q='+encodeURIComponent((DQ.q||'')+' exercise how to'),'_blank','noopener')">${ic('globe',15)}Google</button></div><div class="row" style="margin-top:8px"><button class="btn btn-s btn-sm" onclick="urlImportSheet()">${ic('link',15)}Import from link</button><button class="btn btn-s btn-sm" onclick="editCustomEx(null,{name:DQ.q})">${ic('plus',15)}Create manually</button></div></div></div>`}
const skel=n=>Array.from({length:n},()=>`<div class="pick sk"><span class="sk-b" style="width:56px;height:56px;border-radius:12px"></span><div class="pick-b"><span class="sk-b" style="width:70%;height:14px"></span><span class="sk-b" style="width:45%;height:11px;margin-top:8px"></span></div></div>`).join('');
let DLIST=[],DLIM=30;
function discRes(more){const el=$('dres');if(!el)return;if(DLOAD){el.innerHTML=skel(5);return}if(!DDB){el.innerHTML=`<div class="empty" style="text-align:left">${H(DERR||'Loading…')}<button class="btn btn-s btn-sm" style="margin-top:12px" onclick="DERR=null;$('dres').innerHTML=skel(5);loadDB(true).then(()=>discRes()).catch(()=>discRes())">Try again</button></div>`;return}
  if(!more)DLIM=30;const q=DQ.q.trim().toLowerCase();const terms=q.split(/\s+/).filter(Boolean);
  DLIST=DDB.filter(x=>{if(DQ.mus&&!(x.primaryMuscles||[]).concat(x.secondaryMuscles||[]).includes(DQ.mus))return false;if(DQ.eq&&(x.equipment||'')!==DQ.eq)return false;if(DQ.lv&&x.level!==DQ.lv)return false;if(DQ.cat&&x.category!==DQ.cat)return false;if(!terms.length)return true;const hay=(x.name+' '+(x.primaryMuscles||[]).join(' ')+' '+(x.secondaryMuscles||[]).join(' ')+' '+(x.equipment||'')+' '+x.category).toLowerCase();return terms.every(t=>hay.indexOf(t)>=0)});
  if(terms.length)DLIST.sort((a,b)=>(b.name.toLowerCase().indexOf(terms[0])===0)-(a.name.toLowerCase().indexOf(terms[0])===0)||a.name.localeCompare(b.name));
  if(!DLIST.length){el.innerHTML=`<div class="empty">No exercises match. Try fewer words or clear a filter.</div>`;return}
  el.innerHTML=`<div class="small" style="margin-bottom:8px">${DLIST.length} result${DLIST.length>1?'s':''}</div>`+DLIST.slice(0,DLIM).map((x,i)=>{const have=!!allEx().find(e=>e.name.toLowerCase()===x.name.toLowerCase());return `<button class="pick" onclick="discPreview(${i})"><span class="art photo" style="width:56px;height:56px;border-radius:12px;flex-shrink:0;background-image:url('${FEDB}exercises/${encodeURI(x.images&&x.images[0]||'')}')"></span><div class="pick-b"><div class="pick-t">${H(x.name)}</div><div class="pick-s">${H(MUS_NICE((x.primaryMuscles||[]).join(', ')))} · ${H(MUS_NICE(x.equipment||'none'))} · ${H(MUS_NICE(x.level))}</div></div>${have?'<span class="tag">In Ginou</span>':ic('chev',16)}</button>`}).join('')+(DLIST.length>DLIM?`<button class="btn btn-s btn-sm btn-w" style="margin-top:10px" onclick="DLIM+=40;discRes(true)">Show more</button>`:'')}
/* editable preview with duplicate detection */
const splitSteps=a=>{a=(Array.isArray(a)?a:a?[String(a)]:[]).map(s=>s.trim()).filter(Boolean);if(a.length===1&&a[0].length>160)a=a[0].split(/(?<=\.)\s+(?=[A-Z])/);return a};
let DPV=null;
function discPreview(i){const x=DLIST[i];if(!x)return;DPV={src:x,name:x.name,muscle:fedbMuscle(x),equip:FEQ[x.equipment]||'None',level:x.level,instr:splitSteps(x.instructions).join('\n'),keepImg:true};renderPreview()}
function renderPreview(){const x=DPV.src,dup=allEx().find(e=>e.name.toLowerCase()===DPV.name.trim().toLowerCase());const imgs=(x.images||[]).slice(0,2).map(p=>FEDB+'exercises/'+encodeURI(p));
  openSheet(`<div class="sh-t">Import exercise</div><div class="sh-s">Review and edit before saving. Source: Free Exercise DB (public domain).</div>${imgs.length?`<div class="row" style="margin-top:12px">${imgs.map(u=>`<img src="${u}" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;background:var(--soft)">`).join('')}</div>`:''}
  <label class="lbl">Name</label><input class="inp" value="${H(DPV.name)}" oninput="DPV.name=this.value;document.getElementById('dupbox').innerHTML=dupHTML()">
  <div class="row"><div><label class="lbl">Muscle group</label><select class="inp" onchange="DPV.muscle=this.value">${['Chest','Back','Shoulders','Biceps','Triceps','Legs','Core','Forearms','Full body','Cardio','Mobility','General'].map(m=>`<option ${DPV.muscle===m?'selected':''}>${m}</option>`).join('')}</select></div><div><label class="lbl">Equipment</label><input class="inp" value="${H(DPV.equip)}" oninput="DPV.equip=this.value"></div></div>
  <div class="small" style="margin-top:8px">Primary: ${H(MUS_NICE((x.primaryMuscles||[]).join(', ')||'—'))}${(x.secondaryMuscles||[]).length?' · Also: '+H(MUS_NICE(x.secondaryMuscles.join(', '))):''} · Level: ${H(MUS_NICE(x.level||'—'))}</div>
  <label class="lbl">Instructions (one step per line)</label><textarea class="inp" style="min-height:140px" placeholder="This source has no written steps for this exercise. Add your own here." oninput="DPV.instr=this.value">${H(DPV.instr)}</textarea>
  ${imgs.length?`<label class="check"><input type="checkbox" ${DPV.keepImg?'checked':''} onchange="DPV.keepImg=this.checked">Save the photos on this device (about 20 KB, works offline)</label>`:''}
  <div id="dupbox">${dupHTML()}</div>`)}
function dupHTML(){const dup=allEx().find(e=>e.name.toLowerCase()===DPV.name.trim().toLowerCase());if(!DPV.name.trim())return'<div class="small" style="margin-top:14px;color:var(--danger)">Give the exercise a name.</div>';if(dup)return `<div class="tip" style="margin-top:14px"><b>“${H(dup.name)}” is already in Ginou.</b> Merge to add these photos, muscles and any missing details to it, or save this one separately under a new name.</div><button class="btn btn-p btn-w" style="margin-top:12px" onclick="discImport('merge')">Merge into “${H(dup.name)}”</button><button class="btn btn-s btn-w" style="margin-top:8px" onclick="discImport('separate')">Save separately</button>`;return `<button class="btn btn-p btn-w" style="margin-top:16px" onclick="discImport('new')">${ic('download',17)}Add to my exercises</button>`}
function imgToData(url){return new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const sc=Math.min(1,400/Math.max(im.width,im.height));const cv=document.createElement('canvas');cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);let d=cv.toDataURL('image/webp',.55);if(d.indexOf('data:image/webp')!==0)d=cv.toDataURL('image/jpeg',.7);res(d)}catch(e){res(url)}};im.onerror=()=>res(null);im.src=url})}
async function discImport(mode){const x=DPV.src;let name=DPV.name.trim();if(!name){toast('Give the exercise a name');return}const urls=(x.images||[]).slice(0,2).map(p=>FEDB+'exercises/'+encodeURI(p));let img=urls;if(DPV.keepImg&&urls.length){toast('Saving photos…');img=(await Promise.all(urls.map(imgToData))).filter(Boolean)}else if(!DPV.keepImg)img=[];
  const meta={prim:x.primaryMuscles||[],sec:x.secondaryMuscles||[],level:x.level||'',cat:x.category||''};const source={name:'Free Exercise DB',url:'https://github.com/yuhonas/free-exercise-db',license:'Public domain (Unlicense)',id:x.id};
  const instr=DPV.instr.split('\n').map(s=>s.trim()).filter(Boolean);
  if(mode==='merge'){const dup=allEx().find(e=>e.name.toLowerCase()===name.toLowerCase());const tgt=customEx(dup.name);if(tgt){if(!tgt.img||!tgt.img.length)tgt.img=img;tgt.meta=tgt.meta||meta;if(!tgt.instr||tgt.instr.length<2)tgt.instr=instr;tgt.source=tgt.source||source}else{if(img.length&&!MEDIA_L[dup.name.toLowerCase()]&&!ST.photos['ex:'+dup.name.toLowerCase()])ST.photos['ex:'+dup.name.toLowerCase()]=img[0]}if(save()){closeSheet();discRes(true);toast('Merged into '+dup.name)}return}
  if(mode==='separate'){let i=2;while(allEx().some(e=>e.name.toLowerCase()===(name+' ('+i+')').toLowerCase()))i++;name=name+' ('+i+')'}
  ST.customExercises.push({name,muscle:DPV.muscle,equip:DPV.equip||'—',instr:instr.length?instr:['Perform with controlled form through a full range of motion.'],tip:'',img,meta,source,videos:[]});
  if(save()){closeSheet();discRes(true);toast(name+' added. Find it when adding exercises.')}else{ST.customExercises.pop()}}
function urlImportSheet(){openSheet(`<div class="sh-t">Import from a link</div><div class="sh-s">Paste a link to exercise data in JSON (for example a Free Exercise DB entry). Web pages can’t be read automatically; for those, use “Create manually”.</div><label class="lbl">Link</label><input class="inp" id="ui-u" placeholder="https://…/exercise.json" inputmode="url"><button class="btn btn-p btn-w" style="margin-top:14px" onclick="urlImport()">Fetch</button><div id="ui-m" class="small" style="margin-top:10px"></div>`)}
function urlImport(){const u=($('ui-u').value||'').trim();const m=t=>{const e=$('ui-m');if(e)e.textContent=t};if(!/^https?:\/\//i.test(u)){m('Enter a link starting with https://');return}m('Fetching…');fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}).then(o=>{const x=Array.isArray(o)?o[0]:o;if(!x||!x.name){m('That link loaded, but it doesn’t contain an exercise with a name.');return}const fx={name:String(x.name),primaryMuscles:x.primaryMuscles||[],secondaryMuscles:x.secondaryMuscles||[],equipment:x.equipment||'',level:x.level||'',category:x.category||'',instructions:Array.isArray(x.instructions)?x.instructions:(x.instructions?[String(x.instructions)]:[]),images:[]};DLIST=[fx];discPreview(0)}).catch(()=>m('Couldn’t load that link. The site may block apps from reading it, or you may be offline.'))}
/* create / edit your own exercise */
let CE=null;
function editCustomEx(name,seed){const c=name?customEx(name):null;CE={orig:c?c.name:null,name:c?c.name:(seed&&seed.name)||'',muscle:c?c.muscle:'General',equip:c?c.equip:'',instr:c?(c.instr||[]).join('\n'):'',tip:c?c.tip||'':''};openSheet(`<div class="sh-t">${c?'Edit exercise':'Create an exercise'}</div><label class="lbl">Name</label><input class="inp" id="ce-n" value="${H(CE.name)}"><div class="row"><div><label class="lbl">Muscle group</label><select class="inp" id="ce-m">${['Chest','Back','Shoulders','Biceps','Triceps','Legs','Core','Forearms','Full body','Cardio','Mobility','General'].map(m=>`<option ${CE.muscle===m?'selected':''}>${m}</option>`).join('')}</select></div><div><label class="lbl">Equipment</label><input class="inp" id="ce-e" value="${H(CE.equip)}"></div></div><label class="lbl">Instructions (one step per line)</label><textarea class="inp" id="ce-i">${H(CE.instr)}</textarea><label class="lbl">Tip (optional)</label><input class="inp" id="ce-t" value="${H(CE.tip)}"><button class="btn btn-p btn-w" style="margin-top:16px" onclick="saveCustomEx()">Save</button>${c?`<button class="btn btn-d btn-w" style="margin-top:10px" onclick="delCustomEx(${J(c.name)})">${ic('trash',17)}Delete exercise</button>`:''}`)}
function saveCustomEx(){const n=$('ce-n').value.trim();if(!n){toast('Give it a name');return}const clash=allEx().find(e=>e.name.toLowerCase()===n.toLowerCase()&&(!CE.orig||e.name.toLowerCase()!==CE.orig.toLowerCase()));if(clash){toast('“'+clash.name+'” already exists');return}const instr=$('ce-i').value.split('\n').map(s=>s.trim()).filter(Boolean);if(CE.orig){const c=customEx(CE.orig);c.name=n;c.muscle=$('ce-m').value;c.equip=$('ce-e').value.trim()||'—';c.instr=instr.length?instr:c.instr;c.tip=$('ce-t').value.trim();if(n!==CE.orig){Object.values(ST.workoutLog).forEach(r=>r.sections.forEach(s=>s.exs.forEach(e=>{if(e.n===CE.orig)e.n=n})));ST.customRoutines.forEach(p=>p.days.forEach(d=>d.sections.forEach(s=>s.exs.forEach(e=>{if(e.n===CE.orig)e.n=n}))))}}else ST.customExercises.push({name:n,muscle:$('ce-m').value,equip:$('ce-e').value.trim()||'—',instr:instr.length?instr:['Perform with controlled form through a full range of motion.'],tip:$('ce-t').value.trim(),img:[],videos:[]});if(save()){closeSheet();upd();toast('Exercise saved')}}
function delCustomEx(n){const used=Object.values(ST.workoutLog).some(r=>r.sections.some(s=>s.exs.some(e=>e.n===n)));if(!askSync(delCustomEx,arguments,used?'Delete “'+n+'” from your library? Workouts that used it keep their logged sets.':'Delete “'+n+'”?'))return;ST.customExercises=ST.customExercises.filter(e=>e.name!==n);save();closeSheet();closeAllOv();upd();toast('Exercise deleted')}
/* entry points */
function pickerList(){const q=EXP.q.trim().toLowerCase();const l=allEx().filter(e=>(EXP.m==='all'||(EXP.m==='fav'?isFav(e.name):e.muscle===EXP.m))&&(!q||exHay(e).indexOf(q)>=0)).sort((a,b)=>a.name.localeCompare(b.name));let h=l.map(e=>`<button class="pick" onclick="pickEx(${J(e.name)})">${art(exKind(e.muscle),'ex:'+e.name.toLowerCase(),'')}<div class="pick-b"><div class="pick-t">${H(e.name)}</div><div class="pick-s">${H(e.muscle)} · ${H(e.equip)}</div></div><span style="color:var(--coral-text)">${ic('plus',20)}</span></button>`).join('');if(q&&!allEx().some(e=>e.name.toLowerCase()===q))h=`<button class="pick" style="border-style:dashed" onclick="newCustomEx()"><span class="stat-ic" style="width:42px;height:42px;border-radius:10px">${ic('plus',19)}</span><div class="pick-b"><div class="pick-t">Add “${H(EXP.q.trim())}”</div><div class="pick-s">Create a custom exercise</div></div></button>`+h;return h+`<button class="pick" style="border-style:dashed;margin-top:8px" onclick="openDiscover(EXP.q)"><span class="stat-ic" style="width:42px;height:42px;border-radius:10px">${ic('globe',19)}</span><div class="pick-b"><div class="pick-t">Discover more exercises online</div><div class="pick-s">Search 875+ exercises with photos</div></div></button>`}
function searchRes(){const q=SQ.trim().toLowerCase();const disc=`<button class="pick" style="border-style:dashed;margin-top:14px" onclick="openDiscover(SQ)"><span class="stat-ic" style="width:42px;height:42px;border-radius:10px">${ic('globe',19)}</span><div class="pick-b"><div class="pick-t">Discover exercises online</div><div class="pick-s">${q?'Search “'+H(SQ.trim())+'” in 875+ exercises with photos':'Search 875+ exercises with photos and instructions'}</div></div>${ic('chev',16)}</button>`;
  if(!q){const ms=[...new Set(allEx().map(e=>e.muscle))];return disc+`<div class="cap" style="margin:20px 0 10px">Program categories</div><div style="display:flex;flex-wrap:wrap;gap:8px">${CATS.map(k=>`<button class="chip" onclick="PF.cat='${k}';ovClose('o-search');go('programs')">${CAT[k]}</button>`).join('')}</div><div class="cap" style="margin:20px 0 10px">Exercises by muscle</div><div style="display:flex;flex-wrap:wrap;gap:8px">${ms.map(m=>`<button class="chip" onclick="SQ=${J(m)};$('sq').value=SQ;$('sr').innerHTML=searchRes()">${H(m)}</button>`).join('')}</div>`}
  const ps=allProgs().filter(p=>(p.name+' '+(p.desc||'')+' '+(CAT[p.cat]||'')+' '+p.days.map(d=>d.name+' '+(d.sections||[]).map(s=>(s.exs||[]).map(e=>e.n).join(' ')).join(' ')).join(' ')).toLowerCase().indexOf(q)>=0);
  const ex=allEx().filter(e=>(e.name+' '+e.muscle+' '+e.equip).toLowerCase().indexOf(q)>=0).sort((a,b)=>a.name.localeCompare(b.name));
  const wk=Object.keys(ST.workoutLog).filter(k=>ST.workoutLog[k].name.toLowerCase().indexOf(q)>=0).sort().reverse().slice(0,8);
  let h='';
  if(ps.length)h+=`<div class="cap" style="margin-bottom:8px">Programs & routines</div>`+ps.map(p=>`<button class="pick" onclick="openProgram('${p.id}')">${art(progKind(p),'prog:'+p.id,'')}<div class="pick-b"><div class="pick-t">${H(p.name)}</div><div class="pick-s">${H(CAT[p.cat]||'Custom')} · ${H(p.level)} · ${sessionsOf(p)} session${(sessionsOf(p))===1?'':'s'}</div></div>${ic('chev',16)}</button>`).join('');
  if(ex.length)h+=`<div class="cap" style="margin:18px 0 8px">Exercises</div>`+ex.slice(0,60).map(e=>`<button class="pick" onclick="openEx(${J(e.name)})">${art(exKind(e.muscle),'ex:'+e.name.toLowerCase(),'')}<div class="pick-b"><div class="pick-t">${H(e.name)}</div><div class="pick-s">${H(e.muscle)} · ${H(e.equip)}</div></div>${ic('chev',16)}</button>`).join('');
  if(wk.length)h+=`<div class="cap" style="margin:18px 0 8px">On your schedule</div>`+wk.map(k=>`<button class="pick" onclick="selDayGo('${k}')"><span class="dot st-${dayStatus(k)}" style="width:10px;height:10px;margin:0 6px"></span><div class="pick-b"><div class="pick-t">${H(ST.workoutLog[k].name)}</div><div class="pick-s">${relDay(k)} · ${DSL[dayStatus(k)]}</div></div>${ic('chev',16)}</button>`).join('');
  return (h||`<div class="empty">Nothing in your library matches “${H(SQ.trim())}”.</div>`)+disc}
/* media storage overview */
function mediaSheet(){const own=Object.keys(ST.photos).filter(k=>k.indexOf('ex:')===0&&ST.photos[k]!=='none');const imp=ST.customExercises.filter(e=>e.img&&e.img.length);const sz=s=>Math.round((s||'').length*0.75/1024);const tot=own.reduce((a,k)=>a+sz(ST.photos[k]),0)+imp.reduce((a,e)=>a+e.img.reduce((b,i)=>b+(i.indexOf('data:')===0?sz(i):0),0),0)+Object.keys(ST.photos).filter(k=>k.indexOf('prog:')===0).reduce((a,k)=>a+sz(ST.photos[k]),0);
  openSheet(`<div class="sh-t">Photos & videos</div><div class="sh-s">${EX_LIB.filter(x=>defaultOf('ex:'+x.name.toLowerCase())).length} of ${EX_LIB.length} built-in exercises and ${Object.keys(PCOVER).length} programs come with images. They’re part of the app and don’t use your storage. Photos you add use about ${tot} KB.</div><div style="margin-top:14px">${own.length?own.map(k=>`<div class="pick">${art('hypertrophy',k,'')}<div class="pick-b"><div class="pick-t">${H(exInfo(k.slice(3)).name)}</div><div class="pick-s">Your photo · ${sz(ST.photos[k])} KB</div></div><button class="ob" style="color:var(--danger)" onclick="PH=${J(k)};setPhoto('');mediaSheet()" aria-label="Remove">${ic('trash',17)}</button></div>`).join(''):'<div class="empty">You haven’t added any exercise photos.</div>'}${imp.length?`<div class="cap" style="margin:16px 0 8px">Imported exercises with photos</div>`+imp.map(e=>`<div class="pick">${art('hypertrophy','ex:'+e.name.toLowerCase(),'')}<div class="pick-b"><div class="pick-t">${H(e.name)}</div><div class="pick-s">${e.img.some(i=>i.indexOf('data:')===0)?'Saved on device':'Loads when online'}</div></div><button class="ob" style="color:var(--danger)" onclick="customEx(${J(e.name)}).img=[];save();mediaSheet()" aria-label="Remove photos">${ic('trash',17)}</button></div>`).join(''):''}</div><div class="small" style="margin-top:12px">Videos are links, so they use no storage. They play when you’re online.</div><button class="btn btn-s btn-w" style="margin-top:14px" onclick="closeSheet()">Done</button>`)}

/* =====================================================================
   ANIMATION POLISH
   ===================================================================== */
let NAVB=false;
function renderNav(){const nv=$('nav');if(!NAVB){nv.innerHTML='<span class="nav-ind" aria-hidden="true"></span>'+TABS.map(([t,i,l])=>`<button class="nav-b" data-t="${t}" onclick="navTo('${t}')" aria-label="${l}"><span class="nav-i">${ic(i,22)}</span>${l}</button>`).join('');NAVB=true}nv.querySelectorAll('.nav-b').forEach(b=>{const on=b.dataset.t===TAB;b.classList.toggle('active',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});placeInd()}
function placeInd(){const nv=$('nav'),ind=nv&&nv.querySelector('.nav-ind'),b=nv&&nv.querySelector('.nav-b.active');if(!ind||!b)return;requestAnimationFrame(()=>{ind.style.width=b.offsetWidth+'px';ind.style.height=b.offsetHeight+'px';ind.style.transform='translate('+b.offsetLeft+'px,'+b.offsetTop+'px)';ind.classList.add('ready')})}
window.addEventListener('resize',placeInd);
let SHT=null;
function openSheet(html){clearTimeout(SHT);const s=$('sheet');s.classList.remove('closing');$('sheet-p').innerHTML='<div class="grip"></div>'+html;s.classList.add('show');$('sheet-p').scrollTop=0}
function closeSheet(){const s=$('sheet');if(!s.classList.contains('show'))return;s.classList.add('closing');clearTimeout(SHT);SHT=setTimeout(()=>{s.classList.remove('show','closing')},190)}
/* rest timer with a draining bar */
function timerHTML(){const T=ST.timer;if(!T)return'';const l=restLeft(),over=l===0&&!T.paused;const pct=Math.max(0,Math.min(100,l/(T.dur||1)*100));return `<div class="rt ${over?'over':''}" role="timer" aria-live="off"><div style="flex:1;min-width:0"><div class="rt-l">${over?'Rest over':T.paused?'Rest paused':'Rest'}</div><div class="rt-t" id="rt-t">${over?'Next set':fmtSec(l).replace(/^(\d+)s$/,'0:$1').replace(/^0:(\d)$/,'0:0$1')}</div><div class="rt-bar"><i id="rt-p" style="width:${pct}%"></i></div></div><button onclick="restAdj(-15)" aria-label="15 seconds less">−15</button><button onclick="restAdj(15)" aria-label="15 seconds more">+15</button><button onclick="restToggle()" aria-label="${T.paused?'Resume':'Pause'}">${T.paused?ic('play',16,'fill'):ic('pause',16)}</button><button onclick="restSkip()" aria-label="${over?'Dismiss':'Skip rest'}">${over?ic('x',16):'Skip'}</button></div>`}

function ring(pct,size,stroke,fg,bg,fs){const r=(size-stroke)/2,c=2*Math.PI*r,off=pct==null?c:c*(1-Math.min(100,pct)/100);return `<div class="ring" style="width:${size}px;height:${size}px" role="img" aria-label="${pct==null?'No score yet':pct+' percent'}"><svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${bg}" stroke-width="${stroke}"/>${pct?`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${fg}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}" style="--c:${c.toFixed(2)}"/>`:''}</svg><div class="ring-v"${fs?` style="font-size:${fs}px"`:''}>${pct==null?'—':pct+'%'}</div></div>`}

/* offline: cache app + images (only when served over http/https, e.g. GitHub Pages) */
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
