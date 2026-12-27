/* ================= ADAPTIVE TRACKING (round 1) =================
   Every exercise has a tracking type (how it is measured) that is separate from its muscle group.
   Cardio machines log timestamped segments (speed / incline / level / cadence / watts) in e.sets,
   one row per segment, so a session keeps every change instead of only the final settings. */

Object.assign(MODES,{
  tread:'Speed & incline (treadmill)',
  level:'Resistance & level (stair, elliptical)',
  cycle:'Power & cadence (bike, rower)',
  interval:'Intervals & rounds',
  mobility:'Mobility & flexibility'
});
const MODE_ORDER=['weight','bw','assist','time','dist','tread','level','cycle','interval','mobility'];
const CARDIO_LIVE=['tread','level','cycle','dist'];
const _CPK=new Map();
function isCardio(e){if(!e)return false;if(e.mode==='tread'||e.mode==='level'||e.mode==='cycle')return true;if(e.mode!=='dist')return false;const k=cProfKeyC(e.n);return k==='run'||k==='swim'}
function cProfKeyC(n){if(!_CPK.has(n))_CPK.set(n,cProfKey(n));return _CPK.get(n)}

/* machine profile from the exercise name and library equipment; separate from muscle */
const CPROF={
  treadmill:{n:'Treadmill',mode:'tread',set:['spd','inc'],x:['hr']},
  stair:{n:'Stair climber',mode:'level',set:['lvl'],x:['steps','floors','hr']},
  elliptical:{n:'Elliptical',mode:'level',set:['lvl','inc'],x:['dist','rpm','eff','hr']},
  bike:{n:'Stationary bike',mode:'cycle',set:['lvl','rpm','watt'],x:['dist','eff','hr']},
  rower:{n:'Rowing machine',mode:'cycle',set:['spm','watt','lvl'],x:['dist','eff','hr']},
  run:{n:'Run / walk',mode:'dist',set:[],x:['dist','elev','hr']},
  swim:{n:'Swimming',mode:'dist',set:[],x:['dist','laps','pool','stroke','eff']},
  rope:{n:'Jump rope',mode:'interval'},
  mobility:{n:'Mobility',mode:'mobility'},
  generic:{n:'Cardio machine',mode:'level',set:['lvl'],x:['dist','eff','hr']}
};
function cProfKey(name){const n=String(name||'').toLowerCase();const info=exInfo(name);const eq=String(info.equip||'').toLowerCase();
  if(/treadmill|incline walk/.test(n)||eq==='treadmill')return'treadmill';
  if(/stair|step ?mill|stepper/.test(n))return'stair';
  if(/elliptical|cross.?trainer|arc trainer/.test(n))return'elliptical';
  if(/rowing machine|rower|\berg\b|ergometer|indoor row/.test(n))return'rower';
  if(/\bbike\b|cycl|spin|assault|air bike/.test(n)||eq==='bike')return'bike';
  if(/swim|freestyle|breaststroke|backstroke|butterfly stroke/.test(n))return'swim';
  if(/jump rope|skipping|rope jump/.test(n))return'rope';
  if(/\brun\b|running|jog|sprint|\bwalk\b|walking|hike|hiking/.test(n)&&!/lunge|farmer|plank|walkout/.test(n))return'run';
  if(n==='cardio'||(info.muscle==='Cardio'&&!/\bjump/.test(n)))return'generic';
  if(info.muscle==='Mobility'||/stretch|mobility|yoga|foam roll|cat-cow|child's pose|pigeon|thoracic rotation/.test(n))return'mobility';
  return null}
function cProf(e){return CPROF[cProfKey(e.n)]||(e.mode==='tread'?CPROF.treadmill:e.mode==='cycle'?CPROF.bike:e.mode==='level'?CPROF.stair:e.mode==='dist'?CPROF.run:null)}

/* default tracking type: the machine profile first, then the old rules */
function defMode(name,s){const p=CPROF[cProfKey(name)];if(p)return p.mode;const sc=String(s||'');const info=exInfo(name);
  if(info.muscle==='Cardio')return'level';
  if(/\d\s*m\b/i.test(sc)&&!/min/i.test(sc))return'dist';if(/\d\s*(s|sec|min)\b|\d+s\b|\d+s\//i.test(sc))return'time';if(info.equip==='Bodyweight')return'bw';return'weight'}
function fieldsFor(m){return({weight:['w','r'],assist:['w','r'],bw:['r','w'],time:['sec'],dist:['dist','min'],interval:['sec','r'],mobility:['sec','r'],tread:['min'],level:['min'],cycle:['min']})[m]||['w','r']}
function fLabel(f,m,u=unit()){if(f==='w')return m==='assist'?'−'+u:m==='bw'?'+'+u:u;if(f==='r')return m==='interval'?'jumps':'reps';if(f==='sec')return m==='interval'?'work s':'sec';if(f==='min')return'min';return dunit()}
function planSets(e){if(isCardio(e))return[];const n=setsOf(e.s)||((e.mode==='time'||e.mode==='dist'||e.mode==='mobility')?1:e.mode==='interval'?5:3);const a=[];for(let i=0;i<Math.min(n,12);i++)a.push(blankSet(e));return a}

/* ---- units ---- */
const spdU=()=>dunit()==='mi'?'mph':'km/h';
const spdDisp=kmh=>kmh==null?null:Math.round((dunit()==='mi'?kmh*KM_MI:kmh)*10)/10;
const spdFrom=v=>{const n=num(v);if(n==null||n<0)return null;return Math.round((dunit()==='mi'?n/KM_MI:n)*1000)/1000};
const SFL={spd:()=>'Speed',inc:()=>'Incline',lvl:()=>'Level',rpm:()=>'Cadence',spm:()=>'Stroke rate',watt:()=>'Power'};
const SFU={spd:()=>spdU(),inc:()=>'%',lvl:()=>'',rpm:()=>'rpm',spm:()=>'spm',watt:()=>'W'};
const SFSTEP={spd:0.1,inc:0.5,lvl:1,rpm:5,spm:1,watt:5};
const SFMAX={spd:30,inc:40,lvl:30,rpm:200,spm:60,watt:1500};
function sfGet(o,f){if(!o||o[f]==null)return null;return f==='spd'?spdDisp(o[f]):o[f]}
function sfFmt(o,f){const v=sfGet(o,f);if(v==null)return'';const u=SFU[f]();return f==='lvl'?'L'+v:v+(u==='%'?'%':' '+u)}

/* ---- live cardio timer ---- */
function liveSec(e){const L=e.live;if(!L)return 0;return Math.max(0,(L.acc||0)+(L.on&&L.t0?(Date.now()-L.t0)/1000:0))}
function cTotalSec(e){return (e.sets||[]).filter(s=>s.done).reduce((a,s)=>a+(s.sec||0),0)+liveSec(e)}
function cSegDist(s,e){if(s.dist!=null)return s.dist;if(e.mode==='tread'&&s.spd>0&&s.sec>0)return s.spd*s.sec/3600;return null}
function cDist(e){if(e.cx&&e.cx.dist!=null)return e.cx.dist;let d=0,any=false;(e.sets||[]).forEach(s=>{if(!s.done)return;const x=cSegDist(s,e);if(x!=null){d+=x;any=true}});
  if(e.live&&e.live.set&&e.mode==='tread'&&e.live.set.spd>0){d+=e.live.set.spd*liveSec(e)/3600;any=true}return any?d:null}
function cAvgSpd(e){const d=cDist(e),t=cTotalSec(e);return d!=null&&t>0?d/(t/3600):null}
function paceTxt(kmh){if(!(kmh>0))return'';const per=dunit()==='mi'?60/(kmh*KM_MI):60/kmh;const m=Math.floor(per),s=Math.round((per-m)*60);return `${m}:${String(s===60?0:s).padStart(2,'0')}/${dunit()}`}
function pace500(e){const d=cDist(e),t=cTotalSec(e);if(!(d>0&&t>0))return'';const p=t/(d*2);const m=Math.floor(p/60),s=Math.round(p%60);return `${m}:${String(s).padStart(2,'0')}/500m`}
function gcx(k,si,ei){const e=gx(k,si,ei);if(!e.cx)e.cx={};return e}
function cStart(k,si,ei){const r=ST.workoutLog[k],e=gx(k,si,ei);r.started=true;if(!r.startedAt&&!r.timeIn)r.startedAt=new Date().toISOString();
  if(!e.live)e.live={on:false,t0:null,acc:0,set:lastSettings(e,k)};const L=e.live;if(!L.on){const now=Date.now();cResumeMark(L,now);L.on=true;L.t0=now}e.cdone=false;save();upd()}
/* real timing of live segments: L.st = segment start (ms), L.pz = [{a,b}] pauses inside it, L.pa = open pause start.
   Old live objects without L.st get an estimated start (L.stEst) so their time stays honest. */
function cResumeMark(L,now){if(L.pa){(L.pz=L.pz||[]).push({a:L.pa,b:now});L.pa=null}if(!L.st){L.st=now-Math.round((L.acc||0)*1000);if(L.acc>0)L.stEst=1}}
function cPause(k,si,ei){const e=gx(k,si,ei),L=e.live;if(!L||!L.on)return;L.acc=liveSec(e);L.on=false;L.t0=null;L.pa=Date.now();save();upd()}
function cCloseSeg(e){const L=e.live;if(!L)return;const now=Date.now();const end=(!L.on&&L.pa)?L.pa:now;const sec=Math.round(liveSec(e));
  if(sec>=1){const s=Object.assign(blankSet(e),{sec,done:true,at:new Date(end).toISOString(),seg:1});['spd','inc','lvl','rpm','spm','watt'].forEach(f=>{if(L.set&&L.set[f]!=null)s[f]=L.set[f]});
    if(L.st&&L.st<end){s.st=L.st;const pz=(L.pz||[]).filter(p=>p.a>=L.st&&p.b<=end&&p.b>p.a);if(pz.length)s.pz=pz;if(L.stEst)s.stEst=1}e.sets.push(s)}
  L.acc=0;L.pz=[];delete L.stEst;if(L.on){L.t0=now;L.st=now;L.pa=null}else{L.st=null;L.pa=null}}
/* when each cardio segment really happened: [{a,b,src,ti,sec}] in ms. src 'recorded' (live start/pauses known),
   'estimated' (older data: [end − seconds, end]), 'untimed' (typed in manually: a/b null, sec only).
   The running segment (ti −1) is included unless closed is true. */
function cardioIntervals(e,closed){const out=[];const P=v=>typeof v==='number'?v:(v?Date.parse(v):NaN);const NOW=typeof nowMs==='function'?nowMs():Date.now();
  const split=(a,b,pz,ti)=>{(pz||[]).slice().sort((x,y)=>x.a-y.a).forEach(p=>{if(p.a>a)out.push({a,b:Math.min(p.a,b),src:'recorded',ti,sec:(Math.min(p.a,b)-a)/1000});a=Math.max(a,p.b)});if(b>a)out.push({a,b,src:'recorded',ti,sec:(b-a)/1000})};
  (e.sets||[]).forEach((s,ti)=>{if(!s.done||!(s.sec>0))return;const at=P(s.at);if(s.man||!isFinite(at)){out.push({a:null,b:null,src:'untimed',ti,sec:s.sec});return}
    if(s.st&&!s.stEst&&s.st<at)split(s.st,at,s.pz,ti);else out.push({a:at-s.sec*1000,b:at,src:'estimated',ti,sec:s.sec})});
  const L=e.live;if(L&&L.on&&!closed){const ls=liveSec(e);if(L.st&&!L.stEst)split(L.st,NOW,L.pz,-1);else if(ls>0)out.push({a:NOW-ls*1000,b:NOW,src:'estimated',ti:-1,sec:ls})}
  return out}
function cAdj(k,si,ei,f,dir){const e=gx(k,si,ei);if(!e.live)e.live={on:false,t0:null,acc:0,set:lastSettings(e,k)};const L=e.live;L.set=L.set||{};
  const cur=sfGet(L.set,f);let v=(cur==null?(f==='spd'?(dunit()==='mi'?3:5):f==='lvl'?5:f==='rpm'?80:f==='spm'?24:f==='watt'?100:0):cur)+dir*SFSTEP[f];v=Math.max(0,Math.min(SFMAX[f],Math.round(v*10)/10));cSet(e,f,v);save();cRefresh(k,si,ei)}
function cType(k,si,ei,f,val){const e=gx(k,si,ei);if(!e.live)e.live={on:false,t0:null,acc:0,set:lastSettings(e,k)};const n=num(val);cSet(e,f,n==null?null:Math.max(0,Math.min(SFMAX[f],n)));save();cRefresh(k,si,ei)}
/* a settings change closes the running segment (if it has time) and starts a new one */
function cSet(e,f,v){const L=e.live;L.set=L.set||{};const stored=f==='spd'?(v==null?null:spdFrom(v)):v;if(L.set[f]===stored)return;if(liveSec(e)>=5)cCloseSeg(e);L.set[f]=stored}
function lastSettings(e,k){const segs=(e.sets||[]).filter(s=>s.done);const last=segs[segs.length-1];if(last){const o={};['spd','inc','lvl','rpm','spm','watt'].forEach(f=>{if(last[f]!=null)o[f]=last[f]});return o}
  const pv=prevSets(e.n,k);if(pv&&pv.sets.length){const s=pv.sets[0],o={};['spd','inc','lvl','rpm','spm','watt'].forEach(f=>{if(s[f]!=null)o[f]=s[f]});return o}return{}}
function cFinish(k,si,ei){const e=gx(k,si,ei);if(e.live){cCloseSeg(e);e.live=null}e.cdone=(e.sets||[]).some(s=>s.done)||!!(e.cx&&e.cx.dist);save();if(!e.cdone)toast('Log some time first, or add it manually');
  else{JUST={k,si,ei,ti:-1,t:Date.now()};toast(`${e.n} logged`)}energyStore&&ST.workoutLog[k].completed&&energyStore(k);liveStats();upd()}
function cReopen(k,si,ei){const e=gx(k,si,ei);e.cdone=false;save();upd()}
function cDelSeg(k,si,ei,ti){const e=gx(k,si,ei);e.sets.splice(ti,1);if(!e.sets.some(s=>s.done)&&!e.live)e.cdone=false;save();ST.workoutLog[k].completed&&energyStore(k);upd()}
function cExtra(k,si,ei,f,v){const e=gcx(k,si,ei);if(f==='dist'){const n=num(v);e.cx.dist=n==null||n<0?null:Math.round((dunit()==='mi'?n/KM_MI:n)*1000)/1000}
  else if(f==='stroke'||f==='eff'){e.cx[f]=v||null}else if(f==='pool'){const n=num(v);e.cx.pool=n==null||n<=0?null:n}else if(f==='elev'){const n=num(v);e.cx.elev=n==null||n<0?null:n}else{const n=int(v);e.cx[f]=n==null||n<0?null:n}
  save();ST.workoutLog[k].completed&&energyStore(k);const sm=document.getElementById(`cx-sum-${k}-${si}-${ei}`);if(sm)sm.innerHTML=cStatsHTML(e)}
/* manual entry: one finished segment typed in */
function cManual(k,si,ei){const e=gx(k,si,ei),p=cProf(e)||CPROF.run;const F=p.set||[];const ls=lastSettings(e,k);
  openSheet(`<div class="sh-t">Add ${H(e.n)} manually</div><div class="small" style="margin-top:4px">For a session you didn't time live. Add one row per part, e.g. 5 min at 3 ${spdU()}, then 10 min at 3.5.</div>
  <div class="cm-g"><label class="lbl">Minutes</label><input id="cm-min" class="inp" inputmode="decimal" placeholder="e.g. 20"></div>
  ${F.map(f=>`<div class="cm-g"><label class="lbl">${SFL[f]()}${SFU[f]()&&f!=='lvl'?' ('+SFU[f]()+')':''} <span class="small">optional</span></label><input id="cm-${f}" class="inp" inputmode="decimal" value="${H(sfGet(ls,f)==null?'':String(sfGet(ls,f)))}"></div>`).join('')}
  ${e.mode!=='tread'?`<div class="cm-g"><label class="lbl">Distance (${dunit()}) <span class="small">optional</span></label><input id="cm-dist" class="inp" inputmode="decimal"></div>`:''}
  <button class="btn btn-p btn-w" style="margin-top:16px" onclick="cManualSave('${k}',${si},${ei})">Add</button>`)}
function cManualSave(k,si,ei){const e=gx(k,si,ei),p=cProf(e)||CPROF.run;const min=num(($('cm-min')||{}).value);if(!(min>0)){toast('Enter the minutes');return}
  const s=Object.assign(blankSet(e),{sec:Math.round(min*60),done:true,at:new Date().toISOString(),seg:1,man:1});(p.set||[]).forEach(f=>{const el=$('cm-'+f);if(!el||el.value==='')return;const n=num(el.value);if(n==null)return;s[f]=f==='spd'?spdFrom(n):Math.min(SFMAX[f],Math.max(0,n))});
  const de=$('cm-dist');if(de&&de.value!==''){const n=num(de.value);if(n!=null&&n>=0)s.dist=Math.round((dunit()==='mi'?n/KM_MI:n)*1000)/1000}
  e.sets.push(s);e.cdone=true;const r=ST.workoutLog[k];if(!r.started){r.started=true}save();closeSheet();r.completed&&energyStore(k);toast('Added');upd()}

/* ---- calories per cardio segment (estimates) ----
   Treadmill: ACSM walking (1.9–3.7 mph) and running (≥5 mph) equations; in between and below, the 2024 Compendium
   treadmill table plus the ACSM vertical (incline) cost. Other machines: Compendium codes; watts when you log them. */
const C_SRC='ACSM metabolic equations (walking/running) and the 2024 Adult Compendium of Physical Activities';
function treadMET(kmh,incPct){const mph=Math.round(kmh*KM_MI*100)/100,v=kmh*1000/60,g=Math.max(0,(incPct||0)/100);
  if(mph>=5)return{met:(0.2*v+0.9*v*g+3.5)/3.5,code:'ACSM running equation'};
  if(mph>=1.9&&mph<=3.7)return{met:(0.1*v+1.8*v*g+3.5)/3.5,code:'ACSM walking equation'};
  const T=[[1,2.1,'17340'],[1.2,2.3,'17343'],[2,2.8,'17346'],[2.5,3.0,'17349'],[3,3.5,'17352'],[3.5,3.8,'17355'],[4,4.8,'17358'],[4.5,5.8,'17361'],[5,6.8,'17364']];
  let row=T[T.length-1];for(const t of T){if(mph<t[0]){row=t;break}}return{met:row[1]+(1.8*v*g)/3.5,code:'Compendium '+row[2]+' + ACSM incline cost'}}
function wattMET(w,rower){if(rower){if(w<100)return[5.0,'02071'];if(w<150)return[7.5,'02072'];if(w<200)return[11.0,'02073'];return[14.0,'02074']}
  const B=[[30,3.5,'01210'],[55,4.0,'01214'],[65,5.0,'01216'],[85,5.8,'01218'],[100,6.0,'01220'],[125,6.8,'01224'],[150,8.0,'01228'],[199,10.3,'01232'],[229,10.8,'01236'],[269,12.5,'01240'],[325,13.8,'01244'],[1e9,16.3,'01248']];for(const b of B)if(w<=b[0])return[b[1],b[2]];return[16.3,'01248']}
function stairMET(lvl){if(lvl==null)return[9.3,'02065 stair treadmill, general'];if(lvl<=5)return[4.5,'17133 stair climbing, slow'];if(lvl<=12)return[6.8,'17131 stair climbing, general'];return[9.3,'17134 stair climbing, fast']}
function runMET(kmh){const mph=kmh*KM_MI;if(mph<2)return[2.3,'17151'];if(mph<2.5)return[2.8,'17152'];if(mph<2.8)return[3.0,'17170'];if(mph<3.5)return[3.8,'17190'];if(mph<4)return[4.8,'17200'];if(mph<4.5)return[5.5,'17220'];if(mph<5)return[7.0,'17230'];
  const R=[[5.3,8.5,'12030'],[5.9,9.0,'12045'],[6.5,9.3,'12050'],[6.9,10.5,'12060'],[7.3,11.0,'12070'],[7.8,11.8,'12080'],[8.3,12.0,'12090'],[8.8,12.5,'12100'],[9.2,13.0,'12110'],[9.8,14.8,'12115'],[10.5,14.8,'12120'],[11.5,16.8,'12130'],[12.5,18.5,'12132'],[13.5,19.8,'12134'],[1e9,23.0,'12135']];for(const x of R)if(mph<x[0])return[x[1],x[2]];return[23,'12135']}
const SWIM={free:[[5.8,'18240'],[9.8,'18230']],back:[[4.8,'18255'],[9.5,'18250']],breast:[[5.3,'18265'],[10.3,'18260']],fly:[[13.8,'18270'],[13.8,'18270']]};
/* returns [{min, met, label}] for one cardio exercise (only time actually recorded) */
function cardioParts(e){const pk=cProfKey(e.n)||({tread:'treadmill',level:'stair',cycle:'bike',dist:'run'})[e.mode];const eff=(e.cx&&e.cx.eff)||'mod';const out=[];const segs=(e.sets||[]).filter(s=>s.done&&s.sec>0);
  segs.forEach(s=>{const min=s.sec/60;let met=null,label='';
    if(pk==='treadmill'){if(s.spd>0){const t=treadMET(s.spd,s.inc);met=t.met;label=`Treadmill ${spdDisp(s.spd)} ${spdU()}, ${s.inc||0}% · ${t.code}`}else{met=3.5;label='Treadmill, speed not recorded · Compendium 17352'}}
    else if(pk==='stair'){const m=stairMET(s.lvl);met=m[0];label='Stair climber'+(s.lvl!=null?' level '+s.lvl:'')+' · Compendium '+m[1]}
    else if(pk==='bike'){if(s.watt>0){const m=wattMET(s.watt);met=m[0];label=`Bike ${s.watt} W · Compendium ${m[1]}`}else{met=eff==='easy'?5.0:eff==='hard'?10.3:6.8;label='Stationary bike, '+(eff==='easy'?'light':eff==='hard'?'vigorous':'general')+' · Compendium '+(eff==='easy'?'01216':eff==='hard'?'01232':'01200')}}
    else if(pk==='rower'){let w=s.watt;if(!(w>0)){const d=cSegDist(s,e);if(d>0){const pace=s.sec/(d*1000);w=2.8/Math.pow(pace,3)}}if(w>0){const m=wattMET(w,true);met=m[0];label=`Rower ≈${Math.round(w)} W · Compendium ${m[1]}`}else{met=eff==='hard'?7.3:5.0;label='Rower, '+(eff==='hard'?'vigorous · Compendium 02070':'moderate · Compendium 02071')}}
    else if(pk==='elliptical'){met=eff==='hard'?9.0:5.0;label='Elliptical, '+(eff==='hard'?'vigorous · Compendium 02049':'moderate · Compendium 02048')}
    else if(pk==='generic'){met=eff==='hard'?9.0:eff==='easy'?3.5:5.0;label='Cardio machine, '+(eff==='hard'?'vigorous':eff==='easy'?'light':'moderate')+' (general estimate) · Compendium '+(eff==='hard'?'02049':eff==='easy'?'02030':'02048')}
    else if(pk==='swim'){const st=SWIM[(e.cx&&e.cx.stroke)||'free']||SWIM.free;const m=st[eff==='hard'?1:0];met=m[0];label='Swimming · Compendium '+m[1]}
    else{const d=cSegDist(s,e)!=null?cSegDist(s,e):(segs.length===1&&e.cx&&e.cx.dist!=null?e.cx.dist:null);if(d>0){const kmh=d/(s.sec/3600);const m=runMET(kmh);met=m[0];label=`${kmh*KM_MI>=5?'Running':'Walking'} ${spdDisp(kmh)} ${spdU()} · Compendium ${m[1]}`}else{met=4.0;label='Walk/run, pace not recorded · Compendium 17255'}}
    const cm=label.match(/(?:Compendium )(\d{5})/);out.push({min,met,label,code:cm?cm[1]:(/ACSM/.test(label)?'ACSM':''),ex:e.n})});
  return out}
function ropeParts(e){const sec=(e.sets||[]).filter(s=>s.done&&s.sec>0).reduce((a,s)=>a+s.sec,0);return sec?[{min:sec/60,met:11.0,label:'Rope skipping · Compendium 02068',code:'02068',ex:e.n}]:[]}

/* session energy: recorded cardio time by its own MET, the rest of the session by the session's base MET (no double counting) */
function energyCalc(r,k,weightKg){if(!r||r.type==='rest')return{ok:false,why:'rest'};const min=recMins(r,k);if(!min)return{ok:false,why:'duration'};if(!(weightKg>0))return{ok:false,why:'weight'};
  const segs=[];let segMin=0;r.sections.forEach(s=>s.exs.forEach(e=>{let P=[];if(isCardio(e))P=cardioParts(e);else if(e.mode==='interval'&&cProfKey(e.n)==='rope')P=ropeParts(e);
    else{const M=MET_EX[e.n.toLowerCase()];if(M){let sec=0;(e.sets||[]).forEach(x=>{if(x.done&&x.sec>0)sec+=x.sec});if(sec>0)P=[{min:sec/60,met:M[1],label:M[2],code:M[0],ex:e.n}]}}
    P.forEach(p=>{segs.push(p);segMin+=p.min})}));
  let base=MET_SESSION[r.type];let method='session';
  if(!base&&r.type==='cardio'){if(!segs.length){const ex=r.sections.flatMap(s=>s.exs).map(e=>e.n.toLowerCase()).find(n=>MET_EX[n]);if(!ex)return{ok:false,why:'type'};const M=MET_EX[ex];base=[M[0],M[1],M[2]]}else base=['rest',1.0,'Between efforts (no active energy)']}
  if(!base)return{ok:false,why:'type'};
  let active=0,gross=0;const parts=[];
  if(segs.length){method='segments';const scale=segMin>min?min/segMin:1;segs.forEach(s=>{const m=s.min*scale;const c=kcalFrom(s.met,weightKg,m);active+=c.active;gross+=c.gross;parts.push({code:s.code||'',met:Math.round(s.met*10)/10,label:s.ex+': '+s.label,min:Math.round(m*10)/10})});
    const rest=Math.max(0,min-Math.min(segMin,min));if(rest>0){const c=kcalFrom(base[1],weightKg,rest);active+=c.active;gross+=c.gross;parts.push({code:base[0],met:base[1],label:base[2],min:Math.round(rest*10)/10})}}
  else{const c=kcalFrom(base[1],weightKg,min);active=c.active;gross=c.gross;parts.push({code:base[0],met:base[1],label:base[2],min})}
  return{ok:true,active,gross,shown:kcalRound(active),minutes:min,weightKg,method,parts,source:KCAL_SRC+'; '+C_SRC}}

/* ---- session counts: a cardio exercise is one item, not N segments ---- */
const exDone=e=>isCardio(e)?!!e.cdone:(e.sets&&e.sets.length)?e.sets.every(s=>s.done):!!(e.legacy&&e.legacy.done);
function sessStats(r){const o={sets:0,done:0,reps:0,vol:0};r.sections.forEach(s=>s.exs.forEach(e=>{if(isCardio(e)){o.sets+=1;o.done+=e.cdone?1:0;return}o.sets+=(e.sets||[]).length;const b=exBest(e);o.done+=b.sets;o.reps+=b.reps;o.vol+=b.vol}));return o}

/* ---- the cardio card body in the workout screen (also used for past workouts) ---- */
function cStatsHTML(e){const t=cTotalSec(e),d=cDist(e),sp=cAvgSpd(e),pk=cProfKey(e.n);const it=[];const NR=(e.cdone||e.orig)?' · not recorded':'';
  it.push(`<div class="cs"><b>${t>0?fmtClock(t):'—'}</b><span>time${t>0?'':NR}</span></div>`);
  it.push(`<div class="cs"><b>${d!=null?distStr(d):'—'}</b><span>distance${d==null?NR:''}</span></div>`);
  if(pk==='rower')it.push(`<div class="cs"><b>${pace500(e)||'—'}</b><span>avg pace</span></div>`);
  else if(e.mode==='tread'||e.mode==='dist')it.push(`<div class="cs"><b>${sp?spdDisp(sp)+' '+spdU():'—'}</b><span>${sp?'avg · '+paceTxt(sp):'avg speed'}</span></div>`);
  else if(pk==='stair'){const st=stairSteps(e);it.push(`<div class="cs"><b>${e.cx&&e.cx.steps!=null?e.cx.steps:st?('≈'+st):'—'}</b><span>steps${e.cx&&e.cx.steps!=null?'':st?' · est. from level':''}</span></div>`)}
  else{const lv=avgOf(e,'lvl');it.push(`<div class="cs"><b>${lv!=null?'L'+lv:'—'}</b><span>avg level</span></div>`)}
  return it.join('')}
function avgOf(e,f){let w=0,t=0;(e.sets||[]).forEach(s=>{if(s.done&&s[f]!=null&&s.sec>0){w+=s[f]*s.sec;t+=s.sec}});return t?Math.round(w/t*10)/10:null}
/* StepMill-style machines: about 24 steps/min at level 1, rising ~7 per level (e.g. 7→66, 9→80, 18→143) */
function stairSteps(e){let n=0;(e.sets||[]).forEach(s=>{if(s.done&&s.lvl>0&&s.sec>0)n+=(24+7*(Math.min(20,s.lvl)-1))*s.sec/60});return n?Math.round(n/10)*10:null}
function segTxt(s,e){const p=cProf(e)||{set:[]};const bits=(p.set||[]).map(f=>sfFmt(s,f)).filter(Boolean);const d=cSegDist(s,e);if(d!=null&&e.mode!=='tread')bits.push(distStr(d));return bits.join(' · ')||'settings not recorded'}
function cardioBody(r,k,si,ei){const e=r.sections[si].exs[ei],p=cProf(e)||CPROF.run,L=e.live,on=!!(L&&L.on),id=`${k}-${si}-${ei}`;let h='';
  if(e.orig&&e.orig.sets&&e.orig.sets.length)h+=`<div class="c-old">${ic('info',13)}<span>Logged before cardio tracking. The old entry (${H(e.orig.sets.filter(s=>s.done).map(s=>setTxt(s,e.orig.mode)).join(', ')||'checked off')}) is kept as it was; anything Ginou can't read for sure is shown as not recorded.</span></div>`;
  if(!r.completed||e.live){
    h+=`<div class="c-live ${on?'on':''}"><div class="c-clock" data-cl="${id}" aria-live="off">${fmtClock(liveSec(e)+(e.sets||[]).filter(s=>s.done).reduce((a,s)=>a+(s.sec||0),0))}</div><div class="c-state">${on?'Running':L&&liveSec(e)>0?'Paused':e.cdone?'Logged':'Ready'}${(e.sets||[]).filter(s=>s.done).length?` · ${(e.sets||[]).filter(s=>s.done).length} part${(e.sets||[]).filter(s=>s.done).length===1?'':'s'} saved`:''}</div>
    ${(p.set||[]).length?`<div class="c-ctl">${p.set.map(f=>{const v=sfGet(L&&L.set?L.set:lastSettings(e,k),f);return `<div class="c-f"><span class="c-fl">${SFL[f]()}</span><div class="c-st"><button onclick="cAdj('${k}',${si},${ei},'${f}',-1)" aria-label="Lower ${SFL[f]()}">−</button><input inputmode="decimal" value="${v==null?'':v}" placeholder="—" aria-label="${SFL[f]()} ${SFU[f]()}" onchange="cType('${k}',${si},${ei},'${f}',this.value)"><button onclick="cAdj('${k}',${si},${ei},'${f}',1)" aria-label="Raise ${SFL[f]()}">+</button></div><span class="c-fu">${SFU[f]()||'&nbsp;'}</span></div>`}).join('')}</div><div class="c-hint">Change a setting while it runs and Ginou starts a new part, so every change is kept.</div>`:''}
    <div class="c-btns">${on?`<button class="btn btn-s" onclick="cPause('${k}',${si},${ei})">${ic('pause',17)}Pause</button>`:`<button class="btn btn-p" onclick="cStart('${k}',${si},${ei})">${ic('play',17,'fill')}${L&&liveSec(e)>0?'Resume':e.cdone?'Add more':'Start'}</button>`}<button class="btn btn-s" onclick="cFinish('${k}',${si},${ei})" ${!L&&!(e.sets||[]).some(s=>s.done)?'disabled':''}>${ic('check',17)}${e.cdone&&!L?'Logged':'Done'}</button></div>
    <button class="link c-man" onclick="cManual('${k}',${si},${ei})">${ic('plus',14)}Add time manually</button></div>`}
  else h+=`<button class="link c-man c-man-h" onclick="cManual('${k}',${si},${ei})">${ic('plus',14)}Add or correct time</button>`;
  h+=`<div class="c-sum" id="cx-sum-${id}">${cStatsHTML(e)}</div>`;
  const segs=(e.sets||[]).map((s,ti)=>({s,ti})).filter(x=>x.s.done);
  if(segs.length)h+=`<details class="c-segs" ${segs.length>1?'open':''}><summary>${segs.length} part${segs.length===1?'':'s'}</summary>${segs.map((x,i)=>`<div class="c-seg"><span class="c-sn">${i+1}</span><span class="c-sd">${fmtClock(x.s.sec)}</span><span class="c-sv">${H(segTxt(x.s,e))}${x.s.man?' · typed in':''}</span><button class="ob" onclick="cDelSeg('${k}',${si},${ei},${x.ti})" aria-label="Delete part ${i+1}">${ic('x',15)}</button></div>`).join('')}</details>`;
  const X=p.x||[];if(X.length){const cx=e.cx||{};
    h+=`<details class="c-more"><summary>Machine details <span class="small">optional</span></summary><div class="c-xg">${X.map(f=>{
      if(f==='eff')return `<label class="c-x"><span>Effort</span><select class="inp" onchange="cExtra('${k}',${si},${ei},'eff',this.value)">${[['easy','Easy'],['mod','Moderate'],['hard','Hard']].map(o=>`<option value="${o[0]}" ${(cx.eff||'mod')===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label>`;
      if(f==='stroke')return `<label class="c-x"><span>Stroke</span><select class="inp" onchange="cExtra('${k}',${si},${ei},'stroke',this.value)">${[['free','Freestyle'],['back','Backstroke'],['breast','Breaststroke'],['fly','Butterfly']].map(o=>`<option value="${o[0]}" ${(cx.stroke||'free')===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label>`;
      const lab={dist:'Distance ('+dunit()+')',hr:'Avg heart rate (bpm)',steps:'Steps',floors:'Floors',rpm:'Avg cadence (rpm)',laps:'Laps',pool:'Pool length (m)',elev:'Elevation gain (m)'}[f];
      const val=f==='dist'?(cx.dist==null?'':String(Math.round((dunit()==='mi'?cx.dist*KM_MI:cx.dist)*100)/100)):(cx[f]==null?'':cx[f]);
      return `<label class="c-x"><span>${lab}</span><input class="inp" inputmode="decimal" value="${H(String(val))}" placeholder="${f==='steps'&&stairSteps(e)?'≈'+stairSteps(e):'not recorded'}" onchange="cExtra('${k}',${si},${ei},'${f}',this.value)"></label>`}).join('')}</div>
      ${X.indexOf('laps')>=0?`<div class="small" style="margin-top:6px">Laps × pool length fills in the distance if you leave distance empty.</div>`:''}</details>`}
  return h}
/* laps × pool length → distance when distance is empty */
const _cDist=cDist;cDist=function(e){const d=_cDist(e);if(d!=null)return d;const cx=e.cx||{};if(cx.laps>0&&cx.pool>0)return cx.laps*cx.pool/1000;return null};

/* card subtitle + counter for cardio */
function xcSummary(e,r){if(isCardio(e)){const t=cTotalSec(e),d=cDist(e),sp=cAvgSpd(e);if(!t&&!(e.sets||[]).length){const pv=prevSets(e.n,SESS);if(pv){const tt=pv.sets.reduce((a,s)=>a+(s.sec||0),0);return tt?'Last time '+fmtClock(tt):''}return''}
    return[fmtClock(t),d!=null?distStr(d):'',sp&&e.mode==='tread'?spdDisp(sp)+' '+spdU()+' avg':''].filter(Boolean).join(' · ')}
  const ok=(e.sets||[]).filter(s=>s.done&&s.t!=='warm'),m=e.mode||'weight';
  const format = s => fieldsFor(m).includes('w') ? weightSet(s,m,logUnit(e,r)) : setTxt(s,m);
  if(!ok.length){const p=prevSets(e.n,SESS)?.sets[0];return p?'Last time '+format(p):''}
  if(m==='time'||m==='mobility')return ok.map(s=>fmtSec(s.sec)).join(', ');if(m==='interval')return ok.length+' round'+(ok.length===1?'':'s')+' · '+fmtSec(ok.reduce((a,s)=>a+(s.sec||0),0));
  if (fieldsFor(m).includes('w') && ok.some(s => s.w != null)) { const u = logUnit(e,r); return ok.map(s => prevShort(s,m,u).replace(' × ','×')).join(', ') + ' ' + u; }
  return ok.map(format).join(', ')}
const _setTxt=setTxt;setTxt=function(s,m){if(m==='mobility')return s&&s.sec!=null?fmtSec(s.sec):'—';if(m==='interval')return s?((s.sec!=null?fmtSec(s.sec):'—')+(s.r?' · '+s.r+' jumps':'')):'—';if(CARDIO_LIVE.indexOf(m)>=0&&m!=='dist')return s&&s.sec?fmtClock(s.sec):'—';return _setTxt(s,m)};

/* live clock for running cardio */
setInterval(()=>{if(!SESS)return;document.querySelectorAll('[data-cl]').forEach(el=>{const [k,si,ei]=el.dataset.cl.split('-').length>3?(()=>{const a=el.dataset.cl.split('-');return[a.slice(0,3).join('-'),+a[3],+a[4]]})():[];if(!k||!ST.workoutLog[k])return;const e=ST.workoutLog[k].sections[si]&&ST.workoutLog[k].sections[si].exs[ei];if(!e||!e.live||!e.live.on)return;
  el.textContent=fmtClock(cTotalSec(e));const sm=document.getElementById(`cx-sum-${k}-${si}-${ei}`);if(sm&&Math.floor(Date.now()/1000)%5===0)sm.innerHTML=cStatsHTML(e)})},1000);
function cRefresh(k,si,ei){upd()}

/* ---- keep the new fields when data is loaded ---- */
function migrateEx(e){if(!e||typeof e!=='object')e={n:String(e||'Exercise')};const x={id:e.id||uid('e'),n:String(e.n||e.name||'Exercise'),s:String(e.s||'')};if(e.note)x.note=String(e.note);x.mode=MODES[e.mode]?e.mode:defMode(x.n,x.s);if(e.rest)x.rest=int(e.rest)||null;if(e.group)x.group=String(e.group).slice(0,2);if(e.uni)x.uni=true;
  x.sets=Array.isArray(e.sets)?e.sets.filter(z=>z&&typeof z==='object').map(z=>{const o={id:z.id||uid('t'),t:['warm','work','drop','fail'].indexOf(z.t)>=0?z.t:'work',w:num(z.w),r:int(z.r),sec:int(z.sec),dist:num(z.dist),rpe:num(z.rpe),rir:int(z.rir),done:!!z.done,at:z.at||null,note:z.note?String(z.note):'',tr:z.tr?String(z.tr):'',tsec:int(z.tsec),tdist:num(z.tdist)};if(z.tw!=null&&Number.isFinite(+z.tw)&&+z.tw>=0)o.tw=+z.tw;
    ['spd','inc','lvl','rpm','spm','watt'].forEach(f=>{if(z[f]!=null&&isFinite(+z[f]))o[f]=+z[f]});if(z.seg)o.seg=1;if(z.man)o.man=1;if(z.st!=null&&isFinite(+z.st)&&+z.st>0)o.st=+z.st;if(Array.isArray(z.pz)){const pz=z.pz.filter(p=>p&&isFinite(+p.a)&&isFinite(+p.b)&&+p.b>+p.a).map(p=>({a:+p.a,b:+p.b}));if(pz.length)o.pz=pz}if(z.stEst)o.stEst=1;if(z.rest&&typeof z.rest==='object'&&isFinite(+z.rest.start)){const R=z.rest;o.rest={start:+R.start,end:+R.end||+R.start,plan:int(R.plan),parts:Array.isArray(R.parts)?R.parts.filter(p=>p&&TCAT[p.cat]&&isFinite(+p.a)&&isFinite(+p.b)&&+p.b>=+p.a).map(p=>({cat:p.cat,a:+p.a,b:+p.b})):[],sched:num(R.sched),ext:num(R.ext),wait:num(R.wait),paused:num(R.paused),unk:num(R.unk),how:String(R.how||'')};if(R.corrected)o.rest.corrected=R.corrected;if(R.orig)o.rest.orig=R.orig}return o}):[];
  if(e.legacy&&typeof e.legacy==='object')x.legacy={w:num(e.legacy.w),r:e.legacy.r==null?'':String(e.legacy.r),done:!!e.legacy.done};
  else if((e.w!=null&&e.w!=='')||(e.r!=null&&e.r!=='')||e.done)x.legacy={w:num(e.w),r:e.r==null?'':String(e.r),done:!!e.done};
  if(e.cdone)x.cdone=true;if(e.live&&typeof e.live==='object'){const v=e.live;x.live={on:!!v.on,t0:num(v.t0),acc:num(v.acc)||0,set:Object.assign({},v.set||{})};if(num(v.st))x.live.st=num(v.st);if(num(v.pa))x.live.pa=num(v.pa);if(v.stEst)x.live.stEst=1;if(Array.isArray(v.pz))x.live.pz=v.pz.filter(p=>p&&isFinite(+p.a)&&isFinite(+p.b)&&+p.b>+p.a).map(p=>({a:+p.a,b:+p.b}))}
  if(e.cx&&typeof e.cx==='object')x.cx=Object.assign({},e.cx);if(e.orig&&typeof e.orig==='object')x.orig=JSON.parse(JSON.stringify(e.orig));if(e.mig)x.mig=e.mig;
  return x}

/* ---- versioned, idempotent migration of old workouts to the new tracking types ----
   Backup first (kept on this device). Only data whose meaning is certain is converted:
   time → time, distance → distance. Old weight/reps on a cardio machine are NOT read as speed or minutes;
   they stay untouched in e.orig and show as "not recorded". Strength exercises are not changed. */
const TRACK_V=2,TRACK_BK='ginou.backup.track1';
function trackMigrate(){if(!ST||!ST.workoutLog)return{changed:0};if((ST.trackV||0)>=TRACK_V)return{changed:0,skipped:true};
  try{if(!localStorage.getItem(TRACK_BK))localStorage.setItem(TRACK_BK,JSON.stringify({at:new Date().toISOString(),workoutLog:ST.workoutLog,customRoutines:ST.customRoutines||[]}))}catch(_){return{changed:0,error:'backup'}}
  let changed=0;const report=[];
  const fixEx=(e,k)=>{if(e.mig>=TRACK_V)return;const pk=cProfKey(e.n);const P=CPROF[pk];
    const wasDone=(e.sets&&e.sets.length)?e.sets.every(s=>s.done):!!(e.legacy&&e.legacy.done);
    if(!P){e.mig=TRACK_V;return}
    if(e.mode===P.mode){if(isCardio(e)){const any=(e.sets||[]).some(s=>s.done);e.sets=(e.sets||[]).filter(s=>s.done).map(s=>Object.assign(s,{seg:1}));if(any||wasDone)e.cdone=true}e.mig=TRACK_V;return}
    const old=e.mode,done=wasDone;const orig={mode:old,sets:JSON.parse(JSON.stringify(e.sets||[]))};if(e.legacy)orig.legacy=e.legacy;
    e.mode=P.mode;
    if(CARDIO_LIVE.indexOf(P.mode)>=0){e.sets=(orig.sets||[]).filter(s=>s.done&&(s.sec>0||s.dist>0)).map(s=>({id:s.id||uid('t'),t:'work',w:null,r:null,sec:s.sec||null,dist:s.dist!=null?s.dist:null,rpe:null,rir:null,done:true,at:s.at||null,note:s.note||'',tr:'',tsec:null,tdist:null,seg:1}));
      e.cdone=done||e.sets.length>0;if(orig.sets.some(s=>s.w!=null||s.r!=null)||orig.legacy)e.orig=orig;delete e.live}
    else{/* rope / mobility keep set rows; only the label of the type changes */e.orig=orig}
    e.mig=TRACK_V;changed++;report.push({k,n:e.n,from:old,to:P.mode})};
  Object.keys(ST.workoutLog).forEach(k=>ST.workoutLog[k].sections.forEach(s=>s.exs.forEach(e=>fixEx(e,k))));
  (ST.customRoutines||[]).forEach(cr=>(cr.sections||cr.days||[]).forEach(x=>(x.exs||[]).forEach(e=>{if(e&&e.n){const P=CPROF[cProfKey(e.n)];if(P&&e.mode!==P.mode){e.mode=P.mode;changed++}}})));
  ST.trackV=TRACK_V;ST.trackReport={at:new Date().toISOString(),changed,items:report.slice(0,200)};save();
  /* derived numbers (calories) for finished workouts that changed */
  report.forEach(x=>{const r=ST.workoutLog[x.k];if(r&&r.completed&&r.energy&&!r.energy.unavailable)try{energyStore(x.k)}catch(_){}});
  return{changed,report}}
/* undo: restore the backup taken before the update */
function trackRollback(){let b=null;try{b=JSON.parse(localStorage.getItem(TRACK_BK)||'null')}catch(_){}if(!b||!b.workoutLog){toast('No backup found on this device');return false}
  const L={};Object.keys(b.workoutLog).forEach(k=>{L[k]=migrateRec(b.workoutLog[k],k)});ST.workoutLog=L;ST.trackV=99;save();toast('Old exercise types restored');upd();return true}

/* ---- Guided mode: a cardio exercise is one step with the same live controls ---- */
function gSets(r){const out=[];r.sections.forEach((s,si)=>s.exs.forEach((e,ei)=>{if(isCardio(e))out.push({si,ei,ti:-1});else(e.sets||[]).forEach((x,ti)=>out.push({si,ei,ti}))}));return out}
function gStepDone(r,p){const e=r.sections[p.si]&&r.sections[p.si].exs[p.ei];if(!e)return true;if(p.ti<0)return exDone(e);return !!(e.sets[p.ti]&&e.sets[p.ti].done)}
function gFirstOpen(r){const L=gSets(r);return L.find(p=>!gStepDone(r,p))||L[L.length-1]||null}
function gDone(){const r=ST.workoutLog[SESS];if(GP.ti<0){const e=r.sections[GP.si].exs[GP.ei];if(!e.cdone){cFinish(SESS,GP.si,GP.ei);if(!e.cdone)return}const nx=gFirstOpen(r);if(nx&&!(nx.si===GP.si&&nx.ei===GP.ei&&nx.ti===GP.ti)){GP=nx;GDIR='fwd'}gStop();ovRefresh();return}
  const e=r.sections[GP.si].exs[GP.ei],s=e.sets[GP.ti];if(s.done){gMove(1);return}toggleSet(SESS,GP.si,GP.ei,GP.ti);if(!s.done)return;const nx=gFirstOpen(r);if(nx&&!(nx.si===GP.si&&nx.ei===GP.ei&&nx.ti===GP.ti)){GP=nx;GDIR='fwd'}gStop();ovRefresh()}
function gCardio(r,k){const e=r.sections[GP.si].exs[GP.ei],info=exInfo(e.n),L=gSets(r),idx=L.findIndex(p=>p.si===GP.si&&p.ei===GP.ei&&p.ti===GP.ti);const exList=[];r.sections.forEach((sec,si)=>sec.exs.forEach((x,ei)=>exList.push(si+'.'+ei)));const exI=exList.indexOf(GP.si+'.'+GP.ei)+1;
  const nxt=L.slice(idx+1).find(p=>!gStepDone(r,p));const ne=nxt&&r.sections[nxt.si].exs[nxt.ei];const st=sessStats(r);const pct=st.sets?Math.round(st.done/st.sets*100):0;
  let h=`<div class="otop sh-top"><button class="ob" onclick="gStop();ovClose('o-guided')" aria-label="Back to the full list">${ic('list',22)}</button><div class="sh-tb"><div class="otop-t">${H(r.name)}</div><div class="otop-s"><span class="sh-now">Exercise ${exI} of ${exList.length} · cardio</span></div></div><span class="sh-el" aria-label="Elapsed time">${ic('clock',14)}<span id="g-el">${fmtClock(elapsedSec(r,k))}</span></span><button class="sh-fin" onclick="gStop();finishSession()">Finish</button><div class="sh-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${st.sets}" aria-valuenow="${st.done}" aria-label="Exercises and sets done"><i style="width:${pct}%"></i></div></div><div class="obody gbody${GDIR?' q-'+GDIR:''}">`;GDIR=null;
  h+=`<div class="g-name"><button class="link" style="font-size:22px;font-weight:800;color:var(--text)" onclick="openEx(${J(e.n)},'${k}',${GP.si},${GP.ei})">${H(e.n)}</button></div><div class="g-set">${H(info.muscle)} · ${H(MODES[e.mode])} · target ${H(e.s)}</div>${cardioBody(r,k,GP.si,GP.ei)}`;
  h+=`<div class="g-next">${ne?`<span class="cap">Up next</span><b>${H(ne.n)}</b><span class="small">${nxt.ti<0?'Cardio':`Set ${nxt.ti+1} of ${ne.sets.length}`}</span>`:`<span class="cap">Up next</span><b>Last exercise</b><span class="small">Finish when you’re done</span>`}</div>`;
  h+=`</div><div class="ofoot g-footw"><div class="g-foot"><button class="btn btn-s" onclick="gMove(-1)" aria-label="Previous step">${ic('back',18)}Back</button><button class="btn btn-s" style="flex:1" onclick="gMove(1)">${e.cdone?'Next':'Skip'}</button></div></div>`;return h}

/* ---- machines that were missing from the library (cardio is grouped by muscle "Cardio"; how it's measured is separate) ---- */
EX_LIB.push(
 {name:"Treadmill run",muscle:"Cardio",equip:"Treadmill",instr:["Start walking, then raise the speed to an easy run.","Run tall with relaxed shoulders and short, quick steps.","Change speed or incline whenever you like; Ginou keeps each part."],tip:"A 1% incline feels closer to running outdoors."},
 {name:"StairMaster",muscle:"Cardio",equip:"Stair climber",instr:["Step on, hold the rails lightly and pick a level.","Climb tall, pushing through your whole foot.","Avoid leaning on the rails; lower the level instead."],tip:"Levels set the step rate: about 24 steps a minute at level 1."},
 {name:"Elliptical",muscle:"Cardio",equip:"Elliptical",instr:["Step on, grip the handles and start pedaling.","Keep your heels down and your back tall.","Raise resistance or ramp to make it harder."],tip:"Pedal backwards now and then to work different muscles."},
 {name:"Stationary bike",muscle:"Cardio",equip:"Bike",instr:["Set the seat so your knee is slightly bent at the bottom.","Pedal at a steady cadence.","Add resistance instead of spinning faster when it gets easy."],tip:"Log watts if the bike shows them: they make the calorie estimate much better."},
 {name:"Outdoor walk",muscle:"Cardio",equip:"None",instr:["Walk at a pace where you can still talk.","Swing your arms naturally.","Log the distance from your phone or watch when you finish."],tip:"Hills count: add the elevation if you know it."},
 {name:"Swimming",muscle:"Cardio",equip:"Pool",instr:["Warm up with a few easy laps.","Swim your main set at a steady pace.","Cool down with an easy lap or two."],tip:"Laps × pool length gives the distance."}
);

/* ---- Gym time card (workout screen, new and past workouts) ----
   Arrived / Left come from what you typed, or from when the workout was started and finished. */
function hmOf(iso){if(!iso)return'';const d=new Date(iso);if(isNaN(d))return'';return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function clock12(hm){if(!hm)return'';const [h,m]=hm.split(':').map(Number);const d=new Date(2000,0,1,h,m);return d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})}
function gymTimes(r,k){const tin=r.timeIn||hmOf(r.startedAt),tout=r.timeOut||(r.endedAt?hmOf(r.endedAt):'');const live=!r.completed&&!!(r.startedAt||r.timeIn)&&!tout;
  let sec=0;if(tin&&tout)sec=durMins(tin,tout)*60;else if(live)sec=elapsedSec(r,k);return{tin,tout,live,sec,typed:{in:!!r.timeIn,out:!!r.timeOut}}}
function gymDurTxt(sec,live){if(!sec)return'—';if(live&&sec<36000)return fmtClock(sec);const m=Math.round(sec/60);const h=Math.floor(m/60);return h?`${h}h ${String(m%60).padStart(2,'0')}m`:`${m} min`}
function gymCard(r,k){const g=gymTimes(r,k);const note=g.live?'Running since you started. Left fills in when you finish.':g.tin&&g.tout?(r.completed?'Time in the gym for this workout.':'Time in the gym.'):g.tin?'Left fills in when you finish.':'Tap Arrived to add your arrival time.';
  const tile=(f,lab,v)=>`<label class="gt-t ${v?'':'empty'}"><span class="gt-l">${lab}</span><span class="gt-v">${v?clock12(v):f==='timeOut'&&g.live?'In progress':'Add'}</span><input type="time" value="${H(v||'')}" aria-label="${lab} time" onchange="setTime('${f}',this.value)"></label>`;
  return `<div class="card gt" style="margin-top:14px"><div class="gt-h"><span class="gt-tt">${ic('clock',17)}Gym time</span><span class="gt-d ${g.live?'live':''}" id="gt-dur">${gymDurTxt(g.sec,g.live)}</span></div>
  <div class="gt-g">${tile('timeIn','Arrived',g.tin)}${tile('timeOut','Left',g.tout)}</div>
  ${!r.completed&&!g.tout?`<div class="gt-q">${!g.tin?`<button class="chip" onclick="setTime('timeIn',hmOf(new Date().toISOString()));upd()">Arrived now</button>`:''}${g.tin?`<button class="chip" onclick="setTime('timeOut',hmOf(new Date().toISOString()));upd()">Left now</button>`:''}</div>`:''}
  <div class="small gt-n" id="sess-dur">${note}</div></div>`}
const _setTime=setTime;setTime=function(f,v){const r=ST.workoutLog[SESS];if(r&&f==='timeOut'&&v&&!r.timeIn&&r.startedAt)r.timeIn=hmOf(r.startedAt);_setTime(f,v);const c=document.querySelector('.gt');if(c&&r){const x=document.createElement('div');x.innerHTML=gymCard(r,SESS);c.replaceWith(x.firstElementChild)}};
setInterval(()=>{const el=document.getElementById('gt-dur');if(!el||!SESS||!ST.workoutLog[SESS])return;const g=gymTimes(ST.workoutLog[SESS],SESS);if(g.live)el.textContent=gymDurTxt(g.sec,true)},1000);

/* ---- cardio personal records for the exercise detail page ----
   cardioBest(name,{exclude:k}) → null or {sessions, dist:{km,k,date}, dur:{sec,k,date}, pace:{secPerKm,kmh,k,date,km}}
   Only finished time is counted (the running segment is not). Pace needs at least 0.4 km so a short entry can't win. */
function cardioBest(name,o){o=o||{};const n=String(name||'').toLowerCase().trim();if(!n||!ST||!ST.workoutLog)return null;let best={sessions:0,dist:null,dur:null,pace:null};
  Object.keys(ST.workoutLog).sort().forEach(k=>{if(o.exclude&&o.exclude===k)return;const r=ST.workoutLog[k];(r.sections||[]).forEach(sec=>(sec.exs||[]).forEach(e=>{if(!e||String(e.n||'').toLowerCase().trim()!==n)return;
    const sec_=(e.sets||[]).filter(s=>s.done&&s.sec>0).reduce((a,s)=>a+s.sec,0);let km=null;try{km=(e.cx&&e.cx.dist!=null)?e.cx.dist:(e.sets||[]).filter(s=>s.done).reduce((a,s)=>{const x=cSegDist(s,e);return x!=null?(a||0)+x:a},null)}catch(_){}
    if(!(sec_>0)&&!(km>0))return;best.sessions++;const date=k.slice(0,10);
    if(km>0&&(!best.dist||km>best.dist.km))best.dist={km:Math.round(km*1000)/1000,k,date};
    if(sec_>0&&(!best.dur||sec_>best.dur.sec))best.dur={sec:sec_,k,date};
    if(km>=0.4&&sec_>0){const p=sec_/km;if(!best.pace||p<best.pace.secPerKm)best.pace={secPerKm:Math.round(p),kmh:Math.round(km/(sec_/3600)*100)/100,km:Math.round(km*1000)/1000,k,date}}}))});
  return best.sessions?best:null}
