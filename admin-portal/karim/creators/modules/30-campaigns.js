/* =====================================================================
   Campaigns module (prefix cmp) — Figma page "Admin Portal…", sections
   19 (list & views), 20 (create campaign, EN + AR) and 21 (campaign page).
   ALL DATA BELOW IS SAMPLE DATA for design review.
   Owns: var OB_CAMPAIGNS. Reads (defensively): OB_BRANDS, OB_CONCEPTS.
   ===================================================================== */

/* ---- sample brands (fallback when the brands module is missing) ---- */
const CMP_BRANDS_LOCAL=[
  {id:"raw-african",name:"Raw African",ini:"RA",tone:"g",n:14,interests:["Skincare","Beauty","Lifestyle","Wellness","Fashion","Self-care"],tag:"@rawafrican"},
  {id:"breadfast",name:"Breadfast",ini:"Bf",tone:"r",n:9,interests:["Food","Groceries","Family","Ramadan"],tag:"@breadfast"},
  {id:"juhayna",name:"Juhayna",ini:"Ju",tone:"b",n:6,interests:["Food","Health","Family","Kids"],tag:"@juhayna"},
  {id:"oppo",name:"OPPO",ini:"OP",tone:"g",n:11,interests:["Tech","Photography","Gaming","Lifestyle"],tag:"@oppoegypt"},
  {id:"rabbit",name:"Rabbit",ini:"Rb",tone:"a",n:4,interests:["Groceries","Delivery","Food"],tag:"@rabbitmart"},
  {id:"homzmart",name:"Homzmart",ini:"Hz",tone:"k",n:7,interests:["Home","Decor","Lifestyle"],tag:"@homzmart"},
  {id:"cottonil",name:"Cottonil",ini:"Co",tone:"b",n:12,interests:["Fashion","Kids","Lifestyle"],tag:"@cottonil"},
  {id:"noon",name:"Noon",ini:"No",tone:"a",n:3,interests:["Shopping","Tech","Fashion"],tag:"@noon"}];
function cmpBrandName(x){ if(!x) return ""; if(typeof x.name==="string") return x.name; if(x.name&&x.name.en) return x.name.en; return x.nameEn||x.title||x.id||""; }
function cmpBrands(){
  const ext=(typeof OB_BRANDS!=="undefined"&&Array.isArray(OB_BRANDS))?OB_BRANDS:[];
  const out=CMP_BRANDS_LOCAL.map(b=>{ const x=ext.find(e=>e&&(e.id===b.id||cmpBrandName(e).toLowerCase()===b.name.toLowerCase())); return x?{...b,id:x.id||b.id,logo:x.logo||null,name:cmpBrandName(x)||b.name}:b; });
  ext.forEach(e=>{ if(!e||out.some(b=>b.id===e.id)) return; const nm=cmpBrandName(e); if(!nm) return; out.push({id:e.id,name:nm,ini:(typeof e.initials==="string"&&e.initials.length<=3?e.initials:nm.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()),logo:typeof e.logo==="string"?e.logo:null,tone:e.tone||"n",n:OB_CAMPAIGNS.filter(c=>c.brandId===e.id&&!c.deleted).length,interests:Array.isArray(e.interests)&&e.interests.length?e.interests:["Lifestyle","Beauty","Food","Tech"],tag:"@"+String(e.id)}); });
  return out;
}
function cmpBrand(id){ return cmpBrands().find(b=>b.id===id)||{id,name:id||"Brand",ini:"?",tone:"n",n:0,interests:[]}; }
const cmpLogo=(b,cls)=>`<span class="cmp-logo t-${b.tone||"n"}${cls?" "+cls:""}${b.logo?" im":""}" aria-hidden="true">${b.logo?`<img src="${esc(b.logo)}" alt="">`:esc(b.ini)}</span>`;

/* ---- sample campaigns (8 rows stand in for page 1 of 325) ---- */
var OB_CAMPAIGNS=[
  {id:"winter-glow",num:356,brandId:"raw-african",type:"UGC",status:"Published",created:"Nov 10",ts:20261110,am:"Mariam Fouad",amFace:"mariam",
   en:{t:"Winter glow",d:"Show your winter skincare routine with Raw African’s serum — real skin, real light, no filters.",r:"Film in daylight, show the product label, no other brands."},
   ar:{t:"توهّج الشتاء",d:"شاركينا روتين العناية ببشرتك في الشتاء مع سيروم جلوي — بشرة حقيقية وإضاءة طبيعية بدون فلاتر.",r:""},
   concepts:2,waiting:1,del:12,total:20,review:6,day:34,noUpd:12,lateN:2,budget:40000,spent:18500,deduct:1000,interests:["Skincare","Beauty"],
   post:{on:true,pl:["Instagram","TikTok"],code:true,ins:true},media:["serum","lipstick","perfume","yoga"],flag:"No update",dd:[3,3,2,0],slots:[8,10],appsWaiting:1,accRate:80,appTxt:"10 applied · 8 accepted · 1 rejected · 0 on backup",
   attention:["No update for 12 days","6 videos waiting for your review","2 creators late","Arabic title missing"],cities:"Cairo, Giza, Alexandria",tiers:"Tier 1, Tier 2, Tier 3"},
  {id:"ramadan-menu",num:355,brandId:"breadfast",type:"Activation",status:"Published",created:"Nov 17",ts:20261117,am:"Omar Nabil",
   en:{t:"Ramadan menu",d:"Visit a Breadfast pop-up, try the Ramadan menu and share your iftar.",r:"Show the menu board and tag the branch."},ar:{t:"منيو رمضان",d:"زوروا متجر بريدفاست وجرّبوا منيو رمضان وشاركونا الإفطار.",r:"اظهروا لوحة المنيو واذكروا الفرع."},
   concepts:1,waiting:0,del:4,total:10,review:2,day:27,noUpd:11,lateN:1,budget:20000,spent:8000,deduct:0,interests:["Food","Ramadan"],post:{on:true,pl:["Instagram"],code:false,ins:true},media:["acai","phone","pasta","burger"],flag:"No update",dd:[1,2,1,0],slots:[4,6],appsWaiting:0,accRate:67,appTxt:"6 applied · 4 accepted · 2 rejected · 0 on backup"},
  {id:"summer-cups",num:354,brandId:"juhayna",type:"UGC",status:"Published",created:"Dec 2",ts:20261202,am:"Salma Adel",amFace:"salma",mine:true,
   en:{t:"Summer cups",d:"Make a cool summer drink with Juhayna and film it your way.",r:"Show the pack, no other brands."},ar:{t:"أكواب الصيف",d:"حضّروا مشروب صيفي منعش مع جهينة وصوّروه بطريقتكم.",r:"اظهروا العبوة بدون علامات أخرى."},
   concepts:3,waiting:2,del:18,total:24,review:3,day:12,noUpd:2,lateN:2,budget:48000,spent:36000,deduct:500,interests:["Food","Health"],post:{on:true,pl:["Instagram","TikTok"],code:true,ins:false},media:["phone","sneakers","sunset","latte"],flag:"Late",dd:[6,8,2,0],slots:[12,12],appsWaiting:2,accRate:86,appTxt:"14 applied · 12 accepted · 2 rejected · 0 on backup"},
  {id:"reno12-launch",num:353,brandId:"oppo",type:"UGC",status:"Published",created:"Dec 11",ts:20261211,am:"Youssef Ali",mine:true,
   en:{t:"Reno12 launch",d:"Unbox the new Reno12 and show off its portrait mode.",r:"Film on the Reno12, show the box."},ar:{t:"إطلاق رينو12",d:"افتحوا علبة رينو12 الجديد واستعرضوا وضع البورتريه.",r:"صوّروا بموبايل رينو12 واظهروا العلبة."},
   concepts:2,waiting:0,del:6,total:30,review:1,day:3,noUpd:0,lateN:0,budget:90000,spent:18000,deduct:0,interests:["Tech","Photography"],post:{on:true,pl:["Instagram","TikTok","YouTube"],code:false,ins:true},media:["sneakers","laptop","suitcase","phone"],dd:[4,2,0,0],slots:[10,15],appsWaiting:3,accRate:71,appTxt:"14 applied · 10 accepted · 4 rejected · 0 on backup"},
  {id:"20-minute-delivery",num:352,brandId:"rabbit",type:"UGC",status:"Draft",created:"Dec 12",ts:20261212,am:"Mariam Fouad",amFace:"mariam",
   en:{t:"20-minute delivery",d:"Order from Rabbit and film the doorbell moment — 20 minutes or less.",r:"Show the app timer."},ar:{t:"توصيل في ٢٠ دقيقة",d:"اطلبوا من رابيت وصوّروا لحظة وصول الطلب — في ٢٠ دقيقة أو أقل.",r:"اظهروا العدّاد في التطبيق."},
   concepts:0,waiting:0,del:0,total:16,review:0,day:0,noUpd:0,lateN:0,budget:30000,spent:0,deduct:0,interests:["Groceries","Delivery"],post:{on:true,pl:["Instagram","TikTok"],code:true,ins:false},media:[],dd:[0,0,0,0],slots:[0,8],appsWaiting:0,accRate:0,appTxt:"No applications yet"},
  {id:"home-makeover",num:351,brandId:"homzmart",type:"Activation",status:"Completed",created:"Oct 28",ts:20261028,am:"Omar Nabil",doneDays:19,ended:"Nov 16",
   en:{t:"Home makeover",d:"Pick a Homzmart piece and film the before and after.",r:"Show the room before and after."},ar:{t:"تجديد البيت",d:"اختاروا قطعة من هومزمارت وصوّروا قبل وبعد.",r:"اظهروا الغرفة قبل وبعد."},
   concepts:1,waiting:0,del:12,total:12,review:0,day:19,noUpd:0,lateN:0,budget:24000,spent:24000,deduct:0,interests:["Home","Decor"],post:{on:false,pl:[],code:false,ins:false},media:["candle","perfume","latte","plant"],dd:[5,6,1,0],slots:[6,6],appsWaiting:0,accRate:75,appTxt:"8 applied · 6 accepted · 2 rejected · 0 on backup",reason:"All videos delivered"},
  {id:"back-to-school",num:350,brandId:"cottonil",type:"UGC",status:"Published",created:"Nov 23",ts:20261123,am:"Salma Adel",amFace:"salma",
   en:{t:"Back to school",d:"Style a back-to-school look with Cottonil basics.",r:"Show the label, natural light."},ar:{t:"العودة للمدارس",d:"نسّقوا إطلالة العودة للمدارس مع أساسيات قطونيل.",r:"اظهروا الماركة وإضاءة طبيعية."},
   concepts:2,waiting:0,del:9,total:18,review:2,day:21,noUpd:10,lateN:2,budget:36000,spent:18000,deduct:500,interests:["Fashion","Kids"],post:{on:true,pl:["Instagram"],code:true,ins:true},media:["laptop","sneakers","jeans","handbag"],dd:[3,5,1,0],slots:[9,9],appsWaiting:0,accRate:90,appTxt:"10 applied · 9 accepted · 1 rejected · 0 on backup"},
  {id:"yellow-friday",num:349,brandId:"noon",type:"UGC",status:"Canceled",created:"Nov 18",ts:20261118,am:"Nada Samy",ended:"Dec 2",
   en:{t:"Yellow Friday",d:"Show your best Yellow Friday finds from Noon.",r:"Show the order screen."},ar:{t:"الجمعة الصفراء",d:"وروّنا أحلى مشترياتكم في الجمعة الصفراء من نون.",r:"اظهروا شاشة الطلب."},
   concepts:1,waiting:0,del:2,total:8,review:0,day:14,noUpd:0,lateN:0,budget:16000,spent:4000,deduct:0,interests:["Shopping"],post:{on:true,pl:["TikTok"],code:true,ins:false},media:["acai","handbag"],dd:[1,1,0,0],slots:[4,8],appsWaiting:0,accRate:50,appTxt:"8 applied · 4 accepted · 4 rejected · 0 on backup",reason:"Brand moved the sale dates",by:"Mariam Fouad"}];

/* ---- sample concepts per campaign (fallback when the concepts module has none) ---- */
const CMP_CONCEPTS_LOCAL={
  "winter-glow":[{id:"glow-serum-routine",num:365,name:"Glow serum routine",type:"Product",status:"Published",cr:"5 / 5",del:8,total:12,late:2,p:[1000,2000,3500]},{id:"in-store-skin-check",num:366,name:"In-store skin check",type:"Branch visit",status:"Published",cr:"3 / 5",del:4,total:8,late:0,p:[1200,2200,null]}],
  "ramadan-menu":[{id:"iftar-pop-up-visit",num:360,name:"Iftar pop-up visit",type:"Branch visit",status:"Published",cr:"4 / 6",del:4,total:10,late:0,p:[1500,2000,null]}],
  "summer-cups":[{id:"cool-cup-recipe",num:361,name:"Cool cup recipe",type:"Product",status:"Published",cr:"6 / 6",del:9,total:12,late:1,p:[1000,2000,3000]},{id:"beach-day-pack",num:362,name:"Beach day pack",type:"Product",status:"Published",cr:"4 / 4",del:6,total:8,late:1,p:[1000,2000,3000]},{id:"family-picnic",num:363,name:"Family picnic",type:"Product",status:"Draft",cr:"2 / 2",del:3,total:4,late:0,p:[1000,2000,null]}],
  "reno12-launch":[{id:"reno12-unboxing",num:358,name:"Reno12 unboxing",type:"Product",status:"Published",cr:"6 / 8",del:4,total:16,late:0,p:[2000,3000,4500]},{id:"portrait-mode-test",num:359,name:"Portrait mode test",type:"Product",status:"Published",cr:"4 / 7",del:2,total:14,late:0,p:[2000,3000,4500]}],
  "home-makeover":[{id:"before-and-after-room",num:340,name:"Before and after room",type:"Branch visit",status:"Completed",cr:"6 / 6",del:12,total:12,late:0,p:[1500,2000,null]}],
  "back-to-school":[{id:"school-look",num:347,name:"School look",type:"Product",status:"Published",cr:"5 / 5",del:5,total:10,late:1,p:[1000,2000,3000]},{id:"pyjama-night",num:348,name:"Pyjama night",type:"Product",status:"Published",cr:"4 / 4",del:4,total:8,late:0,p:[1000,2000,3000]}],
  "yellow-friday":[{id:"yellow-friday-haul",num:344,name:"Yellow Friday haul",type:"Product",status:"Canceled",cr:"4 / 8",del:2,total:8,late:0,p:[1000,2000,3000]}]};
function cmpConcepts(c){
  const ext=(typeof OB_CONCEPTS!=="undefined"&&Array.isArray(OB_CONCEPTS))?OB_CONCEPTS.concat(CNC_MORE).filter(x=>x&&!x.deleted&&(x.camp===c.id||x.campaignId===c.id||x.campaign===c.id)):[];
  const loc=CMP_CONCEPTS_LOCAL[c.id]||[];
  if(!ext.length) return loc.map(l=>{ const [att,sl]=String(l.cr).split("/").map(v=>+v.trim()); return {...l,tiers:[1,2,3].filter(t=>l.p[t-1]!=null),att,slots:sl,wait:l.wait||0,paused:CMP.cPaused.has(l.id)}; });
  return ext.map(x=>{ const nm=typeof x.en==="string"?x.en:typeof x.name==="string"?x.name:(x.name&&x.name.en)||x.nameEn||x.title||x.id;
    const L=loc.find(l=>l.name.toLowerCase()===String(nm).toLowerCase())||{}, tiers=Array.isArray(x.tiers)?x.tiers:[1,2,3], base=[1000,2000,3000];
    const tot=L.total??(x.vid?x.vid.total:(x.slots||0)), del=L.del??(x.vid?x.vid.done:0), late=L.late??(Array.isArray(x.team)?x.team.filter(t=>t&&t.late).length:0);
    const reqs=(typeof OB_REQUESTS!=="undefined"&&Array.isArray(OB_REQUESTS))?OB_REQUESTS.concat(REQ_MORE).filter(r=>r&&r.concept===x.id&&r.st==="Applicant").length:0;
    return {id:x.id,num:x.no||x.num||"",name:nm,type:x.type||"Product",status:x.status||"Published",cr:L.cr||(x.slots?`${Math.min(x.att||0,x.slots)} / ${x.slots}`:"—"),del,total:tot,late,p:L.p||[1,2,3].map(t=>tiers.includes(t)?base[t-1]:null),
      tiers,slots:x.slots,att:x.slots!=null?Math.min(x.att||0,x.slots):null,wait:(+x.wBase||0)+reqs,paused:CMP.cPaused.has(x.id)}; });
}
/* ---- Figma totals; 42-more-samples.js fills CMP_MORE up to them ---- */
const CMP_BASE={All:325,Draft:12,Published:52,Completed:248,Canceled:13};
const cmpAll=()=>OB_CAMPAIGNS.concat(CMP_MORE), cmpCount=k=>cmpAll().filter(c=>!c.deleted&&(k==="All"||c.status===k)).length;

/* ---- state ---- */
const CMP={tab:"All",q:"",qf:{noupd:false,late:false,mine:false},view:"table",sort:{k:"created",dir:1},sel:new Set(),selAll:false,pop:null,
  f:{st:[],ty:[],br:[],am:"Any",from:"",to:"",del:"without"},fd:null,sheet:false,cols:{type:1,status:1,am:1,concepts:1,videos:1,timing:1},
  forceEmpty:false,forceEmptyTab:false,apps:{},appF:"",bsheet:null,cPaused:new Set(),lastHash:null,dlgHash:null,dlgBack:null,actF:"all",det:{},edit:null,brOpen:false};
const CMP_AMS=["Mariam Fouad","Omar Nabil","Salma Adel","Youssef Ali","Nada Samy","Gamal Admin"];
const CMP_TABS=["overview","concepts","applications","pricing","requirements","translations","activity"];
const cmpById=id=>OB_CAMPAIGNS.find(c=>c.id===id&&!c.deleted)||CMP_MORE.find(c=>c.id===id&&!c.deleted);
function cmpSyncConcepts(){ OB_CAMPAIGNS.forEach(c=>{ const n=cmpConcepts(c).length; if(n||CMP_CONCEPTS_LOCAL[c.id]) c.concepts=n; }); }
const cmpBr=c=>cmpBrand(c.brandId);
/* a live campaign is stored as "Published" and shown as "Active". Concepts keep the word "Published": they have their own Active switch. */
const cmpSt=s=>s==="Published"?"Active":s, cmpStPill=s=>`<span class="cmp-pill ${cmpTone[s]||"n"}"><i></i>${esc(cmpSt(s))}</span>`;
const cmpTone={Published:"g",Draft:"n",Completed:"b",Canceled:"r",Applied:"b",Approved:"g",Backup:"a","Auto-rejected":"n",Rejected:"r"};
const cmpPill=s=>`<span class="cmp-pill ${cmpTone[s]||"n"}"><i></i>${esc(s)}</span>`;
const cmpAm=c=>`<span class="cmp-am">${c.amFace?`<img src="${A("face-"+c.amFace)}" alt="">`:`<span class="cmp-ini avc i${nHue(c.am)}" aria-hidden="true">${c.am.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase()}</span>`}<span>${esc(c.am)}</span></span>`;
const cmpBar=(v,t,cls)=>`<span class="cmp-bar${cls?" "+cls:""}" role="img" aria-label="${v} of ${t}"><i style="width:${t?Math.min(100,v/t*100):0}%"></i></span>`;
const cmpLE=n=>fmt(n)+" LE";

/* ---- extra icons (vuesax/linear look) ---- */
(function(){ const s=document.querySelector("svg symbol"); if(!s||document.getElementById("i-cmp-cal")) return; s.parentNode.insertAdjacentHTML("beforeend",
  '<symbol id="i-cmp-cal" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16" rx="4"/><path d="M8 2.5v3M16 2.5v3M3 9.5h18"/><path d="M10.5 13.2v4.6l4-2.3z"/></symbol>'+
  '<symbol id="i-cmp-hex" viewBox="0 0 24 24"><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M12 8v5M12 16h.01"/></symbol>'+
  '<symbol id="i-cmp-rows" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/></symbol>'); })();

/* ---------------------------------------------------------------------
   Routing
   --------------------------------------------------------------------- */
const CMP_WZV=["1","2","3","4","5","6","3-blocked","done","leave","1-nomatch","1-addbrand","1-added","5-before","5-calculating"];
const CMP_RX=/^campaign-(.+?)(?:-as-(draft|published|completed|canceled))?(?:-(overview|concepts|concepts-menu|applications|applications-menu|menu|pricing|requirements|translations|activity|edit|delete|cancel|complete))?$/;
/* ids can end like an action ("ramadan-menu"), so try the whole id first */
const cmpMatch=h=>{ const id=h.replace(/^campaign-/,""); return id!==h&&cmpById(id)?[h,id]:h.match(CMP_RX); };
const CMP_LISTV=["menu","selected","filters","cards","cards-selected","empty","noresults","emptytab"];
MODROUTES.push(h=>{
  if(h==="campaigns"||h==="concepts"||CMP_LISTV.some(v=>h==="campaigns-"+v)||CC_PRE[h.slice(10)]&&h.startsWith("campaigns-")||h.startsWith("campaigns-open-")&&cmpById(h.slice(15))) return {r:"campaigns"};
  const w=h.match(/^campaign-new(?:-(.+))?$/); if(w&&(!w[1]||CMP_WZV.includes(w[1]))) return {r:"campaign-new"};
  const wb=h.match(/^campaign-new-([a-z0-9-]+)$/); if(wb&&cmpBrands().some(b=>b.id===wb[1])) return {r:"campaign-new"};
  const m=cmpMatch(h);
  if(m&&cmpById(m[1])) return {r:m[3]==="delete"?"campaigns":"campaign"};
  return null;
});
MODNAV["campaigns"]="campaigns"; MODNAV["campaign"]="campaigns"; MODNAV["campaign-new"]="campaigns";
function cmpHash(){ return location.hash.slice(1); }
function cmpParse(){ const m=cmpMatch(cmpHash()); if(!m||!cmpById(m[1])) return null;
  let sub=m[3]||"overview", menu=null; if(sub==="menu"){ sub="overview"; menu="page"; } else if(/-menu$/.test(sub)){ sub=sub.slice(0,-5); menu=sub; }
  return {id:m[1],as:m[2]?m[2][0].toUpperCase()+m[2].slice(1):null,sub,menu}; }

