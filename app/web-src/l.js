/* =====================================================================
   l.js — Phase 2: Exercise Library (o-lib), Exercise Detail (o-ex), Muscle discovery,
   and the in-workout picker rows. Load after xdb.js.
   Library state (search, tab, filters, sort, rows shown) lives in LIB, so it survives
   opening a detail page and coming back (the o-lib overlay stays underneath).
   ===================================================================== */
I.filter='<path d="M4 6.5h16M7 12h10M10 17.5h4"/>';
I.sortv='<path d="M7 4.5v15M4 16.5l3 3 3-3M17 19.5v-15M14 7.5l3-3 3 3"/>';
I.medal='<circle cx="12" cy="15" r="5"/><path d="M8.6 3.5h6.8L13 10.2M11 10.2 8.6 3.5"/>';
I.routine='<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>';
const LIB_TABS=[['all','All'],['fav','Favorites'],['recent','Recent'],['most','Most performed'],['custom','Custom'],['muscle','By muscle'],['equip','By equipment'],['cardio','Cardio'],['mob','Mobility'],['disc','Discover']];
const LIB_SORTS=[['az','A–Z'],['recent','Recently performed'],['most','Most performed'],['fav','Favorites first'],['diff','Difficulty'],['avail','Equipment availability']];
const LIB_SUBS=['Lats','Upper back','Traps','Lower back'];
const LIB_RAWSUB={lats:'Lats','middle back':'Upper back',traps:'Traps','lower back':'Lower back'};
const LIB_CATN={strength:'Strength',cardio:'Cardio',mobility:'Mobility & stretching',plyometrics:'Plyometrics',olympic:'Olympic lifts'};
const LIB_LV=['Beginner','Intermediate','Advanced'];
const LIB_STEP=60;
let LIB={tab:'all',q:'',f:{mus:[],sub:[],eq:[],lv:[],pat:[],cat:[],fit:false},sorts:{recent:'recent',most:'most'},lim:LIB_STEP,mv:'front',ml:false,n:0};
const libF0=()=>({mus:[],sub:[],eq:[],lv:[],pat:[],cat:[],fit:false});
const libPl=(n,w)=>n+' '+w+(n===1?'':'s');
/* ---------- data helpers ---------- */
function libCat(e){const c=String(e.cat||'').toLowerCase();if(c)return c==='warm-up'||c==='stretching'?'mobility':c;return e.muscle==='Cardio'?'cardio':e.muscle==='Mobility'?'mobility':'strength'}
function libLevel(e){const c=customEx(e.name);const m=c?null:MEDIA_L[String(e.name).toLowerCase()];let l=e.level||(m&&m.level)||(c&&c.meta&&c.meta.level)||'';l=String(l).toLowerCase();return l==='expert'?'Advanced':l?l[0].toUpperCase()+l.slice(1):''}
function libRegs(e){const mm=exMuscles(e.name)||{};let p=(mm.prim||[]).filter(m=>REGIONS.indexOf(m)>=0);if(!p.length&&REGIONS.indexOf(e.muscle)>=0)p=[e.muscle];return p}
function libSubs(e){if(customEx(e.name))return[];return(typeof EXDB!=='undefined'&&EXDB.backSub&&EXDB.backSub[e.name])||[]}
function libHave(){return ST.setup&&Array.isArray(ST.setup.equip)?ST.setup.equip:null}
function libIsCustom(e){return ST.customExercises.indexOf(e)>=0}
function libMusOK(e,f){if(!f.mus.length)return true;const r=libRegs(e);return f.mus.some(m=>{if(r.indexOf(m)<0)return false;if(m==='Back'&&f.sub.length)return libSubs(e).some(x=>f.sub.indexOf(x)>=0);return true})}
function libFilt(list,f){const have=f.fit?libHave():null;return list.filter(e=>(!f.eq.length||f.eq.indexOf(e.equip)>=0)&&(!f.lv.length||f.lv.indexOf(libLevel(e))>=0)&&(!f.pat.length||f.pat.indexOf(exPattern(e.name))>=0)&&(!f.cat.length||f.cat.indexOf(libCat(e))>=0)&&(!have||exFeasible(e.name,have))&&libMusOK(e,f))}
function libNF(){const f=LIB.f;return f.mus.length+f.eq.length+f.lv.length+f.pat.length+f.cat.length+(f.fit?1:0)}
function libSort(){return LIB.sorts[LIB.tab]||'az'}
function libBase(tab,C,Last){const A=allEx();
  if(tab==='fav')return A.filter(e=>isFav(e.name));if(tab==='recent')return A.filter(e=>Last[e.name]);if(tab==='most')return A.filter(e=>C[e.name]);
  if(tab==='custom')return ST.customExercises.slice();if(tab==='cardio')return A.filter(e=>e.muscle==='Cardio'||libCat(e)==='cardio');
  if(tab==='mob')return A.filter(e=>e.muscle==='Mobility'||libCat(e)==='mobility');return A}
function libSorted(list,s,C,Last){const az=(a,b)=>a.name.localeCompare(b.name);const L=list.slice();const have=libHave();
  if(s==='recent')L.sort((a,b)=>(Last[b.name]||'').localeCompare(Last[a.name]||'')||az(a,b));
  else if(s==='most')L.sort((a,b)=>(C[b.name]||0)-(C[a.name]||0)||az(a,b));
  else if(s==='fav')L.sort((a,b)=>(isFav(b.name)?1:0)-(isFav(a.name)?1:0)||az(a,b));
  else if(s==='diff'){const d=e=>{const i=LIB_LV.indexOf(libLevel(e));return i<0?9:i};L.sort((a,b)=>d(a)-d(b)||az(a,b))}
  else if(s==='avail'){const v=e=>{const q=exReq(e.name)||[];if(have)return exFeasible(e.name,have)?q.length:100+q.length;return q.length};L.sort((a,b)=>v(a)-v(b)||az(a,b))}
  else L.sort(az);return L}
/* list for the current tab: {groups:[{t,items}],n,total} */
function libItems(){const {C,Last}=exCounts();const tab=LIB.tab,q=LIB.q.trim(),s=libSort();const base=libBase(tab,C,Last);
  let L=libFilt(base,LIB.f);if(tab==='muscle'&&!LIB.f.mus.length)L=[];
  if(q)L=exSearch(q,L);if(!q||s!=='az')L=libSorted(L,s,C,Last);
  let groups;
  if(q&&s==='az')groups=[{t:'',items:L}];
  else if(tab==='recent'&&s==='recent'){const t=todayS(),w=addD(t,-6);const G={Today:[],'This week':[],Earlier:[]};L.forEach(e=>{const k=Last[e.name];G[k===t?'Today':k>=w?'This week':'Earlier'].push(e)});groups=Object.keys(G).filter(g=>G[g].length).map(g=>({t:g,items:G[g]}))}
  else if(tab==='equip'){const G={};L.forEach(e=>{(G[e.equip||'Other']=G[e.equip||'Other']||[]).push(e)});groups=Object.keys(G).sort((a,b)=>G[b].length-G[a].length||a.localeCompare(b)).map(g=>({t:g+' · '+G[g].length,items:G[g]}))}
  else if(s==='az'&&tab!=='most'){const G={};L.forEach(e=>{const c=(e.name[0]||'#').toUpperCase();const k=/[A-Z]/.test(c)?c:'#';(G[k]=G[k]||[]).push(e)});groups=Object.keys(G).sort().map(g=>({t:g,items:G[g]}))}
  else groups=[{t:'',items:L}];
  return{groups,n:L.length,total:base.length,C,Last}}
/* ---------- rows ---------- */
function libHL(name,terms){if(!terms||!terms.length)return H(name);const lo=name.toLowerCase(),mk=new Array(name.length).fill(0);terms.forEach(t=>{if(t.length<2)return;let i=lo.indexOf(t);while(i>=0){for(let j=i;j<i+t.length;j++)mk[j]=1;i=lo.indexOf(t,i+t.length)}});let o='',on=0;for(let i=0;i<name.length;i++){if(mk[i]&&!on){o+='<b class="hl">';on=1}else if(!mk[i]&&on){o+='</b>';on=0}o+=H(name[i])}return o+(on?'</b>':'')}
function libThumb(e){return art(exKind(e.muscle),'ex:'+String(e.name).toLowerCase(),'lth')}
function libRow(e,C,terms){const n=e.name,c=C[n]||0,fav=isFav(n),cu=libIsCustom(e);
  return `<div class="lrw" role="listitem"><button class="lrw-m" onclick="openEx(${J(n)})">${libThumb(e)}<span class="lrw-b"><span class="lrw-t">${libHL(n,terms)}</span><span class="lrw-s">${H(e.muscle||'General')} · ${H(e.equip||'—')}${cu?'<i class="lrw-tag">Custom</i>':''}</span></span>${c?`<span class="lrw-n" aria-label="done ${c} times">${c}×</span>`:''}</button><button class="lrw-f ${fav?'on':''}" aria-pressed="${fav}" aria-label="Favorite ${H(n)}" onclick="toggleFav(${J(n)})">${ic('star',20)}</button></div>`}
