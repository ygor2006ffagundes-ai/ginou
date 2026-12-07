/* =====================================================================
   Ginou dashboard: analytics engine. Everything here is computed from
   ST.workoutLog only. No estimates are invented; when data is missing the
   functions return zero/null so the UI can show an empty state.
   ===================================================================== */
let DP={id:'week',off:0};
const isWorkout=r=>!!(r&&r.completed&&r.type!=='rest');
function daDays(a,b){return Math.round((pd(b)-pd(a))/864e5)+1}
function daRange(id,off){id=id||DP.id;off=off||0;const t=todayS();let a,b,label;
  if(id==='week'){a=addD(weekStart(t),-7*off);b=addD(a,6);label=off===0?'This week':off===1?'Last week':shortDate(a)+' – '+shortDate(b)}
  else if(id==='month'){const d=pd(t);const s=new Date(d.getFullYear(),d.getMonth()-off,1);a=ds(s);b=ds(new Date(s.getFullYear(),s.getMonth()+1,0));label=off===0?'This month':s.toLocaleDateString('en-US',{month:'long',year:'numeric'})}
  else if(id==='year'){const y=pd(t).getFullYear()-off;a=y+'-01-01';b=y+'-12-31';label=off===0?'This year':String(y)}
  else{const c=(ST.settings.dashCustom)||{};a=c.a||addD(t,-29);b=c.b||t;if(a>b){const x=a;a=b;b=x}const n=daDays(a,b);a=addD(a,-n*off);b=addD(b,-n*off);label=shortDate(a)+' – '+shortDate(b)}
  const n=daDays(a,b);
  // Fair comparison: if the period is still running, compare the elapsed part with the same elapsed part of the previous period.
  const end=b>t?t:b;const elapsed=daDays(a,end);
  let pa,pb;if(id==='month'){const s=pd(a);pa=ds(new Date(s.getFullYear(),s.getMonth()-1,1));const pl=daDays(pa,ds(new Date(s.getFullYear(),s.getMonth(),0)));pb=addD(pa,Math.min(elapsed,pl)-1)}
  else if(id==='year'){const y=+a.slice(0,4)-1;pa=y+'-01-01';pb=addD(pa,elapsed-1);if(pb>y+'-12-31')pb=y+'-12-31'}
  else{pa=addD(a,-n);pb=addD(pa,elapsed-1)}
  return{id,off,a,b,end,label,n,elapsed,partial:end<b,pa,pb}}
function daSetOk(s){return s&&s.done&&s.t!=='warm'}
function daStats(a,b){const o={workouts:0,sets:0,reps:0,vol:0,mins:0,prs:0,days:0,exs:0,timed:0,dist:0};const ex=new Set();
  Object.keys(ST.workoutLog).forEach(k=>{if(k<a||k>b)return;const r=ST.workoutLog[k];if(!isWorkout(r))return;o.workouts++;o.days++;o.mins+=recMins(r,k);
    r.sections.forEach(s=>s.exs.forEach(e=>{const m=e.mode||'weight';let any=false;(e.sets||[]).forEach(x=>{if(!daSetOk(x))return;any=true;o.sets++;if(m==='weight'||m==='bw')o.reps+=(x.r||0)*(e.uni?2:1);if(m==='time')o.timed+=x.sec||0;if(m==='dist')o.dist+=x.dist||0});if(any)ex.add(e.n.toLowerCase());o.vol+=exBest(e).vol}))});
  o.exs=ex.size;o.prs=prAll().events.filter(e=>e.d>=a&&e.d<=b).length;return o}
function daPct(cur,prev){if(prev==null||!isFinite(prev)||prev<=0)return null;return Math.round((cur-prev)/prev*100)}
/* chart buckets: days for ≤35-day spans, weeks for ≤120, months beyond */
function daBuckets(a,b){const n=daDays(a,b);const out=[];
  if(n<=35){for(let i=0;i<n;i++){const d=addD(a,i);out.push({a:d,b:d,l:n<=7?pd(d).toLocaleDateString('en-US',{weekday:'short'}).slice(0,2):String(pd(d).getDate())})}}
  else if(n<=120){let s=weekStart(a);while(s<=b){out.push({a:s<a?a:s,b:addD(s,6)>b?b:addD(s,6),l:shortDate(s)});s=addD(s,7)}}
  else{let d=pd(a);d=new Date(d.getFullYear(),d.getMonth(),1);while(ds(d)<=b){const e=new Date(d.getFullYear(),d.getMonth()+1,0);out.push({a:ds(d)<a?a:ds(d),b:ds(e)>b?b:ds(e),l:d.toLocaleDateString('en-US',{month:'short'}).slice(0,1)});d=new Date(d.getFullYear(),d.getMonth()+1,1)}}
  return out}
function daSeries(a,b){const B=daBuckets(a,b),t=todayS();return B.map(x=>{const s=x.a>t?null:daStats(x.a,x.b>t?t:x.b);return{l:x.l,a:x.a,b:x.b,fut:x.a>t,vol:s?s.vol:0,sets:s?s.sets:0,workouts:s?s.workouts:0,mins:s?s.mins:0}})}
/* rings: three measurable goals with editable targets */
function daTargets(){const se=ST.settings;return{workouts:se.weeklyTarget||4,sets:se.setsTarget||Math.max(10,(se.weeklyTarget||4)*12),cons:se.consTarget||80}}
function daRings(R){const T=daTargets(),S=daStats(R.a,R.end),wk=R.n/7;
  const wT=Math.max(1,Math.round(T.workouts*wk)),sT=Math.max(1,Math.round(T.sets*wk));
  let due=0,done=0;for(let i=0;i<R.elapsed;i++){const k=addD(R.a,i);const r=ST.workoutLog[k];if(!r||r.type==='rest')continue;due++;if(r.completed)done++}
  const cons=due?Math.round(done/due*100):null;
  return{workouts:{v:S.workouts,t:wT,pct:Math.min(100,S.workouts/wT*100)},sets:{v:S.sets,t:sT,pct:Math.min(100,S.sets/sT*100)},cons:{v:cons,done,due,t:T.cons,pct:cons==null?0:Math.min(100,cons/T.cons*100)},S}}
/* per-exercise history (whole log), chronological */
function daExHistory(name){const key=String(name).toLowerCase(),out=[];Object.keys(ST.workoutLog).sort().forEach(k=>{const r=ST.workoutLog[k];if(!r.completed)return;r.sections.forEach(s=>s.exs.forEach(e=>{if(e.n.toLowerCase()!==key)return;const b=exBest(e);if(!b.sets)return;let reps=0;(e.sets||[]).forEach(x=>{if(daSetOk(x))reps+=(x.r||0)});out.push({k,mode:e.mode||'weight',uni:!!e.uni,w:b.w,e1:b.e1,vol:b.vol,reps,maxr:b.r,sets:(e.sets||[]).filter(daSetOk).length,sec:b.sec,dist:b.dist,raw:e.sets||[]})}))});return out}
/* exercises trained in a period, with change against the previous period */
function daExList(R){const cur={},prev={};const add=(M,k,e)=>{const b=exBest(e);const n=(e.sets||[]).filter(daSetOk).length;if(!n)return;const key=e.n.toLowerCase();const o=M[key]||(M[key]={n:e.n,sets:0,vol:0,w:0,e1:0,sessions:0,mode:e.mode||'weight',maxr:0});o.sets+=n;o.vol+=b.vol;o.sessions++;if(b.w>o.w)o.w=b.w;if(b.e1>o.e1)o.e1=b.e1;if(b.r>o.maxr)o.maxr=b.r};
  Object.keys(ST.workoutLog).forEach(k=>{const r=ST.workoutLog[k];if(!isWorkout(r))return;const M=k>=R.a&&k<=R.end?cur:k>=R.pa&&k<=R.pb?prev:null;if(!M)return;r.sections.forEach(s=>s.exs.forEach(e=>add(M,k,e)))});
  return Object.values(cur).map(o=>{const p=prev[o.n.toLowerCase()];o.prev=p||null;return o}).sort((x,y)=>y.sets-x.sets||y.vol-x.vol)}
