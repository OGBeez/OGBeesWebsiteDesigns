/* =====================================================================
   50 · Admins, Activity & Requests (prefix adm) · OGBEES-264, 56, 57, 59, 101
   Figma page: "Admin Portal: Admins, Activity & Requests"
   28 #admins · #admin-new · #admin-<id>[-edit|-loginas|-delete]
   29 #activity-logs[-noresults] · #activity-<n> · #user-activities · #user-activity-<n>
   30 #deletion-requests[-waiting|-empty] · #deletion-<id>[-delete]        (proposal, no ticket)
   31 #creator-lists[-due|-empty] · #creator-list-<id>[-sent|-cancel]      (proposal, no ticket)
   Reuses the Brands list framework (br2Head, br2Tabs, br2Toolbar, br2Table,
   br2Pager, br2Menu, br2Empty, br2In, br2Sel, br2DlgHtml, BR2 state and its
   events) and the concept request side sheet styles (.cnc-sheet).
   SAMPLE DATA ONLY: every name, email, IP and number is sample data.
   ===================================================================== */

/* ---------- 28 · permissions and roles ---------- */
const ADM_STD=["View","Create","Edit","Delete","Delete for good","Restore"];
const ADM_PERM=[
  ["Core",[["Dashboard",["View"]],["Admins",["View","Create","Edit","Delete","Log in as"]],["Activity",["View"]],["User sessions",["View","Sign out","Sign out anyone"]],["Settings",["View","Edit"]]]],
  ["Brands & campaigns",["Brands","Brand branches","Brand collections","Campaigns","Concepts","Concept applications"].map(g=>[g,ADM_STD])],
  ["Catalog",["Categories","Products","Countries","Interests","Places and moods","Roles to play","Equipment","Tiers"].map(g=>[g,ADM_STD])],
  ["Creators",[["Creators",["View","Create","Edit","Delete","Import","Accept","Reject","Suspend","Activate"]],["Creator tags",ADM_STD],["Status requests",["View","Create","Approve","Reject"]],["Account deletion requests",["View","Create","Edit","Delete"]]]],
  ["Content",["FAQs","Static pages","Onboardings","Leave reasons","Governance tags"].map(g=>[g,ADM_STD])]];
const admKeys=t=>ADM_PERM.filter(x=>!t||x[0]===t).flatMap(([a,gs])=>gs.flatMap(([g,it])=>it.map(i=>`${a}/${g}/${i}`)));
const admPick=f=>admKeys().filter(k=>{ const [t,g,i]=k.split("/"); return f(t,g,i); });
const ADM_ROLES={
  "Admin":admKeys(),
  "Account Manager":admPick((t,g,i)=>t==="Core"?i==="View"&&g!=="Settings":t==="Brands & campaigns"?["View","Create","Edit"].includes(i):t==="Creators"?(g==="Creators"?["View","Edit","Accept","Reject"].includes(i):g==="Status requests"?["View","Create"].includes(i):i==="View"):i==="View"),
  "Campaign manager":admPick((t,g,i)=>t==="Core"?g==="Dashboard":t==="Brands & campaigns"?i!=="Delete for good":i==="View"),
  "Finance":admPick((t,g,i)=>i==="View"&&(g==="Dashboard"||t==="Brands & campaigns"||t==="Creators")),
  "Content editor":admPick((t,g,i)=>t==="Content"?i!=="Delete for good":g==="Dashboard")};
const admRolePerm=r=>r==="Super admin"?admKeys():(ADM_ROLES[r]||[]);
var OB_ADMINS=[["gamal",1,"Gamal Admin","Super admin","12 Jan 2026"],["karim",4,"Karim Samy","Admin","2 Feb 2026"],["laila",7,"Laila Hassan","Admin","18 Mar 2026"],["mariam",9,"Mariam Fouad","Account Manager","5 Apr 2026"],
  ["omar",11,"Omar Nabil","Account Manager","5 Apr 2026",["Brands & campaigns/Campaigns/Delete","Creators/Creators/Import"]],["salma",12,"Salma Adel","Account Manager","21 Apr 2026"],["youssef",15,"Youssef Ali","Account Manager","9 Jun 2026"],["nada",18,"Nada Samy","Account Manager","30 Jul 2026",["Catalog/Products/Create"]],
  ["ahmed",19,"Ahmed Lotfy","Account Manager","12 Aug 2026"],["farah",21,"Farah Essam","Account Manager","1 Sep 2026"],["hana",22,"Hana Samir","Account Manager","1 Sep 2026"],["tarek",24,"Tarek Zaki","Campaign manager","20 Sep 2026",["Creators/Creators/Accept"]],["maha",25,"Maha Nour","Campaign manager","4 Oct 2026"],
  ["sherif",27,"Sherif Adel","Finance","11 Oct 2026"],["dalia",28,"Dalia Hany","Finance","2 Nov 2026"],["yasmin",30,"Yasmin Raouf","Content editor","19 Nov 2026"]
].map(([id,num,name,role,created,flip])=>{ const p=new Set(admRolePerm(role)); (flip||[]).forEach(k=>p.has(k)?p.delete(k):p.add(k));
  const w=name.toLowerCase().split(" "); return {id,num,name,email:(id==="gamal"?"gamal":w[0]+"."+w[1][0])+"@example.com",role,created,perm:p,me:id==="gamal"}; });
const admOf=id=>OB_ADMINS.find(a=>a.id===id);
function admDiff(a){ const r=new Set(admRolePerm(a.role)); let n=0; admKeys().forEach(k=>{ if(r.has(k)!==a.perm.has(k)) n++; }); return n; }
const admFull=r=>r==="Super admin"||r==="Admin";
const admDiffTxt=a=>{ const n=admDiff(a); return admFull(a.role)?"All permissions":n?`${n} permission${n>1?"s":""} changed`:"Same as the role"; };

/* ---------- 29 · logs: fixed latest rows (same events as the dashboard) + generated history ---------- */
const ADM_NOW=Date.UTC(2026,11,14,14,0);
const ADM_WHO={gamal:["Gamal Admin","Super admin","Admins","197.48.6.21","Chrome · Windows"],karim:["Karim Samy","Admin","Admins","41.236.18.4","Chrome · macOS"],mariam:["Mariam Fouad","Account Manager","Admins","102.44.17.3","Chrome · macOS"],omar:["Omar Nabil","Account Manager","Admins","41.236.55.10","Edge · Windows"],salma:["Salma Adel","Account Manager","Admins","156.193.70.12","Safari · macOS"],
  test:["test tst","App user","Creators","41.33.120.8","Safari · iOS"],mohamed:["Mohamed Elsherbiny","Creator","Creators","156.204.9.77","OGBees app · iOS"],aya:["Aya Mahmoud","Creator","Creators","105.33.8.61","OGBees app · Android"],hana:["Hana Mostafa","Brand user","Brand users","197.35.2.40","Chrome · Windows"],omars:["Omar Saleh","Brand user","Brand users","41.130.9.14","Safari · macOS"]};
