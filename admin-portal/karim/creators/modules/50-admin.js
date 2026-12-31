/* =====================================================================
   50 · Admins, Activity & Requests (prefix adm) · OGBEES-264, 56, 57, 59, 101
   Figma page: "Admin Portal: Admins, Activity & Requests"
   28 #admins · #admin-new · #admin-<id>[-edit|-loginas|-delete]
   29 #activity-logs[-noresults] · #activity-<n> · #user-activities · #user-activity-<n>
   30 #deletion-requests[-waiting|-empty] · #deletion-<id>                 (OGBEES-60, OS8.6)
   31 #creator-lists[-due|-empty] · #creator-list-<id>[-sent|-cancel]      (proposal, no ticket)
   Reuses the Brands list framework (br2Head, br2Tabs, br2Toolbar, br2Table,
   br2Pager, br2Menu, br2Empty, br2In, br2Sel, br2DlgHtml, BR2 state and its
   events) and the concept request side sheet styles (.cnc-sheet).
   SAMPLE DATA ONLY: every name, email, IP and number is sample data.
   ===================================================================== */

/* ---------- 28 · permissions and roles ---------- */
const ADM_STD=["View","Create","Edit","Delete","Delete for good","Restore"];
const ADM_PERM=[
  ["Core",[["Dashboard",["View"]],["Admins",["View","Create","Edit","Delete","Log in as"]],["Roles",["View","Create","Edit","Delete"]],["Activity",["View"]],["User sessions",["View","Sign out","Sign out anyone"]],["Settings",["View","Edit"]]]],
  ["Brands & campaigns",["Brands","Brand branches","Brand collections","Campaigns","Concepts","Concept applications"].map(g=>[g,ADM_STD])],
  ["Catalog",["Categories","Products","Countries","Interests","Places and moods","Roles to play","Equipment","Tiers"].map(g=>[g,ADM_STD])],
  ["Creators",[["Creators",["View","Create","Edit","Delete","Import","Accept","Reject","Suspend","Activate"]],["Creator tags",ADM_STD],["Status requests",["View","Create","Approve","Reject"]],["Performance records",["View","Edit"]],["Account deletion requests",["View","Create","Edit","Delete"]]]],
  ["Content",["FAQs","Static pages","Onboardings","Leave reasons","Governance tags"].map(g=>[g,ADM_STD])]];
const admKeys=t=>ADM_PERM.filter(x=>!t||x[0]===t).flatMap(([a,gs])=>gs.flatMap(([g,it])=>it.map(i=>`${a}/${g}/${i}`)));
const admPick=f=>admKeys().filter(k=>{ const [t,g,i]=k.split("/"); return f(t,g,i); });
const ADM_ROLES={
  "Super admin":admKeys(),
  "Admin":admKeys(),
  "Account Manager":admPick((t,g,i)=>t==="Core"?i==="View"&&g!=="Settings"&&g!=="Roles":t==="Brands & campaigns"?["View","Create","Edit"].includes(i):t==="Creators"?(g==="Creators"?["View","Edit","Accept","Reject"].includes(i):g==="Status requests"?["View","Create"].includes(i):i==="View"):i==="View"),
  "Campaign manager":admPick((t,g,i)=>t==="Core"?g==="Dashboard":t==="Brands & campaigns"?i!=="Delete for good":i==="View"),
  "Finance":admPick((t,g,i)=>i==="View"&&(g==="Dashboard"||t==="Brands & campaigns"||t==="Creators")),
  "Content editor":admPick((t,g,i)=>t==="Content"?i!=="Delete for good":g==="Dashboard")};
/* an admin can have several roles (live portal): they get everything any of their roles allows */
const admRolePerm=r=>{ const l=[].concat(r||[]); return l.includes("Super admin")?admKeys():l.length===1?(ADM_ROLES[l[0]]||[]):[...new Set(l.flatMap(x=>ADM_ROLES[x]||[]))]; };
const ADM_MORE={tarek:["Campaign manager","Support agent"],farah:["Account Manager","Content editor"],yasmin:[]}, ADM_SEEN=[3,74,20,.8,2.4,30,55,96,120,150,310,28,70,210,1490,null]; /* hours since they last used the portal */
var OB_ADMINS=[["gamal",1,"Gamal Admin","Super admin","12 Jan 2026"],["karim",4,"Karim Samy","Admin","2 Feb 2026"],["laila",7,"Laila Hassan","Admin","18 Mar 2026"],["mariam",9,"Mariam Fouad","Account Manager","5 Apr 2026"],
  ["omar",11,"Omar Nabil","Account Manager","5 Apr 2026",["Brands & campaigns/Campaigns/Delete","Creators/Creators/Import"]],["salma",12,"Salma Adel","Account Manager","21 Apr 2026"],["youssef",15,"Youssef Ali","Account Manager","9 Jun 2026"],["nada",18,"Nada Samy","Account Manager","30 Jul 2026",["Catalog/Products/Create"]],
  ["ahmed",19,"Ahmed Lotfy","Account Manager","12 Aug 2026"],["farah",21,"Farah Essam","Account Manager","1 Sep 2026"],["hana",22,"Hana Samir","Account Manager","1 Sep 2026"],["tarek",24,"Tarek Zaki","Campaign manager","20 Sep 2026",["Creators/Creators/Accept"]],["maha",25,"Maha Nour","Campaign manager","4 Oct 2026"],
  ["sherif",27,"Sherif Adel","Finance","11 Oct 2026"],["dalia",28,"Dalia Hany","Finance","2 Nov 2026"],["yasmin",30,"Yasmin Raouf","Content editor","19 Nov 2026"]
].map(([id,num,name,role,created,flip],i)=>{ const w=name.toLowerCase().split(" "); return admMk({id,num,name,email:(id==="gamal"?"gamal":w[0]+"."+w[1][0])+"@example.com",roles:ADM_MORE[id]||[role],flip,created,seen:ADM_SEEN[i],perm:new Set(),me:id==="gamal",st:id==="yasmin"?"Invited":"Active"}); });
/* deleted admins stay here for 30 days, then they are removed for good */
var ADM_DEL=[["reem",13,"Reem Lotfy","Account Manager","3 May 2026",11,"Gamal Admin"],["hossam",17,"Hossam Adly","Finance","22 Jul 2026",21,"Karim Samy"],["ziad",23,"Ziad Magdy","Campaign manager","8 Sep 2026",29,"Gamal Admin"]].map(([id,num,name,role,created,ago,by])=>admMk({id,num,name,email:name.toLowerCase().split(" ").map((w,i)=>i?w[0]:w).join(".")+"@example.com",roles:[role],created,seen:ago*24+5,perm:new Set(),st:"Deleted",del:Date.UTC(2026,11,14,14,0)-ago*864e5,by}));
function admMk(a){ return Object.defineProperty(a,"role",{get(){ return this.roles.join(", ")||"No role"; }}); }
function admFill(){ [...OB_ADMINS,...ADM_DEL].forEach(a=>{ const p=new Set(admRolePerm(a.roles)); (a.flip||[]).forEach(k=>p.has(k)?p.delete(k):p.add(k)); a.perm=p; }); } /* 60-settings.js runs it again once all roles exist */
 admFill();
const admOf=id=>OB_ADMINS.find(a=>a.id===id)||ADM_DEL.find(a=>a.id===id);
const admLeft=a=>Math.max(1,Math.ceil((a.del+30*ADM_DAY-ADM_NOW)/ADM_DAY)), admSup=()=>OB_ADMINS.filter(a=>a.roles.includes("Super admin")&&a.st==="Active");
/* "Brands & campaigns/Campaigns/Edit" → "Edit campaigns" */
const ADM_1={Admins:"admin",Roles:"role",Campaigns:"campaign",Brands:"brand",Concepts:"concept",Creators:"creator",Products:"product",Countries:"country"};
const admPl=k=>{ const [,g,i]=k.split("/"), n=g==="Activity"?"activity":(ADM_1[g]||g.toLowerCase()); return i==="Delete for good"?`Delete ${n} for good`:i==="Log in as"?"Log in as admin":i==="Sign out anyone"?"Sign out anyone":i==="Sign out"?"Sign out own sessions":`${i} ${n}`; };
function admDiff(a){ const r=new Set(admRolePerm(a.roles)); let n=0; admKeys().forEach(k=>{ if(r.has(k)!==a.perm.has(k)) n++; }); return n; }
const admFull=r=>[].concat(r||[]).some(x=>x==="Super admin"||x==="Admin");
const admDiffTxt=a=>{ const n=admDiff(a); return admFull(a.roles)?"All permissions":!a.roles.length?`${a.perm.size||"No"} permission${a.perm.size===1?"":"s"}`:n?`${n} permission${n>1?"s":""} changed`:a.roles.length>1?"Same as the roles":"Same as the role"; };

/* ---------- 29 · logs: fixed latest rows (same events as the dashboard) + generated history ---------- */
const ADM_NOW=Date.UTC(2026,11,14,14,0);
const ADM_WHO={gamal:["Gamal Admin","Super admin","Admins","197.48.6.21","Chrome · Windows"],karim:["Karim Samy","Admin","Admins","41.236.18.4","Chrome · macOS"],mariam:["Mariam Fouad","Account Manager","Admins","102.44.17.3","Chrome · macOS"],omar:["Omar Nabil","Account Manager","Admins","41.236.55.10","Edge · Windows"],salma:["Salma Adel","Account Manager","Admins","156.193.70.12","Safari · macOS"],
  test:["Laila Mounir","App user","Creators","41.33.120.8","Safari · iOS"],mohamed:["Tarek Zidan","Creator","Creators","156.204.9.77","OGBees app · iOS"],aya:["Aya Mahmoud","Creator","Creators","105.33.8.61","OGBees app · Android"],hana:["Hana Mostafa","Brand user","Brand users","197.35.2.40","Chrome · Windows"],omars:["Omar Saleh","Brand user","Brand users","41.130.9.14","Safari · macOS"]};
function admLogRow(n,w,ev,s1,s2,ts,ch){ const x=ADM_WHO[w]; return {n,w,who:x[0],kind:x[1],grp:x[2],ip:x[3],br:x[4],ev,s1,s2,ts,ch:ch||[],ln:admLn(ev,s1,s2),sid:1000+[...(s1.includes(" · ")?s1:s1+x[0])].reduce((a,c)=>(a*31+c.charCodeAt(0))%900,7)}; }
const ADM_LN=["Finance","Campaigns","Brands","Creators","Users","Access"];
function admLn(ev,a,b){ return ev==="Logged in"?"Access":b==="Budget"?"Finance":/^(Campaign|Concept)/.test(a)?"Campaigns":/^(Brand|Branch|Product)/.test(a)?"Brands":/^Creator/.test(a)?"Creators":"Users"; }
const admDesc=x=>{ if(x.ev==="Logged in") return "Signed in to the portal"; const [f,a,b]=x.ch[0]||[x.s2,"",""], l=f.toLowerCase(); return x.ev==="Created"?`Added ${l}: ${b}`:x.ev==="Deleted"?`Removed ${l}: ${a}`:`Changed ${x.ch.map(c=>c[0].toLowerCase()).join(" and ")}${x.ch.length===1?` from ${a} to ${b}`:""}`; };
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
const ADM_UACT=[...ADM_LOGS.filter(x=>x.grp==="Admins"&&x.ev!=="Logged in").slice(0,240),...admFix([ADM_TST,...ADM_ADDR,["hana","Updated","Brand · Raw African","Primary contact",26,[["Primary contact","Empty","Hana Mostafa"]]],["omars","Created","Branch · Zamalek","Breadfast",49,[["Branch","—","Zamalek"]]]],1),
  ...admGen(21,8,ADM_NOW-52*ADM_H,{Created:211,Updated:284,Deleted:44},["test","mohamed","aya","hana","omars"],8)].sort((a,b)=>b.ts-a.ts).map((x,i)=>({...x,n:i+1})); /* admins and app users in one timeline */
