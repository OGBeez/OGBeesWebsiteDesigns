/* =====================================================================
   20 · Dashboard — key numbers (prefix db2)
   Figma: "Admin Portal: Dashboard key numbers" page · section 17 (OGBEES-234)
   17.1 #dashboard · 17.2 #dashboard-period · 17.3 #dashboard-custom
   17.4 #dashboard-noaccess · 17.5 #dashboard-empty · 17.6 #dashboard-norole
   SAMPLE DATA ONLY — every number is generated for design review.
   Counts only, no money. The old #overview route is untouched.
   ===================================================================== */

/* ---------- extra icons ---------- */
(function(){ const s=document.querySelector("svg symbol"); if(!s||document.getElementById("i-db2-lock")) return;
  s.parentNode.insertAdjacentHTML("beforeend",
  '<symbol id="i-db2-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10V8c0-3.31 1-6 6-6s6 2.69 6 6v2"/><path d="M12 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M17 22H7c-4 0-5-1-5-5v-2c0-4 1-5 5-5h10c4 0 5 1 5 5v2c0 4-1 5-5 5Z"/></symbol>'); })();

/* ---------- state ---------- */
const DB2={per:"month",cs:null,ce:null,menu:false,custom:false,cal:null,calY:2026,calM:11,draftS:null,draftE:null,err:"",last:null,focus:null,note:true};
const DB2_TODAY=new Date(2026,11,14);
const DB2_MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DB2_MONL=["January","February","March","April","May","June","July","August","September","October","November","December"];
const db2D=(y,m,d)=>new Date(y,m,d);
const db2Key=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
const db2Same=(a,b)=>a&&b&&db2Key(a)===db2Key(b);
const db2Days=(a,b)=>Math.round((b-a)/864e5)+1;
const db2Short=d=>DB2_MON[d.getMonth()]+" "+d.getDate();
const db2Long=d=>DB2_MON[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear();
function db2RangeTxt(a,b){ return a.getMonth()===b.getMonth()&&a.getFullYear()===b.getFullYear()?DB2_MON[a.getMonth()]+" "+a.getDate()+" – "+b.getDate():db2Short(a)+" – "+db2Short(b); }
const DB2_PRESETS=[
  {k:"week",label:"This week",noun:"This week",s:db2D(2026,11,14),e:db2D(2026,11,20),days:7},
  {k:"month",label:"This month",noun:"This month",s:db2D(2026,11,1),e:db2D(2026,11,14)},
  {k:"quarter",label:"Last 3 months",noun:"Last 3 months",s:db2D(2026,9,1),e:db2D(2026,11,14)},
  {k:"year",label:"This year",noun:"This year",s:db2D(2026,0,1),e:db2D(2026,11,14)}];
function db2Cur(){
  if(DB2.per==="custom"&&DB2.cs&&DB2.ce) return {k:"custom",label:"Custom",noun:"In this period",s:DB2.cs,e:DB2.ce,days:db2Days(DB2.cs,DB2.ce)};
  const p=DB2_PRESETS.find(x=>x.k===DB2.per)||DB2_PRESETS[1]; return {...p,days:p.days||db2Days(p.s,p.e)};
}
const db2Seed=str=>{ let h=2166136261; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619); } return ((h>>>0)%1000)/1000; };