function admLogRow(n,w,ev,s1,s2,ts,ch){ const x=ADM_WHO[w]; return {n,who:x[0],kind:x[1],grp:x[2],ip:x[3],br:x[4],ev,s1,s2,ts,ch:ch||[]}; }
const ADM_H=36e5;
function admGen(seed,start,from,mix,people,step){ /* deterministic, so counts and rows never change between visits */
  let s=seed; const rnd=()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; };
  const evs=Object.entries(mix).flatMap(([e,n])=>Array(n).fill(e)); for(let i=evs.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [evs[i],evs[j]]=[evs[j],evs[i]]; }
  const A=[["Campaign · Winter glow","Budget",["22,000 LE","22,500 LE"]],["Concept · Glow serum routine","Slots",["10","12"]],["Brand · Breadfast","Website",["breadfast.eg","breadfast.com"]],["Branch · Zamalek","Location link",["Empty","Google Maps link"]],["Creator · Salwa Anwar","Tier",["Tier 1","Tier 2"]],["Product · Vitamin C serum","Description",["15 ml","30 ml"]]];
  const C=[["Address","Street",["9 Abbas El Akkad","12 Abbas El Akkad"]],["User","Phone number",["+20 100 000 0000","+20 101 000 0000"]],["Profile","Interests",["Beauty","Beauty, Travel"]],["Social account","Instagram",["Empty","Connected"]]];
  const B=[["Brand · Raw African","Primary contact",["Empty","Hana Mostafa"]],["Branch · Maadi","Opening hours",["9:00–21:00","9:00–23:00"]]];
  let t=from; return evs.map((ev,i)=>{ t-=step*(.3+rnd()*1.4)*ADM_H; const pool=ev==="Logged in"?people.filter(p=>ADM_WHO[p][2]==="Admins"):people, w=pool[Math.floor(rnd()*pool.length)], g=ADM_WHO[w][2], L=g==="Admins"?A:g==="Creators"?C:B, x=L[Math.floor(rnd()*L.length)];
    return ev==="Logged in"?admLogRow(start+i,w,ev,"Signed in","Portal",t):admLogRow(start+i,w,ev,x[0],x[1],t,ev==="Updated"?[[x[1],x[2][0],x[2][1]]]:[[x[1],ev==="Created"?"—":x[2][1],ev==="Created"?x[2][1]:"—"]]); }); }
const ADM_ADDR=[["mohamed","Created","Address","Home, Nasr City",21,[["Address","—","Home, Nasr City"]]],["mohamed","Updated","Address","Building number",21.2,[["Building number","12","14"]]],["mohamed","Deleted","Address","Old home address",22,[["Address","Old home address","—"]]],["mohamed","Created","Address","Work, Maadi",22.3,[["Address","—","Work, Maadi"]]]];
const admFix=(l,at)=>l.map((x,i)=>admLogRow(at+i,x[0],x[1],x[2],x[3],ADM_NOW-x[4]*ADM_H,x[5]));
const ADM_TST=["test","Updated","User","Phone number",2,[["Phone number","+20 100 000 0000","+20 122 000 0000"]]];
const ADM_LOGS=[...admFix([ADM_TST,["gamal","Logged in","Signed in","Portal",3],["mariam","Updated","Campaign · Winter glow","Status, end date",4.8,[["Status","Draft","Published"],["End date","20 Dec 2026","31 Dec 2026"]]],...ADM_ADDR,["omar","Created","Concept · Iftar table","Ramadan menu",25,[["Concept","—","Iftar table"]]]],1),
  ...admGen(7,9,ADM_NOW-27*ADM_H,{Created:609,Updated:1145,Deleted:95,"Logged in":167},Object.keys(ADM_WHO),2.6)];
const ADM_UACT=[...admFix([ADM_TST,...ADM_ADDR,["hana","Updated","Brand · Raw African","Primary contact",26,[["Primary contact","Empty","Hana Mostafa"]]],["omars","Created","Branch · Zamalek","Breadfast",49,[["Branch","—","Zamalek"]]]],1),
  ...admGen(21,8,ADM_NOW-52*ADM_H,{Created:211,Updated:284,Deleted:44},["test","mohamed","aya","hana","omars"],8)];
const ADM_MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function admDate(ts,full){ const d=new Date(ts); return `${d.getUTCDate()} ${ADM_MO[d.getUTCMonth()]} ${d.getUTCFullYear()}${full?`, ${String(d.getUTCHours()).padStart(2,"0")}:${String(d.getUTCMinutes()).padStart(2,"0")}`:""}`; }
function admAgo(ts){ const h=(ADM_NOW-ts)/ADM_H; return h<24?`${Math.max(1,Math.round(h))} hour${Math.round(h)>1?"s":""} ago`:h<38?"Yesterday":admDate(ts); }
const admToday=x=>admDate(x.ts)===admDate(ADM_NOW);

/* ---------- 30 · deletion requests (6 in total, 0 waiting: same numbers as the dashboard) ---------- */
const ADM_BEES="I’m not getting selected for bees";
var OB_DELREQ=[["yara","Yara Helmy","Tier 1 · joined Aug 2026","Other","I don’t have time anymore","Today, 09:40","Waiting","—",{work:"1 concept · Iftar table, due 18 Dec",short:"1 open concept",due:"1,500 LE"}],
  ["rana","Rana Ashraf","Tier 1 · joined Mar 2026","Other","Moving abroad for work","2 Dec 2026","Deleted","3 Dec · Gamal Admin"],["tamer","Tamer Kamal","Tier 1 · joined Jan 2026","Other","I made a second account","24 Nov 2026","Deleted","25 Nov · Karim Samy"],["dina","Dina Magdy","Tier 2 · joined Sep 2025","Other","Taking a break","11 Nov 2026","Kept","12 Nov · Laila Hassan"],
  ["aly","Aly Sherif","Tier 1 · joined Jun 2026",ADM_BEES,"","30 Oct 2026","Deleted","1 Nov · Gamal Admin"],["nesma","Nesma Fathy","Tier 1 · joined Feb 2026","Other","Too many notifications","8 Oct 2026","Deleted","8 Oct · Karim Samy"],["hazem","Hazem Badr","Tier 1 · joined Dec 2025","Other","","19 Sep 2026","Deleted","20 Sep · Laila Hassan"]
].map(([id,name,sub,reason,note,at,st,by,o])=>({id,name,sub,reason,note,at,st,by,phone:"+20 100 000 0000",...(o||{})}));