const ADM_MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function admDate(ts,full){ const d=new Date(ts); return `${d.getUTCDate()} ${ADM_MO[d.getUTCMonth()]} ${d.getUTCFullYear()}${full?`, ${String(d.getUTCHours()).padStart(2,"0")}:${String(d.getUTCMinutes()).padStart(2,"0")}`:""}`; }
function admAgo(ts){ const h=(ADM_NOW-ts)/ADM_H; return h<24?`${Math.max(1,Math.round(h))} hour${Math.round(h)>1?"s":""} ago`:h<38?"Yesterday":admDate(ts); }
const admDT=ts=>`<span class="adm-nw">${admDate(ts)}</span><small>${admDate(ts,true).split(", ")[1]}</small>`;
const admToday=x=>admDate(x.ts)===admDate(ADM_NOW);

/* ---------- 30 · deletion requests (OGBEES-60, OS8.6: a read-only tracker; the account is removed for good 30 days after the request) ---------- */
const ADM_BEES="I’m not getting selected for bees", ADM_DAY=864e5;
var OB_DELREQ=[["yara",47,"Yara Helmy",["Other"],[2026,11,14,9,40],0],["rana",44,"Rana Ashraf",["Other"],[2026,11,2,11,5],4],["tamer",41,"Tamer Kamal",["Other"],[2026,10,24,16,22],2],["dina",38,"Dina Magdy",["Other"],[2026,10,11,13,48],6],["aly",33,"Aly Sherif",[ADM_BEES],[2026,9,30,19,10],3],["nesma",29,"Nesma Fathy",["Other"],[2026,9,8,10,31],5],["hazem",24,"Hazem Badr",["Other"],[2026,8,19,12,2],3]
].map(([id,num,name,why,c,min],i)=>{ const ts=Date.UTC(...c); return {id,num,name,why,phone:`+20 100 000 00${String(11+i*7)}`,st:min?"Processed":"Pending",ts,proc:min?ts+min*6e4:0,perm:ts+30*ADM_DAY}; });

/* ---------- 31 · creator list requests (7 open, 3 due this week: same numbers as the dashboard) ---------- */
var OB_LISTREQ=[["winter-glow","Winter glow","raw-african",12,12,"Tier 2–3","Skincare","Mariam Fouad","15 Dec 2026","In progress",{mine:true,week:true,int:"Skincare, Beauty",loc:"Cairo, Giza",note:"Prefer creators who post reels every week"}],["reno12-launch","Reno12 launch","oppo",6,0,"Tier 3","Tech","Youssef Ali","16 Dec 2026","New",{week:true}],["summer-cups","Summer cups","juhayna",10,4,"Tier 1–2","Food","Salma Adel","17 Dec 2026","In progress",{mine:true,week:true}],
  ["20-minute-delivery","20-minute delivery","rabbit",8,0,"Tier 1–2","Lifestyle","Mariam Fouad","21 Dec 2026","New"],["ramadan-menu","Ramadan menu","breadfast",15,0,"Tier 1–3","Food","Omar Nabil","23 Dec 2026","New"],["yellow-friday","Yellow Friday recap","noon",5,0,"Tier 3","Fashion","Nada Samy","28 Dec 2026","New"],["spring-home","Spring home","homzmart",9,0,"Tier 2","Home","Omar Nabil","4 Jan 2027","New"],
  ...[["Morning run","breadfast",8,"Tier 1–2","Fitness","Omar Nabil","10 Dec 2026"],["Eid outfits","cottonil",6,"Tier 2","Fashion","Nada Samy","8 Dec 2026"],["Black soap","raw-african",5,"Tier 1–2","Skincare","Mariam Fouad","3 Dec 2026"],["Snack box","rabbit",10,"Tier 1","Food","Mariam Fouad","1 Dec 2026"],["Reno11 stories","oppo",4,"Tier 3","Tech","Youssef Ali","26 Nov 2026"],["Yellow Friday","noon",12,"Tier 2–3","Fashion","Nada Samy","20 Nov 2026"],["School lunches","juhayna",7,"Tier 1–2","Kids","Salma Adel","12 Nov 2026"],["Coffee corner","breadfast",6,"Tier 1–2","Food","Omar Nabil","5 Nov 2026"],["Small spaces","homzmart",5,"Tier 2","Home","Omar Nabil","29 Oct 2026"],["Shea butter","raw-african",8,"Tier 1–3","Beauty","Mariam Fouad","18 Oct 2026"],["Late night orders","rabbit",9,"Tier 1","Lifestyle","Mariam Fouad","7 Oct 2026"]].map(x=>[br2Ini(x[0]).toLowerCase()+x[6].replace(/\W/g,"").toLowerCase(),x[0],x[1],x[2],x[2],x[3],x[4],x[5],x[6],"Sent"]),
  ["summer-skin-2","Summer skin 2","raw-african",10,0,"Tier 1–2","Skincare","Mariam Fouad","2 Nov 2026","Canceled"]
].map(([id,name,brand,need,got,tier,cat,by,due,st,o],i)=>({num:41-i,id,name,brand,need,got,tier,cat,by,due,st,int:cat,loc:"Cairo",note:"",...(o||{})}));
const admLB=x=>br2B(x.brand)||{name:x.brand==="juhayna"?"Juhayna":x.brand,tone:"b",logo:x.brand==="juhayna"?"assets/brand-juhayna.png":null};
const admOpen=x=>x.st==="New"||x.st==="In progress";
const admDueTs=x=>Date.parse(x.due+" UTC"), admIn=x=>{ const n=Math.round((admDueTs(x)-Date.UTC(2026,11,14))/ADM_DAY); return n>1?`in ${n} days`:n===1?"Tomorrow":n===0?"Today":lxN(-n,"day")+" ago"; };
const admDue=x=>x.due==="15 Dec 2026"&&admOpen(x)?"Tomorrow, 15 Dec":x.due;

/* ---------- state (list state lives in BR2, one key per list) ---------- */
const ADM={wait:false,tab:"Core",cur:null,last:null,base:{},ret:null,as:null,drop:null};
[["a","All"],["l","All"],["u","All"],["d","All"],["c","Open"]].forEach(([k,t])=>{ const s="adm"+k; BR2.tab[s]=t; BR2.q[s]=""; BR2.chip[s]=null; BR2.flt[s]="Any"; BR2.hide[s]=[]; BR2.view[s]="list"; BR2.per[s]=10; BR2.page[s]=0; });
BR2.tabDef={admc:"Open"}; BR2.flt.admu="Admins"; BR2.hide.adma=["la"]; BR2.hide.adml=["d"]; /* User activities opens on admins, like the live portal */

/* ---------- routing ---------- */
const ADM_X=[]; /* 60-settings.js adds parsers here: h => {r,k,g,x:{init,form,list,sheet,dlg,do},...} | null */
function admParse(h){ let m;
  if(h==="admins") return {r:"admins",k:"a"};
  if(h==="admin-new") return {r:"admins",k:"a",v:"form"};
  if((m=h.match(/^admin-([a-z0-9-]+?)(?:-(edit|loginas|delete|purge|signout))?$/))&&admOf(m[1])&&!(admOf(m[1]).st==="Deleted"&&/edit|loginas|signout|delete/.test(m[2]||""))) return {r:"admins",k:"a",id:m[1],v:m[2]==="edit"?"form":"list",dlg:m[2]&&m[2]!=="edit"?m[2]:null,sheet:!m[2]};
  if(h==="activity-logs"||h==="activity-logs-noresults") return {r:"activity-logs",k:"l",nores:h!=="activity-logs"};
  if((m=h.match(/^activity-(\d+)(-timeline)?$/))&&ADM_LOGS[m[1]-1]) return {r:"activity-logs",k:"l",id:+m[1],sheet:true,tl:!!m[2]};
  if(h==="user-activities") return {r:"user-activities",k:"u"};
  if((m=h.match(/^user-activity-(\d+)$/))&&ADM_UACT[m[1]-1]) return {r:"user-activities",k:"u",id:+m[1],sheet:true};
  if((m=h.match(/^deletion-requests(-waiting|-empty)?$/))) return {r:"deletion-requests",k:"d",wait:m[1]==="-waiting",empty:m[1]==="-empty"};
  if((m=h.match(/^deletion-([a-z]+)(-delete)?$/))&&OB_DELREQ.some(x=>x.id===m[1])) return {r:"deletion-requests",k:"d",id:m[1],dlg:m[2]?"reqdel":null,sheet:!m[2],wait:m[1]==="yara"};
  if((m=h.match(/^creator-lists(-due|-empty)?$/))) return {r:"creator-lists",k:"c",due:m[1]==="-due",empty:m[1]==="-empty"};
  if((m=h.match(/^creator-list-([a-z0-9-]+?)(?:-(sent|cancel))?$/))&&OB_LISTREQ.some(x=>x.id===m[1])) return {r:"creator-lists",k:"c",id:m[1],dlg:m[2]?"list"+m[2]:null,sheet:!m[2]};
  for(const f of ADM_X){ const p=f(h); if(p) return p; }
  return null; }
MODROUTES.push(h=>{ const p=admParse(h); return p?{r:p.r}:null; });
["admins","activity-logs","user-activities","deletion-requests","creator-lists"].forEach(r=>{ MODNAV[r]=r; routes[r]=admView; });
MODNAV["creator-lists"]="brands"; BR2_HOST.push(h=>!!admParse(h));

