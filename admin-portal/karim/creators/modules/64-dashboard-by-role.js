/* =====================================================================
   64 · Dashboard for every role (prefix dr) · OGBEES-234, epic OGBEES-134
   One page and one set of numbers (dfData in 63). Everyone who can view the
   Dashboard sees all 8 sections for the whole company; the role only changes
   what comes first: the headline, four main cards, the to-do list and the order
   of the sections. Links follow the role's permissions. No money amounts.
   #dashboard · #dashboard-as-<role> (preview) · #dashboard-empty|-noaccess|…
   In each card: big numbers = right now · the grey strip = the chosen period.
   ===================================================================== */
const drSlug=r=>r.toLowerCase().replace(/[^a-z]+/g,"-"), drRoles=()=>Object.keys(ADM_ROLES), drBy=s=>drRoles().find(r=>drSlug(r)===s);
MODROUTES.unshift(h=>{ const m=/^(?:dashboard-as|overview)-([a-z-]+)$/.exec(h), r=m&&drBy(m[1]==="campaigns"?"campaign-manager":m[1]); if(r&&location.hash.slice(1)===h) ui.drole=r==="Super admin"?null:r;
  if(!m&&DB2_HASHES.concat("overview").includes(h)&&location.hash.slice(1)===h) ui.drole=null; return r?{r:"dashboard"}:null; });

/* ---------- who is looking ---------- */
const DR_F={"Super admin":"all",Admin:"all","Read only":"all","Account Manager":"am","Campaign manager":"camp","Creator manager":"cre","Support agent":"cre","Brand manager":"brand","Video reviewer":"vid",Finance:"fin","Content editor":"con"};
function drMe(){ const a=ADM.as, rs=a?a.roles:[ui.drole||"Super admin"], role=rs.find(r=>DR_F[r]&&DR_F[r]!=="all")||rs[0]||"No role", p=dfPerm();
  const who=a||(ui.drole?OB_ADMINS.find(x=>x.roles[0]===role&&x.st==="Active"):OB_ADMINS[0]);
  /* a role made later gets the view of the first area it can open */
  const f=DR_F[role]||(!p?"all":dfCan("camp")?"camp":dfCan("cr")?"cre":dfCan("brand")?"brand":"con");
  return {role,f,name:who?who.name:"",first:who?who.name.split(" ")[0]:"",can:!p||p.has("Core/Dashboard/View")}; }

/* sidebar and account card follow the preview */
const DR_NAV={overview:"Core/Dashboard",creators:"Creators/Creators","status-requests":"Creators/Status requests","tier-settings":"Catalog/Tiers","bonus-deductions":"Catalog/Tiers","performance-records":"Creators/Performance records",campaigns:"Brands & campaigns/Campaigns","concept-requests":"Brands & campaigns/Concept applications",brands:"Brands & campaigns/Brands",...FS_ACC};
function roleShell(){ const b=$(".usr"), r=ui.drole, p=r&&!ADM.as?dfPerm():null, me=drMe(); document.body.dataset.role=r?drSlug(r):""; if(!b) return;
  $$("#rail .ri[data-r]").forEach(n=>{ const k=n.dataset.r; n.hidden=!!p&&!!DR_NAV[k]&&!p.has(DR_NAV[k]+"/View")||k==="overview"&&!me.can; });
  $$("#rail .ngp").forEach(g=>{ const n=g.querySelectorAll(".ri[data-r]:not([hidden])").length; g.hidden=!n; const c=g.querySelector(".ngc"); if(c) c.textContent=n; });
  const home=r?"#dashboard-as-"+drSlug(r):"#overview"; $$('#logo,#rail .ri[data-r="overview"]').forEach(a=>a.setAttribute("href",home));
  if(!roleShell.orig) roleShell.orig=b.innerHTML;
  if(!r){ if(b.dataset.rs){ b.innerHTML=roleShell.orig; delete b.dataset.rs; b.setAttribute("aria-label","Account: Gamal Admin, Super admin"); } return; }
  const n=me.name||"Sample user"; b.innerHTML=`<span class="yav yini yusr">${br2Ini(n)}</span><span class="l"><b>${esc(n)}</b><small>${esc(r)}</small></span>${I("chevron-down")}`; b.dataset.rs="dr"; b.setAttribute("aria-label",`Account: ${n}, ${r} (sample)`); }

