
/* =====================================================================
   PHASE 3 DATA (p3data.js) — load after l.js
   - estWorkoutMin(sections, opts): duration from your own history, else defaults by tracking type
   - WK_LIB: every built-in program day + curated single workouts, with derived metadata
   - wkTags / wkFilter / wkFeasible helpers for the workout library shelves
   ===================================================================== */

/* ---------- duration estimate ---------- */
const P3_DEF_WORK={weight:40,assist:40,bw:35,time:30,mobility:30,interval:30,dist:120};
const P3_DEF_REST={time:30,mobility:15,interval:60};
const P3_TRANS=60;/* moving between exercises */
const P3_MIN_SAMPLES=3;
/* per-exercise history index: {name:{work:[sec],rest:[sec],cardio:[sec]}} */
function p3HistIndex(){const idx={};if(!ST||!ST.workoutLog)return idx;const P=v=>typeof v==='number'?v:(v?Date.parse(v):NaN);
  Object.keys(ST.workoutLog).forEach(k=>{const r=ST.workoutLog[k];(r.sections||[]).forEach(sec=>(sec.exs||[]).forEach(e=>{if(!e||!e.n)return;const n=String(e.n).toLowerCase().trim();const h=idx[n]||(idx[n]={work:[],rest:[],cardio:[]});
    if(typeof isCardio==='function'&&isCardio(e)){const t=(e.sets||[]).filter(s=>s.done&&s.sec>0).reduce((a,s)=>a+s.sec,0);if(t>=60)h.cardio.push(t);return}
    (e.sets||[]).forEach(s=>{if(!s.done)return;let w=null;if((e.mode==='time'||e.mode==='mobility'||e.mode==='interval')&&s.sec>0)w=s.sec;else{const at=P(s.at);if(s.st&&isFinite(at)&&at>s.st)w=(at-s.st)/1000}
      if(w!=null&&w>=3&&w<=900)h.work.push(w);
      const R=s.rest;if(R&&typeof R==='object'&&isFinite(+R.start)&&isFinite(+R.end)&&!R.corrected){let v=(R.sched||0)+(R.ext||0);if(!(v>0))v=(R.end-R.start)/1000;if(v>=5&&v<=900)h.rest.push(v)}})}))});
  return idx}
const p3avg=a=>{const b=a.slice().sort((x,y)=>x-y);if(b.length>=6){const c=Math.floor(b.length*0.1);return b.slice(c,b.length-c).reduce((x,y)=>x+y,0)/(b.length-2*c)}return b.reduce((x,y)=>x+y,0)/b.length};
/* prescription parsing beyond setsOf/targetOf: minutes ranges, "/side", "8×30s hard / 90s easy", "5×250m" */
function p3Presc(s){const sc=String(s||'');const o={sets:setsOf(sc),min:null,sec:null,km:null,side:/\/\s*(side|leg|arm)\b/i.test(sc),restSec:null};
  const mm=sc.match(/(\d+(?:\.\d+)?)\s*(?:[–-]\s*(\d+(?:\.\d+)?))?\s*min/i);if(mm)o.min=mm[2]?(+mm[1]+ +mm[2])/2:+mm[1];
  const ss=sc.match(/[×x]\s*(\d+)\s*(?:[–-]\s*\d+)?\s*s\b/i)||sc.match(/^\s*(\d+)\s*s\b/i);if(ss)o.sec=+ss[1];
  const dm=sc.match(/(\d+(?:\.\d+)?)\s*(km|m)\b/i);if(dm&&!mm)o.km=dm[2].toLowerCase()==='km'?+dm[1]:+dm[1]/1000;
  const rs=sc.match(/\/\s*(\d+)\s*(s|sec|min)\b[^/]*$/i);if(rs&&o.sets)o.restSec=+rs[1]*(/min/i.test(rs[2])?60:1);
  return o}
/* sections: [{exs:[{n,s,mode?,rest?}]}] (program day or workout record). opts: {idx, trans}
   → {min, src:'history'|'estimate', sec, ex:[{n,sec,src}]} */