function admView(){
  const h=location.hash.slice(1), p=admParse(h)||{r:"admins",k:"a"};
  if(ADM.last!==h){ /* entering a route */
    BR2.pop=null; const s=p.x?({"set-r":"set-roles","set-u":"set-sessions"}[p.k]||p.k):"adm"+p.k; if(BR2.sel[s]&&(!ADM.last||(admParse(ADM.last)||{}).r!==p.r)) BR2.sel[s].clear();
    if(p.nores){ BR2.flt[s]="Any"; BR2.q[s]=p.q||"invoice"; BR2.tab[s]="All"; BR2.chip[s]=null; }
    if(p.due){ BR2.tab[s]="Due this week"; BR2.q[s]=""; BR2.flt[s]="Any"; BR2.chip[s]=null; }
    if(p.wait) ADM.wait=true;
    if(p.v==="form"&&admCan(p.r,"View")&&(p.k==="set-p"||admCan(p.r,p.id?"Edit":"Create"))){ if(!BR2.form||BR2.form.h!==h){ BR2.form=p.x?p.x.init(p,h):admFormInit(p,h); BR2.form.s0=fsSnap(BR2.form); ADM.tab="Core"; ADM.open=null; ADM.focusF=true; } } else if(BR2.form&&BR2.form.k==="adm") BR2.form=null;
    if(!p.id&&p.v!=="form") ADM.base[p.k]=h;
    ADM.last=h; ADM.focus=p.sheet; if(p.view){ ADM.focusF=true; ADM.tab="Core"; ADM.open=null; } }
  ADM.cur=p; setTimeout(admAfter,0);
  BR2.tot=0; if(!admCan(p.r,"View")) return fsNoAcc(p.r);
  if(p.v==="form"&&BR2.form&&BR2.form.h===h) return lxFsN(p.x?p.x.form(p):admForm(p),BR2.tot);
  if(p.v==="form") setTimeout(()=>{ if(location.hash.slice(1)===h) location.hash=p.r; },0); /* no right to open this form */
  return lxFsN(p.x?p.x.list(p):({a:admAList,l:()=>admLList("l"),u:()=>admLList("u"),d:admDList,c:admCList})[p.k](p),BR2.tot)+(p.view?p.x.view(p):p.sheet?admSheet(p):"");
}
const admBack=p=>ADM.base[p.k]||p.r;
/* leave a sheet or dialog: go back to the list it was opened from, without scrolling to the top */
function admClose(){ const p=ADM.cur, y=scrollY, id=p&&p.id; if(!p) return; location.hash=admBack(p);
  setTimeout(()=>{ scrollTo(0,y); const r=ADM.ret&&document.querySelector(ADM.ret); r&&r.focus({preventScroll:true}); },30); }
function admAfter(){ const p=ADM.cur; if(!p||!admParse(location.hash.slice(1))) return;
  document.querySelectorAll(".adm .ck,.adm-pc .ck").forEach(x=>{ x.indeterminate=x.dataset.mixed==="1"; });
  const g=document.querySelector(`.ngp[data-ng="${p.g||(p.r==="creator-lists"?"brands":"admin")}"]`); if(g&&!g.classList.contains("open")){ g.classList.add("open"); g.querySelector(".ngh")?.setAttribute("aria-expanded","true"); }
  if(ADM.navr!==p.r){ ADM.navr=p.r; const a=document.querySelector('.nvs .ri[aria-current="page"]'), n=a&&a.closest(".nvs"); if(n){ const A=a.getBoundingClientRect(), N=n.getBoundingClientRect(); if(A.bottom>N.bottom) n.scrollTop+=A.bottom-N.bottom+16; else if(A.top<N.top) n.scrollTop-=N.top-A.top+16; } } /* keep the highlighted sidebar item in view */
  document.body.style.overflow=p.sheet||p.view?"hidden":""; if(!admCan(p.r,"View")) return;
  if(ADM.focusF){ ADM.focusF=false; const el=ADM.fp&&$("#br2f-pass")||$("#fsH"); ADM.fp=false; el?.focus({preventScroll:true}); }
  if(p.sheet&&ADM.focus){ ADM.focus=false; $("#admShT")?.focus({preventScroll:true}); }
  if(p.dlg&&!(M.open&&M.dataset.adm===location.hash)) admDlg(p); }
addEventListener("hashchange",()=>{ ADM.tln=0; if(M.open&&M.dataset.adm&&M.dataset.adm!==location.hash){ delete M.dataset.adm; M.close(); } /* browser Back while a dialog is open */
  if(!admParse(location.hash.slice(1))) { ADM.last=null; ADM.navr=null; } });

/* ---------- small parts ---------- */
/* team = account managers and admins: rounded rectangle; creators: circle. Photo when there is one, else coloured initials */
let admFaces=null; const admFace=(n,team)=>team?TEAM_FACE[n]:(admFaces=admFaces||new Map(crAll().filter(c=>c.face&&c.name).map(c=>[c.name,c.face]))).get(n);
const admAv=(n,team)=>{ const f=admFace(n,team), t=team?" tm":""; return f?`<img class="adm-av${t}" src="${A("face-"+f)}" alt="">`:`<span class="adm-av avc i${nHue(n)}${t}" aria-hidden="true">${esc(/^[a-z]/.test(n)?n.split(" ").map(w=>w[0]).join("").toUpperCase():br2Ini(n))}</span>`; };
const admWho=(n,sub,href,team)=>`<div class="br2who">${admAv(n,team)}<div>${href?`<a class="br2nm" href="${href}">${esc(n)}</a>`:`<b class="br2b">${esc(n)}</b>`}<small>${esc(sub)}</small></div></div>`;
const admPill=(t,k)=>`<span class="ylpill sm ${k}"><i></i>${esc(t)}</span>`;
const ADM_EV={Created:"g",Updated:"adm-b",Deleted:"r","Logged in":"n"}, ADM_DS={Pending:"a",Processed:"g"}, ADM_LS={New:"adm-b","In progress":"a",Sent:"g",Canceled:"n"};
const admEmptyQ=(s,what,hint)=>br2Empty(I("warning-2"),"amber",BR2.q[s].trim()?`No ${what} “${esc(BR2.q[s].trim())}”`:"Nothing matches these filters",BR2.q[s].trim()?hint:"Try another tab, or remove a filter.",`<button type="button" class="btn sec" data-br2-clear="${s}">Clear ${BR2.q[s].trim()?"Search":"Filters"}</button>`);
/* one list screen: summary cards, tabs, toolbar, active filters, table or cards, pagination, bulk bar */
/* o.pick: [[label, value]]: buttons that open that filter in the Filters sheet (dashboard lists: no Columns, no cards) */
const admPick2=(s,p)=>(p||[]).map(([l,v])=>`<button type="button" class="br2chip" data-lx-fs="${s}" aria-haspopup="dialog" aria-pressed="${v!=="Any"}">${l}${v!=="Any"?": "+esc(v):""}</button>`).join("");
function admList(o){ /* Status always sits next to the row actions, as in Creators */ { const si=o.cols.findIndex(c=>c.l==="Status"), ai=o.cols.findIndex(c=>c.k==="act"); if(si>=0&&ai>si+1) o.cols.splice(ai-1,0,o.cols.splice(si,1)[0]); } const s=o.s, b=o.bulk, rows=lxSort(s,o.rows,o.cols), page=br2Page_(s,rows), tcols=o.cols.filter(c=>c.k!=="act"), list=BR2.view[s]!=="grid";
  if(b){ const S=lxSel(s), ids=rows.map(r=>String(b.id(r))), ok=new Set(ids); [...S].forEach(id=>ok.has(id)||S.delete(id)); LX_LAST[s]=ids; } /* rows that are filtered out or deleted are no longer selected */
  const body=!rows.length?o.none:list?br2Table(s,o.cols,page,o.row,{id:b&&b.id,name:b&&b.name,act:o.act})+br2Pager(s,rows.length,page.length):`<div class="br2grid">${page.map(o.card).join("")}</div>${br2Pager(s,rows.length,page.length)}`;
  BR2.tot=rows.length; const cr=admRoute(), hd=admAllow("New")?o.head:o.head.replace(/<a class="btn pri br2nb"[\s\S]*?<\/a>/,"");
  return hd+fsRo(cr)+(o.kp?lxKpis(o.kp):"")+`<section class="br2card adm${o.pick?" adm-pk":""}" data-adm-k="${s}">${o.tabs}${br2Toolbar(s,o.ph,o.chips,o.flt,o.fopts,o.pick?null:tcols,o.more).replace("</label>","</label>"+admPick2(s,o.pick))}${lxOn(s,o.flt,o.more)}${body}</section>${b&&list?lxBar(s,b,rows,page):""}${br2Note(o.note)}`; }