function libList(R,terms){let left=LIB.lim,h='';for(const g of R.groups){if(left<=0)break;const it=g.items.slice(0,left);left-=it.length;
    h+=`<div class="lib-g">${g.t?`<div class="lib-gh">${H(g.t)}</div>`:''}<div class="lgrp" role="list">${it.map(e=>libRow(e,R.C,terms)).join('')}</div></div>`}
  const rest=R.n-LIB.lim;if(rest>0)h+=`<button class="btn btn-s btn-w lib-more" onclick="libMore()">Show ${Math.min(rest,LIB_STEP)} more · ${rest} left</button>`;return h}
function libEmpty(ic_,t,b,btns){return `<div class="lib-empty"><span class="lib-ei">${ic(ic_,30)}</span><div class="lib-et">${t}</div>${b?`<div class="lib-eb">${b}</div>`:''}${btns||''}</div>`}
function libEmptyFor(R){const q=LIB.q.trim(),tab=LIB.tab;
  if(q)return libEmpty('search',`No exercises match “${H(q)}”`,'Check the spelling, try the muscle or equipment, or use fewer words.',`<div class="lib-eba"><button class="btn btn-p" onclick="libCreate(${J(q)})">${ic('plus',16)}Create “${H(q)}”</button><button class="btn btn-s" onclick="openDiscover(LIB.q)">${ic('globe',16)}Search online</button>${libNF()?'<button class="btn btn-s" onclick="libReset()">Reset filters</button>':''}</div>`);
  if(R.total&&libNF())return libEmpty('filter','No exercises match these filters.','',`<div class="lib-eba"><button class="btn btn-p" onclick="libReset()">Reset filters</button></div>`);
  if(tab==='fav')return libEmpty('star','No favorites yet','Tap the star on any exercise to keep it here.');
  if(tab==='recent'||tab==='most')return libEmpty('clock','Nothing performed yet','Exercises show up here once you log a set.');
  if(tab==='custom')return libEmpty('dumbbell','No custom exercises','Make your own when a movement isn’t in the library.',`<div class="lib-eba"><button class="btn btn-p" onclick="libCreate('')">${ic('plus',16)}Create exercise</button></div>`);
  return libEmpty('search','No exercises here yet','')}
/* ---------- overlay ---------- */
function openLib(o){o=o||{};if(o.reset)LIB.f=libF0();['mus','sub','eq','lv','pat','cat'].forEach(k=>{if(o[k])LIB.f[k]=o[k].slice()});if(o.tab)LIB.tab=o.tab;if(o.q!=null)LIB.q=o.q;LIB.lim=LIB_STEP;
  if(OV.indexOf('o-ex')>=0&&OV.indexOf('o-lib')>=0&&OV.indexOf('o-ex')>OV.indexOf('o-lib')){LXS=[];ovClose('o-ex')}
  closeSheet();const fresh=OV.indexOf('o-lib')<0;ovShow('o-lib',oLib);if(!fresh)libR(true)}
function libClose(){ovClose('o-lib')}
function libR(top){const el=$('o-lib');if(!el||OV.indexOf('o-lib')<0){const tl=$('tr-lib');if(tl){tl.innerHTML=oLib(true);libTabsFix();if(top){const y=tl.getBoundingClientRect().top+window.scrollY-60;if(window.scrollY>y)window.scrollTo(0,y)}}return}const st=el.scrollTop;el.innerHTML=oLib();el.scrollTop=top?0:st;libTabsFix()}
function libTabsFix(){const t=document.querySelector((OV.indexOf('o-lib')>=0?'#o-lib':'#tr-lib')+' .lib-tabs button.on');if(!t)return;const c=t.parentNode;const l=t.offsetLeft-c.offsetLeft;if(l<c.scrollLeft+16||l+t.offsetWidth>c.scrollLeft+c.clientWidth-16)c.scrollLeft=Math.max(0,l-(c.clientWidth-t.offsetWidth)/2)}
function oLib(inline){const n=libNF();
  const tabs=LIB_TABS.map(([k,l])=>`<button role="tab" id="lt-${k}" aria-selected="${LIB.tab===k}" tabindex="${LIB.tab===k?0:-1}" class="${LIB.tab===k?'on':''}" onclick="libTab('${k}')">${l}</button>`).join('');
  return `<div class="lib-h"><div class="lib-top"><button class="ob" onclick="libClose()" aria-label="Back">${ic('back',24)}</button><h1 class="lib-tt">Exercises</h1><button class="ob" onclick="libCreate('')" aria-label="Create exercise">${ic('plus',22)}</button></div>
  <div class="lib-sr"><label class="xp-s lib-s">${ic('search',18)}<input id="lib-q" type="search" autocomplete="off" enterkeyhint="search" placeholder="Search: name, muscle, equipment, RDL…" aria-label="Search exercises by name, muscle, equipment or abbreviation" value="${H(LIB.q)}" oninput="LIB.q=this.value;LIB.lim=LIB_STEP;libBody()"><button class="lib-x" onclick="libQ('')" aria-label="Clear search">${ic('x',16)}</button></label><button class="lib-fb ${n?'on':''}" onclick="libFilters()" aria-label="Filter${n?', '+n+' on':''}">${ic('filter',20)}${n?`<span class="lib-badge">${n}</span>`:''}</button></div>
  <div class="lib-tabs" role="tablist" aria-label="Exercise lists" onkeydown="libTabKey(event)">${tabs}</div></div>
  <div class="lib-body" id="lib-body" role="tabpanel" aria-labelledby="lt-${LIB.tab}">${libBodyHTML()}</div>`}
function libBody(){const b=$('lib-body');if(b)b.innerHTML=libBodyHTML()}
function libQ(v){LIB.q=v;LIB.lim=LIB_STEP;const i=$('lib-q');if(i){i.value=v;i.focus()}libBody()}
function libTab(t){LIB.tab=t;LIB.lim=LIB_STEP;libR(true);const b=$('lt-'+t);if(b)b.focus({preventScroll:true})}
function libTabKey(ev){if(['ArrowRight','ArrowLeft','Home','End'].indexOf(ev.key)<0)return;ev.preventDefault();const i=LIB_TABS.findIndex(t=>t[0]===LIB.tab);const j=ev.key==='Home'?0:ev.key==='End'?LIB_TABS.length-1:(i+(ev.key==='ArrowRight'?1:-1)+LIB_TABS.length)%LIB_TABS.length;libTab(LIB_TABS[j][0])}
function libMore(){if(LIB.lim>=LIB.n)return;LIB.lim+=LIB_STEP;libBody()}
document.addEventListener('scroll',e=>{const el=e.target;if(!el||el.id!=='o-lib'||LIB.lim>=LIB.n||libMore._t)return;if(el.scrollTop+el.clientHeight>el.scrollHeight-700){libMore._t=requestAnimationFrame(()=>{libMore._t=0;libMore()})}},true);
function libCreate(q){closeSheet();editCustomEx(null,{name:q||''})}
function libChips(){const f=LIB.f,c=[];
  f.mus.forEach(m=>c.push([m==='Back'&&f.sub.length?'Back · '+f.sub.join(', '):m,`libRm('mus',${J(m)})`]));
  f.eq.forEach(v=>c.push([v,`libRm('eq',${J(v)})`]));f.lv.forEach(v=>c.push([v,`libRm('lv',${J(v)})`]));
  f.pat.forEach(v=>c.push([MUS_NICE(v),`libRm('pat',${J(v)})`]));f.cat.forEach(v=>c.push([LIB_CATN[v]||v,`libRm('cat',${J(v)})`]));
  if(f.fit)c.push(['Works with my equipment',"LIB.f.fit=false;LIB.lim=LIB_STEP;libR()"]);
  if(!c.length)return'';return `<div class="lib-chips">${c.map(([l,fn])=>`<button class="chip lib-chip" onclick="${fn}" aria-label="Remove filter: ${H(l)}">${H(l)}${ic('x',14)}</button>`).join('')}<button class="link lib-clr" onclick="libReset()">Clear all</button></div>`}
function libRm(k,v){const a=LIB.f[k],i=a.indexOf(v);if(i>=0)a.splice(i,1);if(k==='mus'&&v==='Back')LIB.f.sub=[];LIB.lim=LIB_STEP;libR()}
function libReset(inSheet){LIB.f=libF0();LIB.lim=LIB_STEP;libR();if(inSheet)libFilters()}
function libBodyHTML(){const tab=LIB.tab;
  if(tab==='disc')return libDiscHTML();
  const R=libItems();LIB.n=R.n;const terms=LIB.q.trim()?exQueryTerms(LIB.q):[];
  if(tab==='muscle')return libMuscleHTML(R,terms);
  const s=libSort(),cnt=(LIB.q.trim()||libNF())?`${R.n} of ${libPl(R.total,'exercise')}`:libPl(R.n,'exercise');
  let h=libChips()+`<div class="lib-cnt"><span aria-live="polite">${cnt}</span>${R.n?'':'<!--'}<button class="lib-sort" onclick="libSortSheet()" aria-label="Sort: ${H((LIB_SORTS.find(x=>x[0]===s)||[])[1])}">${ic('sortv',16)}${LIB.q.trim()&&s==='az'?'Best match':H((LIB_SORTS.find(x=>x[0]===s)||[])[1])}</button>${R.n?'':'-->'}</div>`;
  h+=R.n?libList(R,terms):libEmptyFor(R);
  if(tab==='all'&&!LIB.q.trim())h+=`<button class="pick lib-dl" onclick="openDiscover('')"><span class="stat-ic" style="width:42px;height:42px;border-radius:12px">${ic('globe',19)}</span><div class="pick-b"><div class="pick-t">Discover more exercises online</div><div class="pick-s">Needs internet</div></div>${ic('chev',16)}</button>`;
  return h}