function estWorkoutMin(sections,opts){opts=opts||{};const idx=opts.idx||p3HistIndex();const trans=opts.trans!=null?opts.trans:P3_TRANS;let tot=0,hist=0,n=0;const ex=[];
  (sections||[]).forEach(sec=>(sec.exs||[]).forEach(e=>{if(!e||!e.n)return;const name=String(e.n);const k=name.toLowerCase().trim();const h=idx[k]||{work:[],rest:[],cardio:[]};
    const mode=e.mode||defMode(name,e.s||'');const p=p3Presc(e.s);let t=0,src='estimate';
    if(['tread','level','cycle'].indexOf(mode)>=0||(mode==='dist'&&!p.sets)){
      if(p.sets&&(p.min||p.sec)){const w=p.min?p.min*60:p.sec;t=p.sets*w+Math.max(0,p.sets-1)*(p.restSec!=null?p.restSec:60)}
      else if(p.min)t=p.min*60;else if(h.cardio.length>=P3_MIN_SAMPLES){t=p3avg(h.cardio);src='history'}else if(p.km)t=p.km*300;else t=20*60}
    else{const sets=p.sets||(mode==='time'||mode==='mobility'||mode==='dist'?1:mode==='interval'?5:3);const side=p.side?2:1;
      let w;if(mode==='dist'&&p.km)w=p.km*300;else if((mode==='time'||mode==='mobility'||mode==='interval')&&(p.sec||p.min))w=p.sec||p.min*60;
      else if(h.work.length>=P3_MIN_SAMPLES){w=p3avg(h.work);src='history'}else w=P3_DEF_WORK[mode]||40;
      if(p.min&&sets&&mode!=='time'&&mode!=='mobility'&&mode!=='interval')w=p.min*60;
      let rest;if(p.restSec!=null)rest=p.restSec;else if(e.rest)rest=e.rest;else if(h.rest.length>=P3_MIN_SAMPLES){rest=p3avg(h.rest);src='history'}
      else rest=P3_DEF_REST[mode]!=null?P3_DEF_REST[mode]:(typeof exRestFor==='function'?exRestFor({n:name}):90);
      t=sets*w*side+Math.max(0,sets*side-1)*rest}
    if(n>0)t+=trans;n++;tot+=t;if(src==='history')hist+=t;ex.push({n:name,sec:Math.round(t),src})}));
  /* whole-workout history wins: ≥2 finished sessions of the same workout (same wk id / program day, or ≥80% same exercises)
     with a reliable duration (startedAt→endedAt or timeIn→timeOut, 10–240 min) → their median */
  const W=p3SameWorkoutMins(sections,opts,idx);if(W.length>=2){const m=W.slice().sort((a,b)=>a-b),h=m.length>>1,med=m.length%2?m[h]:(m[h-1]+m[h])/2;
    return{min:Math.round(med),src:'history',sec:Math.round(med*60),ex,basis:'workout',n:W.length}}
  const min=tot?Math.max(5,Math.round(tot/60)):0;return{min,src:tot&&hist/tot>=0.5?'history':'estimate',sec:Math.round(tot),ex}}
/* finished sessions with whole-workout durations, cached on the history index; opts: {wk, planId, dayIdx, exclude:key} */
function p3WorkoutSessions(idx){if(idx&&idx.__s)return idx.__s;const out=[];const P=v=>v?Date.parse(v):NaN;
  if(ST&&ST.workoutLog)Object.keys(ST.workoutLog).forEach(k=>{const r=ST.workoutLog[k];if(!r||!r.completed)return;let m=null;const a=P(r.startedAt),b=P(r.endedAt);
    if(isFinite(a)&&isFinite(b)&&b>a)m=(b-a)/60000;else if(r.timeIn&&r.timeOut&&typeof durMins==='function')m=durMins(r.timeIn,r.timeOut);
    if(!(m>=10&&m<=240))return;const names=new Set();(r.sections||[]).forEach(s=>(s.exs||[]).forEach(e=>e&&e.n&&names.add(String(e.n).toLowerCase().trim())));
    out.push({k,min:m,wk:r.wk||null,planId:r.planId||null,dayIdx:r.dayIdx!=null?r.dayIdx:null,names})});
  if(idx&&typeof idx==='object')try{Object.defineProperty(idx,'__s',{value:out,enumerable:false,configurable:true})}catch(_){}return out}