/* presets for the per-frame hashes (applied once when the hash changes) */
function cmpListPreset(h){
  if(CMP.lastHash===h) return; CMP.lastHash=h; CNC.pop=null; CNC.rsel.clear(); ccPreset(h);
  const v=h.startsWith("campaigns-")?h.slice(10):"";
  if(CMP.preset==="noresults"){ CMP.q=""; CMP.qf.mine=false; }
  if(CMP.preset==="emptytab"||CMP.preset==="filters") { CMP.tab="All"; }
  Object.assign(CMP,{pop:null,sheet:false,forceEmpty:false,forceEmptyTab:false,selAll:false,sel:new Set(),preset:v});
  if(v==="menu"){ CMP.view="table"; CMP.pop="row:winter-glow"; }
  if(v==="selected"){ CMP.view="table"; ["winter-glow","ramadan-menu","back-to-school"].forEach(i=>cmpById(i)&&CMP.sel.add(i)); }
  if(v==="filters"){ CMP.view="table"; CMP.fd={st:["Published"],ty:["UGC"],br:["raw-african","juhayna"],am:"Mariam Fouad",from:"2026-11-01",to:"2026-12-15",del:"without"}; CMP.sheet=true; CMP.brOpen=false; }
  if(v==="cards") CMP.view="cards";
  if(v==="cards-selected"){ CMP.view="cards"; ["winter-glow","ramadan-menu","20-minute-delivery"].forEach(i=>cmpById(i)&&CMP.sel.add(i)); }
  if(v==="empty") CMP.forceEmpty=true;
  if(v==="noresults"){ CMP.view="table"; CMP.q="raw african winter"; CMP.qf.mine=true; CMP.tab="All"; }
  if(v==="emptytab"){ CMP.view="table"; CMP.tab="Canceled"; CMP.forceEmptyTab=true; }
}

/* ---------------------------------------------------------------------
   19 · List & views
   --------------------------------------------------------------------- */