function libDiscHTML(){const off=navigator.onLine===false;
  return `<div class="lib-disc"><span class="lib-ei">${ic('globe',30)}</span><div class="lib-et">Discover exercises online</div><div class="lib-eb">Search 875+ exercises with photos and instructions from the free exercise database, then save the ones you want. Saved exercises work offline.</div>
  <div class="lib-net ${off?'off':''}">${ic(off?'info':'globe',15)}${off?'You’re offline. Discover needs an internet connection the first time.':'Needs internet'}</div>
  <button class="btn btn-p btn-w" onclick="openDiscover(LIB.q)">${ic('search',16)}${LIB.q.trim()?'Search “'+H(LIB.q.trim())+'” online':'Search online'}</button></div>`}
function libSortSheet(){const s=libSort();openSheet(`<div class="sh-t">Sort by</div><div class="rm-list lib-so" role="radiogroup" aria-label="Sort by">${LIB_SORTS.map(([k,l])=>`<button class="rm-it" role="radio" aria-checked="${s===k}" onclick="LIB.sorts[LIB.tab]='${k}';LIB.lim=LIB_STEP;closeSheet();libR(true)"><span><b>${l}</b>${k==='avail'&&!libHave()?'<small>Set up your equipment to sort by what you have</small>':''}</span>${s===k?`<i class="lib-ck">${ic('check',18)}</i>`:''}</button>`).join('')}</div>`)}
function libCount(){const R=libItems();return R.n}
/* how many results there would be if this chip were also selected; 0 means the chip is greyed out */
function libCountWith(key,v){const f0=LIB.f,f=JSON.parse(JSON.stringify(f0));if(key==='fit')f.fit=true;else f[key]=[v];LIB.f=f;let n=0;try{n=libItems().n}finally{LIB.f=f0}return n}
function lfRecount(){document.querySelectorAll('#sheet-p .lf-ch').forEach(b=>{const k=b.dataset.k;let v;try{v=JSON.parse(b.dataset.v)}catch(_){return}const on=LIB.f[k].indexOf(v)>=0;const c=on?null:libCountWith(k,v);b.classList.toggle('lf-none',c===0);if(c===0)b.setAttribute('aria-disabled','true');else b.removeAttribute('aria-disabled');const sm=b.querySelector('.lf-n');if(sm)sm.textContent=c==null?'':c})}
function libFilters(){const f=LIB.f,A=allEx();const eqC={};A.forEach(e=>{const k=e.equip||'—';eqC[k]=(eqC[k]||0)+1});const EQS=Object.keys(eqC).filter(k=>k!=='—').sort((a,b)=>eqC[b]-eqC[a]||a.localeCompare(b));
  const pats=[...new Set(A.map(e=>exPattern(e.name)).filter(Boolean))].sort();const cats=Object.keys(LIB_CATN).filter(c=>A.some(e=>libCat(e)===c));
  const sec=(t,key,vals,lab)=>`<div class="cap lf-c">${t}</div><div class="lf-w">${vals.map(v=>{const on=f[key].indexOf(v)>=0;const c=on?null:libCountWith(key,v);return `<button class="chip lf-ch ${on?'on':''} ${c===0?'lf-none':''}" data-k="${key}" data-v="${H(JSON.stringify(v))}" aria-pressed="${on}" ${c===0?'aria-disabled="true"':''} onclick="if(this.getAttribute('aria-disabled')==='true')return;libTog('${key}',${J(v)},this)">${H(lab?lab(v):v)}<small class="lf-n">${c==null?'':c}</small></button>`}).join('')}</div>`;
  const have=libHave();
  openSheet(`<div class="sh-t">Filter exercises</div><div class="sh-s">Pick as many as you like. Choices in one section add up; sections narrow each other.</div>
  ${have?`<button class="chip lf-fit ${f.fit?'on':''}" aria-pressed="${f.fit}" onclick="libTog('fit',1,this)">${ic('dumbbell',15)}Works with my equipment</button>`:''}
  ${sec('Muscle','mus',REGIONS)}${sec('Equipment','eq',EQS)}${sec('Level','lv',LIB_LV)}${sec('Movement','pat',pats,MUS_NICE)}${sec('Type','cat',cats,c=>LIB_CATN[c])}
  <div class="lf-foot"><button class="btn btn-s" onclick="libReset(1)">Reset</button><button class="btn btn-p lf-go" onclick="closeSheet()">Show ${libPl(libCount(),'exercise')}</button></div>`)}
function libTog(key,v,btn){const f=LIB.f;let on;if(key==='fit'){f.fit=!f.fit;on=f.fit}else{const a=f[key],i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v);on=i<0;if(key==='mus'&&v==='Back'&&!on)f.sub=[]}
  LIB.lim=LIB_STEP;if(btn){btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on)}const g=document.querySelector('#sheet-p .lf-go');if(g)g.textContent='Show '+libPl(libCount(),'exercise');lfRecount();libR()}
/* ---------- muscle discovery (tab "By muscle") ---------- */
const LM_SMALL=['Forearms','Adductors','Lower back','Abs','Obliques'];
const LM_VB={front:'35 5 600 1225',back:'625 5 600 1225'};
function lmOn(m,sub){const f=LIB.f;if(f.mus.indexOf(m)<0)return false;if(m==='Back'&&LIB_SUBS.indexOf(sub)>=0)return!f.sub.length||f.sub.indexOf(sub)>=0;return true}
function lmTap(m,sub){const f=LIB.f,i=f.mus.indexOf(m);
  if(m==='Back'&&LIB_SUBS.indexOf(sub)>=0){if(lmOn(m,sub)){if(!f.sub.length)f.mus.splice(i,1);else{f.sub=f.sub.filter(x=>x!==sub);if(!f.sub.length)f.mus.splice(i,1)}}else{if(i<0)f.mus.push('Back');f.sub.push(sub)}}
  else{if(i>=0)f.mus.splice(i,1);else f.mus.push(m)}
  if(f.mus.indexOf('Back')<0)f.sub=[];LIB.lim=LIB_STEP;libR()}
function lmBackAll(){const f=LIB.f;if(f.mus.indexOf('Back')<0)f.mus.push('Back');f.sub=[];LIB.lim=LIB_STEP;libR()}
function lmSubTog(s){const f=LIB.f;if(f.mus.indexOf('Back')<0)f.mus.push('Back');const i=f.sub.indexOf(s);if(i>=0)f.sub.splice(i,1);else f.sub.push(s);if(f.sub.length===LIB_SUBS.length)f.sub=[];LIB.lim=LIB_STEP;libR()}
function lmKey(ev,m,s){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();lmTap(m,s)}}
function lmLabels(){const f=LIB.f;return f.mus.flatMap(m=>m==='Back'&&f.sub.length?f.sub.slice():[m])}
function lmSummary(n){const L=lmLabels();if(!L.length)return'Pick one or more muscles';return(L.length<3?L.join(' + '):L[0]+' + '+(L.length-1)+' more')+' · '+libPl(n,'exercise')}
function lmPaths(view,cls){const x0=view==='front'?330:927;return MM_REG.filter(r=>r[2]===x0).map(([sub,m,x,d])=>{const on=lmOn(m,sub);const t=sub===m?m:m==='Back'?sub+' (back)':m+' · '+sub;const small=LM_SMALL.indexOf(sub)>=0;
    return [0,1].map(mi=>(small?`<path d="${d}"${mi?` transform="translate(${2*x} 0) scale(-1 1)"`:''} class="lm-hit" aria-hidden="true" onclick="lmTap('${m}','${sub}')"/>`:'')+`<path d="${d}"${mi?` transform="translate(${2*x} 0) scale(-1 1)"`:''} class="lm-p ${on?'sel':''}" data-m="${m}" data-s="${sub}" ${mi?'aria-hidden="true"':`role="checkbox" aria-checked="${on}" tabindex="0" aria-label="${H(t)}" onkeydown="lmKey(event,'${m}','${sub}')"`} onclick="lmTap('${m}','${sub}')"><title>${H(t)}</title></path>`).join('')}).join('')}