/* ---------- 31 · creator list requests (7 open, 3 due this week: same numbers as the dashboard) ---------- */
var OB_LISTREQ=[["winter-glow","Winter glow","raw-african",12,12,"Tier 2–3","Skincare","Mariam Fouad","15 Dec 2026","In progress",{mine:true,week:true,int:"Skincare, Beauty",loc:"Cairo, Giza",note:"Prefer creators who post reels every week"}],["reno12-launch","Reno12 launch","oppo",6,0,"Tier 3","Tech","Youssef Ali","16 Dec 2026","New",{week:true}],["summer-cups","Summer cups","juhayna",10,4,"Tier 1–2","Food","Salma Adel","17 Dec 2026","In progress",{mine:true,week:true}],
  ["20-minute-delivery","20-minute delivery","rabbit",8,0,"Tier 1–2","Lifestyle","Mariam Fouad","21 Dec 2026","New"],["ramadan-menu","Ramadan menu","breadfast",15,0,"Tier 1–3","Food","Omar Nabil","23 Dec 2026","New"],["yellow-friday","Yellow Friday recap","noon",5,0,"Tier 3","Fashion","Nada Samy","28 Dec 2026","New"],["spring-home","Spring home","homzmart",9,0,"Tier 2","Home","Omar Nabil","4 Jan 2027","New"],
  ...[["Morning run","breadfast",8,"Tier 1–2","Fitness","Omar Nabil","10 Dec 2026"],["Eid outfits","cottonil",6,"Tier 2","Fashion","Nada Samy","8 Dec 2026"],["Black soap","raw-african",5,"Tier 1–2","Skincare","Mariam Fouad","3 Dec 2026"],["Snack box","rabbit",10,"Tier 1","Food","Mariam Fouad","1 Dec 2026"],["Reno11 stories","oppo",4,"Tier 3","Tech","Youssef Ali","26 Nov 2026"],["Yellow Friday","noon",12,"Tier 2–3","Fashion","Nada Samy","20 Nov 2026"],["School lunches","juhayna",7,"Tier 1–2","Kids","Salma Adel","12 Nov 2026"],["Coffee corner","breadfast",6,"Tier 1–2","Food","Omar Nabil","5 Nov 2026"],["Small spaces","homzmart",5,"Tier 2","Home","Omar Nabil","29 Oct 2026"],["Shea butter","raw-african",8,"Tier 1–3","Beauty","Mariam Fouad","18 Oct 2026"],["Late night orders","rabbit",9,"Tier 1","Lifestyle","Mariam Fouad","7 Oct 2026"]].map(x=>[br2Ini(x[0]).toLowerCase()+x[6].replace(/\W/g,"").toLowerCase(),x[0],x[1],x[2],x[2],x[3],x[4],x[5],x[6],"Sent"]),
  ["summer-skin-2","Summer skin 2","raw-african",10,0,"Tier 1–2","Skincare","Mariam Fouad","2 Nov 2026","Canceled"]
].map(([id,name,brand,need,got,tier,cat,by,due,st,o])=>({id,name,brand,need,got,tier,cat,by,due,st,int:cat,loc:"Cairo",note:"",...(o||{})}));
const admLB=x=>br2B(x.brand)||{name:x.brand==="juhayna"?"Juhayna":x.brand,tone:"b",logo:x.brand==="juhayna"?"assets/brand-juhayna.png":null};
const admOpen=x=>x.st==="New"||x.st==="In progress";
const admDue=x=>x.due==="15 Dec 2026"&&admOpen(x)?"Tomorrow, 15 Dec":x.due;

/* ---------- state (list state lives in BR2, one key per list) ---------- */
const ADM={wait:false,tab:"Core",cur:null,last:null,base:{},ret:null,as:null,drop:null};
[["a","All"],["l","All"],["u","All"],["d","All"],["c","Open"]].forEach(([k,t])=>{ const s="adm"+k; BR2.tab[s]=t; BR2.q[s]=""; BR2.chip[s]=null; BR2.flt[s]="Any"; BR2.hide[s]=[]; BR2.view[s]="list"; BR2.per[s]=10; BR2.page[s]=0; });
BR2.tabDef={admc:"Open"};

/* ---------- routing ---------- */
function admParse(h){ let m;
  if(h==="admins") return {r:"admins",k:"a"};
  if(h==="admin-new") return {r:"admins",k:"a",v:"form"};
  if((m=h.match(/^admin-([a-z0-9-]+?)(?:-(edit|loginas|delete))?$/))&&admOf(m[1])) return {r:"admins",k:"a",id:m[1],v:m[2]==="edit"?"form":"list",dlg:m[2]&&m[2]!=="edit"?m[2]:null,sheet:!m[2]};
  if(h==="activity-logs"||h==="activity-logs-noresults") return {r:"activity-logs",k:"l",nores:h!=="activity-logs"};
  if((m=h.match(/^activity-(\d+)$/))&&ADM_LOGS[m[1]-1]) return {r:"activity-logs",k:"l",id:+m[1],sheet:true};
  if(h==="user-activities") return {r:"user-activities",k:"u"};
  if((m=h.match(/^user-activity-(\d+)$/))&&ADM_UACT[m[1]-1]) return {r:"user-activities",k:"u",id:+m[1],sheet:true};
  if((m=h.match(/^deletion-requests(-waiting|-empty)?$/))) return {r:"deletion-requests",k:"d",wait:m[1]==="-waiting",empty:m[1]==="-empty"};
  if((m=h.match(/^deletion-([a-z]+)(-delete)?$/))&&OB_DELREQ.some(x=>x.id===m[1])) return {r:"deletion-requests",k:"d",id:m[1],dlg:m[2]?"deldo":null,sheet:!m[2],wait:m[1]==="yara"};
  if((m=h.match(/^creator-lists(-due|-empty)?$/))) return {r:"creator-lists",k:"c",due:m[1]==="-due",empty:m[1]==="-empty"};
  if((m=h.match(/^creator-list-([a-z0-9-]+?)(?:-(sent|cancel))?$/))&&OB_LISTREQ.some(x=>x.id===m[1])) return {r:"creator-lists",k:"c",id:m[1],dlg:m[2]?"list"+m[2]:null,sheet:!m[2]};
  return null; }
MODROUTES.push(h=>{ const p=admParse(h); return p?{r:p.r}:null; });
["admins","activity-logs","user-activities","deletion-requests","creator-lists"].forEach(r=>{ MODNAV[r]=r; routes[r]=admView; });
BR2_HOST.push(h=>!!admParse(h));