function p3SameWorkoutMins(sections,opts,idx){const want=new Set();(sections||[]).forEach(s=>(s.exs||[]).forEach(e=>e&&e.n&&want.add(String(e.n).toLowerCase().trim())));
  return p3WorkoutSessions(idx).filter(x=>{if(opts.exclude&&x.k===opts.exclude)return false;if(opts.wk&&x.wk===opts.wk)return true;if(opts.planId&&x.planId===opts.planId&&opts.dayIdx!=null&&x.dayIdx===opts.dayIdx)return true;
    if(!want.size||!x.names.size)return false;let c=0;want.forEach(n=>{if(x.names.has(n))c++});return c/Math.max(want.size,x.names.size)>=0.8}).map(x=>x.min)}

/* ---------- curated single workouts (fill library gaps) ---------- */
const WK_CURATED=[
 {id:'w_db_full',name:'Dumbbell full body',goal:'muscle',level:'Beginner',type:'full',desc:'A complete session with just dumbbells and a bench.',sections:[{label:'Main',exs:[{n:'Goblet squat',s:'3×10–12'},{n:'DB chest press',s:'3×8–12'},{n:'DB row',s:'3×10/side'},{n:'DB Romanian deadlift',s:'3×10–12'},{n:'Dumbbell shoulder press',s:'3×8–10'}]},{label:'Finish',exs:[{n:'Dumbbell reverse lunge',s:'2×10/leg'},{n:'Plank',s:'3×30s'}]}]},
 {id:'w_bw_express',name:'20-min bodyweight express',goal:'conditioning',level:'Beginner',type:'full',desc:'No equipment, no excuses: a quick full-body circuit.',sections:[{label:'Circuit',exs:[{n:'Bodyweight squat',s:'3×15'},{n:'Push-ups',s:'3×8–12'},{n:'Glute bridge',s:'3×15'},{n:'Superman',s:'3×12'},{n:'Mountain climber',s:'3×30s'},{n:'Plank',s:'2×40s'}]}]},
 {id:'w_db_upper',name:'Upper body dumbbell',goal:'muscle',level:'Beginner',type:'upper',desc:'Chest, back, shoulders and arms with a pair of dumbbells.',sections:[{label:'Press & pull',exs:[{n:'DB chest press',s:'4×8–12'},{n:'DB row',s:'4×10/side'},{n:'Dumbbell shoulder press',s:'3×8–10'},{n:'Incline dumbbell fly',s:'3×12'}]},{label:'Shoulders & arms',exs:[{n:'Lateral raises',s:'3×12–15'},{n:'DB curl',s:'3×10–12'},{n:'Dumbbell triceps kickback',s:'3×12'}]}]},
 {id:'w_glute_ham',name:'Glutes & hamstrings',goal:'muscle',level:'Intermediate',type:'lower',desc:'Posterior-chain day: hinge, thrust and curl.',sections:[{label:'Main',exs:[{n:'Hip thrust',s:'4×8–10'},{n:'Romanian deadlift',s:'3×8'},{n:'Bulgarian split squat',s:'3×8/leg'}]},{label:'Accessories',exs:[{n:'Leg curl',s:'3×10–12'},{n:'Cable glute kickback',s:'2×12/leg'},{n:'Back extension',s:'2×12–15'}]}]},
 {id:'w_arms',name:'Arms',goal:'muscle',level:'Intermediate',type:'upper',desc:'Biceps and triceps supersets for a focused arm day.',sections:[{label:'Pair 1',exs:[{n:'EZ-bar curl',s:'3×8–12'},{n:'Rope triceps pushdown',s:'3×10–12'}]},{label:'Pair 2',exs:[{n:'Incline dumbbell curl',s:'3×10'},{n:'Cable overhead triceps extension',s:'3×12'}]},{label:'Finisher',exs:[{n:'Hammer curl',s:'2×12'},{n:'Bench dips',s:'2×12–15'}]}]},
 {id:'w_core15',name:'Core 15',goal:'core',level:'Beginner',type:'core',desc:'Fifteen minutes of anti-extension, anti-rotation and flexion work.',sections:[{label:'Core',exs:[{n:'Dead bug',s:'3×10/side'},{n:'Reverse crunch',s:'3×12'},{n:'Side plank',s:'2×30s/side'},{n:'Bird dog',s:'2×8/side'},{n:'Plank',s:'2×45s'}]}]},
 {id:'w_mob_reset',name:'Mobility reset',goal:'mobility',level:'Beginner',type:'mobility',desc:'Loosen hips, spine and shoulders after a long day of sitting.',sections:[{label:'Flow',exs:[{n:'Cat-cow',s:'2×45s'},{n:"World's greatest stretch",s:'2×45s/side'},{n:'Hip flexor stretch',s:'2×45s/side'},{n:'Thoracic rotation',s:'2×45s/side'},{n:'90/90 hamstring stretch',s:'2×45s/side'},{n:"Child's pose",s:'2×60s'}]}]},
 {id:'w_zone2',name:'Zone 2 cardio',goal:'cardio',level:'Beginner',type:'cardio',desc:'Steady, conversational-pace cardio that builds your aerobic base.',sections:[{label:'Cardio',exs:[{n:'Incline walk',s:'40 min'}]}]},
 {id:'w_kb_full',name:'Kettlebell full body',goal:'conditioning',level:'Intermediate',type:'full',desc:'Swings, squats, presses and carries with one kettlebell.',sections:[{label:'Power',exs:[{n:'Kettlebell swing',s:'5×15'}]},{label:'Strength',exs:[{n:'Goblet squat',s:'3×10'},{n:'Kettlebell row',s:'3×10/side'},{n:'Kettlebell push press',s:'3×8/side'},{n:'Turkish get-up',s:'3×2/side'}]},{label:'Carry',exs:[{n:'Farmer walk',s:'3×40s'}]}]},
 {id:'w_band_total',name:'Resistance band total body',goal:'muscle',level:'Beginner',type:'full',desc:'A full workout with a set of bands: great for home or travel.',sections:[{label:'Bands',exs:[{n:'Band squat',s:'3×15'},{n:'Band chest fly',s:'3×15'},{n:'Band pull-apart',s:'3×15'},{n:'Band shoulder press',s:'3×12'},{n:'Band good morning',s:'3×12'},{n:'Band lateral raise',s:'2×15'},{n:'Pallof press',s:'3×10/side'}]}]},
 {id:'w_hiit20',name:'HIIT conditioning 20',goal:'conditioning',level:'Intermediate',type:'cardio',desc:'Short, hard bodyweight intervals to get your heart rate up.',sections:[{label:'Intervals',exs:[{n:'Jumping jacks',s:'3×40s'},{n:'Burpee',s:'3×10'},{n:'Jump squat',s:'3×12'},{n:'Mountain climber',s:'3×30s'},{n:'High knees',s:'3×30s'}]}]},
 {id:'w_machine_legs',name:'Machine legs',goal:'muscle',level:'Beginner',type:'legs',desc:'Quads, hamstrings, adductors and calves using gym machines only.',sections:[{label:'Main',exs:[{n:'Leg press',s:'4×10–12'},{n:'Leg extension',s:'3×12–15'},{n:'Seated leg curl',s:'3×10–12'}]},{label:'Accessories',exs:[{n:'Adductor machine',s:'2×15'},{n:'Seated calf raise',s:'3×12–15'}]}]},
 {id:'w_chest_shoulders',name:'Chest & shoulders',goal:'muscle',level:'Intermediate',type:'push',desc:'A gym push day built around presses, flyes and raises.',sections:[{label:'Press',exs:[{n:'Incline dumbbell press',s:'4×8–10'},{n:'Machine shoulder press',s:'3×10'},{n:'Dips',s:'3×8–12'}]},{label:'Isolation',exs:[{n:'Cable crossover',s:'3×12–15'},{n:'Cable lateral raise',s:'3×12/side'},{n:'Rope triceps pushdown',s:'3×12'}]}]},
 {id:'w_back_biceps',name:'Back & biceps',goal:'muscle',level:'Intermediate',type:'pull',desc:'Vertical and horizontal pulls plus curls.',sections:[{label:'Pull',exs:[{n:'Pull-ups',s:'4×6–10'},{n:'Chest-supported dumbbell row',s:'3×10'},{n:'Close-grip pulldown',s:'3×10–12'},{n:'Face pull',s:'3×15'}]},{label:'Biceps',exs:[{n:'Cable curl',s:'3×12'},{n:'Hammer curl',s:'2×12'}]}]},
 {id:'w_warmup',name:'Pre-lift warm-up',goal:'mobility',level:'Beginner',type:'mobility',desc:'Eight minutes of dynamic moves before you lift.',sections:[{label:'Warm-up',exs:[{n:'Arm circles',s:'1×30s'},{n:'Hip circles',s:'1×30s'},{n:'Front leg swings',s:'1×30s/side'},{n:'Lateral leg swings',s:'1×30s/side'},{n:'Inchworm',s:'1×6'},{n:'Groiner',s:'1×8'},{n:'Bodyweight squat',s:'1×15'}]}]},
 {id:'w_post_stretch',name:'Post-workout stretch',goal:'mobility',level:'Beginner',type:'mobility',desc:'A ten-minute cool-down for the whole body.',sections:[{label:'Stretch',exs:[{n:'Standing quad stretch',s:'1×30s/side'},{n:'Hamstring stretch',s:'1×30s/side'},{n:'Lying glute stretch',s:'1×30s/side'},{n:'Cross-body shoulder stretch',s:'1×30s/side'},{n:'Overhead triceps stretch',s:'1×30s/side'},{n:"Child's pose",s:'1×60s'}]}]},
 {id:'w_run_walk',name:'Beginner run/walk',goal:'cardio',level:'Beginner',type:'cardio',desc:'Warm up walking, then an easy run you can talk through.',sections:[{label:'Warm-up',exs:[{n:'Outdoor walk',s:'5 min'}]},{label:'Run',exs:[{n:'Easy run',s:'20 min'}]}]}
];