const admFind=(s,f)=>{ const q=BR2.q[s].trim().toLowerCase().replace(/^#/,""); return !q||f.toLowerCase().includes(q); };
const admCard=(href,logo,t,sub,l,pill)=>`<a class="br2gc" href="${href}">${logo}<b>${esc(t)}</b><small>${esc(sub)}</small><span class="br2gm"><span>${esc(l)}</span>${pill}</span></a>`;
const admMenu=(k,id,items,i,n)=>br2Menu(k,id,items,n>3&&i>=n-3);

/* ---------- 28.1 · admins ---------- */
const admRoleTags=a=>a.roles.length||admDiff(a)?`<span class="adm-rt">${a.roles.length?a.roles.map(r=>typeTag(r)).join(""):admPill("No role","a")}${admDiff(a)?`<span class="br2tag adm-cu">+${admDiff(a)} custom</span>`:""}</span>`:admPill("No role","a");
const admSeen=a=>a.seen==null?"Never":admAgo(ADM_NOW-a.seen*ADM_H), admQuiet=a=>a.seen==null||a.seen>30*24, ADM_CH={"No role":a=>!a.roles.length,"Custom permissions":admDiff,"Not signed in 30+ days":admQuiet};
const admStP=a=>admPill(a.st,{Active:"g",Invited:"adm-b",Deleted:"r"}[a.st]), admT=a=>a.roles.includes("Super admin")?"Super admin":"Admin";
function admAList(){ const s="adma", all=OB_ADMINS, t=BR2.tab[s], D=t==="Deleted", src=D?ADM_DEL:all, cs=t0=>Date.parse(t0.created+" UTC");
  let r=src.filter(a=>(t==="All"||a.st===t)&&(BR2.flt[s]==="Any"||(BR2.flt[s]==="No role"?!a.roles.length:a.roles.includes(BR2.flt[s])))&&(D||!BR2.chip[s]||ADM_CH[BR2.chip[s]](a))&&lxWhen(s,cs(a))&&admFind(s,`${a.name} ${a.email} #${a.num} ${a.num}`));
  const first=a=>esc(a.name.split(" ")[0]);
  const cols=[{k:"id",l:"ID",w:56,s:a=>a.num,f:a=>a.num},{k:"n",l:"Admin",w:230,fix:1,s:a=>a.name,f:a=>admWho(a.name,a.email+(a.me?" · you":""),"#admin-"+a.id,1)},{k:"r",l:"Roles",w:250,s:a=>a.roles.join(", "),f:admRoleTags},...(D?[{k:"dl",l:"Deleted",w:130,s:a=>a.del,f:a=>`<span class="adm-nw">${admDate(a.del)}</span><small>by ${esc(a.by)}</small>`},{k:"rm",l:"Removed forever in",w:140,s:a=>admLeft(a),f:a=>admPill(lxN(admLeft(a),"day"),admLeft(a)<=3?"r":"a")}]:[{k:"ut",l:"User type",w:100,s:admT,f:admT},{k:"la",l:"Last signed in",w:120,s:a=>a.seen==null?null:-a.seen,f:a=>admQuiet(a)?`<span class="br2o">${admSeen(a)}</span>`:admSeen(a)},{k:"c",l:"Created",w:115,s:cs,f:a=>`<span class="adm-nw">${a.created}</span>`},{k:"st",l:"Status",w:95,s:a=>a.st,f:admStP}]),
    {k:"act",l:"",f:(a,i,n)=>D?lxRow("adma",a.id,["View profile","go:admin-"+a.id],"Restore this admin first, then you can edit them.",[["View profile","go:admin-"+a.id],["Restore","adm:restore-"+a.id],["Delete forever",`go:admin-${a.id}-purge`,"br2danger"]],i,n):lxRow("adma",a.id,["View profile","go:admin-"+a.id],["Edit admin",`go:admin-${a.id}-edit`],[["View profile","go:admin-"+a.id],["Edit admin",`go:admin-${a.id}-edit`],["Reset password","adm:reset-"+a.id],...(a.me||ADM.as?[]:[[`Log in as ${first(a)}`,`go:admin-${a.id}-loginas`,"",a.st==="Invited"?"They haven’t signed in yet.":""]]),...(a.me?[]:[["Sign out of all devices",`go:admin-${a.id}-signout`]]),["Delete",`go:admin-${a.id}-delete`,"br2danger"],...(a.me?[]:[["Delete forever",`go:admin-${a.id}-purge`,"br2danger"]])],i,n)}];
  const none=D&&!ADM_DEL.length?br2Empty(I("people"),"","No deleted admins","When you delete an admin, they stay here for 30 days so you can restore them.",""):admEmptyQ(s,"admin matches","Try part of the name, the email or the ID.");
  return admList({s,rows:r,cols,head:br2Head("Admins","People who can sign in to this portal and what they can do.",`<a class="btn pri br2nb" href="#admin-new">${I("plus")}New Admin</a>`),
    kp:[["people","b","Admins",all.length,`${all.filter(a=>a.seen!=null&&a.seen<=24).length} signed in in the last 24 hours`],["shield-tick","n","Full access",all.filter(a=>admFull(a.roles)).length,"Can see and change everything"],["key","n","Custom permissions",all.filter(admDiff).length,"More than their roles give"],["clock",all.some(admQuiet)?"r":"g","Not signed in 30+ days",all.filter(admQuiet).length,"Check if they still need access"]],
    bulk:D?null:{id:a=>a.id,name:a=>a.name,one:"admin",acts:[["export","download","Export","s"],["delete","br2-trash","Delete","d"]]},
    tabs:br2Tabs(s,[["All",all.length],...["Active","Invited"].map(x=>[x,all.filter(a=>a.st===x).length]),["Deleted",ADM_DEL.length]],"Status"),ph:"Name, email or ID",chips:D?[]:Object.entries(ADM_CH).map(([l,f])=>[l,all.filter(f).length]),flt:"Role",fopts:[...Object.keys(ADM_ROLES),"No role"],more:[{...LX_WHEN,l:"Created"}],
    none,row:a=>`data-br2-row="#admin-${a.id}"`,card:a=>admCard("#admin-"+a.id,admAv(a.name,1),a.name,a.email,a.role,admStP(a)),note:`${all.length} sample admins. Names, emails and sign-in times aren’t real.`}); }
/* deleting keeps the account for 30 days; the last super admin always stays */
const admLast=a=>a.roles.includes("Super admin")&&admSup().length===1&&a.st==="Active";
function admRemove(a){ OB_ADMINS.splice(OB_ADMINS.indexOf(a),1); Object.assign(a,{st0:a.st,st:"Deleted",del:ADM_NOW,by:setMe()}); ADM_DEL.unshift(a); setSignOut(a.name); }
function admRestore(a){ ADM_DEL.splice(ADM_DEL.indexOf(a),1); a.st=a.st0||"Active"; delete a.del; OB_ADMINS.push(a); OB_ADMINS.sort((x,y)=>x.num-y.num); }
LX_BULK.adma=(a,ids)=>{ const l=ids.map(admOf), del=l.filter(x=>!x.me&&!admLast(x));
  if(a==="export"){ lxCsv("admins",["ID","Name","Email","Roles","Custom permissions","Status","Last signed in","Created"],l.map(x=>[x.num,x.name,x.email,x.roles.join("; "),admDiff(x),x.st,admSeen(x),x.created]),"admin"); return; }
  if(!del.length){ yToast("warn","You can’t delete your own account","Select other admins to delete them."); return; }
  lxAsk("r","br2-trash",`Delete ${lxN(del.length,"admin")}?`,`They’re signed out and lose access right away. You can restore them from the Deleted tab for 30 days.${del.length<l.length?" Your own account stays.":""}`,br2DCard(admAv(del[0].name,1),esc(del.slice(0,3).map(x=>x.name).join(", ")),del.length>3?`and ${del.length-3} more`:"Selected admins"),`Delete ${lxN(del.length,"admin")}`,()=>{ del.forEach(admRemove); lxSel("adma").clear(); render(); yToast("ok",`${lxN(del.length,"admin")} deleted`,"They’re in the Deleted tab for 30 days."); }); };

/* ---------- 28.3 · new / edit admin (side sheet) and the permission picker, shared with roles ---------- */
function admFormInit(p,h){ const a=p.id?admOf(p.id):null; return {k:"adm",h,id:p.id||null,err:{},tried:false,role0:a?a.roles.join("|"):"",perm:new Set(a?a.perm:[]),v:{name:a?a.name:"",email:a?a.email:"",pass:"",roles:a?[...a.roles]:[]}}; }
function admCount(f,t){ return admKeys(t).filter(k=>f.perm.has(k)).length; }
/* o: ro (look only) · lock (Set of permissions that come from roles) · sub (text beside the tabs) */
function admPerms(f,o){ const T=ADM_PERM.find(x=>x[0]===ADM.tab), open=ADM.open||(ADM.open=new Set(ADM_PERM.map(([t,g])=>`${t}/${g[0][0]}`))), lock=o.lock||new Set();
  const cb=(id,k,on,mixed,l,off,tag)=>`<label class="adm-cb"><input type="checkbox" class="ck" id="${id}" data-adm-p="${esc(k)}"${on?" checked":""}${mixed?' data-mixed="1"':""}${off?" disabled":""}><span>${l}</span>${tag||""}</label>`;
  return `<section class="adm-pc" aria-label="Permissions"><div class="adm-pth"><div class="adm-pt" role="tablist" aria-label="Permission groups">${ADM_PERM.map(([t])=>`<button type="button" role="tab" class="br2chip" id="adm-t-${t.replace(/\W/g,"")}" aria-selected="${ADM.tab===t}" aria-pressed="${ADM.tab===t}" data-adm-pt="${esc(t)}">${esc(t)}</button>`).join("")}</div><small aria-live="polite">${o.sub}</small></div>
    ${T[1].map(([g,it],gi)=>{ const ks=it.map(i=>`${ADM.tab}/${g}/${i}`), n=ks.filter(k=>f.perm.has(k)).length, all=n===ks.length, op=open.has(`${ADM.tab}/${g}`), free=ks.some(k=>!lock.has(k));
      return `<div class="adm-gc"><div class="adm-gh">${cb("adm-g-"+gi,`g:${ADM.tab}/${g}/`,all,n&&!all,`<b>${esc(g)}</b>`,o.ro||!free)}${op&&!o.ro&&free?`<button type="button" class="lx-lk" data-adm-ga="${esc(ADM.tab+"/"+g+"/")}">${all?"Clear":"Select all"}</button>`:""}<button type="button" class="adm-gt" data-adm-g="${esc(ADM.tab+"/"+g)}" aria-expanded="${op}" aria-label="${op?"Hide":"Show"} ${esc(g)} permissions"><span>${n} of ${ks.length}</span>${I(op?"chevron-up":"chevron-down")}</button></div>${op?`<div class="adm-gb">${ks.map((k,i)=>cb(`adm-p-${gi}-${i}`,k,f.perm.has(k),0,esc(admPl(k)),o.ro||lock.has(k),!o.lock||!f.perm.has(k)?"":lock.has(k)?admPill("Role","n"):admPill("Custom","adm-b"))).join("")}</div>`:""}</div>`; }).join("")}</section>`; }
/* picking a role adds its permissions and locks them; extra ones stay as custom */
function admSync(f){ const R=f.v.roles, j=R.join("|"); if(j===f.role0) return; const was=new Set(admRolePerm(f.role0?f.role0.split("|"):[])), cu=[...f.perm].filter(k=>!was.has(k)); f.role0=j; f.perm=new Set([...admRolePerm(R),...cu]); }
function admForm(p){ const f=BR2.form, a=f.id?admOf(f.id):null, ed=!!a; admSync(f);
  const R=f.v.roles, io=BR2.pop==="admroles", last=a&&admLast(a), lock=new Set(admRolePerm(R)), cu=[...f.perm].filter(k=>!lock.has(k)).length, T=admKeys().length, full=admFull(R), dl=f.err.email&&ADM_DEL.find(x=>x.email===f.v.email.trim().toLowerCase());
  const sub=R.length?`${lock.size} from roles · ${cu} custom · ${T-lock.size-cu} available`:`${cu} custom · ${T-cu} available`;
  const pw=br2In(f,"pass",ed?"New Password":"Password*",ed?"Leave empty to keep the current one":"At least 8 characters",{req:!ed,type:f.show?"text":"password"}).replace("<input ",'<span class="fs-pw"><input autocomplete="new-password" ').replace(/(<input[^>]*>)/,`$1<button type="button" data-adm-eye aria-pressed="${!!f.show}" aria-label="${f.show?"Hide":"Show"} password">${I(f.show?"eye-slash":"eye")}</button></span>`);
  const body=`<div class="br2g2">${br2In(f,"name","Name*","e.g. Reem Adly",{req:1})}<div class="set-f">${br2In(f,"email","Email*","reem@example.com",{req:1,type:"email"})}${dl?`<p class="adm-dl"><button type="button" class="lx-lk" data-adm-undel="${dl.id}">Restore ${esc(dl.name)}</button><a class="lx-lk" href="#admin-${dl.id}-purge">Delete forever</a></p>`:""}</div></div>
    <div class="set-f">${pw}${f.err.pass?"":`<small class="set-h">${ed?`Only fill this to reset it. ${esc(a.name.split(" ")[0])} is signed out of other devices after a change.`:"At least 8 characters with a letter and a number. Share it with them privately."}</small>`}</div>
    <div class="br2f"><span class="br2fl" id="adm-rl">Roles</span><span class="br2pw br2ms"><button type="button" class="br2msb${R.length?"":" ph"}" id="br2f-role" data-br2-pop="admroles" aria-haspopup="true" aria-expanded="${io}" aria-labelledby="adm-rl adm-rv"><span id="adm-rv">${R.length?esc(R.join(", ")):"No role selected"}</span>${I("chevron-down")}</button>${io?`<div class="br2pop br2msp" role="group" aria-label="Roles">${Object.keys(ADM_ROLES).map(r=>`<label><input type="checkbox" data-adm-role="${esc(r)}"${R.includes(r)?" checked":""}${last&&r==="Super admin"?" disabled":""}><span class="adm-ro">${esc(r)}<small>${admFull(r)?"All permissions":lxN(ADM_ROLES[r].length,"permission")}</small></span></label>`).join("")}</div>`:""}</span><small class="set-h">${last?"This is the only super admin, so that role stays on. Give it to someone else first.":R.length?"Pick one or more. Permissions from roles are locked below.":"Without a role or custom permissions they can sign in but won’t see anything."}</small></div>
    ${admPerms(f,{lock,sub,ro:full})}`;
  return admAList()+fsShell({id:"admform",ic:ed?"edit-2":"user-square",plus:!ed,title:ed?"Edit admin":"New admin",sub:ed?`${a.name} · admin since ${a.created}`:"Set a password and share it with them. They can change it after signing in.",body:body+(ed?"":fsMore(f)),foot:fsFoot(ed?"Save Changes":"Create Admin")}); }
function admSave(mode){ const f=BR2.form, v=f.v, e={}; f.tried=true; admSync(f); mode=mode||(f.more?"another":"");
  if(!v.name.trim()) e.name="Add their name"; const em=v.email.trim().toLowerCase(), who=OB_ADMINS.find(a=>a.id!==f.id&&a.email.toLowerCase()===em);
  if(!em) e.email="Add their email"; else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) e.email="Use a full email address, like name@company.com"; else if(who) e.email=`${who.name} already uses this email.`; else if(ADM_DEL.some(a=>a.email===em)) e.email="A deleted admin used this email. Restore them instead, or delete them forever first.";
  if(!f.id&&!v.pass) e.pass="Add a password"; else if(v.pass&&(v.pass.length<8||!/\p{L}/u.test(v.pass)||!/\d/.test(v.pass))) e.pass="Use at least 8 characters with a letter and a number"; f.err=e; const ks=Object.keys(e);
  if(ks.length){ render(true); setTimeout(()=>document.getElementById("br2f-"+ks[0])?.focus(),0); yToast("err","Check the highlighted fields",`${ks.length} field${ks.length>1?"s need":" needs"} attention.`); return; }
  const d={name:v.name.trim(),email:em,roles:[...v.roles],perm:new Set(f.perm)};
  if(f.id){ const a=admOf(f.id), was=a.name; Object.assign(a,d); if(v.pass&&!a.me) setSignOut(was); BR2.form=null; admClose(); yToast("ok","Admin saved",v.pass?`${d.name} signs in with the new password from now on.`:`${d.name} is updated.`); return; }
  const id=br2Slug(d.name,x=>admOf(x)||x==="new"); OB_ADMINS.unshift(admMk({id,num:Math.max(...[...OB_ADMINS,...ADM_DEL].map(a=>a.num))+1,created:"14 Dec 2026",seen:null,st:"Invited",...d})); BR2.form=null; BR2.tab.adma="All";
  if(mode==="another"){ BR2.form=admFormInit({},"admin-new"); BR2.form.more=true; BR2.form.s0=fsSnap(BR2.form); ADM.tab="Core"; render(); setTimeout(()=>$("#br2f-name")?.focus(),0); } else admClose();
  yToast("ok",`${d.name} is added`,d.roles.length?`They can sign in now as ${d.roles.join(" and ")}.`:"They can sign in, but won’t see anything until they get a role."); }

/* ---------- 29.1 activity logs · 29.2 user activities ---------- */
function admLList(k){ const s="adm"+k, L=k==="l", src=L?ADM_LOGS:ADM_UACT, t=BR2.tab[s], hp=L?"#activity-":"#user-activity-", ln=lxF(s,"log"), wh=lxF(s,"who"), rt=lxF(s,"rec"), rec=x=>x.s1.split(" · ")[0];
  const all=src.filter(x=>(BR2.flt[s]==="Any"||x.grp===BR2.flt[s])&&(ln==="Any"||x.ln===ln)&&(wh==="Any"||x.who===wh)&&(rt==="Any"||rec(x)===rt)&&lxWhen(s,x.ts)); /* tab counts follow the filters */
  const rows=all.filter(x=>(t==="All"||x.ev===t)&&(!BR2.chip[s]||(BR2.chip[s]==="Today"?admToday(x):x.grp==="Admins"))&&admFind(s,`${x.who} ${x.s1} ${x.s2} ${x.ip} ${x.ln} #${x.sid}`));
  const cols=[{k:"w",l:"Who",w:210,fix:1,s:x=>x.who,f:x=>admWho(x.who,x.kind,hp+x.n,!/^(Creator|App user)$/.test(x.kind))},{k:"e",l:"Event",w:115,s:x=>x.ev,f:x=>admPill(x.ev,ADM_EV[x.ev])},{k:"s",l:"Subject",w:220,s:x=>x.s1,f:x=>`<span class="br2v">${esc(x.s1)}</span><small>${x.ev==="Logged in"?esc(x.s2):`#${x.sid} · ${esc(x.s2)}`}</small>`},...(L?[{k:"ln",l:"Area",w:115,s:x=>x.ln,f:x=>typeTag(x.ln)}]:[]),{k:"d",l:"Description",w:230,f:x=>`<span class="set-cl">${esc(admDesc(x))}</span>`},{k:"ip",l:"IP address",w:125,f:x=>`<span class="adm-nw">${x.ip}</span>`},...(L?[{k:"b",l:"Browser",w:150,f:x=>esc(x.br)}]:[]),{k:"t",l:"When",w:125,s:x=>x.ts,f:x=>`<time data-tip="${admDate(x.ts,true)}">${admAgo(x.ts)}</time>`},{k:"act",l:"",f:(x,i,n)=>{ const go=admLink(x); return lxRow(s,x.n,["View details","go:"+hp.slice(1)+x.n],"Activity can’t be edited.",[["View details","go:"+hp.slice(1)+x.n],...(L?[["Timeline",`go:activity-${x.n}-timeline`]]:[]),...(go?[[`Open ${x.s1.split(" · ")[0].toLowerCase()}`,"go:"+go]]:[])],i,n); }}];
  const day=src.filter(admToday), wk=src.filter(x=>ADM_NOW-x.ts<=7*ADM_DAY), top=[...wk.reduce((m,x)=>m.set(x.who,(m.get(x.who)||0)+1),new Map())].sort((a,b)=>b[1]-a[1])[0]||["—",0], dl=wk.filter(x=>x.ev==="Deleted").length;
  return admList({s,rows,cols,head:L?br2Head("Activity logs","Every change in the portal and the creator app. Nothing here can be edited.",`<button type="button" class="btn pri br2nb" data-adm-export>${I("download")}Export</button>`):br2Head("User activities","What people did, newest first. Filter by person, user type or event.",""),
    kp:[["activity","b","Today",day.length,`${lxN(new Set(day.map(x=>x.who)).size,"person","people")} active`],["calendar","n","Last 7 days",fmt(wk.length),"All events"],["br2-trash",dl?"r":"g","Deleted in 7 days",dl,"Worth a second look"],["user-square","n","Most active in 7 days",top[0],lxN(top[1],"event"),1]],
    bulk:L?{id:x=>x.n,name:x=>`${x.who}, ${x.ev}, ${x.s1}`,one:"record",acts:[["export","download","Export","p"]]}:null,
    tabs:br2Tabs(s,[["All",all.length],...["Created","Updated","Deleted",...(L?["Logged in"]:[])].map(e=>[e,all.filter(x=>x.ev===e).length])],"Event"),ph:"Person, subject or IP",chips:[["Today",all.filter(admToday).length],...(L?[["Admins only",all.filter(x=>x.grp==="Admins").length]]:[])],flt:"User type",fopts:["Admins","Brand users","Creators"],more:[...(L?[{id:"log",l:"Area",opts:ADM_LN}]:[]),{id:"who",l:L?"Who":"Person",any:"Anyone",opts:[...new Set(src.map(x=>x.who))].sort()},{id:"rec",l:"Record type",any:"All records",opts:[...new Set(src.filter(x=>x.ev!=="Logged in").map(rec))].sort()},{id:"when",type:"date",l:L?"Created between":"Between"}],
    none:admEmptyQ(s,"activity matches","Try a person’s name, a subject such as Address or Campaign, or an IP address."),row:x=>`data-br2-row="${hp+x.n}"`,card:x=>admCard(hp+x.n,admAv(x.who,!/^(Creator|App user)$/.test(x.kind)),x.s1,`${x.who} · ${x.s2}`,admAgo(x.ts),admPill(x.ev,ADM_EV[x.ev])),note:`${fmt(src.length)} generated records. People, IP addresses and changes aren’t real.`}); }
const admCsv=(l,nm,sep)=>lxCsv(nm||"activity-logs",["Area","Event","Subject","Subject ID","Who","Type","IP address","Browser","Description","Date (UTC)"],l.map(x=>[x.ln,x.ev,x.s1,x.sid,x.who,x.kind,x.ip,x.br,admDesc(x),admDate(x.ts,true)]),"record","",sep);
/* export: pick the dates and format; the current filters stay on */
const admIso=ts=>new Date(ts).toISOString().slice(0,10);
function admExRows(){ const ids=new Set(LX_LAST.adml||[]), x=admExport.v; return ADM_LOGS.filter(y=>ids.has(String(y.n))&&lxIn(`${x.from}..${x.to}`,y.ts)); }
function admExport(){ const ids=new Set(LX_LAST.adml||[]), l=ADM_LOGS.filter(x=>ids.has(String(x.n))); if(!l.length){ yToast("warn","Nothing to export","No record matches the filters."); return; } admExport.v={from:admIso(l[l.length-1].ts),to:admIso(ADM_NOW),f:"csv"}; const v=admExport.v;
  const on=[["User type",BR2.flt.adml],["Event",BR2.tab.adml==="All"?"Any":BR2.tab.adml],["Search",BR2.q.adml.trim()||"Any"],["Date",BR2.chip.adml||"Any"],...["log","who","rec"].map(k=>["",lxF("adml",k)])].filter(x=>x[1]!=="Any").map(x=>x[1]);
  xModal("br2dlg",br2DlgHtml(I("br2-export"),"g","Export activity logs","You’ll get a file with the rows that match your filters. Over 50,000 rows? We email it to you instead.",`<div class="br2f"><div class="br2g2 adm-ex">${[["from","From*"],["to","To*"]].map(([k,t])=>`<div class="br2f"><label for="adx-${k}">${t}</label><input type="date" id="adx-${k}" data-adx="${k}" value="${v[k]}" max="${admIso(ADM_NOW)}"></div>`).join("")}</div><div class="br2f"><label for="adx-f">Format</label><span class="br2selw"><select id="adx-f" data-adx="f"><option value="csv">CSV (opens in Excel)</option><option value="semi">CSV with semicolons (Excel in Arabic or French)</option></select>${I("chevron-down")}</span></div><small class="set-h">Filters included: ${esc(on.join(" · ")||"none")}</small></div>`,`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-adx-go></button>`)); M.dataset.lx="1"; admExBtn(); $("#xdT",M).focus(); }
function admExBtn(){ const b=M.querySelector("[data-adx-go]"), n=admExRows().length; if(!b) return; b.disabled=!n; b.textContent=n?`Export ${lxN(n,"Row")}`:"No Rows"; }
M.addEventListener("change",e=>{ const k=e.target.dataset&&e.target.dataset.adx; if(!k) return; admExport.v[k]=e.target.value; admExBtn(); });
M.addEventListener("click",e=>{ if(!e.target.closest("[data-adx-go]")) return; const l=admExRows(), v=admExport.v, nm=`activity-logs-${lxD1(v.from)}-to-${lxD1(v.to)}`.replace(/ /g,"-"); M.close(); yToast("ok",`${nm}.csv is ready`,`${lxN(l.length,"row")}. You can download it for 24 hours.`,"Download",()=>admCsv(l,nm,v.f==="semi"?";":",")); });
LX_BULK.adml=(a,ids)=>{ const S=new Set(ids); admCsv(ADM_LOGS.filter(x=>S.has(String(x.n)))); };

/* ---------- 30.1 · account deletion requests ---------- */
function admDAll(p){ return p&&p.empty?[]:OB_DELREQ.filter(x=>x.id!=="yara"||ADM.wait); }
const admWhy=x=>`${x.why.length} reason${x.why.length>1?"s":""}`;
function admDList(p){ const s="admd", all=admDAll(p), t=BR2.tab[s], c=x=>all.filter(y=>y.st===x).length;
  const head=br2Head("Account deletion requests","Accounts people asked to delete. Each one is removed for good 30 days after the request.",""), tabs=br2Tabs(s,[["All",all.length],["Pending",c("Pending")],["Processed",c("Processed")]],"Status");
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("user"),"","No deletion requests","When someone asks to delete their account in the app, the request shows up here with their reasons.","")}</section>`;
  const grace=x=>x.perm>ADM_NOW, left=x=>Math.ceil((x.perm-ADM_NOW)/ADM_DAY), rows=all.filter(x=>lxWhen(s,x.ts)&&(t==="All"||x.st===t)&&(BR2.flt[s]==="Any"||x.why.includes(BR2.flt[s]))&&(!BR2.chip[s]||grace(x))&&admFind(s,`${x.name} ${x.phone} ${x.num}`));
  const cols=[{k:"id",l:"ID",w:60,s:x=>x.num,f:x=>x.num},{k:"n",l:"User",w:175,fix:1,s:x=>x.name,f:x=>admWho(x.name,"User #"+(1200+x.num),"#deletion-"+x.id)},{k:"ph",l:"Phone",w:172,f:x=>`<span class="adm-nw">${x.phone}</span>`},{k:"r",l:"Deletion reasons",w:170,s:x=>x.why.length,f:x=>`<ul class="lx-ul">${x.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul><small>${admWhy(x)}</small>`},{k:"s",l:"Status",w:128,s:x=>x.st,f:x=>admPill(x.st,ADM_DS[x.st])},{k:"pd",l:"Permanent delete",w:155,s:x=>x.perm,f:x=>`<span class="adm-nw">${admDate(x.perm)}</span><small>${grace(x)?lxN(left(x),"day")+" left":"Done"}</small>`},{k:"pr",l:"Processed",w:120,s:x=>x.proc||null,f:x=>x.proc?admDT(x.proc):"—"},{k:"a",l:"Created",w:120,s:x=>x.ts,f:x=>admDT(x.ts)},
    {k:"act",l:"",f:(x,i,n)=>lxRow(s,x.id,["View request","go:deletion-"+x.id],"Deletion requests can’t be edited.",[["View request","go:deletion-"+x.id],...(admCan("deletion-requests","Delete")?[["Delete request",`go:deletion-${x.id}-delete`,"br2danger"]]:[])],i,n)}];
  const rs=Object.entries(all.flatMap(x=>x.why).reduce((m,w)=>(m[w]=(m[w]||0)+1,m),{})).sort((a,b)=>b[1]-a[1])[0];
  return admList({s,rows,cols,head,tabs,kp:[["clock",c("Pending")?"r":"g","Waiting to be processed",c("Pending"),c("Pending")?"Should take a few minutes":"Nothing is stuck"],["calendar","b","In the 30 days",all.filter(grace).length,"Not removed yet"],["circle-check","n","Removed for good",all.filter(x=>!grace(x)).length,"The 30 days have passed"],["message-question","n","Top reason",rs[0]==="Other"?"Other / Custom":rs[0],`${rs[1]} of ${all.length} requests`,1]],
    bulk:{id:x=>x.id,name:x=>x.name,one:"request",acts:[["export","download","Export","p"],["delete","br2-trash","Delete selected","r"]]},
    ph:"Name, phone or ID",chips:[["In the 30 days",all.filter(grace).length]],flt:"Reason",fopts:["Other",ADM_BEES],more:[{...LX_WHEN,l:"Requested"}],none:admEmptyQ(s,"request matches","Try the person’s name, phone number or ID."),row:x=>`data-br2-row="#deletion-${x.id}"`,card:x=>admCard("#deletion-"+x.id,admAv(x.name),x.name,x.why.join(", "),"Deletes "+admDate(x.perm),admPill(x.st,ADM_DS[x.st])),note:"these requests are made up. The total matches the dashboard."}); }
M.addEventListener("click",e=>{ const b=e.target.closest("[data-req-del]"); if(!b) return; const s=b.dataset.reqDel.split(","); M.close(); admReqDel(OB_DELREQ.filter(x=>s.includes(x.id))); render(true); });
function admReqDel(l){ const was=[...OB_DELREQ]; l.forEach(x=>{ OB_DELREQ.splice(OB_DELREQ.indexOf(x),1); BR2.sel.admd&&BR2.sel.admd.delete(x.id); }); yToast("ok",l.length>1?`${l.length} requests deleted`:"Request deleted",l.length>1?"The creators’ accounts are not changed.":`${l[0].name}’s account is not changed.`,"Undo",()=>{ OB_DELREQ.splice(0,OB_DELREQ.length,...was); render(true); }); }
LX_BULK.admd=(a,ids)=>{ const l=OB_DELREQ.filter(x=>ids.includes(x.id)); if(a==="delete"){ const n=l.length, s=[...new Set(l.map(x=>x.st.toLowerCase()))]; if(n===1){ location.hash=`deletion-${l[0].id}-delete`; return; }
  xModal("br2dlg",br2DlgHtml(I("br2-trash"),"r",`Delete ${n} requests?`,"These request records are removed from the list. The creators’ accounts are not changed.",br2DCard("",esc(l.slice(0,3).map(x=>x.name).join(", ")+(n>3?` and ${n-3} more`:"")),`${n} selected · ${s.length>1?l.filter(x=>x.st==="Pending").length+" pending":n===2?"both "+s[0]:"all "+s[0]}`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn ylred" data-req-del="${l.map(x=>x.id).join(",")}">Delete ${n} Requests</button>`)); M.dataset.lx="1"; $("#xdT",M).focus(); return; } lxCsv("deletion-requests",["ID","Name","Phone","Reasons","Reasons count","Status","Permanent delete","Processed","Created"],l.map(x=>[x.num,x.name,x.phone,x.why.join("; "),x.why.length,x.st,admDate(x.perm),x.proc?admDate(x.proc,true):"",admDate(x.ts,true)]),"request"); };