/* ---------- sample numbers for the chosen period ---------- */
function db2Data(empty){
  const p=db2Cur(), mkey=p.k==="month", ky=p.k+db2Key(p.s)+db2Key(p.e);
  const sc=mkey?1:Math.pow(p.days/14,.85);
  const jit=k=>mkey?1:.9+db2Seed(ky+k)*.2;
  const P=(n,k)=>Math.max(0,Math.round(n*sc*jit(k)));
  const z=n=>empty?0:n;
  const done=P(4,"c"), brandsNew=P(6,"b"), cDone=P(21,"cd"), sign=P(64,"su"), up=P(18,"up");
  const ugc=P(38,"ugc"), act=P(7,"act");
  const cs={draft:P(24,"d"),pub:P(58,"p"),comp:P(118,"co"),can:P(12,"ca")};
  /* campaigns started in the last 6 months ending with the period's end month */
  const base={"2026-5":5,"2026-6":6,"2026-7":9,"2026-8":7,"2026-9":11,"2026-10":8,"2026-11":4};
  const months=[]; for(let i=5;i>=0;i--){ const d=db2D(p.e.getFullYear(),p.e.getMonth()-i,1); const key=d.getFullYear()+"-"+d.getMonth(); months.push({name:DB2_MON[d.getMonth()],y:d.getFullYear(),v:z(base[key]!=null?base[key]:3+Math.round(db2Seed("m"+key)*9))}); }
  const inProg=p.e.getMonth()===DB2_TODAY.getMonth()&&p.e.getFullYear()===2026&&p.e.getDate()<31;
  const m0=months[0], m5=months[5];
  const trendRange=m0.name+" – "+m5.name+" "+m5.y;
  return {
    p, empty,
    camp:{active:z(18),prog:z(15),stuck:z(3),done:z(done),all:z(126),dur:z(mkey?15:13+Math.round(db2Seed(ky+"dur")*4))},
    vid:{need:z(300),seg:[["Not started",z(96),"ns"],["AM review",z(48),"am"],["Client review",z(40),"cl"],["Approved",z(52),"ap"],["Delivered",z(64),"dl"]],
      avg:z(mkey?4.3:+(3.6+db2Seed(ky+"avg")*1.6).toFixed(1)),ont:z(mkey?78:Math.round(68+db2Seed(ky+"ot")*20)),late:z(13)},
    stages:[["Bonus","Day 1–2",z(22),"bonus"],["Neutral","Day 3–5",z(31),"neutral"],["Deduction","Day 6–10",z(9),"ded"],["Warning","Day 11+",z(4),"wrn"]],
    con:{total:z(212),avg:z(2.5),vids:z(1060),per:empty?0:5.3,done:z(cDone),st:[["Draft",z(24),"c-d"],["Published",z(58),"c-p"],["Completed",z(118),"c-c"],["Cancelled",z(12),"c-x"]]},
    brands:{total:z(84),act:z(31),nw:z(brandsNew),ag:z(9),ret:z(27)},
    cr:{total:z(1220),acc:z(980),rev:z(96),inc:z(120),sus:z(24),sign:z(sign),work:z(142),rate:z(4.6),up:z(up)},
    tiers:[[1,z(540),z(62)],[2,z(310),z(51)],[3,z(130),z(29)]],
    team:{n:empty?1:14,roles:[["Admin",empty?1:2],["Account Manager",empty?0:8],["Campaign manager",empty?0:2],["Finance",empty?0:2]],open:z(7),due:z(3)},
    tr:{months,inProg,range:trendRange,type:[["UGC",z(ugc),"p"],["Activation",z(act),"s"]],cs:[["Draft",z(cs.draft),"d"],["Published",z(cs.pub),"s"],["Completed",z(cs.comp),"p"],["Cancelled",z(cs.can),"x"]],
      tier:[["Tier 1",z(540)],["Tier 2",z(310)],["Tier 3",z(130)]],am:[["Mariam Fouad",z(42)],["Omar Nabil",z(31)],["Salma Adel",z(27)],["Youssef Ali",z(19)],["Nada Samy",z(12)]]}
  };
}
/* stuck campaigns: current state, not period based (sample) */
const DB2_STUCK=[
  {id:"winter-glow",ini:"GL",brand:"Raw African",code:"GLW-0142 · Winter glow",type:"UGC",am:"Mariam Fouad",days:34,done:12,total:20,late:2,upd:12},
  {id:"ramadan-menu",ini:"BL",brand:"Breadfast",code:"BLM-0098 · Ramadan menu",type:"Activation",am:"Omar Nabil",days:27,done:4,total:10,late:1,upd:11},
  {id:"back-to-school",ini:"CO",brand:"Cottonil",code:"CTN-0077 · Back to school",type:"UGC",am:"Salma Adel",days:21,done:9,total:18,late:0,upd:10}];

/* ---------- routing ---------- */
const DB2_HASHES=["dashboard","dashboard-period","dashboard-custom","dashboard-noaccess","dashboard-empty"];
MODROUTES.push(h=>{
  if(DB2_HASHES.includes(h)) return {r:"dashboard"};
  if(h==="dashboard-norole") return {r:"db2-norole"};
  return null;
});
MODNAV["dashboard"]="overview"; MODNAV["db2-norole"]="creators";
const db2Hash=()=>location.hash.slice(1);
function db2Preset(h){
  if(DB2.last===h) return; DB2.last=h;
  Object.assign(DB2,{per:"month",menu:false,custom:false,cal:null,err:""});
  if(h==="dashboard-period") DB2.menu=true;
  if(h==="dashboard-custom"){ DB2.per="custom"; DB2.cs=db2D(2026,9,1); DB2.ce=db2D(2026,11,14); DB2.menu=true; DB2.custom=true; DB2.draftS=DB2.cs; DB2.draftE=DB2.ce; }
}
function db2Shell(){ document.body.classList.toggle("db2-norole",db2Hash()==="dashboard-norole"); }
addEventListener("hashchange",db2Shell); db2Shell();