/* ---------- metadata ---------- */
const WK_GOAL={strength:'strength',hypertrophy:'muscle',functional:'conditioning',cardio:'cardio',mobility:'mobility',core:'core',calisthenics:'calisthenics',endurance:'endurance',yours:'muscle'};
const WK_TAGN={'full-body':'Full body',push:'Push',pull:'Pull',legs:'Legs',upper:'Upper body',lower:'Lower body',home:'Home',gym:'Gym','dumbbell':'Dumbbell only',bodyweight:'Bodyweight',cardio:'Cardio',mobility:'Mobility',express:'Express (under 30 min)'};
const WK_TAG_ORDER=['express','full-body','push','pull','legs','upper','lower','home','gym','dumbbell','bodyweight','cardio','mobility'];
const P3_HOME_EQ=['barbell','dumbbell','kettlebell','bench','rack','pullup','dip','band','jumprope','box','abwheel'];
const P3_GYM_EQ=['barbell','rack','cable','machines','treadmill','bike','rower'];
function wkFeasible(w,have){return w.exs.every(n=>typeof exFeasible!=='function'||exFeasible(n,have))}
function wkMeta(w,idx){const exs=[];w.sections.forEach(s=>(s.exs||[]).forEach(e=>{if(e&&e.n)exs.push(e)}));w.exs=exs.map(e=>e.n);
  const mus={};let sets=0,rest=0,cardioSec=0,mobN=0;const eqs=new Set(),req=new Set();
  exs.forEach(e=>{const info=exInfo(e.n),mode=defMode(e.n,e.s||''),p=p3Presc(e.s);const ns=['tread','level','cycle'].indexOf(mode)>=0?0:(p.sets||(mode==='time'||mode==='mobility'||mode==='dist'?1:mode==='interval'?5:3))*(p.side?2:1);
    if(info.muscle==='Mobility'||mode==='mobility')mobN++;if(['tread','level','cycle','dist'].indexOf(mode)>=0||info.muscle==='Cardio')cardioSec+=(p.min||20)*60;
    if(mode!=='mobility'&&info.muscle!=='Mobility'&&ns){sets+=ns;const r=p.restSec!=null?p.restSec:(P3_DEF_REST[mode]!=null?P3_DEF_REST[mode]:(typeof exRestFor==='function'?exRestFor({n:e.n}):90));rest+=Math.max(0,ns-1)*r}
    const m=exMuscles(e.n);(m.prim||[]).forEach(x=>mus[x]=(mus[x]||0)+(ns||1));(m.sec||[]).forEach(x=>mus[x]=(mus[x]||0)+(ns||1)*0.5);
    if(info.equip&&info.equip!=='—'&&info.equip!=='None'&&info.equip!=='Any')eqs.add(info.equip);const q=(typeof exReq==='function'&&exReq(e.n))||[];q.forEach(g=>g[0]&&req.add(g[0]))});
  const tot=Object.values(mus).reduce((a,b)=>a+b,0)||1;const muscles=Object.keys(mus).sort((a,b)=>mus[b]-mus[a]);
  w.muscles=muscles;w.musShare=Object.fromEntries(muscles.map(m=>[m,Math.round(mus[m]/tot*100)/100]));
  w.equip=[...eqs];w.req=[...req];w.exCount=exs.length;w.sets=sets;w.restSec=Math.round(rest);
  const est=estWorkoutMin(w.sections,{idx,wk:w.id,planId:w.prog,dayIdx:w.dayIdx});w.min=est.min;w.minSrc=est.src;
  const t=new Set();const ty=w.type;const UP=['Chest','Back','Shoulders','Biceps','Triceps'],LO=['Quads','Hamstrings','Glutes','Calves','Hips'];
  const hasUp=muscles.some(m=>UP.indexOf(m)>=0&&w.musShare[m]>=0.08),hasLo=muscles.some(m=>LO.indexOf(m)>=0&&w.musShare[m]>=0.08);
  if(ty==='full'||(hasUp&&hasLo&&ty!=='cardio'&&ty!=='mobility'))t.add('full-body');
  if(ty==='push'||ty==='pull'||ty==='legs'||ty==='upper'||ty==='lower')t.add(ty);
  const isCar=ty==='cardio'||cardioSec>=w.min*60*0.5,isMob=ty==='mobility'||mobN>=Math.max(1,exs.length*0.6);if(isCar)t.add('cardio');if(isMob)t.add('mobility');
  if(wkFeasible(w,[]))t.add('bodyweight');else if(wkFeasible(w,['dumbbell','bench'])&&w.req.indexOf('dumbbell')>=0)t.add('dumbbell');
  if(wkFeasible(w,P3_HOME_EQ))t.add('home');if(w.req.some(x=>P3_GYM_EQ.indexOf(x)>=0)||!wkFeasible(w,P3_HOME_EQ))t.add('gym');
  if(w.min&&w.min<30)t.add('express');
  muscles.forEach(m=>{if(w.musShare[m]>=0.2&&!isMob)t.add('muscle:'+m)});
  w.tags=[...t];return w}