function droleChip(){ const r=ui.drole||"Super admin", open=ui.pop==="drole", dash=x=>admRolePerm(x).includes("Core/Dashboard/View");
  return `<div class="ydr"><button class="ydrb" data-pop="drole" aria-haspopup="menu" aria-expanded="${open}">${I("key")}Viewing as ${esc(r)}${I("chevron-down")}</button>${open?`<div class="pop ydrp dr-pop" role="menu"><span class="ydrh">Preview the dashboard as</span>${drRoles().map(k=>`<button role="menuitemradio" aria-checked="${k===r}" data-drole="${esc(k)}"><span>${esc(k)}</span>${dash(k)?"":"<small>No dashboard</small>"}</button>`).join("")}<span class="ydrd"></span><button role="menuitem" data-drolemap>${I("info-circle")}How dashboards work with roles</button></div>`:""}</div>`; }
function drGo(r){ ui.pop=null; const h=r==="Super admin"?"#dashboard":"#dashboard-as-"+drSlug(r); if(location.hash===h) render(); else location.hash=h; }
function droleMap(){ const Y=`<span class="yok" role="img" aria-label="Yes">${I("circle-check")}</span>`, N=`<span class="yno" role="img" aria-label="No">—</span>`, O=[["camp","Campaigns"],["cr","Creators"],["brand","Brands"],["adm","Team"]];
  xModal("yrdlg",`<div>${xHead("key","How dashboards work with roles","Everyone who can view the Dashboard sees the same numbers for the whole company. The role decides what comes first and which pages the links can open.")}
  <div class="xdb"><div class="yrt dr-map" role="table" aria-label="Dashboard by role"><div class="yrr h" role="row"><span role="columnheader">Role</span><span role="columnheader">Comes first</span>${O.map(o=>`<span role="columnheader">Opens ${o[1].toLowerCase()}</span>`).join("")}</div>
  ${drRoles().map(r=>{ const p=new Set(admRolePerm(r)), d=p.has("Core/Dashboard/View"); return `<div class="yrr" role="row"><span role="cell">${esc(r)}</span><span role="cell">${d?DR_T[DR_V[DR_F[r]||"all"].rows[0][0]]:"No dashboard"}</span>${O.map(o=>`<span role="cell">${d&&p.has(DF_ACC[o[0]]+"/View")?Y:N}</span>`).join("")}</div>`; }).join("")}</div></div>
  <div class="xdf"><small>Roles come from Administration · Roles &amp; permissions.</small><span class="sp"></span><button type="button" class="sb p" data-mclose>Got it</button></div></div>`); }

/* ---------- small builders ---------- */
const drIs=n=>n===1?"is":"are", drN1=n=>+n?(+n).toFixed(1):"0", drLk=(k,href,html,x)=>dfCan(k)?`<a class="dr-in" href="${href}"${x||""}>${html}</a>`:html;
const drTip=s=>` data-tip="${esc(s)}"`;
/* one bar split in parts: [label, value, colour] */
const drBar=(segs,lab,cls)=>{ const t=dfSum(segs,s=>s[1]); return `<div class="dr-bar ${cls||""}" role="img" aria-label="${esc(lab+": "+segs.map(s=>s[1]+" "+s[0]).join(", "))}">${t?segs.map(s=>s[1]?`<i class="${s[2]}" style="flex-grow:${s[1]}"${drTip(`${s[0]} · ${fmt(s[1])} · ${dfPc(s[1],t)}%`)}></i>`:"").join(""):`<i class="track"></i>`}</div>`; };
/* list row: [label, value, share of, colour, link] */
const drRow=(l,n,t,c,href,note)=>`<li>${href?`<a href="${href}">`:"<div>"}${c?`<i class="${c}"></i>`:""}<span>${l}${note?` <small>${note}</small>`:""}</span><b>${typeof n==="number"?fmt(n):n}</b>${t===undefined?"":`<em>${n&&!dfPc(n,t)?"<1":dfPc(n,t)}%</em>`}${href?"</a>":"</div>"}</li>`;
const drHB=(l,n,m,o={})=>{ const x=`<span class="n">${l}</span><span class="tr"><i class="${o.c||"brand"}" style="width:${n?Math.max(1.5,n/m*100):0}%"></i></span><b>${fmt(n)}</b>${o.p===undefined?"":`<em>${o.p}%</em>`}`; return `<li class="${o.me?"me":""}">${o.href?`<a href="${o.href}">${x}</a>`:`<div>${x}</div>`}</li>`; };
/* the grey strip: numbers that follow the period filter */
const drPer=(D,l)=>`<div class="dr-per"><h3>${I("calendar")}${D.p.k==="custom"?"Selected dates":D.p.label}</h3><dl>${l.map(([v,t,f])=>`<div><dt>${t}</dt><dd>${v}${f?` <small>${f}</small>`:""}</dd></div>`).join("")}</dl></div>`;
const drBig=(n,t)=>`<p class="dr-big"><strong>${fmt(n)}</strong> ${t}</p>`;
const drC=(k,title,desc,link,body,full)=>`<section class="db2-card db3-c dr-c${full?" full":""}" id="dr-${k}" tabindex="-1" aria-labelledby="dr-h-${k}"><header class="db2-ch"><div><h2 id="dr-h-${k}">${title}</h2><p>${desc}</p></div>${link||""}</header>${body}</section>`;
const drNone=t=>`<p class="dr-none">${t}</p>`;

