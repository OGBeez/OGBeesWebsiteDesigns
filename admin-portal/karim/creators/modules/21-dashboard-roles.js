/* =====================================================================
   21 · Dashboard v2 — by flow & role (prefix db3) · OGBEES-234
   Figma: "Admin Portal: Dashboard key numbers" page · section 18
   18.5 #dashboard-simple (recommended) · 18.1 #dashboard-admin
   18.2 #dashboard-campaigns · 18.3 #dashboard-creators
   18.4 #dashboard-roles · 18.6 #dashboard-charts
   Reuses 20-dashboard.js: db2Data, db2Cur, db2Trigger (period filter and
   its events), db2Card, db2Tile, db2Link, db2Medal, db2N, DB2_STUCK.
   SAMPLE DATA ONLY — counts only, no money.
   ===================================================================== */

const DB3_ROUTES={"dashboard-simple":"db3-simple","dashboard-admin":"db3-admin","dashboard-campaigns":"db3-campaigns","dashboard-creators":"db3-creators","dashboard-roles":"db3-roles","dashboard-charts":"db3-charts"};
MODROUTES.push(h=>DB3_ROUTES[h]?{r:DB3_ROUTES[h]}:null);
Object.values(DB3_ROUTES).forEach(r=>{ MODNAV[r]="overview"; });

/* ---------- role shell: sidebar groups + account card, only on these routes ---------- */
const DB3_WHO={campaigns:{n:"Mariam Fouad",r:"Account Manager",ini:"MF"},creators:{n:"Youssef Ali",r:"Creator ops",ini:"YA"}};
function db3Shell(){
  const h=location.hash.slice(1), on=!!DB3_ROUTES[h], w=h==="dashboard-campaigns"?"campaigns":h==="dashboard-creators"?"creators":"";
  if(w) document.body.dataset.db3=w; else delete document.body.dataset.db3;
  if(!on) return;
  document.body.dataset.role=""; /* these screens show their own role, not the Overview preview role */
  const b=$(".usr"); if(!b) return;
  if(!w){ if(b.dataset.rs&&roleShell.orig){ b.innerHTML=roleShell.orig; delete b.dataset.rs; b.setAttribute("aria-label","Account: Gamal Admin, Super admin"); } return; }
  const d=DB3_WHO[w]; if(!roleShell.orig) roleShell.orig=b.innerHTML;
  /* dataset.rs lets the core roleShell() put the real account back on any other page */
  b.innerHTML=`<span class="yav yini yusr">${d.ini}</span><span class="l"><b>${d.n}</b><small>${d.r}</small></span>${I("chevron-down")}`;
  b.dataset.rs="db3"; b.setAttribute("aria-label",`Account: ${d.n}, ${d.r} (sample)`);
}
addEventListener("hashchange",db3Shell);

/* ---------- sample numbers ---------- */
const DB3_IN={week:"this week",month:"this month",quarter:"in the last 3 months",year:"this year",custom:"in this period"};
function db3Data(){
  const D=db2Data(false), mk=D.p.k==="month", f=D.camp.done/4;
  const deliv=mk?76:Math.max(1,Math.round(76*D.cr.sign/64)), ontN=mk?59:Math.round(deliv*D.vid.ont/100);
  const acc=mk?140:Math.max(1,Math.round(140*D.con.done/21)), rate=mk?64:58+Math.round(db2Seed("acc"+db2Key(D.p.s)+db2Key(D.p.e))*12);
  return {...D,deliv,ontN,acc,rate,inP:DB3_IN[D.p.k]||"in this period",
    late:13,vlate:4,apps:26,slots:18,openC:58,statusReq:12,listDue:3,review:96,
    brandsN:155,brandsAct:31,branches:149,products:157,agencies:9,admins:16,sessions:14,roles:12,delReq:6};
}
/* links */
const DB3_L={camp:"#campaigns",conc:"#concepts",apps:"#concept-requests",cr:"#creators",sreq:"#status-requests",brands:"#brands",branches:"#brand-branches",products:"#brand-products",tiers:"#tier-settings"};
const db3Toast=(txt,msg,cls)=>`<button type="button" class="${cls||"db2-vl"}" data-db3="toast" data-msg="${esc(msg)}">${txt}${I("chevron-right")}</button>`;
const DB3_MSG={act:"Activity logs lives in its own module",adm:"Admins lives in its own module",del:"Account deletion requests lives in its own module",list:"Creator list requests lives in its own module"};
const db3CampHref=id=>typeof OB_CAMPAIGNS!=="undefined"&&Array.isArray(OB_CAMPAIGNS)&&OB_CAMPAIGNS.some(c=>c&&c.id===id)?"#campaign-"+id+"-overview":"#campaigns";