function admView(){
  const h=location.hash.slice(1), p=admParse(h)||{r:"admins",k:"a"};
  if(ADM.last!==h){ /* entering a route */
    BR2.pop=null; const s="adm"+p.k;
    if(p.nores){ BR2.q[s]="invoice"; BR2.tab[s]="All"; BR2.chip[s]=null; }
    if(p.due){ BR2.tab[s]="Open"; BR2.q[s]=""; BR2.flt[s]="Any"; BR2.chip[s]="Due this week"; }
    if(p.wait) ADM.wait=true;
    if(p.v==="form"){ if(!BR2.form||BR2.form.h!==h){ BR2.form=admFormInit(p,h); ADM.tab="Core"; } } else if(BR2.form&&BR2.form.k==="adm") BR2.form=null;
    if(!p.id&&p.v!=="form") ADM.base[p.k]=h;
    ADM.last=h; ADM.focus=p.sheet; }
  ADM.cur=p; setTimeout(admAfter,0);
  if(p.v==="form") return admForm(p);
  return ({a:admAList,l:()=>admLList("l"),u:()=>admLList("u"),d:admDList,c:admCList})[p.k](p)+(p.sheet?admSheet(p):"");
}
const admBack=p=>ADM.base[p.k]||p.r;
/* leave a sheet or dialog: go back to the list it was opened from, without scrolling to the top */
function admClose(){ const p=ADM.cur, y=scrollY, id=p&&p.id; if(!p) return; location.hash=admBack(p);
  setTimeout(()=>{ scrollTo(0,y); const r=ADM.ret&&document.querySelector(ADM.ret); r&&r.focus({preventScroll:true}); },30); }
function admAfter(){ const p=ADM.cur; if(!p||!admParse(location.hash.slice(1))) return;
  const g=document.querySelector(`.ngp[data-ng="${p.r==="creator-lists"?"creators":"admin"}"]`); if(g&&!g.classList.contains("open")){ g.classList.add("open"); g.querySelector(".ngh")?.setAttribute("aria-expanded","true"); }
  document.body.style.overflow=p.sheet?"hidden":"";
  if(p.sheet&&ADM.focus){ ADM.focus=false; $("#admShT")?.focus({preventScroll:true}); }
  if(p.dlg&&!(M.open&&M.dataset.adm===location.hash)) admDlg(p); }
addEventListener("hashchange",()=>{ if(M.open&&M.dataset.adm&&M.dataset.adm!==location.hash){ delete M.dataset.adm; M.close(); } /* browser Back while a dialog is open */
  if(!admParse(location.hash.slice(1))) ADM.last=null; });

/* ---------- small parts ---------- */
const admAv=n=>`<span class="adm-av" aria-hidden="true">${esc(/^[a-z]/.test(n)?n.split(" ").map(w=>w[0]).join("").toUpperCase():br2Ini(n))}</span>`;
const admWho=(n,sub,href)=>`<div class="br2who">${admAv(n)}<div>${href?`<a class="br2nm" href="${href}">${esc(n)}</a>`:`<b class="br2b">${esc(n)}</b>`}<small>${esc(sub)}</small></div></div>`;
const admPill=(t,k)=>`<span class="ylpill sm ${k}"><i></i>${esc(t)}</span>`;
const ADM_EV={Created:"g",Updated:"adm-b",Deleted:"r","Logged in":"n"}, ADM_DS={Waiting:"a",Deleted:"r",Kept:"g"}, ADM_LS={New:"adm-b","In progress":"a",Sent:"g",Canceled:"n"};
const admEmptyQ=(s,what,hint)=>br2Empty(I("warning-2"),"amber",BR2.q[s].trim()?`No ${what} “${esc(BR2.q[s].trim())}”`:"Nothing matches these filters",BR2.q[s].trim()?hint:"Try another tab, or remove a filter.",`<button type="button" class="btn sec" data-br2-clear="${s}">Clear ${BR2.q[s].trim()?"Search":"Filters"}</button>`);
/* one list screen: tabs, toolbar, table or cards, pagination */
function admList(o){ const s=o.s, rows=o.rows, page=br2Page_(s,rows), tcols=o.cols.filter(c=>c.k!=="act");
  const body=!rows.length?o.none:BR2.view[s]==="grid"?`<div class="br2grid">${page.map(o.card).join("")}</div>${br2Pager(s,rows.length,page.length)}`:br2Table(s,o.cols,page,o.row)+br2Pager(s,rows.length,page.length);
  return o.head+`<section class="br2card adm" data-adm-k="${s}">${o.tabs}${br2Toolbar(s,o.ph,o.chips,o.flt,o.fopts,tcols)}${body}</section>${br2Note(o.note)}`; }