/* ---------- small builders ---------- */
const db2N=n=>typeof n==="number"&&n%1?n.toFixed(1).replace(/\.0$/,""):fmt(n);
function db2Link(href,txt,ok){ return ok?`<a class="db2-vl" href="${href}">${txt}${I("chevron-right")}</a>`:""; }
function db2Tile(o){ /* {label,val,sub,clock,tone,href,toast} */
  const inner=`<span class="db2-tl">${esc(o.label)}</span><span class="db2-tv">${o.val}</span><span class="db2-ts">${o.clock?I("clock"):""}${esc(o.sub)}</span>`;
  const cls="db2-tile"+(o.tone?" "+o.tone:"");
  if(o.href) return `<a class="${cls} lk" href="${o.href}">${inner}</a>`;
  if(o.toast) return `<button type="button" class="${cls} lk" data-db2="toast" data-msg="${esc(o.toast)}">${inner}</button>`;
  return `<div class="${cls}">${inner}</div>`;
}
const db2Card=(cls,title,desc,link,body,id)=>`<section class="db2-card ${cls||""}" aria-labelledby="db2-h-${id}"><header class="db2-ch"><div><h2 id="db2-h-${id}">${title}</h2><p>${desc}</p></div>${link||""}</header>${body}</section>`;

/* stacked bar (segments) */
function db2Stack(segs,total,label){
  const t=total||segs.reduce((a,s)=>a+s[1],0);
  return `<div class="db2-stack" role="img" aria-label="${esc(label)}">${segs.map(s=>t&&s[1]?`<i class="${s[2]}" style="flex:${s[1]} 1 0"></i>`:"").join("")}</div>`;
}
function db2HBars(rows,max,cls){ /* label, bar, value */
  const m=max||Math.max(1,...rows.map(r=>r[1]));
  return `<ul class="db2-hb">${rows.map(r=>`<li><span class="n">${esc(r[0])}</span><span class="b"><i class="${r[2]||cls||""}" style="width:${r[1]?Math.max(6,r[1]/m*100):0}%"></i></span><strong>${fmt(r[1])}</strong></li>`).join("")}</ul>`;
}
function db2Medal(t){ try{ return typeof tierB==="function"?tierB(t):`<span class="db2-tm">${t}</span>`; }catch(e){ return `<span class="db2-tm">${t}</span>`; } }