/* ---------- chart builders (tokens only, each with a text alternative) ---------- */
/* segs: [label,value,colour class] */
const db3Sum=a=>a.reduce((x,s)=>x+s[1],0);
function db3Bar(segs,label,cls){
  return `<div class="db3-seg ${cls||""}" role="img" aria-label="${esc(label+": "+segs.map(s=>s[0]+" "+s[1]).join(", "))}">${segs.map(s=>s[1]?`<i class="${s[2]}" style="flex-grow:${s[1]}"></i>`:"").join("")}</div>`;
}
const db3Legend=segs=>`<ul class="db3-lg">${segs.map(s=>`<li><i class="${s[2]}"></i>${s[0]} <b>${fmt(s[1])}</b></li>`).join("")}</ul>`;
function db3Ring(o){ /* {size,w,segs,total,label,center,track} */
  const r=(o.size-o.w)/2, c=o.size/2, C=2*Math.PI*r, t=o.total||db3Sum(o.segs), gap=o.segs.length>1?2:0; let at=0;
  const arcs=o.segs.map(s=>{ const len=s[1]/t*C, d=Math.max(0,len-gap), x=`<circle class="${s[2]}" cx="${c}" cy="${c}" r="${r}" stroke-width="${o.w}" stroke-dasharray="${d.toFixed(2)} ${(C-d).toFixed(2)}" stroke-dashoffset="${(-at-gap/2).toFixed(2)}"/>`; at+=len; return x; }).join("");
  return `<div class="db3-ring" style="width:${o.size}px;height:${o.size}px" role="img" aria-label="${esc(o.label)}"><svg viewBox="0 0 ${o.size} ${o.size}" aria-hidden="true"><g transform="rotate(-90 ${c} ${c})"><circle class="track" cx="${c}" cy="${c}" r="${r}" stroke-width="${o.w}"/>${arcs}</g></svg>${o.center?`<span aria-hidden="true">${o.center}</span>`:""}</div>`;
}
/* rows: [label,value,colour class,prefix html] · px = bar length of the biggest value */
function db3HBars(rows,o){
  const m=Math.max(1,...rows.map(r=>r[1]));
  return `<ul class="db3-hb ${o.cls||""}" style="--lab:${o.lab||110}px">${rows.map(r=>`<li>${r[3]||""}<span class="n">${esc(r[0])}</span><span class="b"><i class="${r[2]||"brand"}" style="width:min(${Math.round(r[1]/m*o.px)}px,${(r[1]/m*100).toFixed(1)}%)"></i></span><strong>${fmt(r[1])}</strong></li>`).join("")}</ul>`;
}
function db3Cols(tr,o){ /* {h,cls,avg} */
  const ms=tr.months, m=Math.max(1,...ms.map(x=>x.v)), full=tr.inProg?ms.slice(0,5):ms, avg=full.reduce((a,x)=>a+x.v,0)/full.length;
  const lab="Campaigns started per month: "+ms.map((x,i)=>x.name+" "+x.v+(i===5&&tr.inProg?" so far":"")).join(", ")+(o.avg?". Average "+Math.round(avg):"");
  return `<div class="db3-cols ${o.cls||""}" role="img" aria-label="${esc(lab)}"><div aria-hidden="true">${ms.map((x,i)=>`<div class="c${i===5&&tr.inProg?" cur":""}"><b>${x.v}</b><i style="height:${Math.round(x.v/m*o.h)}px"></i><span>${x.name}</span></div>`).join("")}</div>${o.avg?`<div class="avg" aria-hidden="true" style="bottom:${(22+avg/m*o.h).toFixed(1)}px"><em>avg ${Math.round(avg)}</em></div>`:""}</div>`;
}

/* ---------- shared pieces ---------- */
function db3Head(desc,chip){
  return `<div class="s9h db3-hd"><div class="s9t"><h1>Dashboard</h1><p>${desc}</p>${chip?`<a class="db3-chip" href="#dashboard-roles" aria-label="${esc(chip)}. See which sections each role sees">${I("key")}<span>${chip}</span></a>`:""}</div>${db2Trigger()}</div>`;
}
const db3Greet=()=>db3Head(`${greetHi()}, Gamal. Here’s how operations are going.`);
const db3Sample=`<p class="db2-sample">Sample data for design review.</p>`;
const db3Group=(t,a)=>`<div class="db3-grp"><h2>${t}</h2><span aria-hidden="true"></span><p>Authority: ${a}</p></div>`;
const db3C=(title,desc,link,body,id,cls)=>db2Card("db3-c "+(cls||""),title,desc,link,body,"3"+id);
const db3T=(label,val,sub,o)=>db2Tile({label,val:typeof val==="number"?db2N(val):val,sub,...(o||{})});
const db3Tiles=(n,arr)=>`<div class="db3-tl n${n}">${arr.join("")}</div>`;
const db3Tiers=(D,px,medal,lab)=>db3HBars(D.tiers.map(t=>["Tier "+t[0],t[1],"brand",medal?db2Medal(t[0]):""]),{px,lab,cls:medal?"med":""});

/* =====================================================================
   18.1 – 18.3 · by role
   ===================================================================== */