const admFind=(s,f)=>{ const q=BR2.q[s].trim().toLowerCase().replace(/^#/,""); return !q||f.toLowerCase().includes(q); };
const admCard=(href,logo,t,sub,l,pill)=>`<a class="br2gc" href="${href}">${logo}<b>${esc(t)}</b><small>${esc(sub)}</small><span class="br2gm"><span>${esc(l)}</span>${pill}</span></a>`;
const admMenu=(k,id,items,i,n)=>br2Menu(k,id,items,n>3&&i>=n-3);

/* ---------- 28.1 · admins ---------- */
function admAList(){ const s="adma", all=OB_ADMINS, t=BR2.tab[s];
  let r=all.filter(a=>(t==="All"||a.role===t)&&(BR2.flt[s]==="Any"||a.role===BR2.flt[s])&&(!BR2.chip[s]||admDiff(a))&&admFind(s,`${a.name} ${a.email} #${a.num} ${a.num}`));
  const cols=[{k:"n",l:"Admin",w:270,f:a=>admWho(a.name,`#${a.num}${a.me?" · You":""}`,"#admin-"+a.id)},{k:"e",l:"Email",w:240,f:a=>esc(a.email)},{k:"r",l:"Role",w:220,f:a=>`<b class="br2b">${esc(a.role)}</b><small>${admDiffTxt(a)}</small>`},{k:"c",l:"Created",f:a=>a.created},
    {k:"act",l:"",w:56,f:(a,i,n)=>admMenu("adma",a.id,[["View","go:admin-"+a.id],["Edit",`go:admin-${a.id}-edit`],...(a.me?[]:[[`Log in as ${esc(a.name.split(" ")[0])}`,`go:admin-${a.id}-loginas`],["Delete…",`go:admin-${a.id}-delete`,"br2danger"]])],i,n)}];
  return admList({s,rows:r,cols,head:br2Head("Admins","Everyone who can sign in to this portal, and what each person is allowed to do.",`<a class="btn pri br2nb" href="#admin-new">${I("plus")}New Admin</a>`),
    tabs:br2Tabs(s,[["All",all.length],...["Admin","Account Manager","Campaign manager","Finance"].map(x=>[x,all.filter(a=>a.role===x).length])],"Role"),ph:"Name, email or ID",chips:[["Changed permissions",all.filter(admDiff).length]],flt:"Role",fopts:["Super admin",...Object.keys(ADM_ROLES)],
    none:admEmptyQ(s,"admin matches","Try part of the name, the email or the ID."),row:a=>`data-br2-row="#admin-${a.id}"`,card:a=>admCard("#admin-"+a.id,admAv(a.name),a.name,a.email,a.role,`<small>${admDiffTxt(a)}</small>`),note:`${all.length} sample admins. Names and emails aren’t real.`}); }

/* ---------- 28.3 · new / edit admin (same page) ---------- */
function admFormInit(p,h){ const a=p.id?admOf(p.id):null; return {k:"adm",h,id:p.id||null,err:{},tried:false,role0:a?a.role:"",perm:new Set(a?a.perm:[]),v:{name:a?a.name:"",email:a?a.email:"",pass:"",role:a?a.role:""}}; }
function admCount(f,t){ return admKeys(t).filter(k=>f.perm.has(k)).length; }
function admForm(p){ const f=BR2.form, a=f.id?admOf(f.id):null, ed=!!a;
  if(f.v.role!==f.role0){ f.role0=f.v.role; f.perm=new Set(admRolePerm(f.v.role)); } /* picking a role fills the permissions in and replaces earlier changes (OGBEES-101) */
  const full=admFull(f.v.role), n=admCount(f), diff=f.v.role?admDiff({role:f.v.role,perm:f.perm}):0;
  const sub=!f.v.role?(n?`${n} selected · no role yet`:"Pick a role above to fill these in, or select them one by one."):full?`${f.v.role} always has every permission. It can’t be changed.`:`${n} selected · filled in from ${esc(f.v.role)}${diff?`, ${diff} changed for this person`:""}`;
  const T=ADM_PERM.find(x=>x[0]===ADM.tab), tk=admKeys(ADM.tab), all=tk.every(k=>f.perm.has(k));
  const cb=(id,on,l,mixed)=>`<label class="adm-cb"><input type="checkbox" class="ck" id="${id}" data-adm-p="${esc(l[0])}"${on?" checked":""}${mixed?' data-mixed="1"':""}${full?" disabled":""}><span>${l[1]}</span></label>`;
  return br2Crumb("Admins","admins",ed?a.name:"New admin")+`<div class="br2h"><div><h1>${ed?"Edit admin":"New admin"}</h1><p>Fields with * are required. Pick a role to fill in the permissions, then change any that differ for this person.</p></div></div>
  <form class="br2form" id="admform" novalidate>
    <section class="br2card br2fs"><h2>Details</h2><p class="br2cs">They sign in with this email and password.</p><div class="br2g2">${br2In(f,"name","Name*","e.g. Reem Adly",{req:1})}${br2In(f,"email","Email*","e.g. reem.a@example.com",{req:1,type:"email"})}${br2In(f,"pass",ed?"New password":"Password*",ed?"Leave empty to keep the current one":"At least 8 characters",{req:!ed,type:"password"})}${br2Sel(f,"role","Role*",(a&&a.role==="Super admin"?["Super admin"]:Object.keys(ADM_ROLES)).map(r=>[r,r]),"Choose a role",1)}</div></section>
    <section class="br2card br2fs adm-pc"><h2>Permissions</h2><p class="br2cs" aria-live="polite">${sub}</p>
      <div class="br2tabs adm-pt" role="tablist" aria-label="Permission groups">${ADM_PERM.map(([t])=>`<button type="button" role="tab" aria-selected="${ADM.tab===t}" data-adm-pt="${esc(t)}">${esc(t)}<span class="br2n">${admCount(f,t)}</span></button>`).join("")}</div>
      <div class="adm-all">${cb("adm-p-all",all,["*","Select all in "+esc(ADM.tab)],!all&&tk.some(k=>f.perm.has(k)))}</div>
      <div class="adm-gs">${T[1].map(([g,it],gi)=>`<fieldset class="adm-g"><legend>${esc(g)}</legend><div>${it.map((i,ii)=>{ const k=`${ADM.tab}/${g}/${i}`; return cb(`adm-p-${gi}-${ii}`,f.perm.has(k),[k,i]); }).join("")}</div></fieldset>`).join("")}</div></section>
    <div class="br2ff"><p>${ed?"Changes apply the next time they open a page.":"They can sign in as soon as you save."}</p><div><a class="btn sec" href="#admins">Cancel</a>${ed?`<button type="submit" class="btn pri">${I("check")}Save Changes</button>`:`<button type="submit" class="btn sec" data-adm-save="another">Create &amp; Create Another</button><button type="submit" class="btn pri">${I("plus")}Create Admin</button>`}</div></div></form>`; }
function admSave(mode){ const f=BR2.form, v=f.v, e={}; f.tried=true;
  if(!v.name.trim()) e.name="Add their name"; const em=v.email.trim().toLowerCase();
  if(!em) e.email="Add their email"; else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) e.email="Use a full email address, like name@company.com"; else if(OB_ADMINS.some(a=>a.id!==f.id&&a.email.toLowerCase()===em)) e.email="Another admin already uses this email";
  if(!f.id&&!v.pass) e.pass="Add a password"; else if(v.pass&&v.pass.length<8) e.pass="Use at least 8 characters";
  if(!v.role) e.role="Please select an item in the list."; f.err=e; const ks=Object.keys(e);
  if(ks.length){ render(true); setTimeout(()=>document.getElementById("br2f-"+ks[0])?.focus(),0); yToast("err","Check the highlighted fields",`${ks.length} field${ks.length>1?"s need":" needs"} attention.`); return; }
  const d={name:v.name.trim(),email:em,role:v.role,perm:new Set(f.perm)};
  if(f.id){ Object.assign(admOf(f.id),d); BR2.form=null; location.hash="admins"; yToast("ok","Admin saved",`${d.name} is updated.`); return; }
  const id=br2Slug(d.name,x=>admOf(x)||x==="new"); OB_ADMINS.unshift({id,num:Math.max(...OB_ADMINS.map(a=>a.num))+1,created:"14 Dec 2026",...d}); BR2.form=null;
  if(mode==="another"){ BR2.form=admFormInit({},"admin-new"); ADM.tab="Core"; render(); setTimeout(()=>$("#br2f-name")?.focus(),0); scrollTo(0,0); } else location.hash="admins";
  yToast("ok",`${d.name} is added`,`They can sign in now as ${d.role}.`); }

/* ---------- 29.1 activity logs · 29.2 user activities ---------- */
function admLList(k){ const s="adm"+k, L=k==="l", all=L?ADM_LOGS:ADM_UACT, t=BR2.tab[s], hp=L?"#activity-":"#user-activity-";
  const rows=all.filter(x=>(t==="All"||x.ev===t)&&(BR2.flt[s]==="Any"||x.grp===BR2.flt[s])&&(!BR2.chip[s]||admToday(x))&&admFind(s,`${x.who} ${x.s1} ${x.s2} ${x.ip}`));
  const what={k:"s",l:"What changed",w:L?250:300,f:x=>`<b class="br2b">${esc(x.s1)}</b><small>${esc(x.s2)}</small>`}, when={k:"t",l:"When",f:x=>`<time title="${admDate(x.ts,true)}">${admAgo(x.ts)}</time>`};
  const cols=[{k:"w",l:"Who",w:L?230:270,f:x=>admWho(x.who,x.kind,hp+x.n)},{k:"e",l:"Event",w:L?120:150,f:x=>admPill(x.ev,ADM_EV[x.ev])},what,...(L?[{k:"ip",l:"IP address",w:140,f:x=>x.ip},{k:"b",l:"Browser",w:170,f:x=>esc(x.br)}]:[{k:"d",l:"Description",w:200,f:x=>`Was ${x.ev.toLowerCase()}`}]),when];
  return admList({s,rows,cols,head:L?br2Head("Activity logs","Every change made in the portal and the apps: who did it, when, and from which device.",`<button type="button" class="btn pri br2nb" data-adm-export>${I("download")}Export Activity Logs</button>`):br2Head("User activities","What brand users and creators did in the apps.",""),
    tabs:br2Tabs(s,[["All",all.length],...["Created","Updated","Deleted",...(L?["Logged in"]:[])].map(e=>[e,all.filter(x=>x.ev===e).length])],"Event"),ph:L?"Person, subject or IP":"Person or subject",chips:[["Today",all.filter(admToday).length]],flt:"Who",fopts:L?["Admins","Brand users","Creators"]:["Brand users","Creators"],
    none:admEmptyQ(s,"activity matches",L?"Try a person’s name, a subject such as Address or Campaign, or an IP address.":"Try a person’s name, or a subject such as Address or Brand."),row:x=>`data-br2-row="${hp+x.n}"`,card:x=>admCard(hp+x.n,admAv(x.who),x.s1,`${x.who} · ${x.s2}`,admAgo(x.ts),admPill(x.ev,ADM_EV[x.ev])),note:`${fmt(all.length)} generated records. People, IP addresses and changes aren’t real.`}); }
function admExport(){ const rows=[["Who","Type","Event","Subject","Field","IP address","Browser","Date (UTC)"],...ADM_LOGS.map(x=>[x.who,x.kind,x.ev,x.s1,x.s2,x.ip,x.br,admDate(x.ts,true)])];
  const u=URL.createObjectURL(new Blob(["\ufeff"+rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(",")).join("\r\n")],{type:"text/csv"})), a=document.createElement("a"); a.href=u; a.download="activity-logs-sample.csv"; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),4000);
  yToast("ok","Export started",`${fmt(ADM_LOGS.length)} sample records as a CSV file.`); }