function lmCount(test){return allEx().filter(test).length}
function libMuscleHTML(R,terms){lmBodyCheck();const f=LIB.f,v=LIB.mv,ml=LIB.ml||LM_BODY===false;let h=`<div class="lm"><div class="lm-hd"><h2 class="h2">Find by muscle</h2>${LM_BODY===false?'':`<button class="link lm-tg" onclick="LIB.ml=!LIB.ml;libBody()">${LIB.ml?'Show body':'Show as list'}</button>`}</div>`;
  let mapH='';
  if(!ml){mapH+=`<div class="seg lm-seg" role="group" aria-label="Body view"><button class="${v==='front'?'on':''}" aria-pressed="${v==='front'}" onclick="LIB.mv='front';libBody()">Front</button><button class="${v==='back'?'on':''}" aria-pressed="${v==='back'}" onclick="LIB.mv='back';libBody()">Back</button></div>
    <div class="lm-map" ontouchstart="lmSw(event,0)" ontouchend="lmSw(event,1)">${['front','back'].map(w=>`<svg viewBox="${LM_VB[w]}" class="${w===v?'cur':''}" role="group" aria-label="Body map, ${w} view"><image onerror="lmBodyFail()" href="assets/muscle-map/body.png" x="0" y="0" width="1254" height="1254"/>${lmPaths(w)}</svg>`).join('')}</div>
    <p class="small lm-hint">Tap muscles on the body to see exercises for them. Tap again to remove.</p>`}
  else{const rows=REGIONS.flatMap(m=>m==='Back'?LIB_SUBS.map(s=>['Back',s]):[[m,m]]);
    mapH+=`<div class="lgrp lm-list" role="group" aria-label="Muscles as a list">${rows.map(([m,s])=>{const on=lmOn(m,s);const c=m==='Back'?lmCount(e=>libRegs(e).indexOf('Back')>=0&&libSubs(e).indexOf(s)>=0):lmCount(e=>libRegs(e).indexOf(m)>=0);
      return `<button class="lm-li" role="checkbox" aria-checked="${on}" onclick="lmTap('${m}','${s}')"><span class="lm-ck ${on?'on':''}">${on?ic('check',16):''}</span><span class="lm-ln">${H(m==='Back'?s:m)}</span><span class="lm-lc">${c}</span></button>`}).join('')}</div>`}
  if(f.mus.indexOf('Back')>=0)h+=`<div class="lm-back"><div class="cap">Which part of your back?</div><div class="lf-w"><button class="chip ${f.sub.length?'':'on'}" aria-pressed="${!f.sub.length}" onclick="lmBackAll()">All back</button>${LIB_SUBS.map(s=>`<button class="chip ${f.sub.indexOf(s)>=0?'on':''}" aria-pressed="${f.sub.indexOf(s)>=0}" onclick="lmSubTog('${s}')">${s}</button>`).join('')}</div><div class="small">Lats for width, upper back and traps for thickness and posture, lower back for hinges.</div></div>`;
  const ch=libChips();if(ch)h+=ch;h+=mapH+'</div>';
  h+=`<div class="lm-sum" role="status"><span class="lm-st">${H(lmSummary(R.n))}</span>${f.mus.length?`<button class="btn btn-p lm-go" onclick="lmShow()">Show ${R.n}</button>`:''}</div>`;
  h+=`<div id="lib-mres">${f.mus.length?(R.n?`<div class="lib-cnt"><span>${libPl(R.n,'exercise')}</span><button class="lib-sort" onclick="libSortSheet()">${ic('sortv',16)}${H((LIB_SORTS.find(x=>x[0]===libSort())||[])[1])}</button></div>`+libList(R,terms):libEmptyFor(R)):''}</div>`;
  return h}
function lmShow(){const r=$('lib-mres');if(r)r.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'})}
function lmSw(ev,end){const t=ev.changedTouches&&ev.changedTouches[0];if(!t)return;if(!end){lmSw.x=t.clientX;lmSw.y=t.clientY;return}const dx=t.clientX-lmSw.x,dy=t.clientY-lmSw.y;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){LIB.mv=LIB.mv==='front'?'back':'front';libBody()}}
/* ---------- entry points: Search and Programs ---------- */
function libEntryHTML(sub){return `<button class="lib-entry" onclick="openLib({tab:'all'})"><span class="lib-ent-i">${ic('dumbbell',20)}</span><span class="lib-ent-b"><b>Exercise library</b><small>${sub||libPl(allEx().length,'exercise')+' · filter by muscle and equipment'}</small></span>${ic('chev',16)}</button>`}
const _lSearchRes=searchRes;searchRes=function(){const q=SQ.trim();const h=_lSearchRes();
  const top=q?`<button class="lib-entry" onclick="openLib({tab:'all',q:SQ.trim()})"><span class="lib-ent-i">${ic('dumbbell',20)}</span><span class="lib-ent-b"><b>Exercises matching “${H(q)}”</b><small>${libPl(exSearch(q).length,'exercise')} in the library</small></span>${ic('chev',16)}</button>`:libEntryHTML();
  return top+h};
const _lRPrograms=rPrograms;rPrograms=function(){_lRPrograms.apply(this,arguments);const el=$('t-programs');if(!el||el.querySelector('.lib-entry'))return;const sb=el.querySelector('.searchbar');if(!sb)return;const w=document.createElement('div');w.className='lib-srow';sb.replaceWith(w);w.appendChild(sb);w.insertAdjacentHTML('beforeend',`<button class="lib-entry lib-pill" onclick="openLib({tab:'all'})" aria-label="Exercise library">${ic('dumbbell',18)}<span>Exercises</span></button>`)};

/* =====================================================================
   EXERCISE DETAIL (replaces the old oEx / openEx)
   ===================================================================== */
let LXS=[],LXC={m:'',r:'all'},LXH=5;
function openEx(name,k,si,ei,opt){opt=opt||{};const el=$('o-ex');const open=OV.indexOf('o-ex')>=0&&EXC&&EXC.name;
  let rep=opt.rep||null;if(!rep&&opt.alt&&open)rep=EXC.rep||(EXC.k!=null&&EXC.si!=null&&gx(EXC.k,EXC.si,EXC.ei)?{k:EXC.k,si:EXC.si,ei:EXC.ei}:null);
  if(open&&!opt.back)LXS.push(Object.assign({},EXC,{st:el.scrollTop}));else if(!open)LXS=[];
  EXC={name,k:k||null,si,ei,rep};EXH=12;LXH=5;LXC={m:'',r:'all'};VPLAY=null;POS=0;stopPlay();closeSheet();ovShow('o-ex',oEx);if(open)el.scrollTop=opt.st||0}
function lxBack(){if(LXS.length){const p=LXS.pop();openEx(p.name,p.k,p.si,p.ei,{back:1,rep:p.rep,st:p.st});return}ovClose('o-ex')}
function lxRe(){const el=$('o-ex');if(!el||OV.indexOf('o-ex')<0)return;const st=el.scrollTop;el.innerHTML=oEx();el.scrollTop=st}
function lxRaw(name){const n=String(name||'').toLowerCase();const c=customEx(name);const m=c?(c.meta||null):(MEDIA_L[n]||PRIM_EXTRA[n]||null);return m?{p:(m.prim||[]).map(String),s:(m.sec||[]).map(String)}:null}
/* keys for map paths: region id, or Back:<sub> for back sub-regions */
function lxKeys(raw,regs){const out=new Set();raw.forEach(r=>{const s=LIB_RAWSUB[r.toLowerCase()];if(s){out.add('Back:'+s);return}const g=REGION[r.toLowerCase()]||REGION[r];if(g==='Back')LIB_SUBS.forEach(x=>out.add('Back:'+x));else if(g)out.add(g)});regs.forEach(g=>{if(g==='Back'){if(![...out].some(k=>k.indexOf('Back:')===0))LIB_SUBS.forEach(x=>out.add('Back:'+x))}else out.add(g)});return out}
function lxMap(name){const raw=lxRaw(name),mm=exMuscles(name)||{prim:[],sec:[]};const P=lxKeys(raw?raw.p:[],mm.prim||[]);const S=lxKeys(raw?raw.s:[],(mm.sec||[]).filter(x=>(mm.prim||[]).indexOf(x)<0));P.forEach(k=>S.delete(k));
  if(!P.size&&!S.size)return'';
  const key=(m,sub)=>m==='Back'?'Back:'+sub:m;
  const fig=v=>{const x0=v==='front'?330:927;return `<svg viewBox="${LM_VB[v]}" class="lx-fig" aria-hidden="true"><image onerror="lmBodyFail()" href="assets/muscle-map/body.png" x="0" y="0" width="1254" height="1254"/>${MM_REG.filter(r=>r[2]===x0).map(([sub,m,x,d])=>{const k=key(m,sub);const c=P.has(k)?'lx-p1':S.has(k)?'lx-p2':'';return c?[0,1].map(mi=>`<path d="${d}"${mi?` transform="translate(${2*x} 0) scale(-1 1)"`:''} class="${c}"/>`).join(''):''}).join('')}</svg>`};
  const nice=(rawL,keys)=>{const L=(rawL&&rawL.length?rawL.map(MUS_NICE):[...keys].map(k=>k.replace('Back:','')));return [...new Set(L)].join(', ')};
  const pr=nice(raw?raw.p:null,P),se=nice(raw?raw.s:null,S);
  const regs=[...new Set([...P].map(k=>k.indexOf('Back:')===0?'Back':k))].filter(m=>REGIONS.indexOf(m)>=0);const subs=[...P].filter(k=>k.indexOf('Back:')===0).map(k=>k.slice(5));
  const arg=J({tab:'muscle',reset:1,mus:regs,sub:subs.length===LIB_SUBS.length?[]:subs});
  return `<div class="sec"><h2 class="h2">Muscles worked</h2></div><button class="lx-map" onclick="openLib(${arg})" aria-label="Muscles worked. Primary: ${H(pr||'none')}. Secondary: ${H(se||'none')}. Open in Find by muscle"><span class="lx-figs">${fig('front')}${fig('back')}</span><span class="lx-lg"><span class="lx-lgr"><i class="lx-d1"></i><span><b>Primary</b><span>${H(pr||'—')}</span></span></span>${se?`<span class="lx-lgr"><i class="lx-d2"></i><span><b>Secondary</b><span>${H(se)}</span></span></span>`:''}<span class="lx-lgl">Find similar ${ic('chev',13)}</span></span></button>`}