function db3Attention(items){ /* [value,label,tone,href|toast] */
  return db3C("Needs attention","Work waiting in each flow · opens the page already filtered","",`<ul class="db3-att">${items.map(x=>{
    const inner=`<i class="${x[2]}"></i><span><b>${x[0]}</b><small>${x[1]}</small></span>${I("chevron-right")}`;
    return `<li>${x[3][0]==="#"?`<a href="${x[3]}">${inner}</a>`:`<button type="button" data-db3="toast" data-msg="${esc(x[3])}">${inner}</button>`}</li>`; }).join("")}</ul>`,"att");
}
function db3Flow(D){
  const steps=[["1 · Campaigns",D.camp.active,"active campaigns",D.camp.stuck+" stuck",1,DB3_L.camp],["2 · Concepts",D.openC,"published concepts","24 in draft",0,DB3_L.conc],["3 · Applications",D.apps,"waiting for review",`${D.rate}% accepted ${D.inP}`,1,DB3_L.apps],["4 · Tracking",76,"creators delivering",D.late+" late (Deduction + Warning)",1,DB3_L.camp],["5 · Delivery","64 / 300","videos delivered","48 in AM review",0,DB3_L.camp]];
  const nn=D.p.noun, h={href:DB3_L.camp};
  return db3C("Campaign flow","Campaign → Concepts → Applications → Tracking → Delivery",db2Link(DB3_L.camp,"View campaigns",true),`
    <ol class="db3-flow">${steps.map(s=>`<li><a class="${s[4]?"w":""}" href="${s[5]}"><b>${s[0]}</b><strong>${s[1]}</strong><span>${s[2]}</span><small>${s[3]}</small></a></li>`).join("")}</ol>
    <h3 class="db3-h3">Campaign numbers</h3>
    ${db3Tiles(4,[db3T("In progress",D.camp.prog,"Moving now",h),db3T("Completed",D.camp.done,nn,{clock:1,...h}),db3T("All-time campaigns",D.camp.all,"Since launch",h),db3T("Avg. duration",D.camp.dur+" days","Completed "+D.inP,{clock:1,...h})])}`,"flow");
}
function db3Stuck(){
  return db3C("Stuck campaigns","Active campaigns with no update for 10 days",db2Link(DB3_L.camp,"View campaigns",true),`<div class="db2-tw db3-tw"><table class="db2-tbl db3-stk"><caption class="db2-sr">Stuck campaigns (sample data)</caption><thead><tr>${["Campaign","Type","Account manager","Days running","Videos delivered","Late creators","Last update"].map(t=>`<th scope="col">${t}</th>`).join("")}<th scope="col"><span class="db2-sr">Open</span></th></tr></thead><tbody>${DB2_STUCK.map(r=>`<tr class="clk"><td><div class="db2-cmp"><span class="db2-lg" aria-hidden="true">${r.ini}</span><div><b><a class="db2-sl" href="${db3CampHref(r.id)}">${esc(r.brand)}</a></b><small>${esc(r.code)}</small></div></div></td><td><span class="db2-ty${r.type==="UGC"?" u":""}">${r.type}</span></td><td>${esc(r.am)}</td><td class="day">${r.days} days</td><td><div class="db2-pr"><span class="db2-pb"><i style="width:${Math.round(r.done/r.total*100)}%"></i></span><b>${r.done} / ${r.total}</b></div></td><td>${r.late?`<span class="db2-late"><i></i>${r.late} late</span>`:`<span class="db2-z">0</span>`}</td><td class="db2-upd">${r.upd} days ago</td><td class="db2-go">${I("chevron-right")}</td></tr>`).join("")}</tbody></table></div>`,"stuck");
}
/* Figma sample: stages show 22/31/9/4 under “76 creators delivering” */
const DB3_STG=[["Bonus",22,"green","Day 1–2"],["Neutral",31,"grey","Day 3–4"],["Deduction",9,"amber","Day 5–6"],["Warning",4,"red2","Day 7+"]];
const db3Stages=()=>`<h3 class="db3-h3 in">Creators in each delivery stage now <span>76 creators delivering · days come from Bonus / Deduction settings</span></h3>${db3Bar(DB3_STG,"Creators by delivery stage")}
  <ul class="db3-stg">${DB3_STG.map(s=>`<li><i class="${s[2]}"></i><div><p><b>${s[0]}</b> <small>${s[3]}</small></p><p>${s[1]} creators</p></div></li>`).join("")}</ul>`;