function cmpRows(){
  if(CMP.forceEmpty) return [];
  let r=cmpAll().filter(c=>{ const del=!!c.deleted; return CMP.f.del==="with"?true:CMP.f.del==="only"?del:!del; });
  if(CMP.tab!=="All") r=r.filter(c=>c.status===CMP.tab);
  if(CMP.forceEmptyTab) r=r.filter(c=>c.status!=="Canceled");
  const q=CMP.q.trim().toLowerCase();
  if(q) r=r.filter(c=>`${c.en.t} ${cmpBr(c).name} #${c.num} ${c.num} ${c.id} ${c.ar.t}`.toLowerCase().includes(q.replace(/^#/,""))||q.length>1&&ccOf(c.id).some(k=>ccHit(k,q.replace(/^#/,""))));
  if(CMP.qf.noupd) r=r.filter(c=>c.noUpd>=10);
  if(CMP.qf.late) r=r.filter(c=>c.lateN>0);
  if(CMP.qf.mine) r=r.filter(c=>c.mine);
  const f=CMP.f;
  if(f.st.length) r=r.filter(c=>f.st.includes(c.status));
  if(f.ty.length) r=r.filter(c=>f.ty.includes(c.type));
  if(f.br.length) r=r.filter(c=>f.br.includes(c.brandId));
  if(f.am!=="Any") r=r.filter(c=>c.am===f.am);
  const d2n=s=>s?+s.replace(/-/g,""):null, fr=d2n(f.from), to=d2n(f.to);
  if(fr) r=r.filter(c=>c.ts>=fr); if(to) r=r.filter(c=>c.ts<=to);
  const att=c=>(c.status==="Published"?100:c.status==="Draft"?50:0)+(c.noUpd||0)+(c.lateN||0)*3+(c.waiting||0);
  const k=CMP.sort.k, dir=CMP.sort.dir, ord={Draft:0,Published:1,Completed:2,Canceled:3};
  const val=c=>k==="created"?c.num:k==="status"?ord[c.status]:k==="concepts"?c.concepts:k==="videos"?(c.total?c.del/c.total:0):att(c);
  return r.slice().sort((a,b)=>(val(b)-val(a))*dir);
}
function cmpFiltersOn(){ const f=CMP.f; return f.st.length+f.ty.length+(f.br.length?1:0)+(f.am!=="Any"?1:0)+((f.from||f.to)?1:0)+(f.del!=="without"?1:0); }
const flagTip=c=>c.flag==="Late"?`${c.lateN} creator${c.lateN===1?" is":"s are"} late`:`No update for ${c.noUpd} days`;
function cmpTiming(c){
  if(c.status==="Draft") return `<span>Not published yet</span>`;
  if(c.status==="Completed") return `<span>Done in ${c.doneDays||c.day} days</span>`;
  if(c.status==="Canceled") return `<span>Canceled on ${esc(c.ended||"Dec 2")}</span>`;
  const sub=c.noUpd>=10?`No update for ${c.noUpd} days`:c.lateN>1?`${c.lateN} creators late`:"";
  return `<span>Day ${c.day}</span>${sub?`<small class="cmp-warn">${sub}</small>`:""}`;
}
function cmpMenu(c,ctx){
  const it=(ic,label,a,hint,o={})=>`<button type="button" role="menuitem" class="${o.d?"d":""}" data-cmp="mi" data-a="${a}" data-id="${c.id}"${o.off?" disabled":""}>${I(ic)}<span>${label}</span>${hint?`<em>${hint}</em>`:""}</button>`;
  const live=c.status==="Published", ro=c.status==="Completed"||c.status==="Canceled";
  return `<div class="cmp-pop cmp-menu" id="cmp-pop" role="menu" aria-label="Actions for ${esc(c.en.t)}" data-for="${ctx}">
    <p class="cmp-mh">Open</p>${it("user","View campaign","view")}${it("cmp-cal","Concepts","concepts",String(cmpConcepts(c).length||c.concepts))}${it("clock","Applications","applications",c.appsWaiting?`${c.appsWaiting} waiting`:"")}${it("clock","Activity","activity")}
    <p class="cmp-mh">Manage</p>${it("pencil","Edit campaign","edit","",{off:ro})}${it("cmp-cal","Add a concept","addconcept","",{off:ro})}${it("clipboard-check","Copy campaign link","copy")}
    <p class="cmp-mh">Status</p>${c.status==="Draft"?it("circle-check","Publish","publish",c.concepts?"":"Needs a concept"):it("circle-check","Mark as completed","complete",`${c.del}/${c.total} done`,{off:!live})}${it("close-circle","Cancel campaign","cancel","",{d:1,off:!live})}${it("trash","Delete campaign","delete",c.status==="Draft"?"Can’t be undone":"Drafts only",{d:1,off:c.status!=="Draft"})}</div>`;
}
function cmpBulk(rows){
  const ids=[...CMP.sel].map(cmpById).filter(Boolean), pub=ids.filter(c=>c.status==="Published").length, dr=ids.filter(c=>c.status==="Draft").length, n=ids.length;
  const cancelL=dr&&pub?`Cancel ${pub} published`:`Cancel ${pub} campaign${pub===1?"":"s"}`;
  const delL=dr?`Delete ${dr} draft${dr===1?"":"s"}`:"Delete (drafts only)";
  return selBar(n,"campaign",n>=cmpRows().length?"":`<button type="button" class="lk" data-cmp="bulk-all">Select all ${fmt(cmpRows().length)}</button>`,[
    ["p","user","Account manager",'data-cmp="bulk-am"',1,"Change account manager"],["s","download","Export",'data-cmp="bulk-export"',1,"Export list"],0,
    ["d","close-circle","Cancel",'data-cmp="bulk-cancel"',pub,pub?cancelL:"Only active campaigns can be canceled"],["d","trash","Delete",'data-cmp="bulk-delete"',dr,dr?delL:"Only drafts can be deleted"]],'data-cmp="bulk-clear"');
}
function cmpTable(rows){
  const C=CMP.cols, ids=rows.map(c=>c.id), nS=ids.filter(i=>CMP.sel.has(i)).length;
  const sh=(k,l)=>`<button type="button" class="cmp-sh" data-cmp="sort" data-v="${k}" aria-label="Sort by ${l}">${l}${I(CMP.sort.k===k&&CMP.sort.dir<0?"chevron-up":"chevron-down")}</button>`;
  const ari=k=>CMP.sort.k===k?` aria-sort="${CMP.sort.dir>0?"descending":"ascending"}"`:"";
  return `<div class="cmp-tw"><table class="cmp-tab"><thead><tr>
    <th class="cmp-cbc"><input type="checkbox" class="ck" data-cmpsel="page" aria-label="Select all on this page" ${nS&&nS===ids.length?"checked":""} data-ind="${nS>0&&nS<ids.length?1:0}"></th>
    <th${ari("created")}>${sh("created","Campaign · created")}</th>${C.type?`<th class="cmp-h1">Type</th>`:""}${C.status?`<th${ari("status")}>${sh("status","Status")}</th>`:""}${C.am?`<th class="cmp-h2">Account manager</th>`:""}${C.concepts?`<th${ari("concepts")}>${sh("concepts","Concepts")}</th>`:""}${C.videos?`<th${ari("videos")}>${sh("videos","Videos delivered")}</th>`:""}${C.timing?"<th>Timing</th>":""}<th class="cmp-ac">Actions</th></tr></thead><tbody>
    ${rows.map(c=>{ const b=cmpBr(c), on=CMP.sel.has(c.id); return `<tr class="${on?"sel":""}" data-cmpopen="${c.id}" ${sumRow("camp",c.id)}>
      <td class="cmp-cbc"><input type="checkbox" class="ck" data-cmpsel="${c.id}" aria-label="Select ${esc(c.en.t)}" ${on?"checked":""}></td>
      <td><div class="cmp-who">${cmpLogo(b)}<div><a href="#campaign-${c.id}" class="cmp-nm" ${sumLink("camp",c.id)}>${esc(c.en.t)}</a><small>${esc(b.name)} · #${c.num} · ${esc(c.created)}</small></div></div></td>
      ${C.type?`<td class="cmp-h1">${typeTag(c.type)}</td>`:""}${C.status?`<td>${cmpStPill(c.status)}</td>`:""}${C.am?`<td class="cmp-h2">${cmpAm(c)}</td>`:""}
      ${C.concepts?`<td><div class="cmp-two">${c.concepts?`<a class="cc-n" href="#campaign-${c.id}-concepts" data-tip="See its concepts">${lxN(c.concepts,"concept")}</a>`:`<span>No concepts</span>`}${ccFound(c)}${c.waiting?`<small class="cmp-warn">${c.waiting} waiting</small>`:c.status==="Draft"&&!c.concepts?`<small>add one</small>`:""}</div></td>`:""}
      ${C.videos?`<td><div class="cmp-vd"><b>${c.del} of ${c.total}</b>${cmpBar(c.del,c.total,c.status==="Canceled"?"mut":"")}</div></td>`:""}
      ${C.timing?`<td><div class="cmp-two">${cmpTiming(c)}</div></td>`:""}
      <td class="cmp-ac">${qActs([qBtn("eye","View campaign",`data-cmp="mi" data-a="view" data-id="${c.id}"`),qBtn("edit-2","Edit campaign",`data-cmp="mi" data-a="edit" data-id="${c.id}"`,{why:c.status==="Completed"||c.status==="Canceled"?`${c.status} campaigns can’t be edited`:""})],qBtn("ellipsis","More actions",`id="cmp-mb-${c.id}" data-cmp="rowmenu" data-id="${c.id}" aria-haspopup="menu" aria-expanded="${CMP.pop==="row:"+c.id}"`,{aria:"Actions for "+esc(c.en.t)}))}</td></tr>`; }).join("")}
    </tbody></table></div>`;
}
function cmpCards(rows){
  const ids=rows.map(c=>c.id), nS=ids.filter(i=>CMP.sel.has(i)).length;
  return `<div class="cmp-chd"><label class="cmp-ckl"><input type="checkbox" class="ck" data-cmpsel="page" ${nS&&nS===ids.length?"checked":""} data-ind="${nS>0&&nS<ids.length?1:0}">${nS?`${nS} of ${ids.length} on this page selected`:"Select all on this page"}</label><span class="cmp-srt">Sorted by: needs attention first</span></div>
  <div class="cmp-cards${CMP.sel.size?" selecting":""}">${rows.map(c=>{ const b=cmpBr(c), on=CMP.sel.has(c.id), pct=c.budget?Math.round(c.spent/c.budget*100):0;
    // Three pictures like the creator card; past 3 videos the last one counts the rest (itself included).
    const pics=c.media.slice(0,Math.min(c.del,3)), rest=c.del>3?c.del-2:0;
    const media=pics.length?`<div class="cmp-md">${pics.map((m,i)=>`<span class="cmp-th${rest&&i===2?" more":""}"><img src="${A("ugc-"+m)}" alt="">${rest&&i===2?`<b>+${rest}</b>`:""}</span>`).join("")}</div>`:`<div class="cmp-md none">${I("cmp-cal")}No videos yet</div>`;
    const tm=c.status==="Draft"?`${I("clock")}<b>Not live</b>`:c.status==="Completed"?`${I("clock")}<b>Done</b>&nbsp;· ${c.doneDays} days`:c.status==="Canceled"?`${I("clock")}<b>Canceled</b>&nbsp;· ${esc(c.ended)}`:`${I("clock")}<b>Day ${c.day}</b>`;
    return `<article class="cmp-card${on?" sel":""}" ${sumRow("camp",c.id)} aria-label="${esc(c.en.t)}"><div class="cmp-cm">${media}<span class="cmp-cst">${cmpStPill(c.status)}${c.flag?`<em class="cmp-vfl${c.flag==="Late"?" r":""}" role="img" aria-label="${flagTip(c)}" data-tip="${flagTip(c)}">${c.flag==="Late"?"Late":I("info-circle")+"No update"}</em>`:""}</span><span class="cs" data-tip="${on?"Deselect":"Select \u00b7 Shift-click to select a range"}"><input type="checkbox" class="ck" data-cmpsel="${c.id}" aria-label="Select ${esc(c.en.t)}" ${on?"checked":""}></span>${cmpLogo(b,"lg")}</div>
      <div class="cmp-cb"><div class="cmp-ct"><a href="#campaign-${c.id}" ${sumLink("camp",c.id)}>${esc(c.en.t)}</a>${typeTag(c.type)}</div>
      <div class="cmp-cs"><span>${esc(b.name)} · #${c.num}</span><span class="cmp-tm">${tm}</span></div>
      <div class="cmp-cam">${cmpAm(c)}</div>
      <div class="cmp-kp"><span><b>${c.del}/${c.total}</b>Videos</span><span><b>${c.concepts}</b>Concepts</span><span><b>${pct}%</b>Budget used</span></div>
      <div class="cact"><a class="btn pri sm vp" href="#campaign-${c.id}">${I("eye")}View</a><button type="button" class="ib2" data-cmp="mi" data-a="addconcept" data-id="${c.id}" data-tip="Add a concept" aria-label="Add a concept to ${esc(c.en.t)}">${I("plus")}</button><button type="button" class="ib2" id="cmp-mb-${c.id}" data-cmp="rowmenu" data-id="${c.id}" aria-haspopup="menu" aria-expanded="${CMP.pop==="row:"+c.id}" data-tip="More actions" aria-label="Actions for ${esc(c.en.t)}">${I("ellipsis")}</button></div></div></article>`; }).join("")}</div>`;
}
function cmpSheet(){
  const d=CMP.fd; if(!d) return "";
  const n=d.st.length+d.ty.length+(d.br.length?1:0)+(d.am!=="Any"?1:0)+((d.from||d.to)?1:0)+(d.del!=="without"?1:0);
  const save=CMP.f; CMP.f=d; const m=cmpRows().length; CMP.f=save;
  const chip=(k,v)=>`<button type="button" class="cmp-fc" aria-pressed="${d[k].includes(v)}" data-cmp="fchip" data-k="${k}" data-v="${v}">${cmpSt(v)}</button>`;
  const brs=cmpBrands(), brTxt=d.br.length?d.br.map(i=>cmpBrand(i).name).join(", "):"All brands";
  const rad=(v,l)=>`<label class="cmp-rad${d.del===v?" on":""}"><input type="radio" name="cmp-fdel" value="${v}" data-cmpin="fdel" ${d.del===v?"checked":""}><span class="cmp-rdot" aria-hidden="true">${I("check")}</span>${l}</label>`;
  return `<div class="cmp-scrim" data-cmp="filters-close"></div><aside class="cmp-sheet" role="dialog" aria-modal="true" aria-labelledby="cmp-fT">
    <div class="cmp-shh"><div><h2 id="cmp-fT" tabindex="-1">Filters</h2><p>${n} filter${n===1?"":"s"} on · ${m} campaign${m===1?"":"s"} match</p></div><button type="button" class="cmp-lk red" data-cmp="filters-reset">Reset</button><button type="button" class="cnc-x" data-cmp="filters-close" aria-label="Close filters">${I("x")}</button></div>
    <div class="cmp-shb">
      <fieldset><legend>Status</legend><div class="cmp-fcs">${["Draft","Published","Completed","Canceled"].map(v=>chip("st",v)).join("")}</div></fieldset>
      <fieldset><legend>Campaign type</legend><div class="cmp-fcs">${["UGC","Activation"].map(v=>chip("ty",v)).join("")}</div></fieldset>
      <div class="cmp-fg"><span class="cmp-fl" id="cmp-brl">Brands</span><button type="button" class="cmp-sel" data-cmp="fbr-open" aria-expanded="${CMP.brOpen}" aria-labelledby="cmp-brl cmp-brv"><span id="cmp-brv">${esc(brTxt)}</span>${I("chevron-down")}</button>
        ${CMP.brOpen?`<div class="cmp-brl">${brs.map(b=>`<label><input type="checkbox" class="ck" data-cmpin="fbr" value="${b.id}" ${d.br.includes(b.id)?"checked":""}>${cmpLogo(b,"xs")}${esc(b.name)}</label>`).join("")}</div>`:""}</div>
      <label class="cmp-fg"><span class="cmp-fl">Account manager</span><span class="cmp-selw"><select class="cmp-sel" data-cmpin="fam"><option${d.am==="Any"?" selected":""} value="Any">Anyone</option>${CMP_AMS.map(a=>`<option${d.am===a?" selected":""}>${a}</option>`).join("")}</select>${I("chevron-down")}</span></label>
      <div class="cmp-fg"><span class="cmp-fl">Created between</span><div class="cmp-2c"><label><small>From</small><input type="date" class="cmp-in" data-cmpin="ffrom" value="${d.from}"></label><label><small>Until</small><input type="date" class="cmp-in" data-cmpin="fto" value="${d.to}"></label></div></div>
      <fieldset><legend>Deleted records</legend><div class="cmp-rads">${rad("without","Without deleted records")}${rad("with","With deleted records")}${rad("only","Only deleted records")}</div></fieldset>
    </div>
    <div class="cmp-shf"><button type="button" class="btn sec" data-cmp="filters-close">Cancel</button><button type="button" class="btn pri" data-cmp="filters-apply">Show ${m} Campaign${m===1?"":"s"}</button></div></aside>`;
}
function vCmpList(){
  ccSync();
  const h=cmpHash(); if(h==="campaigns"||h==="concepts"||h.startsWith("campaigns-")) cmpListPreset(h);
  const p=cmpParse(); if(p&&p.sub==="delete") cmpListPreset("campaign-"+p.id+"-delete");
  if(selKeep(CMP.sel,cmpRows())) CMP.selAll=false;
  const rowsAll=cmpRows(), rows=pgSlice("campaigns",rowsAll,JSON.stringify([CMP.tab,CMP.q,CMP.qf,CMP.f])), tabs=["All","Draft","Published","Completed","Canceled"];
  const cnt=k=>CMP.forceEmpty?0:(CMP.forceEmptyTab&&k==="Canceled")?0:cmpCount(k);
  const head=sHead("Campaigns & concepts",CMP.qf.noupd?"Filtered to stuck campaigns: active, with no update for 10 days or more.":CMP.qf.late?"Filtered to campaigns with creators who are late.":"Every campaign with its concepts and videos. Click a campaign for a summary, or its concepts to see them all.",`<a class="btn pri" href="#campaign-new-1" data-cmp="new">${I("plus")}New Campaign</a>`);
  const tabsH=`<div class="cmp-tabs" role="tablist" aria-label="Campaign status">${tabs.map(t=>`<button type="button" role="tab" aria-selected="${CMP.tab===t}" data-cmp="tab" data-v="${t}">${cmpSt(t)}<span class="cmp-n">${fmt(cnt(t))}</span></button>`).join("")}</div>`;
  if(CMP.forceEmpty) return `${head}<section class="cmp-box">${tabsH}<div class="cmp-empty"><span class="cmp-eic">${I("element-3")}</span><h2>No campaigns yet</h2><p>A campaign groups a brand’s concepts, budget and creators in one place. Create the first one — it starts as a Draft, so nothing goes live until you publish it.</p><div class="cmp-eb"><button type="button" class="btn sec" data-cmp="how">How Campaigns Work</button><a class="btn pri" href="#campaign-new-1" data-cmp="new">${I("plus")}New Campaign</a></div></div></section><p class="note">Sample state: no campaigns exist yet.</p>`;
  const qf=(k,l,n)=>`<button type="button" class="cmp-qf" aria-pressed="${CMP.qf[k]}" data-cmp="qf" data-v="${k}">${l}${n!=null?`<span>${n}</span>`:""}</button>`;
  const all=cmpAll().filter(c=>!c.deleted), nOn=cmpFiltersOn();
  const tools=`<div class="cmp-tools"><label class="cmp-search">${I("search")}<span class="cmp-sr">Search campaigns</span><input id="cmp-q" data-cmpin="q" value="${esc(CMP.q)}" placeholder="Campaign, brand or ID" autocomplete="off"></label>
    <div class="cmp-qfs">${qf("noupd","No update 10+ days",all.filter(c=>c.noUpd>=10).length)}${qf("late","Late creators",all.reduce((s,c)=>s+(c.lateN||0),0))}${qf("mine","My campaigns")}</div>
    <div class="cmp-tr"><button type="button" class="btn sec cmp-tb${nOn?" on":""}" data-cmp="filters-open" aria-haspopup="dialog">${I("setting-4")}Filters${nOn?`<span class="cmp-n">${nOn}</span>`:""}</button>
    <span class="cmp-rel"><button type="button" class="btn sec cmp-tb" id="cmp-colsb" data-cmp="cols" aria-haspopup="true" aria-expanded="${CMP.pop==="cols"}">${I("element-3")}Columns</button></span>
    <div class="cmp-vs" role="radiogroup" aria-label="View"><button type="button" role="radio" aria-checked="${CMP.view==="cards"}" data-cmp="view" data-v="cards" aria-label="Cards view">${I("grid")}</button><button type="button" role="radio" aria-checked="${CMP.view==="table"}" data-cmp="view" data-v="table" aria-label="Table view">${I("list")}</button></div></div></div>`;
  let body;
  if(!rows.length){
    if(CMP.forceEmptyTab||(!CMP.q&&!nOn&&!CMP.qf.noupd&&!CMP.qf.late&&!CMP.qf.mine&&CMP.tab!=="All")){ const t=CMP.tab.toLowerCase();
      body=`<div class="cmp-empty"><span class="cmp-eic">${I("close-circle")}</span><h2>No ${cmpSt(CMP.tab).toLowerCase()} campaigns</h2><p>${CMP.tab==="Canceled"?"Campaigns you cancel show up here with their reason, so you can look back at what happened. Nothing has been canceled yet.":`Campaigns move here when they are ${t}. There are none right now.`}</p><div class="cmp-eb"><button type="button" class="btn sec" data-cmp="view-all">View All Campaigns</button></div></div>`; }
    else { const ql=CMP.q?`“${esc(CMP.q)}”`:"these filters"; const extra=CMP.qf.mine?` with the “My campaigns” filter on`:nOn?" with these filters on":"";
      body=`<div class="cmp-empty"><span class="cmp-eic a">${I("cmp-hex")}</span><h2>No campaigns match ${ql}</h2><p>Nothing in ${CMP.tab==="All"?"All":cmpSt(CMP.tab)} campaigns matches this ${CMP.q?"search":"view"}${extra}. Check the spelling, search by campaign ID, or clear the filters.</p><div class="cmp-eb"><button type="button" class="btn sec" data-cmp="clear-filters">Clear Filters</button>${CMP.q?`<button type="button" class="btn sec" data-cmp="clear-search">Clear Search</button>`:""}</div></div>`; }
  } else body=CMP.view==="cards"?cmpCards(rows):cmpTable(rows);
  const foot=rows.length?pager("campaigns",rowsAll.length,rows.length):"";
  const popC=CMP.pop&&CMP.pop.startsWith("row:")?cmpById(CMP.pop.slice(4)):null;
  const colsPop=CMP.pop==="cols"?`<div class="cmp-pop cmp-cols" id="cmp-pop" data-for="cmp-colsb" role="group" aria-label="Columns">${[["type","Type"],["status","Status"],["am","Account manager"],["concepts","Concepts"],["videos","Videos delivered"],["timing","Timing"]].map(([k,l])=>`<label><input type="checkbox" class="ck" data-cmpin="col" value="${k}" ${CMP.cols[k]?"checked":""}>${l}</label>`).join("")}</div>`:"";
  return `${head}<section class="cmp-box">${tabsH}${tools}${body}${foot}</section>${CMP.sel.size&&rows.length?cmpBulk(rows):""}
  <p class="note">Sample data: all ${fmt(cmpCount("All"))} campaigns are made up.</p>
  ${popC?cmpMenu(popC,"cmp-mb-"+popC.id):""}${colsPop}${ccExtras()}<div class="cmp-shroot">${CMP.sheet?cmpSheet():""}</div>`;
}

/* ---------------------------------------------------------------------
   21 · Campaign page
   --------------------------------------------------------------------- */
const CMP_ACT={"winter-glow":[
  {d:"Today · Dec 14",items:[{ic:"clock",tone:"a",who:"Nour Adel",txt:"is 2 days late on “Glow serum routine” — 500 LE deduction applied",t:"10:42 AM · automatic",cat:"money"},{ic:"plus",tone:"n",who:"Mariam Fouad",txt:"accepted Salma Hany’s application",t:"9:15 AM",cat:"applications"}]},
  {d:"Yesterday · Dec 13",items:[{ic:"pencil",who:"Mariam Fouad",txt:"changed the campaign details",t:"4:30 PM",cat:"edits",det:[["Number of videos","16","20"],["Total budget","32,000 LE","40,000 LE"]],k:"a1"},{ic:"circle-check",tone:"g",who:"Youssef Ali",txt:"got a 500 LE bonus for delivering on day 2",t:"1:05 PM · automatic",cat:"money"},{ic:"pencil",who:"Ahmed Samir",txt:"updated the English description",t:"11:20 AM",cat:"edits",det:[["English description","Show your winter routine…","Show your winter skincare routine…"]],k:"a2"}]},
  {d:"Dec 10",items:[{ic:"plus",who:"Mariam Fouad",txt:"published the campaign",t:"6:00 PM",cat:"journey"},{ic:"pencil",who:"Mariam Fouad",txt:"created the campaign as a draft",t:"2:12 PM",cat:"edits"}]}]};
const CMP_ACTF=[["all","Everything",86],["edits","Edits",14],["applications","Applications",22],["money","Money",19],["images","Images",6],["journey","Creator journey",25]];
const CMP_LATEST=[["Mai Sami","was sent a warning for being late (Glow serum routine)","4 days ago"],["Marwan Mekawi","uploaded a new video (Glow serum routine)","1 week ago"],["Mariam Fouad","accepted Marwan’s application","1 week ago"]];
function cmpAct(c){ return CMP_ACT[c.id]||(CMP_ACT[c.id]=[{d:c.created,items:[{ic:"pencil",who:c.am,txt:"created the campaign as a draft",t:"10:00 AM",cat:"edits"}]}]); }
function cmpLog(c,txt,ic,tone){ const a=cmpAct(c); if(!a[0]||a[0].d!=="Today · Dec 20") a.unshift({d:"Today · Dec 20",items:[]}); a[0].items.unshift({ic:ic||"pencil",tone,who:"Gamal Admin",txt,t:"Just now",cat:"edits"}); }

function cmpHeader(c,st,sub){
  const b=cmpBr(c), cs=cmpConcepts(c), nC=st==="Draft"&&c.as?0:cs.length;
  const ro=st==="Completed"||st==="Canceled";
  const meta=st==="Completed"?`Completed ${esc(c.ended||"Dec 20")} after ${c.as?40:(c.doneDays||c.day)} days`:st==="Canceled"?`Canceled ${esc(c.ended||"Dec 12")}`:`Running for ${c.day} days`;
  const acts=ro?`<span class="cmp-ro">${st} campaigns can’t be edited</span>`:`<a class="btn sec" href="#campaign-${c.id}-edit">${I("pencil")}Edit</a>${st==="Draft"?`<button type="button" class="btn pri" data-cmp="publish" data-id="${c.id}">${I("circle-check")}Publish</button>`:`<a class="btn pri" href="#campaign-${c.id}-complete">${I("circle-check")}Mark As Completed</a>`}`;
  let ban="";
  if(st==="Published"&&c.attention) ban=`<div class="cmp-ban a">${I("info-circle")}<b>Needs attention:</b><ul>${c.attention.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;
  else if(st==="Draft") ban=`<div class="cmp-ban a">${I("info-circle")}<b>Not published yet — add at least one concept, then publish to open it to creators.</b></div>`;
  else if(st==="Completed") ban=`<div class="cmp-ban g"><span>Completed by ${esc(c.by||c.am)} · ${c.del} of ${c.total} videos delivered · Reason: ${esc(c.reason||"Brand cancelled the last 8 videos")}</span></div>`;
  else if(st==="Canceled") ban=`<div class="cmp-ban g"><span>Canceled by ${esc(c.by||c.am)} on ${esc(c.endedLong||"12 Dec 2026")} · Reason: ${esc(c.reason||"brand paused the season")} · Running creators were notified</span></div>`;
  const tb=(k,l,n)=>{ const on=sub===k; return `<a role="tab" href="#campaign-${c.id}${c.as?"-as-"+c.as.toLowerCase():""}${k==="overview"?"":"-"+k}" aria-selected="${on}"${on?' aria-current="page"':""}>${l}${n!=null?`<span class="cmp-n">${n}</span>`:""}</a>`; };
  return `<nav class="cmp-crumb" aria-label="Breadcrumb"><a href="#campaigns">Campaigns &amp; concepts</a>${I("chevron-right")}<b aria-current="page">${esc(c.en.t)}</b></nav>
  <section class="cmp-box cmp-hd"><div class="cmp-hr">${cmpLogo(b,"x2")}<div class="cmp-ht"><h1>${esc(c.en.t)} ${cmpStPill(st)}${typeTag(c.type)}</h1><p><a href="#brand-${b.id}">${esc(b.name)}</a> · #${c.num} · Account manager: ${esc(c.am)} · Started ${esc(c.created)} · ${meta}</p></div>
    <div class="cmp-ha">${acts}<span class="cmp-rel"><button type="button" class="cmp-rb" id="cmp-pmb" data-cmp="pmenu" aria-haspopup="menu" aria-expanded="${CMP.pop==="page"}" aria-label="More actions">${I("ellipsis")}</button></span></div></div>
    ${ban}<div class="cmp-ptabs" role="tablist" aria-label="Campaign sections">${tb("overview","Overview")}${tb("concepts","Concepts",nC)}${tb("applications","Applications",st==="Draft"&&c.as?0:c.appsWaiting||0)}${tb("pricing","Pricing")}${tb("requirements","Requirements")}${tb("translations","Translations")}${tb("activity","Activity")}</div></section>`;
}
function cmpConceptTable(c,title,link){
  const cs=cmpConcepts(c);
  return `<section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>${title}</h2><p>${cs.length} concept${cs.length===1?"":"s"} in this campaign</p></div>${link}</div>
  <div class="cmp-tw"><table class="cmp-tab sm"><thead><tr><th>Concept</th><th>Type</th><th>Status</th><th>Creators</th><th>Videos delivered</th><th>Late</th><th class="cmp-ac">Actions</th></tr></thead><tbody>
  ${cs.map(k=>`<tr data-cmpgo="#concept-${esc(k.id)}"><td><a class="cmp-nm" href="#concept-${esc(k.id)}">${esc(k.name)}</a><small>#${k.num}</small></td><td>${typeTag(k.type)}</td><td>${cmpPill(k.status)}</td><td>${esc(k.cr)}</td><td><div class="cmp-vd"><b>${k.del} of ${k.total}</b>${cmpBar(k.del,k.total)}</div></td><td>${k.late?`<span class="cmp-red">${k.late} late</span>`:"—"}</td><td class="cmp-ac">${qActs([qBtn("eye","View concept",`data-cmp="cmi" data-a="view" data-k="${esc(k.id)}" data-id="${c.id}"`),qBtn("edit-2","Edit concept",`data-cmp="cmi" data-a="edit" data-k="${esc(k.id)}" data-id="${c.id}"`)],qBtn("ellipsis","More actions",`id="cmp-cm-${esc(k.id)}" data-cmp="cmenu" data-k="${esc(k.id)}" aria-haspopup="menu" aria-expanded="${CMP.pop==="cm:"+k.id}"`,{aria:"Actions for "+esc(k.name)}))}</td></tr>`).join("")||`<tr><td colspan="7" class="cmp-none">No concepts yet.</td></tr>`}</tbody></table></div></section>`;
}
const cmpMore=(href,l)=>`<a class="cmp-more-l" href="${href}">${l}${I("chevron-right")}</a>`;
function cmpOverview(c,st){
  const base="#campaign-"+c.id+(c.as?"-as-"+c.as.toLowerCase():"");
  if(st==="Draft"){ const okc=c.as?0:cmpConcepts(c).length, chk=(l,v,ok)=>`<div class="cmp-kv"><span>${l}</span><b class="${ok?"ok":"wn"}">${v}</b></div>`;
    return `<section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>Ready to publish?</h2></div><div class="cmp-kvs">${chk("Brand",esc(cmpBr(c).name)+" ✓",1)}${chk("Names (English + Arabic)",c.en.t&&c.ar.t?"Added ✓":"Missing",c.en.t&&c.ar.t)}${chk("Videos & budget",`${c.total} videos · ${cmpLE(c.budget)} ✓`,1)}${chk("Posting & requirements",c.post.on?`${c.post.pl.join(" + ")}${c.post.code?" · code required":""} ✓`:"No posting · videos only ✓",1)}${chk("Concepts",okc?`${okc} added ✓`:"None yet — required before publishing",okc)}</div></section>
    ${okc?cmpConceptTable(c,"Concepts",cmpMore(base+"-concepts","View all concepts")):`<section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Concepts</h2><p>0 concepts in this campaign</p></div></div><div class="cmp-empty sm"><span class="cmp-eic">${I("plus")}</span><h2>No concepts in this campaign</h2><p>Concepts are what creators actually make — the brief, video type, tiers and pay. Add one to be able to publish.</p><div class="cmp-eb"><button type="button" class="btn pri" data-cmp="mi" data-a="addconcept" data-id="${c.id}">${I("plus")}Add Concept</button></div></div></section>`}`; }
  const ended=st!=="Published", ns=ended?0:Math.max(0,c.total-c.del-c.review), rv=ended?0:c.review;
  const vstat=[[ns,"Not started"],[rv,"Your review",rv?"a":""],[0,"With the brand"],[0,"Approved"],[c.del,"Delivered"]];
  const dd=c.dd||[0,0,0,0], ddl=[["Bonus","Day 1–2"],["On time","Day 3–4"],["Late","Day 5–6"],["Very late","Day 7+"]];
  return `<div class="cmp-g2"><section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Videos</h2><p>${ended?`${c.del} delivered · ${c.total-c.del} dropped when ${st.toLowerCase()}`:`${c.del} of ${c.total} delivered`}</p></div>${cmpMore(base+"-concepts","View concepts")}</div>
      <p class="cmp-big"><b>${c.del}</b> of ${c.total} videos delivered</p>${cmpBar(c.del,c.total,"lg")}<div class="cmp-st5">${vstat.map(([v,l,t])=>`<span><b class="${t||""}">${v}</b>${l}</span>`).join("")}</div></section>
    <section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Budget</h2><p>Spent so far, after bonuses and deductions</p></div></div>
      <p class="cmp-big"><b>${fmt(c.spent)}</b> of ${cmpLE(c.budget)} spent</p>${cmpBar(c.spent,c.budget,"lg")}<p class="cmp-mut">${cmpLE(c.budget-c.spent)} left · ${cmpLE(c.deduct)} taken in late-delivery deductions</p></section></div>
  <div class="cmp-g2"><section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Creators delivering</h2><p>By delivery day — days from the locked pricing</p></div></div><div class="cmp-dd">${dd.map((v,i)=>`<div><b class="${i===2&&v?"r":""}">${v}</b><span>${ddl[i][0]}</span><small>${ddl[i][1]}</small></div>`).join("")}</div></section>
    <section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Creators &amp; applications</h2><p>Who applied and who got in</p></div>${cmpMore(base+"-applications","View applications")}</div>
      <div class="cmp-k3"><span><b>${c.slots[0]} of ${c.slots[1]}</b>creator slots filled</span><span>${ended?`<b>All</b>applications closed`:`<b class="${c.appsWaiting?"a":""}">${c.appsWaiting}</b>waiting for your answer`}</span><span><b>${c.accRate}%</b>of applicants accepted</span></div><p class="cmp-mut">${esc(c.appTxt)}</p></section></div>
  ${cmpConceptTable(c,"Concepts",cmpMore(base+"-concepts","View all concepts"))}
  <section class="cmp-box cmp-pn" id="cmp-latest"><div class="cmp-ph"><h2>Latest activity</h2>${cmpMore(base+"-activity","Full timeline")}</div><ul class="cmp-lat">${(c.id==="winter-glow"?CMP_LATEST:cmpAct(c).flatMap(g=>g.items).slice(0,3).map(i=>[i.who,i.txt,i.t])).map(([w,t,a])=>`<li><span><b>${esc(w)}</b> ${esc(t)}</span><small>${esc(a)}</small></li>`).join("")}</ul></section>`;
}
function cmpActivity(c){
  const f=CMP.actF, groups=cmpAct(c).map(g=>({d:g.d,items:g.items.filter(i=>f==="all"||i.cat===f)})).filter(g=>g.items.length);
  const sel=(id,label,opts)=>`<label class="cmp-selw lg"><span class="cmp-sr">${label}</span><select class="cmp-sel lg" id="${id}">${opts.map(o=>`<option>${o}</option>`).join("")}</select>${I("chevron-down")}</label>`;
  return `<section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Activity</h2><p>Everything that happened in this campaign, newest first</p></div><div class="cmp-afs">${sel("cmp-a1","Who",["Anyone","Admins only","Automatic"])}${sel("cmp-a2","Creators",["All creators","Nour Adel","Youssef Ali","Mai Sami"])}${sel("cmp-a3","When",["Last 30 days","Last 7 days","All time"])}</div></div>
  <div class="cmp-achips" role="group" aria-label="Activity type">${CMP_ACTF.map(([k,l,n])=>`<button type="button" class="cmp-ach" aria-pressed="${f===k}" data-cmp="actf" data-v="${k}">${l}<span>${c.id==="winter-glow"?n:cmpAct(c).flatMap(g=>g.items).filter(i=>k==="all"||i.cat===k).length}</span></button>`).join("")}</div>
  ${groups.map(g=>`<h3 class="cmp-ad">${esc(g.d)}</h3><ul class="cmp-tl">${g.items.map(i=>{ const open=i.k?(CMP.det[i.k]??i.k==="a1"):false; return `<li><span class="cmp-ai ${i.tone||"n"}">${I(i.ic)}</span><div><p><b>${esc(i.who)}</b> ${esc(i.txt)}</p><small>${esc(i.t)}</small>
    ${i.det?`${open?`<div class="cmp-diff">${i.det.map(([l,a,b])=>`<span>${esc(l)}</span><s>${esc(a)}</s>${I("arrow-right")}<b>${esc(b)}</b>`).join("")}</div>`:""}<button type="button" class="cmp-lk u sm" data-cmp="det" data-k="${i.k}" aria-expanded="${open}">${open?"Hide details":"Show details"}</button>`:""}</div></li>`; }).join("")}</ul>`).join("")||`<p class="cmp-none">Nothing of this type in the last 30 days.</p>`}
  <button type="button" class="btn sec" data-cmp="older">Load Older Activity</button></section>`;
}
function cmpPricing(c){
  const cs=cmpConcepts(c), p=v=>v==null?"—":cmpLE(v);
  return `<section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Pay per video, by tier</h2><p>${cs.length} concept${cs.length===1?"":"s"} in this campaign</p></div></div>
  <div class="cmp-tw"><table class="cmp-tab sm"><thead><tr><th>Concept</th><th>Tier 1</th><th>Tier 2</th><th>Tier 3</th><th>Late deduction</th></tr></thead><tbody>${cs.map(k=>`<tr><td><a class="cmp-nm" href="#concept-${esc(k.id)}">${esc(k.name)}</a><small>#${k.num} · ${esc(k.type)}</small></td><td>${p(k.p[0])}</td><td>${p(k.p[1])}</td><td>${p(k.p[2])}</td><td>−10% per late day</td></tr>`).join("")||`<tr><td colspan="5" class="cmp-none">No concepts yet.</td></tr>`}</tbody></table></div></section>
  <section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>Budget</h2></div><div class="cmp-kvs">${[["Total budget",cmpLE(c.budget)],["Locked for accepted creators",cmpLE(Math.round(c.budget*.75/500)*500)],["Paid out",cmpLE(c.spent)],["Left",cmpLE(c.budget-c.spent),"ok"]].map(([l,v,t])=>`<div class="cmp-kv"><span>${l}</span><b class="${t||""}">${v}</b></div>`).join("")}</div></section>`;
}
function cmpReq(c,ro){
  const b=cmpBr(c), ed=ro?"":`<a class="cmp-more-l u" href="#campaign-${c.id}-edit">Edit${I("chevron-right")}</a>`;
  const kv=r=>`<div class="cmp-kvs">${r.map(([l,v])=>`<div class="cmp-kv"><span>${l}</span><b>${esc(v)}</b></div>`).join("")}</div>`;
  return `<section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>Posting</h2>${ed}</div>${kv(c.post.on?[["Where creators post",c.post.pl.map(x=>x==="Instagram"?"Instagram Reels":x).join(", ")],["Brand tag",`${b.tag||"@brand"} in caption and on screen`],["Promo code",c.post.code?"Required — each creator gets a personal code":"Not needed"],["Insights",c.post.ins?"Screenshot of views and reach, 7 days after posting":"Not needed"],["Keep the video up","At least 30 days"]]:[["Where creators post","Not posted — videos go to the brand only"]])}</section>
  <section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>Who it’s for</h2>${ed}</div>${kv([["Channels",c.post.pl.join(", ")||"—"],["Interests",(c.id==="winter-glow"?["Beauty","Skincare","Lifestyle"]:c.interests).join(", ")],["Tiers that can apply",c.tiers||"Tier 1, Tier 2, Tier 3"],["Cities",c.cities||"Cairo, Giza"]])}</section>`;
}
function cmpTrans(c,ro){
  const kv=(l,v,ar)=>`<div class="cmp-kv"><span>${l}</span>${v?`<b${ar?' dir="rtl" lang="ar"':""}>${esc(v)}</b>`:`<b class="wn">Missing — creators using the app in Arabic will see the English text</b>`}</div>`;
  const miss=!c.ar.t||!c.ar.d||!c.ar.r;
  return `<div class="cmp-g2"><section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>English</h2>${ro?"":`<a class="cmp-more-l u" href="#campaign-${c.id}-edit">Edit${I("chevron-right")}</a>`}</div><div class="cmp-kvs w">${kv("Campaign name",c.en.t)}${kv("Short description",c.en.d)}${kv("Rules shown to creators",c.en.r)}</div></section>
  <section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>Arabic (<span lang="ar">العربية</span>)</h2>${ro?"":cmpMore(`#campaign-${c.id}-edit`,miss?"Add missing":"Edit")}</div><div class="cmp-kvs w">${kv("Campaign name",c.ar.t,1)}${kv("Short description",c.ar.d,1)}${kv("Rules shown to creators",c.ar.r,1)}</div></section></div>`;
}
function vCmpPage(){
  const p=cmpParse(); if(!p) return v404();
  const h=cmpHash(), real=cmpById(p.id), c=p.as?{...real,as:p.as}:real, st=p.as||c.status;
  if(CMP.lastHash!==h){ CMP.lastHash=h; CMP.pop=null; CMP.appF=""; if(p.sub!=="activity") CMP.actF="all";
    if(p.menu==="page") CMP.pop="page"; else if(p.menu==="concepts"){ const k=cmpConcepts(c)[0]; if(k) CMP.pop="cm:"+k.id; } else if(p.menu==="applications"){ const a=cmpApps(c)[0]; if(a) CMP.pop="am:"+a.id; } }
  if(p.sub==="edit") return cmpEdit(c);
  const sub=CMP_TABS.includes(p.sub)?p.sub:"overview", ro=st==="Completed"||st==="Canceled";
  const body=sub==="concepts"?cmpCTab(c,ro)
    :sub==="applications"?cmpAppsTab(c,ro):sub==="pricing"?cmpPricing(c):sub==="requirements"?cmpReq(c,ro):sub==="translations"?cmpTrans(c,ro):sub==="activity"?cmpActivity(c):cmpOverview(c,st);
  let pm=CMP.pop==="page"?cmpPageMenu(c,st):"";
  if(CMP.pop&&CMP.pop.startsWith("cm:")){ const k=cmpConcepts(c).find(x=>x.id===CMP.pop.slice(3)); if(k) pm=cmpCMenu(c,k,ro); }
  if(CMP.pop&&CMP.pop.startsWith("am:")){ const a=cmpApps(c).find(x=>x.id===CMP.pop.slice(3)); if(a) pm=cmpAMenu(c,a,ro); }
  return `<div class="cmp-page">${cmpHeader(c,st,sub)}${body}${p.as?`<p class="note">Status sample: “${esc(c.en.t)}” shown as ${st}. The real campaign is ${real.status}.</p>`:`<p class="note">Sample data.</p>`}</div>${pm}${sub==="applications"?cncSheet():""}`;
}

/* ---- 21.6 Edit campaign ---- */
function cmpEditInit(c){ if(CMP.edit&&CMP.edit.id===c.id) return; CMP.edit={id:c.id,en:{...c.en,dh:c.en.dh??esc(c.en.d)},ar:{...c.ar,dh:c.ar.dh??esc(c.ar.d)},interests:[...c.interests],status:c.status,videos:String(c.total),budget:fmt(c.budget),tried:false}; }
function cmpEdit(c){
  cmpEditInit(c); const E=CMP.edit, b=cmpBr(c), ro=c.status==="Completed"||c.status==="Canceled";
  const enOk=E.en.t.trim()&&E.en.d.trim(), arOk=E.ar.t.trim()&&E.ar.d.trim(), pubC=cmpConcepts(c).filter(k=>k.status==="Published").length;
  const err=(ok,msg)=>E.tried&&!ok?`<small class="cmp-err" role="alert">${msg}</small>`:"";
  const fld=(lang,k,label,ta)=>{ const v=E[lang][k], bad=E.tried&&!v.trim(), ar=lang==="ar"; const id=`cmp-e-${lang}-${k}`;
    if(ta) return `<div class="cmp-f"${ar?' dir="rtl" lang="ar"':""}><span class="cmp-fl" id="${id}-l">${label} *</span>${cmpRte(id,`e-${lang}-d`,E[lang].dh,{ar,bad,ro,ph:ar?"اكتب هنا…":"Write here…",lab:label})}${bad?`<small class="cmp-err" id="${id}-e">${ar?"هذا الحقل مطلوب":"This field is required"}</small>`:""}</div>`;
    return `<label class="cmp-f" for="${id}"${ar?' dir="rtl" lang="ar"':""}><span class="cmp-fl">${label} *</span>${ta?`<textarea id="${id}" class="cmp-in${bad?" bad":""}" rows="3" data-cmpin="e-${lang}-${k}" ${ro?"disabled":""}${bad?' aria-invalid="true"':""}>${esc(v)}</textarea>`:`<input id="${id}" class="cmp-in${bad?" bad":""}" data-cmpin="e-${lang}-${k}" value="${esc(v)}" ${ro?"disabled":""}${bad?' aria-invalid="true"':""}>`}${bad?`<small class="cmp-err">${ar?"هذا الحقل مطلوب":"This field is required"}</small>`:""}</label>`; };
  const ints=[...new Set([...b.interests.slice(0,4),...E.interests])];
  const radio=(v,t,s,dis)=>`<label class="cmp-opt${E.status===v?" on":""}${dis?" off":""}"><input type="radio" name="cmp-est" value="${v}" data-cmpin="e-status" ${E.status===v?"checked":""} ${dis||ro?"disabled":""}><span class="cmp-rdot" aria-hidden="true">${I("check")}</span><span><b>${t}</b><small>${s}</small></span></label>`;
  return `<div class="cmp-page"><nav class="cmp-crumb" aria-label="Breadcrumb"><a href="#campaigns">Campaigns &amp; concepts</a>${I("chevron-right")}<a href="#campaign-${c.id}">${esc(c.en.t)}</a>${I("chevron-right")}<b aria-current="page">Edit</b></nav>
  <div class="cmp-eh">${cmpLogo(b,"x2")}<div><h1>Edit campaign</h1><p>${esc(c.en.t)} · ${esc(b.name)} · #${c.num} · ${cmpSt(c.status)}</p></div><a class="btn sec" href="#campaign-${c.id}">View Campaign</a>${ro?"":`<a class="btn ylred" href="#campaign-${c.id}-delete">Delete</a>`}</div>
  ${ro?`<div class="cmp-ban g"><span>${c.status} campaigns can’t be edited. This page is read-only.</span></div>`:""}
  <section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Names</h2><p>Both languages are required — creators see the one that matches their app.</p></div><span class="cmp-lb ${enOk&&arOk?"g":"r"}">${I(enOk&&arOk?"circle-check":"info-circle")}EN ${enOk?"✓":"✕"}&nbsp; AR ${arOk?"✓":"✕"}</span></div>
    <div class="cmp-g2 in"><div class="cmp-lang"><p class="cmp-lh"><span class="cmp-lc">EN</span>English</p>${fld("en","t","Title")}${fld("en","d","Description",1)}</div><div class="cmp-lang" dir="rtl" lang="ar"><p class="cmp-lh" dir="ltr"><span class="cmp-lc">AR</span>العربية</p>${fld("ar","t","العنوان")}${fld("ar","d","الوصف",1)}</div></div></section>
  <div class="cmp-g2"><section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Setup</h2><p>Brand and type are fixed once the campaign is saved.</p></div></div><div class="cmp-2c"><label class="cmp-f"><span class="cmp-fl">Brand</span><span class="cmp-lock">${I("lock")}${esc(b.name)}</span></label><label class="cmp-f"><span class="cmp-fl">Campaign type</span><span class="cmp-lock">${I("lock")}${c.type}</span></label></div>
    <div class="cmp-f"><span class="cmp-fl" id="cmp-eil">Audience interests</span><div class="cmp-fcs" role="group" aria-labelledby="cmp-eil">${ints.map(v=>`<button type="button" class="cmp-fc" aria-pressed="${E.interests.includes(v)}" data-cmp="ed-int" data-v="${esc(v)}" ${ro?"disabled":""}>${E.interests.includes(v)?"✓ ":""}${esc(v)}</button>`).join("")}</div></div></section>
  <section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Status</h2><p>An active campaign needs at least one published concept.</p></div></div><fieldset class="cmp-opts"><legend class="cmp-sr">Status</legend>${radio("Draft","Draft","Hidden from creators. Keep editing.")}${radio("Published","Active","Live for creators in both languages.",!pubC)}</fieldset>
    <p class="cmp-okl ${pubC?"":"wn"}">${I(pubC?"circle-check":"info-circle")}${pubC?`${pubC} concept${pubC===1?"":"s"} published — ready to stay live`:"No published concept yet — add one to publish"}</p></section></div>
  <div class="cmp-g2"><section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>Posting</h2></div><div class="cmp-kvs r">${[["Creators post it",c.post.on?`Yes · ${c.post.pl.join(", ")}`:"No · videos only"],["Discount code in post",c.post.code?"Required":"Not needed"],["Insights screenshot",c.post.ins?"Required":"Not needed"]].map(([l,v])=>`<div class="cmp-kv"><span>${l}</span><b>${v}</b></div>`).join("")}</div></section>
  <section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Videos &amp; budget</h2><p>Pricing locked on ${esc(c.created)} — tier changes don’t affect this campaign.</p></div></div><div class="cmp-2c"><label class="cmp-f" for="cmp-ev"><span class="cmp-fl">Number of videos *</span><input id="cmp-ev" class="cmp-in${E.tried&&!(+E.videos>0)?" bad":""}" inputmode="numeric" data-cmpin="e-videos" value="${esc(E.videos)}" ${ro?"disabled":""}>${err(+E.videos>0,"At least 1 video")}</label><label class="cmp-f" for="cmp-eb"><span class="cmp-fl">Total budget (LE)</span><input id="cmp-eb" class="cmp-in" inputmode="numeric" data-cmpin="e-budget" value="${esc(E.budget)}" ${ro?"disabled":""}></label></div></section></div>
  <div class="cmp-ef"><span class="note">Last saved Dec 13 by ${esc(c.am)}</span><span class="cmp-bsp"></span><a class="btn sec" href="#campaign-${c.id}">Cancel</a><button type="button" class="btn pri" data-cmp="ed-save" ${ro?"disabled":""}>Save Changes</button></div></div>`;
}

/* ---- rich text (descriptions): toolbar + contenteditable, stored as text (for counts) and cleaned HTML ---- */
const CMP_RTE_B=[["bold","<b>B</b>","Bold"],["italic","<i>I</i>","Italic"],["underline","<u>U</u>","Underline"],["strikeThrough","<s>S</s>","Strikethrough"],["subscript","x₂","Subscript"],["superscript","x²","Superscript"],0,
  ["link","ic:link","Add link"],["h2","H2","Heading 2"],["h3","H3","Heading 3"],0,["justifyLeft","ic:cmp-al","Align left"],["justifyCenter","ic:cmp-ac","Align center"],["justifyRight","ic:cmp-ar","Align right"],0,
  ["quote","❝","Quote"],["code","&lt;/&gt;","Code"],["insertUnorderedList","ic:list","Bulleted list"],["insertOrderedList","ic:cmp-ol","Numbered list"],["table","ic:grid","Table"],["attach","ic:document-upload","Attach a file"],0,["undo","↶","Undo"],["redo","↷","Redo"]];
function cmpRte(id,key,html,o){ o=o||{};
  const btns=CMP_RTE_B.filter(b=>!o.tools||(b&&o.tools.includes(b[0]))).map((b,i)=>b===0?`<span class="cmp-rsep" aria-hidden="true"></span>`:`<button type="button" class="cmp-rtbtn" data-cmprtb="${b[0]}" data-for="${id}" aria-label="${b[2]}" title="${b[2]}" tabindex="${i===0?0:-1}"${o.ro?" disabled":""}>${String(b[1]).startsWith("ic:")?I(b[1].slice(3)):b[1]}</button>`).join("");
  return `<div class="cmp-rte${o.bad?" bad":""}${o.ro?" ro":""}"><div class="cmp-rtb" role="toolbar" aria-label="Formatting: ${esc(o.lab||"")}" aria-controls="${id}" dir="ltr">${btns}</div><div id="${id}" class="cmp-rta"${o.ro?"":' contenteditable="true"'} role="textbox" aria-multiline="true" aria-labelledby="${id}-l" data-cmprte="${key}" data-ph="${esc(o.ph||"")}"${o.ar?' dir="rtl" lang="ar"':""}${o.bad?` aria-invalid="true" aria-describedby="${id}-e"`:""}>${html||""}</div></div>`; }
function cmpClean(html){ const t=document.createElement("template"); t.innerHTML=html;
  t.content.querySelectorAll("script,style,iframe,object,embed,img,svg,form,input").forEach(n=>n.remove());
  t.content.querySelectorAll("*").forEach(n=>[...n.attributes].forEach(a=>{ const nm=a.name.toLowerCase();
    if(nm==="href"&&/^https?:/i.test(a.value.trim())) return; if(nm==="style"&&/^\s*text-align:\s*(left|right|center|justify);?\s*$/i.test(a.value)) return; if(nm==="dir") return; n.removeAttribute(a.name); }));
  return t.innerHTML; }
const CMP_RTE_X=[]; /* other modules: key => {d,dh,free} | null */
function cmpRteTarget(key){ for(const f of CMP_RTE_X){ const t=f(key); if(t) return t; } const m=key.match(/^(w|e)-(en|ar)-d$/); if(!m) return null; return m[1]==="w"?CMPW[m[2]]:CMP.edit&&CMP.edit[m[2]]; }
function cmpRteSync(el){ const o=cmpRteTarget(el.dataset.cmprte); if(!o) return; const was=!!o.d.trim();
  let txt=el.textContent.replace(/\u00a0/g," "); if(txt.length>3000&&!o.free){ toast("Descriptions can be up to 3,000 characters"); }
  o.d=o.free?txt:txt.slice(0,3000); o.dh=cmpClean(el.innerHTML); if(el.dataset.cmprte.startsWith("w")) CMPW.dirty=true;
  const c=document.getElementById(el.id+"-c"); if(c) c.textContent=`${o.d.length}/${o.max||3000}`;
  if(was!==!!o.d.trim()) render(true); else CMP.rteDirty=true; }
function cmpRteCmd(cmd,el){ el.focus();
  if(cmd==="link"){ const u=prompt("Link address (https://…)","https://"); if(u&&/^https?:\/\/\S+$/i.test(u.trim())) document.execCommand("createLink",false,u.trim()); else if(u) toast("Use a full link that starts with https://"); }
  else if(cmd==="h2"||cmd==="h3") document.execCommand("formatBlock",false,cmd);
  else if(cmd==="quote") document.execCommand("formatBlock",false,"blockquote");
  else if(cmd==="code") document.execCommand("formatBlock",false,"pre");
  else if(cmd==="table") document.execCommand("insertHTML",false,"<table><tr><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></table><p><br></p>");
  else if(cmd==="attach"){ const x=cmpRteTarget(el.dataset.cmprte); if(x&&x.attach){ x.attach(el); return; } toast("Files are attached after the campaign is created"); return; }
  else document.execCommand(cmd,false,null);
  cmpRteSync(el); }
(function(){ const s=document.querySelector("svg symbol"); if(!s||document.getElementById("i-cmp-al")) return; s.parentNode.insertAdjacentHTML("beforeend",
  '<symbol id="i-cmp-al" viewBox="0 0 24 24"><path d="M4 6h16M4 10h10M4 14h16M4 18h10"/></symbol><symbol id="i-cmp-ac" viewBox="0 0 24 24"><path d="M4 6h16M7 10h10M4 14h16M7 18h10"/></symbol><symbol id="i-cmp-ar" viewBox="0 0 24 24"><path d="M4 6h16M10 10h10M4 14h16M10 18h10"/></symbol><symbol id="i-cmp-ol" viewBox="0 0 24 24"><path d="M10 6h10M10 12h10M10 18h10M4 5h1.5v3M4 11.5c.6-.7 2.2-.6 2 .6L4 14.5h2.5M4 17h2.2l-1 1.4c1 0 1.4 1.6 0 1.6H4"/></symbol>'); })();

/* ---- 20.1c add-brand side sheet (creates the brand in OB_BRANDS, then selects it) ---- */
const CMP_INTS=["Food & Beverage","Groceries","Delivery","Beauty","Skincare","Fashion","Tech","Home","Kids","Health","Lifestyle","Shopping"];
const cmpBsNew=name=>({name:name||"",ar:"",briefEn:"",briefAr:"",ints:[],web:"",active:true,logo:null,logoName:"",open:false,tried:false,err:{}});
const cmpBsSample=()=>Object.assign(cmpBsNew("Talabat"),{ar:"طلبات",briefEn:"Groceries and meals delivered in minutes.",briefAr:"بقالة ووجبات توصلك في دقائق.",ints:["Food & Beverage","Groceries"],web:"talabat.com/egypt"});
function cmpBsErr(S){ const e={}; if(!S.name.trim()) e.name="Add the brand name in English"; else if(cmpBrands().some(b=>b.name.toLowerCase()===S.name.trim().toLowerCase())) e.name="A brand with this name already exists";
  if(!S.ar.trim()) e.ar="أضف اسم العلامة بالعربية"; if(!S.briefEn.trim()) e.briefEn="Add a short brief in English"; if(!S.briefAr.trim()) e.briefAr="أضف وصفًا مختصرًا بالعربية"; if(!S.ints.length) e.ints="Pick at least one interest"; if(S.logoErr) e.logo=S.logoErr; return e; }
function cmpBsheet(){ const S=CMP.bsheet; if(!S) return ""; const e=S.tried?cmpBsErr(S):{};
  const inp=(k,lab,o={})=>{ const id="cmp-bs-"+k, bad=!!e[k]; return `<label class="cmp-f" for="${id}"${o.ar?' dir="rtl" lang="ar"':""}><span class="cmp-flr"><span>${lab}</span>${o.max?`<small>${S[k].length}/${o.max}</small>`:""}</span>${o.ta?`<textarea id="${id}" rows="2" maxlength="${o.max}" class="cmp-in${bad?" bad":""}" data-cmpin="bs-${k}"${bad?` aria-invalid="true" aria-describedby="${id}-e"`:""}>${esc(S[k])}</textarea>`:`<input id="${id}" class="cmp-in lg${bad?" bad":""}" data-cmpin="bs-${k}" value="${esc(S[k])}"${o.ph?` placeholder="${o.ph}"`:""}${bad?` aria-invalid="true" aria-describedby="${id}-e"`:""}>`}${bad?`<small class="cmp-err" id="${id}-e">${e[k]}</small>`:""}</label>`; };
  return `<div class="cmp-scrim" data-cmp="bs-close"></div><aside class="cmp-sheet cmp-bsheet" role="dialog" aria-modal="true" aria-labelledby="cmp-bsT">
    <div class="cmp-bsh"><span class="cmp-eic">${I("plus")}</span><button type="button" class="cmp-rb cmp-x" data-cmp="bs-close" aria-label="Close add brand">${I("x")}</button></div>
    <div class="cmp-shb"><div><h2 id="cmp-bsT" tabindex="-1">Add a brand</h2><p class="cmp-mut">It’s added to Brands and selected for this campaign. You won’t lose what you entered.</p></div>
      <div class="cmp-2c">${inp("name","Brand Name (English)*")}${inp("ar","اسم العلامة (Arabic)*",{ar:1})}</div>
      <div class="cmp-2c">${inp("briefEn","Brief (English) *",{ta:1,max:500})}${inp("briefAr","الوصف المختصر *",{ta:1,max:500,ar:1})}</div>
      <label class="cmp-drop${e.logo?" bad":""}" for="cmp-bs-logo">${S.logo?`<img src="${S.logo}" alt="">`:`<span class="cmp-eic">${I("plus")}</span>`}<span>${S.logo?`${esc(S.logoName)} · <u>Replace</u>`:"Logo · drop or browse — PNG, JPG, SVG or WebP, up to 100 KB"}</span><input id="cmp-bs-logo" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" data-cmpin="bs-logo" class="cmp-sr"></label>${e.logo?`<small class="cmp-err">${e.logo}</small>`:""}
      <div class="cmp-fg"><span class="cmp-fl" id="cmp-bs-il">Interests*</span><button type="button" class="cmp-sel${e.ints?" bad":""}" data-cmp="bs-ints" aria-expanded="${S.open}" aria-labelledby="cmp-bs-il cmp-bs-iv"><span id="cmp-bs-iv">${S.ints.length?esc(S.ints.join(", ")):"Pick interests"}</span>${I("chevron-down")}</button>
        ${S.open?`<div class="cmp-brl" role="group" aria-labelledby="cmp-bs-il">${CMP_INTS.map(v=>`<label><input type="checkbox" class="ck" data-cmpin="bs-int" value="${esc(v)}" ${S.ints.includes(v)?"checked":""}>${esc(v)}</label>`).join("")}</div>`:""}${e.ints?`<small class="cmp-err">${e.ints}</small>`:""}</div>
      ${inp("web","Website",{ph:"brand.com"})}
      <div class="cmp-fg"><span class="cmp-fl">Status</span><label class="cmp-tog bd"><input type="checkbox" role="switch" data-cmpin="bs-active" ${S.active?"checked":""}><i aria-hidden="true"></i><span><b>Active</b><small>Can be picked for campaigns right away. Turn off to hide it.</small></span></label></div>
      <p class="cmp-mut">Setup shows as “Not finished” until it has a branch and a product — you can add those after the campaign.</p></div>
    <div class="cmp-shf eq"><button type="button" class="btn sec" data-cmp="bs-close">Cancel</button><button type="button" class="btn pri" data-cmp="bs-save">Add Brand &amp; Select</button></div></aside>`; }
function cmpCreateBrand(S){
  const ext=(typeof OB_BRANDS!=="undefined"&&Array.isArray(OB_BRANDS))?OB_BRANDS:null, has=id=>cmpBrands().some(b=>b.id===id);
  const nm=S.name.trim(); let id=typeof br2Slug==="function"?br2Slug(nm,has):(nm.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"brand"); if(has(id)) id+="-"+Date.now()%1000;
  const ini=typeof br2Ini==="function"?br2Ini(nm):nm.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
  if(ext){ const num=Math.max(0,...ext.map(b=>+b.num||0))+1;
    ext.unshift({id,num,name:nm,initials:ini,ar:S.ar.trim(),briefEn:S.briefEn.trim(),briefAr:S.briefAr.trim(),web:S.web.trim(),logo:S.logo||null,interests:S.ints.slice(),cat:S.ints[0],ind:"",client:"",phone:"",tone:"k",active:S.active,added:"Today",contact:"",portal:"",branches:[],products:[],log:[["Today","Brand created by Gamal Admin from New campaign"]]}); }
  else CMP_BRANDS_LOCAL.unshift({id,name:nm,ini,tone:"k",n:0,interests:S.ints.slice(),tag:"@"+id,logo:S.logo||null});
  return id; }
function cmpBsSave(){ const S=CMP.bsheet; S.tried=true; const e=cmpBsErr(S);
  if(Object.keys(e).length){ render(); const k=Object.keys(e)[0]; (document.getElementById("cmp-bs-"+k)||$(".cmp-bsheet [data-cmp=bs-ints]"))?.focus(); return; }
  const id=cmpCreateBrand(S); CMP.bsheet=null; Object.assign(CMPW,{brand:id,justAdded:id,brq:"",dirty:true,interests:[]});
  history.replaceState(null,"","#campaign-new-1-added"); CMP.lastHash="campaign-new-1-added"; cmpAfter.lh="campaign-new-1-added"; render();
  const msg=`${S.name.trim()} added and selected`; typeof toastOk==="function"?toastOk(msg):toast(msg); $(`[data-cmp=w-brand][data-id="${id}"]`)?.focus(); }
function cmpAddBrandSample(){ const ex=cmpBrands().find(b=>b.name.toLowerCase()==="talabat"); const id=ex?ex.id:cmpCreateBrand(cmpBsSample()); Object.assign(CMPW,{brand:id,justAdded:id,brq:""}); }

/* ---- 21.10 Concepts tab (+ 21.10b concept ⋯ menu) ---- */
const cmpCTone={Published:"g","Applications paused":"a",Completed:"b",Canceled:"r",Draft:"n"};
const cmpCStatus=k=>k.status==="Published"&&k.paused?"Applications paused":k.status;
const cmpTierTxt=k=>{ const t=(k.tiers||[]).slice().sort(); return t.length?(t.length===1?`Tier ${t[0]}`:`Tier ${t[0]}–${t[t.length-1]}`):""; };
function cmpCGo(id,sx){ const h="concept-"+id+(sx?"-"+sx:""); if(MODROUTES.some(f=>{ try{ const m=f(h); return m&&m.r!=="notfound"; }catch(e){ return false; } })) location.hash=h; else toast("This sample concept isn’t in Concepts yet"); }
function cmpCTab(c,ro){ const cs=cmpConcepts(c);
  return `<section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Concepts · ${cs.length}</h2><p>${cs.length} concept${cs.length===1?"":"s"} in this campaign</p></div>${ro?"":`<button type="button" class="cmp-more-l" data-cmp="mi" data-a="addconcept" data-id="${c.id}">Add concept${I("chevron-right")}</button>`}</div>
  <div class="cmp-tw"><table class="cmp-tab sm"><thead><tr><th>Concept</th><th>Type</th><th>Status</th><th>Creators</th><th>Videos</th><th>Applications</th><th class="cmp-ac">Actions</th></tr></thead><tbody>
  ${cs.map(k=>{ const s=cmpCStatus(k), dr=k.status==="Draft", open=k.status==="Published"&&!k.paused; const sm=cncOf(k.id); return `<tr ${sm?sumRow("conc",k.id):`data-cmpcgo="${esc(k.id)}"`}><td><button type="button" class="cmp-nm cmp-nb" ${sm?sumLink("conc",k.id):`data-cmp="cgo" data-k="${esc(k.id)}"`}>${esc(k.name)}</button><small>#${k.num}${cmpTierTxt(k)?" · "+cmpTierTxt(k):""}</small></td><td>${typeTag(k.type)}</td><td><span class="cmp-pill ${cmpCTone[s]||"n"}"><i></i>${esc(s)}</span></td><td>${dr?"—":`${k.att??"—"} / ${k.slots??"—"}`}</td><td>${dr?"—":`${k.del} of ${k.total}`}</td><td>${dr?"—":open?(k.wait?`${k.wait} waiting`:"Open"):"Closed"}</td>
    <td class="cmp-ac">${qActs([qBtn("eye","View concept",`data-cmp="cmi" data-a="view" data-k="${esc(k.id)}" data-id="${c.id}"`),qBtn("edit-2","Edit concept",`data-cmp="cmi" data-a="edit" data-k="${esc(k.id)}" data-id="${c.id}"`)],qBtn("ellipsis","More actions",`id="cmp-cm-${esc(k.id)}" data-cmp="cmenu" data-k="${esc(k.id)}" aria-haspopup="menu" aria-expanded="${CMP.pop==="cm:"+k.id}"`,{aria:"Actions for "+esc(k.name)}))}</td></tr>`; }).join("")||`<tr><td colspan="7" class="cmp-none">No concepts yet.</td></tr>`}</tbody></table></div></section>`; }
function cmpCMenu(c,k,ro){ const it=(ic,l,a,hint,o={})=>`<button type="button" role="menuitem" class="${o.d?"d":""}" data-cmp="cmi" data-a="${a}" data-k="${esc(k.id)}" data-id="${c.id}"${o.off?" disabled":""}>${I(ic)}<span>${l}</span>${hint?`<em>${hint}</em>`:""}</button>`;
  const live=k.status==="Published"&&!ro, done=k.status==="Completed"||k.status==="Canceled"||ro, left=Math.max(0,(k.slots||0)-(k.att||0));
  return `<div class="cmp-pop cmp-menu" id="cmp-pop" role="menu" aria-label="Actions for ${esc(k.name)}" data-for="cmp-cm-${esc(k.id)}">
    <p class="cmp-mh">Open</p>${it("user","Concept tracking","tracking")}${it("user","View concept","view")}${it("clock","Applications","applications",k.wait?`${k.wait} waiting`:"")}
    <p class="cmp-mh">Manage</p>${it("pencil","Edit concept","edit","",{off:done})}${it("cmp-cal","Attach creator","attach","",{off:!live})}${it("cmp-cal","Re-roll as a new draft","reroll")}${it("clipboard-check","Copy apply link","copy","",{off:!live})}
    <p class="cmp-mh">Status</p>${it("circle-check",k.paused?"Resume applications":"Pause applications","pause",k.slots?`${left} of ${k.slots} slots left`:"",{off:!live})}${it("close-circle","Cancel concept","cancel","",{d:1,off:done})}</div>`; }

/* ---- 21.11 Applications tab (+ 21.11b application ⋯ menu) — sample applicants ---- */
const CMP_APPS0=[{id:"a1",name:"Mai Sami",h:"@maisami · 42K",face:"yara",ci:0,tier:3,ago:"2 days ago",st:"Applied"},{id:"a2",name:"Farida Nabil",h:"@farida.n · 12K",face:"salma",ci:1,tier:2,ago:"2 days ago",st:"Applied"},{id:"a3",name:"Nour Hassan",h:"@nourh · 9K",face:"nour",ci:1,tier:1,ago:"4 days ago",st:"Backup"},{id:"a4",name:"Youssef Ahmed",h:"@youssef.a · 18K",face:"hany",ci:0,tier:2,ago:"3 days ago",st:"Approved"},
  {id:"a5",name:"Salma Reda",h:"@salma.r · 21K",face:"lina",ci:0,tier:2,ago:"5 days ago",st:"Rejected"},{id:"a6",name:"Karim Adel",h:"@karim.adel · 6K",face:"gamal",ci:1,tier:1,ago:"5 days ago",st:"Auto-rejected"},{id:"a7",name:"Nada Elsadany",h:"@nada.e · 30K",face:"mona",ci:0,tier:3,ago:"6 days ago",st:"Canceled by creator"},{id:"a8",name:"Omar Khalil",h:"@omar.k · 15K",face:"mariam",ci:1,tier:2,ago:"1 week ago",st:"Stopped by admin"}];
const CMP_ABASE={Applied:3,Approved:8,Backup:1,Rejected:1,"Auto-rejected":2,"Canceled by creator":1,"Stopped by admin":0};
const CMP_AG=[["Needs your review","Approve or reject before filming starts",[["Applied","Applied","Waiting for you","cmp-k-am"]]],["In the concept","Creators who will film",[["Approved","Approved by admin","","cmp-k-gr"],["Backup","Backup","Steps in if someone drops","cmp-k-br"]]],["Not joining","Closed applications",[["Rejected","Rejected by admin","","cmp-k-rd"],["Auto-rejected","Auto-rejected","Tier or slots full","cmp-k-rl"],["Canceled by creator","Canceled by creator","","cmp-k-gy"],["Stopped by admin","Stopped / canceled by admin","","cmp-k-dk"]]]];
const cmpATone={Applied:"b",Approved:"g",Backup:"a",Rejected:"r","Auto-rejected":"n","Canceled by creator":"n","Stopped by admin":"a"};
const cmpApps=c=>CMP.apps[c.id]||(CMP.apps[c.id]=CMP_APPS0.map(a=>({...a})));
function cmpACounts(c){ const rows=cmpApps(c), o={}; Object.keys(CMP_ABASE).forEach(k=>{ o[k]=Math.max(0,CMP_ABASE[k]-CMP_APPS0.filter(a=>a.st===k).length+rows.filter(a=>a.st===k).length); }); return o; }
function cmpAppsTab(c,ro){ const rows=cmpApps(c), N=cmpACounts(c), tot=Object.values(N).reduce((s,v)=>s+v,0), slots=12, filled=Math.min(slots,N.Approved), cs=cmpConcepts(c), f=CMP.appF;
  const seg=[["Applied","cmp-k-am"],["Approved","cmp-k-gr"],["Backup","cmp-k-br"],["Rejected","cmp-k-rd"],["Auto-rejected","cmp-k-rl"],["Canceled by creator","cmp-k-gy"],["Stopped by admin","cmp-k-dk"]].filter(([k])=>N[k]);
  const grp=CMP_AG.map(([h,s,items],gi)=>`<div class="cmp-ag"><b>${h}</b><small>${s}</small>${items.map(([k,l,sub,cl])=>`<button type="button" class="cmp-agr" aria-pressed="${f===k}" data-cmp="appf" data-v="${k}"><i class="${cl}" aria-hidden="true"></i><span><b>${l}</b>${sub?`<small>${sub}</small>`:""}</span><em class="${k==="Approved"?"g":""}">${N[k]}</em>${I("chevron-right")}</button>`).join("")}${gi===0&&!ro?`<a class="btn pri cmp-rev" href="#concept-requests">Review ${N.Applied}</a>`:""}</div>`).join("");
  const list=rows.filter(a=>!f||a.st===f);
  return `<section class="cmp-box cmp-pn"><div class="cmp-ph"><h2>Applications by status</h2></div>
    <p class="cmp-big"><b>${tot}</b> applications for ${slots} creator slots · ${filled} filled, ${slots-filled} open</p>
    <div class="cmp-abar" role="img" aria-label="${seg.map(([k])=>`${N[k]} ${k}`).join(", ")}">${seg.map(([k,cl])=>`<i class="${cl}" style="flex:${N[k]}"></i>`).join("")}</div>
    <div class="cmp-ags">${grp}</div></section>
  <section class="cmp-box cmp-pn"><div class="cmp-ph"><div><h2>Applications · ${list.length}</h2><p>${f?`Showing “${esc(f)}” only · <button type="button" class="cmp-lk u sm" data-cmp="appf" data-v="">Show all</button>`:`${cs.length} concept${cs.length===1?"":"s"} in this campaign`}</p></div>${cmpMore("#concept-requests","Open concept requests")}</div>
  <div class="cmp-tw"><table class="cmp-tab sm"><thead><tr><th>Creator</th><th>Concept</th><th>Tier</th><th>Applied</th><th>Status</th><th class="cmp-ac">Actions</th></tr></thead><tbody>${list.map(a=>{ const k=cs[a.ci]||cs[0]||{name:"—"}, s=a.st==="Auto-rejected"?"Auto-rejected · slots full":a.st;
    return `<tr data-cmpans="${a.id}" data-id="${c.id}"><td><div class="cmp-who"><img class="cmp-av" src="${A("face-"+a.face)}" alt=""><div><button type="button" class="cmp-nm" data-cmp="ami" data-a="answers" data-k="${a.id}" data-id="${c.id}" aria-haspopup="dialog" aria-label="${esc(a.name)}, open form answers">${esc(a.name)}</button><small>${esc(a.h)}</small></div></div></td><td>${esc(k.name)}</td><td>Tier ${a.tier}</td><td>${a.ago}</td><td><span class="cmp-pill ${cmpATone[a.st]||"n"}"><i></i>${esc(s)}</span></td>
      <td class="cmp-ac">${qActs([qBtn("eye","View application",`data-cmp="ami" data-a="answers" data-k="${a.id}" data-id="${c.id}"`,{aria:"View "+esc(a.name)+"’s application"}),qBtn("edit-2","Edit","",{why:"Applications can’t be edited. Accept or reject from the list."})],qBtn("ellipsis","More actions",`id="cmp-am-${a.id}" data-cmp="amenu" data-k="${a.id}" aria-haspopup="menu" aria-expanded="${CMP.pop==="am:"+a.id}"`,{aria:"Actions for "+esc(a.name)}))}</td></tr>`; }).join("")||`<tr><td colspan="6" class="cmp-none">No applications with this status.</td></tr>`}</tbody></table></div><p class="note cmp-pad">Sample applicants.</p></section>`; }
const cmpAnswers=(c,a)=>cncOpenSheet({k:"camp",c,a},`button.cmp-nm[data-k="${a}"]`); /* same right side sheet as Concept requests */
function cmpAMenu(c,a,ro){ const cs=cmpConcepts(c), k=cs[a.ci]||cs[0]||{}, price=(k.p&&k.p[a.tier-1])||[1000,2000,3500][a.tier-1], can=!ro&&(a.st==="Applied"||a.st==="Backup");
  const it=(ic,l,act,hint,o={})=>`<button type="button" role="menuitem" class="${o.d?"d":""}" data-cmp="ami" data-a="${act}" data-k="${a.id}" data-id="${c.id}"${o.off?" disabled":""}>${I(ic)}<span>${l}</span>${hint?`<em>${hint}</em>`:""}</button>`;
  return `<div class="cmp-pop cmp-menu" id="cmp-pop" role="menu" aria-label="Actions for ${esc(a.name)}" data-for="cmp-am-${a.id}">
    <p class="cmp-mh">Decide</p>${it("circle-check","Accept","accept",`Locks ${fmt(price)} LE`,{off:!can})}${it("clock","Move to backup","backup","",{off:ro||a.st!=="Applied"})}${it("close-circle","Reject","reject","",{d:1,off:!can})}
    <p class="cmp-mh">View</p>${it("user","Form answers","answers","4 answers")}${it("user","Creator profile","profile")}${it("cmp-cal","Concept","concept")}
    <p class="cmp-mh">Share</p>${it("clipboard-check","Copy apply link","copy")}</div>`; }

/* ---- 21.15 Campaign header ⋯ menu ---- */
function cmpPageMenu(c,st){ const it=(ic,l,a,hint,o={})=>`<button type="button" role="menuitem" class="${o.d?"d":""}" data-cmp="mi" data-a="${a}" data-id="${c.id}"${o.off?" disabled":""}>${I(ic)}<span>${l}</span>${hint?`<em>${hint}</em>`:""}</button>`;
  const ro=st==="Completed"||st==="Canceled";
  return `<div class="cmp-pop cmp-menu" id="cmp-pop" role="menu" aria-label="More actions for ${esc(c.en.t)}" data-for="cmp-pmb">
    <p class="cmp-mh">Open</p>${it("user","Timeline","timeline")}${it("clock","Activity","activity")}
    <p class="cmp-mh">Manage</p>${it("cmp-cal","Add a concept","addconcept","",{off:ro})}${it("clipboard-check","Copy campaign link","copy")}
    <p class="cmp-mh">Status</p>${it("close-circle","Cancel campaign","cancel","",{d:1,off:st!=="Published"})}${it("trash","Delete campaign","delete",st==="Draft"?"Can’t be undone":"Drafts only",{d:1,off:st!=="Draft"})}</div>`; }

/* ---------------------------------------------------------------------
   20 · Create campaign wizard (EN + AR)
   --------------------------------------------------------------------- */
const CMP_W0=()=>({brand:null,brq:"",type:null,interests:[],en:{t:"",d:""},ar:{t:"",d:""},post:null,pl:[],code:true,ins:true,videos:0,budget:"",opt:0,plans:null,ptab:"within",justAdded:null,tried:{},created:null,dirty:false});
let CMPW=CMP_W0();
const CMP_TIER=[1000,2000,3000];
const CMP_SAMPLE={brand:"raw-african",type:"UGC",interests:["Skincare","Beauty"],en:{t:"Winter glow",d:"Show your winter skincare routine with Raw African’s serum — real skin, real light, no filters."},ar:{t:"توهّج الشتاء",d:"شاركينا روتين العناية ببشرتك في الشتاء مع سيروم جلوي — بشرة حقيقية وإضاءة طبيعية بدون فلاتر."},post:"yes",pl:["Instagram","TikTok"],videos:20,budget:"40,000"};
function cmpWzFill(upto,noAr){ const W=CMPW, S=CMP_SAMPLE;
  if(upto>=1&&!W.brand) W.brand=S.brand;
  if(upto>=2&&!W.type){ W.type=S.type; W.interests=[...S.interests]; }
  if(upto>=3){ if(!W.en.t&&!W.en.d) W.en={...S.en}; if(!noAr&&!W.ar.t&&!W.ar.d) W.ar={...S.ar}; }
  if(upto>=4&&!W.post){ W.post=S.post; W.pl=[...S.pl]; }
  if(upto>=5&&!W.videos){ W.videos=S.videos; W.budget=S.budget; } }
const cmpNum=s=>+String(s||"").replace(/[^\d]/g,"")||0;
/* ---- 20.5 budget plans: every Tier 1/2/3 mix for N videos, closest to the budget first ---- */
const CMP_PLANC={};
function cmpPlans(n,B){ const key=n+"|"+B; if(CMP_PLANC[key]) return CMP_PLANC[key];
  const within=[],over=[]; if(n>0&&B>0&&n<=300){ for(let c=0;c<=n;c++) for(let b=0;b+c<=n;b++){ const a=n-b-c, cost=a*CMP_TIER[0]+b*CMP_TIER[1]+c*CMP_TIER[2]; (cost<=B?within:over).push({a,b,c,cost,left:B-cost}); } }
  within.sort((x,y)=>x.left-y.left||x.c-y.c); over.sort((x,y)=>x.cost-y.cost||x.c-y.c);
  return CMP_PLANC[key]={within,over,total:within.length+over.length}; }
const cmpTc=(t,v)=>`<span class="cmp-tc t${t}" aria-hidden="true"><span class="tier t${t}">${MEDAL(t)}</span>${v}</span>`;
function cmpPlanTable(P,n,B){ const W=CMPW, tab=W.ptab||"within", L=tab==="within"?P.within:P.over, MAX=200, shown=L.slice(0,MAX);
  const head=`<div class="cmp-plh" aria-hidden="true"><span></span><span>#</span><span>Tier 1<small>1,000 LE each</small></span><span>Tier 2<small>2,000 LE each</small></span><span>Tier 3<small>3,000 LE each</small></span><span>Total cost</span><span>${tab==="within"?"Left in budget":"Over budget by"}</span><span></span></div>`;
  const row=(x,i)=>{ const lbl=`Plan ${i+1}: ${x.a} Tier 1, ${x.b} Tier 2, ${x.c} Tier 3, ${fmt(x.cost)} LE, ${tab==="within"?fmt(x.left)+" LE left":fmt(-x.left)+" LE over budget"}`;
    const inner=`<span class="cmp-prd" aria-hidden="true"></span><span class="cmp-pn2">${i+1}</span><span>${cmpTc(1,x.a)}</span><span>${cmpTc(2,x.b)}</span><span>${cmpTc(3,x.c)}</span><b>${fmt(x.cost)} LE</b><span>${tab==="within"?`<em class="cmp-left">${fmt(x.left)} LE left</em>`:`<em class="cmp-over">+${fmt(-x.left)} LE</em>`}</span><span>${tab==="within"&&i===0?`<span class="cmp-bf">Best fit</span>`:""}</span>`;
    return tab==="within"?`<button type="button" role="radio" class="cmp-pr" aria-checked="${W.opt===i}" aria-label="${lbl}" data-cmp="w-opt" data-i="${i}" id="cmp-pr-${i}">${inner}</button>`:`<div class="cmp-pr ro" role="listitem" aria-label="${lbl}">${inner}</div>`; };
  const nextCost=tab==="within"?(P.within.find(x=>x.cost<P.within[0].cost)||null):null, nextI=nextCost?P.within.indexOf(nextCost):-1;
  return `<div class="cmp-plans"><div class="cmp-pth"><div class="cmp-ptabs2" role="tablist" aria-label="Plans"><button type="button" role="tab" aria-selected="${tab==="within"}" data-cmp="w-ptab" data-v="within">Within budget<span>${fmt(P.within.length)}</span></button><button type="button" role="tab" aria-selected="${tab==="over"}" data-cmp="w-ptab" data-v="over">Over budget<span class="r">${fmt(P.over.length)}</span></button></div><small>Same ${n} videos in every row · ${tab==="within"?"closest to budget first":"smallest extra first"}</small></div>
    ${head}<div class="cmp-plist" ${tab==="within"?`role="radiogroup" aria-label="Plans within budget"`:`role="list" aria-label="Plans over budget"`} tabindex="-1">${shown.map(row).join("")||`<p class="cmp-none">No plans here.</p>`}</div>
    <div class="cmp-pft"><span>Showing ${Math.min(5,L.length)} of ${fmt(L.length)} · ${L.length>MAX?`scroll to see the first ${MAX}`:"scroll the list to see every option"}</span>${nextCost?`<button type="button" class="cmp-lk g" data-cmp="w-opt" data-i="${nextI}" data-scroll="1">Next: ${fmt(nextCost.cost)} LE plans (${fmt(nextCost.left)} LE left)</button>`:""}</div></div>
  ${tab==="within"&&P.over.length?`<button type="button" class="cmp-overt" data-cmp="w-ptab" data-v="over">${I("chevron-right")}<span><b>${fmt(P.over.length)} more combinations need a higher budget</b><small>Smallest extra first — e.g. ${P.over[0].a} × Tier 1 · ${P.over[0].b} × Tier 2 · ${P.over[0].c} × Tier 3 = ${fmt(P.over[0].cost)} LE (+${fmt(-P.over[0].left)} LE)</small></span><span class="cmp-pill r">Over budget</span></button>`:""}`; }
function cmpWzDone(s){ const W=CMPW; return s===1?!!W.brand:s===2?!!W.type:s===3?!!(W.en.t.trim()&&W.en.d.trim()&&W.ar.t.trim()&&W.ar.d.trim()):s===4?(W.post==="no"||(W.post==="yes"&&W.pl.length>0)):s===5?(W.videos>0&&cmpNum(W.budget)>=W.videos*CMP_TIER[0]):false; }
function cmpWzDetails(){ const W=CMPW; return [!!W.brand,!!W.type,W.interests.length>0,!!(W.en.t.trim()&&W.en.d.trim()),!!(W.ar.t.trim()&&W.ar.d.trim()),cmpWzDone(4)&&!!W.post,W.videos>0,cmpNum(W.budget)>0].filter(Boolean).length; }
function cmpWzSummary(step,blocked,done){
  const W=CMPW, b=W.brand?cmpBrand(W.brand):null, set=cmpWzDetails(), ns="Not set yet";
  const en=W.en.t.trim()&&W.en.d.trim()?"✓ Title + description":W.en.t.trim()?"✓ Title":ns, arOk=W.ar.t.trim()&&W.ar.d.trim();
  const ar=blocked&&!arOk?`<b class="wn">Missing — add to continue</b>`:`<b dir="rtl" lang="ar">${arOk?"✓ العنوان + الوصف":W.ar.t.trim()?"✓ العنوان":`<span class="n" dir="ltr" lang="en">${ns}</span>`}</b>`;
  const rows=[["Brand",b?b.name:ns],["Type",W.type||ns],["Interests",W.interests.join(", ")||ns],["English",en],["Arabic",null],["Posting",W.post==="yes"?(W.pl.length?`Yes · ${W.pl.join(", ")}`:"Yes"):W.post==="no"?"No · videos only":ns],["Videos",W.videos?`${W.videos} videos`:ns],["Budget",cmpNum(W.budget)?`${fmt(cmpNum(W.budget))} LE${W.plans==="shown"?(W.opt===0?" · best fit":` · plan ${W.opt+1}`):""}`:ns]];
  const chip=done?"Created":step===6?"Ready":"Preview";
  return `<aside class="cmp-wsum" aria-label="Summary"><div class="cmp-wsh">${b?cmpLogo(b,"sm"):""}<span>Summary</span><span class="cmp-wchip">${chip}</span></div>
    <h2>${esc(W.en.t.trim()||"Untitled campaign")}</h2><p class="cmp-war" dir="rtl" lang="ar">${W.ar.t.trim()?esc(W.ar.t):blocked?"⚠ العنوان بالعربي مطلوب":"العنوان بالعربي — لم يُكتب بعد"}</p>
    <p class="cmp-wset">${set} of 8 details set</p>${cmpBar(set,8,"sum")}
    <dl class="cmp-wdl">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${k==="Arabic"?ar:v===ns?`<span class="n">${ns}</span>`:`<b>${esc(v)}</b>`}</dd></div>`).join("")}</dl>
    <p class="cmp-wnote">Everything here is what creators will see in the app — in both languages.</p></aside>`;
}
function cmpWzRail(step,blocked,done){
  const W=CMPW, b=W.brand?cmpBrand(W.brand):null;
  const S=[["Brand",b?b.name:""],["Type & audience",""],["Names · EN + AR",W.en.t?`${W.en.t}${W.ar.t?" · ":""}`:""],["Posting",W.post==="yes"?W.pl.join(", "):W.post==="no"?"Videos only":""],["Videos & budget",W.videos?`${W.videos} videos${cmpNum(W.budget)?` · ${fmt(cmpNum(W.budget))} LE`:""}`:""],["Review",""]];
  if(W.type) S[1][1]=`${W.type}${W.interests.length?" · "+W.interests.join(", "):""}`;
  return `<nav class="cmp-wrail" aria-label="Steps"><p class="cmp-wrh">New campaign</p><ol>${S.map(([l,s],i)=>{ const n=i+1, err=blocked&&n===3, cur=!done&&n===step, ok=done||(!cur&&n<step&&cmpWzDone(n));
    const sub=err?"Arabic missing":cur?"You are here":ok&&n!==6?s:"";
    const arT=n===3&&ok&&W.ar.t?`<bdi dir="rtl" lang="ar">${esc(W.ar.t)}</bdi>`:"";
    return `<li class="${err?"err":cur?"cur":ok?"ok":""}"${cur||err?' aria-current="step"':""}><span class="cmp-wdot">${err?I("info-circle"):ok?I("check"):n}</span><span><b>${l}</b>${sub?`<small>${esc(sub)}${arT}</small>`:""}</span></li>`; }).join("")}</ol>
    <div class="cmp-whint"><b>English and Arabic</b><p>Both are required before you can create it. The summary on the right shows both.</p></div></nav>`;
}
function cmpWzBody(step,blocked){
  const W=CMPW;
  if(step===1){ const q=W.brq.trim(), ql=q.toLowerCase(), all=cmpBrands(), hits=all.filter(b=>b.name.toLowerCase().includes(ql));
    const just=W.justAdded&&all.find(b=>b.id===W.justAdded);
    const list=q?hits:(just?[just,...all.filter(b=>b.id!==just.id)]:all).slice(0,8);
    const tile=b=>{ const on=W.brand===b.id, jn=just&&b.id===just.id; return `<button type="button" role="radio" aria-checked="${on}" data-cmp="w-brand" data-id="${b.id}">${cmpLogo(b,"md")}<span><b>${esc(b.name)}</b><small>${jn?"Just added":`${b.n} campaign${b.n===1?"":"s"}`}</small></span>${on?I("circle-check"):""}</button>`; };
    const add=`<button type="button" class="cmp-addb" data-cmp="w-addbrand">${I("plus")}<span><b>Add new brand</b><small>Not in the list?</small></span></button>`;
    const none=`<div class="cmp-nomatch" role="status"><span class="cmp-eic">${I("search")}</span><h2>No brand called “${esc(q)}”</h2><p>Check the spelling, or add it now. Only the name, logo and interests are needed — branches and products can be added later from Brands.</p><div class="cmp-eb"><button type="button" class="btn sec" data-cmp="w-brq-clear">Clear Search</button><button type="button" class="btn pri" data-cmp="w-addbrand">Add “${esc(q)}” As A New Brand</button></div></div>`;
    const sub=q?`${hits.length} match${hits.length===1?"":"es"}`:`Recently used${just?` · ${esc(just.name)} was just added`:""}`;
    return {tag:"Brand",h:"Which brand is this campaign for?",p:"The brand can’t be changed after the campaign is saved.",body:`<label class="cmp-f" for="cmp-wbq"><span class="cmp-fl">Search Brands</span><input id="cmp-wbq" class="cmp-in lg" data-cmpin="w-brq" value="${esc(W.brq)}" placeholder="Search 155 brands by name" autocomplete="off"></label>
      ${q&&!hits.length?none:`<p class="cmp-wsub">${sub}</p><div class="cmp-wbr" role="radiogroup" aria-label="Brand">${list.map(tile).join("")}${q?"":add}</div>`}${W.tried[1]&&!W.brand?`<p class="cmp-err" role="alert">Pick a brand to continue.</p>`:""}`}; }
  if(step===2){ const b=cmpBrand(W.brand), opt=(v,ic,d)=>`<button type="button" role="radio" class="cmp-wopt" aria-checked="${W.type===v}" data-cmp="w-type" data-v="${v}"><span class="cmp-wic">${I(ic)}</span><span class="cmp-wrd" aria-hidden="true">${W.type===v?I("check"):""}</span><b>${v}</b><small>${d}</small></button>`;
    return {tag:"Type",h:"What kind of campaign is it?",p:"Pick one. You can add interests so the right creators see it first.",body:`<div class="cmp-wopts" role="radiogroup" aria-label="Campaign type">${opt("UGC","eye","Creators make videos at home for the brand to use in ads and social.")}${opt("Activation","location","Creators visit, try or attend something and share the experience.")}</div>${W.tried[2]&&!W.type?`<p class="cmp-err" role="alert">Pick a campaign type to continue.</p>`:""}
      <p class="cmp-wlab" id="cmp-wil"><b>Audience interests</b><small>Optional · from ${esc(b.name)}’s interests</small></p><div class="cmp-fcs" role="group" aria-labelledby="cmp-wil">${b.interests.map(v=>`<button type="button" class="cmp-fc" aria-pressed="${W.interests.includes(v)}" data-cmp="w-int" data-v="${esc(v)}">${W.interests.includes(v)?"✓ ":""}${esc(v)}</button>`).join("")}</div>`}; }
  if(step===3){ const t=W.tried[3], miss=(l,k)=>t&&!W[l][k].trim();
    const panel=(l)=>{ const ar=l==="ar", ok=W[l].t.trim()&&W[l].d.trim(), bad=t&&!ok;
      const st=ok?`<span class="cmp-lb g">${I("circle-check")}Complete</span>`:bad?`<span class="cmp-lb r">${I("info-circle")}Required</span>`:"";
      const msg=k=>ar?(k==="t"?"العنوان مطلوب — المبدعون الذين يستخدمون العربية سيرون بطاقة فارغة":"الوصف مطلوب"):(k==="t"?"Title is required":"Description is required");
      const idT=`cmp-w-${l}-t`, idD=`cmp-w-${l}-d`, mT=miss(l,"t"), mD=miss(l,"d");
      const title=`<div class="cmp-f"><span class="cmp-flr"><label for="${idT}">${ar?"العنوان":"Title"} *</label><small>${W[l].t.length}/70</small></span><input id="${idT}" maxlength="70" class="cmp-in${mT?" bad":""}" data-cmpin="w-${l}-t" value="${esc(W[l].t)}" placeholder="${ar?"اكتب هنا…":"Write here…"}"${mT?` aria-invalid="true" aria-describedby="${idT}-e"`:""}>${mT?`<small class="cmp-err" id="${idT}-e">${msg("t")}</small>`:""}</div>`;
      const desc=`<div class="cmp-f"><span class="cmp-flr"><span id="${idD}-l">${ar?"الوصف":"Description"} *</span><small id="${idD}-c">${W[l].d.length}/3000</small></span>${cmpRte(idD,`w-${l}-d`,W[l].dh??esc(W[l].d),{ar,bad:mD,ph:ar?"اكتب هنا…":"Write here…",lab:ar?"الوصف":"Description"})}${mD?`<small class="cmp-err" id="${idD}-e">${msg("d")}</small>`:""}</div>`;
      return `<div class="cmp-lang${bad?" bad":""}"${ar?' dir="rtl" lang="ar"':""}><p class="cmp-lh" dir="ltr"><span class="cmp-lc">${ar?"AR":"EN"}</span><span${ar?' lang="ar"':""}>${ar?"العربية":"English"}</span>${st}</p>${title}${desc}</div>`; };
    const arMiss=t&&!(W.ar.t.trim()&&W.ar.d.trim()), enMiss=t&&!(W.en.t.trim()&&W.en.d.trim());
    return {tag:"Names",h:"Name it — in English and Arabic",p:"Both are required. Creators see the version that matches their app language.",body:`${arMiss||enMiss?`<div class="cmp-alert r" role="alert">${I("info-circle")}<span>${arMiss&&!enMiss?"Add the Arabic title and description to continue. Creators using the app in Arabic would see an empty card.":enMiss&&!arMiss?"Add the English title and description to continue. Creators using the app in English would see an empty card.":"Add the title and description in both languages to continue."}</span></div>`:""}<div class="cmp-stack">${panel("en")}${panel("ar")}</div>`}; }
  if(step===4){ const opt=(v,t,d)=>`<button type="button" role="radio" class="cmp-wopt sm" aria-checked="${W.post===v}" data-cmp="w-post" data-v="${v}"><span class="cmp-wrd" aria-hidden="true">${W.post===v?I("check"):""}</span><b>${t}</b><small>${d}</small></button>`;
    const tog=(k,t,d)=>`<label class="cmp-tog"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" role="switch" data-cmpin="w-${k}" ${W[k]?"checked":""}><i aria-hidden="true"></i></label>`;
    return {tag:"Posting",h:"Do creators need to post it on social?",p:"If yes, choose where and what they must send back after posting.",body:`<div class="cmp-wopts" role="radiogroup" aria-label="Posting">${opt("yes","Yes, they post it","Creators publish on their own accounts, then share proof.")}${opt("no","No, videos only","Creators deliver the videos to the brand. Nothing is posted.")}</div>${W.tried[4]&&!W.post?`<p class="cmp-err" role="alert">Choose yes or no to continue.</p>`:""}
      ${W.post==="yes"?`<p class="cmp-wlab" id="cmp-wpl"><b>Where should they post?</b></p><div class="cmp-fcs" role="group" aria-labelledby="cmp-wpl">${["Instagram","TikTok","Snapchat","YouTube","Facebook"].map(v=>`<button type="button" class="cmp-fc" aria-pressed="${W.pl.includes(v)}" data-cmp="w-plat" data-v="${v}">${W.pl.includes(v)?"✓ ":""}${v}</button>`).join("")}</div>${W.tried[4]&&!W.pl.length?`<p class="cmp-err" role="alert">Pick at least one platform.</p>`:""}
      <p class="cmp-wlab"><b>After posting, creators must send</b></p>${tog("code","Discount code in the post","Creators add the brand’s code so sales can be tracked.")}${tog("ins","Insights screenshot","Reach and views from the post, a few days after it goes live.")}`:""}`}; }
  if(step===5){ const B=cmpNum(W.budget), n=W.videos, P=cmpPlans(n,B), ps=W.plans, t5=W.tried[5];
    const low=n&&B&&!P.within.length, per=`Per video · Tier 1 1,000 · Tier 2 2,000 · Tier 3 3,000 LE · locked when you create it`;
    const vids=`<div class="cmp-wbox"><span class="cmp-fl" id="cmp-wvl">Number of videos *</span><div class="cmp-step" role="group" aria-labelledby="cmp-wvl"><button type="button" class="cmp-rb lg" data-cmp="w-vid" data-d="-1" aria-label="Fewer videos"${n<=1?" disabled":""}>−</button><input id="cmp-wv" class="cmp-in lg cmp-c" inputmode="numeric" aria-labelledby="cmp-wvl" data-cmpin="w-videos" value="${n||""}" placeholder="0"><button type="button" class="cmp-rb lg" data-cmp="w-vid" data-d="1" aria-label="More videos">+</button></div>
      <div class="cmp-vch" role="group" aria-label="Quick picks">${[10,20,30,50,100].map(v=>`<button type="button" class="cmp-vc" aria-pressed="${n===v}" data-cmp="w-vset" data-v="${v}">${v}</button>`).join("")}</div>${t5&&!n?`<small class="cmp-err" role="alert">Add at least 1 video.</small>`:""}</div>`;
    const bud=`<div class="cmp-wbox"><label class="cmp-fl" for="cmp-wb">Total budget *</label><input id="cmp-wb" class="cmp-in lg" inputmode="numeric" data-cmpin="w-budget" value="${B?esc(W.budget)+" LE":""}" placeholder="e.g. 40,000 LE"${t5&&!B?' aria-invalid="true"':""}><small class="cmp-mut">Used to suggest tier mixes · planning only</small>${t5&&!B?`<small class="cmp-err" role="alert">Add a total budget.</small>`:""}</div>`;
    let bar, list;
    if(ps==="calc"){ bar=`<div><b>Calculating plans for ${n} videos · ${fmt(B)} LE…</b><small>${per}</small></div><button type="button" class="btn sec cmp-pb" disabled>${I("element-3")}Calculating…</button>`;
      list=`<p class="cmp-wlab"><b>Finding the plans closest to your budget…</b></p><div class="cmp-skel" aria-busy="true" aria-label="Loading plans"><span class="on"><i></i><i></i><i></i></span><span><i></i><i></i><i></i></span></div>`; }
    else if(ps==="shown"&&!low&&P.within.length){ bar=`<div><b>Showing plans for ${n} videos · ${fmt(B)} LE</b><small>${per}</small></div><button type="button" class="btn sec cmp-pb on" data-cmp="w-plans">${I("element-3")}Show Budget Plans</button>`; list=cmpPlanTable(P,n,B); }
    else { bar=`<div><b>${n&&B?`${fmt(P.within.length)} plans fit ${fmt(B)} LE for ${n} videos · ${fmt(P.total)} in total · closest to budget first`:`${n?`${fmt((n+1)*(n+2)/2)} tier mixes for ${n} videos`:"No videos yet"} · closest to budget first`}</b><small>${n&&B?per:"Add the number of videos and a total budget first"}</small></div><button type="button" class="btn sec cmp-pb${n&&B&&!low?" on":""}" data-cmp="w-plans"${n&&B&&!low?"":" disabled"}>${I("element-3")}Show Budget Plans</button>`;
      list=low?`<div class="cmp-alert a" role="alert">${I("info-circle")}<span>${fmt(B)} LE can’t cover ${n} videos even at Tier 1 (${fmt(n*CMP_TIER[0])} LE). Lower the videos or raise the budget.</span></div>`:`<div class="cmp-noplan"><b>No tier mixes yet</b><p>Add a total budget, then press Show budget plans to compare how many Tier 1, 2 and 3 creators fit it.</p></div>`; }
    return {tag:"Videos",h:"How many videos, and what’s the budget?",p:"Tier prices lock when you create it.",body:`<div class="cmp-g2 in">${vids}${bud}</div><div class="cmp-pbar" aria-live="polite">${bar}</div>${list}`}; }
  const b=cmpBrand(W.brand), row=(l,v,s)=>`<div class="cmp-rv"><span class="cmp-rvi">${I("circle-check")}</span><b>${l}</b><span>${esc(v)}</span><button type="button" class="cmp-lk u" data-cmp="w-go" data-s="${s}">${I("pencil")}Edit</button></div>`;
  return {tag:"Review",h:"Everything looks good — create it?",p:"Check both languages one last time. It’s created with status Draft and goes live once its first concept is published.",body:`<div class="cmp-rvs">${row("Brand & type",`${b.name} · ${W.type}${W.interests.length?" · "+W.interests.join(", "):""}`,1)}${row("Posting",W.post==="yes"?`${W.pl.join(", ")}${W.code?" · code in post":""}${W.ins?" · insights":""}`:"No posting · videos only",4)}${row("Videos & budget",`${W.videos} videos${cmpNum(W.budget)?` · ${fmt(cmpNum(W.budget))} LE`:""} · pricing locks on create`,5)}</div>
    <div class="cmp-wlab sp"><b>How creators will see it</b><button type="button" class="cmp-lk u" data-cmp="w-go" data-s="3">${I("pencil")}Edit names</button></div>
    <div class="cmp-g2 in"><div class="cmp-prev"><small>English app</small><b>${esc(W.en.t)}</b><div class="cmp-rtv">${W.en.dh??esc(W.en.d)}</div></div><div class="cmp-prev" dir="rtl" lang="ar"><small>التطبيق بالعربية</small><b>${esc(W.ar.t)}</b><div class="cmp-rtv">${W.ar.dh??esc(W.ar.d)}</div></div></div>`}; }