function lxChips(info){const mm=exMuscles(info.name)||{prim:[],sec:[]};const c=[];const lv=libLevel(info),pat=exPattern(info.name),cat=libCat(info);
  (mm.prim||[]).forEach(m=>c.push(`<button class="lx-chip" onclick="openLib({tab:'all',reset:1,mus:[${J(m)}]})"><i class="lx-d1"></i>${H(m)}</button>`));
  (mm.sec||[]).filter(m=>(mm.prim||[]).indexOf(m)<0).forEach(m=>c.push(`<button class="lx-chip" onclick="openLib({tab:'all',reset:1,mus:[${J(m)}]})"><i class="lx-d2"></i>${H(m)}</button>`));
  if(info.equip&&info.equip!=='—')c.push(`<button class="lx-chip" onclick="openLib({tab:'all',reset:1,eq:[${J(info.equip)}]})">${H(info.equip)}</button>`);
  if(lv)c.push(`<button class="lx-chip" onclick="openLib({tab:'all',reset:1,lv:['${lv}']})">${lv}</button>`);
  if(pat)c.push(`<button class="lx-chip" onclick="openLib({tab:'all',reset:1,pat:['${pat}']})">${H(MUS_NICE(pat))}</button>`);
  if(cat&&cat!=='strength')c.push(`<button class="lx-chip" onclick="openLib({tab:'all',reset:1,cat:['${cat}']})">${H(LIB_CATN[cat]||cat)}</button>`);
  return c.length?`<div class="lx-chips">${c.join('')}</div>`:''}
function lxRecent(k){return k&&k>=addD(todayS(),-6)}
function lxTiles(PR){if(!PR)return `<div class="lx-none">${ic('trophy',16)}No records yet</div>`;const c=[];
  if(PR.w.v)c.push(['Heaviest',fmtW(PR.w.v),PR.w.k]);if(PR.e1.v)c.push(['Est. 1RM',fmtW(Math.round(PR.e1.v*10)/10),PR.e1.k]);if(PR.r.v)c.push(['Most reps',PR.r.v,PR.r.k]);if(PR.vol.v)c.push(['Best volume',fmtMass(PR.vol.v),PR.vol.k]);if(PR.sec.v)c.push(['Longest',fmtSec(PR.sec.v),PR.sec.k]);if(PR.dist.v)c.push(['Farthest',distStr(PR.dist.v),PR.dist.k]);
  if(!c.length)return `<div class="lx-none">${ic('trophy',16)}No records yet</div>`;
  return `<div class="lx-tiles" role="list">${c.map(([l,v,k])=>`<div class="lx-tile ${lxRecent(k)?'gold':''}" role="listitem"><div class="lx-tl">${l}${lxRecent(k)?`<span class="lx-medal" aria-label="New this week">${ic('medal',14)}</span>`:''}</div><div class="lx-tv">${H(v)}</div><div class="lx-tk">${shortDate(k)}</div></div>`).join('')}</div>${PR.e1.v?'<details class="lx-info"><summary>'+ic('info',14)+'About Est. 1RM</summary><div class="small">Est. 1RM uses the Epley formula on completed sets of 12 reps or fewer. It’s an estimate, not a lift you did.</div></details>':''}`}