/* ---------- 31.1 · creator list requests ---------- */
function admCList(p){ const s="admc", all=p.empty?[]:OB_LISTREQ, t=BR2.tab[s], open=all.filter(admOpen), wk=x=>admOpen(x)&&x.week, st=x=>wk(x)?["Due this week","a"]:admOpen(x)?["Open","adm-b"]:[x.st,ADM_LS[x.st]];
  const head=br2Head("Creator list requests","Brands asking for a shortlist of creators. Send the list before the due date.",""), tabs=br2Tabs(s,[["Open",open.length],["Due this week",all.filter(wk).length],["Sent",all.filter(x=>x.st==="Sent").length],["All",all.length]],"Status");
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("users"),"","No open list requests","When a brand needs a list of creators for a campaign, the request shows up here with a due date.","")}</section>`;
  const br=lxF(s,"brand"), rows=all.filter(x=>(t==="All"||(t==="Open"?admOpen(x):t==="Sent"?x.st==="Sent":wk(x)))&&(BR2.flt[s]==="Any"||x.by===BR2.flt[s])&&(br==="Any"||admLB(x).name===br)&&admFind(s,`${x.name} ${admLB(x).name} ${x.by} ${x.num}`));
  const cols=[{k:"n",l:"Brand · campaign",w:300,s:x=>admLB(x).name,f:x=>`<div class="br2who">${br2Logo(admLB(x))}<div><a class="br2nm" href="#creator-list-${x.id}">${esc(admLB(x).name)}</a><small>${esc(x.name)} · request #${x.num}</small></div></div>`},{k:"b",l:"Account manager",w:200,s:x=>x.by,f:x=>admWho(x.by,"Account manager","",1)},{k:"c",l:"Creators needed",w:130,s:x=>x.need,f:x=>`<span class="br2v">${x.need}</span>`},{k:"d",l:"Due",w:130,s:admDueTs,f:x=>`<span class="adm-nw">${x.due}</span><small>${admOpen(x)?admIn(x):x.st==="Sent"?"List sent":"Canceled"}</small>`},{k:"s",l:"Status",w:130,s:x=>st(x)[0],f:x=>admPill(...st(x))},
    {k:"act",l:"",f:(x,i,n)=>lxRow("admc",x.id,["View request","go:creator-list-"+x.id],"List requests can’t be edited.",[["View request","go:creator-list-"+x.id],...(x.st==="New"?[["Start","adm:start-"+x.id]]:[]),...(x.st==="In progress"?[["Mark as sent",`go:creator-list-${x.id}-sent`]]:[]),...(admOpen(x)?[["Cancel request",`go:creator-list-${x.id}-cancel`,"br2danger"]]:[])],i,n)}];
  return admList({s,rows,cols,head,tabs,ph:"Search brand or campaign",chips:[],pick:[["AM",BR2.flt[s]],["Brand",br]],flt:"Account manager",fopts:[...new Set(all.map(x=>x.by))].sort(),more:[{id:"brand",l:"Brand",any:"All brands",sel:1,opts:[...new Set(all.map(x=>admLB(x).name))].sort()}],none:admEmptyQ(s,"request matches","Try the brand, the campaign or the account manager."),row:x=>`data-br2-row="#creator-list-${x.id}"`,card:x=>admCard("#creator-list-"+x.id,br2Logo(admLB(x),"lg"),admLB(x).name,`${x.name} · ${x.need} creators`,admDue(x),admPill(...st(x))),note:"these requests are made up. The open and due counts match the dashboard."}); }