/* ---------- 30.1 · account deletion requests ---------- */
function admDAll(p){ return p&&p.empty?[]:OB_DELREQ.filter(x=>x.id!=="yara"||ADM.wait); }
function admDList(p){ const s="admd", all=admDAll(p), t=BR2.tab[s], c=x=>all.filter(y=>y.st===x).length;
  const head=br2Head("Account deletion requests","Creators who asked to delete their account. Check open work and unpaid money before you delete.",""), tabs=br2Tabs(s,[["All",all.length],["Waiting",c("Waiting")],["Deleted",c("Deleted")],["Kept",c("Kept")]],"Status");
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("user"),"","No deletion requests","When a creator asks to delete their account in the app, the request shows up here with their reason.","")}</section>`;
  const work=x=>x.st==="Waiting"&&x.work, rows=all.filter(x=>(t==="All"||x.st===t)&&(BR2.flt[s]==="Any"||x.reason===BR2.flt[s])&&(!BR2.chip[s]||work(x))&&admFind(s,`${x.name} ${x.phone} ${x.note}`));
  const cols=[{k:"n",l:"Creator",w:240,f:x=>admWho(x.name,x.sub,"#deletion-"+x.id)},{k:"r",l:"Reason",w:270,f:x=>`<b class="br2b">${esc(x.reason)}</b><small>${x.note?`“${esc(x.note)}”`:"No note"}</small>`},{k:"a",l:"Requested",w:130,f:x=>x.at},{k:"s",l:"Status",w:120,f:x=>admPill(x.st,ADM_DS[x.st])},{k:"b",l:"Handled",f:x=>esc(x.by)},
    {k:"act",l:"",w:56,f:(x,i,n)=>admMenu("admd",x.id,x.st==="Waiting"?[["Review","go:deletion-"+x.id],["Keep account","adm:keep-"+x.id],["Delete account…",`go:deletion-${x.id}-delete`,"br2danger"]]:[["View","go:deletion-"+x.id]],i,n)}];
  return admList({s,rows,cols,head,tabs,ph:"Creator, phone or note",chips:[["Has open work",all.filter(work).length]],flt:"Reason",fopts:["Other",ADM_BEES],none:admEmptyQ(s,"request matches","Try the creator’s name or phone number."),row:x=>`data-br2-row="#deletion-${x.id}"`,card:x=>admCard("#deletion-"+x.id,admAv(x.name),x.name,x.reason,x.at,admPill(x.st,ADM_DS[x.st])),note:"these requests are made up. The totals match the dashboard."}); }

/* ---------- 31.1 · creator list requests ---------- */
function admCList(p){ const s="admc", all=p.empty?[]:OB_LISTREQ, t=BR2.tab[s], open=all.filter(admOpen);
  const head=br2Head("Creator list requests","Lists of creators the team asked for. Send each list before its due date.",""), tabs=br2Tabs(s,[["Open",open.length],["Sent",all.filter(x=>x.st==="Sent").length],["Canceled",all.filter(x=>x.st==="Canceled").length],["All",all.length]],"Status");
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("users"),"","No open list requests","When someone on the team needs a list of creators for a campaign, their request shows up here with a due date.","")}</section>`;
  const ch=BR2.chip[s], rows=all.filter(x=>(t==="All"||(t==="Open"?admOpen(x):x.st===t))&&(BR2.flt[s]==="Any"||x.by===BR2.flt[s])&&(!ch||(admOpen(x)&&(ch==="Due this week"?x.week:x.mine)))&&admFind(s,`${x.name} ${admLB(x).name} ${x.by}`));
  const cols=[{k:"n",l:"Request",w:260,f:x=>`<div class="br2who">${br2Logo(admLB(x))}<div><a class="br2nm" href="#creator-list-${x.id}">${esc(x.name)}</a><small>${esc(admLB(x).name)}</small></div></div>`},{k:"c",l:"Creators needed",w:190,f:x=>`<b class="br2b">${x.need} creators</b><small>${esc(x.tier)} · ${esc(x.cat)}</small>`},{k:"b",l:"Requested by",w:160,f:x=>esc(x.by)},{k:"d",l:"Due",w:160,f:admDue},{k:"s",l:"Status",f:x=>admPill(x.st,ADM_LS[x.st])},
    {k:"act",l:"",w:56,f:(x,i,n)=>admMenu("admc",x.id,[["View","go:creator-list-"+x.id],...(x.st==="New"?[["Start","adm:start-"+x.id]]:[]),...(x.st==="In progress"?[["Mark as sent",`go:creator-list-${x.id}-sent`]]:[]),...(admOpen(x)?[["Cancel request…",`go:creator-list-${x.id}-cancel`,"br2danger"]]:[])],i,n)}];
  return admList({s,rows,cols,head,tabs,ph:"Brand, campaign or person",chips:[["Due this week",open.filter(x=>x.week).length],["Assigned to me",open.filter(x=>x.mine).length]],flt:"Requested by",fopts:[...new Set(all.map(x=>x.by))],none:admEmptyQ(s,"request matches","Try the brand, the campaign or who asked for it."),row:x=>`data-br2-row="#creator-list-${x.id}"`,card:x=>admCard("#creator-list-"+x.id,br2Logo(admLB(x),"lg"),x.name,`${x.need} creators · ${x.tier}`,admDue(x),admPill(x.st,ADM_LS[x.st])),note:"these requests are made up. The open and due counts match the dashboard."}); }