function wkBuild(){const idx=p3HistIndex();const out=[];
  const fromProg=(p,own)=>(p.days||[]).forEach((d,i)=>{if(!d.sections||!d.sections.some(s=>(s.exs||[]).length))return;if(d.type==='rest'&&!d.sections.some(s=>s.exs.some(e=>e.n!=='Cardio')))return;
    out.push(wkMeta({id:(p.id)+':'+i,src:'program',prog:p.id,progName:p.name,dayIdx:i,name:d.name,type:d.type,goal:WK_GOAL[p.cat]||'muscle',level:p.level||'Intermediate',desc:p.desc||'',sections:d.sections},idx))});
  (typeof PROGRAMS!=='undefined'?PROGRAMS:[]).forEach(p=>fromProg(p));
  if(typeof PLANS!=='undefined')Object.keys(PLANS).forEach(k=>fromProg(Object.assign({id:k,cat:'yours',level:'Intermediate'},PLANS[k])));
  const have=new Set(EX_LIB.map(e=>e.name.toLowerCase()));
  WK_CURATED.forEach(c=>{const w=JSON.parse(JSON.stringify(c));w.sections.forEach(s=>s.exs=s.exs.filter(e=>{const ok=have.has(e.n.toLowerCase());if(!ok&&typeof console!=='undefined')console.warn('WK_LIB: missing exercise',e.n);return ok}));w.src='curated';out.push(wkMeta(w,idx))});
  return out}