/* ---------- one record: before and after, and its whole history ---------- */
const admCh=x=>`<table class="adm-ct"><thead><tr><th scope="col">Field</th><th scope="col">Before</th><th scope="col">After</th></tr></thead><tbody>${x.ch.map(([f,a,b])=>`<tr><td>${esc(f)}</td><td>${esc(a==="Empty"?"—":a)}</td><td>${esc(b)}</td></tr>`).join("")}</tbody></table>`;
function admLink(x){ const [k,n]=x.s1.split(" · "); if(x.ev==="Deleted"||!n) return ""; const h=k==="Campaign"?(OB_CAMPAIGNS.find(c=>c.name===n&&!c.deleted)||{}).id&&"campaign-"+OB_CAMPAIGNS.find(c=>c.name===n&&!c.deleted).id:k==="Brand"?(OB_BRANDS.find(b=>b.name===n)||{}).id&&"brand-"+OB_BRANDS.find(b=>b.name===n).id:""; return h&&br2Resolves(h)?h:""; }
const ADM_TI={Created:"plus",Updated:"edit-2",Deleted:"br2-trash","Logged in":"set-login"};
function admTl(x){ const all=ADM_LOGS.filter(y=>y.s1===x.s1&&y.sid===x.sid), n=ADM.tln||8, l=all.slice(0,n);
  return {t:"Timeline",sub:`${x.ev==="Logged in"?x.who:`${x.s1} #${x.sid}`} · ${lxN(all.length,"change")}, newest first`,q:[],foot:`<button type="button" class="btn sec" data-adm-close>Close</button>`,
    html:`<ol class="adm-tl">${l.map((y,i)=>`<li><span class="adm-ti">${I(ADM_TI[y.ev])}</span><article><header><b>${esc(y.who)}</b>${admPill(y.ev,ADM_EV[y.ev])}<time data-tip="${admDate(y.ts,true)}">${admAgo(y.ts)}</time></header><p>${esc(admDesc(y))}</p><small><span>${I("set-globe")}${y.ip}</span><span>${I("monitor")}${esc(y.br)}</span></small>${y.ch.length?`<details${i===0?" open":""}><summary>What changed${I("chevron-down")}</summary>${admCh(y)}</details>`:""}</article></li>`).join("")}</ol>${all.length>n?`<button type="button" class="btn sec adm-tm" data-adm-tl>Show ${lxN(Math.min(8,all.length-n),"More","More")}</button>`:""}`}; }