function db3Videos(D){
  const S=[["Not started",96,"rest"],["AM review",48,"amber"],["Client review",40,"sky"],["Approved",52,"teal"],["Delivered",64,"brand"]];
  return db3C("Videos &amp; delivery timing","Videos in active campaigns and how fast creators deliver",db2Link(DB3_L.camp,"View campaigns",true),`
    <div class="db3-vt"><div><p class="db3-big"><strong>300</strong> videos needed in active campaigns</p>${db3Bar(S,"Videos by status")}${db3Legend(S)}<p class="db3-note">Each video is in one status, so the counts add up to 300.</p></div>
    ${db3Tiles(3,[db3T("Avg. delivery time",db2N(D.vid.avg)+" days","Deliveries "+D.inP,{clock:1}),db3T("On-time rate",D.vid.ont+"%","Bonus + Neutral",{clock:1,tone:"g"}),db3T("Late creators",D.late,"Deduction + Warning",{tone:"b"})])}</div>
    <div class="db3-hr"></div>${db3Stages()}`,"vid");
}
function db3Concepts(D){
  const K=[["Draft",24,"rest"],["Published",58,"sky"],["Completed",118,"brand"],["Cancelled",12,"red"]];
  const A=[["Applicant",26,"amber"],["Admin approved",D.acc,"brand"],["Backup",12,"sky"],["Admin rejected",38,"red"],["Auto rejected",9,"grey"],["Stopped",6,"rest"],["Cancelled",14,"track"]];
  const nn=D.p.noun, c={href:DB3_L.conc}, a={href:DB3_L.apps};
  return db3C("Concepts &amp; applications","Concepts across campaigns and the creators applying to them",db2Link(DB3_L.conc,"View concepts",true),`
    ${db3Tiles(4,[db3T("Total concepts",212,"All campaigns",c),db3T("Avg. per campaign",2.5,"Cancelled left out",c),db3T("Concept videos",1060,"5.3 videos per concept",c),db3T("Completed",D.con.done,nn,{clock:1,...c})])}
    <div class="db3-hr"></div><h3 class="db3-h3 in">Concepts by status</h3>${db3Bar(K,"Concepts by status")}${db3Legend(K)}
    <div class="db3-hr"></div><h3 class="db3-h3 in">Applications</h3>
    ${db3Tiles(4,[db3T("Waiting for review",D.apps,"Applicants now",{tone:"w",...a}),db3T("Accepted",D.acc,nn,{clock:1,...a}),db3T("Acceptance rate",D.rate+"%",nn,{clock:1,...a}),db3T("Open creator slots",D.slots,"In published concepts",c)])}
    <div class="db3-sp"></div>${db3Bar(A,"Applications by status")}${db3Legend(A)}`,"con");
}
function db3Creators(D){
  const nn=D.p.noun, c={href:DB3_L.cr}, R=D.cr, tot=D.tiers.reduce((a,t)=>a+t[1],0);
  const left=db3C("Creators &amp; tiers","Creator accounts and tier mix (tiers from Tier settings)",db2Link(DB3_L.cr,"View creators",true),`
    ${db3Tiles(5,[db3T("Total creators",fmt(R.total),"All accounts",c),db3T("Accepted",R.acc,"Now",c),db3T("In review",R.rev,"Now",c),db3T("Incomplete",R.inc,"Now",c),db3T("Suspended",R.sus,"Now",{tone:"b",...c})])}
    <div class="db3-sp l"></div>
    ${db3Tiles(4,[db3T("New sign-ups",R.sign,nn,{clock:1,...c}),db3T("Working now",R.work,"In a running campaign",c),db3T("Avg. AM rating",db2N(R.rate)+" / 5","All accepted creators",c),db3T("Moved up a tier",R.up,nn,{clock:1,tone:"g",...c})])}
    <div class="db3-hr"></div><h3 class="db3-h3 in">Accepted creators by tier</h3>
    <div class="db3-ts"><table class="db3-tt"><caption class="db2-sr">Accepted creators by tier (sample data)</caption><thead><tr><th scope="col">Tier</th><th scope="col">Accepted creators</th><th scope="col">Share of accepted</th><th scope="col">In active campaigns</th></tr></thead><tbody>${D.tiers.map(t=>{ const pc=Math.round(t[1]/tot*100); return `<tr><th scope="row"><span>${db2Medal(t[0])}Tier ${t[0]}</span></th><td>${fmt(t[1])}</td><td><span class="share"><i><u style="width:${pc}%"></u></i><b>${pc}%</b></span></td><td>${t[2]}</td></tr>`; }).join("")}</tbody></table></div>`,"cr");
  const right=db3C("Creator requests","Creator work waiting on the team",db2Link(DB3_L.cr,"View creators",true),`
    <div class="db3-st">${db3Tiles(1,[db3T("New creators in review",D.review,"Waiting for a decision",{tone:"w",...c})])}${db3Tiles(1,[db3T("Status requests",D.statusReq,"Suspend / activate requests",{href:DB3_L.sreq})])}${db3Tiles(2,[db3T("With a warning",9,"Now",c),db3T("Restricted",3,"Now",{tone:"b",...c})])}
    <button type="button" class="db3-open" data-db3="toast" data-msg="${DB3_MSG.list}"><b>7 open creator list requests</b><span>3 due this week</span></button></div>`,"req");
  return `<div class="db3-g cr">${left}${right}</div>`;
}
function db3Brands(D){
  const b={href:DB3_L.brands};
  return db3C("Brands &amp; catalog","Brands, branches and products",db2Link(DB3_L.brands,"View brands",true),db3Tiles("2 br",[db3T("Total brands",D.brandsN,"All accounts",b),db3T("Active brands",D.brandsAct,"With a running campaign",b),db3T("New brands",D.brands.nw,D.p.noun,{clock:1,...b}),db3T("Agencies",D.agencies,"Now",b),db3T("Returning brands",27,"2+ campaigns",b),db3T("Branches",D.branches,"For branch-visit concepts",{href:DB3_L.branches}),db3T("Products",D.products,"For product concepts",{href:DB3_L.products})]),"br");
}
function db3Team(D){
  const a={toast:DB3_MSG.adm}, R=[["Admin",2],["Account Manager",8],["Campaign manager",2],["Finance",2]];
  return db3C("Team &amp; access","Admin portal users, roles and sessions",db3Toast("View admins",DB3_MSG.adm),`<div class="db3-st">${db3Tiles(2,[db3T("Admins",D.admins,"Portal users",a),db3T("Active sessions",D.sessions,"App & portal sessions")])}${db3Tiles(2,[db3T("Roles",D.roles,"Built in Roles",{toast:"Roles & permissions lives in its own module"}),db3T("Countries",1,"Supported regions")])}</div>
    <div class="db3-hr"></div><h3 class="db3-h3 in">Users per role</h3>
    <ul class="db3-ur">${R.map(r=>`<li><span>${r[0]}</span><i><u style="width:${(r[1]/30*100).toFixed(1)}%"></u></i><b>${r[1]}</b></li>`).join("")}</ul>`,"team");
}
function db3Deletion(D){
  const m={toast:DB3_MSG.del};
  return db3C("Account deletion requests","Why creators leave (from the live dashboard)",db3Toast("View requests",DB3_MSG.del),`${db3Tiles(2,[db3T("Requests",D.delReq,"All time",m),db3T("Waiting to be processed",0,"Now",m)])}
    <h3 class="db3-h3 tr">Top reasons</h3><ul class="db3-rs">${[["Other / Custom",5,83.3],["I’m not getting selected for bees",1,16.7]].map(r=>`<li><span>${r[0]}</span><i><u style="width:${r[2]}%"></u></i><b>${r[1]} · ${r[2]}%</b></li>`).join("")}</ul>`,"del");
}
const db3Activity=()=>db3C("Latest activity","Who changed what, across the portal and apps",db3Toast("View activity log",DB3_MSG.act),`<ul class="db3-ev">${[["updated","test tst","User","2 hours ago"],["created","Mohamed Elsherbiny","Address","21 hours ago"],["updated","Mohamed Elsherbiny","Address","21 hours ago"],["deleted","Mohamed Elsherbiny","Address","22 hours ago"],["created","Mohamed Elsherbiny","Address","22 hours ago"]].map(e=>`<li><em class="${e[0]}">${e[0]}</em><span><b>${e[1]}</b> · ${e[2]}</span><time>${e[3]}</time></li>`).join("")}</ul>`,"act");
function db3Trends(D,role){
  const T=D.tr, box=(cls,t,s,b)=>`<div class="db3-mini ${cls}"><h3>${t}</h3><p>${s}</p>${b}</div>`;
  const kc={Draft:"rest",Published:"sky",Completed:"brand",Cancelled:"red"};
  const tier=box(role==="creators"?"full low":"a","Accepted creators by tier","From Tier settings",db3Tiers(D,140,false,110));
  let body;
  if(role==="creators") body=tier;
  else body=box("t","Campaigns started per month","Last 6 months",`${db3Cols(T,{h:110,cls:"sm"})}<p class="n">${T.inProg?"Dec is in progress (to Dec 14).":"Full months."}</p>`)
    +box("t","Campaigns by type","Started in the period",db3HBars([["UGC",T.type[0][1],"brand"],["Activation",T.type[1][1],"sky"]],{px:140}))
    +box("t","Concepts by status","Concepts in the period",db3HBars(T.cs.map(s=>[s[0],s[1],kc[s[0]]]),{px:140}))
    +(role==="admin"?tier:"")
    +box(role==="admin"?"b":"full","Videos left per Account Manager","Required videos not yet Delivered, in their active campaigns",db3HBars(T.am.map(r=>[r[0],r[1],"teal"]),{px:300}));
  return db3Group("Trends","Follows the Period filter")+db3C("Trends","Follows the Period filter · "+T.range,"",`<div class="db3-tg">${body}</div>`,"tr");
}
function db3Role(role){
  db2Preset(db2Hash()); db3Shell(); const D=db3Data();
  const chip={admin:"Viewing as Admin · all sections",campaigns:"Viewing as a campaigns role · Read Campaign · Concept · Applications · Brand",creators:"Viewing as a creators role · Read Creators · Tier · Status requests"}[role];
  const at={stuck:[D.camp.stuck,"stuck campaigns · no update 10+ days","amber",DB3_L.camp],vid:[48,"videos waiting for AM review","brand",DB3_L.camp],app:[D.apps,"applications waiting for review","brand",DB3_L.apps],warn:[D.vlate,"creators in Warning (Day 7+ in current settings)","red2",DB3_L.cr],st:[D.statusReq,"creator status requests · auto-decide if not reviewed","amber",DB3_L.sreq],list:[D.listDue,"creator list requests due this week","grey",DB3_MSG.list],nw:[D.review,"new creators waiting for review","amber",DB3_L.cr]};
  const pick={admin:["stuck","vid","app","warn","st","list"],campaigns:["stuck","vid","app","warn","list"],creators:["nw","warn","st"]}[role].map(k=>at[k]);
  const camp=()=>db3Group("Campaigns &amp; delivery","Brands &amp; Campaigns")+db3Flow(D)+db3Stuck()+db3Videos(D)+db3Concepts(D);
  let b=db3Attention(pick);
  if(role==="admin") b+=camp()+db3Group("Creators","Creators")+db3Creators(D)+db3Group("Brands, catalog &amp; team","Catalog · Core")+`<div class="db3-g">${db3Brands(D)}${db3Team(D)}</div>`+db3Group("Platform &amp; activity","Read Account Deletion Request · Read Activities")+`<div class="db3-g">${db3Deletion(D)}${db3Activity()}</div>`;
  if(role==="campaigns") b+=camp()+db3Group("Brands","Brands &amp; Campaigns")+db3Brands(D);
  if(role==="creators") b+=db3Group("Creators","Creators")+db3Creators(D)+db3C("Creator delivery","Creators delivering now, by delivery stage","",db3Stages(),"dlv")+db3Deletion(D);
  b+=db3Trends(D,role);
  return db3Head("Where every campaign, concept, creator, brand and team member stands. Counts only.",chip)+`<div class="db2 db3 p20">${b}${db3Sample}</div>`;
}
routes["db3-admin"]=()=>db3Role("admin");
routes["db3-campaigns"]=()=>db3Role("campaigns");
routes["db3-creators"]=()=>db3Role("creators");