/* muscles: primary sets, secondary estimate, days trained, volume where it's a main muscle, last trained (whole log) */
function daMuscles(R){const M={};REGIONS.forEach(m=>M[m]={m,prim:0,sec:0,days:new Set(),vol:0,last:null,ex:{}});const t=todayS();
  Object.keys(ST.workoutLog).sort().forEach(k=>{if(k>t)return;const r=ST.workoutLog[k];if(!isWorkout(r))return;const inR=k>=R.a&&k<=R.end;
    r.sections.forEach(s=>s.exs.forEach(e=>{const n=(e.sets||[]).filter(daSetOk).length;if(!n)return;const mm=exMuscles(e.n);const vol=exBest(e).vol;
      mm.prim.forEach(m=>{const o=M[m];if(!o)return;o.last=k;if(inR){o.prim+=n;o.days.add(k);o.vol+=vol;o.ex[e.n]=(o.ex[e.n]||0)+n}});
      if(inR)mm.sec.forEach(m=>{if(mm.prim.indexOf(m)<0&&M[m])M[m].sec+=n/2})}))});
  return REGIONS.map(m=>{const o=M[m];o.freq=o.days.size;o.since=o.last?Math.round((pd(t)-pd(o.last))/864e5):null;return o})}
/* insights: each one is a sentence backed by numbers that are shown with it */
function daInsights(R){const out=[],u=unit();const S=daStats(R.a,R.end),P=daStats(R.pa,R.pb);const per={week:'week',month:'month',year:'year',custom:'period'}[R.id];const lastPer=R.id==='custom'?'the previous period':'last '+per;
  if(!S.workouts)return out;
  const rings=daRings(R);
  if(R.off===0&&R.id==='week')out.push({ic:'check',t:`You completed ${S.workouts} workout${S.workouts===1?'':'s'} this week${rings.workouts.v>=rings.workouts.t?', hitting your goal of '+rings.workouts.t:' of the '+rings.workouts.t+' you aim for'}.`,why:'Completed workouts in your log.'});
  else out.push({ic:'check',t:`You completed ${S.workouts} workout${S.workouts===1?'':'s'} ${R.off===0?'so far this '+per:'in '+R.label.toLowerCase().replace(/^last /,'last ')}.`,why:'Completed workouts in your log.'});
  if(S.prs)out.push({ic:'trophy',t:`You set ${S.prs} new personal record${S.prs===1?'':'s'}${(()=>{const ev=prAll().events.filter(e=>e.d>=R.a&&e.d<=R.end);const names=[...new Set(ev.map(e=>e.n))].slice(0,3);return names.length?': '+names.join(', '):''})()}.`,why:'A record is a heavier top set, or more reps/time/distance where that is what you track.',pr:true});
  const L=daExList(R).filter(o=>o.prev&&o.mode==='weight'&&o.w>0&&o.prev.w>0);let best=null;L.forEach(o=>{const d=(o.w-o.prev.w)/o.prev.w;if(Math.abs(d)>=0.025&&(!best||Math.abs(d)>Math.abs(best.d)))best={o,d}});
  if(best){const o=best.o;out.push({ic:best.d>0?'up':'down',t:`${o.n}: your heaviest set went ${best.d>0?'up':'down'} from ${toDisp(o.prev.w)} to ${toDisp(o.w)} ${u} compared with ${lastPer}.`,why:`Heaviest completed set in each period (${o.prev.sessions} vs ${o.sessions} session${o.sessions===1?'':'s'}).`})}
  const vp=daPct(S.vol,P.vol);if(vp!=null&&Math.abs(vp)>=10&&P.workouts>0)out.push({ic:'chart',t:`Training volume is ${vp>0?'up':'down'} ${Math.abs(vp)}% compared with ${R.partial?'the same point '+lastPer:lastPer} (${fmtMass(P.vol)} → ${fmtMass(S.vol)}).`,why:'Weight × reps of completed working sets.'});
  const MU=daMuscles(R);const by=m=>MU.find(x=>x.m===m);const pairs=[['Chest','Back'],['Quads','Hamstrings']];
  pairs.forEach(([x,y])=>{const A=by(x),B=by(y);if(!A||!B)return;if((A.freq>=2||B.freq>=2)&&Math.abs(A.freq-B.freq)>=2){const [hi,lo]=A.freq>B.freq?[A,B]:[B,A];out.push({ic:'body',t:`You trained ${hi.m.toLowerCase()} on ${hi.freq} day${hi.freq===1?'':'s'} ${R.off===0?'this '+per:'in this period'}${lo.freq?` and ${lo.m.toLowerCase()} on ${lo.freq} day${lo.freq===1?'':'s'}`:`, and ${lo.m.toLowerCase()} not at all`}.`,why:'Days with at least one working set where it is a main muscle (estimated from the exercise).'})}});
  const stale=MU.filter(o=>o.last&&o.since>=10&&['Chest','Back','Shoulders','Quads','Hamstrings','Glutes'].includes(o.m)).sort((x,y)=>y.since-x.since)[0];
  if(stale&&R.off===0)out.push({ic:'clock',t:`${stale.m} was last trained ${stale.since} days ago.`,why:'Most recent completed set where it is a main muscle.'});
  return out.slice(0,5)}

/* =====================================================================
   Dashboard UI
   ===================================================================== */
I.share=I.share||'<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>';
I.body=I.body||'<circle cx="12" cy="4.5" r="2"/><path d="M5 9h14M12 9v6M9 21l3-6 3 6"/>';
I.prev=I.prev||'<path d="m14.5 6-6 6 6 6"/>';
const DA_PER={week:'Week',month:'Month',year:'Year',custom:'Custom'};
function daCmpTxt(R){if(R.id==='custom')return R.partial?`the same ${R.elapsed} days of the previous period`:'the previous period of equal length';const w={week:'week',month:'month',year:'year'}[R.id];return R.partial?`the same point last ${w}`:`the ${w} before`}
function daDelta(cur,prev,P){if(!P||!P.workouts)return `<span class="dd none">Nothing to compare yet</span>`;const p=daPct(cur,prev);if(p==null)return cur>0?`<span class="dd up">${ic('up',12)}New</span>`:`<span class="dd none">—</span>`;if(p===0)return `<span class="dd">Same</span>`;return `<span class="dd ${p>0?'up':'down'}">${ic(p>0?'up':'down',12)}${Math.abs(p)}%</span>`}
function daPeriodBar(R){return `<div class="dpb"><div class="seg dseg" role="group" aria-label="Period">${['week','month','year','custom'].map(k=>`<button class="${DP.id===k?'on':''}" aria-pressed="${DP.id===k}" onclick="${k==='custom'?'daCustom()':`DP={id:'${k}',off:0};rProgress()`}">${DA_PER[k]}</button>`).join('')}</div>
  <div class="dnav"><button class="icon-btn" onclick="DP.off++;rProgress()" aria-label="Previous ${DA_PER[DP.id].toLowerCase()}">${ic('prev',18)}</button><div class="dnav-l"><b>${H(R.label)}</b><span>${shortDate(R.a)} – ${shortDate(R.b)}</span></div><button class="icon-btn" onclick="DP.off=Math.max(0,DP.off-1);rProgress()" aria-label="Next ${DA_PER[DP.id].toLowerCase()}" ${DP.off===0?'disabled':''}>${ic('chev',18)}</button></div></div>`}
