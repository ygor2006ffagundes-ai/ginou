/* ================= BOOT ================= */
load();try{trackMigrate()}catch(_){};ST.exVideos=ST.exVideos||{};ST.settings=Object.assign({},SET_DEF,ST.settings);applyTheme();
(function(){const h=(location.hash||'').replace('#','').split('&');const q={};h.forEach(p=>{const a=p.split('=');if(a[0])q[a[0]]=a[1]||'1'});if(q.theme&&['light','dark'].indexOf(q.theme)>=0)document.documentElement.setAttribute('data-theme',q.theme);const tab=TABS.map(t=>t[0]).indexOf(h[0])>=0?h[0]:'home';go(tab)})();
if(LOAD_ISSUE)loadIssueSheet();
else{if(ST.migratedFrom){delete ST.migratedFrom;setTimeout(()=>toast('Ginou was updated. All your history was kept.'),400)}const o=ST.openSess;if(o&&ST.workoutLog[o]&&!ST.workoutLog[o].completed){startSession(o);setTimeout(()=>toast('Your workout was restored.'),300)}else if(o){ST.openSess=null;save()}}
if(FIRST_RUN&&!ST._readonly&&!ST.setup)showWelcome();else if(ST.setupDraft&&!ST.setup)setTimeout(()=>toast('Your setup is saved. Continue it from Profile.'),900);stripRender();
if(!(FIRST_RUN&&!ST.setup))splash();