/* =====================================================================
   18.5 simplified (recommended) · 18.6 every card with a chart
   18.6 follows the newer loose copy (730:148879): KPI cards with charts
   ===================================================================== */
function db3Glance(D,charts){
  const t=D.p.k==="month"||D.p.k==="week"||D.p.k==="year"?D.p.noun+" at a glance":(D.p.k==="quarter"?"Last 3 months":"This period")+" at a glance", A=D.camp.active, S=D.camp.stuck;
  const lead=`<div class="db3-gh"><h2 id="db3-gl">${t}</h2><p>Most videos are on track. ${S} campaigns and 48 videos need you today.</p></div>`;
  if(!charts) return `<section class="db2-card db3-c" aria-labelledby="db3-gl">${lead}<ul class="db3-kp">
    <li><span>Active campaigns</span><strong>${A}</strong><small class="w">${S} have no update for 10+ days</small></li>
    <li><span>Videos delivered</span><strong>64 <em>of 300</em></strong><div class="db3-pg" role="img" aria-label="64 of 300 videos delivered, 21%"><i style="width:21.33%"></i></div></li>
    <li><span>Delivered on time</span><strong>${D.vid.ont}%</strong><small>${D.ontN} of ${D.deliv} deliveries</small></li>
    <li><span>Creators working now</span><strong>${D.cr.work}</strong><small>in running campaigns</small></li></ul></section>`;
  const pts=[96,105,102,118,128,142], xy=pts.map((v,i)=>[(6+i*36.4).toFixed(1),(36.4-(v-96)/46*28).toFixed(1)]), ln=xy.map(p=>p.join(",")).join(" L");
  const key=(c,x,w)=>`<li${w?' class="w"':""}><i class="${c}"></i>${x}</li>`;
  return `<section class="db2-card db3-c" aria-labelledby="db3-gl">${lead}<div class="db3-kc">
    <article><h3>Active campaigns</h3><p class="v"><strong>${A}</strong> campaigns running</p>
      <div class="db3-un" role="img" aria-label="${A-S} campaigns moving, ${S} with no update for 10+ days">${Array.from({length:A},(_,i)=>`<i class="${i<A-S?"brand":"amber"}"></i>`).join("")}</div>
      <ul>${key("brand",(A-S)+" moving")}${key("amber",S+" no update 10+ days",1)}</ul></article>
    <article><h3>Videos delivered</h3><p class="v"><strong>64</strong> of 300 videos</p>
      <div class="db3-pb" role="img" aria-label="21% delivered"><i class="brand" style="width:21.5%"></i><b>21%</b></div>
      <ul>${key("brand","64 delivered")}${key("rest","236 still to go")}</ul></article>
    <article><h3>Delivered on time</h3><div class="r">${db3Ring({size:84,w:10,segs:[["On time",D.vid.ont,"brand"]],total:100,label:D.vid.ont+"% delivered on time",center:`<b class="b22">${D.vid.ont}%</b>`})}<div><b>${D.ontN} of ${D.deliv}</b><p>arrived by day 4</p><ul>${key("rest",(D.deliv-D.ontN)+" were late")}</ul></div></div></article>
    <article><h3>Creators working now</h3><p class="v"><strong>${D.cr.work}</strong><em>↑ 15 vs. last month</em></p>
      <svg class="db3-sl" viewBox="0 0 224 57" role="img" aria-label="Creators working over the last 6 weeks: from 96 to 142"><path class="ar" d="M${ln} L${xy[5][0]},42 L6,42Z"/><path class="ln" d="M${ln}"/><circle cx="${xy[5][0]}" cy="${xy[5][1]}" r="3.5"/><text class="e" x="197" y="15.5">142</text><text x="4" y="29">96</text><text x="0" y="55.5">6 weeks ago</text><text x="198" y="55.5" text-anchor="end">This week</text></svg></article></div></section>`;
}
const db3Need=D=>[[D.camp.stuck,"campaigns have had no update for 10+ days","Open campaigns",DB3_L.camp,1],[48,"videos are waiting for your review","Review videos",DB3_L.camp,0],[D.apps,"creators applied and are waiting for an answer","Review applications",DB3_L.apps,0],[D.vlate,"creators are very late (Day 7+)","See creators",DB3_L.cr,1],[D.statusReq,"creator status requests to review","Review requests",DB3_L.sreq,0]];
function db3Rows(charts){
  return `<ul class="db3-rows">${DB2_STUCK.map(r=>`<li><div class="n"><a href="${db3CampHref(r.id)}">${esc(r.brand)} · ${esc(r.code.split(" · ")[1])}</a><span>Account manager: ${esc(r.am)}</span></div>
    <div class="v"><span>${r.done} of ${r.total} videos delivered</span><i aria-hidden="true"><u style="width:${Math.round(r.done/r.total*100)}%"></u></i></div>
    ${charts?`<div class="ago"><span><b>${r.upd} days</b> without an update</span><i aria-hidden="true"><u style="width:${r.upd/20*100}%"></u><s></s></i></div>`:`<div class="ago txt">No update for ${r.upd} days</div>`}${I("chevron-right")}</li>`).join("")}</ul>`;
}
const db3K3=a=>`<ul class="db3-k3">${a.map(x=>`<li><strong class="${x[2]||""}">${x[0]}</strong><span>${x[1]}</span></li>`).join("")}</ul>`;
const db3Dl=rows=>`<ul class="db3-dl">${rows.map(r=>`<li>${r[2]?`<i class="${r[2]}"></i>`:""}<span>${r[0]}</span><b>${fmt(r[1])}</b>${r[3]!=null?`<em>${r[3]}%</em>`:""}</li>`).join("")}</ul>`;
const db3More=t=>`<p class="db3-more">${t}</p>`;
function db3Main(charts){
  db2Preset(db2Hash()); db3Shell(); const D=db3Data(), need=db3Need(D), T=D.tr, S=D.camp.stuck, V=D.vid;
  const att=db3C("Needs your attention","Start here — each one opens the right list","",charts
    ?`<ul class="db3-nt">${need.map(x=>`<li class="${x[4]?"w":""}"><p class="t"><strong>${x[0]}</strong>${x[4]?"<em>Urgent</em>":""}</p><p>${x[1]}</p><a class="db2-vl" href="${x[3]}">${x[2]}${I("chevron-right")}</a></li>`).join("")}</ul>`
    :`<ul class="db3-nl">${need.map(x=>`<li><i class="${x[4]?"amber":"grey"}"></i><strong>${x[0]}</strong><span>${x[1]}</span><a class="db2-vl" href="${x[3]}">${x[2]}${I("chevron-right")}</a></li>`).join("")}</ul>`,"need");
  const vs=[["Not started",96,"rest"],["Waiting for your review",48,"amber"],["With the brand",40,"aqua"],["Approved",52,"teal"],["Delivered",64,"brand"]];
  const tot=`<div><h3>Campaigns</h3><p>${D.camp.prog} moving · ${S} with no update</p><small>${D.camp.done} completed ${D.inP} · ${D.camp.all} all time · ${D.camp.dur} days on average to complete</small></div>`;
  const spd=`${db2N(V.avg)} days on average · ${V.ont}% on time ${D.inP}`;
  /* delivery stages: 22 + 37 = on time (59) */
  const st=[["Bonus",22,"brand","day 1–2"],["On time",37,"teal","day 3–4"],["Late",13,"amber","day 5–6"],["Very late",4,"red2","day 7+"]];
  const cv=db3C("Campaigns &amp; videos","Where the videos in active campaigns are",db2Link(DB3_L.camp,"View campaigns",true),charts
    ?`<p class="db3-ph"><b>300 videos needed</b> <span>· each video moves from left to right</span></p>${db3Bar(vs,"300 videos needed, by step","lg")}<ul class="db3-vl">${vs.map((s,i)=>`<li class="${i===1?"w":""}"><b><i class="${s[2]}"></i>${s[1]}</b><span>${s[0]}</span></li>`).join("")}</ul>
      <div class="db3-hr wide"></div><div class="db3-two c"><div><h3>How fast creators deliver</h3><p>${spd}</p>${db3Bar(st,"Creators by delivery speed","md")}<ul class="db3-sk">${st.map(s=>`<li><i class="${s[2]}"></i>${s[1]} ${s[0]} · ${s[3]}</li>`).join("")}</ul></div>${tot}</div>`
    :`<ol class="db3-steps">${vs.map((s,i)=>`<li class="${i===1?"w":i===4?"g":""}"><strong>${s[1]}</strong><span>${s[0]}</span></li>`).join("")}</ol><p class="db3-note gap">Each video moves left to right. Numbers add up to the 300 videos needed.</p>
      <div class="db3-hr wide"></div><div class="db3-two"><div><h3>How fast creators deliver</h3><p>${spd}</p><div class="db3-pg l" role="img" aria-label="${V.ont}% on time"><i style="width:${V.ont}%"></i></div><small class="r">${D.late} creators are late right now — ${D.vlate} of them by 7+ days</small></div>${tot}</div>`,"cv");
  const rows=db3C("Campaigns with no update for 10+ days",charts?"Nudge the account manager or the creators · the line marks 10 days":"Nudge the account manager or the creators",db2Link(DB3_L.camp,"View all",true),db3Rows(charts),"rows");
  const appT=61+26+34;
  const con=db3C("Concepts &amp; applications","Briefs open to creators and who applied",db2Link(DB3_L.conc,"View concepts",true),charts
    ?`<div class="db3-dn">${db3Ring({size:128,w:18,segs:[["Accepted",61,"brand"],["Waiting",26,"amber"],["Rejected",34,"rest"]],label:"121 applications: 61 accepted, 26 waiting for your answer, 34 rejected",center:`<b>${appT}</b><small>applications</small>`})}${db3Dl([["Accepted",61,"brand",50],["Waiting for your answer",26,"amber",22],["Rejected",34,"rest",28]])}</div>
      <h3 class="db3-h4">58 open concepts by type</h3>${db3HBars([["Product",34],["Branch visit",15],["Service",9]],{px:300,lab:96,cls:"t10"})}${db3More(`${D.slots} creator slots still open · 64% of decided applicants accepted`)}`
    :db3K3([[D.openC,"open concepts"],[D.apps,"applications to review","w"],[D.rate+"%","of applicants accepted"]])+db3More(`212 concepts in total · 24 drafts · ${D.con.done} completed ${D.inP} · ${D.slots} open creator slots`),"con");
  const crMore=db3More(`${D.cr.sign} joined ${D.inP} · ${D.cr.up} moved up a tier · avg. rating 4.6 / 5`);
  const cre=db3C("Creators","Accepted creators and their tiers",db2Link(DB3_L.cr,"View creators",true),charts
    ?`<div class="db3-dn">${db3Ring({size:112,w:16,segs:[["Accepted",980,"brand"],["Waiting",96,"amber"],["Suspended",24,"grey"]],label:"1,100 creators: 980 accepted, 96 waiting for approval, 24 suspended",center:"<b>1,100</b><small>creators</small>"})}${db3Dl([["Accepted",980,"brand",89],["Waiting for approval",96,"amber",9],["Suspended",24,"grey",2]])}</div><h3 class="db3-h4">Accepted creators by tier</h3><div class="db3-sp sm"></div>${db3Tiers(D,180,true,96)}${crMore}`
    :db3K3([[980,"accepted creators"],[96,"waiting for approval","w"],[24,"suspended"]])+`<div class="db3-sp xl"></div>`+db3Tiers(D,180,true,96)+crMore,"cre");
  const brMore=db3More(`${D.brands.nw} new brands ${D.inP} · ${D.agencies} agencies · ${D.branches} branches · ${D.products} products · ${D.roles} roles`);
  const br=db3C("Brands &amp; team","Who OG Bees works with, and the portal team",db2Link(DB3_L.brands,"View brands",true),charts
    ?`<div class="db3-dn">${db3Ring({size:104,w:14,segs:[["Active",31,"brand"]],total:155,label:"20% of brands have a running campaign",center:"<b>20%</b><small>active</small>"})}${db3Dl([["Brands with a running campaign",31,"brand"],["Brands with nothing running",124,"track"],["Portal admins",16]])}</div>${brMore}`
    :db3K3([[D.brandsN,"brands"],[D.brandsAct,"active brands"],[D.admins,"portal admins"]])+brMore,"br");
  const ev=[["TT","test tst","updated a user","2 hours ago"],["ME","Mohamed Elsherbiny","added an address","21 hours ago"],["ME","Mohamed Elsherbiny","deleted an address","22 hours ago","r"]];
  const act=db3C("Recent activity","Latest changes across the portal and apps",db3Toast("View activity log",DB3_MSG.act),`<ul class="db3-ra${charts?" pic":""}">${ev.map(e=>`<li>${charts?`<i class="${e[4]||""}" aria-hidden="true">${e[0]}</i>`:""}<span><b>${e[1]}</b> ${e[2]}</span><time>${e[3]}</time></li>`).join("")}</ul>${db3More("6 account deletion requests · top reason: Other")}`,"ra");
  const mon=DB2_MONL[D.p.e.getMonth()];
  const cols=db3C("Campaigns started each month","Last 6 months","",db3Cols(T,{h:120,avg:charts,cls:charts?"dash":""})+db3More(T.inProg?(charts?`Dashed bar: ${mon} is still in progress · dashed line: 6-month average`:`${mon} is still in progress.`):charts?"Dashed line: 6-month average":"Full months."),"cols");
  const am=db3C("Videos left per account manager","Videos still to deliver in their active campaigns","",db3HBars(T.am,{px:220,lab:120,cls:"t20"}),"am");
  return db3Greet()+`<div class="db2 db3 p24">${db3Glance(D,charts)}${att}${cv}${rows}<div class="db3-g st">${con}${cre}</div><div class="db3-g st">${br}${act}</div><div class="db3-g st">${cols}${am}</div>${db3Sample}</div>`;
}
routes["db3-simple"]=()=>db3Main(false);
routes["db3-charts"]=()=>db3Main(true);