/* ---------- the sections ---------- */
const DR_T={vid:"Videos & delivery",stuck:"Stuck campaigns",camp:"Campaigns",conc:"Concepts",cre:"Creators & tiers",brand:"Brands",team:"Team & roles",mon:"Campaigns started",am:"Videos left per AM",act:"Latest activity",why:"Why accounts are deleted"};
const DR_N={vid:"Videos",stuck:"Stuck",camp:"Campaigns",conc:"Concepts",cre:"Creators",brand:"Brands",team:"Team",mon:"Trends",am:"Videos left",act:"Activity",why:"Deletions"};
const DR_S={
  vid(D){ const S=dfStage(), T=D.need, c=dfCan("camp"), L=[["Not started",D.ns,"rest","Creators are filming"],["AM review",D.rev,"amber","Waiting for the AM"],["Client review",D.cl,"aqua","Accepted by the AM"],["Approved",D.ap,"teal","Approved by the client"],["Delivered",D.del,"brand","Done"]];
    const st=[["Bonus",D.bon,"brand",S.b],["Neutral",D.neu,"teal",S.n],["Deduction",D.ded,"amber",S.d,"-deduction"],["Warning",D.warn,"red2",S.w,"-warning"]];
    return drC("vid","Videos &amp; delivery",`Where the ${fmt(T)} videos needed in active campaigns are right now`,dfL("camp","#campaigns","View campaigns"),`${drBar(L,"Videos by status","tall")}
    <ol class="dr-steps">${L.map((s,i)=>`<li${i===1&&s[1]?' class="w"':""}><span class="h"><i class="${s[2]}"></i>${s[0]}</span><strong>${fmt(s[1])}</strong><span>${dfPc(s[1],T)}% · ${s[3]}</span>${i===1&&s[1]&&c?`<a class="dr-go" href="#videos-to-review">Review videos${I("chevron-right")}</a>`:""}</li>`).join("")}</ol>
    <div class="dr-2"><div><h3 class="dr-h3">Creators by delivery stage <span>${fmt(D.run)} working now · ${drLk("cr","#late-creators",`${D.late} late`)}</span></h3>${drBar(st,"Creators by delivery stage")}<ul class="dr-l four">${st.map(s=>drRow(s[0],s[1],undefined,s[2],s[4]&&s[1]&&dfCan("cr")?"#late-creators"+s[4]:"",s[3])).join("")}</ul></div>
    ${drPer(D,[[`${drN1(D.avg)} days`,"Average delivery time"],[D.ont+"%","Delivered on time",`${D.on} of ${D.deliv}`]])}</div>`,1); },
  stuck(D){ const c=dfCan("camp"), me=drMe(), mine=x=>me.f==="am"&&x.am===me.name;
    return drC("stuck","Stuck campaigns","No update for 10 days or more",dfL("camp","#campaigns-stuck","View all"),D.stuck.length?`<table class="dr-tb"><thead><tr>${["Campaign","Type","Account manager","Running","Videos delivered","Late creators","Last update"].map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${D.stuck.slice(0,5).map(x=>{ const b=dfBr(x), t=`${esc(b.name)} · ${esc(x.en.t)}`; return `<tr class="${c?"go":""}"><td><div class="n">${br2Logo(b)}<div>${c?`<a href="#campaign-${x.id}-overview">${t}</a>`:`<b>${t}</b>`}<small>#${x.num}</small></div></div></td><td data-l="Type">${esc(x.type)}</td><td data-l="AM">${esc(x.am)}${mine(x)?` <em class="dr-you">You</em>`:""}</td><td data-l="Running">${lxN(x.day,"day")}</td><td data-l="Videos delivered"><span class="m"><span>${x.del} of ${x.total}</span><span class="tr"><i class="brand" style="width:${dfPc(x.del,x.total)}%"></i></span></span></td><td data-l="Late creators">${x.lateN||0}</td><td data-l="Last update"><span class="dr-ago">${I("clock")}${x.noUpd} days ago</span></td></tr>`; }).join("")}</tbody></table>`:drNone("No stuck campaigns. Every active campaign had an update in the last 10 days."),1); },
  camp(D){ const S=D.stuck.length, mv=D.act-S; return drC("camp","Campaigns","Running now and finished",dfL("camp","#campaigns","View campaigns"),`${drBig(D.act,"active campaigns")}${drBar([["In progress",mv,"brand"],["Stuck",S,"amber"]],"Active campaigns")}
    <ul class="dr-l">${drRow("In progress",mv,D.act,"brand")}${drRow("Stuck",S,D.act,"amber",S&&dfCan("camp")?"#campaigns-stuck":"","no update for 10 days")}${drRow("All campaigns so far",D.all,undefined,"none")}</ul>${drPer(D,[[D.done,"Completed"],[lxN(D.dur,"day"),"Average duration"]])}`); },
  conc(D){ const m=Math.max(1,...D.ks.map(k=>k[1])); return drC("conc","Concepts","By status, and the videos they need",dfL("conc","#concepts","View concepts"),`${drBig(D.kn,"concepts in total")}<ul class="dr-hb">${D.ks.map(k=>drHB(k[0],k[1],m)).join("")}</ul>
    <dl class="dr-f"><div><dd>${drN1(D.per)}</dd><dt>concepts per campaign</dt></div><div><dd>${fmt(D.vids)}</dd><dt>videos needed</dt></div><div><dd>${drN1(D.ncN?D.vids/D.ncN:0)}</dd><dt>videos per concept</dt></div></dl>${drPer(D,[[D.kP[0],"New drafts"],[D.kP[1],"Published"],[D.kP[2],"Completed"]])}`); },
  cre(D){ const can=dfCan("tier"); return drC("cre","Creators &amp; tiers","Who is on OGBees and what tier they are in",dfL("cr","#creators","View creators"),`<div class="dr-2 cre"><div>${drBig(D.crN,"creators in total")}<ul class="dr-l">${D.cr.map(s=>drRow(s[0],s[1],D.crN,s[2])).join("")}</ul><dl class="dr-f two"><div><dd>${fmt(D.run)}</dd><dt>in a running campaign</dt></div><div><dd>${db2N(D.rate)}<small> / 5</small></dd><dt>average AM rating</dt></div></dl></div>
    <div><table class="dr-tt"><caption>Accepted creators by tier</caption><thead><tr><th scope="col">Tier</th><th scope="col">Accepted creators</th><th scope="col">Working now</th></tr></thead><tbody>${D.tier.map(([t,n],i)=>`<tr><th scope="row"><div>${db2Medal(t)}<span>${can?`<a class="dr-in" href="#creators-tier-${t}-accepted">Tier ${t}</a>`:`Tier ${t}`}<small>${tiers[i].min}–${tiers[i].max} concepts</small></span></div></th><td><span class="m"><b>${fmt(n)}</b><span class="tr"><i class="brand" style="width:${dfPc(n,D.accN)}%"></i></span><em>${n&&!dfPc(n,D.accN)?"<1":dfPc(n,D.accN)}%</em></span></td><td>${fmt(D.runT[i])}</td></tr>`).join("")}</tbody></table></div></div>${drPer(D,[[fmt(D.sign),"New sign-ups"],[D.mv,"Moved up a tier"]])}`,1); },
  brand(D){ return drC("brand","Brands","Who OGBees works with",dfL("brand","#brands","View brands"),`${drBig(D.brN,"brands in total")}${drBar([["With a running campaign",D.brRun,"brand"],["Nothing running",D.brN-D.brRun,"rest"]],"Brands")}<ul class="dr-l">${drRow("Active",D.brRun,D.brN,"brand","","with a running campaign")}${drRow("Agencies",D.brAg,D.brN,"none")}${drRow("Returning",D.brRet,D.brN,"none","","2 campaigns or more")}</ul>${drPer(D,[[D.brNew,"New brands"]])}`); },
  team(D){ const m=Math.max(1,...D.roles.map(r=>r[1])), cty=SET.countries?SET.countries.data.filter(x=>x.on).length:0, L=`${D.lists} open`; return drC("team","Team &amp; roles","Everyone who can sign in to the portal",dfL("adm","#admins","View team"),`${drBig(D.team,"team members")}<ul class="dr-hb wide">${D.roles.map(r=>drHB(esc(r[0]),r[1],m)).join("")||drHB("Admin",0,1)}</ul>
    <ul class="dr-l sep">${drRow("Creator list requests",L,undefined,"none",D.lists&&!dfPerm()?"#creator-lists"+(D.due?"-due":""):"",`${D.due} due this week`)}${drRow("Countries",D.empty?0:cty,undefined,"none",dfCan("adm")&&(!dfPerm()||dfPerm().has("Catalog/Countries/View"))?"#countries":"","live in the app")}</ul>`); },
  mon(D){ const M=D.tr.months, m=Math.max(1,...M.map(x=>x.v)), h=v=>Math.round(v/m*132); return drC("mon","Campaigns started",`Each month, by type · last ${M.length} months`,dfL("camp","#campaigns","View campaigns"),`<ul class="dr-key">${D.type.map(t=>`<li><i class="${t[2]}"></i>${t[0]} <b>${fmt(t[1])}</b> <em>${dfPc(t[1],D.six)}%</em></li>`).join("")}</ul><div class="dr-cols" role="img" aria-label="${esc("Campaigns started: "+M.map(x=>`${x.name} ${x.v}, ${x.u} UGC and ${x.v-x.u} Activation`).join("; "))}">${M.map((x,i)=>`<div${drTip(`${x.name} · ${x.v} started · ${x.u} UGC · ${x.v-x.u} Activation`)}><b>${x.v}</b>${x.v-x.u?`<i class="teal" style="height:${h(x.v-x.u)}px"></i>`:""}${x.u?`<i class="brand" style="height:${h(x.u)}px"></i>`:""}${x.v?"":`<i class="track" style="height:2px"></i>`}<span>${x.name}${i===M.length-1&&D.tr.inProg?" so far":""}</span></div>`).join("")}</div>`); },
  am(D){ const m=Math.max(1,...D.am.map(x=>x[1])), me=drMe(); return drC("am","Videos left per account manager",`${fmt(D.need-D.del)} videos still to deliver in active campaigns`,"",D.am.length?`<ul class="dr-hb wide">${D.am.map(x=>drHB(esc(x[0])+(me.f==="am"&&x[0]===me.name?` <em class="dr-you">You</em>`:""),x[1],m)).join("")}</ul>`:drNone("No videos left to deliver.")); },
  act(D){ const c=dfCan("act"), V={Created:"added",Updated:"updated",Deleted:"deleted"}; return drC("act","Latest activity","Changes in the portal and the apps",dfL("act","#activity-logs","View activity log"),D.empty?drNone("Nothing has happened yet."):`<ul class="dr-act">${ADM_LOGS.slice(0,5).map(x=>{ const t=x.ev==="Logged in"?"signed in":`${V[x.ev]} ${esc(x.s1)}`, h=`<b>${esc(x.who)}</b> ${t}`; return `<li>${admAv(x.who)}<span>${c?`<a href="#activity-${x.n}">${h}</a>`:h}${x.ev==="Logged in"?"":`<small>${esc(admDesc(x))}</small>`}</span><time>${admAgo(x.ts)}</time></li>`; }).join("")}</ul>`); },
  why(D){ const d=SET["leave-reasons"], l=D.empty||!d?[]:d.data.map(x=>[x.name,x.use[0]||0]).sort((a,b)=>DF.asc?a[1]-b[1]:b[1]-a[1]), t=dfSum(l,x=>x[1]), m=Math.max(1,...l.map(x=>x[1])), q=`${lxN(D.delReq,"request")} waiting`; return drC("why","Why accounts are deleted","Top reasons creators gave when they left",dfL("del","#deletion-requests","View requests"),`<div class="dr-srt"><span>${q}</span>${l.length>1?`<button type="button" class="dr-go" data-dr-sort aria-label="Sort reasons, now ${DF.asc?"least":"most"} picked first">${I("sort")}${DF.asc?"Least picked first":"Most picked first"}</button>`:""}</div>${l.length?`<ul class="dr-hb long">${l.slice(0,5).map(x=>drHB(esc(x[0]),x[1],m,{p:dfPc(x[1],t)})).join("")}</ul>`:drNone("No one has left yet.")}`); }
};

/* ---------- what each role sees first ---------- */
const DR_K={ /* the four main cards: label, value, line under it, icon, section it opens, bar parts */
  act:D=>["Active campaigns",fmt(D.act),`${D.act-D.stuck.length} moving · ${D.stuck.length} stuck`,"video-square","camp",[["Moving",D.act-D.stuck.length,"brand"],["Stuck",D.stuck.length,"amber"]]],
  del:D=>["Videos delivered",fmt(D.del),`of ${fmt(D.need)} · ${dfPc(D.del,D.need)}%`,"square-play","vid",[["Delivered",D.del,"brand"],["Still to go",D.need-D.del,"rest"]]],
  ont:D=>["Delivered on time",D.ont+"%",`${D.on} of ${D.deliv} ${D.inP}`,"circle-check","vid",[["On time",D.on,"brand"],["Late",D.deliv-D.on,"rest"]]],
  run:D=>["Creators working now",fmt(D.run),`${D.run-D.late} in time · ${D.late} late`,"users","cre",[["In time",D.run-D.late,"brand"],["Late",D.late,"amber"]]],
  late:D=>["Late creators",fmt(D.late),`${D.ded} Deduction · ${D.warn} Warning`,"clock","vid",[["Deduction",D.ded,"amber"],["Warning",D.warn,"red2"],["In time",D.run-D.late,"rest"]]],
  rev:D=>["Waiting for AM review",fmt(D.rev),`of ${fmt(D.need)} videos`,"clipboard-check","vid",[["AM review",D.rev,"amber"],["Other videos",D.need-D.rev,"rest"]]],
  cl:D=>["With the client",fmt(D.cl),"videos waiting for an answer","message-question","vid",[["Client review",D.cl,"brand"],["Other videos",D.need-D.cl,"rest"]]],
  avg:D=>["Average delivery",`${drN1(D.avg)}<small> days</small>`,`${fmt(D.deliv)} deliveries ${D.inP}`,"calendar","vid",[["On time",D.on,"brand"],["Late",D.deliv-D.on,"amber"]]],
  done:D=>["Completed campaigns",fmt(D.done),`${D.inP} · ${lxN(D.dur,"day")} on average`,"circle-check","camp",[["Completed",D.done,"brand"],["Still running",D.act,"rest"]]],
  pub:D=>["Published concepts",fmt(D.ks[1][1]),`of ${fmt(D.kn)} · ${D.ks[0][1]} in draft`,"lamp","conc",[["Published",D.ks[1][1],"brand"],["Draft",D.ks[0][1],"amber"],["Finished",D.ks[2][1]+D.ks[3][1],"rest"]]],
  acc:D=>["Accepted creators",fmt(D.accN),`${fmt(D.sign)} joined ${D.inP}`,"users","cre",D.tier.map(([t,n],i)=>["Tier "+t,n,["brand","teal","aqua"][i]])],
  mv:D=>["Moved up a tier",fmt(D.mv),`of ${fmt(D.accN)} accepted creators`,"crown","cre",[["Moved up",D.mv,"brand"],["Others",D.accN-D.mv,"rest"]]],
  brRun:D=>["Active brands",fmt(D.brRun),`of ${D.brN} brands`,"shop","brand",[["Active",D.brRun,"brand"],["Nothing running",D.brN-D.brRun,"rest"]]],
  brRet:D=>["Returning brands",fmt(D.brRet),"with 2 campaigns or more","heart","brand",[["Returning",D.brRet,"brand"],["Others",D.brN-D.brRet,"rest"]]],
  brNew:D=>["New brands",fmt(D.brNew),`joined ${D.inP}`,"box","brand",[["New",D.brNew,"brand"],["Others",D.brN-D.brNew,"rest"]]],
  bon:D=>["Creators in Bonus",fmt(D.bon),`of ${fmt(D.run)} working now`,"star","vid",[["Bonus",D.bon,"brand"],["Others",D.run-D.bon,"rest"]]] };
/* rows = what follows the first row, which is always "Needs you" beside Videos & delivery */
const DR_V={
  all:{k:["act","del","ont","run"],rows:[["stuck"],["camp","brand"],["conc","team"],["cre"],["mon","am"],["act","why"]],need:["stuck","rev","apps","late","sreq"],
    say:D=>[`<b>${D.act-D.stuck.length} of ${D.act}</b> active campaigns are moving. <b>${D.stuck.length}</b> ${D.stuck.length===1?"is":"are"} stuck.`]},
  am:{k:["rev","late","ont","act"],rows:[["stuck"],["am","mon"],["cre"],["camp","brand"],["conc","team"],["act","why"]],need:["myrev","mystuck","mylate","apps","sreq"],
    say:(D,m)=>{ const n=(D.am.find(x=>x[0]===m.name)||[0,0])[1]; return [`You have <b>${lxN(n,"video")}</b> left to deliver. <b>${m.rev.length}</b> ${m.rev.length===1?"waits":"wait"} for your review.`,"The numbers are for the whole company."]; }},
  camp:{k:["act","pub","done","del"],rows:[["camp","brand"],["stuck"],["conc","team"],["mon","am"],["cre"],["act","why"]],need:["stuck","apps","draft","rev","late"],
    say:D=>[`<b>${D.act}</b> campaigns are running with <b>${fmt(D.ks[1][1])}</b> published concepts.`]},
  cre:{k:["run","late","acc","mv"],rows:[["cre"],["why","act"],["stuck"],["camp","brand"],["conc","team"],["mon","am"]],need:["sreq","ded","warn","del"],
    say:D=>[`<b>${fmt(D.run)}</b> creators are working now. <b>${D.late}</b> ${drIs(D.late)} late.`]},
  brand:{k:["brRun","brRet","brNew","act"],rows:[["brand","camp"],["stuck"],["mon","am"],["conc","team"],["cre"],["act","why"]],need:["idle","brNew"],
    say:D=>[`<b>${D.brRun} of ${D.brN}</b> brands have a running campaign.`]},
  vid:{k:["rev","cl","del","avg"],rows:[["stuck"],["am","mon"],["cre"],["conc","team"],["camp","brand"],["act","why"]],need:["rev","rev3","stuck"],
    say:D=>[`<b>${fmt(D.rev)}</b> videos are waiting for a review.`]},
  fin:{k:["done","del","bon","late"],rows:[["camp","brand"],["stuck"],["cre"],["mon","am"],["conc","team"],["act","why"]],need:["ded","warn","stuck"],
    say:D=>[`<b>${lxN(D.done,"campaign")}</b> completed ${D.inP}, and <b>${fmt(D.del)}</b> videos are delivered.`]},
  con:{k:["acc","act","del","ont"],rows:[["cre"],["why","act"],["camp","brand"],["stuck"],["conc","team"],["mon","am"]],need:["faqs","static-pages","leave-reasons","governance-tags"],title:"Your pages",sub:"Go straight to what you edit",
    say:D=>[`<b>${fmt(D.accN)}</b> creators and <b>${D.act}</b> active campaigns are on OGBees today.`]} };
/* to-do rows: permission, count, text, link, icon, urgent, list to filter by my name */
function drNeed(D,m){ const S=dfStage(), set=k=>{ const d=SET[k]; return d&&[FS_ACC[k],d.data.filter(x=>x.on!==false).length,d.title,"#"+k,d.ic||"document"]; }, one=m.stuck[0];
  return {stuck:["camp",D.stuck.length,`${D.stuck.length===1?"campaign is":"campaigns are"} stuck`,"#campaigns-stuck","warning-2",1], rev:["camp",D.rev,`${D.rev===1?"video":"videos"} to review`,"#videos-to-review","square-play"], rev3:["camp",dfRev().filter(r=>r.w>=3).length,"videos waiting 3 days or more","#videos-to-review","clock",1,"","wait"],
    apps:["apps",D.apps[1],"applications to answer","#concept-requests-waiting","clipboard-check"], late:["cr",D.late,`${D.late===1?"creator is":"creators are"} late`,"#late-creators","clock",1], sreq:["sreq",D.sreq,`status ${D.sreq===1?"request":"requests"} to review`,"#status-requests","shield-tick"],
    ded:["cr",D.ded,`creators in Deduction (${S.d})`,"#late-creators-deduction","clock",1], warn:["cr",D.warn,`creators in Warning (${S.w})`,"#late-creators-warning","warning-2",1], del:["del",D.delReq,"account deletion requests","#deletion-requests","user-remove"], draft:["camp",cmpAll().filter(c=>c.status==="Draft"&&!c.deleted).length*(D.empty?0:1),"campaigns still in draft","#campaigns-draft","edit-2"],
    idle:["brand",D.brN-D.brRun,"brands with nothing running","#brands","shop"], brNew:["brand",D.brNew,`new brands ${D.inP}`,"#brands","box"],
    myrev:["camp",m.rev.length,"videos wait for your review","#videos-to-review","square-play",0,"vrev"], mylate:["cr",m.late.length,"of your creators are late","#late-creators","clock",1,"late"], mystuck:["camp",m.stuck.length,`of your campaigns ${m.stuck.length===1?"is":"are"} stuck`,m.stuck.length===1?`#campaign-${one.id}-overview`:"#campaigns-stuck","warning-2",1],
    faqs:set("faqs"),"static-pages":set("static-pages"),"leave-reasons":set("leave-reasons"),"governance-tags":set("governance-tags")}; }
const drOpen=k=>/\//.test(k)?!dfPerm()||dfPerm().has(k+"/View"):dfCan(k);

function drHero(D,me){ const V=DR_V[me.f], by=f=>D.empty?[]:f.filter(x=>x.am===me.name), m={name:me.name,rev:by(dfRev()),late:by(dfLate()),stuck:by(D.stuck)}, N=drNeed(D,m), [a,b]=D.empty?["Nothing is running yet.","The numbers fill in as soon as the first campaign starts."]:V.say(D,m);
  const q=V.need.map(k=>N[k]).filter(Boolean);
  return {say:b?`${a} ${b}`:a,html:`<div class="dr-kpis" role="group" aria-label="Main numbers">${V.k.map((k,i)=>{ const x=DR_K[k](D); return `<button type="button" class="dr-k${i?"":" lead"}" data-dr-jump="${x[4]}" aria-label="${esc(`${x[0]}: ${x[1].replace(/<[^>]+>/g,"")}, ${x[2]}. Go to ${DR_T[x[4]]}`)}"><span class="h"><i>${I(x[3])}</i>${x[0]}${I("chevron-down")}</span><strong>${x[1]}</strong>${drBar(x[5],x[0])}<span class="sub">${x[2]}</span></button>`; }).join("")}</div>`,
  todo:`<section class="db2-card dr-todo${q.length<3?" few":""}" aria-labelledby="dr-h-todo"><header><h2 id="dr-h-todo">${V.title||"Needs you"}</h2><p>${V.sub||"Each one opens the right list"}</p></header><ul>${q.map(([k,n,t,h,ic,u,mine,wait])=>{ const w=u&&n, x=`<i class="${w?"w":""}">${I(ic)}</i><b>${fmt(n)}</b><span>${t}</span>`; return `<li>${drOpen(k)?`<a href="${h}"${mine?` data-dr-mine="${mine}"`:""}${wait?" data-dr-wait":""}>${x}${I("chevron-right")}</a>`:`<div>${x}</div>`}</li>`; }).join("")}</ul></section>`}; }

function drView(){ const me=drMe(); db2Preset(db2Hash().startsWith("dashboard-as-")?"dashboard":db2Hash()); db2Shell(); db3Shell();
  if(!me.can) return drNoDash(me);
  const D=dfData(), V=DR_V[me.f], top=drHero(D,me), all=["vid",...V.rows.flat()], hi=greetHi()+(me.first?", "+esc(me.first):"");
  const head=sHead(hi,top.say,(ADM.as?"":droleChip())+db2Trigger());
  return `<div class="df-hd">${head}</div><div class="db2 db3 p24 dr">${top.html}
  <nav class="dr-nav" aria-label="Dashboard sections"><div>${all.map(k=>`<button type="button" data-dr-jump="${k}">${DR_N[k]}</button>`).join("")}</div></nav>
  <div class="dr-first">${top.todo}${DR_S.vid(D)}</div>
  ${V.rows.map(r=>r.length>1?`<div class="dr-g">${r.map(k=>DR_S[k](D)).join("")}</div>`:DR_S[r[0]](D)).join("")}<p class="db2-sample">Sample data for design review.</p></div>`; }
/* a role without the Dashboard: it isn't in the menu and its link doesn't open */
function drNoDash(me){ const back=ui.drole&&!ADM.as?`<div class="dr-back">${droleChip()}</div>`:"";
  if(dfPerm().has("Creators/Creators/View")) return back+vDb2NoRole();
  const first=[...$$("#rail .ri[data-r]")].find(n=>dfPerm().has(DR_NAV[n.dataset.r]+"/View"));
  return back+`<section class="br2card">${br2Empty(I("lock"),"","Your role doesn’t include the Dashboard",me.role==="No role"?"You don’t have a role yet. Ask a super admin to give you one.":`You’re signed in as ${esc(me.role)}. Open one of your pages instead.`,first?`<a class="btn pri" href="${first.getAttribute("href")}">Open ${esc(first.dataset.label)}</a>`:"")}</section>`; }
routes.overview=routes.dashboard=drView;

/* ---------- events ---------- */
document.addEventListener("click",e=>{ const t=e.target.closest("[data-drole],[data-drolemap],[data-dr-jump],[data-dr-sort],[data-dr-mine],[data-dr-wait]"); if(!t) return; const d=t.dataset;
  if(d.drole){ drGo(d.drole); setTimeout(()=>$(".ydrb")?.focus(),0); return; }
  if(d.drolemap!==undefined){ ui.pop=null; render(); droleMap(); return; }
  if(d.drSort!==undefined){ DF.asc=!DF.asc; render(true); $("[data-dr-sort]")?.focus(); return; }
  if(d.drMine){ BR2.tab[d.drMine]=d.drMine==="late"?"All late":"All"; BR2.flt[d.drMine]=drMe().name; return; }
  if(d.drWait!==undefined){ BR2.tab.vrev="Waiting 3+ days"; BR2.flt.vrev="Any"; return; }
  const s=$("#dr-"+d.drJump); if(s){ scrollTo({top:s.getBoundingClientRect().top+scrollY-$(".top").offsetHeight-$(".dr-nav").offsetHeight-12,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"}); s.focus({preventScroll:true}); } });
/* the section you are reading is marked in the jump bar */
let drTick=0; addEventListener("scroll",()=>{ if(drTick||!$(".dr-nav")) return; drTick=requestAnimationFrame(()=>{ drTick=0; const y=$(".dr-nav")?.getBoundingClientRect().bottom+40; let on=""; $$(".dr-c").forEach(s=>{ const r=s.getBoundingClientRect(); if(r.top<=y&&r.bottom>y&&!on) on=s.id.slice(3); });
  $$(".dr-nav [data-dr-jump]").forEach(b=>{ const o=b.dataset.drJump===on; if(o===b.hasAttribute("aria-current")) return; o?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current"); if(o){ const p=b.parentElement; p.scrollTo({left:b.offsetLeft-p.clientWidth/2+b.offsetWidth/2}); } }); }); },{passive:true});