/* ---------- period filter ---------- */
function db2Trigger(){
  const p=db2Cur(), lab=p.k==="custom"?"Custom":p.label;
  return `<div class="db2-pw"><button type="button" class="db2-pt${DB2.menu?" on":""}" id="db2-pt" data-db2="menu" aria-haspopup="true" aria-expanded="${DB2.menu}" aria-controls="db2-pm"><span>${lab} · ${db2RangeTxt(p.s,p.e)}</span>${I("chevron-down")}</button>${DB2.menu?db2Menu():""}</div>`;
}
function db2Menu(){
  const p=db2Cur(), c=DB2.custom;
  const items=DB2_PRESETS.map(x=>{ const on=p.k===x.k; return `<button type="button" role="menuitemradio" aria-checked="${on}" class="db2-mi${on?" on":""}" data-db2="preset" data-k="${x.k}"><span>${x.label}</span><em>${db2RangeTxt(x.s,x.e)}</em>${on?I("circle-check"):""}</button>`; }).join("");
  const cOn=p.k==="custom"||c;
  let cust=`<button type="button" role="menuitemradio" aria-checked="${p.k==="custom"}" class="db2-mi cus${cOn?" on":""}" data-db2="custom" aria-expanded="${c}"><span>Custom range…</span>${cOn&&p.k==="custom"?I("circle-check"):""}</button>`;
  if(c){
    const f=DB2.draftS, t=DB2.draftE;
    cust+=`<div class="db2-cr"><div class="db2-flds"><div><span class="db2-fl" id="db2-fl1">From</span><button type="button" class="db2-fd${DB2.cal==="from"?" on":""}" id="db2-from" data-db2="field" data-f="from" aria-labelledby="db2-fl1 db2-from" aria-expanded="${DB2.cal==="from"}">${f?db2Long(f):"Pick a date"}</button></div>
      <div><span class="db2-fl" id="db2-fl2">To</span><button type="button" class="db2-fd${DB2.cal==="to"?" on":""}" id="db2-to" data-db2="field" data-f="to" aria-labelledby="db2-fl2 db2-to" aria-expanded="${DB2.cal==="to"}">${t?db2Long(t):"Pick a date"}</button></div></div>
      ${DB2.cal?db2Cal():""}
      <p class="db2-hint${DB2.err?" err":""}" role="${DB2.err?"alert":"note"}">${DB2.err||"Up to 12 months. Current-state numbers don’t change."}</p>
      <div class="db2-act"><button type="button" class="btn sec" data-db2="ccancel">Cancel</button><button type="button" class="btn pri" data-db2="capply">Apply</button></div></div>`;
  }
  return `<div class="db2-pm${c?" wide":""}" id="db2-pm" role="menu" aria-label="Period">${items}<div class="db2-sep"></div>${cust}</div>`;
}
function db2Cal(){
  const y=DB2.calY, m=DB2.calM, first=db2D(y,m,1), lead=(first.getDay()+6)%7, n=db2D(y,m+1,0).getDate();
  const f=DB2.draftS, t=DB2.draftE, pick=DB2.cal;
  const dis=d=>d>DB2_TODAY||(pick==="to"&&f&&d<f);
  const cells=[]; for(let i=0;i<lead;i++) cells.push(`<span></span>`);
  const focusD=DB2.focus&&DB2.focus.cal?DB2.focus.cal:(pick==="to"?t:f)||DB2_TODAY;
  const fy=focusD.getFullYear()===y&&focusD.getMonth()===m?focusD.getDate():1;
  for(let d=1;d<=n;d++){ const dt=db2D(y,m,d), isS=db2Same(dt,f), isE=db2Same(dt,t), inR=f&&t&&dt>f&&dt<t, off=dis(dt);
    cells.push(`<button type="button" class="db2-dy${isS||isE?" sel":""}${inR?" rng":""}${db2Same(dt,DB2_TODAY)?" td":""}" data-db2="day" data-d="${db2Key(dt)}" ${off?"disabled":""} tabindex="${d===fy?0:-1}" aria-pressed="${isS||isE}" aria-label="${db2Long(dt)}${isS?", start":""}${isE?", end":""}">${d}</button>`); }
  const nextOff=db2D(y,m+1,1)>DB2_TODAY;
  return `<div class="db2-cal" role="group" aria-label="Choose the ${pick==="from"?"start":"end"} date"><div class="db2-cn"><button type="button" class="db2-cb" data-db2="cprev" aria-label="Previous month">${I("chevron-right")}</button><strong aria-live="polite">${DB2_MONL[m]} ${y}</strong><button type="button" class="db2-cb nx" data-db2="cnext" aria-label="Next month" ${nextOff?"disabled":""}>${I("chevron-right")}</button></div>
    <div class="db2-cg" role="presentation">${["Mo","Tu","We","Th","Fr","Sa","Su"].map(w=>`<b aria-hidden="true">${w}</b>`).join("")}${cells.join("")}</div></div>`;
}