/* =====================================================================
   18.4 · role → dashboard sections
   ===================================================================== */
const DB3_ROLES=[["Needs attention","Each item follows its page",1,1,1,1],["Campaign flow · Stuck · Videos &amp; delivery","Read Campaign",1,1,0,0],["Concepts","Read Concept",1,1,0,1],["Applications","Read Concept Creator Application",1,1,0,0],["Creators &amp; tiers","Read Creators · Read Tier",1,0,1,0],["Creator requests","Read Creator Suspension Requests",1,0,1,0],["Brands","Read Brand",1,1,0,0],["Branches &amp; products","Read Brand Branches · Read Product",1,1,0,0],["Team &amp; access","Read Admin · Read Role · Read User Sessions",1,0,0,0],["Account deletion requests","Read Account Deletion Request",1,0,1,0],["Latest activity","Read Activities",1,0,0,0],["Trends","Each chart follows its page",1,1,1,1]];
routes["db3-roles"]=()=>{
  db3Shell();
  const cell=v=>`<td>${v?`<span class="y" role="img" aria-label="Shown">${I("circle-check")}</span>`:`<span class="z" role="img" aria-label="Not shown">—</span>`}</td>`;
  return `<section class="db2-card db3-rl" aria-labelledby="db3-rlt"><h1 id="db3-rlt">Which dashboard sections each role sees</h1>
    <p class="i">The live portal checks one “Read …” permission per page (Admin Settings → Roles → Authorities: Core · Brands &amp; Campaigns · Catalog · Creators · Content). The Dashboard needs “Read Dashboard”; each section then needs the Read permission of the page it summarises. Role names are free text in the live portal, so the columns below are examples.</p>
    <div class="db3-rt" tabindex="0" role="region" aria-labelledby="db3-rlt"><table><thead><tr><th scope="col">Dashboard section</th><th scope="col">Needs permission</th><th scope="col"><a href="#dashboard-admin">Admin (all)</a></th><th scope="col"><a href="#dashboard-campaigns">Campaigns role</a></th><th scope="col"><a href="#dashboard-creators">Creators role</a></th><th scope="col">“read only concept”</th></tr></thead><tbody>${DB3_ROLES.map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]}</td>${r.slice(2).map(cell).join("")}</tr>`).join("")}</tbody></table></div>
    <ul class="db3-rn"><li>Numbers are always for the whole company (OGBEES-234) — roles change which sections show, not the numbers.</li><li>A role with the Dashboard permission but none of these authorities sees an empty state: “Nothing to show for your role yet.”</li><li>A role without the Dashboard permission doesn’t see Dashboard in the menu (17.6).</li><li>Section order follows the work: Needs attention → Campaigns &amp; delivery → Creators → Brands, catalog &amp; team → Trends.</li></ul></section>`;
};

/* ---------- events (the period filter events live in 20-dashboard.js) ---------- */
document.addEventListener("click",e=>{ const b=e.target.closest('[data-db3="toast"]'); if(b) toast(b.dataset.msg); });