const LX_MET=[['e1','Est. 1RM'],['w','Heaviest'],['vol','Volume'],['r','Reps'],['sec','Time'],['dist','Distance']];
function lxFmt(m,v){return m==='w'||m==='e1'?fmtW(Math.round(v*10)/10):m==='vol'?fmtMass(v):m==='sec'?fmtSec(v):m==='dist'?distStr(v):String(v)}
function lxChart(hist){const mets=LX_MET.filter(([m])=>hist.some(x=>x.b[m]>0));if(!mets.length)return `<div class="lx-none">${ic('chart',16)}Log this exercise in 2 workouts to see a trend.</div>`;
  if(!LXC.m||!mets.some(x=>x[0]===LXC.m))LXC.m=mets[0][0];const m=LXC.m;const R={'1m':30,'3m':91,'1y':365}[LXC.r];const from=R?addD(todayS(),-R):'';
  const pts=hist.filter(x=>x.b[m]>0&&x.k>=from).map(x=>({k:x.k,v:x.b[m]}));
  const seg=`<div class="lx-segs">${mets.length<2?'':`<div class="seg" role="group" aria-label="Metric">${mets.slice(0,4).map(([k,l])=>`<button class="${m===k?'on':''}" aria-pressed="${m===k}" onclick="LXC.m='${k}';lxRe()">${l}</button>`).join('')}</div>`}<div class="seg lx-rg" role="group" aria-label="Range">${[['1m','1M'],['3m','3M'],['1y','1Y'],['all','All']].map(([k,l])=>`<button class="${LXC.r===k?'on':''}" aria-pressed="${LXC.r===k}" onclick="LXC.r='${k}';lxRe()">${l}</button>`).join('')}</div></div>`;
  if(pts.length<2)return seg+`<div class="lx-none">${ic('chart',16)}Log this exercise in 2 workouts to see a trend.</div>`;
  const W=320,Hh=140,pl=8,pr=8,pt=12,pb=14;const vs=pts.map(p=>p.v);const mx=Math.max(...vs),mn=Math.min(...vs),sp=(mx-mn)||mx||1;
  const X=i=>pl+(i/(pts.length-1))*(W-pl-pr),Y=v=>pt+(1-(v-mn)/sp)*(Hh-pt-pb);let best=-1;
  const P=pts.map((p,i)=>{const pr_=p.v>best;if(pr_)best=p.v;return{x:X(i),y:Y(p.v),pr:pr_&&i>0,p}});
  const line=P.map(p=>p.x.toFixed(1)+','+p.y.toFixed(1)).join(' ');
  return seg+`<div class="lx-chart"><div class="lx-cv"><b>${H(lxFmt(m,pts[pts.length-1].v))}</b><span class="small">latest · best ${H(lxFmt(m,mx))}</span></div><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="${H(mets.find(x=>x[0]===m)[1])} from ${H(lxFmt(m,pts[0].v))} on ${shortDate(pts[0].k)} to ${H(lxFmt(m,pts[pts.length-1].v))} on ${shortDate(pts[pts.length-1].k)}, ${pts.length} sessions"><defs><linearGradient id="lxg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EA6113" stop-opacity=".22"/><stop offset="1" stop-color="#EA6113" stop-opacity="0"/></linearGradient></defs>${[0,.5,1].map(f=>`<line x1="0" x2="${W}" y1="${(pt+f*(Hh-pt-pb)).toFixed(1)}" y2="${(pt+f*(Hh-pt-pb)).toFixed(1)}" class="lx-gl"/>`).join('')}<polygon points="${P[0].x.toFixed(1)},${Hh-pb} ${line} ${P[P.length-1].x.toFixed(1)},${Hh-pb}" fill="url(#lxg)"/><polyline points="${line}" class="lx-ln" vector-effect="non-scaling-stroke"/>${P.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.pr?4:2.6}" class="${p.pr?'lx-pr':'lx-pt'}"/>`).join('')}</svg><div class="lx-cx small"><span>${shortDate(pts[0].k)}</span>${P.some(p=>p.pr)?`<span><i class="lx-gd"></i>New best</span>`:''}<span>${shortDate(pts[pts.length-1].k)}</span></div></div>`}
function lxHistory(hist,PR){if(!hist.length)return `<div class="lx-none">${ic('clock',16)}No sets logged yet. Your history starts with your first set.</div>`;const rows=hist.slice().reverse();
  return `<div class="lgrp lx-hl">${rows.slice(0,LXH).map(x=>{const d=(x.e.sets||[]).filter(z=>z.done);const isPR=PR&&x.b.w>0&&PR.w.k===x.k;return `<button class="lx-hr" onclick="selDayGo('${x.k}')"><span class="lx-hd">${relDay(x.k)}</span><span class="lx-hs">${d.length?d.map(z=>'<span class="lx-set">'+H(historySet(z,x.e.mode))+'</span>').join(' · '):x.e.legacy?H(legacyTxt(x.e)):'Note only'}</span>${isPR?'<span class="lx-prb">PR</span>':''}</button>`}).join('')}</div>${rows.length>LXH?`<button class="btn btn-s btn-sm btn-w" style="margin-top:8px" onclick="LXH+=50;lxRe()">See all ${rows.length} sessions</button>`:''}`}
function lxAlts(name){const L=exAltList(name,'preference');if(!L.length)return'';const ses=EXC.rep||(EXC.k!=null&&gx(EXC.k,EXC.si,EXC.ei));
  return `<div class="sec"><h2 class="h2">Alternatives</h2><span class="small">Same main muscles</span></div><div class="lx-alts">${L.map(o=>`<div class="lx-alt"><button class="lx-alt-m" onclick="openEx(${J(o.x.name)},null,null,null,{alt:1})">${art(exKind(o.x.muscle),'ex:'+o.x.name.toLowerCase(),'lx-alt-i')}<span class="lx-alt-n">${H(o.x.name)}</span><span class="lx-alt-e">${H(o.x.equip||'—')}</span></button>${ses?`<button class="lx-swap" onclick="lxSwapTo(${J(o.x.name)})">${ic('swap',14)}Swap</button>`:''}</div>`).join('')}</div>${ses?'<div class="small" style="margin-top:6px">Weights don’t carry over. Start lighter and adjust.</div>':''}`}
/* "Also called" shows English names only, once each. Other-language names stay searchable. */
const ALIAS_PT=new Set('infra russo supra transport abdutora aberta abertura adutora adução afundo agachamento alongamento alta alternada alto andando anilha antebraço apoiada ar arranco arremesso baixa baixo balanço balasana banco barra bicicleta bola bom borboleta boxe braço braços bíceps búlgaro cadeira caixa caminhada canivete cavalinho chute chão coice com completo concentrada corda corrida costas criança crucifixo cruzada cruzado curvada círculos da de declinada declinado desenvolvimento dia direta elevação elástico em empurrar encolhimento ergométrica ergômetro escada escalador espuma estacionária esteira explosiva extensora extensão externa fazendeiro fechada fechado fixa flexora flexão francês frontal gato giro glúteo grupado halter halteres hiperextensão homem inclinada inclinado inseto interna inversa inverso invertida invertido joelhos lenhador levantamento leve livre lombar martelo mergulho mesa minhoca mochila moderada moinho morto máquina mão na nado nas natação nórdica oblíquo ombro os panturrilha parada paralelas passada pegada peito perdigueiro perna pernas pescoço peso ponte postura polia polichinelo prancha pular punho puxada pé pélvica pés quadril remada remo renegada reto roda rolante rolo romeno rosca rotação salto sentada sentado serrote subida sumô supinada supino taça terra tesoura testa tiro tornozelo torção trenó trilha triângulo trote trás tríceps turco vaca vai vácuo voador'.split(' '));
function lxAliases(info){const seen=new Set([exNorm(info.name)]);return (info.alias||[]).filter(a=>{const n=exNorm(a);if(!n||seen.has(n)||/^(stiff|stiff unilateral|abdominal)$/.test(n)||String(a).toLowerCase().split(/[^a-z\u00c0-\u00ff]+/).some(w=>ALIAS_PT.has(w)))return false;seen.add(n);return true})}
function oEx(){const {name,k,si,ei,rep}=EXC;const info=exInfo(name)||{name,muscle:'General',equip:'—'};const key='ex:'+name.toLowerCase();const ce=customEx(name);const md=ce?null:MEDIA_L[name.toLowerCase()];const fav=isFav(info.name);
  const PR=prAll().map[name.toLowerCase()];const hist=exHistory(name);const {Last}=exCounts();
  const repE=rep&&gx(rep.k,rep.si,rep.ei);const own=k&&ST.workoutLog[k]&&ST.workoutLog[k].sections[si]&&ST.workoutLog[k].sections[si].exs[ei];const ownE=own&&own.n===name?own:null;
  let h=otop('lxBack()',H(info.name),H(info.muscle)+' · '+H(info.equip||'—'),`<button class="ob ${fav?'on':''}" onclick="toggleFav(${J(info.name)})" aria-pressed="${fav}" aria-label="Favorite">${ic('star',20)}</button><button class="ob" onclick="lxMore()" aria-label="More options">${ic('more',20)}</button>`)+`<div class="obody exd">`;
  h+=exHero(name,info,key,md,ce).replace(/<div class="mlab"><span class="mlab-t">Technique photos<\/span><span class="small"><a [^>]*>Free Exercise DB<\/a>[\s\S]*?<\/span><\/div>/,'');lmBodyCheck();
  const al=lxAliases(info).slice(0,3);
  h+=`<h1 class="lx-n">${H(info.name)}</h1><div class="lx-sub">${al.length?'Also called '+H(al.join(', ')):H(info.muscle)+' · '+H(info.equip||'—')}${Last[name]?' · Last: '+relDay(Last[name]):''}</div>`;
  h+=lxChips(info);
  h+=lxMap(name);
  if(ownE){if(!ownE.sets)ownE.sets=[];const r=ST.workoutLog[k];h+=`<div class="card lx-log"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><div class="h2" style="font-size:16px">Log · ${relDay(k)}</div><span class="tag">Planned ${H(ownE.s)}</span></div>${logPanel(r,k,si,ei,true)}</div>`}
  h+=`<div class="sec"><h2 class="h2">Personal records</h2></div>`+lxTiles(PR);
  h+=`<div class="sec"><h2 class="h2">Progress</h2></div>`+lxChart(hist);
  const ins=(info.instr||[]).filter(s=>s&&!/^Perform with controlled form through a full range of motion\.?$/i.test(s));
  h+=`<div class="sec"><h2 class="h2">How to do it</h2></div>`+(ins.length?`<ol class="lx-steps">${ins.map((s,i)=>`<li><span class="lx-sn">${i+1}</span><span>${H(s)}</span></li>`).join('')}</ol>`:`<div class="lx-none">${ic('info',16)}This source has no written steps for this exercise. Add your own here.</div>${ce?`<button class="btn btn-s btn-sm" style="margin-top:8px" onclick="editCustomEx(${J(ce.name)})">${ic('edit',15)}Write instructions</button>`:''}`);
  const dos=[].concat(info.tip&&!/^Custom exercise\./.test(info.tip)?[info.tip]:[],info.cues||[]),avoid=info.mistakes||[];
  if(dos.length||avoid.length)h+=`<div class="sec"><h2 class="h2">Cues</h2></div><ul class="lx-cues">${dos.map(t=>`<li class="do">${ic('check',15)}<span>${H(t)}</span></li>`).join('')}${avoid.map(t=>`<li class="no">${ic('x',15)}<span>${H(t)}</span></li>`).join('')}</ul>`;
  const vids=exVideos(name);if(vids.length)h+=`<div class="sec"><h2 class="h2">Video</h2></div>`+vids.map((v,i)=>videoCard(v,i,name)).join('');
  else h+=`<div class="sec"><h2 class="h2">Video</h2></div><button class="lx-yt" onclick="openWeb('yt',${J(name)})"><span class="lx-yt-i">${ic('play',18,'fill')}</span><span><b>Watch how to do it</b><small>Opens a YouTube search. Needs internet.</small></span></button>`;
  h+=lxAlts(name);
  h+=`<div class="sec" id="lx-hist"><h2 class="h2">Your history</h2>${hist.length?`<span class="small">${libPl(hist.length,'session')}</span>`:''}</div>`+lxHistory(hist,PR);
  if(ce)h+=`<button class="btn btn-o btn-sm btn-w" style="margin-top:20px" onclick="editCustomEx(${J(ce.name)})">${ic('edit',15)}Edit this exercise</button>`;
  const fromDb=info.src==='free-exercise-db'&&!ce;const ownPic=typeof gsOf==='function'&&!!gsOf(name);if(fromDb||(md&&!ownPic))h+=`<div class="lx-credit">${fromDb?(ownPic?'Instructions from':'Instructions and photos from'):'Photos from'} <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener">free-exercise-db</a> (public domain).</div>`;
  h+='</div>';
  const canRep=!!(repE||ownE);
  h+=`<div class="lx-bar" role="toolbar" aria-label="Exercise actions"><button class="lx-add" onclick="lxAdd()">${repE?ic('swap',18)+'<span>Replace '+H(repE.n)+'</span>':ic('plus',18)+'<span class="lx-al">Add to workout</span><span class="lx-as">Add</span>'}</button>${repE?`<button class="lx-ib" onclick="lxAdd(1)" aria-label="Add to workout">${ic('plus',20)}</button>`:canRep?`<button class="lx-ib" onclick="lxReplace()" aria-label="Replace current exercise">${ic('swap',20)}</button>`:''}<button class="lx-ib ${fav?'on':''}" onclick="toggleFav(${J(info.name)})" aria-pressed="${fav}" aria-label="${fav?'In your favorites':'Favorite'}">${ic('star',20)}</button><button class="lx-ib" onclick="lxRoutine()" aria-label="Add to routine">${ic('routine',20)}</button><button class="lx-ib" onclick="lxHist()" aria-label="View history">${ic('clock',20)}</button></div>`;
  return h}