/* ---------- side sheets: 28.4 · 29.3 · 30.3 · 31.2 ---------- */
function admSheet(p){ let t="",sub="",link="",q=[],foot="",html="",wide=0; if(p.x) ({t,sub="",link="",q=[],foot,html="",wide}=p.x.sheet(p)); /* q: [label, text, isHtml] */
  if(p.k==="a"){ const a=admOf(p.id); t=a.name; sub=`#${a.num} · ${a.role}`; q=[["Status",admStP(a)+(a.del?`<small class="adm-sm">Removed forever in ${lxN(admLeft(a),"day")}</small>`:""),1],["Email",a.email],["User type",admT(a)],[a.roles.length>1?"Roles":"Role",admRoleTags(a),1],...ADM_PERM.map(([g])=>[g,`${admCount(a,g)} of ${admKeys(g).length} permissions`]),["Last signed in",admSeen(a)],["Signed in on",lxN(setDev(a.name).length,"device")],["Created",a.created]];
    foot=a.st==="Deleted"?`<a class="btn adm-red" href="#admin-${a.id}-purge">Delete forever</a><button type="button" class="btn pri" data-adm-act="restore-${a.id}">Restore</button>`:`${a.me||ADM.as||a.st==="Invited"?"":`<a class="btn sec" href="#admin-${a.id}-loginas">Log In As</a>`}<a class="btn pri" href="#admin-${a.id}-edit">${I("edit-2")}Edit Admin</a>`; }
  if(p.k==="l"||p.k==="u"){ const x=(p.k==="l"?ADM_LOGS:ADM_UACT)[p.id-1]; t=x.ev==="Logged in"?"Signed in":`${x.s1.split(" · ")[0]} ${x.ev.toLowerCase()}`; sub=`${admAgo(x.ts)} · ${x.ln}`; const more=(p.k==="l"?ADM_LOGS:ADM_UACT).filter(y=>y.w===x.w&&y.n!==x.n).slice(0,4); q=[["Who",`${x.who} · ${x.kind}`],["Description",admDesc(x)],...(x.ev==="Logged in"?[]:[["Subject",`${x.s1} · #${x.sid}`]]),...(x.ch.length?[["What changed",admCh(x),1]]:[]),["IP address",x.ip],["Browser",x.br],["Date",admDate(x.ts,true)],...(more.length?[[`Latest from ${x.who}`,`<ul class="lx-more">${more.map(y=>`<li><a href="#${p.k==="l"?"activity":"user-activity"}-${y.n}"><span>${y.ev} · ${esc(y.s1)}</span><time>${admAgo(y.ts)}</time></a></li>`).join("")}</ul>`,1]]:[])];
    if(p.k==="l"&&p.tl) ({t,sub,q,html,wide,foot}=admTl(x)); else { const go=admLink(x); foot=`${p.k==="l"&&x.ev!=="Logged in"?`<a class="btn sec" href="#activity-${x.n}-timeline">${I("clock")}Timeline</a>`:""}${go?`<a class="btn pri" href="#${go}">Open ${esc(x.s1.split(" · ")[0])}</a>`:""}`; } }
  if(p.k==="d"){ const x=OB_DELREQ.find(y=>y.id===p.id), left=Math.ceil((x.perm-ADM_NOW)/ADM_DAY); t=x.name; sub=`Request #${x.num} · User #${1200+x.num}`; q=[["Status",x.st],["Phone",x.phone],[`Deletion reasons (${x.why.length})`,x.why.join(", ")],["Created",admDate(x.ts,true)],["Processed",x.proc?admDate(x.proc,true):"Not yet"],["Permanent delete",admDate(x.perm)+(left>0?` · ${left} day${left>1?"s":""} left`:" · done")]];
    foot=""; }
  if(p.k==="c"){ const x=OB_LISTREQ.find(y=>y.id===p.id), b=admLB(x); t=`${x.name} · ${b.name}`; if(br2Resolves("campaign-"+x.id)) link=`<a class="btn out vpf" href="#campaign-${x.id}">View Campaign</a>`;
    q=[["Status",x.st],["Creators needed",`${x.need} creators · ${x.got} picked`],["Tier",x.tier],["Interests",x.int],["Location",x.loc],...(x.note?[["Note",x.note]]:[]),["Requested by",x.by],["Due",admDue(x)]];
    foot=admOpen(x)?`<a class="btn sec" href="#creator-list-${x.id}-cancel">Cancel Request</a>${x.st==="New"?`<button type="button" class="btn pri" data-adm-act="start-${x.id}">Start</button>`:`<a class="btn sec" href="#creators">Find Creators</a><a class="btn pri" href="#creator-list-${x.id}-sent">${I("circle-check")}Mark As Sent</a>`}`:""; }
  if(ADM.as&&!admCan(p.r,p.r==="user-sessions"?"Sign out":"Edit")&&!/^(activity-logs|user-activities)$/.test(p.r)) foot="";
  return `<div class="cnc-scrim" data-adm-close></div><aside class="cnc-sheet adm-sh" role="dialog" aria-modal="true" aria-labelledby="admShT"><header class="cnc-shh"><div class="adm-sht"><h2 id="admShT" tabindex="-1">${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:""}</div><button type="button" class="cnc-x" data-adm-close aria-label="Close">${I("x")}</button></header><div class="cnc-shb">${link}${html}${!q.length?"":`<dl class="cnc-qa">${q.map(([a,b,raw])=>`<div${raw&&/<(ul|ol|p|div|table)/.test(b)||!raw&&String(b).length>46?' class="st"':""}><dt>${esc(a)}</dt><dd>${raw?b:esc(b)}</dd></div>`).join("")}</dl>`}</div>${foot?`<footer class="cnc-shf">${foot}</footer>`:""}</aside>`; }

/* ---------- dialogs: 28.5 · 28.6 · 30.4 · 31.3 ---------- */
function admDlg(p){ const no=t=>`<button type="button" class="btn sec" data-mclose>${t}</button>`, go=(c,t,ic)=>`<button type="button" class="btn ${c}" data-adm-do="${p.dlg}">${ic?I(ic):""}${t}</button>`; let h="";
  if(p.k==="a"){ const a=admOf(p.id), fn=esc(a.name.split(" ")[0]), dev=setDev(a.name), card=br2DCard(admAv(a.name,1),`${esc(a.name)} · ${esc(a.email)}`,a.del?`Deleted ${admDate(a.del)} · removed forever in ${lxN(admLeft(a),"day")}`:`${esc(a.role)}${admDiff(a)?` · ${admDiff(a)} custom permission${admDiff(a)>1?"s":""}`:""}`), need={loginas:"Log in as",signout:"Edit"}[p.dlg]||"Delete";
    const lock=(t,b)=>br2DlgHtml(I("lock"),"n",t,b,br2DCard(admAv(a.name,1),`${esc(a.name)} · ${esc(a.email)}`,`${esc(a.role)}${a.me?" · you":""}`),`<button type="button" class="btn pri" data-mclose>Got It</button>`);
    if(!admCan("admins",need)){ location.hash="admins"; return; }
    if(/delete|purge/.test(p.dlg)&&admLast(a)) h=lock("You can’t delete the last super admin",`${esc(a.name)} is the only super admin. Give the Super admin role to someone else first, otherwise nobody could manage admins or roles.`);
    else if(a.me) h=lock(p.dlg==="loginas"||p.dlg==="signout"?"This is your own account":"You can’t delete your own account","Ask another super admin to do it for you.");
    else if(p.dlg==="loginas") h=br2DlgHtml(I("set-login"),"g",`Log in as ${esc(a.name)}?`,`You’ll see the portal exactly as ${fn} does for up to 30 minutes. Anything you do is logged as “Gamal as ${fn}”. ${fn} isn’t signed out.`,card+`<div class="br2f"><label for="adm-inp">Reason</label><input id="adm-inp" data-adm-inp placeholder="e.g. Check why they can’t see a page" autocomplete="off"><small class="set-h">Saved in Activity logs</small></div>`,no("Cancel")+go("pri",`Log In As ${fn}`));
    else if(p.dlg==="signout") h=br2DlgHtml(I("logout"),"r",`Sign ${fn} out everywhere?`,dev.length?`${dev.length===1?"Their active session ends":`All ${dev.length} of their active sessions end`} now, on phones and tablets too. They have to sign in again on each device.`:"They aren’t signed in on any device right now. Any browser that remembers them asks for the password again.",br2DCard(admAv(a.name,1),esc(a.name),`${lxN(dev.length,"active session")}${dev.length?" · "+[...new Set(dev.map(x=>x.dv))].join(", "):""}`),no("Cancel")+go("ylred","Sign out everywhere"));
    else if(p.dlg==="purge") h=br2DlgHtml(I("br2-trash"),"r",`Delete ${esc(a.name)} forever?`,"Their account is removed for good and the email can be used again. Their past actions stay in Activity logs as “Deleted admin”.",card+`<div class="br2f"><label for="adm-inp">Type The Email To Confirm</label><input id="adm-inp" data-adm-inp data-adm-must="${esc(a.email)}" placeholder="${esc(a.email)}" autocomplete="off" spellcheck="false"></div>`,no("Cancel")+go("ylred","Delete forever").replace("<button ","<button disabled "));
    else h=br2DlgHtml(I("br2-trash"),"r",`Delete ${esc(a.name)}?`,"They’re signed out and lose access right away. You can restore them from the Deleted tab for 30 days.",card,no("Cancel")+go("ylred","Delete admin")); }
  if(p.k==="c"){ const x=OB_LISTREQ.find(y=>y.id===p.id), b=admLB(x); if(!admOpen(x)){ location.hash="creator-list-"+x.id; return; } const card=br2DCard(br2Logo(b),`${esc(x.name)} · ${esc(b.name)}`,`${x.got} of ${x.need} creators picked · due ${x.due.replace(/ 20\d\d$/,"")}`);
    h=p.dlg==="listsent"?br2DlgHtml(I("circle-check"),"g","Mark this list as sent?",`${esc(x.by)} is told the list is ready. The request moves to Sent.${x.got<x.need?` Only ${x.got} of ${x.need} creators are picked so far.`:""}`,card,no("Cancel")+go("pri","Mark As Sent")):br2DlgHtml(I("br2-hex"),"a","Cancel this request?",`${esc(x.by)} is told that no list is coming. The request moves to Canceled.`,card,no("Keep Request")+go("ylred","Cancel request")); }
  if(p.k==="d"){ const x=OB_DELREQ.find(y=>y.id===p.id); if(!admCan("deletion-requests","Delete")){ location.hash="deletion-requests"; return; }
    h=br2DlgHtml(I("br2-trash"),"r","Delete this request?","The request record is removed from this list. It does not restore or delete the creator’s account — a processed account stays deleted.",br2DCard("",`${esc(x.name)} · request #${x.num}`,`${x.st} · ${admDate(x.proc||x.ts)}`),no("Cancel")+go("ylred","Delete Request")); }
  if(p.x){ h=p.x.dlg(p,no,go); if(!h){ location.hash=admBack(p); return; } }
  xModal("br2dlg",h); M.dataset.br2=""; M.dataset.adm=location.hash; $("#xdT",M).focus(); }