/* ---------- side sheets: 28.4 · 29.3 · 30.3 · 31.2 ---------- */
function admSheet(p){ let t="",sub="",link="",q=[],foot="";
  if(p.k==="a"){ const a=admOf(p.id); t=a.name; sub=`#${a.num} · ${a.role}`; q=[["Email",a.email],["Role",a.role+(admDiff(a)?` · ${admDiff(a)} permission${admDiff(a)>1?"s":""} changed for this person`:"")],...ADM_PERM.map(([g])=>[g,`${admCount(a,g)} of ${admKeys(g).length} permissions`]),["Created",a.created]];
    foot=`${a.me?"":`<a class="btn sec" href="#admin-${a.id}-loginas">Log In As</a>`}<a class="btn sec" href="#admin-${a.id}-edit">Edit Admin</a>`; }
  if(p.k==="l"||p.k==="u"){ const x=(p.k==="l"?ADM_LOGS:ADM_UACT)[p.id-1]; t=x.ev==="Logged in"?"Signed in":`${x.s1.split(" · ")[0]} ${x.ev.toLowerCase()}`; sub=admAgo(x.ts); q=[["Who",`${x.who} · ${x.kind}`],...(x.ev==="Logged in"?[]:[["What",x.s1]]),...x.ch.map(([f,a,b])=>[f,`${a} → ${b}`]),...(p.k==="l"?[["IP address",x.ip],["Browser",x.br]]:[]),["Date",admDate(x.ts,true)]];
    foot=`<button type="button" class="btn sec" data-adm-close>Close</button>`; }
  if(p.k==="d"){ const x=OB_DELREQ.find(y=>y.id===p.id), w=x.st==="Waiting"; t=`${x.name}’s request`; q=[["Requested",x.at],["Reason for leaving",x.reason],["Their note",x.note||"No note"],...(w?[["Open work",x.work||"None"],["Not paid yet",x.due||"Nothing"],["Phone",x.phone]]:[["Result",x.st==="Kept"?"Account kept":"Account deleted"],["Handled",x.by]])];
    foot=w?`<button type="button" class="btn sec" data-adm-act="keep-${x.id}">Keep Account</button><a class="btn sec adm-red" href="#deletion-${x.id}-delete">Delete Account…</a>`:`<button type="button" class="btn sec" data-adm-close>Close</button>`; }
  if(p.k==="c"){ const x=OB_LISTREQ.find(y=>y.id===p.id), b=admLB(x); t=`${x.name} · ${b.name}`; if(br2Resolves("campaign-"+x.id)) link=`<a class="cnc-more" href="#campaign-${x.id}">View campaign${I("chevron-right")}</a>`;
    q=[["Status",x.st],["Creators needed",`${x.need} creators · ${x.got} picked`],["Tier",x.tier],["Interests",x.int],["Location",x.loc],...(x.note?[["Note",x.note]]:[]),["Requested by",x.by],["Due",admDue(x)]];
    foot=admOpen(x)?`<a class="btn sec" href="#creator-list-${x.id}-cancel">Cancel Request</a>${x.st==="New"?`<button type="button" class="btn pri" data-adm-act="start-${x.id}">Start</button>`:`<a class="btn sec" href="#creators">Find Creators</a><a class="btn pri" href="#creator-list-${x.id}-sent">${I("circle-check")}Mark As Sent</a>`}`:`<button type="button" class="btn sec" data-adm-close>Close</button>`; }
  return `<div class="cnc-scrim" data-adm-close></div><aside class="cnc-sheet adm-sh" role="dialog" aria-modal="true" aria-labelledby="admShT"><header class="cnc-shh"><div class="adm-sht"><h2 id="admShT" tabindex="-1">${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:""}</div>${link}<button type="button" class="cnc-x" data-adm-close aria-label="Close">${I("x")}</button></header><div class="cnc-shb"><dl class="cnc-qa">${q.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div><footer class="cnc-shf">${foot}</footer></aside>`; }

/* ---------- dialogs: 28.5 · 28.6 · 30.4 · 31.3 ---------- */
function admDlg(p){ const no=t=>`<button type="button" class="btn sec" data-mclose>${t}</button>`, go=(c,t,ic)=>`<button type="button" class="btn ${c}" data-adm-do="${p.dlg}">${ic?I(ic):""}${t}</button>`; let h="";
  if(p.k==="a"){ const a=admOf(p.id); if(a.me){ location.hash="admins"; return; } const card=br2DCard(admAv(a.name),esc(a.name),`${esc(a.role)} · ${esc(a.email)}`);
    h=p.dlg==="loginas"?br2DlgHtml(I("logout"),"a",`Log in as ${esc(a.name)}?`,"You’ll see the portal exactly as they do. You can return to your account later.",card,no("Cancel")+go("pri","Confirm")):br2DlgHtml(I("br2-trash"),"r",`Delete ${esc(a.name)}?`,"They lose access to the portal right away. This can’t be undone.",card,no("Cancel")+go("ylred","Delete admin")); }
  if(p.k==="d"){ const x=OB_DELREQ.find(y=>y.id===p.id); if(x.st!=="Waiting"){ location.hash="deletion-"+x.id; return; } h=br2DlgHtml(I("br2-trash"),"r",`Delete ${esc(x.name)}’s account?`,"Their profile, projects and earnings history are removed for good. This can’t be undone.",br2DCard(admAv(x.name),esc(x.name),`${x.short||"No open work"} · ${x.due?x.due+" not paid yet":"nothing left to pay"}`),no("Cancel")+go("ylred","Delete account")); }
  if(p.k==="c"){ const x=OB_LISTREQ.find(y=>y.id===p.id), b=admLB(x); if(!admOpen(x)){ location.hash="creator-list-"+x.id; return; } const card=br2DCard(br2Logo(b),`${esc(x.name)} · ${esc(b.name)}`,`${x.got} of ${x.need} creators picked · due ${x.due.replace(/ 20\d\d$/,"")}`);
    h=p.dlg==="listsent"?br2DlgHtml(I("circle-check"),"g","Mark this list as sent?",`${esc(x.by)} is told the list is ready. The request moves to Sent.${x.got<x.need?` Only ${x.got} of ${x.need} creators are picked so far.`:""}`,card,no("Cancel")+go("pri","Mark As Sent")):br2DlgHtml(I("br2-hex"),"a","Cancel this request?",`${esc(x.by)} is told that no list is coming. The request moves to Canceled.`,card,no("Keep Request")+go("ylred","Cancel request")); }
  xModal("br2dlg",h); M.dataset.br2=""; M.dataset.adm=location.hash; $("#xdT",M).focus(); }