/* ---------- the page ---------- */
function vDashboard(){
  const h=db2Hash(); db2Preset(h); db2Shell();
  const noacc=h==="dashboard-noaccess", empty=h==="dashboard-empty", ok=!noacc, D=db2Data(empty), p=D.p, nn=p.noun;
  const head=sHead("Dashboard","Where every campaign, concept, creator, brand and team member stands. Counts only.",db2Trigger());
  const vc=db2Link("#campaigns","View campaigns",ok);
  const T=(o)=>db2Tile(o);
  const C=D.camp, cH=ok?"#campaigns":null;
  const campaigns=db2Card("","Campaigns","Where every campaign stands",vc,`<div class="db2-tiles t6">
    ${T({label:"Active",val:db2N(C.active),sub:"Published now",href:cH})}${T({label:"In progress",val:db2N(C.prog),sub:"Moving now",href:cH})}${T({label:"Stuck",val:db2N(C.stuck),sub:"No update for 10+ days",tone:"w",href:cH})}${T({label:"Completed",val:db2N(C.done),sub:nn,clock:1,href:cH})}${T({label:"All-time campaigns",val:db2N(C.all),sub:"Since launch",href:cH})}${T({label:"Avg. duration",val:db2N(C.dur)+" days",sub:"Completed "+nn.toLowerCase(),clock:1,href:cH})}</div>`,"camp");
  /* stuck */
  let stuckBody;
  if(empty) stuckBody=`<div class="db2-empty"><strong>No stuck campaigns</strong><span>Every active campaign had an update in the last 10 days.</span></div>`;
  else {
    const note=noacc?`<p class="db2-lockn">${I("db2-lock")}Your role can see these campaigns but can’t open the Campaigns page, so rows aren’t clickable.</p>`:"";
    stuckBody=`${note}<div class="db2-tw"><table class="db2-tbl"><caption class="db2-sr">Stuck campaigns (sample data)</caption><thead><tr><th scope="col">Campaign</th><th scope="col">Type</th><th scope="col">Account manager</th><th scope="col">Days running</th><th scope="col">Videos delivered</th><th scope="col">Late creators</th><th scope="col">Last update</th>${ok?`<th scope="col"><span class="db2-sr">Open</span></th>`:""}</tr></thead><tbody>${DB2_STUCK.map(r=>{
      const known=typeof OB_CAMPAIGNS!=="undefined"&&Array.isArray(OB_CAMPAIGNS)&&OB_CAMPAIGNS.some(c=>c&&c.id===r.id);
      const href=known?"#campaign-"+r.id:"#campaigns";
      const nm=ok?`<a class="db2-sl" href="${href}">${esc(r.brand)}</a>`:`<span class="db2-sl">${esc(r.brand)}</span>`;
      return `<tr class="${ok?"clk":""}"><td><div class="db2-cmp"><span class="db2-lg" aria-hidden="true">${r.ini}</span><div><b>${nm}</b><small>${esc(r.code)}</small></div></div></td><td><span class="db2-ty${r.type==="UGC"?" u":""}">${r.type}</span></td><td>${esc(r.am)}</td><td>${r.days} days</td><td><div class="db2-pr"><span class="db2-pb"><i style="width:${Math.round(r.done/r.total*100)}%"></i></span><b>${r.done} / ${r.total}</b></div></td><td>${r.late?`<span class="db2-late"><i></i>${r.late} late</span>`:`<span class="db2-z">0</span>`}</td><td class="db2-upd">${r.upd} days ago</td>${ok?`<td class="db2-go">${I("chevron-right")}</td>`:""}</tr>`; }).join("")}</tbody></table></div>`;
  }
  const stuck=db2Card("","Stuck campaigns","Active campaigns with no update for 10 days",vc,stuckBody,"stuck");
  /* videos */
  const V=D.vid, vSeg=V.seg, vTot=V.need;
  const vdt=db2Card("","Videos &amp; delivery timing","Videos in active campaigns and how fast creators deliver",vc,`
    <div class="db2-vt"><div class="db2-vl2"><p class="db2-big"><strong>${fmt(V.need)}</strong> videos needed in active campaigns</p>${db2Stack(vSeg.map(s=>[s[0],s[1],s[2]]),vTot,"Videos by status")}
      <ul class="db2-lg2">${vSeg.map(s=>`<li><i class="${s[2]}"></i>${s[0]} <b>${s[1]}</b></li>`).join("")}</ul>
      <p class="db2-note">${empty?"No active campaigns yet, so no videos are needed.":"Each video is in one status, so the counts add up to "+fmt(V.need)+"."}</p></div>
      <div class="db2-tiles t3">${T({label:"Avg. delivery time",val:db2N(V.avg)+" days",sub:"Deliveries "+nn.toLowerCase(),clock:1})}${T({label:"On-time rate",val:V.ont+"%",sub:"Bonus + Neutral",clock:1,tone:empty?"":"g"})}${T({label:"Late creators",val:db2N(V.late),sub:"Deduction + Warning",tone:empty?"":"b"})}</div></div>
    <div class="db2-hr"></div>
    <h3 class="db2-h3">Creators in each delivery stage now <span>${D.stages.reduce((a,s)=>a+s[2],0)} creators delivering · from Bonus / Deduction rules</span></h3>
    ${db2Stack(D.stages.map(s=>[s[0],s[2],s[3]]),0,"Creators by delivery stage")}
    <div class="db2-stg">${D.stages.map(s=>`<div class="${s[3]}"><b>${s[0]}</b> <small>${s[1]}</small><span>${s[2]} creators</span></div>`).join("")}</div>`,"vdt");
  /* concepts + brands */
  const K=D.con, cl=ok?"":"";
  const concepts=db2Card("","Concepts","Every concept across campaigns",db2Link("#concepts","View concepts",true),`<div class="db2-tiles t4">
    ${T({label:"Total concepts",val:db2N(K.total),sub:"All campaigns",href:"#concepts"})}${T({label:"Avg. per campaign",val:db2N(K.avg),sub:"Cancelled left out",href:"#concepts"})}${T({label:"Concept videos",val:fmt(K.vids),sub:db2N(K.per)+" videos per concept",href:"#concepts"})}${T({label:"Completed",val:db2N(K.done),sub:nn,clock:1,tone:empty?"":"",href:"#concepts"})}</div>
    <div class="db2-hr"></div><h3 class="db2-h3">Concepts by status</h3>${db2Stack(K.st.map(s=>[s[0],s[1],s[2]]),0,"Concepts by status")}
    <ul class="db2-lg2 sm">${K.st.map(s=>`<li><i class="${s[2]}"></i>${s[0]} <b>${s[1]}</b></li>`).join("")}</ul>`,"con");
  const B=D.brands;
  const brands=db2Card("","Brands","Brands and agencies on OG Bees",db2Link("#brands","View brands",true),`<div class="db2-tiles t2">
    ${T({label:"Total brands",val:db2N(B.total),sub:"All accounts",href:"#brands"})}${T({label:"Active brands",val:db2N(B.act),sub:"With a running campaign",href:"#brands"})}${T({label:"New brands",val:db2N(B.nw),sub:nn,clock:1,href:"#brands"})}${T({label:"Agencies",val:db2N(B.ag),sub:"Now",href:"#brands"})}${T({label:"Returning brands",val:db2N(B.ret),sub:"2+ campaigns",href:"#brands"})}</div>`,"brands");
  /* creators + team */
  const R=D.cr;
  const maxS=Math.max(1,...D.tiers.map(t=>t[1])), totA=D.tiers.reduce((a,t)=>a+t[1],0)||1;
  const creators=db2Card("","Creators &amp; tiers","Creator accounts and tier mix (tiers from Tier settings)",db2Link("#creators","View creators",true),`
    <div class="db2-tiles t5">${T({label:"Total creators",val:fmt(R.total),sub:"All accounts",href:"#creators"})}${T({label:"Accepted",val:fmt(R.acc),sub:"Now",href:"#creators"})}${T({label:"In review",val:fmt(R.rev),sub:"Now",href:"#creators"})}${T({label:"Incomplete",val:fmt(R.inc),sub:"Now",href:"#creators"})}${T({label:"Suspended",val:fmt(R.sus),sub:"Now",tone:empty?"":"b",href:"#creators"})}</div>
    <div class="db2-tiles t4 m">${T({label:"New sign-ups",val:fmt(R.sign),sub:nn,clock:1,href:"#creators"})}${T({label:"Working now",val:fmt(R.work),sub:"In a running campaign",href:"#creators"})}${T({label:"Avg. AM rating",val:db2N(R.rate)+(empty?"":" / 5"),sub:"All accepted creators",href:"#creators"})}${T({label:"Moved up a tier",val:fmt(R.up),sub:nn,clock:1,tone:empty?"":"g",href:"#creators"})}</div>
    <div class="db2-hr"></div><h3 class="db2-h3">Accepted creators by tier</h3>
    <div class="db2-tw"><table class="db2-tbl sm"><thead><tr><th scope="col">Tier</th><th scope="col">Accepted creators</th><th scope="col">Share of accepted</th><th scope="col">In active campaigns</th></tr></thead><tbody>${D.tiers.map(t=>{ const pc=Math.round(t[1]/totA*100); return `<tr><td><span class="db2-tr">${db2Medal(t[0])}<b>Tier ${t[0]}</b></span></td><td>${fmt(t[1])}</td><td><div class="db2-pr"><span class="db2-pb"><i style="width:${pc}%"></i></span><b>${empty?0:pc}%</b></div></td><td>${fmt(t[2])}</td></tr>`; }).join("")}</tbody></table></div>`,"cr");
  const Tm=D.team;
  const team=db2Card("","Team &amp; roles","Admin portal users",`<button type="button" class="db2-vl" data-db2="toast" data-msg="Team members live in the Admins module">View team${I("chevron-right")}</button>`,`
    <div class="db2-tiles t1">${T({label:"Team members",val:db2N(Tm.n),sub:"Portal users",toast:"Team members live in the Admins module"})}</div>
    <div class="db2-hr"></div><h3 class="db2-h3">Users per role</h3>
    <ul class="db2-hb r">${Tm.roles.map(r=>`<li><span class="n">${r[0]}</span><span class="b"><i style="width:${r[1]?Math.max(12,r[1]/14*100):0}%"></i></span><strong>${r[1]}</strong></li>`).join("")}</ul>
    <div class="db2-open${Tm.open?" has":""}"><b>${Tm.open?Tm.open+" open creator list requests":"No open creator list requests"}</b><span>${Tm.due} due this week</span></div>`,"team");
  /* trends */
  const Tr=D.tr, maxM=Math.max(1,...Tr.months.map(m=>m.v));
  const bars=`<div class="db2-col" role="img" aria-label="Campaigns started per month: ${Tr.months.map(m=>m.name+" "+m.v).join(", ")}">${Tr.months.map((m,i)=>{ const last=i===5&&Tr.inProg; return `<div class="db2-cc"><b>${m.v}</b><i class="${last?"cur":""}${m.v?"":" z"}" style="height:${m.v?Math.max(8,m.v/maxM*110):0}px"></i><span>${m.name}</span></div>`; }).join("")}</div>`;
  const trends=`<section class="db2-card" aria-labelledby="db2-h-tr"><header class="db2-ch"><div><h2 id="db2-h-tr">Trends</h2><p>Follows the Period filter · ${Tr.range}</p></div></header>
    <div class="db2-trg"><div class="db2-mini"><h3>Campaigns started per month</h3><p>Last 6 months</p>${bars}<p class="db2-note">${Tr.inProg?"Dec is in progress (to Dec 14).":"Full months."}</p></div>
      <div class="db2-mini"><h3>Campaigns by type</h3><p>Started in the period</p>${db2HBars(Tr.type)}</div>
      <div class="db2-mini"><h3>Concepts by status</h3><p>Concepts in the period</p>${db2HBars(Tr.cs.map(s=>[s[0],s[1],"c-"+(s[0]==="Draft"?"d":s[0]==="Published"?"p":s[0]==="Completed"?"c":"x")]))}</div>
      <div class="db2-mini w1"><h3>Accepted creators by tier</h3><p>From Tier settings</p>${db2HBars(Tr.tier.map(t=>[t[0],t[1],"brand"]),0,"brand")}</div>
      <div class="db2-mini w2"><h3>Videos left per Account Manager</h3><p>Required videos not yet Delivered, in their active campaigns</p>${db2HBars(Tr.am.map(t=>[t[0],t[1],"teal"]),0,"teal")}</div></div></section>`;
  const sample=`<p class="db2-sample">Sample data for design review. Numbers are generated for the chosen period; clock icons mark period-based numbers.</p>`;
  return `${head}<div class="db2">${campaigns}${stuck}${vdt}<div class="db2-g2 a">${concepts}${brands}</div><div class="db2-g2 b">${creators}${team}</div>${trends}${sample}</div>`;
}
routes["dashboard"]=vDashboard;