const cmpWzV=()=>{ const m=cmpHash().match(/^campaign-new(?:-(.+))?$/); return (m&&m[1])||"1"; };
const cmpWzStepOf=v=>v==="done"?6:v==="leave"?3:parseInt(v,10)||1;
function vCmpNew(){
  let h=cmpHash(); const bm=h.match(/^campaign-new-([a-z0-9-]+)$/);
  if(bm&&!CMP_WZV.includes(bm[1])){ CMPW=CMP_W0(); CMPW.brand=bm[1]; CMPW.dirty=true; history.replaceState(null,"","#campaign-new-1"); h="campaign-new-1"; CMP.lastHash=h; }
  const v=cmpWzV(), done=v==="done", blocked=v==="3-blocked", leave=v==="leave", step=cmpWzStepOf(v);
  if(CMP.lastHash!==h){ const prev=CMP.lastHash; CMP.lastHash=h;
    if(CMPW.created&&!done){ CMPW=CMP_W0(); }
    if(step!==1) CMP.bsheet=null;
    if(blocked){ cmpWzFill(2); if(!CMPW.en.t) CMPW.en={...CMP_SAMPLE.en}; CMPW.ar={t:"",d:""}; CMPW.tried[3]=true; }
    else if(done){ if(!CMPW.created){ cmpWzFill(4); if(!CMPW.videos){ CMPW.videos=20; CMPW.budget=fmt(40000); CMPW.plans="shown"; CMPW.opt=0; } } }
    else if(v==="1-nomatch"){ CMPW.brand=null; CMPW.brq="Talabat"; CMP.bsheet=null; }
    else if(v==="1-addbrand"){ CMPW.brand=null; CMPW.brq="Talabat"; CMP.bsheet=cmpBsSample(); }
    else if(v==="1-added"){ cmpAddBrandSample(); CMP.bsheet=null; setTimeout(()=>toastOk("Talabat added and selected"),0); }
    else if(v==="5-before"){ cmpWzFill(4); CMPW.videos=CMPW.videos||20; CMPW.budget=""; CMPW.plans=null; }
    else if(v==="5-calculating"){ cmpWzFill(4); CMPW.videos=20; CMPW.budget=fmt(40000); CMPW.plans="calc"; }
    else if(step===5){ cmpWzFill(4); if(!CMPW.videos) CMPW.videos=20; if(CMPW.plans==="calc") CMPW.plans="shown"; if(prev!=="campaign-new-4"&&!cmpNum(CMPW.budget)){ CMPW.budget=fmt(40000); CMPW.plans="shown"; CMPW.opt=0; CMPW.ptab="within"; } }
    else if(step===1){ CMP.bsheet=null; }
    else cmpWzFill(prev&&prev.startsWith("campaign-new")?step-1:step);
    if(leave){ cmpWzFill(3); CMP.wantLeave=true; }
  }
  const W=CMPW, ttl=done?`Created · #${W.created?W.created.num:371} · status Draft`:"Nothing is saved until the last step";
  const head=`<header class="cmp-wh"><button type="button" class="cmp-rb cmp-x" data-cmp="w-close" aria-label="Close new campaign">${I("close-circle")}</button><div><b>New campaign</b><small>${ttl}</small></div>${done?"":`<span class="cmp-wst">${I("clock")}Step ${step} of 6 · about ${7-step} min left</span>`}</header>`;
  let main;
  if(done){ const c=W.created, nm=c?c.en.t:W.en.t||"Winter glow";
    main=`<section class="cmp-wmain done"><div class="cmp-wdone"><span class="cmp-wok">${I("circle-check")}</span><h1 id="cmp-wT" tabindex="-1">${esc(nm)} is created</h1><p>Its status is Draft until the first concept is published. Add that concept now — what creators will actually make.</p>
      <div class="cmp-wnext"><button type="button" class="pri" data-cmp="w-concept">${I("plus")}<b>Add first concept</b><small>Product, service or branch visit — in EN + AR.</small></button><a href="#campaign-${c?c.id:"winter-glow"}">${I("chevron-right")}<b>Open the campaign</b><small>See it as a draft and share with the team.</small></a><button type="button" data-cmp="w-another">${I("plus")}<b>Create another</b><small>Start a new campaign for any brand.</small></button></div></div></section>`; }
  else { const B=cmpWzBody(step,blocked), arM=blocked||(W.tried[3]&&!(W.ar.t.trim()&&W.ar.d.trim()));
    const hint=step===6?`All steps done · EN ✓ AR ✓`:step===3&&arM?"1 thing left: Arabic title + description":`Enter ↵ to continue`;
    main=`<section class="cmp-wmain"><form id="cmp-wf" novalidate><span class="cmp-wtag">${B.tag}</span><h1 id="cmp-wT" tabindex="-1">${B.h}</h1><p class="cmp-wp">${B.p}</p><div class="cmp-wbody">${B.body}</div>
      <div class="cmp-wf"><button type="button" class="btn ${step===1?"ylred":"sec"}" data-cmp="${step===1?"w-close":"w-back"}">${step===1?"Cancel":"Back"}</button><span class="cmp-bsp"></span><span class="cmp-whk">${hint}</span><button type="submit" class="btn pri"${step===1&&!W.brand?" disabled":""}>${step===6?"Create Campaign":"Continue"}</button></div></form></section>`; }
  return `<div class="cmp-wz" role="region" aria-label="New campaign">${head}<div class="cmp-wgrid">${cmpWzRail(step,blocked,done)}${main}${cmpWzSummary(step,blocked,done)}</div><p class="note cmp-wsn">Sample data: brands and prices are samples.</p>${step===1?cmpBsheet():""}</div>`;
}
function cmpWzNext(){
  const v=cmpWzV(), step=cmpWzStepOf(v), W=CMPW;
  if(step===6){ cmpCreate(); return; }
  W.tried[step]=true;
  if(step===5&&W.videos>0&&cmpNum(W.budget)>=W.videos*CMP_TIER[0]&&W.plans!=="shown"){ W.plans="shown"; W.opt=0; W.ptab="within"; }
  if(!cmpWzDone(step)){ if(step===3&&W.en.t.trim()&&W.en.d.trim()&&v!=="3-blocked"){ location.hash="campaign-new-3-blocked"; return; } render(); const f=$(".cmp-wmain .bad, .cmp-wmain [aria-invalid=true], .cmp-wmain .cmp-err"); if(f&&f.focus) (f.matches("input,textarea,[contenteditable]")?f:$("#cmp-wT")).focus(); return; }
  location.hash="campaign-new-"+(step+1);
}
function cmpCreate(){
  const W=CMPW, num=Math.max(371,...OB_CAMPAIGNS.filter(c=>c.num>=371).map(c=>c.num+1));
  let id=W.en.t.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"campaign"; if(cmpById(id)||cmpAll().some(c=>c.id===id)) id+="-"+num;
  const c={id,num,brandId:W.brand,type:W.type,status:"Draft",created:"Dec 20",ts:20261220,am:"Gamal Admin",mine:true,en:{t:W.en.t,d:W.en.d,dh:cmpClean(W.en.dh??esc(W.en.d)),r:""},ar:{t:W.ar.t,d:W.ar.d,dh:cmpClean(W.ar.dh??esc(W.ar.d)),r:""},concepts:0,waiting:0,del:0,total:W.videos,review:0,day:0,noUpd:0,lateN:0,budget:cmpNum(W.budget),spent:0,deduct:0,interests:[...W.interests],
    post:{on:W.post==="yes",pl:W.post==="yes"?[...W.pl]:[],code:W.post==="yes"&&W.code,ins:W.post==="yes"&&W.ins},media:[],dd:[0,0,0,0],slots:[0,W.videos],appsWaiting:0,accRate:0,appTxt:"No applications yet"};
  OB_CAMPAIGNS.unshift(c); CMP_ACT[id]=[{d:"Today · Dec 20",items:[{ic:"pencil",who:"Gamal Admin",txt:"created the campaign as a draft",t:"Just now",cat:"edits"}]}];
  W.created=c; W.dirty=false; location.hash="campaign-new-done";
}
function cmpWzClose(){ const W=CMPW;
  if(W.created||!(W.brand||W.type||W.en.t||W.ar.t)){ CMPW=CMP_W0(); location.hash="campaigns"; return; }
  cmpDlg("leave",null); }