function libWorkoutKey(){if(SESS&&ST.workoutLog[SESS]&&!ST.workoutLog[SESS].completed&&(OV.indexOf('o-session')>=0||OV.indexOf('o-guided')>=0))return SESS;const t=todayS(),r=ST.workoutLog[t];return r&&r.started&&!r.completed&&r.type!=='rest'?t:null}
function lxAdd(force){const name=EXC.name;if(EXC.rep&&!force){lxReplace();return}const k=libWorkoutKey();if(k){exSnap(k);insertEx({k},name);exAfter(k);exUndoToast(name+' added to '+ST.workoutLog[k].name);return}lxAddSheet(name)}
function lxAddSheet(name){const t=todayS(),r=ST.workoutLog[t];const free=!r||(r.type==='rest'&&!totalEx(r));const it=[];
  if(r&&!r.completed&&!free)it.push(`<button class="rm-it" onclick="lxToDay('${t}')">${ic('cal',20)}<span><b>Add to today’s workout</b><small>${H(r.name)} · ${libPl(totalEx(r),'exercise')}</small></span></button>`);
  if(free)it.push(`<button class="rm-it" onclick="lxQuick()">${ic('play',20)}<span><b>Start a quick workout</b><small>Today, starting with ${H(name)}</small></span></button>`);
  else if(r&&r.completed)it.push(`<button class="rm-it" onclick="lxQuick()">${ic('play',20)}<span><b>Start a quick workout</b><small>Today’s workout is finished. This reopens today’s log and adds ${H(name)}; your logged sets stay.</small></span></button>`);
  it.push(`<button class="rm-it" onclick="lxRoutine()">${ic('routine',20)}<span><b>Add to a routine</b><small>Pick one of your routines and a day</small></span></button>`);
  openSheet(`<div class="sh-t">Add ${H(name)}</div><div class="sh-s">No workout is open right now. Where should it go?</div><div class="rm-list">${it.join('')}</div>`)}
function lxToDay(k){const name=EXC.name;closeSheet();exSnap(k);insertEx({k},name);save();upd();exUndoToast(name+' added to '+ST.workoutLog[k].name)}
function lxQuick(){const name=EXC.name,t=todayS(),old=ST.workoutLog[t];if(old&&old.completed&&totalEx(old)){if(!old.sections.length)old.sections.push({label:'Exercises',exs:[]});old.sections[old.sections.length-1].exs.push(newEx(name,defPresc(name)));old.completed=false;old.started=true;save();closeSheet();LXS=[];ovClose('o-ex');if(OV.indexOf('o-lib')>=0)ovClose('o-lib');startSession(t);return}ST.workoutLog[t]={planId:null,name:'Quick workout',type:'full',level:'Custom',cat:'',sections:[{label:'Exercises',exs:[newEx(name,defPresc(name))]}],timeIn:'',timeOut:'',completed:false,started:false};save();closeSheet();LXS=[];ovClose('o-ex');if(OV.indexOf('o-lib')>=0)ovClose('o-lib');startSession(t)}
function lxRoutine(){const name=EXC.name;const R=ST.customRoutines||[];
  openSheet(`<div class="sh-t">Add to routine</div><div class="sh-s">${H(name)} goes at the end of the day you pick.</div>${R.length?R.map(r=>`<div class="cap" style="margin:14px 0 6px">${H(r.name)}</div><div class="rm-list" style="margin-top:0">${(r.days||[]).map((d,di)=>`<button class="rm-it" onclick="lxToRoutine('${r.id}',${di})">${ic('routine',18)}<span><b>${H(d.name)}</b><small>${libPl(totalEx(d),'exercise')}</small></span></button>`).join('')}</div>`).join(''):`<div class="lib-empty" style="padding:18px 0 6px"><div class="lib-eb">You don’t have your own routines yet. Make one in Programs, then add exercises to it from here.</div><button class="btn btn-s" onclick="closeSheet();OV.slice().reverse().forEach(ovClose);go('programs');setTimeout(()=>{typeof pgNew==='function'&&pgNew()},250)">${ic('plus',16)}New routine</button></div>`}`)}