M.addEventListener("close",()=>{ const h=M.dataset.adm; if(!h) return; delete M.dataset.adm; if(location.hash===h) admClose(); });
M.addEventListener("click",e=>{ const b=e.target.closest("[data-adm-do]"); if(!b||!M.dataset.adm) return; const p=admParse(M.dataset.adm.slice(1)), a=b.dataset.admDo; delete M.dataset.adm; M.close(); admDo(a,p.id); location.hash=a==="loginas"?"overview":admBack(p); });
function admDo(a,id){
  if(a==="loginas"){ const x=admOf(id); ADM.as=x; yToast("ok",`You’re logged in as ${x.name}`,"Use the bar at the top to return to your account."); return; }
  if(a==="delete"){ const x=admOf(id); OB_ADMINS.splice(OB_ADMINS.indexOf(x),1); yToast("ok",`${x.name} is deleted`,"They can’t sign in anymore."); return; }
  if(a==="deldo"||a==="keep"){ const x=OB_DELREQ.find(y=>y.id===id); x.st=a==="keep"?"Kept":"Deleted"; x.by="14 Dec · Gamal Admin"; yToast("ok",a==="keep"?`${x.name}’s account is kept`:`${x.name}’s account is deleted`,a==="keep"?"Nothing changes for them.":"The request moved to Deleted."); return; }
  const x=OB_LISTREQ.find(y=>y.id===id); if(!x) return;
  if(a==="start"){ x.st="In progress"; x.mine=true; yToast("ok",`You started ${x.name}`,"It’s assigned to you."); }
  if(a==="listsent"){ x.st="Sent"; yToast("ok","List marked as sent",`${x.by} is told it’s ready.`); }
  if(a==="listcancel"){ x.st="Canceled"; yToast("ok","Request canceled",`${x.by} is told that no list is coming.`); } }

/* ---------- logged in as someone else: bar on every page ---------- */
const admOffBar=offBar;
offBar=function(){ const a=ADM.as, b=$(".usr");
  if(a&&b){ if(!roleShell.orig) roleShell.orig=b.innerHTML; b.innerHTML=`<span class="yav yini yusr">${br2Ini(a.name)}</span><span class="l"><b>${esc(a.name)}</b><small>${esc(a.role)}</small></span>${I("chevron-down")}`; b.dataset.rs="adm"; b.setAttribute("aria-label",`Account: ${a.name}, ${a.role} (sample)`); }
  return (a?`<div class="yoff adm-as" role="status">${I("user")}<span>You’re logged in as <b>${esc(a.name)}</b> (${esc(a.role)}).</span><button type="button" class="sb s sm" data-adm-return>Return To My Account</button></div>`:"")+admOffBar(); };

/* ---------- events ---------- */
document.addEventListener("click",e=>{ const t=e.target.closest("[data-adm-return],[data-adm-close],[data-adm-act],[data-adm-pt],[data-adm-export],[data-br2-act]"); 
  if(!t){ const r=e.target.closest("[data-adm-k] [data-br2-row], [data-adm-k] a.br2gc"); if(r) ADM.ret=r.matches("a")?`a.br2gc[href="${r.getAttribute("href")}"]`:`[data-br2-row="${r.dataset.br2Row}"] a.br2nm`; return; }
  const d=t.dataset;
  if(d.admReturn!==undefined){ ADM.as=null; location.hash="admins"; render(); yToast("ok","You’re back in your account","Gamal Admin · Super admin"); return; }
  if(d.br2Act){ const m=d.br2Act.match(/^(?:go:(?:admin|deletion|creator-list)-|adm:)/); if(!m) return; const pop=t.closest(".br2pw")?.querySelector("[data-br2-pop]"); if(pop) ADM.ret=`[data-br2-pop="${pop.dataset.br2Pop}"]`;
    if(d.br2Act.startsWith("adm:")){ const [a,id]=d.br2Act.slice(4).split(/-(.+)/); BR2.pop=null; admDo(a,id); render(); } return; }
  if(d.admClose!==undefined){ admClose(); return; }
  if(d.admAct){ const [a,id]=d.admAct.split(/-(.+)/); admDo(a,id); if(a==="start") render(); else admClose(); return; }
  if(d.admPt){ ADM.tab=d.admPt; render(); $(`[data-adm-pt="${CSS.escape(d.admPt)}"]`)?.focus(); return; }
  if(d.admExport!==undefined) admExport(); });
document.addEventListener("change",e=>{ const k=e.target.dataset&&e.target.dataset.admP, f=BR2.form; if(!k||!f||f.k!=="adm") return; const on=e.target.checked; (k==="*"?admKeys(ADM.tab):[k]).forEach(x=>on?f.perm.add(x):f.perm.delete(x)); render(true); });
document.addEventListener("submit",e=>{ if(e.target.id!=="admform") return; e.preventDefault(); admSave(e.submitter&&e.submitter.dataset.admSave); });
document.addEventListener("keydown",e=>{ const p=ADM.cur; if(!p||!admParse(location.hash.slice(1))||M.open) return;
  if(p.sheet){ const sh=$(".adm-sh"); if(!sh) return; if(e.key==="Escape"){ e.preventDefault(); admClose(); return; }
    if(e.key==="Tab"){ const f=[...sh.querySelectorAll("a[href],button:not([disabled])")]; if(!f.length) return; if(!sh.contains(document.activeElement)){ e.preventDefault(); f[0].focus(); } else if(e.shiftKey&&(document.activeElement===f[0]||document.activeElement.id==="admShT")){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey&&document.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus(); } } return; }
  if((e.key==="ArrowRight"||e.key==="ArrowLeft")&&e.target.closest&&e.target.closest(".adm [role=tablist],.adm-pt")){ const L=[...e.target.closest("[role=tablist]").querySelectorAll("[role=tab]")], i=L.indexOf(e.target); if(i<0) return; e.preventDefault(); L[(i+(e.key==="ArrowRight"?1:-1)+L.length)%L.length].click(); setTimeout(()=>$('.adm [role=tab][aria-selected=true],.adm-pt [aria-selected=true]')?.focus(),0); } });