function daCustom(){const c=ST.settings.dashCustom||{a:addD(todayS(),-29),b:todayS()};const first=Object.keys(ST.workoutLog).sort()[0]||todayS();
  openSheet(`<div class="h2">Custom period</div><div class="small" style="margin-top:4px">Pick any start and end date. Comparisons use the same number of days just before it.</div>
  <div class="dc-row"><label class="dc-f"><span>From</span><input type="date" id="dc-a" class="inp" value="${c.a}" max="${todayS()}"></label><label class="dc-f"><span>To</span><input type="date" id="dc-b" class="inp" value="${c.b}" max="${addD(todayS(),366)}"></label></div>
  <div class="chipwrap" style="margin-top:10px">${[['Last 30 days',addD(todayS(),-29),todayS()],['Last 90 days',addD(todayS(),-89),todayS()],['All time',first,todayS()]].map(([l,a,b])=>`<button class="chip" onclick="$('dc-a').value='${a}';$('dc-b').value='${b}'">${l}</button>`).join('')}</div>
  <button class="btn btn-p btn-w" style="margin-top:16px" onclick="daApplyCustom()">Show this period</button>`)}
function daApplyCustom(){let a=$('dc-a').value,b=$('dc-b').value;if(!a||!b){toast('Pick both dates');return}if(a>b){const x=a;a=b;b=x}ST.settings.dashCustom={a,b};save();DP={id:'custom',off:0};closeSheet();rProgress()}
/* concentric rings */
function daRingSVG(g,size){const cx=size/2,sw=size*.085,gap=size*.03;const rs=[cx-sw/2-2,cx-sw*1.5-gap-2,cx-sw*2.5-gap*2-2];const keys=['workouts','sets','cons'];
  return `<svg class="drings" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">${keys.map((k,i)=>{const r=rs[i],c=2*Math.PI*r,off=c*(1-g[k].pct/100);return `<circle cx="${cx}" cy="${cx}" r="${r}" class="dr-t dr${i+1}" stroke-width="${sw}"/><circle cx="${cx}" cy="${cx}" r="${r}" class="dr-f dr${i+1}" stroke-width="${sw}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-off="${off.toFixed(1)}" transform="rotate(-90 ${cx} ${cx})"/>`}).join('')}</svg>`}
function daRingsCard(R,g){const row=(i,l,v,t,sub)=>`<div class="drl"><i class="dot dr${i}"></i><div><div class="drl-l">${l}</div><div class="drl-v"><span class="cnt">${v}</span><small>${t}</small></div>${sub?`<div class="drl-s">${sub}</div>`:''}</div></div>`;
  const left=Math.max(0,g.workouts.t-g.workouts.v);
  return `<button class="card dcard drcard" onclick="daRingSheet()" aria-label="Goals: ${g.workouts.v} of ${g.workouts.t} workouts, ${g.sets.v} of ${g.sets.t} working sets, consistency ${g.cons.v==null?'not measurable yet':g.cons.v+' percent'} of ${g.cons.t} percent target. Open details">
   ${daRingSVG(g,148)}<div class="drls">${row(1,'Workouts',g.workouts.v,' / '+g.workouts.t)}${row(2,'Working sets',g.sets.v,' / '+g.sets.t)}${row(3,'Consistency',g.cons.v==null?'—':g.cons.v,g.cons.v==null?'':'%',g.cons.due?`${g.cons.done} of ${g.cons.due} planned`:'No planned days yet')}</div>
   <div class="drfoot">${R.off===0&&R.partial?(left?`${left} more workout${left===1?'':'s'} to reach your goal`:'Workout goal reached'):'Tap for the breakdown and to change targets'}</div></button>`}
function daRingSheet(){const R=daRange(DP.id,DP.off),g=daRings(R),T=daTargets();
  const hist=k=>{const rows=[];for(let i=5;i>=0;i--){const Q=daRange(DP.id,DP.off+i);const G=daRings(Q);rows.push({l:DP.id==='week'?shortDate(Q.a):DP.id==='month'?pd(Q.a).toLocaleDateString('en-US',{month:'short'}):DP.id==='year'?Q.a.slice(0,4):shortDate(Q.a),v:k==='cons'?(G.cons.v||0):G[k].v,t:k==='cons'?G.cons.t:G[k].t})}const mx=Math.max(1,...rows.map(r=>Math.max(r.v,r.t)));
    return `<div class="dh-bars" role="img" aria-label="Last 6 periods: ${rows.map(r=>r.l+' '+r.v).join(', ')}">${rows.map((r,i)=>`<div class="dh-b"><div class="dh-col"><i class="dr${['workouts','sets','cons'].indexOf(k)+1} ${r.v>=r.t?'hit':''}" style="height:${Math.max(3,r.v/mx*100)}%"></i><em style="bottom:${r.t/mx*100}%"></em></div><span>${r.l}</span></div>`).join('')}</div>`};
  const step=(key,d,lab)=>`<div class="stepper"><button onclick="daTarget('${key}',${-d})" aria-label="Lower ${lab} target">${ic('down',18)}</button><b>${key==='consTarget'?T.cons+'%':key==='setsTarget'?T.sets:T.workouts}</b><button onclick="daTarget('${key}',${d})" aria-label="Raise ${lab} target">${ic('up',18)}</button></div>`;
  const sec=(i,title,body,how,stepper)=>`<div class="drs"><div class="drs-h"><i class="dot dr${i}"></i><b>${title}</b></div>${body}<div class="drs-t"><span>Target per week</span>${stepper}</div><div class="small">${how}</div></div>`;
  openSheet(`<div class="h2">Your goals · ${H(R.label)}</div>
   ${sec(1,'Workouts',`<div class="drs-v"><b>${g.workouts.v}</b> of ${g.workouts.t} ${R.partial&&g.workouts.v<g.workouts.t?`· ${g.workouts.t-g.workouts.v} to go`:g.workouts.v>=g.workouts.t?'· goal reached':''}</div>${hist('workouts')}`,`Completed workouts (rest days don’t count). Goal = weekly target × ${(R.n/7).toFixed(R.n%7?1:0)} week${R.n===7?'':'s'} in this period.`,step('weeklyTarget',1,'workouts'))}
   ${sec(2,'Working sets',`<div class="drs-v"><b>${g.sets.v}</b> of ${g.sets.t}${R.partial&&g.sets.v<g.sets.t?` · ${g.sets.t-g.sets.v} to go`:''}</div>${hist('sets')}`,'Completed sets, warm-ups left out. Every exercise type counts.',step('setsTarget',5,'sets'))}
   ${sec(3,'Consistency',`<div class="drs-v"><b>${g.cons.v==null?'—':g.cons.v+'%'}</b> ${g.cons.due?`· ${g.cons.done} of ${g.cons.due} planned workouts done so far`:'· no planned workouts in this period yet'}</div>${hist('cons')}`,'Planned workout days up to today that you completed. Days you didn’t plan don’t lower it.',step('consTarget',5,'consistency'))}
   <div class="small" style="margin-top:12px">These are your own goals, not fitness measurements.</div>`)}
function daTarget(key,d){const se=ST.settings,T=daTargets();if(key==='weeklyTarget')se.weeklyTarget=Math.max(1,Math.min(7,T.workouts+d));if(key==='setsTarget')se.setsTarget=Math.max(5,Math.min(200,T.sets+d));if(key==='consTarget')se.consTarget=Math.max(50,Math.min(100,T.cons+d));save();daRingSheet();rProgress()}
/* area chart (gradient) and bars */
function daArea(ser,key,h,cum){if(cum){let run=0;ser=ser.map(s=>{run+=s.fut?0:s[key];return Object.assign({},s,{[key]:run})})}const pts=ser.filter(s=>!s.fut);if(pts.length<1)return'';const W=300,mx=Math.max(1,...pts.map(s=>s[key]));const n=ser.length;const X=i=>n===1?W/2:(i/(n-1))*W,Y=v=>h-4-(v/mx)*(h-12);
  const P=pts.map((s,i)=>[X(i),Y(s[key])]);const line=P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');const area=line+` L${P[P.length-1][0].toFixed(1)} ${h} L${P[0][0].toFixed(1)} ${h} Z`;const id='dg'+key;
  return `<svg class="darea" viewBox="0 0 ${W} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--coral)" stop-opacity=".34"/><stop offset="1" stop-color="var(--coral)" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#${id})"/><path d="${line}" fill="none" stroke="var(--coral)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`}
function daBars(ser,key,cls){const mx=Math.max(1,...ser.map(s=>s[key]));return `<div class="dbars ${cls||''}">${ser.map(s=>`<i class="${s.fut?'fut':''} ${s[key]?'':'z'}" style="height:${s.fut?6:Math.max(6,s[key]/mx*100)}%"></i>`).join('')}</div>`}
/* bento tiles */
function daTiles(R,S,P,ser){const t=(k,l,v,d,extra,cls)=>`<button class="card dtile ${cls||''}" onclick="daMetric('${k}')" aria-label="${l}: ${String(v).replace(/<[^>]+>/g,'')}. Open details"><div class="dt-l">${l}</div><div class="dt-v cnt">${v}</div>${d}${extra||''}</button>`;
  return `<div class="dbento">
   ${t('vol','Volume',S.vol?Math.round(unit()==='lb'?S.vol*LB:S.vol).toLocaleString('en-US')+`<small> ${unit()}</small>`:'0',daDelta(S.vol,P.vol,P)+'<span class="dt-n">Running total</span>',daArea(ser,'vol',56,true),'wide')}
   ${t('workouts','Workouts',S.workouts,daDelta(S.workouts,P.workouts,P),daBars(ser,'workouts'))}
   ${t('mins','Time trained',S.mins?fmtHM(S.mins):'—',S.mins?daDelta(S.mins,P.mins,P):'<span class="dd none">Add arrive/leave times</span>')}
   ${t('sets','Working sets',S.sets,daDelta(S.sets,P.sets,P))}
   ${t('reps','Reps',S.reps.toLocaleString('en-US'),daDelta(S.reps,P.reps,P))}
   ${t('exs','Exercises',S.exs,daDelta(S.exs,P.exs,P))}
   ${t('prs','Records beaten',S.prs,S.prs?'<span class="dd up">'+ic('trophy',12)+'New best'+(S.prs===1?'':'s')+'</span>':'<span class="dd none">None in this period</span>','',S.prs?'pr':'')}
  </div>`}
function daMetric(k){const R=daRange(DP.id,DP.off),S=daStats(R.a,R.end),P=daStats(R.pa,R.pb),ser=daSeries(R.a,R.b);
  const meta={vol:['Volume','Weight × reps of completed working sets. Warm-ups, timed and distance sets are left out; one-side sets count both sides; bodyweight exercises count only added weight. This is total work you logged, not how much you can lift at once.',v=>fmtMass(v)],workouts:['Workouts','Completed workouts. Rest days don’t count.',v=>String(v)],mins:['Time trained','From the arrive and leave times of completed workouts.',v=>fmtHM(v)],sets:['Working sets','Completed sets, warm-ups left out.',v=>String(v)],reps:['Reps','Reps in completed working sets. One-side sets count both sides.',v=>v.toLocaleString('en-US')],prs:['Records beaten','New personal bests set in this period.',v=>String(v)],exs:['Exercises','Different exercises with at least one completed working set.',v=>String(v)]}[k];
  const key=k==='prs'||k==='exs'?null:k;const mx=key?Math.max(1,...ser.map(s=>s[key])):1;const per=S.workouts?(k==='vol'?fmtMass(S.vol/S.workouts):k==='sets'?(S.sets/S.workouts).toFixed(1):k==='reps'?Math.round(S.reps/S.workouts):k==='mins'?fmtHM(S.mins/S.workouts):''):'';
  let body='';
  if(k==='exs'){const L=daExList(R);body=`<div class="card" style="padding:4px 16px;margin-top:12px">${L.map(o=>`<button class="lrow" onclick="closeSheet();setTimeout(()=>daExSheet(${J(o.n)}),280)"><div class="lrow-b"><div class="lrow-t">${H(o.n)}</div><div class="lrow-s">${o.sets} sets</div></div>${ic('chev',16)}</button>`).join('')}</div>`}else if(k==='prs'){const ev=prAll().events.filter(e=>e.d>=R.a&&e.d<=R.end).reverse();body=ev.length?`<div class="card" style="padding:4px 16px;margin-top:12px">${ev.map(e=>`<button class="lrow" onclick="closeSheet();setTimeout(()=>daExSheet(${J(e.n)}),280)"><div class="lrow-b"><div class="lrow-t">${H(e.n)}</div><div class="lrow-s">${relDay(e.d)} · ${{w:'heaviest set',r:'most reps',sec:'longest time',dist:'longest distance'}[e.kind]||'best'}</div></div><b>${e.kind==='w'?fmtW(e.v):e.kind==='r'?e.v+' reps':e.kind==='sec'?e.v+' s':e.v}</b></button>`).join('')}</div>`:'<div class="empty" style="margin-top:12px">No new records in this period. Records come from heavier top sets or more reps on bodyweight moves.</div>'}
  else {const ev=Math.ceil(ser.length/8);body=`<div class="dm-chart" role="img" aria-label="${meta[0]} by ${ser.length>40?'month':ser.length>31?'week':'day'}: ${ser.filter(s=>!s.fut&&s[key]).map(s=>s.l+' '+meta[2](s[key])).join(', ')||'none yet'}">${ser.map((s,i)=>`<div class="dm-b"><div class="dm-col"><i class="${s.fut?'fut':''}" style="height:${s.fut?0:Math.max(s[key]?4:0,s[key]/mx*100)}%"></i></div><span>${ser.length<=12||i%ev===0?s.l:'&nbsp;'}</span></div>`).join('')}</div>`}
  openSheet(`<div class="h2">${meta[0]} · ${H(R.label)}</div><div class="dm-top"><div><div class="dm-v">${meta[2](S[k])}</div><div class="small">${per?`${per} per workout`:''}</div></div><div class="dm-cmp"><span>${daCmpTxt(R)}</span><b>${P.workouts?meta[2](P[k]):'—'}</b>${daDelta(S[k],P[k],P)}</div></div>${body}<div class="small" style="margin-top:12px;line-height:1.5">${meta[1]}</div>`)}
/* insights */
function daInsightsCard(R){const L=daInsights(R);if(!L.length)return `<div class="card dcard dins"><div class="dins-h">What your log shows</div><div class="small" style="margin-top:6px">${R.off===0?'Finish a workout in this period and Ginou will point out what changed, using only what you logged.':'No workouts were logged in this period.'}</div></div>`;
  return `<div class="card dcard dins"><div class="dins-h">What your log shows</div><ul>${L.map(x=>`<li class="${x.pr?'pr':''}"><span class="dins-ic">${ic(x.ic==='chart'?'chart':x.ic==='body'?'body':x.ic,16)}</span><div><div>${H(x.t)}</div><div class="dins-w">${H(x.why)}</div></div></li>`).join('')}</ul></div>`}
/* exercises */
function daSpark(name){const h=daExHistory(name).filter(x=>x.mode==='weight'?x.w>0:x.maxr>0).slice(-8);if(h.length<2)return'';const v=h.map(x=>x.mode==='weight'?x.w:x.maxr);const mx=Math.max(...v),mn=Math.min(...v),sp=mx-mn||1;return `<svg class="dspark" viewBox="0 0 60 22" aria-hidden="true"><polyline fill="none" stroke="var(--coral)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${v.map((x,i)=>(i/(v.length-1)*58+1).toFixed(1)+','+(20-(x-mn)/sp*18).toFixed(1)).join(' ')}"/></svg>`}
function daExSection(R){const L=daExList(R);let h=`<div class="sec"><div class="h2">Exercises</div><span class="small">${L.length?L.length+' trained':''}</span></div>`;if(!L.length)return h+`<div class="empty">Exercises you complete in this period will be listed here with their trend.</div>`;
  return h+`<div class="card" style="padding:4px 16px">${L.slice(0,DA_EXN).map(o=>{const best=o.mode==='weight'&&o.w?fmtW(o.w):o.maxr?o.maxr+' reps':'';const d=o.prev&&o.mode==='weight'&&o.w&&o.prev.w?o.w-o.prev.w:null;return `<button class="lrow dexr" onclick="daExSheet(${J(o.n)})"><div class="lrow-b"><div class="lrow-t">${H(o.n)}</div><div class="lrow-s">${o.sets} set${o.sets===1?'':'s'}${o.vol?' · '+fmtMass(o.vol):''} · ${o.sessions} session${o.sessions===1?'':'s'}</div></div>${daSpark(o.n)}<div class="dexr-r"><b>${best}</b>${d?`<span class="dd ${d>0?'up':'down'}">${d>0?'+':'−'}${toDisp(Math.abs(d))}</span>`:''}</div></button>`}).join('')}</div>${L.length>DA_EXN?`<button class="btn btn-s btn-sm btn-w" style="margin-top:8px" onclick="DA_EXN+=10;rProgress()">Show more</button>`:''}`}
let DA_EXN=6,DA_EXM='w';
function daExSheet(name,metric){const h=daExHistory(name);if(metric)DA_EXM=metric;const mode=h.length?h[h.length-1].mode:'weight';const ms=mode==='weight'?[['w','Heaviest set'],['e1','Est. 1-rep max'],['vol','Volume']]:mode==='bw'?[['maxr','Most reps'],['w','Added weight']]:mode==='time'?[['sec','Longest hold']]:[['dist','Distance']];if(!ms.some(m=>m[0]===DA_EXM))DA_EXM=ms[0][0];
  const val=x=>DA_EXM==='w'||DA_EXM==='e1'||DA_EXM==='vol'?+toDisp(x[DA_EXM]):x[DA_EXM];const fmt=v=>DA_EXM==='w'||DA_EXM==='e1'?v+' '+unit():DA_EXM==='vol'?Math.round(v).toLocaleString('en-US')+' '+unit():DA_EXM==='maxr'?v+' reps':DA_EXM==='sec'?v+' s':v+' '+dunit();
  const pts=h.filter(x=>x[DA_EXM]>0);let chart='',sum='';
  if(pts.length){const v=pts.map(val);const mx=Math.max(...v),mn=Math.min(...v);const W=300,Hh=120,sp=(mx-mn)||mx||1,lo=mx===mn?0:mn;const P=v.map((y,i)=>[pts.length===1?W/2:i/(pts.length-1)*W,Hh-8-(y-lo)/sp*(Hh-22)]);const line=P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');const best=Math.max(...v);
    chart=`<div class="card dex-ch"><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" class="darea tall" role="img" aria-label="${ms.find(m=>m[0]===DA_EXM)[1]} over ${pts.length} session${(pts.length)===1?'':'s'}, from ${fmt(v[0])} to ${fmt(v[v.length-1])}"><defs><linearGradient id="dgx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--coral)" stop-opacity=".3"/><stop offset="1" stop-color="var(--coral)" stop-opacity="0"/></linearGradient></defs>${pts.length>1?`<path d="${line} L${W} ${Hh} L0 ${Hh} Z" fill="url(#dgx)"/><path d="${line}" fill="none" stroke="var(--coral)" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`:''}</svg><div class="dex-dots">${P.map((p,i)=>`<i class="${v[i]===best?'best':''}" style="left:${p[0]/W*100}%;top:${p[1]/Hh*100}%"></i>`).join('')}</div><div class="dex-ax small"><span>${shortDate(pts[0].k)}</span><span>${shortDate(pts[pts.length-1].k)}</span></div></div>`;
    const first=v[0],last=v[v.length-1];sum=`<div class="dex-sum"><div><span>Sessions</span><b>${h.length}</b></div><div><span>Best</span><b>${fmt(best)}</b></div><div><span>First → latest</span><b>${fmt(first)} → ${fmt(last)}</b></div></div>`}
  const rows=h.slice().reverse().slice(0,20).map(x=>{const sets=x.raw.filter(daSetOk).map(s=>mode==='time'?(s.sec||0)+'s':mode==='dist'?(s.dist||0)+dunit():(s.w?toDisp(s.w)+'×':'')+(s.r||0)).join(', ');return `<div class="dex-row"><div><b>${fmtDate(x.k)}</b><div class="small">${sets}${x.uni?' (each side)':''}</div></div>${x.e1&&DA_EXM==='e1'?`<span class="small">${toDisp(x.e1)} ${unit()}</span>`:''}</div>`}).join('');
  openSheet(`<div class="h2">${H(name)}</div><div class="small" style="margin-top:2px">${h.length?`${h.length} completed session${h.length===1?'':'s'}`:'No completed sets yet'}</div>
   ${h.length?`<div class="seg" style="margin-top:12px" role="group" aria-label="Measure">${ms.map(([k,l])=>`<button class="${DA_EXM===k?'on':''}" aria-pressed="${DA_EXM===k}" onclick="daExSheet(${J(name)},'${k}')">${l}</button>`).join('')}</div>${sum}${chart}${DA_EXM==='e1'?'<div class="small" style="margin-top:6px">Estimated with the Epley formula from sets of 12 reps or fewer. It is an estimate, not a tested max.</div>':''}<div class="dex-list">${rows}</div>`:'<div class="empty" style="margin-top:12px">Complete a set of this exercise to start its history.</div>'}
   <button class="btn btn-s btn-w" style="margin-top:12px" onclick="closeSheet();setTimeout(()=>openEx(${J(name)}),280)">${ic('info',16)}How to do it</button>`)}
/* muscles: body map (existing) + detail table */
function daMuscleTable(R){const M=daMuscles(R),core=['Chest','Back','Shoulders','Biceps','Triceps','Quads','Hamstrings','Glutes','Calves','Core'];const rows=M.filter(o=>core.includes(o.m)||o.prim||o.sec).sort((x,y)=>y.prim-x.prim||y.sec-x.sec||(x.since==null)-(y.since==null)||(x.since||0)-(y.since||0));
  const last=o=>o.since==null?(o.sec?'Only as helper':'Not logged yet'):o.since===0?'Trained today':o.since===1?'Yesterday':o.since+' days ago';
  return `<div class="card dmt" style="margin-top:10px"><div class="dmt-h"><span>Muscle</span><span>Sets</span><span>Days</span><span>Last trained</span></div>${rows.map(o=>`<button class="dmt-r ${MSEL===o.m?'on':''} ${o.prim?'':'idle'}" onclick="selMuscle('${o.m}')" aria-label="${o.m}: ${o.prim} main sets${o.sec?', about '+Math.round(o.sec*10)/10+' assisting':''}, ${o.freq} days, ${last(o)}"><span class="dmt-m">${o.m}${o.vol?`<em>${fmtMass(o.vol)}</em>`:''}</span><span><b>${o.prim}</b>${o.sec?`<i>+${Math.round(o.sec*10)/10}</i>`:''}</span><span>${o.freq||'—'}</span><span class="dmt-l ${o.since!=null&&o.since>=10?'old':''}">${last(o)}</span></button>`).join('')}<div class="small" style="padding:10px 2px 2px;line-height:1.5">Sets = working sets where it’s a main muscle; “+” is an estimated assist (half a set). Volume is the load of exercises where it’s a main muscle. Muscle involvement is estimated from each exercise, and none of this measures muscle growth.</div></div>`}
/* share */
function sharePeriod(){const R=daRange(DP.id,DP.off),g=daRings(R),S=g.S;const W=1080,Hh=1350,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const x=cv.getContext('2d');const F='-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",system-ui,sans-serif';
  x.fillStyle='#FFF7F3';x.fillRect(0,0,W,Hh);x.fillStyle='#E8572E';x.font='800 44px '+F;x.fillText('Ginou',90,140);x.fillStyle='#14161C';x.font='800 84px '+F;x.fillText(R.label,90,250);x.fillStyle='#5E6472';x.font='500 36px '+F;x.fillText(fmtDate(R.a)+' – '+fmtDate(R.b),90,305);
  const cx=W/2,cy=640,cols=['#E8572E','#E89422','#1F8F87'];['workouts','sets','cons'].forEach((k,i)=>{const r=230-i*70;x.lineWidth=52;x.lineCap='round';x.strokeStyle=cols[i]+'26';x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.stroke();const p=g[k].pct/100;if(p>0){x.strokeStyle=cols[i];x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.01,p));x.stroke()}});
  const st=[['Workouts',g.workouts.v+' / '+g.workouts.t],['Working sets',String(g.sets.v)],['Volume',fmtMass(S.vol)],['Time',S.mins?fmtHM(S.mins):'—']];st.forEach(([l,v],i)=>{const X=90+(i%2)*460,Y=1000+Math.floor(i/2)*140;x.fillStyle='#5E6472';x.font='600 32px '+F;x.fillText(l,X,Y);x.fillStyle='#14161C';x.font='800 60px '+F;x.fillText(v,X,Y+66)});
  x.fillStyle='#5E6472';x.font='500 26px '+F;x.fillText('From my Ginou workout log.'+(ST.profile.name?' · '+ST.profile.name:''),90,Hh-70);
  cv.toBlob(b=>{if(!b){toast('Couldn’t create the image');return}let f=null;try{f=new File([b],'ginou-progress.png',{type:'image/png'})}catch(e){}if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'My Ginou progress'}).catch(()=>{})}else{const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download='ginou-progress.png';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Image saved')}},'image/png')}
/* empty state for a brand-new log */
function daEmpty(){return `<div class="card dcard dempty"><svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="dr-t dr1" stroke-width="10"/><circle cx="60" cy="60" r="36" class="dr-t dr2" stroke-width="10"/><circle cx="60" cy="60" r="20" class="dr-t dr3" stroke-width="10"/></svg><div class="dempty-t">Your progress starts with one workout</div><div class="small" style="line-height:1.5">Finish a session and these rings, charts and insights fill in from what you actually log: sets, reps, weight and time. Nothing here is estimated until you train.</div><button class="btn btn-p" style="margin-top:14px" onclick="go('home')">${ic('play',14,'fill')}Go to today’s workout</button></div>`}
/* the Progress screen */
function rProgress(){rProgress0();const el=$('t-progress');const head=el.querySelector('.pagehead');const old=head&&head.nextElementSibling;
  const R=daRange(DP.id,DP.off);const any=Object.keys(ST.workoutLog).some(k=>isWorkout(ST.workoutLog[k]));
  if(head&&!head.querySelector('.dshare')&&any)head.insertAdjacentHTML('beforeend',`<button class="icon-btn dshare" onclick="sharePeriod()" aria-label="Share this period as an image">${ic('share',19)}</button>`);
  let h='';
  if(!any)h=daEmpty();
  else{const g=daRings(R),S=g.S,P=daStats(R.pa,R.pb),ser=daSeries(R.a,R.b);
    h=daPeriodBar(R)+`<div class="dcmp small">Changes compare with ${daCmpTxt(R)}.</div><div class="dgrid">${daRingsCard(R,g)}${daInsightsCard(R)}</div>${daTiles(R,S,P,ser)}`}
  const box=document.createElement('div');box.className='dash';box.innerHTML=h;
  if(old&&old.classList.contains('card'))old.replaceWith(box);else head.after(box);
  if(any){const s2=el.querySelector('.stats2');const after=document.createElement('div');after.innerHTML=daExSection(R)+muscleSection(R.a,R.end,R.label).replace(/<ul class="mlist">[\s\S]*?<\/ul>/,'').replace(/<div class="small" style="margin-top:6px">Number = [\s\S]*?<\/div>/,'')+daMuscleTable(R);(s2||box).after(after);
    const box2=document.createElement('div');box2.innerHTML=milestonesSection();const sp=el.querySelector('#power');(sp||after).after(box2)}
  requestAnimationFrame(()=>{el.querySelectorAll('.dr-f').forEach(c=>{c.getBoundingClientRect();c.style.strokeDashoffset=c.dataset.off});if(typeof countUp==='function')countUp(box)})}

/* =====================================================================
   Home: today's workout first, with one clear action
   ===================================================================== */
function heroSets(r){let d=0,n=0;r.sections.forEach(s=>s.exs.forEach(e=>(e.sets||[]).forEach(x=>{if(x.t==='warm')return;n++;if(x.done)d++})));return{d,n}}
function quickStart(t){if(!ST.workoutLog[t])ST.workoutLog[t]={planId:null,name:'Quick workout',type:'full',level:'Custom',cat:'',sections:[{label:'Exercises',exs:[]}],timeIn:'',timeOut:'',completed:false,started:false};save();startSession(t)}
function todayHero(t){const r=ST.workoutLog[t];const sg=r?null:suggestion(t);
  const wrap=(tag,name,meta,thumb,body,btn,extra)=>`<section class="card th" aria-label="Today’s workout"><div class="th-top">${thumb}<div class="th-b"><span class="today-tag">${tag}</span><div class="th-n">${name}</div>${meta?`<div class="th-m">${meta}</div>`:''}</div>${extra||''}</div>${body||''}${btn}</section>`;
  const det=`<button class="icon-btn th-det" onclick="selDayGo('${t}')" aria-label="Today’s schedule">${ic('cal',19)}</button>`;
  if(r&&r.type==='rest'&&!totalEx(r))return wrap('Rest day','Recover today','Rest won’t lower your consistency.',art('mobility','','sq56'),'',`<button class="btn btn-s btn-w th-go" onclick="quickStart('${t}')">${ic('plus',16)}Quick start anyway</button>`,det);
  if(r){const S=heroSets(r),mus=musclesOf(r).slice(0,2).join(' · ');const meta=`${est(r)} · ${exCount(totalEx(r))}${mus?' · '+H(mus):''}`;const thumb=art(recKind(r),recPhotoKey(r),'sq56');
    if(r.completed)return wrap('Done today',H(r.name),`${S.d} set${S.d===1?'':'s'} logged${r.timeIn&&r.timeOut?' · '+fmtHM(durMins(r.timeIn,r.timeOut)):''}`,thumb,'',`<button class="btn btn-s btn-w th-go" onclick="startSession('${t}')">${ic('list',16)}View workout</button>`,det);
    if(r.started||S.d>0){const pct=S.n?Math.round(S.d/S.n*100):0;return wrap('In progress',H(r.name),meta,thumb,`<div class="th-prog"><div class="bar"><i style="width:${pct}%"></i></div><span>${S.d} of ${S.n} sets done</span></div>`,`<button class="btn btn-p btn-w th-go" onclick="startSession('${t}')">${ic('play',15,'fill')}Resume workout</button>`,det)}
    return wrap('Scheduled',H(r.name),meta,thumb,'',`<button class="btn btn-p btn-w th-go" onclick="startSession('${t}')">${ic('play',15,'fill')}Start workout</button>`,det)}
  if(sg&&sg.day.type!=='rest')return wrap('Suggested for today',H(sg.day.name),`Next in ${H(sg.p.name)} · not scheduled yet`,`<span class="th-qs" aria-hidden="true">${ic('bolt',26)}</span>`,'',`<button class="btn btn-p btn-w th-go" onclick="addSuggested('${t}');startSession('${t}')">${ic('play',15,'fill')}Start ${H(sg.day.name)}</button><div class="th-alt"><button class="link" onclick="quickStart('${t}')">Empty workout</button><button class="link" onclick="openAssign('${t}')">Choose another</button></div>`);
  return wrap('Nothing scheduled','Quick start','Start an empty workout and add exercises as you go.',`<span class="th-qs" aria-hidden="true">${ic('bolt',26)}</span>`,'',`<button class="btn btn-p btn-w th-go" onclick="quickStart('${t}')">${ic('play',15,'fill')}Quick start</button><div class="th-alt"><button class="link" onclick="openAssign('${t}')">Choose a workout</button></div>`)}
function rHome(){rHome0();const el=$('t-home');const c=habitCard();if(c){const box=document.createElement('div');box.innerHTML=c;const secs=[...el.querySelectorAll('.sec')];const pw=secs.find(s=>/Ginou Power/.test(s.textContent));if(pw)pw.before(box);else el.appendChild(box)}
  const t=todayS();const sec=[...el.querySelectorAll('.sec')].find(s=>/Today's workout|Today’s workout/.test(s.textContent));if(sec){const nx=sec.nextElementSibling;if(nx)nx.remove();sec.remove()}
  const hero=document.createElement('div');hero.innerHTML=todayHero(t);const anchor=el.querySelector('.daily')||el.querySelector('.hm-top');if(anchor)anchor.after(hero.firstElementChild);else el.prepend(hero.firstElementChild);el.querySelectorAll('.cont').forEach(x=>x.remove());el.querySelectorAll('.cons').forEach(x=>x.remove());const wp=[...el.querySelectorAll('.sec')].find(s=>/Weekly progress/.test(s.textContent));if(wp){const n=wp.nextElementSibling;if(n)n.remove();wp.remove()}const cal=document.createElement('div');cal.innerHTML=weekCal();const dl=el.querySelector('.daily');const top=el.querySelector('.hm-top');if(top)top.after(cal.firstElementChild);if(dl)dl.remove()}
/* keep the rest timer from covering inputs while the keyboard is up (touch screens) */
document.addEventListener('focusin',e=>{const t=e.target;if(!t||!t.matches||!t.matches('input,textarea'))return;if(!t.closest('.ovl,.ov'))return;document.body.classList.add('kb');setTimeout(()=>{try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){}},250)});
document.addEventListener('focusout',()=>setTimeout(()=>{const a=document.activeElement;if(!(a&&a.matches&&a.matches('input,textarea')&&a.closest('.ovl,.ov')))document.body.classList.remove('kb')},120));

/* =====================================================================
   Workout complete: one centred column, drawn check, 2×2 stats
   ===================================================================== */
I.rep=I.rep||'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>';
function celebrate(){hideUndo()}
function feelHTML(k){const f=ST.feel[k];const o=[['easy','Easy','leaf'],['ok','About right','check'],['hard','Hard','flame']];return `<div class="feel fx-feel" id="feel" role="group" aria-label="How did that feel?"><div class="fx-q">How did that feel?</div><div class="fx-fo">${o.map(([v,l,i])=>`<button class="fx-f ${f===v?'on':''}" aria-pressed="${f===v}" onclick="setFeel('${k}','${v}')">${ic(i,18)}<span>${l}</span></button>`).join('')}</div>${f?`<div class="fx-fm" id="feel-m">${feelMsg(f)}</div>`:'<div id="feel-m"></div>'}</div>`}
function finishNow(){const k=SESS,r=ST.workoutLog[k];if(!r||r.completed)return;const st=sessStats(r);
  const lifeBefore=volBetween('0000','9999')-st.vol;const prs=sessionPRs(r,k);
  r.completed=true;r.started=true;if(k===todayS()&&!r.endedAt){r.endedAt=new Date().toISOString();if(r.timeIn&&!r.timeOut)r.timeOut=nowHM()}ST.openSess=null;ST.timer=null;save();
  const m=durMins(r.timeIn,r.timeOut)||(r.startedAt&&r.endedAt?Math.round(elapsedSec(r,k)/60):0);const life=lifeBefore+st.vol;const P=powerOf(st.vol),newly=POWER.filter(p=>p.kg>lifeBefore&&p.kg<=life);const s=streaks();
  const tile=(i,ico,v,l)=>`<div class="fx-st" style="--i:${i}"><span class="fx-si">${ic(ico,17)}</span><div class="fx-sv">${v}</div><div class="fx-sl">${l}</div></div>`;
  const nm=newly[newly.length-1];
  $('finish').innerHTML=`<div class="fx">
   <div class="fx-hero"><div class="fx-badge" aria-hidden="true"><span class="fx-halo"></span><svg viewBox="0 0 72 72" width="72" height="72"><circle cx="36" cy="36" r="36" class="fx-cir"/><path d="M22 37.5l9 9 19-20" class="fx-chk"/></svg></div>
    <h1 class="fx-t">Workout complete</h1><p class="fx-s">${H(r.name)} · ${relDay(k)}</p><p class="fx-line">${finishLine(k)}</p></div>
   <div class="fx-stats">${tile(0,'clock',m?fmtHM(m):'—','Duration')}${tile(1,'list',st.done,'Sets')}${tile(2,'rep',st.reps,'Reps')}${tile(3,'dumbbell',fmtMass(st.vol),'Volume')}</div>
   ${prs.length?`<div class="fx-pr fx-in" style="--i:4">${ic('trophy',18)}<div><b>New personal record${prs.length>1?'s':''}</b><span>${prs.map(p=>H(p.n)+' '+H(p.txt)).join(', ')}</span></div></div>`:''}
   ${st.vol>0&&ST.settings.showPower!==false?`<div class="fx-pw fx-in" style="--i:5">${pwBadge(P.ref||POWER[0],52,!P.ref)}<div class="fx-pwb"><div class="fx-cap">Ginou Power · this workout</div><div class="fx-pwt">${P.ref?'≈ '+fmtCount(P.count)+' × '+H(P.ref.n):'On the way to '+H(POWER[0].n)}</div><div class="fx-note">${fmtMass(st.vol)} of total volume, added up across your sets. A fun comparison, not a single lift.</div></div></div>`:''}
   ${nm?`<div class="fx-ms fx-in" style="--i:6">${pwBadge(nm,76)}<div class="fx-msb"><span class="fx-tag">Lifetime milestone unlocked</span><div class="fx-mst">${H(nm.n)}</div><div class="fx-note">You’ve lifted ${fmtMass(life)} in total since you started, more than ${/^[AEIOU]/i.test(nm.n)?'an':'a'} ${H(nm.n.replace(/^RMS /,'the RMS ').toLowerCase().replace('the rms titanic','the RMS Titanic').replace('statue of liberty','Statue of Liberty').replace('eiffel tower','Eiffel Tower'))} weighs (about ${fmtMass(nm.kg)}). This adds up all your logged sets, not one lift.</div><button class="btn btn-s btn-sm fx-share" onclick="shareCard('milestone',${J(nm.n)})">${ic('upload',15)}Share milestone</button></div></div>`:''}
   ${newMilestonesHTML(k)}
   ${feelHTML(k)}
   <p class="fx-rest">${s.cur>1?`${s.cur}-day streak. `:''}Rest and recovery are part of the plan too.</p>
   <div class="fx-foot fin-done">${!nm&&st.vol>0?`<button class="btn btn-s fx-sh" onclick="shareCard('session','${k}')" aria-label="Share this workout">${ic('upload',18)}</button>`:''}<button class="btn btn-p fx-done" onclick="$('finish').classList.remove('show');closeSession()">Done</button></div>
  </div>`;
  $('finish').classList.add('show');$('finish').scrollTop=0;celebrate()}

/* =====================================================================
   Home: weekly consistency calendar
   ===================================================================== */
let HW=0;
function wcState(k){const t=todayS(),r=ST.workoutLog[k],st=dayStatus(k);
  if(st==='done')return 'done';if(st==='progress')return 'prog';if(st==='partial')return 'part';if(st==='rest')return 'rest';if(st==='missed')return 'miss';if(st==='planned')return 'plan';
  if((ST.checkins||{})[k])return 'ci';return k>t?'fut':'none'}
const WC_LBL={done:'Workout done',prog:'In progress',part:'Partly done',rest:'Rest day',miss:'Planned, not done',plan:'Workout planned',ci:'Checked in',fut:'Nothing planned',none:'Nothing logged'};
function wcDot(s){return s==='done'?ic('check',16):s==='rest'?ic('leaf',14):s==='ci'?ic('bolt',13):s==='prog'||s==='part'?'<i class="wc-half"></i>':''}
function weekCal(){const t=todayS(),ws=addD(weekStart(t),-7*HW),we=addD(ws,6);const lab=HW===0?'This week':HW===1?'Last week':`${shortDate(ws)} – ${shortDate(we)}`;
  let days='';for(let i=0;i<7;i++){const k=addD(ws,i),s=wcState(k),r=ST.workoutLog[k],D=pd(k);const mins=r&&r.completed&&r.type!=='rest'?recMins(r,k):0;
    days+=`<button class="wc-d ${k===t?'today':''}" onclick="wcDay('${k}')" aria-label="${D.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}: ${WC_LBL[s]}${r&&r.type!=='rest'?', '+H(r.name):''}${mins?', '+fmtHM(mins):''}${k===t?', today':''}"><span class="wc-wd">${D.toLocaleDateString('en-US',{weekday:'short'})}</span><span class="wc-c s-${s}">${wcDot(s)}</span><span class="wc-n">${D.getDate()}</span><span class="wc-m">${mins?fmtHM(mins):s==='rest'?'Rest':'&nbsp;'}</span></button>`}
  // weekly numbers from the log
  const end=we>t?t:we;let due=0,done=0,mins=0,rest=0;for(let i=0;i<7;i++){const k=addD(ws,i);if(k>end)break;const r=ST.workoutLog[k];if(!r)continue;if(r.type==='rest'){rest++;continue}due++;if(r.completed){done++;mins+=recMins(r,k)}}
  let wdone=0;for(let i=0;i<7;i++){const r=ST.workoutLog[addD(ws,i)];if(r&&r.completed&&r.type!=='rest')wdone++}const tgt=ST.settings.weeklyTarget||4;
  const hist=[];for(let w=7;w>=0;w--){const s0=addD(weekStart(t),-7*(w+HW));let d=0,u=0;for(let i=0;i<7;i++){const k=addD(s0,i);if(k>t)break;const r=ST.workoutLog[k];if(!r||r.type==='rest')continue;u++;if(r.completed)d++}hist.push({s0,d,u,cur:w===0})}
  const sk=streakInfo();const ms=sk.weeks>=2?`${sk.weeks} weeks in a row on goal`:sk.best>=7?`Best run: ${sk.best} days`:'';
  const txt=dailyLine(),pool=dailyLine.pool;const act=HW===0&&(pool==='risk'||pool==='rest')&&!streakInfo().todayDone?`<button class="dl-act ghost wc-act" onclick="openStreak()">${ic('bolt',14)}Check in for today</button>`:'';
  const anyHist=hist.some(h=>h.u);const sumTxt=`<b>${wdone} of ${tgt}</b> workouts ${HW===0?'this week':'that week'}${wdone>=tgt?' · goal reached':''}${mins?` · ${fmtHM(mins)}`:''}${due&&done<due&&HW>0?` · ${done} of ${due} planned done`:''}${rest&&HW===0?` · ${rest} rest day${rest===1?'':'s'}`:''}`;
  return `<section class="card wcal" aria-label="Today and this week">
   <p class="wc-msg">${H(txt)}</p>${act}
   <div class="wc-h"><button class="icon-btn" onclick="HW++;wcRedraw()" aria-label="Previous week">${ic('prev',16)}</button><span class="wc-hl">${lab}<span> · ${shortDate(ws)} – ${shortDate(we)}</span></span><button class="icon-btn" onclick="HW=Math.max(0,HW-1);wcRedraw()" aria-label="Next week" ${HW===0?'disabled':''}>${ic('chev',16)}</button></div>
   <div class="wc-days">${days}</div>
   <button class="wc-foot" onclick="go('progress')" aria-label="${wdone} of ${tgt} workouts ${HW===0?'this week':'that week'}${mins?', '+fmtHM(mins)+' trained':''}.${anyHist?' Planned workouts done in the last 8 weeks: '+hist.map(h=>h.u?Math.round(h.d/h.u*100)+'%':'none planned').join(', ')+'.':''}${ms?' '+ms+'.':''} Open Progress"><span class="wc-ft">${sumTxt}${ms?`<em>${ms}</em>`:''}</span>${anyHist?`<span class="wc-bars" aria-hidden="true">${hist.map(h=>`<i class="${h.cur?'cur':''} ${h.u?'':'z'}" style="--h:${h.u?Math.max(.14,h.d/h.u):.14}"></i>`).join('')}</span>`:''}${ic('chev',14)}</button>
  </section>`}
function wcRedraw(){const el=document.querySelector('.wcal');if(!el)return;const d=document.createElement('div');d.innerHTML=weekCal();el.replaceWith(d.firstElementChild)}
function wcDay(k){const r=ST.workoutLog[k],t=todayS(),s=wcState(k);const D=pd(k).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  let body='';
  if(r&&r.type!=='rest'){const st=sessStats(r);const mins=r.completed?recMins(r,k):0;
    const rows=r.sections.flatMap(se=>se.exs).map(e=>{const ok=(e.sets||[]).filter(x=>x.done&&x.t!=='warm');const m=e.mode||'weight';const txt=ok.length?ok.map(x=>m==='time'?(x.sec||0)+'s':m==='dist'?(x.dist||0)+dunit():(x.w?toDisp(x.w)+'×':'')+(x.r||0)).join(', '):`${(e.sets||[]).length} set${(e.sets||[]).length===1?'':'s'} planned`;return `<div class="wd-r"><b>${H(e.n)}</b><span>${txt}</span></div>`}).join('');
    body=`<div class="wd-top"><span class="wc-c s-${s}">${wcDot(s)}</span><div><div class="wd-n">${H(r.name)}</div><div class="small">${WC_LBL[s]}${mins?' · '+fmtHM(mins):''}</div></div></div>
     ${r.completed||st.done?`<div class="wd-st"><div><b>${st.done}</b><span>sets</span></div><div><b>${st.reps}</b><span>reps</span></div><div><b>${fmtMass(st.vol)}</b><span>volume</span></div></div>`:''}
     <div class="wd-list">${rows||'<div class="small">No exercises yet.</div>'}</div>
     <button class="btn btn-p btn-w" style="margin-top:14px" onclick="closeSheet();setTimeout(()=>${k>t&&!r.completed?`selDayGo('${k}')`:`startSession('${k}')`},250)">${r.completed?'Open workout':k>t?'View in schedule':s==='miss'?'Log it now':'Start workout'}</button>`}
  else if(r&&r.type==='rest')body=`<div class="wd-top"><span class="wc-c s-rest">${ic('leaf',14)}</span><div><div class="wd-n">Rest day</div><div class="small">Planned recovery. It never counts as a missed workout.</div></div></div>`;
  else body=`<div class="wd-top"><span class="wc-c s-${s}">${wcDot(s)}</span><div><div class="wd-n">${s==='ci'?'Checked in':'Nothing planned'}</div><div class="small">${s==='ci'?'You kept your streak with a check-in.':k>t?'Add a workout to plan this day.':'No workout was logged.'}</div></div></div><button class="btn btn-s btn-w" style="margin-top:14px" onclick="closeSheet();setTimeout(()=>openAssign('${k}'),250)">${k>=t?'Plan a workout':'Log a past workout'}</button>`;
  openSheet(`<div class="h2">${D}</div>${body}`)}