M.addEventListener("close",()=>{ const h=M.dataset.adm; if(!h) return; delete M.dataset.adm; if(location.hash===h) admClose(); });
M.addEventListener("click",e=>{ const b=e.target.closest("[data-adm-do]"); if(!b||!M.dataset.adm) return; const p=admParse(M.dataset.adm.slice(1)), a=b.dataset.admDo; ADM.inp=(M.querySelector("[data-adm-inp]")||{}).value||""; delete M.dataset.adm; M.close(); (p.x?p.x.do:admDo)(a,p.id); location.hash=a==="loginas"?"overview":admBack(p); if(location.hash.slice(1)===ADM.last) render(true); });
function admDo(a,id){
  if(a==="loginas"){ const x=admOf(id); ADM.as=x; ADM.asT=Date.now(); ADM.asWhy=ADM.inp.trim(); yToast("ok",`You’re logged in as ${x.name}`,"Use the bar at the top to return to your account."); return; }
  if(a==="reset"){ ADM.fp=true; location.hash=`admin-${id}-edit`; return; }
  if(a==="signout"){ const x=admOf(id), n=setSignOut(x.name); yToast("ok",`${x.name} is signed out`,n?`${lxN(n,"session")} ended.`:"They need their password to sign in again."); return; }
  if(a==="restore"){ const x=admOf(id); admRestore(x); if(!ADM_DEL.length) BR2.tab.adma="All"; yToast("ok",`${x.name} is back`,"They can sign in again with the same roles."); return; }
  if(a==="purge"){ const x=admOf(id), l=x.st==="Deleted"?ADM_DEL:OB_ADMINS; l.splice(l.indexOf(x),1); setSignOut(x.name); yToast("ok",`${x.name} is deleted forever`,"Their email can be used again."); return; }
  if(a==="delete"){ const x=admOf(id); admRemove(x); yToast("ok",`${x.name} is deleted`,"They’re in the Deleted tab for 30 days.","Undo",()=>{ admRestore(x); render(true); }); return; }
  if(a==="reqdel"){ admReqDel([OB_DELREQ.find(y=>y.id===id)]); return; }
  const x=OB_LISTREQ.find(y=>y.id===id); if(!x) return;
  if(a==="start"){ x.st="In progress"; x.mine=true; yToast("ok",`You started ${x.name}`,"It’s assigned to you."); }
  if(a==="listsent"){ x.st="Sent"; yToast("ok","List marked as sent",`${x.by} is told it’s ready.`); }
  if(a==="listcancel"){ x.st="Canceled"; yToast("ok","Request canceled",`${x.by} is told that no list is coming.`); } }

/* ---------- logged in as someone else: bar on every page ---------- */
const admMin=()=>`${Math.max(1,30-Math.floor((Date.now()-ADM.asT)/6e4))} min left`;
setInterval(()=>{ if(!ADM.as) return; if(Date.now()-ADM.asT>=18e5){ admBackMe("The 30 minutes are over."); return; } const e=$("[data-adm-left]"); if(e) e.textContent=admMin(); },2e4);
function admBackMe(why){ BR2.form=null; ADM.as=null; location.hash="admins"; render(); yToast("ok","You’re back in your account",why||"Gamal Admin · Super admin"); }
const admOffBar=offBar;
offBar=function(){ const a=ADM.as, b=$(".usr");
  if(a&&b){ if(!roleShell.orig) roleShell.orig=b.innerHTML; b.innerHTML=`<span class="yav yini yusr">${br2Ini(a.name)}</span><span class="l"><b>${esc(a.name)}</b><small>${esc(a.role)}</small></span>${I("chevron-down")}`; b.dataset.rs="adm"; b.setAttribute("aria-label",`Account: ${a.name}, ${a.role} (sample)`); }
  return (a?`<div class="yoff adm-as" role="status">${I("set-login")}<span>You’re logged in as <b>${esc(a.name)}</b> · actions are logged as “Gamal as ${esc(a.name.split(" ")[0])}” · <span data-adm-left>${admMin()}</span></span><button type="button" class="sb s sm" data-adm-return>Back To My Account</button></div>`:"")+admOffBar(); };

/* ---------- events ---------- */
document.addEventListener("click",e=>{ const t=e.target.closest("[data-adm-eye],[data-adm-tl],[data-adm-undel],[data-adm-g],[data-adm-ga],[data-adm-return],[data-adm-close],[data-adm-act],[data-adm-pt],[data-adm-export],[data-br2-act]"); 
  if(!t){ const r=e.target.closest("[data-adm-k] [data-br2-row], [data-adm-k] a.br2gc"); if(r) ADM.ret=r.matches("a")?`a.br2gc[href="${r.getAttribute("href")}"]`:`[data-br2-row="${r.dataset.br2Row}"] a.br2nm`; return; }
  const d=t.dataset;
  if(d.admReturn!==undefined){ admBackMe(); return; }
  if(d.admEye!==undefined){ BR2.form.show=!BR2.form.show; render(true); return; }
  if(d.admTl!==undefined){ ADM.tln=(ADM.tln||8)+8; render(true); return; }
  if(d.admUndel){ const x=admOf(d.admUndel); admRestore(x); BR2.form=null; BR2.tab.adma="All"; admClose(); yToast("ok",`${x.name} is back`,"They can sign in again with the same roles."); return; }
  if(d.admG){ const o=ADM.open; o.has(d.admG)?o.delete(d.admG):o.add(d.admG); render(true); return; }
  if(d.admGa){ admTog(`g:${d.admGa}`,!admKeys().filter(k=>k.startsWith(d.admGa)).every(k=>BR2.form.perm.has(k))); return; }
  if(d.br2Act){ if(!/^(go|adm):/.test(d.br2Act)||!admParse(location.hash.slice(1))) return; const pop=t.closest(".br2pw")?.querySelector("[data-br2-pop]"); if(pop) ADM.ret=`[data-br2-pop="${pop.dataset.br2Pop}"]`;
    else ADM.ret=`[data-br2-act="${d.br2Act}"]`;
    if(d.br2Act.startsWith("adm:")){ const [a,id]=d.br2Act.slice(4).split(/-(.+)/); BR2.pop=null; const px=ADM.cur&&ADM.cur.x; (px&&px.act||admDo)(a,id); render(true); } return; }
  if(d.admClose!==undefined){ admClose(); return; }
  if(d.admAct){ const [a,id]=d.admAct.split(/-(.+)/); admDo(a,id); if(a==="start") render(); else admClose(); return; }
  if(d.admPt){ ADM.tab=d.admPt; render(true); $(`[data-adm-pt="${CSS.escape(d.admPt)}"]`)?.focus(); return; }
  if(d.admExport!==undefined) admExport(); });
document.addEventListener("change",e=>{ const r=e.target.dataset&&e.target.dataset.admRole, f=BR2.form; if(!r||!f||!f.v.roles) return; const l=f.v.roles, i=l.indexOf(r); if(e.target.checked){ if(i<0) l.push(r); } else if(i>=0) l.splice(i,1); render(true); $(`[data-adm-role="${CSS.escape(r)}"]`)?.focus(); });
document.addEventListener("change",e=>{ const k=e.target.dataset&&e.target.dataset.admP, f=BR2.form; if(!k||!f||f.k!=="adm") return; admTog(k,e.target.checked); });
/* one permission, or a whole group ("g:Core/Admins/"); the ones that come from a role stay on */
function admTog(k,on){ const f=BR2.form, lock=new Set(f.v.roles?admRolePerm(f.v.roles):[]); (k.startsWith("g:")?admKeys().filter(x=>x.startsWith(k.slice(2))):[k]).forEach(x=>{ if(on) f.perm.add(x); else if(!lock.has(x)) f.perm.delete(x); }); render(true); }
M.addEventListener("input",e=>{ const m=e.target.dataset&&e.target.dataset.admMust, b=m&&M.querySelector("[data-adm-do]"); if(b) b.disabled=e.target.value.trim().toLowerCase()!==m.toLowerCase(); });
document.addEventListener("submit",e=>{ if(e.target.id!=="admform") return; e.preventDefault(); admSave(e.submitter&&e.submitter.dataset.admSave); });
document.addEventListener("keydown",e=>{ const p=ADM.cur; if(!p||!admParse(location.hash.slice(1))||M.open) return;
  if(p.v==="form"||p.view) return; /* 46-form-sheets.js */
  if(p.sheet){ const sh=$(".adm-sh"); if(!sh) return; if(e.key==="Escape"){ e.preventDefault(); admClose(); return; }
    if(e.key==="Tab"){ const f=[...sh.querySelectorAll("a[href],button:not([disabled])")]; if(!f.length) return; if(!sh.contains(document.activeElement)){ e.preventDefault(); f[0].focus(); } else if(e.shiftKey&&(document.activeElement===f[0]||document.activeElement.id==="admShT")){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey&&document.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus(); } } return; }
  if((e.key==="ArrowRight"||e.key==="ArrowLeft")&&e.target.closest&&e.target.closest(".adm [role=tablist],.adm-pt")){ const L=[...e.target.closest("[role=tablist]").querySelectorAll("[role=tab]")], i=L.indexOf(e.target); if(i<0) return; e.preventDefault(); L[(i+(e.key==="ArrowRight"?1:-1)+L.length)%L.length].click(); setTimeout(()=>$('.adm [role=tab][aria-selected=true],.adm-pt [aria-selected=true]')?.focus(),0); } });