/* 17.6 · role without Dashboard access lands on Creators, with a small notice */
function vDb2NoRole(){
  db2Shell();
  const note=`<div class="db2-nr" role="status">${I("info-circle")}<span>Your role doesn’t include the Dashboard, so you landed on Creators.</span></div>`;
  return note+vCreators();
}
routes["db2-norole"]=vDb2NoRole;

/* ---------- events ---------- */
const db2On=()=>/^dashboard/.test(db2Hash())&&db2Hash()!=="dashboard-norole";
function db2Focus(sel){ setTimeout(()=>{ const el=typeof sel==="function"?sel():document.querySelector(sel); if(el) el.focus(); },0); }
function db2Close(refocus){ DB2.menu=false; DB2.custom=false; DB2.cal=null; DB2.err=""; render(true); if(refocus) db2Focus("#db2-pt"); }
function db2Open(){ DB2.menu=true; render(true); db2Focus(()=>document.querySelector("#db2-pm .db2-mi.on")||document.querySelector("#db2-pm .db2-mi")); }
function db2Pick(key){ const n=String(key); return db2D(+n.slice(0,4),+n.slice(4,6)-1,+n.slice(6,8)); }
function db2Apply(){
  const s=DB2.draftS,e=DB2.draftE;
  if(!s||!e){ DB2.err="Pick both dates."; render(true); return; }
  if(e<s){ DB2.err="The end date can’t be before the start date."; render(true); return; }
  if(db2Days(s,e)>366){ DB2.err="Pick a range of up to 12 months."; render(true); return; }
  DB2.cs=s; DB2.ce=e; DB2.per="custom"; db2Close(true);
}
document.addEventListener("click",e=>{
  if(!db2On()) return;
  const b=e.target.closest("[data-db2]");
  if(!b){ if(DB2.menu&&!e.target.closest("#db2-pm")){ db2Close(false); } return; }
  const a=b.dataset.db2;
  if(a==="toast"){ toast(b.dataset.msg); return; }
  if(a==="menu"){ if(DB2.menu) db2Close(false); else db2Open(); return; }
  if(a==="preset"){ DB2.per=b.dataset.k; db2Close(true); return; }
  if(a==="custom"){
    if(DB2.custom){ DB2.custom=false; DB2.cal=null; DB2.err=""; render(true); db2Focus("#db2-pm .cus"); return; }
    const c=db2Cur(); DB2.custom=true; DB2.draftS=DB2.cs||c.s; DB2.draftE=DB2.ce||c.e; DB2.cal=null; DB2.err=""; render(true); db2Focus("#db2-from"); return; }
  if(a==="field"){ const f=b.dataset.f; if(DB2.cal===f){ DB2.cal=null; render(true); db2Focus("#db2-"+f); return; }
    DB2.cal=f; const d=(f==="from"?DB2.draftS:DB2.draftE)||DB2_TODAY; DB2.calY=d.getFullYear(); DB2.calM=d.getMonth(); DB2.err=""; DB2.focus=null; render(true); db2Focus(".db2-dy[tabindex='0']:not([disabled])"); return; }
  if(a==="cprev"||a==="cnext"){ const d=db2D(DB2.calY,DB2.calM+(a==="cnext"?1:-1),1); DB2.calY=d.getFullYear(); DB2.calM=d.getMonth(); render(true); db2Focus(a==="cnext"?"[data-db2=cnext]":"[data-db2=cprev]"); return; }
  if(a==="day"){ const d=db2Pick(b.dataset.d); DB2.err="";
    if(DB2.cal==="from"){ DB2.draftS=d; if(DB2.draftE&&DB2.draftE<d) DB2.draftE=d; DB2.cal="to"; DB2.calY=DB2.draftE.getFullYear(); DB2.calM=DB2.draftE.getMonth(); render(true); db2Focus(".db2-dy[tabindex='0']:not([disabled])"); }
    else { DB2.draftE=d; DB2.cal=null; render(true); db2Focus("#db2-to"); }
    return; }
  if(a==="ccancel"){ DB2.custom=false; DB2.cal=null; DB2.err=""; DB2.draftS=DB2.cs; DB2.draftE=DB2.ce; render(true); db2Focus("#db2-pm .cus"); return; }
  if(a==="capply"){ db2Apply(); return; }
});
document.addEventListener("keydown",e=>{
  if(!db2On()||!DB2.menu) return;
  if(e.key==="Escape"){
    e.stopPropagation();
    if(DB2.cal){ const f=DB2.cal; DB2.cal=null; render(true); db2Focus("#db2-"+f); return; }
    db2Close(true); return; }
  const day=e.target.closest&&e.target.closest(".db2-dy");
  if(day&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(e.key)){
    e.preventDefault();
    const cur=db2Pick(day.dataset.d); let nd=null;
    if(e.key==="ArrowLeft") nd=db2D(cur.getFullYear(),cur.getMonth(),cur.getDate()-1);
    if(e.key==="ArrowRight") nd=db2D(cur.getFullYear(),cur.getMonth(),cur.getDate()+1);
    if(e.key==="ArrowUp") nd=db2D(cur.getFullYear(),cur.getMonth(),cur.getDate()-7);
    if(e.key==="ArrowDown") nd=db2D(cur.getFullYear(),cur.getMonth(),cur.getDate()+7);
    if(e.key==="PageUp") nd=db2D(cur.getFullYear(),cur.getMonth()-1,cur.getDate());
    if(e.key==="PageDown") nd=db2D(cur.getFullYear(),cur.getMonth()+1,cur.getDate());
    if(e.key==="Home") nd=db2D(cur.getFullYear(),cur.getMonth(),1);
    if(e.key==="End") nd=db2D(cur.getFullYear(),cur.getMonth()+1,0);
    if(!nd||nd>DB2_TODAY) return;
    if(DB2.cal==="to"&&DB2.draftS&&nd<DB2.draftS) return;
    DB2.focus={cal:nd}; DB2.calY=nd.getFullYear(); DB2.calM=nd.getMonth(); render(true);
    db2Focus(`.db2-dy[data-d="${db2Key(nd)}"]`); return; }
  const mi=e.target.closest&&e.target.closest("#db2-pm > .db2-mi");
  if(mi&&["ArrowDown","ArrowUp","Home","End"].includes(e.key)){
    e.preventDefault(); const it=[...document.querySelectorAll("#db2-pm > .db2-mi")], i=it.indexOf(mi);
    const n=e.key==="Home"?0:e.key==="End"?it.length-1:(i+(e.key==="ArrowDown"?1:-1)+it.length)%it.length; it[n].focus(); }
},true);