const WK_LIB=[];
/* (re)compute — minutes use your history, so it runs again after your data loads */
function wkRefresh(){try{const a=wkBuild();WK_LIB.length=0;a.forEach(w=>WK_LIB.push(w))}catch(e){if(typeof console!=='undefined')console.error('WK_LIB',e)}return WK_LIB}
/* shelves: [{tag,label,n}] for tags with at least `min` workouts (default 1), in display order, then per-muscle */
function wkTags(list,min){list=list||WK_LIB;min=min||1;const c={};list.forEach(w=>w.tags.forEach(t=>c[t]=(c[t]||0)+1));
  const base=WK_TAG_ORDER.filter(t=>c[t]>=min).map(t=>({tag:t,label:WK_TAGN[t],n:c[t]}));
  const mus=(typeof REGIONS!=='undefined'?REGIONS:[]).filter(m=>c['muscle:'+m]>=min).map(m=>({tag:'muscle:'+m,label:m,n:c['muscle:'+m]}));return base.concat(mus)}
/* o: {tag, tags:[all], muscle, have:[equipment ids], maxMin, level, goal, src:'program'|'curated', q} */
function wkFilter(o,list){o=o||{};list=list||WK_LIB;const q=String(o.q||'').toLowerCase().trim();
  return list.filter(w=>{if(o.tag&&w.tags.indexOf(o.tag)<0)return false;if(o.tags&&!o.tags.every(t=>w.tags.indexOf(t)>=0))return false;
    if(o.muscle&&w.muscles.slice(0,3).indexOf(o.muscle)<0)return false;if(o.have&&!wkFeasible(w,o.have))return false;if(o.maxMin&&w.min>o.maxMin)return false;
    if(o.level&&w.level!==o.level)return false;if(o.goal&&w.goal!==o.goal)return false;if(o.src&&w.src!==o.src)return false;
    if(q&&(w.name+' '+(w.progName||'')+' '+w.exs.join(' ')+' '+w.tags.join(' ')).toLowerCase().indexOf(q)<0)return false;return true})}
/* a WK_LIB item → a workout record (same shape as recFromDay) */
function wkRecord(w){return{id:uid('s'),planId:w.prog||null,dayIdx:w.dayIdx!=null?w.dayIdx:null,wk:w.id,name:w.name,type:w.type,level:w.level||'',cat:w.goal||'',sections:w.sections.map(s=>({label:s.label,exs:s.exs.map(e=>newEx(e.n,e.s))})),timeIn:'',timeOut:'',completed:false,started:false,note:''}}
wkRefresh();
const _p3Load=load;load=function(){const r=_p3Load.apply(this,arguments);wkRefresh();return r};