function lxToRoutine(id,di){const c=getCustom(id);if(!c||!c.days[di])return;const d=c.days[di];if(!d.sections||!d.sections.length)d.sections=[{label:'Exercises',exs:[]}];d.sections[d.sections.length-1].exs.push({n:EXC.name,s:defPresc(EXC.name)});save();closeSheet();upd();toast(EXC.name+' added to '+c.name+' · '+d.name)}
function lxReplace(){const r=EXC.rep;if(r&&gx(r.k,r.si,r.ei)){const name=EXC.name;LXS=[];ovClose('o-ex');replaceEx(r.k,r.si,r.ei,name);return}if(EXC.k!=null&&gx(EXC.k,EXC.si,EXC.ei)){ALT.why='preference';exAltSheet(EXC.k,EXC.si,EXC.ei)}}
function lxSwapTo(name){const r=EXC.rep||(EXC.k!=null?{k:EXC.k,si:EXC.si,ei:EXC.ei}:null);if(!r||!gx(r.k,r.si,r.ei))return;LXS=[];ovClose('o-ex');replaceEx(r.k,r.si,r.ei,name)}
function lxHist(){const e=$('lx-hist');if(e)e.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'})}
function lxMore(){const name=EXC.name,key='ex:'+name.toLowerCase(),ce=customEx(name),own=ST.photos[key];
  openSheet(`<div class="sh-t">${H(name)}</div><div class="rm-list xm-l"><button class="rm-it" onclick="choosePhoto(${J(key)})">${ic('image',20)}<span><b>${own&&own!=='none'?'Change photo':'Add photo'}</b><small>Saved on this device, works offline</small></span></button><button class="rm-it" onclick="addVideoSheet(${J(name)})">${ic('video',20)}<span><b>Add a video</b><small>Paste a link to a technique video you trust</small></span></button><button class="rm-it" onclick="closeSheet();openWeb('yt',${J(name)})">${ic('globe',20)}<span><b>Search YouTube</b><small>Needs internet</small></span></button>${ce?`<button class="rm-it" onclick="editCustomEx(${J(ce.name)})">${ic('edit',20)}<span><b>Edit exercise</b><small>Name, muscle, equipment and steps</small></span></button>`:''}</div>`)}

/* =====================================================================
   In-workout picker: new row anatomy (56px square thumbnail, one group card)
   ===================================================================== */
let XPL=LIB_STEP;
const _lOpenPicker=openPicker;openPicker=function(){XPL=LIB_STEP;return _lOpenPicker.apply(this,arguments)};
pickerList=function(){const q=EXP.q.trim();const {C,Last}=exCounts();let base=allEx();
  if(EXP.m==='fav')base=base.filter(e=>isFav(e.name));else if(EXP.m==='recent')base=base.filter(e=>Last[e.name]).sort((a,b)=>Last[b.name]<Last[a.name]?-1:1);else if(EXP.m!=='all')base=base.filter(e=>e.muscle===EXP.m);
  const l=q?exSearch(q,base):EXP.m==='recent'?base:base.slice().sort((a,b)=>a.name.localeCompare(b.name));const terms=q?exQueryTerms(q):[];
  const row=e=>{const on=EXP.sel.indexOf(e.name)>=0;const c=C[e.name]||0;
    return `<button class="pick lrw-pk ${on?'on':''}" ${EXP.multi?`aria-pressed="${on}"`:''} onclick="pickEx(${J(e.name)})">${libThumb(e)}<div class="pick-b"><div class="pick-t">${libHL(e.name,terms)}</div><div class="pick-s">${H(e.muscle)} · ${H(e.equip)}${libIsCustom(e)?'<i class="lrw-tag">Custom</i>':''}</div></div>${c?`<span class="lrw-n">${c}×</span>`:''}<span class="xp-ck ${on?'on':''}" aria-hidden="true">${EXP.multi?(on?ic('check',16):''):ic('swap',18)}</span></button>`};
  let h=l.length?`<div class="lgrp pk-g">${l.slice(0,XPL).map(row).join('')}</div>`:'';if(l.length>XPL)h+=`<button class="btn btn-s btn-w lib-more" onclick="XPL+=${LIB_STEP};xpRefresh()">Show ${Math.min(LIB_STEP,l.length-XPL)} more · ${l.length-XPL} left</button>`;
  if(!l.length)h=`<div class="empty">No exercise matches “${H(q)}”.</div>`;
  if(q&&l.length<3&&!allEx().some(e=>e.name.toLowerCase()===q.toLowerCase()))h+=`<button class="pick pk-x" style="margin-top:10px" onclick="newCustomEx()"><span class="stat-ic">${ic('plus',19)}</span><div class="pick-b"><div class="pick-t">Create “${H(q)}”</div><div class="pick-s">New custom exercise</div></div></button>`;
  return h+`<button class="pick pk-x" style="margin-top:10px" onclick="openDiscover(EXP.q)"><span class="stat-ic">${ic('globe',19)}</span><div class="pick-b"><div class="pick-t">Discover more exercises online</div><div class="pick-s">Needs internet</div></div></button>`};
function xpFootHTML(){const n=EXP.sel.length;return n?`<button class="btn btn-s" onclick="EXP.sel=[];xpRefresh();$('xp-foot').innerHTML=xpFootHTML()">Clear</button><button class="btn btn-p xp-go" style="flex:1" onclick="xpAddSel()">${ic('plus',16)}Add ${n} exercise${n===1?'':'s'}</button>`:''}

/* =====================================================================
   Review fixes (testers 1 & 2)
   ===================================================================== */
/* a custom exercise that shares a built-in's name wins everywhere; deleting it brings the built-in back */
const allEx=()=>{const cu=ST.customExercises;if(!cu.length)return EX_LIB.concat(cu);const n=new Set(cu.map(c=>String(c.name).toLowerCase()));return EX_LIB.filter(e=>!n.has(String(e.name).toLowerCase())).concat(cu)};
const exReq=n=>customEx(n)?undefined:EQ_REQ[String(n).toLowerCase()];
function libShadow(n){const k=String(n||'').toLowerCase();return!!customEx(n)&&EX_LIB.some(e=>e.name.toLowerCase()===k)}
const _lExMuscles=exMuscles;exMuscles=function(n){if(!libShadow(n))return _lExMuscles(n);const c=customEx(n);const m=c.meta;
  if(m&&(m.prim||[]).length)return{prim:[...new Set(m.prim.map(x=>REGION[x]).filter(Boolean))],sec:[...new Set((m.sec||[]).map(x=>REGION[x]).filter(Boolean))]};const g=GROUP_REGION[c.muscle];return{prim:g?[g]:REGIONS.indexOf(c.muscle)>=0?[c.muscle]:[],sec:[]}};
const _lImgFor=imgFor;imgFor=function(key,size){if(key&&key.indexOf('ex:')===0&&libShadow(key.slice(3))){const n=key.slice(3),own=ST.photos[key],ce=customEx(n);if(own==='none')return{hidden:true};if(own)return{src:own,lo:own,kind:'own',alt:'Your photo'};if(Array.isArray(ce.img)&&ce.img.length)return{src:ce.img[0],lo:ce.img[0],kind:'imported',alt:ce.name+' photo'};return null}return _lImgFor(key,size)};
const _lExFrames=exFrames;exFrames=function(name){if(libShadow(name)){const own=ST.photos['ex:'+String(name).toLowerCase()];if(own==='none')return[];if(own)return[own];const c=customEx(name);return Array.isArray(c.img)?c.img:[]}return _lExFrames(name)};
const _lExVideos=exVideos;exVideos=function(name){const v=_lExVideos(name);return libShadow(name)?v.filter(x=>!x.builtin):v};
const _lExPattern=exPattern;exPattern=function(n){if(libShadow(n)){const c=customEx(n);return c.pattern||''}return _lExPattern(n)};
const _lDefaultOf=defaultOf;defaultOf=function(key){if(key&&key.indexOf('ex:')===0&&libShadow(key.slice(3)))return!!((customEx(key.slice(3))||{}).img||[]).length;return _lDefaultOf(key)};
/* search: muscle synonyms (EN/PT), raw dataset muscles in the haystack, symbol-only queries match nothing */
Object.assign(EX_ALIAS,{abs:'core',abdominais:'core',abdominal:'core','abdômen':'core',abdomen:'core',abdome:'core',trapezio:'traps','trapézio':'traps',trapezius:'traps',dorsal:'lats','dorsais':'lats',lombar:'lower back',quadriceps:'quads','quadríceps':'quads',posterior:'hamstrings'});
function exScoreQ(e,terms){if(!terms.length)return 1;const mm=exMuscles(e.name)||{};const raw=customEx(e.name)?((customEx(e.name).meta||{}).prim||[]):((MEDIA_L[e.name.toLowerCase()]||PRIM_EXTRA[e.name.toLowerCase()]||{}).prim||[]);
  const hay=exNorm(e.name+' '+e.muscle+' '+e.equip+' '+(e.alias||[]).join(' ')+' '+(mm.prim||[]).join(' ')+' '+raw.join(' ')+(raw.indexOf('quadriceps')>=0?' quads':''));const words=hay.split(' ');let s=0;
  for(const t of terms){if(hay.indexOf(t)>=0){s+=exNorm(e.name).indexOf(t)===0?3:2;continue}if(t.length>3&&words.some(w=>lev1(w,t))){s+=1;continue}return 0}return s}
function exSearch(q,list){const terms=exQueryTerms(q);if(String(q||'').trim()&&!terms.length)return[];const L=(list||allEx()).map(e=>({e,s:exScoreQ(e,terms)})).filter(x=>x.s>0);L.sort((a,b)=>b.s-a.s||a.e.name.localeCompare(b.e.name));return L.map(x=>x.e)}
/* alternatives: cardio only suggests cardio; strength never suggests cardio */
function libIsCardio(e){return!!e&&(e.muscle==='Cardio'||libCat(e)==='cardio')}
const _lAltList=exAltList;exAltList=function(name,why){const me=exInfo(name);if(!libIsCardio(me))return _lAltList(name,why).filter(o=>!libIsCardio(o.x));const {C}=exCounts();const mode=defMode(name,'');
  return allEx().filter(x=>x.name!==me.name&&libIsCardio(x)).map(x=>{let s=5;const w=['Cardio'];if(defMode(x.name,'')===mode){s+=4;w.push('Tracked the same way')}if(x.equip!==me.equip)w.push('Uses '+String(x.equip||'other').toLowerCase());else s+=1;if(C[x.name]){s+=Math.min(3,C[x.name]);w.push('You’ve done it '+C[x.name]+'×')}if(isFav(x.name)){s+=2;w.push('In your favorites')}return{x,s,why:w,eq:exEquipOf(x)}}).sort((a,b)=>b.s-a.s||a.x.name.localeCompare(b.x.name)).slice(0,8)};
/* replacing from the alternatives sheet closes the stale detail page */
const _lAltPick=exAltPick;exAltPick=function(name){const o=OV.indexOf('o-ex')>=0&&EXC&&EXC.k===ALT.k&&EXC.si===ALT.si&&EXC.ei===ALT.ei;_lAltPick(name);if(o){LXS=[];ovClose('o-ex')}};
/* offline photos: fall back to the illustration tile instead of a broken image */
function lxImgErr(im){const lo=im.dataset.lo;if(lo&&!im.dataset.t&&im.getAttribute('src')!==lo){im.dataset.t='1';im.src=lo;return}const d=im.closest('.demo');if(!d)return;const w=d.closest('.hero-w');const pb=w&&w.nextElementSibling;if(pb&&pb.classList.contains('posbar'))pb.remove();d.outerHTML=`<div class="art hero ex-hero img-err" role="img" aria-label="Photo unavailable offline"><svg class="ico art-ic" viewBox="0 0 24 24">${ART[exKind((exInfo(EXC.name)||{}).muscle)]||ART.hypertrophy}</svg><span class="lx-off">This photo needs internet. It saves for offline once it loads.</span></div>`}
function posBlock(hi,lo,btn,info){POS=Math.min(POS,hi.length-1);const two=hi.length>1;
  return `<div class="hero-w"><div class="demo" id="demo">${hi.map((u,i)=>`<img src="${H(u)}" data-lo="${H(lo[i]||lo[0])}" alt="${H(info.name)}, position ${i+1} of ${hi.length}" decoding="async" class="${i===POS?'on':''}" style="background-image:url('${cssu(lo[i]||lo[0])}')" onerror="lxImgErr(this)">`).join('')}</div>${btn}</div>
  ${two?`<div class="posbar" role="group" aria-label="Photo position"><div class="seg">${hi.map((_,i)=>`<button class="${i===POS?'on':''}" aria-pressed="${i===POS}" onclick="setPos(${i})">Position ${i+1}</button>`).join('')}</div>${RM()?'':`<button class="seg-play" id="posplay" onclick="togglePlay()" aria-label="Alternate positions automatically" aria-pressed="false">${ic('play',14,'fill')}</button>`}</div>`:''}`}
let LM_BODY=null;
function lmBodyCheck(){if(LM_BODY!==null)return;LM_BODY='wait';const i=new Image();i.onload=()=>{LM_BODY=true};i.onerror=()=>lmBodyFail();i.src='assets/muscle-map/body.png'}
function lmBodyFail(){if(LM_BODY===false)return;LM_BODY=false;document.documentElement.classList.add('no-body');if(OV.indexOf('o-lib')>=0&&LIB.tab==='muscle')libBody()}
/* keep the active tab visible after any re-render */
const _lOvRefresh=ovRefresh;ovRefresh=function(){_lOvRefresh.apply(this,arguments);libTabsFix()};
const _lOvShow=ovShow;ovShow=function(id){const r=_lOvShow.apply(this,arguments);if(id==='o-lib')libTabsFix();return r};
/* Programs: shorter search label on small phones */
const _lRPrograms2=rPrograms;rPrograms=function(){_lRPrograms2.apply(this,arguments);const sp=document.querySelector('#t-programs .lib-srow .searchbar span');if(sp&&!sp.querySelector('.lib-sl'))sp.innerHTML='<span class="lib-sl">Search programs and exercises</span><span class="lib-ss">Search</span>'};