/* ---------------------------------------------------------------------
   Dialogs (shared <dialog id=M>)
   --------------------------------------------------------------------- */
function cmpCenterDlg(ic,tone,title,sub,extra,foot){ xModal("ylc cmp-cdlg",`<form method="dialog" novalidate class="cmp-cd"><span class="cmp-eic ${tone}">${I(ic)}</span><h2 id="xdT" tabindex="-1">${title}</h2><p>${sub}</p>${extra||""}<div class="cmp-cdf">${foot}</div></form>`); $("#xdT",M).focus(); }
function cmpDlg(kind,id,back){
  CMP.dlgBack=back||null; CMP.reason=""; CMP.dlgOwn=cmpHash();
  const c=id?cmpById(id):null;
  if(kind==="leave") return cmpCenterDlg("cmp-hex","a","Leave without creating?","Nothing is saved until the last step, so the brand, type and names you entered on steps 1–3 will be lost.","",`<button type="button" class="btn sec" data-mclose>Keep Editing</button><button type="button" class="btn ylred" data-cmpd="leave">Leave and discard</button>`);
  if(kind==="delete"){ const b=cmpBr(c);
    if(c.status!=="Draft") return cmpCenterDlg("close-circle","r",`“${esc(c.en.t)}” can’t be deleted`,"Only drafts can be deleted. Active campaigns can only be canceled, so their history stays visible.","",`<button type="button" class="btn sec" data-mclose>Keep It</button>${c.status==="Published"?`<button type="button" class="btn ylred" data-cmpd="tocancel" data-id="${c.id}">Cancel campaign instead</button>`:""}`);
    return cmpCenterDlg("trash","r",`Delete “${esc(c.en.t)}”?`,"This draft and its English and Arabic text are removed for good. It can’t be undone. Active campaigns can only be canceled.",`<div class="cmp-dc">${cmpLogo(b,"md")}<span><b>${esc(c.en.t)}</b><small>${esc(b.name)} · #${c.num} · Draft · ${cmpConcepts(c).length} concepts</small></span></div>`,`<button type="button" class="btn sec" data-mclose>Keep It</button><button type="button" class="btn ylred" data-cmpd="delete" data-id="${c.id}">Delete campaign</button>`); }
  if(kind==="complete"){ const left=c.total-c.del, ns=Math.max(0,c.total-c.del-c.review);
    lcDlg({title:`Mark “${esc(c.en.t)}” as completed?`,sub:left?`${left} of ${c.total} videos aren’t delivered yet. You can still complete it — for example if the brand dropped some videos.`:`All ${c.total} videos are delivered.`,
      body:`${left?`<div class="cmp-dbox"><b>${ns} not started · ${c.review} waiting for your review</b><p>They keep their last status and stop counting as open.</p></div>`:""}<label class="cmp-f" for="cmp-rsn"><span class="cmp-fl">Reason*</span><input id="cmp-rsn" class="cmp-in lg" data-cmpin="reason" placeholder="e.g. Brand cancelled the last ${left||"few"} videos" autocomplete="off"></label><small class="cmp-mut">The reason is saved in the timeline. A completed campaign can’t be edited.</small>`,
      foot:`<button type="button" class="btn sec" data-mclose>Keep It Running</button><button type="button" class="btn pri" data-cmpd="complete" data-id="${c.id}" disabled>Mark As Completed</button>`}); M.classList.add("cmp-ldlg"); return; }
  if(kind==="cancel"||kind==="bulkcancel"){ const list=kind==="bulkcancel"?[...CMP.sel].map(cmpById).filter(x=>x&&x.status==="Published"):[c];
    const one=list.length===1?list[0]:null, cr=list.reduce((s,x)=>s+x.slots[0],0), ap=list.reduce((s,x)=>s+(x.appsWaiting||0)+1,0), sp=list.reduce((s,x)=>s+x.spent,0);
    lcDlg({title:one?`Cancel “${esc(one.en.t)}”?`:`Cancel ${list.length} campaigns?`,sub:"Creators can’t apply anymore and open work stops. The campaign and its history stay visible. This can’t be undone.",
      body:`<div class="cmp-dbox"><b>What happens</b><ul><li>${cr} creators working on ${one?"it":"them"} get a notification</li><li>${ap} open applications are closed</li><li>Bonuses and late deductions stop counting</li><li>${fmt(sp)} LE already spent stays as it is</li></ul></div><label class="cmp-f" for="cmp-rsn"><span class="cmp-fl">Reason*</span><input id="cmp-rsn" class="cmp-in lg" data-cmpin="reason" placeholder="e.g. Brand paused its winter launch" autocomplete="off"></label><small class="cmp-mut">Creators see this reason.</small>`,
      foot:`<button type="button" class="btn sec" data-mclose>Keep Campaign${one?"":"s"}</button><button type="button" class="btn yldan" data-cmpd="cancel" data-ids="${list.map(x=>x.id).join(",")}" disabled>${I("trash")}Cancel campaign${one?"":"s"}</button>`}); M.classList.add("cmp-ldlg"); return; }
  if(kind==="reject"){ const r=arguments[3]; CMP.dlgBack=null;
    lcDlg({title:`Reject ${esc(r.name)}?`,sub:"They’re told in the app and can apply to other concepts. The slot stays open.",body:`<label class="cmp-f" for="cmp-rsn"><span class="cmp-fl">Reason*</span><input id="cmp-rsn" class="cmp-in lg" data-cmpin="reason" placeholder="e.g. Tier doesn’t match this concept" autocomplete="off"></label><small class="cmp-mut">The creator sees this reason.</small>`,
      foot:`<button type="button" class="btn sec" data-mclose>Keep Application</button><button type="button" class="btn yldan" data-cmpd="reject" data-id="${id}" data-k="${r.id}" disabled>Reject</button>`}); M.classList.add("cmp-ldlg"); return; }
  if(kind==="bulkdelete"){ const list=[...CMP.sel].map(cmpById).filter(x=>x&&x.status==="Draft");
    return cmpCenterDlg("trash","r",`Delete ${list.length} draft${list.length===1?"":"s"}?`,"Drafts and their English and Arabic text are removed for good. It can’t be undone. Active campaigns in your selection are not touched.",`<div class="cmp-dc col">${list.map(x=>`<span><b>${esc(x.en.t)}</b><small>${esc(cmpBr(x).name)} · #${x.num}</small></span>`).join("")}</div>`,`<button type="button" class="btn sec" data-mclose>Keep Them</button><button type="button" class="btn ylred" data-cmpd="bulkdelete" data-ids="${list.map(x=>x.id).join(",")}">Delete draft${list.length===1?"":"s"}</button>`); }
  if(kind==="bulkam"){ lcDlg({title:"Change account manager",sub:`For ${fmt(CMP.sel.size)} selected campaigns.`,body:`<label class="cmp-f" for="cmp-amsel"><span class="cmp-fl">New account manager</span><span class="cmp-selw"><select id="cmp-amsel" class="cmp-sel">${CMP_AMS.map(a=>`<option>${a}</option>`).join("")}</select>${I("chevron-down")}</span></label>`,foot:`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-cmpd="bulkam">Change Manager</button>`}); M.classList.add("cmp-ldlg"); }
}
M.addEventListener("close",()=>{ M.classList.remove("cmp-ldlg"); CMP.dlgOwn=null; const b=CMP.dlgBack; CMP.dlgBack=null; CMP.dlgHash=null; if(b&&location.hash!=="#"+b) location.hash=b; });

/* ---------------------------------------------------------------------
   After each render: route dialogs, popover position, sidebar group
   --------------------------------------------------------------------- */
function cmpAfter(){
  const h=cmpHash(), mine=h==="campaigns"||h.startsWith("campaigns-")||h.startsWith("campaign-");
  if(!mine) return;
  const g=$('.ngp[data-ng="campaigns"]'); if(g&&!g.classList.contains("open")&&cmpAfter.lh!==h){ g.classList.add("open"); g.querySelector(".ngh")?.setAttribute("aria-expanded","true"); }
  const first=cmpAfter.lh!==h; cmpAfter.lh=h;
  if(first&&M.open&&CMP.dlgOwn&&CMP.dlgOwn!==h){ CMP.dlgBack=null; CMP.dlgOwn=null; M.close(); }
  $$("[data-ind]").forEach(x=>x.indeterminate=x.dataset.ind==="1");
  const p=$("#cmp-pop"); if(p){ const a=document.getElementById(p.dataset.for); if(a){ const r=a.getBoundingClientRect(), w=p.offsetWidth, ht=p.offsetHeight; let top=r.bottom+6; if(top+ht>innerHeight-8) top=r.top-ht-6>70?r.top-ht-6:innerHeight-ht-8; p.style.top=Math.max(8,top)+"px"; p.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+"px"; } }
  if(first&&CMP.sheet) $("#cmp-fT")?.focus();
  const q=cmpParse(); const sub=q&&q.sub;
  if(first&&q&&["complete","cancel","delete"].includes(sub)&&CMP.dlgHash!==h){ CMP.dlgHash=h; cmpDlg(sub,q.id,sub==="delete"?"campaigns":"campaign-"+q.id); CMP.dlgHash=h; }
  if(first&&h==="campaign-new-leave"&&CMP.wantLeave){ CMP.wantLeave=false; cmpDlg("leave",null,"campaign-new-3"); }
  if(first&&(h.startsWith("campaign-new"))&&!M.open) $("#cmp-wT")?.focus({preventScroll:true});
}
const cmpWrap=fn=>function(){ const out=fn.apply(this,arguments); Promise.resolve().then(cmpAfter); return out; };
routes["campaigns"]=cmpWrap(vCmpList); routes["campaign"]=cmpWrap(vCmpPage); routes["campaign-new"]=cmpWrap(vCmpNew);

/* ---------------------------------------------------------------------
   Events
   --------------------------------------------------------------------- */
function cmpCopy(t){ try{ navigator.clipboard.writeText(t).then(()=>toast("Campaign link copied"),()=>toast(t)); }catch(e){ toast(t); } }
function cmpAddConcept(id){ CMP.pop=null; if(MODROUTES.some(f=>{ try{ return f("concept-new-1"); }catch(e){ return false; } })){ location.hash="concept-new-1"; return; } toast("New concept for “"+(cmpById(id)||{en:{t:""}}).en.t+"” opens in Concepts"); location.hash="concepts"; }
function cmpMenuAct(a,id){
  const c=cmpById(id); CMP.pop=null; if(!c) return;
  if(a==="timeline"){ location.hash=`campaign-${id}-activity`; return; }
  if(a==="activity"&&cmpParse()){ location.hash="campaign-"+id; setTimeout(()=>$("#cmp-latest")?.scrollIntoView({block:"start",behavior:"smooth"}),60); return; }
  if(a==="view") location.hash="campaign-"+id; else if(["concepts","applications","activity","edit","complete","cancel","delete"].includes(a)) location.hash=`campaign-${id}-${a}`;
  else if(a==="addconcept") cmpAddConcept(id); else if(a==="copy"){ render(); cmpCopy(location.href.split("#")[0]+"#campaign-"+id); }
  else if(a==="publish"){ render(); cmpPublish(c); }
}
function cmpPublish(c){ const n=cmpConcepts(c).filter(k=>k.status==="Published").length; if(!n){ yToast("warn","Add a concept first","A campaign goes live once at least one concept is published."); return; } c.status="Published"; cmpLog(c,"published the campaign","plus"); render(); yToast("ok","Campaign is active",`“${c.en.t}” is live for creators.`); }
document.addEventListener("click",e=>{
  const h=cmpHash(); if(!(h==="campaigns"||h.startsWith("campaign"))) return;
  const rb=e.target.closest("[data-cmprtb]"); if(rb){ const el=document.getElementById(rb.dataset.for); if(el&&!rb.disabled) cmpRteCmd(rb.dataset.cmprtb,el); return; }
  const t=e.target.closest("[data-cmp],[data-cmpd],[data-cmpopen],[data-cmpgo],[data-cmpcgo],[data-cmpans]");
  if(CMP.pop&&!e.target.closest("#cmp-pop")&&!(t&&["rowmenu","pmenu","cols","cmenu","amenu"].includes(t.dataset.cmp))){ CMP.pop=null; if(!t){ render(); return; } }
  if(!t) return;
  const d=t.dataset, a=d.cmp;
  if(d.cmpd){ const k=d.cmpd;
    if(k==="leave"){ CMP.dlgBack=null; M.close(); CMPW=CMP_W0(); location.hash="campaigns"; }
    else if(k==="delete"){ const c=cmpById(d.id); CMP.dlgBack=null; M.close(); if(c){ c.deleted=true; CMP.sel.delete(c.id); } location.hash="campaigns"; render(); yToast("ok","Campaign deleted",`“${c?c.en.t:""}” was removed.`); }
    else if(k==="tocancel"){ CMP.dlgBack=null; M.close(); location.hash=`campaign-${d.id}-cancel`; }
    else if(k==="complete"){ const c=cmpById(d.id); CMP.dlgBack=null; M.close(); Object.assign(c,{status:"Completed",reason:CMP.reason.trim(),by:"Gamal Admin",ended:"Dec 20",doneDays:c.day}); cmpLog(c,`marked the campaign as completed — “${CMP.reason.trim()}”`,"circle-check","g"); location.hash="campaign-"+c.id; render(); yToast("ok","Campaign completed",`“${c.en.t}” is now read-only.`); }
    else if(k==="cancel"){ const ids=d.ids.split(","); CMP.dlgBack=null; M.close(); ids.map(cmpById).forEach(c=>{ if(!c) return; Object.assign(c,{status:"Canceled",reason:CMP.reason.trim(),by:"Gamal Admin",ended:"Dec 20",endedLong:"20 Dec 2026"}); cmpLog(c,`canceled the campaign — “${CMP.reason.trim()}”`,"close-circle","r"); CMP.sel.delete(c.id); });
      if(ids.length===1&&cmpHash().startsWith("campaign-")) location.hash="campaign-"+ids[0]; render(); yToast("ok",ids.length===1?"Campaign canceled":`${ids.length} campaigns canceled`,"Creators were notified."); }
    else if(k==="bulkdelete"){ const ids=d.ids.split(","); M.close(); ids.map(cmpById).forEach(c=>{ if(c){ c.deleted=true; CMP.sel.delete(c.id); } }); render(); yToast("ok",`${ids.length} draft${ids.length===1?"":"s"} deleted`,"They can’t be restored."); }
    else if(k==="reject"){ const c=cmpById(d.id), r=cmpApps(c).find(x=>x.id===d.k); M.close(); CNC.sheet=null; if(r){ r.st="Rejected"; cmpLog(c,`rejected ${r.name}’s application — “${CMP.reason.trim()}”`,"close-circle","r"); } render(); yToast("ok","Application rejected",`${r?r.name:"The creator"} sees your reason.`); }
    else if(k==="bulkam"){ const v=$("#cmp-amsel",M).value; M.close(); [...CMP.sel].map(cmpById).forEach(c=>{ if(c){ c.am=v; c.amFace=v==="Mariam Fouad"?"mariam":v==="Salma Adel"?"salma":null; } }); render(); yToast("ok","Account manager changed",`${v} now manages ${fmt(CMP.sel.size)} campaigns.`); }
    return; }
  if(d.cmpgo&&!a&&!e.target.closest("a,button,input")){ location.hash=d.cmpgo.slice(1); return; }
  if(d.cmpans){ if(!e.target.closest("a,button,input,.cmp-ac")) cmpAnswers(d.id,d.cmpans); return; }
  if(d.cmpcgo&&!a&&!e.target.closest("a,button,input")){ cmpCGo(d.cmpcgo,""); return; }
  if(!a) return;
  if(a==="tab"){ CMP.tab=d.v; CMP.forceEmptyTab=false; CMP.sel.clear(); CMP.selAll=false; render(); }
  else if(a==="qf"){ CMP.qf[d.v]=!CMP.qf[d.v]; render(); }
  else if(a==="view"){ CMP.view=d.v; render(); }
  else if(a==="sort"){ CMP.sort=CMP.sort.k===d.v?{k:d.v,dir:-CMP.sort.dir}:{k:d.v,dir:1}; render(); }
  else if(a==="rowmenu"){ const k="row:"+d.id; CMP.pop=CMP.pop===k?null:k; render(); if(CMP.pop) $("#cmp-pop button:not([disabled])")?.focus({preventScroll:true}); }
  else if(a==="pmenu"){ CMP.pop=CMP.pop==="page"?null:"page"; render(); if(CMP.pop) $("#cmp-pop button:not([disabled])")?.focus({preventScroll:true}); }
  else if(a==="cols"){ CMP.pop=CMP.pop==="cols"?null:"cols"; render(); }
  else if(a==="mi"){ e.preventDefault(); cmpMenuAct(d.a,d.id); }
  else if(a==="bulk-all"){ CMP.selAll=true; cmpRows().forEach(c=>CMP.sel.add(c.id)); render(); }
  else if(a==="bulk-clear"){ CMP.sel.clear(); CMP.selAll=false; render(); }
  else if(a==="bulk-export"){ toast(`Exported ${fmt(CMP.sel.size)} campaigns (sample CSV)`); }
  else if(a==="bulk-cancel") cmpDlg("bulkcancel");
  else if(a==="bulk-delete") cmpDlg("bulkdelete");
  else if(a==="bulk-am") cmpDlg("bulkam");
  else if(a==="filters-open"){ CMP.fd=JSON.parse(JSON.stringify(CMP.f)); CMP.sheet=true; CMP.brOpen=false; render(); $("#cmp-fT")?.focus(); }
  else if(a==="filters-close"){ CMP.sheet=false; render(); $('[data-cmp="filters-open"]')?.focus(); }
  else if(a==="filters-reset"){ CMP.fd={st:[],ty:[],br:[],am:"Any",from:"",to:"",del:"without"}; render(); }
  else if(a==="filters-apply"){ CMP.f=CMP.fd; CMP.sheet=false; render(); }
  else if(a==="fchip"){ const L=CMP.fd[d.k], i=L.indexOf(d.v); if(i<0) L.push(d.v); else L.splice(i,1); render(); }
  else if(a==="fbr-open"){ CMP.brOpen=!CMP.brOpen; render(); }
  else if(a==="clear-filters"){ Object.assign(CMP,{f:{st:[],ty:[],br:[],am:"Any",from:"",to:"",del:"without"},qf:{noupd:false,late:false,mine:false}}); render(); }
  else if(a==="clear-search"){ CMP.q=""; render(); $("#cmp-q")?.focus(); }
  else if(a==="view-all"){ CMP.tab="All"; CMP.forceEmptyTab=false; history.replaceState(null,"","#campaigns"); CMP.lastHash="campaigns"; render(); }
  else if(a==="how") toast("A campaign holds a brand’s concepts, budget and creators. It goes live once a concept is published.");
  else if(a==="new"){ if(CMPW.created) CMPW=CMP_W0(); }
  else if(a==="publish"){ const c=cmpById(d.id); const p=cmpParse(); if(p&&p.as){ toast("This is a status sample — open the real draft to publish"); return; } cmpPublish(c); }
  else if(a==="actf"){ CMP.actF=d.v; render(); }
  else if(a==="det"){ const cur=CMP.det[d.k]??d.k==="a1"; CMP.det[d.k]=!cur; render(); }
  else if(a==="older") toast("No older activity in the sample data");
  else if(a==="ed-int"){ const L=CMP.edit.interests, i=L.indexOf(d.v); if(i<0) L.push(d.v); else L.splice(i,1); render(); }
  else if(a==="ed-save"){ const E=CMP.edit, c=cmpById(E.id); E.tried=true;
    const ok=E.en.t.trim()&&E.en.d.trim()&&E.ar.t.trim()&&E.ar.d.trim()&&+E.videos>0;
    if(!ok){ render(); $(".cmp-page .bad")?.focus(); yToast("err","Fix the highlighted fields","Both languages need a title and description."); return; }
    Object.assign(c,{en:{...c.en,...E.en,dh:cmpClean(E.en.dh||"")},ar:{...c.ar,...E.ar,dh:cmpClean(E.ar.dh||"")},interests:[...E.interests],status:E.status,total:+E.videos,budget:cmpNum(E.budget)});
    if(c.attention&&c.ar.t) c.attention=c.attention.filter(x=>x!=="Arabic title missing");
    cmpLog(c,"changed the campaign details"); CMP.edit=null; location.hash="campaign-"+c.id; yToast("ok","Changes saved",`“${c.en.t}” is updated in English and Arabic.`); }
  /* wizard */
  else if(a==="w-close") cmpWzClose();
  else if(a==="cgo"){ cmpCGo(d.k,""); }
  else if(a==="cmenu"||a==="amenu"){ const k=(a==="cmenu"?"cm:":"am:")+d.k; CMP.pop=CMP.pop===k?null:k; render(); if(CMP.pop) $("#cmp-pop button:not([disabled])")?.focus({preventScroll:true}); }
  else if(a==="cmi"){ const c=cmpById(d.id), k=cmpConcepts(c).find(x=>x.id===d.k), act=d.a; CMP.pop=null;
    if(act==="tracking") cmpCGo(d.k,"tracking"); else if(act==="view") cmpCGo(d.k,""); else if(act==="edit") toast("Editing a concept opens the same 6 steps"); else if(act==="applications") cmpCGo(d.k,"applications"); else if(act==="attach") cmpCGo(d.k,"attach"); else if(act==="reroll") cmpCGo(d.k,"reroll"); else if(act==="cancel") cmpCGo(d.k,"cancel");
    else if(act==="copy"){ render(); try{ navigator.clipboard.writeText(location.href.split("#")[0]+"#concept-"+d.k+"-applyform").then(()=>toast("Apply link copied"),()=>toast("Apply link: #concept-"+d.k+"-applyform")); }catch(err){ toast("Apply link: #concept-"+d.k+"-applyform"); } }
    else if(act==="pause"){ CMP.cPaused.has(d.k)?CMP.cPaused.delete(d.k):CMP.cPaused.add(d.k); render(); yToast("ok",CMP.cPaused.has(d.k)?"Applications paused":"Applications open again",`${k?k.name:"The concept"} ${CMP.cPaused.has(d.k)?"stops taking new applications. Creators already in keep working.":"takes new applications again."}`); $("#cmp-cm-"+d.k)?.focus(); } }
  else if(a==="ami"){ const c=cmpById(d.id), r=cmpApps(c).find(x=>x.id===d.k), act=d.a, cs=cmpConcepts(c); CMP.pop=null;
    if(act==="accept"){ if(cmpACounts(c).Approved>=12){ render(); yToast("warn","All 12 slots are filled","Move someone to backup first, or add slots on the concept."); return; } r.st="Approved"; CNC.sheet=null; cmpLog(c,`accepted ${r.name}’s application`,"plus"); render(); yToast("ok",`${r.name} is in`,"Their tier price is locked for this concept."); }
    else if(act==="backup"){ r.st="Backup"; CNC.sheet=null; render(); yToast("ok",`${r.name} moved to backup`,"They step in if someone drops."); }
    else if(act==="reject"){ render(); cmpDlg("reject",c.id,null,r); }
    else if(act==="answers") cmpAnswers(c.id,r.id);
    else if(act==="profile"){ render(); toast("Sample applicant — no creator profile in the sample data"); }
    else if(act==="concept"){ const k=cs[r.ci]||cs[0]; if(k) cmpCGo(k.id,""); }
    else if(act==="copy"){ render(); const k=cs[r.ci]||cs[0]; try{ navigator.clipboard.writeText(location.href.split("#")[0]+"#concept-"+(k?k.id:"")+"-applyform").then(()=>toast("Apply link copied"),()=>toast("Apply link copied")); }catch(err){ toast("Apply link copied"); } } }
  else if(a==="appf"){ CMP.appF=CMP.appF===d.v?"":d.v; render(); }
  else if(a==="w-addbrand"){ CMP.bsheet=cmpBsNew(CMPW.brq.trim().replace(/\b\w/g,x=>x.toUpperCase())); render(); $("#cmp-bsT")?.focus(); }
  else if(a==="w-brq-clear"){ CMPW.brq=""; render(); $("#cmp-wbq")?.focus(); }
  else if(a==="bs-close"){ CMP.bsheet=null; render(); ($("[data-cmp=w-addbrand]")||$("#cmp-wbq"))?.focus(); }
  else if(a==="bs-ints"){ CMP.bsheet.open=!CMP.bsheet.open; render(); }
  else if(a==="bs-save") cmpBsSave();
  else if(a==="w-vset"){ CMPW.videos=+d.v; CMPW.opt=0; if(CMPW.plans) CMPW.plans=null; render(); }
  else if(a==="w-plans"){ const W=CMPW, key=W.videos+"|"+W.budget; W.plans="calc"; W.opt=0; W.ptab="within"; render(); setTimeout(()=>{ if(W!==CMPW||W.plans!=="calc"||key!==W.videos+"|"+W.budget) return; W.plans="shown"; render(); $("#cmp-pr-0")?.focus({preventScroll:true}); },700); }
  else if(a==="w-ptab"){ CMPW.ptab=d.v; render(); }
  else if(a==="w-back"){ location.hash="campaign-new-"+Math.max(1,cmpWzStepOf(cmpWzV())-1); }
  else if(a==="w-brand"){ CMPW.brand=d.id; CMPW.interests=CMPW.interests.filter(x=>cmpBrand(d.id).interests.includes(x)); CMPW.dirty=true; render(); }
  else if(a==="w-type"){ CMPW.type=d.v; CMPW.dirty=true; render(); }
  else if(a==="w-int"||a==="w-plat"){ const L=a==="w-int"?CMPW.interests:CMPW.pl, i=L.indexOf(d.v); if(i<0) L.push(d.v); else L.splice(i,1); render(); }
  else if(a==="w-post"){ CMPW.post=d.v; render(); }
  else if(a==="w-vid"){ CMPW.videos=Math.max(1,Math.min(300,(CMPW.videos||0)+ +d.d)); CMPW.opt=0; if(CMPW.plans) CMPW.plans=null; render(); }
  else if(a==="w-opt"){ CMPW.opt=+d.i; render(); const r=$("#cmp-pr-"+d.i); if(r){ if(d.scroll) r.scrollIntoView({block:"nearest"}); r.focus({preventScroll:!d.scroll}); } }
  else if(a==="w-go"){ location.hash="campaign-new-"+d.s; }
  else if(a==="w-concept"){ cmpAddConcept(CMPW.created?CMPW.created.id:"winter-glow"); }
  else if(a==="w-another"){ CMPW=CMP_W0(); location.hash="campaign-new-1"; }
});
document.addEventListener("submit",e=>{ if(e.target.id!=="cmp-wf") return; e.preventDefault(); cmpWzNext(); });
document.addEventListener("input",e=>{
  const re=e.target.closest&&e.target.closest("[data-cmprte]"); if(re){ cmpRteSync(re); return; }
  const t=e.target, k=t.dataset&&t.dataset.cmpin; if(!k) return;
  if(k==="reason"){ CMP.reason=t.value; const b=M.querySelector("[data-cmpd=complete],[data-cmpd=cancel],[data-cmpd=reject]"); if(b) b.disabled=!t.value.trim(); return; }
  if(k==="q"){ CMP.q=t.value; CMP.sel.clear(); render(true); return; }
  if(k==="w-brq"){ CMPW.brq=t.value; render(true); return; }
  let bs=k.match(/^bs-(name|ar|briefEn|briefAr|web)$/); if(bs&&CMP.bsheet){ CMP.bsheet[bs[1]]=t.value; if(CMP.bsheet.tried||/brief/.test(bs[1])) render(true); return; }
  let m=k.match(/^w-(en|ar)-(t|d)$/); if(m){ CMPW[m[1]][m[2]]=t.value; CMPW.dirty=true; render(true); return; }
  if(k==="w-videos"){ CMPW.videos=Math.min(300,cmpNum(t.value)); CMPW.opt=0; if(CMPW.plans) CMPW.plans=null; render(true); return; }
  if(k==="w-budget"){ const n=Math.min(99999999,cmpNum(t.value)); CMPW.budget=n?fmt(n):""; CMPW.opt=0; if(CMPW.plans) CMPW.plans=null; render(true); const el=$("#cmp-wb"); if(el) try{ const L=Math.max(0,el.value.length-3); el.setSelectionRange(L,L); }catch(_){} return; }
  m=k.match(/^e-(en|ar)-(t|d)$/); if(m){ CMP.edit[m[1]][m[2]]=t.value; render(true); return; }
  if(k==="e-videos"){ CMP.edit.videos=t.value.replace(/\D/g,""); render(true); return; }
  if(k==="e-budget"){ const n=cmpNum(t.value); CMP.edit.budget=n?fmt(n):""; render(true); return; }
});
document.addEventListener("change",e=>{
  const t=e.target, d=t.dataset||{};
  if(d.cmpsel){ const h=cmpHash(); if(!h.startsWith("campaign")) return; const rows=pgRows("campaigns",cmpRows());
    if(d.cmpsel==="page"){ const all=rows.every(c=>CMP.sel.has(c.id)); rows.forEach(c=>all?CMP.sel.delete(c.id):CMP.sel.add(c.id)); }
    else { const id=d.cmpsel, on=!CMP.sel.has(id), ids=rows.map(c=>c.id), i=ids.indexOf(CMP.lastSel), j=ids.indexOf(id);
      (selShift&&i>=0&&j>=0?ids.slice(Math.min(i,j),Math.max(i,j)+1):[id]).forEach(x=>on?CMP.sel.add(x):CMP.sel.delete(x)); CMP.lastSel=id; }
    if(!CMP.sel.size) CMP.selAll=false; render(); return; }
  const k=d.cmpin; if(!k) return;
  if(k==="fdel"){ CMP.fd.del=t.value; render(); }
  else if(k==="fbr"){ const L=CMP.fd.br, i=L.indexOf(t.value); if(i<0) L.push(t.value); else L.splice(i,1); render(); }
  else if(k==="fam"){ CMP.fd.am=t.value; render(); }
  else if(k==="ffrom"){ CMP.fd.from=t.value; render(); } else if(k==="fto"){ CMP.fd.to=t.value; render(); }
  else if(k==="col"){ CMP.cols[t.value]=t.checked?1:0; render(); }
  else if(k==="w-code"||k==="w-ins"){ CMPW[k.slice(2)]=t.checked; render(); }
  else if(k==="e-status"){ CMP.edit.status=t.value; render(); }
  else if(k==="bs-int"){ const L=CMP.bsheet.ints, i=L.indexOf(t.value); if(i<0) L.push(t.value); else L.splice(i,1); render(); }
  else if(k==="bs-active"){ CMP.bsheet.active=t.checked; render(); }
  else if(k==="bs-logo"){ const f=t.files&&t.files[0], S=CMP.bsheet; if(!f) return; S.logoErr="";
    if(!/^image\/(png|jpeg|svg\+xml|webp)$/.test(f.type)){ S.logoErr="Use a PNG, JPG, SVG or WebP file"; S.tried=true; render(); return; }
    if(f.size>100*1024){ S.logoErr=`This file is ${Math.round(f.size/1024)} KB — keep it under 100 KB`; S.tried=true; render(); return; }
    const fr=new FileReader(); fr.onload=()=>{ S.logo=String(fr.result); S.logoName=f.name; render(); }; fr.readAsDataURL(f); }
});
document.addEventListener("keydown",e=>{
  const h=cmpHash(); if(!(h==="campaigns"||h.startsWith("campaign"))||M.open) return;
  const tb=e.target.closest&&e.target.closest(".cmp-rtb"); if(tb&&["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){ e.preventDefault(); const it=[...tb.querySelectorAll("button:not([disabled])")], i=it.indexOf(document.activeElement), n=e.key==="Home"?0:e.key==="End"?it.length-1:(i+(e.key==="ArrowRight"?1:-1)+it.length)%it.length; it.forEach(b=>b.tabIndex=-1); it[n].tabIndex=0; it[n].focus(); return; }
  if(e.key==="Escape"){ if(CMP.pop){ const anc=$("#cmp-pop")?.dataset.for; CMP.pop=null; render(); (anc&&document.getElementById(anc))?.focus(); e.stopPropagation(); return; }
    if(CMP.bsheet){ CMP.bsheet=null; render(); ($("[data-cmp=w-addbrand]")||$("#cmp-wbq"))?.focus(); return; }
    if(CMP.sheet){ CMP.sheet=false; render(); $('[data-cmp="filters-open"]')?.focus(); return; }
    if(h.startsWith("campaign-new")){ cmpWzClose(); return; } }
  if(e.key==="Enter"&&h.startsWith("campaign-new")&&e.target.tagName!=="TEXTAREA"&&e.target.tagName!=="BUTTON"&&e.target.tagName!=="A"&&!e.target.closest("form")&&!M.open){ e.preventDefault(); cmpWzNext(); }
  const m=e.target.closest&&e.target.closest("#cmp-pop[role=menu]"); if(m&&["ArrowDown","ArrowUp"].includes(e.key)){ e.preventDefault(); const it=[...m.querySelectorAll("button:not([disabled])")], i=it.indexOf(document.activeElement); it[(i+(e.key==="ArrowDown"?1:-1)+it.length)%it.length]?.focus(); }
});

document.addEventListener("mousedown",e=>{ if(e.target.closest&&e.target.closest("[data-cmprtb]")) e.preventDefault(); });
document.addEventListener("focusout",e=>{ if(e.target.closest&&e.target.closest("[data-cmprte]")&&CMP.rteDirty){ CMP.rteDirty=false; setTimeout(()=>render(true),0); } });
