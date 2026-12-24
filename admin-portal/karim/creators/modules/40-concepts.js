/* =====================================================================
   40 · Concepts, Concept requests, Concept tracking  (prefix: cnc)
   Figma: "Admin Portal..." page · sections 22, 23, 24
   SAMPLE DATA ONLY — names, numbers and dates are for design review.
   ===================================================================== */

/* ---------- extra icons (vuesax/linear look) ---------- */
(function(){ const s=document.querySelector("svg symbol"); if(!s||document.getElementById("i-cnc-refresh")) return;
  s.parentNode.insertAdjacentHTML("beforeend",
  '<symbol id="i-cnc-refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12c0 5.52-4.48 10-10 10s-8.89-5.56-8.89-5.56m0 0h4.52m-4.52 0v5M2 12C2 6.48 6.44 2 12 2c6.67 0 10 5.56 10 5.56m0 0v-5m0 5h-4.44"/></symbol>'+
  '<symbol id="i-cnc-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 12.9v4.2c0 3.5-1.4 4.9-4.9 4.9H6.9C3.4 22 2 20.6 2 17.1v-4.2C2 9.4 3.4 8 6.9 8h4.2c3.5 0 4.9 1.4 4.9 4.9Z"/><path d="M22 6.9v4.2c0 3.5-1.4 4.9-4.9 4.9H16v-3.1C16 9.4 14.6 8 11.1 8H8V6.9C8 3.4 9.4 2 12.9 2h4.2C20.6 2 22 3.4 22 6.9Z"/></symbol>'+
  '<symbol id="i-cnc-service" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 12.9v4.2c0 3.5-1.4 4.9-4.9 4.9H6.9C3.4 22 2 20.6 2 17.1v-4.2C2 9.4 3.4 8 6.9 8h4.2c3.5 0 4.9 1.4 4.9 4.9Z"/><path d="M8 8V6.9C8 3.4 9.4 2 12.9 2h4.2C20.6 2 22 3.4 22 6.9v4.2c0 3.5-1.4 4.9-4.9 4.9H16"/></symbol>'+
  '<symbol id="i-cnc-rt-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></symbol>'+
  '<symbol id="i-cnc-rt-al" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 10h10M4 14h16M4 18h10"/></symbol>'+
  '<symbol id="i-cnc-rt-ac" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M7 10h10M4 14h16M7 18h10"/></symbol>'+
  '<symbol id="i-cnc-rt-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M10 10h10M4 14h16M10 18h10"/></symbol>'+
  '<symbol id="i-cnc-rt-ul" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="18" r=".8"/></symbol>'+
  '<symbol id="i-cnc-rt-ol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6h10M10 12h10M10 18h10M4 5l1-1v4M3.5 14.5c.3-.6 1.7-.8 2 0 .2.6-2 1.8-2 2.5h2.2"/></symbol>'+
  '<symbol id="i-cnc-rt-tb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M3.5 15h17M10 4.5v15"/></symbol>'+
  '<symbol id="i-cnc-rt-at" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5 12.2 19.3a5 5 0 0 1-7-7L13 4.5a3.3 3.3 0 0 1 4.7 4.7l-7.8 7.8a1.7 1.7 0 0 1-2.4-2.4L14.7 7.4"/></symbol>'+
  '<symbol id="i-cnc-rows" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19.9 13.5H4.1c-1.5 0-2.1.64-2.1 2.23v4.04C2 21.36 2.6 22 4.1 22h15.8c1.5 0 2.1-.64 2.1-2.23v-4.04c0-1.59-.6-2.23-2.1-2.23ZM19.9 2H4.1C2.6 2 2 2.64 2 4.23v4.04c0 1.59.6 2.23 2.1 2.23h15.8c1.5 0 2.1-.64 2.1-2.23V4.23C22 2.64 21.4 2 19.9 2Z"/></symbol>');
})();

/* ---------- sample data: brands + campaigns this module falls back to ---------- */
const CNC_BR={ /* Sample data. Used only when the Brands module (OB_BRANDS) has no match. */
  "raw-african":{name:"Raw African",ini:"RA",tint:"cnc-t-green",products:["Vitamin C glow serum · 30 ml","Night repair cream · 50 ml"],branches:["Cairo Festival City","Mall of Arabia"]},
  breadfast:{name:"Breadfast",ini:"BF",tint:"cnc-t-red",products:["Iftar box"],branches:["Breadfast Zamalek","Breadfast New Cairo"]},
  juhayna:{name:"Juhayna",ini:"JU",tint:"cnc-t-blue",products:["Summer yogurt cups"],branches:[]},
  oppo:{name:"OPPO",ini:"OP",tint:"cnc-t-green",products:["Reno12"],branches:["OPPO City Stars"]},
  rabbit:{name:"Rabbit",ini:"RB",tint:"cnc-t-amber",products:["Winter drinks"],branches:[]},
  homzmart:{name:"Homzmart",ini:"HZ",tint:"cnc-t-brand",products:["Gift box"],branches:[]},
  cottonil:{name:"Cottonil",ini:"CO",tint:"cnc-t-grey",products:["School basics pack"],branches:[]}};
const CNC_CP={ /* Sample data. Used only when the Campaigns module (OB_CAMPAIGNS) has no match. */
  "winter-glow":{name:"Winter glow",brand:"raw-african",no:356,videos:20,free:8},
  "ramadan-menu":{name:"Ramadan menu",brand:"breadfast",no:351,videos:16,free:6},
  "summer-cups":{name:"Summer cups",brand:"juhayna",no:349,videos:30,free:6},
  "reno12-launch":{name:"Reno12 launch",brand:"oppo",no:347,videos:40,free:10},
  "20-minute-delivery":{name:"20-minute delivery",brand:"rabbit",no:344,videos:16,free:0},
  "home-makeover":{name:"Home makeover",brand:"homzmart",no:340,videos:12,free:0},
  "back-to-school":{name:"Back to school",brand:"cottonil",no:338,videos:18,free:0}};
const cncNm=o=>{ if(!o) return ""; let v=o.name??o.nameEn??o.en??o.title??""; if(v&&typeof v==="object") v=v.en||v.EN||v.t||v.title||v.name||""; if(v&&typeof v==="object") v=v.t||v.title||""; return String(v); };
const cncLow=s=>String(s||"").trim().toLowerCase();
function cncBrand(id){
  const L=CNC_BR[id]||{name:id||"Brand",ini:String(id||"?").slice(0,2).toUpperCase(),tint:"cnc-t-grey",products:[],branches:[]};
  const all=typeof OB_BRANDS!=="undefined"&&Array.isArray(OB_BRANDS)?OB_BRANDS:[];
  const x=all.find(b=>b&&(b.id===id||cncLow(cncNm(b))===cncLow(L.name)));
  const list=(a,f)=>x&&Array.isArray(a)&&a.length?a.map(p=>typeof p==="string"?p:cncNm(p)).filter(Boolean):f;
  const ini=x&&typeof (x.logo||x.initials)==="string"&&(x.logo||x.initials).length<=3?(x.logo||x.initials):L.ini;
  return {id:x?x.id:id,logo:x&&typeof x.logo==="string"&&x.logo.length>3?x.logo:null,name:(x&&cncNm(x))||L.name,ini,tint:L.tint,products:list(x&&x.products,L.products||[]),branches:list(x&&x.branches,L.branches||[])};
}
function cncCamp(id){
  const L=CNC_CP[id]||{name:id,brand:"",no:0,videos:0,free:0};
  const all=typeof OB_CAMPAIGNS!=="undefined"&&Array.isArray(OB_CAMPAIGNS)?OB_CAMPAIGNS:[];
  const x=all.find(c=>c&&(c.id===id||cncLow(cncNm(c))===cncLow(L.name)))||CMP_MORE.find(c=>c.id===id);
  return {...L,key:id,id:x?x.id:id,no:(x&&+x.num)||L.no,name:(x&&cncNm(x))||L.name,brand:(x&&(x.brandId||x.brand))||L.brand||""};
}
const cncCampLink=(cid,txt)=>{ const c=cncCamp(cid); return `<a class="cnc-lk" href="#campaign-${esc(c.id)}">${esc(txt||c.name)}</a>`; };
const cncLogo=bid=>{ const b=cncBrand(bid); return `<span class="cnc-logo ${b.logo?"im":b.tint}" aria-hidden="true">${b.logo?`<img src="${esc(b.logo)}" alt="">`:esc(b.ini)}</span>`; };

/* ---------- OB_CONCEPTS (owned here; others read it) — Sample data ---------- */
const CNC_GLOW_Q=[
  {stage:"before",type:"Attachment",req:true,en:"Upload a photo of your skin in daylight",ar:"ارفعي صورة لبشرتك في ضوء النهار"},
  {stage:"before",type:"Select",req:false,en:"Which skin type are you?",ar:"ما نوع بشرتك؟"},
  {stage:"after",type:"Text",req:true,en:"Paste the link to your posted video",ar:"ضعي رابط الفيديو بعد النشر"}];
var OB_CONCEPTS=[
 {id:"glow-serum",no:391,en:"Glow serum routine",ar:"روتين سيروم التوهّج",den:"Film your 3-step morning routine with the serum in natural light. Show the texture up close.",dar:"صوّري روتينك الصباحي من ٣ خطوات مع السيروم في ضوء طبيعي. أظهري الملمس عن قرب.",camp:"winter-glow",type:"Product",status:"Published",active:true,tiers:[1,2,3],att:8,slots:12,min:15,max:45,qs:CNC_GLOW_Q.map(q=>({...q})),appsBase:11,wBase:1,
  products:"Raw African Vitamin C serum (gifted)",place:"At home, morning light, calm",role:"Shows her real routine and the result after 7 days",channels:"Instagram Reels, TikTok",interests:"Beauty, Skincare",reminder:"Film in daylight, no filters.",
  vid:{done:12,total:20,ns:2,rev:6,brand:0,ok:0},budget:{spent:18500,total:40000,ded:1000},
  trk:{kind:"product",window:"14 → 16 Dec",expected:"14–16 Dec (shared)",item:"Vitamin C serum · gift",problems:0},
  team:[{c:"mariam",how:"Added by AM",st:"Done",brief:"Sent",briefAt:"14 Dec, 9:25 PM",file:"page.pdf · shared file",step:"Received",video:"In review",paid:true},
        {c:"hany",how:"Accepted 14 Dec",st:"Running",brief:"Not sent",briefAt:"",file:"page.pdf · shared file",step:"Waiting",video:"Not submitted",late:true,date:""}],
  act:[["Mona Khaled","was sent a warning for being late","4 days ago"],["Mariam Adel","uploaded a new video","1 week ago"],["Gamal Admin","accepted Hany’s application","1 week ago"]]},
 {id:"skin-check",no:390,en:"In-store skin check",ar:"فحص البشرة في الفرع",den:"Visit a branch, get a free skin check and film the experience.",dar:"زوري الفرع واعملي فحص بشرة مجاني وصوّري التجربة.",camp:"winter-glow",type:"Branch visit",status:"Published",active:true,tiers:[2,3],att:4,slots:8,min:20,max:45,qs:[{stage:"before",type:"Select",req:true,en:"Which branch is nearest to you?",ar:"أقرب فرع ليكي؟"}],appsBase:4,wBase:0,
  products:"Free skin check at the branch",place:"Branch counter, daytime",role:"First-time visitor",channels:"Instagram Reels",interests:"Beauty",reminder:"Arrive 10 minutes early.",
  trk:{kind:"branch",slots:[["Cairo Festival City","18 Dec","11:00 – 13:00","1 of 2 free"],["Mall of Arabia","19 Dec","16:00 – 18:00","2 of 2 free"],["Cairo Festival City","21 Dec","12:00 – 14:00","Full"]]},
  team:[{c:"lina",how:"Accepted 12 Dec",st:"Running",brief:"Sent",branch:"Cairo Festival City",at:"18 Dec · 11:30",attend:"Yes",arrival:"Arrived 11:24"},
        {c:"yara",how:"Accepted 12 Dec",st:"Running",brief:"Sent",branch:"Mall of Arabia",at:"19 Dec · 16:00",attend:"No answer",arrival:""},
        {c:"mona",how:"Added by AM",st:"Running",brief:"Not sent",branch:"",at:"",attend:"",arrival:""}],
  act:[["Lina Samir","arrived at Cairo Festival City","2 days ago"]]},
 {id:"iftar-table",no:389,en:"Iftar table set-up",ar:"تجهيز سفرة الإفطار",den:"Set your iftar table with the Breadfast box.",dar:"جهّزي سفرة الإفطار مع بوكس بريدفاست.",camp:"ramadan-menu",type:"Branch visit",status:"Published",active:true,tiers:[1,2],att:4,slots:10,min:15,max:60,qs:[],appsBase:4,wBase:1,products:"Iftar box",place:"Home dining table, evening",role:"Host",channels:"TikTok",interests:"Food",reminder:"Film before sunset.",team:[],act:[]},
 {id:"summer-cups",no:388,en:"Summer cups unboxing",ar:"فتح علب الصيف",den:"Unbox the summer cups and taste each flavour.",dar:"افتحي علب الصيف وجربي كل نكهة.",camp:"summer-cups",type:"Product",status:"Published",active:true,tiers:[1,2,3],att:18,slots:24,min:15,max:30,qs:[{stage:"before",type:"Text",req:true,en:"Your favourite flavour?",ar:"نكهتك المفضلة؟"},{stage:"before",type:"Number",req:false,en:"How many cups a week?",ar:"كام علبة في الأسبوع؟"}],appsBase:21,wBase:2,products:"Summer yogurt cups (gifted)",place:"Kitchen, bright",role:"Taste tester",channels:"TikTok",interests:"Food",reminder:"Keep cups cold.",team:[],act:[]},
 {id:"gym-promo",no:387,en:"Gym day promo code",ar:"كود خصم يوم الجيم",den:"Use the Reno12 at the gym and share your promo code.",dar:"استخدمي رينو12 في الجيم وشاركي الكود.",camp:"reno12-launch",type:"Service",status:"Published",active:true,tiers:[2,3],att:6,slots:30,min:20,max:45,qs:[{stage:"before",type:"Text",req:true,en:"Which gym do you go to?",ar:"بتروحي أي جيم؟"},{stage:"before",type:"Select",req:true,en:"How often do you train?",ar:"بتتمرني كام مرة؟"},{stage:"after",type:"Text",req:false,en:"Anything we should know?",ar:"في حاجة نعرفها؟"}],appsBase:8,wBase:0,products:"Promo code",place:"Gym",role:"Regular member",channels:"Instagram Reels",interests:"Fitness, Tech",reminder:"Show the code on screen.",team:[],act:[]},
 {id:"winter-drink",no:386,en:"Pick your winter drink",ar:"اختاري مشروب الشتا",den:"Order a winter drink in 20 minutes and film the delivery.",dar:"اطلبي مشروب شتوي في ٢٠ دقيقة وصوّري التوصيل.",camp:"20-minute-delivery",type:"Product",status:"Draft",active:false,tiers:[1],att:0,slots:16,min:15,max:30,qs:[],appsBase:0,wBase:0,products:"Winter drinks",place:"Home, cosy",role:"Busy student",channels:"TikTok",interests:"Food",reminder:"",team:[],act:[]},
 {id:"gift-box",no:385,en:"Gift box reveal",ar:"كشف صندوق الهدية",den:"Reveal the gift box and style it at home.",dar:"اكشفي صندوق الهدية ونسقيه في البيت.",camp:"home-makeover",type:"Product",status:"Completed",active:false,tiers:[3],att:12,slots:12,min:20,max:60,qs:[{stage:"before",type:"Attachment",req:true,en:"A photo of your living room",ar:"صورة لغرفة المعيشة"}],appsBase:13,wBase:0,products:"Gift box (gifted)",place:"Living room",role:"Home stylist",channels:"Instagram Reels",interests:"Home",reminder:"",team:[],act:[]},
 {id:"school-haul",no:384,en:"Back to school haul",ar:"مشتريات المدرسة",den:"Show the school basics pack piece by piece.",dar:"اعرضي باكدج المدرسة قطعة قطعة.",camp:"back-to-school",type:"Product",status:"Published",active:true,tiers:[1,2],att:9,slots:18,min:15,max:45,qs:[],appsBase:8,wBase:0,products:"School basics pack (gifted)",place:"Bedroom",role:"Parent",channels:"TikTok",interests:"Fashion",reminder:"",team:[],act:[]},
 {id:"skin-check-home",no:380,en:"Skin check at home",ar:"فحص البشرة في البيت",den:"Book a home skin check with your promo code and film it.",dar:"احجزي فحص بشرة في البيت بالكود وصوّريه.",camp:"winter-glow",type:"Service",status:"Published",active:true,tiers:[1,2,3],att:3,slots:3,min:15,max:45,qs:[],appsBase:4,wBase:0,products:"Home skin check (promo code)",place:"Home",role:"Busy mum",channels:"Instagram Reels",interests:"Beauty",reminder:"Use your own code only.",
  trk:{kind:"service",timer:"",days:7},
  team:[{c:"nour",how:"Accepted 11 Dec",st:"Running",brief:"Sent",briefAt:"12 Dec",file:"brief-nour.pdf · own file",code:"GLOWNOUR15",codeAt:"12 Dec",used:4},
        {c:"salma",how:"Accepted 11 Dec",st:"Running",brief:"Sent",briefAt:"12 Dec",file:"brief-salma.pdf · own file",code:"GLOWSALMA15",codeAt:"12 Dec",used:0},
        {c:"mona",how:"Added by AM",st:"Running",brief:"Not sent",briefAt:"",file:"",code:"",codeAt:"",used:null}],act:[]},
 {id:"morning-routine",no:374,en:"Morning routine (new)",ar:"روتين الصباح (جديد)",den:"Show your morning routine with the new serum.",dar:"اعرضي روتينك الصباحي بالسيروم الجديد.",camp:"winter-glow",type:"Product",status:"Published",active:true,tiers:[1,2],att:0,slots:5,min:15,max:45,qs:[],appsBase:2,wBase:2,products:"Vitamin C serum (gifted)",place:"Bathroom, morning light",role:"Everyday user",channels:"Instagram Reels",interests:"Beauty",reminder:"",trk:{kind:"none"},team:[],act:[]}];

/* ---------- OB_REQUESTS (owned here) — Sample data: creators come from core C ---------- */
var OB_REQUESTS=[
 {id:"r1",c:"mariam",concept:"glow-serum",st:"Applicant",link:"Not shared",at:"2h ago",ago:"2 hours ago",ans:[["What’s your skin type?","Combination — oily T-zone"],["Have you used Vitamin C serums before?","Yes, for about a year"],["Nearest branch for pickup","Cairo Festival City"],["Link to a skincare video you made","instagram.com/reel/Cx92…"]]},
 {id:"r2",c:"salma",concept:"glow-serum",st:"Applicant",link:"Not shared",at:"5h ago",ago:"5 hours ago",ans:[["What’s your skin type?","Dry"],["Have you used Vitamin C serums before?","No, first time"]]},
 {id:"r3",c:"nour",concept:"skin-check",st:"Admin approved",link:"Shared",at:"Dec 15",ago:"5 days ago",ans:[["Which branch is nearest to you?","Mall of Arabia"]]},
 {id:"r4",c:"yara",concept:"iftar-table",st:"Backup",link:"Not shared",at:"Dec 14",ago:"6 days ago",ans:[]},
 {id:"r5",c:"lina",concept:"summer-cups",st:"Admin rejected",link:"—",at:"Dec 14",ago:"6 days ago",ans:[["Your favourite flavour?","Mango"]]},
 {id:"r6",c:"mona",concept:"gym-promo",st:"Admin approved",link:"Shared",at:"Dec 13",ago:"1 week ago",ans:[["Which gym do you go to?","Gold’s Gym Alexandria"],["How often do you train?","4 times a week"]]},
 {id:"r7",c:"hany",concept:"school-haul",st:"Cancelled by creator",link:"—",at:"Dec 12",ago:"1 week ago",ans:[]}];

/* Figma totals; 42-more-samples.js fills CNC_MORE and REQ_MORE up to them. */
const CNC_TOT={All:330,Draft:18,Published:290,Active:22};
const CNC_RTOT={All:507,Waiting:64,Approved:312,Backup:18,Rejected:85};
const CNC_RTAB={All:()=>true,Waiting:r=>r.st==="Applicant",Approved:r=>r.st==="Admin approved",Backup:r=>r.st==="Backup",Rejected:r=>r.st==="Admin rejected"};

/* ---------- module state ---------- */
const CNC={tab:"All",chips:new Set(),q:"",view:"table",sel:new Set(),pop:null,last:null,
  rtab:"All",rchips:new Set(),rq:"",rsel:new Set(),sheet:null,w:null,stage:"before",keepY:null};

/* ---------- small helpers ---------- */
const cncAll=()=>OB_CONCEPTS.concat(CNC_MORE), cncReqAll=()=>OB_REQUESTS.concat(REQ_MORE);
const cncOf=id=>cncAll().find(c=>c.id===id);
const cncReqOf=id=>cncReqAll().find(r=>r.id===id);
const cncCr=id=>(typeof cOf==="function"&&cOf(id))||{id,name:id,tier:1,warn:0,face:null};
const cncPrice=c=>(typeof tiers!=="undefined"&&tiers[(c.tier||1)-1]?tiers[(c.tier||1)-1].price:1000*(c.tier||1));
const cncLE=n=>fmt(n)+" LE";
const cncAv=(c,sz)=>c.face?`<img class="cnc-av${sz?" "+sz:""}" src="${A("face-"+c.face)}" alt="">`:`<span class="cnc-av ini${sz?" "+sz:""}" aria-hidden="true">${esc((c.name||"?").split(" ").map(x=>x[0]).join("").slice(0,2))}</span>`;
const cncWho=(c,sub,o={})=>`<div class="cnc-who">${o.noav?"":cncAv(c)}<div>${o.ans?`<button type="button" class="cnc-nm" data-cnc-ans="${o.ans}" aria-haspopup="dialog" aria-label="${esc(c.name)}, open form answers">${esc(c.name)}</button>`:`<a class="cnc-nm" href="#profile-${esc(c.id)}">${esc(c.name)}</a>`}<small${o.warn?' class="w"':""}>${sub}</small></div></div>`;
const cncPill=(t,k)=>`<span class="ylpill sm ${k}"><i></i>${esc(t)}</span>`;
const CNC_ST={Published:"cnc-b",Draft:"n",Completed:"g",Canceled:"r",Running:"cnc-b",Done:"g",Sent:"g","Not sent":"n",Applicant:"n","Admin approved":"g",Backup:"a","Admin rejected":"r","Cancelled by creator":"n",Accepted:"g","In review":"a","Not submitted":"n","Changes requested":"r",Yes:"g","No answer":"a"};
const cncSt=t=>cncPill(t,CNC_ST[t]||"n");
const cncTiers=a=>a.length?"Tier "+a.slice().sort().join(", "):"—";
const cncTierRange=a=>{ const s=a.slice().sort(); return s.length>1&&s[s.length-1]-s[0]===s.length-1?`Tier ${s[0]}–${s[s.length-1]}`:cncTiers(s); };
const cncWaiting=c=>c.wBase+cncReqAll().filter(r=>r.concept===c.id&&r.st==="Applicant").length;
const cncApps=c=>c.appsBase+cncReqAll().filter(r=>r.concept===c.id).length;
const cncInCamp=c=>cncAll().filter(x=>x.camp===c.camp&&x.status!=="Canceled").length;
const cncQB=c=>c.qs.filter(q=>q.stage==="before").length, cncQA=c=>c.qs.filter(q=>q.stage==="after").length;
const cncPl=(n,w)=>`${n} ${w}${n===1?"":"s"}`;
function cncHere(h){ return location.hash.slice(1)===h; }
function cncSettle(base){ if(location.hash.slice(1)!==base){ try{ history.replaceState(null,"","#"+base); }catch(e){} } CNC.last=base; }
function cncAfter(fn){ queueMicrotask(()=>{ try{ fn(); }catch(e){ console.error(e); } }); }
function cncTabs(list,cur,attr,label){ return `<div class="cnc-tabs" role="tablist" aria-label="${label}">${list.map(([k,t,n])=>`<button type="button" role="tab" ${attr}="${esc(k)}" aria-selected="${cur===k}" tabindex="${cur===k?0:-1}">${t}${n!=null?`<span class="cnc-n">${fmt(n)}</span>`:""}</button>`).join("")}</div>`; }
function cncPhead(title,desc,btn){ return `<div class="cnc-ph"><div><h1>${title}</h1><p>${desc}</p></div>${btn||""}</div>`; }
function cncEmpty(ic,title,txt,btns){ return `<div class="cnc-empty"><span class="cnc-eic">${I(ic)}</span><h2>${title}</h2><p>${txt}</p>${btns?`<div class="cnc-ebtn">${btns}</div>`:""}</div>`; }
function cncViewSw(v){ return `<div class="cnc-vsw" role="radiogroup" aria-label="View"><button type="button" role="radio" aria-checked="${v==="grid"}" data-cnc-view="grid" aria-label="Cards">${I("grid")}</button><button type="button" role="radio" aria-checked="${v==="table"}" data-cnc-view="table" aria-label="Table">${I("list")}</button></div>`; }
function cncOpenCampGroup(){ const g=document.querySelector('#rail .ngp[data-ng="campaigns"]'); if(g&&!g.classList.contains("open")){ g.classList.add("open"); const h=g.querySelector(".ngh"); h&&h.setAttribute("aria-expanded","true"); } }

/* ======================= 22.1 · Concepts list ======================= */
const CNC_TABF={All:()=>true,Draft:c=>c.status==="Draft",Published:c=>c.status==="Published",Active:c=>c.active};
function cncRows(){ let L=cncAll().filter(CNC_TABF[CNC.tab]||CNC_TABF.All);
  if(CNC.chips.has("needs")) L=L.filter(cncNeeds);
  if(CNC.chips.has("apps")) L=L.filter(c=>cncWaiting(c)>0);
  if(CNC.chips.has("branch")) L=L.filter(c=>c.type==="Branch visit");
  const q=cncLow(CNC.q); if(q) L=L.filter(c=>cncLow(c.en+" "+cncCamp(c.camp).name+" #"+c.no+" "+c.id).includes(q));
  return L; }
const cncNeeds=c=>c.status==="Published"&&c.att<c.slots;
function cncCount(k){ return cncAll().filter(CNC_TABF[k]).length; }
function cncBar(c){ const p=c.slots?Math.round(c.att/c.slots*100):0; return `<div class="cnc-att"><b>${c.att} of ${c.slots} attached</b><span class="cnc-bar" role="img" aria-label="${p}% of slots attached"><i style="width:${Math.max(p,2)}%"></i></span></div>`; }
function cncActSw(c){ const ok=c.status==="Published"; return `<button type="button" role="switch" class="cnc-sw cnc-asw" data-cnc-act="${c.id}" aria-checked="${!!(ok&&c.active)}"${ok?"":" disabled"} aria-label="${esc(c.en)} active${ok?"":" — only published concepts can be switched on"}"></button>`; }
function cncConceptMenu(c){
  const it=(ic,t,a,h,o={})=>`<button role="menuitem" type="button"${o.d?' class="d"':""} ${a}${o.off?" disabled":""}>${I(ic)}<span class="mi">${t}</span>${h?`<em class="mx">${h}</em>`:""}</button>`;
  const w=cncWaiting(c), open=c.slots-c.att, live=c.status!=="Canceled"&&c.status!=="Completed";
  return `<div class="pop mnu fx cnc-pop" id="cncPop" role="menu" aria-label="Actions for ${esc(c.en)}">
   <div class="mg" role="presentation">Open</div>
   ${it("user","View concept",`data-cnc-go="concept-${c.id}"`)}${it("clock","Applications",`data-cnc-go="concept-${c.id}-applications"`,w?w+" waiting":"")}${it("clipboard-check","Form answers",`data-cnc-go="concept-requests" data-cnc-qc="${c.id}"`)}
   <div class="mg" role="presentation">Manage</div>
   ${it("pencil","Edit concept",`data-toast="Editing “${esc(c.en)}” opens the same 6 steps"`)}${it("circle-check","Attach a creator",`data-cnc-dlg="attach" data-id="${c.id}"`,open>0?cncPl(open,"slot")+" open":"Full",{off:!live||open<=0})}${it("cnc-refresh","Re-roll creators",`data-cnc-dlg="reroll" data-id="${c.id}"`,"Offer open slots again")}
   <div class="mg" role="presentation">Status</div>
   ${it("close-circle","Cancel concept",`data-cnc-dlg="cancel" data-id="${c.id}"`,"",{d:1,off:!live})}${it("trash","Delete concept",`data-cnc-del="${c.id}"`,c.status==="Draft"?"Can’t be undone":"Drafts only",{d:1,off:c.status!=="Draft"})}
  </div>`; }
function vCncList(){
  const h=location.hash.slice(1), empty=h==="concepts-empty";
  cncOnce(h,()=>{ CNC.pop=h==="concepts-actions"?"c:"+(OB_CONCEPTS[0]&&OB_CONCEPTS[0].id):null;
    if(h==="concepts-deactivate"){ const k=cncOf("glow-serum"); if(k){ k.active=true; cncAfter(()=>cncDlg("deactivate","glow-serum")); } }
    if(h==="concepts-deactivated"){ const k=cncOf("glow-serum"); if(k){ k.active=false; cncAfter(()=>cncToastOk(`“${k.en}” deactivated`)); } }
    if(h==="concepts-activate"){ const k=cncOf("school-haul"); if(k){ k.active=false; cncAfter(()=>cncDlg("activate","school-haul")); } } if(CNC.pop) cncAfter(()=>$("#cncPop button:not([disabled])")?.focus({preventScroll:true})); });
  cncAfter(cncPostRender);
  const tabs=["All","Draft","Published","Active"].map(k=>[k,k,empty?0:cncCount(k)]);
  const head=cncPhead("Concepts","What creators make for each campaign — and who applied.",`<a class="btn pri" href="#concept-new">${I("plus")}New Concept</a>`);
  if(empty) return `${head}<section class="cnc-card">${cncTabs(tabs,"All","data-cnc-tab","Concept status")}${cncEmpty("grid","No concepts yet","Concepts live inside a campaign. Open a campaign and add a concept, or start one here and pick its campaign on the first step.",`<a class="btn sec" href="#campaigns">Go To Campaigns</a><a class="btn pri" href="#concept-new">${I("plus")}New Concept</a>`)}</section>`;
  const rows=pgSlice("concepts",cncRows(),JSON.stringify([CNC.tab,CNC.q,[...CNC.chips]])), chip=(k,t,n)=>`<button type="button" class="cnc-chip" data-cnc-chip="${k}" aria-pressed="${CNC.chips.has(k)}">${t}${n!=null?`<span>${n}</span>`:""}</button>`;
  const pc=c=>`<a class="cnc-ct" href="#concept-${c.id}" ${sumLink("conc",c.id)}>${cncLogo(cncCamp(c.camp).brand)}<span><b>${esc(c.en)}</b><small>${esc(cncCamp(c.camp).name)} · #${c.no}</small></span></a>`;
  const appsCell=c=>{ const w=cncWaiting(c); return `<b class="cnc-num">${cncApps(c)}</b>${w?`<small class="cnc-wait">${w} waiting</small>`:""}`; };
  const allOn=rows.length&&rows.every(c=>CNC.sel.has(c.id));
  const table=`<div class="cnc-tw"><table class="cnc-t cnc-tc"><thead><tr><th class="cb"><input type="checkbox" class="ck cnc-ck" data-cnc-selall="c" aria-label="Select all concepts on this page"${allOn?" checked":""}></th><th>Concept · campaign</th><th class="h2">Type</th><th>Status</th><th class="h1">Tiers</th><th class="h2">Creators</th><th class="h0">Questions</th><th class="h3">Applications</th><th>Active</th><th class="cnc-acx">Actions</th></tr></thead><tbody>
    ${rows.map(c=>`<tr ${sumRow("conc",c.id)}${CNC.sel.has(c.id)?' class="sel"':""}><td class="cb"><input type="checkbox" class="ck cnc-ck" data-cnc-sel="${c.id}" aria-label="Select ${esc(c.en)}"${CNC.sel.has(c.id)?" checked":""}></td><td>${pc(c)}</td><td class="h2">${typeTag(c.type)}</td><td>${cncSt(c.status)}</td><td class="h1">${cncTiers(c.tiers)}</td><td class="h2">${cncBar(c)}</td><td class="h0">${c.qs.length}</td><td class="h3">${appsCell(c)}</td><td>${cncActSw(c)}</td><td class="cnc-acx">${qActs([qBtn("eye","View concept",`data-cnc-go="concept-${c.id}"`),qBtn("edit-2","Edit concept",`data-toast="Editing “${esc(c.en)}” opens the same 6 steps"`)],qBtn("ellipsis","More actions",`data-cnc-menu="c:${c.id}" aria-haspopup="menu" aria-expanded="${CNC.pop==="c:"+c.id}"`,{aria:"Actions for "+esc(c.en)}))}</td></tr>`).join("")}</tbody></table></div>`;
  const grid=`<div class="cnc-grid">${rows.map(c=>`<article class="cnc-gc" ${sumRow("conc",c.id)}><div class="cnc-gch">${pc(c)}<button type="button" class="dots" data-cnc-menu="c:${c.id}" aria-haspopup="menu" aria-expanded="${CNC.pop==="c:"+c.id}" aria-label="Actions for ${esc(c.en)}">${I("ellipsis")}</button></div><div class="cnc-gcm">${cncActSw(c)}${cncSt(c.status)}${typeTag(c.type)}<span class="cnc-mut">${cncTiers(c.tiers)}</span></div>${cncBar(c)}<div class="cnc-gcf"><span>${cncPl(c.qs.length,"question")}</span><span>${cncApps(c)} applications${cncWaiting(c)?` · <em class="cnc-wait">${cncWaiting(c)} waiting</em>`:""}</span></div></article>`).join("")}</div>`;
  const pop=CNC.pop&&CNC.pop.startsWith("c:")?cncOf(CNC.pop.slice(2)):null;
  const n=CNC.sel.size;
  return `${head}<section class="cnc-card">${cncTabs(tabs,CNC.tab,"data-cnc-tab","Concept status")}
   <div class="cnc-tb"><label class="search cnc-srch">${I("search")}<input id="cncQ" value="${esc(CNC.q)}" placeholder="Concept, campaign or ID" aria-label="Search concepts"></label>
   ${chip("needs","Needs creators",cncAll().filter(cncNeeds).length)}${chip("apps","Has applications to review",cncAll().filter(c=>cncWaiting(c)>0).length)}${chip("branch","Branch visits")}<span class="cnc-sp"></span>
   <button type="button" class="btn sec cnc-tbb" data-toast="Filters: type, tiers, campaign and brand">${I("setting-4")}Filters</button><button type="button" class="btn sec cnc-tbb" data-toast="Choose which columns to show">${I("element-3")}Columns</button>${cncViewSw(CNC.view)}</div>
   ${n?`<div class="cnc-bulk" role="region" aria-label="Bulk actions"><b>${n} selected</b><button type="button" class="btn sec sm" data-cnc-bulk="publish">Publish drafts</button><button type="button" class="btn sec sm" data-cnc-bulk="clear">Clear</button></div>`:""}
   ${rows.length?(CNC.view==="grid"?grid:table)+pager("concepts",PGS.concepts.len,rows.length):cncEmpty("search","No concepts match","Try another tab, remove a quick filter or search by concept ID.",`<button type="button" class="btn sec" data-cnc-clear>Clear filters</button>`)}
  </section><p class="note">Sample data: all ${fmt(cncCount("All"))} concepts are made up.</p>${pop?cncConceptMenu(pop):""}`;
}

/* ======================= 23 · Concept requests ======================= */
function cncRCount(k){ return cncReqAll().filter(CNC_RTAB[k]).length; }
function cncRRows(){ let L=cncReqAll().filter(CNC_RTAB[CNC.rtab]||CNC_RTAB.All);
  if(CNC.rchips.has("ns")) L=L.filter(r=>r.link==="Not shared");
  if(CNC.rchips.has("hw")) L=L.filter(r=>cncCr(r.c).warn>=2);
  if(CNC.rchips.has("mine")) L=L.filter(r=>cncCamp((cncOf(r.concept)||{}).camp).key==="winter-glow");
  if(CNC.rqc) L=L.filter(r=>r.concept===CNC.rqc);
  const q=cncLow(CNC.rq); if(q) L=L.filter(r=>{ const c=cncCr(r.c), k=cncOf(r.concept)||{}; return cncLow(c.name+" "+k.en+" "+r.id).includes(q); });
  return L; }
const cncCanDecide=r=>r.st==="Applicant"||r.st==="Backup";
function cncReqRow(r,o={}){ const c=cncCr(r.c), k=cncOf(r.concept)||{en:"—",camp:""}, cp=cncCamp(k.camp), hw=c.warn>=2;
  return `<tr data-cnc-rowans="${r.id}"${CNC.rsel.has(r.id)?' class="sel"':""}>${o.nosel?"":`<td class="cb"><input type="checkbox" class="ck cnc-ck" data-cnc-rsel="${r.id}" aria-label="Select ${esc(c.name)}"${CNC.rsel.has(r.id)?" checked":""}></td>`}
   <td>${cncWho(c,`Tier ${c.tier} · ${c.warn} warnings`,{warn:hw,ans:r.id})}</td>
   ${o.noconcept?"":`<td class="h2"><span class="cnc-ct">${cncLogo(cp.brand)}<span><b>${esc(k.en)}</b><small>${esc(cp.name)}</small></span></span></td>`}
   <td>${cncSt(r.st)}</td><td class="h1"><b class="cnc-num">${cncLE(cncPrice(c))}</b></td><td class="h3${r.link==="Shared"?" cnc-gr":""}">${esc(r.link)}</td><td class="h1">${esc(r.at)}</td>
   <td class="cnc-acx">${qActs(cncCanDecide(r)?[qBtn("close-circle","Reject",`data-cnc-dlg="reject" data-id="${r.id}"`,{d:1,cls:"rnd",aria:"Reject "+esc(c.name)}),qBtn("circle-check","Accept",`data-cnc-acc="${r.id}"`,{ok:1,cls:"rnd",aria:"Accept "+esc(c.name)})]:[],qBtn("ellipsis","More actions",`data-cnc-menu="r:${r.id}" aria-haspopup="menu" aria-expanded="${CNC.pop==="r:"+r.id}"`,{aria:`Actions for ${esc(c.name)}’s application`}))}</td></tr>`; }
function cncReqHead(o={}){ return `<thead><tr>${o.nosel?"":`<th class="cb"><input type="checkbox" class="ck cnc-ck" data-cnc-selall="r" aria-label="Select all applications on this page"${o.all?" checked":""}></th>`}<th>Creator</th>${o.noconcept?"":`<th class="h2">Concept · campaign</th>`}<th>Status</th><th class="h1">Price</th><th class="h3">Apply link</th><th class="h1">Applied</th><th class="cnc-acx">Actions</th></tr></thead>`; }
function cncReqMenu(r){ const c=cncCr(r.c), k=cncOf(r.concept)||{}, d=cncCanDecide(r);
  const it=(ic,t,a,h,o={})=>`<button role="menuitem" type="button"${o.d?' class="d"':""} ${a}${o.off?" disabled":""}>${I(ic)}<span class="mi">${t}</span>${h?`<em class="mx">${h}</em>`:""}</button>`;
  return `<div class="pop mnu fx cnc-pop" id="cncPop" role="menu" aria-label="Actions for ${esc(c.name)}’s application">
   <div class="mg" role="presentation">Decide</div>
   ${it("circle-check","Accept",`data-cnc-acc="${r.id}"`,k.slots?`Slot ${Math.min(k.att+1,k.slots)} of ${k.slots}`:"",{off:!d})}${it("clock","Keep as backup",`data-cnc-backup="${r.id}"`,"",{off:r.st!=="Applicant"})}${it("close-circle","Reject",`data-cnc-dlg="reject" data-id="${r.id}"`,"Reason required",{d:1,off:!d})}
   <div class="mg" role="presentation">Open</div>
   ${it("clipboard-check","Form answers",`data-cnc-ans="${r.id}"`,r.ans.length?cncPl(r.ans.length,"answer"):"No answers")}${it("user","Creator profile",`data-cnc-go="profile-${c.id}"`)}${it("lamp","View concept",`data-cnc-go="concept-${k.id}"`)}
   <div class="mg" role="presentation">Share</div>
   ${it("cnc-copy","Copy apply link",`data-cnc-copy="https://ogbees.app/apply/${k.id}"`)}
  </div>`; }
function vCncReq(){
  const h=location.hash.slice(1), empty=h==="concept-requests-empty";
  cncOnce(h,()=>{ CNC.pop=null; CNC.sheet=null;
    if(h==="concept-requests-actions") { CNC.pop="r:r2"; cncAfter(()=>$("#cncPop button:not([disabled])")?.focus({preventScroll:true})); }
    if(h==="concept-requests-answers"){ CNC.sheet={k:"ans",id:"r1"}; cncAfter(()=>$("#cncShT")?.focus()); }
    if(h==="concept-requests-reject") cncAfter(()=>cncDlg("reject","r1"));
    if(h==="concept-requests-accept3"){ CNC.rsel=new Set(["r1","r2","r4"].filter(id=>cncCanDecide(cncReqOf(id)||{}))); CNC.rtab="All"; cncAfter(()=>cncDlg("accept")); } });
  cncAfter(cncPostRender);
  const tabs=["All","Waiting","Approved","Backup","Rejected"].map(k=>[k,k,cncRCount(k)]);
  const head=cncPhead("Concept requests","Creators who applied to a concept. Accept, reject or keep them as backup.",`<button type="button" class="btn pri" data-cnc-attach-any>${I("plus")}Attach Creator</button>`);
  const chip=(k,t,n)=>`<button type="button" class="cnc-chip" data-cnc-rchip="${k}" aria-pressed="${CNC.rchips.has(k)}">${t}${n!=null?`<span>${n}</span>`:""}</button>`;
  const tb=`<div class="cnc-tb"><label class="search cnc-srch">${I("search")}<input id="cncRQ" value="${esc(CNC.rq)}" placeholder="Creator, concept or ID" aria-label="Search applications"></label>${chip("ns","Not shared yet",cncReqAll().filter(r=>r.link==="Not shared").length)}${chip("hw","High warnings",cncReqAll().filter(r=>cncCr(r.c).warn>=2).length)}${chip("mine","My campaigns")}<span class="cnc-sp"></span><button type="button" class="btn sec cnc-tbb" data-toast="Filters: concept, campaign, tier and status">${I("setting-4")}Filters</button><button type="button" class="btn sec cnc-tbb" data-toast="Choose which columns to show">${I("element-3")}Columns</button>${cncViewSw("table")}</div>`;
  const qc=CNC.rqc&&cncOf(CNC.rqc);
  if(empty) return `${head}<section class="cnc-card">${cncTabs(tabs,"All","data-cnc-rtab","Application status")}${tb}${cncEmpty("clock","No applications yet","When creators apply to a published concept, they show up here for you to accept, reject or keep as backup. Share a concept’s apply link to get things moving.",`<button type="button" class="btn sec" data-cnc-copy="https://ogbees.app/apply/glow-serum">Copy Apply Link</button><button type="button" class="btn sec" data-cnc-attach-any>Attach Creator</button>`)}</section>${cncSheet()}`;
  const rows=pgSlice("requests",cncRRows(),JSON.stringify([CNC.rtab,CNC.rq,[...CNC.rchips],CNC.rqc])), allOn=rows.length&&rows.every(r=>CNC.rsel.has(r.id)), sel=[...CNC.rsel].map(cncReqOf).filter(Boolean), dec=sel.filter(cncCanDecide);
  const pop=CNC.pop&&CNC.pop.startsWith("r:")?cncReqOf(CNC.pop.slice(2)):null;
  return `${head}<section class="cnc-card">${cncTabs(tabs,CNC.rtab,"data-cnc-rtab","Application status")}${tb}
   ${qc?`<div class="cnc-bulk"><span>Showing applications for <b>${esc(qc.en)}</b></span><button type="button" class="btn sec sm" data-cnc-qc-clear>Show all</button></div>`:""}
   ${sel.length?`<div class="cnc-bulk" role="region" aria-label="Bulk actions"><b>${sel.length} selected</b><button type="button" class="btn pri sm" data-cnc-dlg="accept"${dec.length?"":" disabled"}>${I("circle-check")}Accept ${dec.length}</button><button type="button" class="btn sec sm" data-cnc-bulkbk${dec.length?"":" disabled"}>Keep as backup</button><button type="button" class="btn sec sm" data-cnc-rclear>Clear</button></div>`:""}
   ${rows.length?`<div class="cnc-tw"><table class="cnc-t cnc-tr">${cncReqHead({all:allOn})}<tbody>${rows.map(r=>cncReqRow(r)).join("")}</tbody></table></div>${pager("requests",PGS.requests.len,rows.length)}`:cncEmpty("clock","Nothing in this tab","Try another tab or remove a quick filter.",`<button type="button" class="btn sec" data-cnc-rclearf>Clear filters</button>`)}
  </section><p class="note">Sample data: all ${fmt(cncRCount("All"))} applications are made up. Creators are the sample creators from Creators.</p>${pop?cncReqMenu(pop):""}${cncSheet()}`;
}

/* ---------- decisions (update OB_REQUESTS + OB_CONCEPTS) ---------- */
function cncAccept(ids,quiet){ const done=[], backup=[];
  ids.map(cncReqOf).filter(r=>r&&cncCanDecide(r)).forEach(r=>{ const k=cncOf(r.concept), c=cncCr(r.c);
    if(k&&k.att>=k.slots){ r.st="Backup"; backup.push(c.name); return; }
    r.st="Admin approved"; r.link="Not shared"; done.push(c.name);
    if(k){ k.att++; if(!k.team.some(t=>t.c===r.c)) k.team.push({c:r.c,how:"Accepted 20 Dec",st:"Running",brief:"Not sent",briefAt:"",file:"page.pdf · shared file",step:"Waiting",video:"Not submitted",late:!!(k.trk&&k.trk.kind==="product"),date:""}); } });
  CNC.rsel.clear();
  if(!quiet){ if(done.length) yToast("ok",done.length===1?`${done[0]} accepted`:`${done.length} applications accepted`,"Tier price locked. They’re notified to wait for the brief."+(backup.length?` ${backup.join(", ")} kept as backup (no slots left).`:""));
    else if(backup.length) yToast("warn","No slots left",`${backup.join(", ")} kept as backup.`); }
  if(CNC.sheet&&CNC.sheet.k==="ans") cncCloseSheet(true); else render(); }
function cncBackup(ids){ const n=ids.map(cncReqOf).filter(r=>r&&r.st==="Applicant").map(r=>{ r.st="Backup"; return cncCr(r.c).name; }); CNC.rsel.clear();
  if(n.length) yToast("ok",n.length===1?`${n[0]} kept as backup`:`${n.length} kept as backup`,"They’re offered a slot if one opens."); if(CNC.sheet) cncCloseSheet(true); else render(); }

/* ---------- side sheets: 23.4 form answers · 24.4 video review ---------- */
const cncHead=(c,btn)=>`<div class="dc">${crName(c,"","cncShT")}${crStats(c)}${btn}</div>`;
function cncSheet(){ const s=CNC.sheet; if(!s) return "";
  let h="",body="",foot="",cr=null;
  if(s.k==="ans"){ const r=cncReqOf(s.id); if(!r) return ""; const c=cncCr(r.c), d=cncCanDecide(r);
    cr=c; h=cncHead(c,`<a class="btn out vpf" href="#profile-${c.id}">Open Full Profile</a>`);
    body=r.ans.length?`<h3 class="shc-t">Form answers</h3><dl class="cnc-qa st">${r.ans.map(([q,a])=>`<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl>`:`<p class="cnc-mut">${esc(c.name)} applied with one tap — this concept has no questions.</p>`;
    foot=d?`<button type="button" class="btn sec" data-cnc-dlg="reject" data-id="${r.id}">Reject</button><button type="button" class="btn sec" data-cnc-backup="${r.id}"${r.st==="Backup"?" disabled":""}>Backup</button><button type="button" class="btn pri" data-cnc-acc="${r.id}">${I("plus")}Accept</button>`:`<span class="cnc-mut">Decided · ${esc(r.st)}</span>`; }
  if(s.k==="camp"){ const cp=cmpById(s.c), a=cp&&cmpApps(cp).find(x=>x.id===s.a); if(!a) return ""; const ro=cp.status==="Completed"||cp.status==="Canceled", d=!ro&&(a.st==="Applied"||a.st==="Backup"), at=k=>`data-cmp="ami" data-a="${k}" data-k="${a.id}" data-id="${cp.id}"`;
    const c=crAll().find(x=>x.name===a.name)||{id:"camp-"+a.id,name:a.name,face:a.face||null,tier:a.tier||1,status:"Active",concepts:7,approval:86,earn:5200,ugc:["serum","latte","perfume","acai"],warn:0}; if(!RATE[c.id]){ RATE[c.id]=4.5; DEL[c.id]=2.4; } cr=c;
    h=cncHead(c,cOf(c.id)?`<a class="btn out vpf" href="#profile-${c.id}">Open Full Profile</a>`:"");
    body=`<h3 class="shc-t">Form answers</h3><dl class="cnc-qa st">${OB_REQUESTS[0].ans.map(([q,v])=>`<div><dt>${esc(q)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p class="note">Sample answers.</p>`;
    foot=d?`<button type="button" class="btn sec" ${at("reject")}>Reject</button><button type="button" class="btn sec" ${at("backup")}${a.st==="Backup"?" disabled":""}>Backup</button><button type="button" class="btn pri" ${at("accept")}>${I("plus")}Accept</button>`:`<span class="cnc-mut">Decided · ${esc(a.st)}</span>`; }
  if(s.k==="vid"){ const k=cncOf(s.cid), t=k&&k.team.find(x=>x.c===s.c); if(!t) return ""; const c=cncCr(t.c), wait=t.video==="In review";
    h=`<h2 id="cncShT" tabindex="-1">${esc(c.name)} — video</h2><button type="button" class="cnc-more" data-toast="Timeline of ${esc(c.name)}’s video">Timeline${I("chevron-right")}</button>`;
    body=`<figure class="cnc-vid"><img src="${A("ugc-"+((c.ugc&&c.ugc[0])||"serum"))}" alt="Video still: ${esc(c.name)} holding the product"><button type="button" class="cnc-play" aria-label="Play video" data-toast="Video preview plays here">${I("circle-play")}</button></figure>
     <dl class="cnc-kv sm"><div><dt>Video status</dt><dd class="${wait?"cnc-am":t.video==="Accepted"?"cnc-gr":t.video==="Changes requested"?"cnc-rd":""}">${wait?"Waiting for your review":esc(t.video)}</dd></div><div><dt>Money to take</dt><dd>${cncLE(cncPrice(c))} · payout locked</dd></div><div><dt>Bonus / deduction</dt><dd>Bonus · posted on day 1 of 2</dd></div><div><dt>Publish date</dt><dd>${t.video==="Accepted"?"21 Dec":"—"}</dd></div><div><dt>Closing cycle</dt><dd>—</dd></div></dl>
     <label class="cnc-fl" for="cncNote"><span>Note To The Creator (Needed To Request Changes)</span><input id="cncNote" class="cnc-in" value="${esc(t.note!=null?t.note:"Please show the label for 2 seconds at the start.")}"></label>`;
    foot=`<button type="button" class="btn sec" data-toast="Downloading ${esc(c.name)}’s video">Download</button><button type="button" class="btn sec" data-cnc-vchg${wait?"":" disabled"}>Request Changes</button><button type="button" class="btn pri" data-cnc-vacc${wait?"":" disabled"}>${I("plus")}Accept Video</button>`; }
  return `<div class="cnc-scrim" data-cnc-shclose></div><aside class="cnc-sheet" role="dialog" aria-modal="true" aria-labelledby="cncShT">${cr?`<div class="dscroll">${crCover(cr,"data-cnc-shclose","Close")}${h}<div class="cnc-shb">${body}</div></div>`:`<header class="cnc-shh">${h}<button type="button" class="cnc-x" data-cnc-shclose aria-label="Close">${I("x")}</button></header><div class="cnc-shb">${body}</div>`}<footer class="cnc-shf">${foot}</footer></aside>`; }
function cncOpenSheet(s,from){ CNC.sheet=s; CNC.shRet=from||document.activeElement; render(); cncAfter(()=>$("#cncShT")?.focus()); }
function cncCloseSheet(keepFocus){ const s=CNC.sheet; if(!s) return; CNC.sheet=null; const h=location.hash.slice(1);
  if(h.endsWith("-answers")) cncSettle(h.replace(/-answers$/,"")); else if(h.endsWith("-video")) cncSettle(h.replace(/-video$/,""));
  render(); if(!keepFocus){ const r=typeof CNC.shRet==="string"?$(CNC.shRet):CNC.shRet; if(r&&document.contains(r)) r.focus({preventScroll:true}); } }

/* ---------- dialogs (shared <dialog id=M>) ---------- */
function cncDlgShell(o){ return `<form method="dialog" class="cnc-dlg" novalidate><button type="button" class="cnc-dx" data-mclose aria-label="Close">${I("x")}</button><span class="cnc-dic ${o.tone||""}">${o.icHtml||I(o.ic)}</span><h2 id="xdT" tabindex="-1">${o.title}</h2>${o.sub?`<p class="cnc-dsub">${o.sub}</p>`:""}${o.body||""}<div class="cnc-dbtn">${o.foot}</div></form>`; }
function cncToastOk(m){ if(typeof toastOk==="function") toastOk(m); else toast(m); }
const cncInfo=(b,s,face)=>`<div class="cnc-dinfo">${face||""}<div><b>${b}</b><small>${s}</small></div></div>`;
function cncDlg(kind,id){ CNC.pop=null; const base=location.hash.slice(1).replace(/-(reroll|attach|cancel|reject|accept3|setdate|deactivate|activate|deactivated)$/,"");
  let html="", onOpen=null;
  if(kind==="reroll"){ const k=cncOf(id); if(!k) return;
    html=cncDlgShell({ic:"cnc-refresh",title:"Re-roll this concept?",sub:`A copy of “${esc(k.en)}” opens as a new Draft with the same brief, tiers and pay. Creators and applications stay on the original.`,body:cncInfo(esc(k.en),`#${k.no} · ${cncPl(k.slots,"video")} · ${cncTierRange(k.tiers)}`,cncLogo(cncCamp(k.camp).brand)),foot:`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-cnc-do="reroll" data-id="${k.id}">Create Copy</button>`}); }
  if(kind==="cancel"){ const k=cncOf(id); if(!k) return; const lock=k.team.reduce((s,t)=>s+cncPrice(cncCr(t.c)),0);
    html=cncDlgShell({ic:"close-circle",tone:"r",title:`Cancel “${esc(k.en)}”?`,sub:`Applications close and the ${cncPl(k.team.length,"creator")} on it are notified. Videos already delivered are still paid. This can’t be undone.`,body:cncInfo(esc(k.en),`#${k.no} · ${cncPl(k.team.length,"creator")} · ${cncLE(lock)} locked`,cncLogo(cncCamp(k.camp).brand)),foot:`<button type="button" class="btn sec" data-mclose>Keep Concept</button><button type="button" class="btn cnc-dan" data-cnc-do="cancel" data-id="${k.id}">Cancel concept</button>`}); }
  if(kind==="attach"){ const k=cncOf(id)||OB_CONCEPTS.find(x=>x.status==="Published"&&x.att<x.slots); if(!k) return; CNC.attSel=null;
    html=cncDlgShell({ic:"plus",left:1,title:"Attach a creator",sub:`Attached creators skip the application and are marked “Added by AM”. Their tier price is locked now.${id?"":` Attaching to <b>${esc(k.en)}</b>.`}`,body:`<label class="search cnc-dsrch">${I("search")}<input id="cncAQ" placeholder="Search creators by name or @handle" aria-label="Search creators by name or handle"></label><div class="cnc-match" role="group" aria-label="Matches"><h3>Matches</h3><div id="cncAL">${cncAttachList(k,"")}</div></div>`,foot:`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-cnc-do="attach" data-id="${k.id}" id="cncAttBtn" disabled>Attach 1 Creator</button>`});
    onOpen=()=>{ const q=$("#cncAQ",M); q&&q.addEventListener("input",()=>{ $("#cncAL",M).innerHTML=cncAttachList(k,q.value); }); }; }
  if(kind==="reject"){ const r=cncReqOf(id); if(!r) return; const c=cncCr(r.c), k=cncOf(r.concept)||{en:""}, she=c.gender==="Male"?"He":"She";
    const R=["Tier doesn’t match this concept","Not a fit for this brand","Too many warnings","Concept is full","Other"], def=k.tiers&&!k.tiers.includes(c.tier)?R[0]:R[1];
    const alt=OB_CONCEPTS.find(x=>x.id!==k.id&&x.status==="Published"&&x.tiers.includes(c.tier));
    html=cncDlgShell({ic:"close-circle",tone:"r",left:1,title:`Reject ${esc(c.name)}?`,sub:`${she}’ll see the reason and your comment in the app.`,body:cncInfo(`${esc(c.name)} · Tier ${c.tier}`,`${esc(k.en)} · applied ${esc(r.ago)}`)+
      `<label class="cnc-fl" for="cncRR"><span>Rejection Reason*</span><span class="cnc-selw"><select id="cncRR" class="cnc-in">${R.map(x=>`<option${x===def?" selected":""}>${esc(x)}</option>`).join("")}</select>${I("chevron-down")}</span></label>
       <label class="cnc-fl" for="cncRC"><span>Comment To The Creator*</span><textarea id="cncRC" class="cnc-in" rows="2">${esc(def===R[0]?`This concept needs Tier ${Math.min(...k.tiers)} or higher.${alt?` You’re welcome to apply to “${alt.en}”.`:""}`:"Thanks for applying — this one isn’t the right fit, but keep an eye on new concepts.")}</textarea><em class="cnc-err" id="cncRCe" hidden>Write a short comment for ${esc(c.name.split(" ")[0])}.</em></label>
       <label class="cnc-cb"><input type="checkbox" class="ck cnc-ck" id="cncRT"> Save this comment as a template</label><label class="cnc-cb"><input type="checkbox" class="ck cnc-ck" id="cncRL" checked> Lock re-applying to this concept</label>`,
      foot:`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn cnc-dan" data-cnc-do="reject" data-id="${r.id}">Reject &amp; next</button>`}); }
  if(kind==="accept"){ const L=[...CNC.rsel].map(cncReqOf).filter(r=>r&&cncCanDecide(r)); if(!L.length) return;
    const ks=[...new Set(L.map(r=>r.concept))].map(cncOf).filter(Boolean), main=ks.sort((a,b)=>L.filter(r=>r.concept===b.id).length-L.filter(r=>r.concept===a.id).length)[0];
    const pr=L.map(r=>cncPrice(cncCr(r.c))), left=main?Math.max(0,main.slots-main.att-L.filter(r=>r.concept===main.id).length):0;
    html=cncDlgShell({ic:"circle-check",tone:"g",title:`Accept ${cncPl(L.length,"application")}?`,sub:`Their tier prices are locked now and they’re notified to wait for the brief.${main?` “${esc(main.en)}” will have ${left} of ${main.slots} slots left${left===0?", so new applications go to backup":""}.`:""}`,
      body:cncInfo(L.map(r=>esc(cncCr(r.c).name)).join(", "),`${ks.map(k=>esc(k.en)).join(", ")} · ${Math.min(...pr)===Math.max(...pr)?fmt(pr[0]):fmt(Math.min(...pr))+"–"+fmt(pr.reduce((a,b)=>a+b,0))} LE locked`),
      foot:`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-cnc-do="accept">Accept ${L.length}</button>`}); }
  if(kind==="setdate"){ const k=cncOf(id), t=k&&k.team.find(x=>x.late&&!x.date)||k&&k.team.find(x=>x.late); if(!t) return; const c=cncCr(t.c), first=c.name.split(" ")[0], he=c.gender==="Male"?["He","He’ll","himself"]:["She","She’ll","herself"];
    html=cncDlgShell({ic:"clock",title:`Set a delivery date for ${esc(first)}`,sub:`${he[0]} joined after the shared window (${esc(k.trk.window.replace(" → ","–"))}) was set. ${he[1]} see this date in the app and confirm receipt ${he[2]}.`,body:cncInfo(`${esc(c.name)} · Tier ${c.tier}`,`${esc(t.how)} · brief ${t.brief==="Sent"?"sent":"not sent yet"}`)+
      `<fieldset class="cnc-fl cnc-dr"><legend>Expected Delivery*</legend><span class="cnc-drw"><label class="cnc-vh" for="cncD1">From</label><input type="date" id="cncD1" class="cnc-in" value="2026-12-21" min="2026-12-20"><span aria-hidden="true">→</span><label class="cnc-vh" for="cncD2">To</label><input type="date" id="cncD2" class="cnc-in" value="2026-12-23" min="2026-12-20"></span><em class="cnc-err" id="cncDe" hidden>The end date must be on or after the start date.</em></fieldset>`,
      foot:`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-cnc-do="setdate" data-id="${k.id}" data-c="${t.c}">Save Date</button>`}); }
  if(kind==="deactivate"||kind==="activate"){ const k=cncOf(id); if(!k) return; const on=kind==="activate", cpn=cncCamp(k.camp).name;
    const ic=`<span class="cnc-sw cnc-swi" aria-hidden="true" data-on="${on}"></span>`;
    html=cncDlgShell({icHtml:ic,tone:on?"g":"r",title:`${on?"Activate":"Deactivate"} “${esc(k.en)}”?`,
      sub:on?`Eligible ${k.tiers.length>1?"Tier "+k.tiers.slice(0,-1).join(", ")+" and "+k.tiers[k.tiers.length-1]:"Tier "+k.tiers[0]} creators can see it and apply right away. ${k.slots-k.att} of ${k.slots} slots are still open.`:`Creators can’t find or apply to it while it’s off. The ${cncApps(k)} applications and ${k.att} attached creators stay as they are — switch it back on any time.`,
      body:cncInfo(esc(k.en),`${esc(cpn)} · #${k.no} · ${k.status} · ${k.att} of ${k.slots} attached`,cncLogo(cncCamp(k.camp).brand)),
      foot:on?`<button type="button" class="btn sec" data-mclose>Not Now</button><button type="button" class="btn pri" data-cnc-do="activate" data-id="${k.id}">Activate</button>`:`<button type="button" class="btn sec" data-mclose>Keep Active</button><button type="button" class="btn cnc-dan" data-cnc-do="deactivate" data-id="${k.id}">Deactivate</button>`}); }
  if(!html) return;
  xModal("cnc-m",html); $("#xdT",M)?.focus(); onOpen&&onOpen();
  M.addEventListener("close",()=>{ const h=location.hash.slice(1); if(h!==base&&new RegExp("-(reroll|attach|cancel|reject|accept3|setdate|deactivate|activate)$").test(h)) cncSettle(base); },{once:true});
}
function cncAttachList(k,q){ const s=cncLow(q).replace(/^@/,""), on=new Set(k.team.map(t=>t.c));
  const L=C.filter(c=>c.name&&!on.has(c.id)&&c.status!=="Suspended"&&(!s||cncLow(c.name+" "+((typeof SOC!=="undefined"&&SOC[c.id]&&(SOC[c.id].ig||SOC[c.id].tt))||"")).includes(s)));
  if(!L.length) return `<p class="cnc-mut">No creators match “${esc(q)}”.</p>`;
  return L.slice(0,5).map(c=>{ const hd=(typeof SOC!=="undefined"&&SOC[c.id]&&(SOC[c.id].ig||SOC[c.id].tt))||c.id, busy=cncAll().filter(x=>x.status==="Published"&&x.team.some(t=>t.c===c.id&&t.st==="Running")).length, ok=k.tiers.includes(c.tier);
    return `<label class="cnc-mrow"><input type="radio" name="cncAtt" value="${c.id}" class="cnc-rad"${CNC.attSel===c.id?" checked":""}><span class="cnc-mn">${esc(c.name)} · Tier ${c.tier}</span><span class="cnc-mh">@${esc(hd)} · ${esc(c.niche)} · ${busy?cncPl(busy,"active concept"):"available"}${ok?"":` · <em class="cnc-am">tier not on this concept</em>`}</span></label>`; }).join(""); }

/* ======================= 22.11 · Concept page ======================= */
const CNC_SUFFIX=["reroll","attach","cancel","applyform","creators","brief","payout","applications","activity","tracking","tracking-video","tracking-setdate"];
function cncSplit(rest){ const ids=cncAll().map(c=>c.id).sort((a,b)=>b.length-a.length);
  for(const id of ids){ if(rest===id) return {id,sx:""}; if(rest.startsWith(id+"-")){ const sx=rest.slice(id.length+1); if(CNC_SUFFIX.includes(sx)) return {id,sx}; } } return null; }
function cncAttn(k){ const a=[], nb=k.team.filter(t=>t.brief==="Not sent").length, nd=k.team.filter(t=>t.late&&!t.date).length, w=cncWaiting(k);
  if(nb) a.push(`${nb} creator${nb>1?"s":""} hasn’t got the brief`); if(nd) a.push(`${nd} creator needs a delivery date`); if(w) a.push(cncPl(w,"application")+" waiting"); return a; }
const cncAttnBar=a=>a.length?`<div class="cnc-attn" role="note">${I("info-circle")}<b>Needs attention:</b><ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:"";
function cncPageHead(k,o){ const cp=cncCamp(k.camp), br=cncBrand(cp.brand);
  return `<nav class="cnc-crumb" aria-label="Breadcrumb"><a href="#concepts">Concepts</a>${I("chevron-right")}<span aria-current="page">${o.trk?"Tracking":esc(k.en)}</span></nav>
  <section class="cnc-card cnc-hd"><div class="cnc-hdr">${cncLogo(cp.brand)}<div class="cnc-hdt"><h1>${esc(k.en)} ${cncSt(k.status)}${typeTag(k.type)}</h1>
   <p>${o.trk?`Concept tracking · #${k.no} · ${cncCampLink(k.camp)} (<a class="cnc-lk" href="#brand-${esc(br.id)}">${esc(br.name)}</a>)`:`Concept #${k.no} · ${cncCampLink(k.camp)} (<a class="cnc-lk" href="#brand-${esc(br.id)}">${esc(br.name)}</a>) · ${k.type}${/gift/i.test(k.products)?", gifted":""} · ${cncPl(k.slots,"video")} · ${k.min}–${k.max} sec`}</p></div>
   <div class="cnc-hda">${o.trk?`<a class="btn sec" href="#campaign-${esc(cp.id)}">${I("pencil")}View Campaign</a><a class="btn sec" href="#concept-${k.id}">View Concept</a>`:`<button type="button" class="btn sec" data-toast="Editing “${esc(k.en)}” opens the same 6 steps">${I("pencil")}Edit</button><a class="btn pri" href="#concept-${k.id}-tracking">${I("circle-check")}Concept Tracking</a>`}
   <button type="button" class="cnc-more-b" data-cnc-menu="p:${k.id}" aria-haspopup="menu" aria-expanded="${CNC.pop==="p:"+k.id}" aria-label="More actions for ${esc(k.en)}">${I("ellipsis")}</button></div></div>
   ${cncAttnBar(o.attn)}${o.tabs||""}</section>`; }
function cncPageMenu(k){ const it=(ic,t,a,h,o={})=>`<button role="menuitem" type="button"${o.d?' class="d"':""} ${a}${o.off?" disabled":""}>${I(ic)}<span class="mi">${t}</span>${h?`<em class="mx">${h}</em>`:""}</button>`, live=k.status!=="Canceled"&&k.status!=="Completed";
  return `<div class="pop mnu fx cnc-pop" id="cncPop" role="menu" aria-label="More actions for ${esc(k.en)}">${it("circle-check","Attach a creator",`data-cnc-dlg="attach" data-id="${k.id}"`,"",{off:!live||k.att>=k.slots})}${it("cnc-refresh","Re-roll creators",`data-cnc-dlg="reroll" data-id="${k.id}"`,"Copy as Draft")}${it("cnc-copy","Copy apply link",`data-cnc-copy="https://ogbees.app/apply/${k.id}"`)}${k.status==="Draft"?it("circle-play","Publish concept",`data-cnc-pub="${k.id}"`):""}${it("close-circle","Cancel concept",`data-cnc-dlg="cancel" data-id="${k.id}"`,"",{d:1,off:!live})}</div>`; }
const cncSecH=(t,sub,act)=>`<div class="cnc-sh"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:""}</div>${act||""}</div>`;
const cncAct=(t,a)=>`<button type="button" class="cnc-more" ${a}>${t}${I("chevron-right")}</button>`;
const cncKV=rows=>`<dl class="cnc-kv">${rows.map(([k,v,cl])=>`<div><dt>${k}</dt><dd${cl?` class="${cl}"`:""}>${v}</dd></div>`).join("")}</dl>`;
function cncTeamTable(k){ if(!k.team.length) return cncEmpty("users","No creators yet",`Accept applications or attach a creator. ${cncPl(k.slots-k.att,"slot")} open.`,`<button type="button" class="btn sec" data-cnc-dlg="attach" data-id="${k.id}">Attach Creator</button>`);
  return `<div class="cnc-tw in"><table class="cnc-t cnc-tm"><thead><tr><th>Creator</th><th>Tier</th><th>Status</th><th class="h2">Brief</th><th class="h1">Locked price</th><th class="h1">Payout now</th></tr></thead><tbody>${k.team.map(t=>{ const c=cncCr(t.c); return `<tr><td>${cncWho(c,esc(t.how),{noav:0})}</td><td>Tier ${c.tier}</td><td>${cncSt(t.st)}</td><td class="h2">${esc(t.brief)}</td><td class="h1">${cncLE(cncPrice(c))}</td><td class="h1">${t.paid||t.st==="Done"?cncLE(cncPrice(c)):"—"}</td></tr>`; }).join("")}</tbody></table></div>`; }
function cncApplyForm(k){ const st=CNC.stage, L=k.qs.filter(q=>q.stage===st);
  const seg=`<div class="cnc-seg" role="tablist" aria-label="Form stage"><button type="button" role="tab" aria-selected="${st==="before"}" data-cnc-stage="before">Pre Execution · ${cncQB(k)}</button><button type="button" role="tab" aria-selected="${st==="after"}" data-cnc-stage="after">Post Execution · ${cncQA(k)}</button></div>`;
  return `<section class="cnc-card cnc-sec">${cncSecH("Apply form",cncPl(cncInCamp(k),"concept")+" in this campaign",k.qs.length?cncAct("Add question",`data-cnc-addq="${k.id}"`):"")}${k.qs.length?seg:""}
   ${L.length?`<ol class="cnc-ql">${L.map((q,i)=>`<li><span class="cnc-qn">Q${i+1}</span><div><b>${esc(q.en)}</b><span dir="rtl" lang="ar">${esc(q.ar)}</span></div>${typeTag(q.type)}${q.req?cncPill("Required","g"):cncPill("Optional","n")}</li>`).join("")}</ol>`:
   cncEmpty("pencil","No questions in this stage","Creators apply with one tap. Add questions if you need answers before you accept them — for example their skin type or nearest branch.",`<button type="button" class="btn pri" data-cnc-addq="${k.id}">${I("plus")}Add Question</button>`)}</section>`; }
function vCncPage(){
  const h=location.hash.slice(1), sp=cncSplit(h.slice(8)), k=sp&&cncOf(sp.id); if(!k) return routes.notfound();
  const sx=sp.sx; cncAfter(cncPostRender);
  if(sx.startsWith("tracking")) return vCncTrack(k,h,sx);
  cncOnce(h,()=>{ CNC.pop=null; CNC.sheet=null; if(["reroll","attach","cancel"].includes(sx)) cncAfter(()=>cncDlg(sx,k.id)); });
  const tab=["creators","brief","payout","applyform","applications","activity"].includes(sx)?sx:"overview";
  const reqs=cncReqAll().filter(r=>r.concept===k.id);
  const T=[["overview","Overview"],["creators","Creators",k.team.length],["brief","Brief"],["payout","Payout"],["applyform","Apply form",k.qs.length],["applications","Applications",reqs.length+k.wBase],["activity","Activity"]];
  const tabs=`<nav class="cnc-tabs cnc-pgt" aria-label="Concept sections">${T.map(([id,t,n])=>`<a href="#concept-${k.id}${id==="overview"?"":"-"+id}"${tab===id?' aria-current="page"':""}>${t}${n!=null?`<span class="cnc-n">${n}</span>`:""}</a>`).join("")}</nav>`;
  const V=k.vid||{done:Math.round(k.att*.5),total:k.slots,ns:k.att-Math.round(k.att*.5),rev:0,brand:0,ok:0}, B=k.budget||{spent:k.att*1500,total:k.slots*2500,ded:0}, cp=cncCamp(k.camp);
  const vids=`<section class="cnc-card cnc-sec">${cncSecH("Videos",`${V.done} of ${V.total} delivered`,`<a class="cnc-more" href="#concepts">View concepts${I("chevron-right")}</a>`)}<p class="cnc-big"><b>${V.done}</b> of ${V.total} videos delivered</p><span class="cnc-bar lg" role="img" aria-label="${Math.round(V.done/V.total*100)}% delivered"><i style="width:${Math.round(V.done/V.total*100)}%"></i></span>
    <ul class="cnc-stats"><li><b>${V.ns}</b>Not started</li><li><b class="cnc-am">${V.rev}</b>Your review</li><li><b>${V.brand}</b>With the brand</li><li><b>${V.ok}</b>Approved</li><li><b>${V.done}</b>Delivered</li></ul></section>`;
  const budget=`<section class="cnc-card cnc-sec">${cncSecH("Budget","Spent so far, after bonuses and deductions")}<p class="cnc-big"><b>${fmt(B.spent)}</b> of ${fmt(B.total)} LE spent</p><span class="cnc-bar lg" role="img" aria-label="${Math.round(B.spent/B.total*100)}% spent"><i style="width:${Math.round(B.spent/B.total*100)}%"></i></span><p class="cnc-mut2">${fmt(B.total-B.spent)} LE left · ${fmt(B.ded)} LE taken in late-delivery deductions</p></section>`;
  const team=`<section class="cnc-card cnc-sec">${cncSecH("Creators on this concept",cncPl(cncInCamp(k),"concept")+" in this campaign",k.att<k.slots&&k.status!=="Canceled"?cncAct("Attach creator",`data-cnc-dlg="attach" data-id="${k.id}"`):"")}${cncTeamTable(k)}</section>`;
  const brief=`<section class="cnc-card cnc-sec">${cncSecH("Creative brief","",cncAct("Edit brief",`data-toast="Edit the brief for “${esc(k.en)}”"`))}${cncKV([["Products",esc(k.products)],["Video length",`${k.min}–${k.max} seconds`],["Place &amp; mood",esc(k.place)],["Creator’s role",esc(k.role)],["Channels",esc(k.channels)],["Interests",esc(k.interests)]])}</section>`;
  const sets=`<section class="cnc-card cnc-sec">${cncSecH("Settings","",cncAct("Edit",`data-toast="Concept settings"`))}${cncKV([["Active",k.status==="Published"&&k.active?"On":"Off"],["Accepting applications",k.status==="Published"&&k.att<k.slots?`On — ${k.slots-k.att} of ${k.slots} slots left`:"Off"],["Posting, code &amp; insights",`From the campaign (${esc(cp.name)})`]])}</section>`;
  const act=`<section class="cnc-card cnc-sec">${cncSecH("Latest activity","",cncAct("Full timeline",`data-toast="Full timeline of “${esc(k.en)}”"`))}${k.act.length?`<ul class="cnc-act">${k.act.map(([w,t,d])=>`<li><span><b>${esc(w)}</b> ${esc(t)} (${esc(k.en)})</span><small>${esc(d)}</small></li>`).join("")}</ul>`:`<p class="cnc-mut2">No activity yet.</p>`}</section>`;
  const appl=`<section class="cnc-card cnc-sec">${cncSecH("Applications",`${cncWaiting(k)} waiting`,`<a class="cnc-more" href="#concept-requests" data-cnc-qc="${k.id}">Open in Concept requests${I("chevron-right")}</a>`)}${reqs.length?`<div class="cnc-tw in"><table class="cnc-t cnc-tr">${cncReqHead({nosel:1,noconcept:1})}<tbody>${reqs.map(r=>cncReqRow(r,{nosel:1,noconcept:1})).join("")}</tbody></table></div>`:cncEmpty("clock","No applications on this page",k.wBase?`${cncPl(k.wBase,"application")} waiting in Concept requests.`:"Share the apply link to get applications.",`<button type="button" class="btn sec" data-cnc-copy="https://ogbees.app/apply/${k.id}">Copy Apply Link</button>`)}</section>`;
  const body={overview:`<div class="cnc-2">${vids}${budget}</div>${team}${brief}${sets}${act}`,creators:team,brief:brief+sets,payout:`<div class="cnc-2">${budget}${vids}</div>`,applyform:cncApplyForm(k),applications:appl,activity:act}[tab];
  const pop=CNC.pop==="p:"+k.id;
  return `${cncPageHead(k,{attn:cncAttn(k),tabs})}${body}${pop?cncPageMenu(k):""}${cncSheet()}`;
}

/* ======================= 24 · Concept tracking ======================= */
function vCncTrack(k,h,sx){
  cncOnce(h,()=>{ CNC.pop=null; CNC.sheet=null; const ld=k.team.find(t=>t.video&&t.video!=="Not submitted")||k.team[0];
    if(sx==="tracking-video"&&ld){ CNC.sheet={k:"vid",cid:k.id,c:ld.c}; cncAfter(()=>$("#cncShT")?.focus()); } if(sx==="tracking-setdate") cncAfter(()=>cncDlg("setdate",k.id)); });
  const T=k.trk||{kind:"product",window:"—",expected:"—",item:k.products,problems:0}, team=k.team, pop=CNC.pop==="p:"+k.id;
  const tr=r=>`<div class="cnc-tw in"><table class="cnc-t ${r.cls||""}"><thead><tr>${r.h.map((x,i)=>`<th${r.hc&&r.hc[i]?` class="${r.hc[i]}"`:""}>${x}</th>`).join("")}</tr></thead><tbody>${r.rows.map(row=>`<tr>${row.map((x,i)=>`<td${r.hc&&r.hc[i]?` class="${r.hc[i]}"`:""}>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const who=t=>{ const c=cncCr(t.c); return cncWho(c,`Tier ${c.tier}`,{noav:1}); }, sub=cncPl(cncInCamp(k),"concept")+" in this campaign";
  const nb=team.filter(t=>t.brief==="Not sent").length;
  const briefSec=`<section class="cnc-card cnc-sec">${cncSecH("Brief",sub,nb?cncAct(`Send to ${cncPl(nb,"creator")}`,`data-cnc-brief="${k.id}"`):`<span class="cnc-mut">All briefs sent</span>`)}${tr({h:["Creator","Brief file","Sent","Status"],hc:["","h2","h1",""],rows:team.map(t=>[who(t),t.file?`<button type="button" class="cnc-lk" data-toast="Opening ${esc(t.file.split(" · ")[0])}">${esc(t.file)}</button>`:"—",t.briefAt||"—",cncSt(t.brief)])})}</section>`;
  let attn=[], body="";
  if(T.kind==="none"||!team.length){ const w=cncWaiting(k); attn=["Nobody is accepted yet — brief and delivery are locked"];
    body=`<section class="cnc-card cnc-sec">${cncSecH("Brief &amp; delivery",sub)}${cncEmpty("clock","No accepted creators yet",`You can upload the brief and set delivery once at least one creator is accepted. ${cncPl(w,"application")} ${w===1?"is":"are"} waiting in Concept requests.`,`<button type="button" class="btn sec" data-cnc-dlg="attach" data-id="${k.id}">Attach Creator</button><a class="btn pri" href="#concept-requests" data-cnc-qc="${k.id}">${I("plus")}Review Applications</a>`)}</section>`; }
  else if(T.kind==="product"){ const late=team.filter(t=>t.late), nd=late.filter(t=>!t.date), rec=team.filter(t=>t.step==="Received").length;
    nd.forEach(t=>attn.push(`${esc(cncCr(t.c).name)} joined after the delivery window was set — needs a date`)); if(nb) attn.push(`${nb} brief${nb>1?"s":""} not sent`);
    body=`<section class="cnc-card cnc-sec">${cncSecH("At a glance")}${cncKV([["Applications · accepted · attached",`${cncApps(k)-k.appsBase||team.length} · ${team.length} · ${team.length}`],["Running",`${team.filter(t=>t.st==="Running").length} of ${team.length}`],["Product delivered",`${rec} of ${team.length} confirmed receipt`],["Expected delivery",esc(T.expected)]])}</section>${briefSec}
     <div class="cnc-2"><section class="cnc-card cnc-sec">${cncSecH("Product delivery","",cncAct("Update window",`data-toast="Update the shared delivery window"`))}${cncKV([["Delivery window",esc(T.window)],["Receipts",`${rec} of ${team.length} confirmed`],["Products",esc(T.item)],["Delivery problems",T.problems?T.problems+" reported":"None reported",T.problems?"cnc-rd":"cnc-gr"]])}</section>
     <section class="cnc-card cnc-sec">${cncSecH(nd.length?"Needs a delivery date":"Delivery dates","",nd.length?cncAct("Set date",`data-cnc-dlg="setdate" data-id="${k.id}"`):"")}${late.length?cncKV(late.map(t=>[esc(cncCr(t.c).name),t.date?`Delivery ${esc(t.date)}`:esc(t.how)+", after the window was set",t.date?"":"cnc-am"])):`<p class="cnc-mut2">Everyone uses the shared window.</p>`}</section></div>
     <section class="cnc-card cnc-sec">${cncSecH("Linked creators",sub,`<a class="cnc-more" href="#concept-requests" data-cnc-qc="${k.id}">Creator requests (${cncWaiting(k)})${I("chevron-right")}</a>`)}${tr({cls:"cnc-tl",h:["Creator","Tier","Status","Brief","Step","Video","Money",'<span class="cnc-vh">Review</span>'],hc:["","h1","","h2","h2","","h1",""],rows:team.map(t=>{ const c=cncCr(t.c); return [cncWho(c,esc(t.how.startsWith("Added")?t.how:"Applied"),{noav:1}),`Tier ${c.tier}`,cncSt(t.st),esc(t.brief),esc(t.step||"—"),cncSt(t.video||"Not submitted"),cncLE(cncPrice(c)),`<button type="button" class="cnc-lk" data-cnc-vid="${k.id}:${t.c}">Review</button>`]; })})}</section>`; }
  else if(T.kind==="service"){ const ns=team.filter(t=>!t.code).length;
    if(!T.timer) attn.push(ns?"Send promo codes before you start the timer":"Codes sent — start the timer when you’re ready");
    body=`<section class="cnc-card cnc-sec">${cncSecH("At a glance")}${cncKV([["Applications · accepted · attached",`${cncApps(k)} · ${team.length} · ${team.length}`],["Promo codes sent",`${team.length-ns} of ${team.length}`],["Timer",T.timer?`Running — started ${esc(T.timer)}, ${T.days} days`:`Not started — creators get ${T.days} days once it starts`],["Closing","After all videos are reviewed"]])}</section>${briefSec}
     <section class="cnc-card cnc-sec">${cncSecH("Promo codes",sub,T.timer?`<span class="cnc-mut">Timer running</span>`:cncAct("Start timer",`data-cnc-timer="${k.id}"`))}${tr({cls:"cnc-tp",h:["Creator","Code","Sent","Used",'<span class="cnc-vh">Action</span>'],hc:["","","h1","h2",""],rows:team.map(t=>[who(t),t.code?`<code class="cnc-code">${esc(t.code)}</code>`:"—",t.codeAt||"—",t.used==null?"—":cncPl(t.used,"time").replace(/^1 times$/,"1 time"),`<button type="button" class="cnc-lk" data-cnc-code="${k.id}:${t.c}">${t.code?"Resend":"Send"}</button>`])})}</section>`; }
  else if(T.kind==="branch"){ const sch=team.filter(t=>t.at).length, att=team.filter(t=>t.arrival).length, na=team.filter(t=>t.at&&t.attend!=="Yes").length;
    if(na) attn.push(`${na} creator hasn’t confirmed ${na>1?"they’ll":"she’ll"} attend`); if(T.slots.some(s=>s[3]==="Full")) attn.push(`${new Date("2026-"+({Dec:12}[T.slots.find(s=>s[3]==="Full")[1].split(" ")[1]])+"-"+T.slots.find(s=>s[3]==="Full")[1].split(" ")[0]).toLocaleDateString("en-US",{weekday:"long"})} has no free slots`);
    body=`<section class="cnc-card cnc-sec">${cncSecH("At a glance")}${cncKV([["Scheduled",`${sch} of ${team.length} creators`],["Attended",String(att)],["Needs attention",na?`${na} — no confirmation yet`:"Nothing right now",na?"cnc-am":"cnc-gr"]])}</section>
     <section class="cnc-card cnc-sec">${cncSecH("Available appointments",sub,cncAct("Add appointment",`data-cnc-appt="${k.id}"`))}${tr({h:["Branch","Date","Time","Slots",'<span class="cnc-vh">Edit</span>'],hc:["","","h2","",""],rows:T.slots.map(s=>[esc(s[0]),esc(s[1]),esc(s[2]),esc(s[3]),`<button type="button" class="cnc-lk" data-toast="Edit ${esc(s[0])} · ${esc(s[1])}">Edit</button>`])})}</section>
     <section class="cnc-card cnc-sec">${cncSecH("Creators’ appointments",sub)}${tr({h:["Creator","Branch","Date &amp; time","Will attend","Arrival"],hc:["","h2","","",""],rows:team.map(t=>[who(t),t.branch||"—",t.at||"Not booked yet",t.attend?cncSt(t.attend):"—",t.arrival?cncPill(t.arrival,"g"):"—"])})}</section>`; }
  return `${cncPageHead(k,{trk:1,attn})}${body}${pop?cncPageMenu(k):""}${cncSheet()}`;
}

/* ======================= 22.3–22.9 · New concept wizard ======================= */
const CNC_STEPS=[["Basics","Basics"],["Type","Type"],["Who can apply","Who"],["Names · EN + AR","Names"],["Apply form","Apply form"],["Review","Review"]];
let CNC_PLACES=["Bathroom","Morning light","Morning kitchen","Office"], CNC_ROLES=["Everyday user","Skincare lover","First-time user","Expert"];
const CNC_QT=[["Text","Short written answer"],["Number","Digits only — age, followers…"],["Select","Creator picks from your options"],["Attachment","Photo, video or file upload"]];
const CNC_STG={before:"Pre Execution",after:"Post Execution"};
const CNC_PRODS={"raw-african":[ /* Sample data: Raw African catalogue for the product picker */
  ["Vitamin C glow serum · 30 ml","EGP 380 · 40 in stock",1],["Night repair cream · 50 ml","EGP 450 · 25 in stock",1],["Hydrating face wash · 150 ml","EGP 420 · 32 in stock",1],["SPF 50 sun fluid · 50 ml","EGP 560 · 18 in stock",1],["Lip balm trio","Out of stock",0]]};
function cncProdList(bid){ return CNC_PRODS[bid]||cncBrand(bid).products.map(p=>[p,"In stock",1]); }
function cncDraft(){ return {camp:"winter-glow",n:8,min:15,max:60,pub:true,type:"Product",
  prods:[{name:"Vitamin C glow serum · 30 ml",on:true,mode:"Gift"},{name:"Night repair cream · 50 ml",on:false,mode:"Loan"}],svc:"",code:"",branches:[],
  tiers:[1,2,3],places:["Bathroom","Morning light"],roles:["Everyday user","Skincare lover"],rem:"Film in daylight, no filters. Show the serum texture up close.",
  en:"Glow serum routine",den:"Film your 3-step morning routine with the serum in natural light. Show the texture up close.",ar:"",dar:"",
  qs:CNC_GLOW_Q.map(q=>({...q,opts:q.type==="Select"?CNC_SKIN.map(o=>({...o})):[]})),stage:"before",step:1,show:{},created:null,pop:null,q:"",psel:new Set(),optOpen:null}; }
const CNC_SKIN=[{en:"Oily",ar:"دهنية"},{en:"Dry",ar:"جافة"},{en:"Combination",ar:"مختلطة"}];
const CNC_AR_SAMPLE={ar:"روتين سيروم التوهّج",dar:"صوّري روتينك الصباحي من ٣ خطوات مع السيروم في ضوء طبيعي. أظهري الملمس عن قرب."};
function cncWv(w,s){ /* validation per step → array of {f,msg} */
  const e=[], cp=w.camp?cncCamp(w.camp):null;
  if(s===1){ if(!cp) e.push({f:"cncWcamp",msg:"Pick a campaign"}); else if(!(w.n>=1&&w.n<=Math.max(cp.free,1))) e.push({f:"cncWn",msg:`Pick 1 to ${cp.free} videos`}); if(!(w.min>=5)) e.push({f:"cncWmin",msg:"At least 5 sec"}); if(!(w.max>w.min)) e.push({f:"cncWmax",msg:"Must be longer than the minimum"}); }
  if(s===2){ if(w.type==="Product"&&!w.prods.some(p=>p.on)) e.push({f:"cncWprod",msg:"Turn on at least one product"}); if(w.type==="Service"&&!w.svc.trim()) e.push({f:"cncWsvc",msg:"Say which service creators try"}); if(w.type==="Branch visit"&&!w.branches.length) e.push({f:"cncWbr",msg:"Pick at least one branch"}); }
  if(s===3){ if(!w.tiers.length) e.push({f:"cncWt1",msg:"Pick at least one tier"}); if(!w.places.length) e.push({f:"cncMSplaces",msg:"Pick at least one place or mood"}); if(!w.roles.length) e.push({f:"cncMSroles",msg:"Pick at least one role"}); }
  if(s===4){ const ok=t=>t.trim().length>=2&&t.trim().length<=70;
    if(!ok(w.en)) e.push({f:"cncWen",msg:"2–70 characters"});
    if(!w.den.trim()) e.push({f:"cncWden",msg:"Add a description"});
    if(!ok(w.ar)) e.push({f:"cncWar",msg:"العنوان مطلوب (2–70 حرف)"});
    if(!w.dar.trim()) e.push({f:"cncWdar",msg:"الوصف مطلوب"}); }
  if(s===5){ w.qs.forEach((q,i)=>{ if(!q.type) e.push({f:"cncQt"+i,msg:"Choose a question type"}); if(!q.en.trim()) e.push({f:"cncQen"+i,msg:"English question is empty"}); if(!q.ar.trim()) e.push({f:"cncQar"+i,msg:"Arabic question is empty"});
    if(q.type==="Select"){ const ok=(q.opts||[]).filter(o=>o.en.trim()&&o.ar.trim()); if(ok.length<2) e.push({f:"cncQo"+i,msg:"Add at least 2 options in English and Arabic"}); else if((q.opts||[]).some(o=>!o.en.trim()||!o.ar.trim())) e.push({f:"cncQo"+i,msg:"Fill in or delete the empty option"}); } }); }
  return e; }
function cncWfill(w,upto){ /* jumping straight to a step fills earlier steps with the Figma sample */
  for(let s=1;s<upto;s++){ if(cncWv(w,s).length){ const d=cncDraft(); if(s===1){ if(!w.camp) w.camp=d.camp; Object.assign(w,{n:Math.min(d.n,Math.max(cncCamp(w.camp).free,1)),min:d.min,max:d.max}); } if(s===2) Object.assign(w,{type:"Product",prods:d.prods}); if(s===3) Object.assign(w,{tiers:[1,2,3],places:d.places,roles:d.roles});
    if(s===4){ if(cncWv(w,4).some(x=>/^cncW(en|den)$/.test(x.f))) Object.assign(w,{en:d.en,den:d.den}); if(cncWv(w,4).length) Object.assign(w,CNC_AR_SAMPLE); }
    if(s===5) w.qs=w.qs.filter(q=>q.type&&q.en.trim()&&q.ar.trim()).map(q=>q.type==="Select"?{...q,opts:(q.opts||[]).filter(o=>o.en.trim()&&o.ar.trim()).concat(CNC_SKIN).slice(0,Math.max(3,(q.opts||[]).length))}:q); } } }
const cncWtype=w=>w.type==="Product"?`Product · ${[["Gift","gift"],["Loan","loan"]].map(([m,t])=>{ const n=w.prods.filter(p=>p.on&&p.mode===m).length; return n?n+" "+t+(n>1?"s":""):""; }).filter(Boolean).join(" + ")||"no products"}`:w.type==="Service"?"Service · promo code":`Branch visit · ${cncPl(w.branches.length,"branch")}`;
function cncWsum(w,step){ const cp=w.camp?cncCamp(w.camp):null, br=cp?cncBrand(cp.brand):null;
  const enOk=w.en.trim().length>=2&&w.den.trim(), arOk=w.ar.trim().length>=2&&w.dar.trim(), past4=step==="done"||step>=4;
  const nb=w.qs.filter(q=>q.stage==="before").length, na=w.qs.filter(q=>q.stage==="after").length;
  const R=[["Campaign",cp?`${esc(cp.name)} · ${esc(br.name)}`:null,1],["Type",cncWtype(w),2],["Tiers",cncTiers(w.tiers),3],["Videos",cp?`${w.n} videos · ${w.min}–${w.max} sec`:null,1],
    ["English",past4&&enOk?"✓ Title + description":null,4],["Arabic",past4&&arOk?`<span dir="rtl" lang="ar">العنوان + الوصف ✓</span>`:(past4&&step!=="done"&&step>=4?`<span class="cnc-rd">Missing — add to continue</span>`:null),4],
    ["Questions",(step==="done"||step>=5)?(w.qs.length?`${nb} before · ${na} after`:"None yet · optional"):null,5],["Reminder",w.rem.trim()?esc(w.rem.split(/[,.]/)[0].slice(0,28)):"None",3]];
  const shown=R.map(([k,v,s])=>[k,step==="done"||s<=step?v:null,s]);
  const set=shown.filter(r=>r[1]&&!/Missing|None yet/.test(r[1])).length, chip=step==="done"?"Live":step===6?"Ready":"Preview";
  const arT=w.ar.trim()?`<span dir="rtl" lang="ar">${esc(w.ar)}</span>`:(step===4||(step!=="done"&&step>4))?`<span dir="rtl" lang="ar">العنوان بالعربي مطلوب</span> <span class="cnc-am" aria-hidden="true">${I("warning-2")}</span>`:`<span dir="rtl" lang="ar">العنوان بالعربي — لم يُكتب بعد</span>`;
  return `<aside class="cnc-wsum" aria-label="Your concept summary"><div class="cnc-wsh"><span class="cnc-wsl">${cp?cncLogo(cp.brand):`<span class="cnc-logo cnc-t-grey">${I("shop")}</span>`}YOUR CONCEPT</span><span class="cnc-wchip">${chip}</span></div><h2>${w.en.trim()&&(step==="done"||step>=4)?esc(w.en):"Untitled concept"}</h2><p class="cnc-war">${arT}</p>
   <p class="cnc-wn">${set} of 8 details set</p><span class="cnc-bar" role="img" aria-label="${set} of 8 details set"><i style="width:${Math.max(set/8*100,2)}%"></i></span>
   <dl class="cnc-wdl">${shown.map(([k,v])=>`<div><dt>${k}</dt><dd${v?"":' class="no"'}>${v||"Not set yet"}</dd></div>`).join("")}</dl><p class="cnc-wft">Everything here is what creators will see in the app — in both languages.</p></aside>`; }
function cncWrail(w,step){ const cp=w.camp?cncCamp(w.camp):null, sub=[cp?`${esc(cp.name)} · ${w.n} videos`:"",cncWtype(w),cncTiers(w.tiers),esc(w.en),cncPl(w.qs.length,"question"),""];
  const arMiss=step===4&&(!w.ar.trim()||!w.dar.trim());
  return `<nav class="cnc-wrail" aria-label="New concept steps"><p class="cnc-wrh">NEW CONCEPT</p><ol>${CNC_STEPS.map(([t],i)=>{ const s=i+1, cur=s===step, dn=step==="done"||s<step, err=cur&&s===4&&arMiss;
    return `<li class="${dn?"dn":""}${cur?" cur":""}${err?" err":""}"><span class="cnc-wdot" aria-hidden="true">${err?I("info-circle"):dn?I("circle-check"):s}</span>${dn||cur?`<a href="#concept-new-${s}"${cur?' aria-current="step"':""}>`:"<span>"}<b>${t}</b>${cur?`<small>${err?"Arabic missing":"You are here"}</small>`:dn&&sub[i]?`<small>${sub[i]}</small>`:""}${dn||cur?"</a>":"</span>"}</li>`; }).join("")}</ol>
   <div class="cnc-wtip"><b>English and Arabic</b><p>Both are required before you can create it. The summary on the right shows both.</p></div></nav>`; }
function cncWfield(id,label,val,o={}){ const er=o.err; return `<label class="cnc-fl" for="${id}"><span>${label}</span><span class="cnc-inw${er?" bad":""}"><input id="${id}" class="cnc-in" ${o.type?`type="${o.type}"`:""} value="${esc(Number.isNaN(val)?"":val)}"${o.dir?` dir="${o.dir}" lang="ar"`:""}${o.ph?` placeholder="${esc(o.ph)}"`:""}${er?` aria-invalid="true" aria-describedby="${id}-e"`:""} data-cnc-w="${o.k}">${o.suf?`<em>${o.suf}</em>`:""}</span>${er?`<em class="cnc-err" id="${id}-e">${esc(er)}</em>`:""}</label>`; }
/* searchable popover search box */
const cncPopSearch=(id,ph,val)=>`<label class="search cnc-psrch">${I("search")}<input id="${id}" value="${esc(val)}" placeholder="${ph}" aria-label="${ph}" autocomplete="off"></label>`;
function cncCampPicker(w){ const q=cncLow(w.q), all=(typeof OB_CAMPAIGNS!=="undefined"&&Array.isArray(OB_CAMPAIGNS)&&OB_CAMPAIGNS.length?OB_CAMPAIGNS.filter(c=>c&&!/complet|cancel/i.test(c.status||"")).map(c=>c.id):Object.keys(CNC_CP));
  const rows=all.map(id=>{ const c=cncCamp(id), x=(typeof OB_CAMPAIGNS!=="undefined"&&Array.isArray(OB_CAMPAIGNS))?OB_CAMPAIGNS.find(o=>o&&o.id===id):null, free=CNC_CP[id]?CNC_CP[id].free:0; return {c,free,type:(x&&x.type)||"UGC",br:cncBrand(c.brand).name}; })
    .filter(r=>!q||cncLow(r.c.name+" "+r.br).includes(q)).sort((a,b)=>(b.free>0)-(a.free>0));
  return `<div class="cnc-wpop cnc-wpop-camp" role="dialog" aria-label="Pick a campaign">${cncPopSearch("cncPopQ","Search campaign or brand",w.q)}<div class="cnc-plist" role="listbox" aria-label="Campaigns">${rows.map(r=>`<button type="button" role="option" class="cnc-popt" data-cnc-camp="${esc(r.c.key)}" aria-selected="${w.camp===r.c.key}"${r.free>0?"":' aria-disabled="true" disabled'}>${cncLogo(r.c.brand)}<span><b>${esc(r.c.name)}</b><small>${esc(r.br)} · #${r.c.no} · ${esc(r.type)}</small></span><em>${r.free>0?r.free+" videos left":"No videos left"}</em></button>`).join("")||`<p class="cnc-mut2">No campaign matches “${esc(w.q)}”.</p>`}</div><p class="cnc-pfoot">Showing campaigns that are Published or Draft · Completed and canceled are hidden</p></div>`; }
function cncProdPicker(w,br){ const q=cncLow(w.q), have=new Set(w.prods.map(p=>p.name)), L=cncProdList(w.camp?cncCamp(w.camp).brand:"").filter(([n])=>!q||cncLow(n).includes(q)), n=w.psel.size;
  return `<div class="cnc-wpop cnc-wpop-prod" role="dialog" aria-labelledby="cncPpT"><h3 id="cncPpT">Add ${esc(br.name)} products</h3>${cncPopSearch("cncPopQ","Search products",w.q)}
   <div class="cnc-plist">${L.map(([nm,meta,ok])=>{ const inC=have.has(nm), on=inC||w.psel.has(nm); return `<label class="cnc-pp${inC||!ok?" off":""}"><input type="checkbox" class="cnc-rad" data-cnc-psel="${esc(nm)}"${on?" checked":""}${inC||!ok?" disabled":""}><span class="cnc-pimg" aria-hidden="true"></span><span><b>${esc(nm)}</b><small>${inC?"Already in this concept":esc(meta)}</small></span></label>`; }).join("")||`<p class="cnc-mut2">No product matches “${esc(w.q)}”.</p>`}</div>
   <div class="cnc-pact"><button type="button" class="cnc-add" data-toast="New products are added in Brand products">${I("plus")}<span>New product</span></button><span class="cnc-sp"></span><button type="button" class="btn sec" data-cnc-wpop-close>Cancel</button><button type="button" class="btn pri" data-cnc-addsel${n?"":" disabled"}>Add ${n||""} Product${n===1?"":"s"}</button></div></div>`; }
function cncMS(key,label,opts,sel,err){ const w=CNC.w, open=w.pop===key, q=cncLow(w.q), L=opts.filter(o=>!q||cncLow(o).includes(q));
  return `<div class="cnc-fl cnc-msw"><span id="cncMSl-${key}">${label}</span><div class="cnc-ms${err?" bad":""}"><div class="cnc-chips">${sel.map(o=>`<span class="cnc-chipx">${esc(o)}<button type="button" data-cnc-msrm="${key}" data-v="${esc(o)}" aria-label="Remove ${esc(o)}">${I("close-circle")}</button></span>`).join("")||`<span class="cnc-mut">Pick one or more</span>`}</div><button type="button" class="cnc-mst" id="cncMS${key}" data-cnc-ms="${key}" aria-expanded="${open}" aria-haspopup="listbox" aria-labelledby="cncMSl-${key}">${I("chevron-down")}</button></div>${err?`<em class="cnc-err">${esc(err)}</em>`:""}
   ${open?`<div class="cnc-wpop cnc-wpop-ms" role="dialog" aria-labelledby="cncMSl-${key}">${cncPopSearch("cncPopQ","Search or type a new option",w.q)}<div class="cnc-plist" role="group">${L.map(o=>`<label class="cnc-msopt"><input type="checkbox" class="ck cnc-ck" data-cnc-msv="${key}" value="${esc(o)}"${sel.includes(o)?" checked":""}><span>${esc(o)}</span></label>`).join("")}</div><button type="button" class="cnc-add cnc-msadd" data-cnc-msadd="${key}">${I("plus")}<span>${w.q.trim()&&!opts.some(o=>cncLow(o)===cncLow(w.q))?`Add “${esc(w.q.trim())}”`:"Add new option"}</span></button></div>`:""}</div>`; }
const CNC_RT=[["bold","B","Bold"],["italic","I","Italic"],["underline","U","Underline"],["strike","S","Strikethrough"],["sub","x₂","Subscript"],["sup","x²","Superscript"],["link","link","Link"],["h2","H2","Heading 2"],["h3","H3","Heading 3"],["al","al","Align left"],["ac","ac","Align center"],["ar","ar","Align right"],["quote","❞","Quote"],["code","</>","Code"],["ul","ul","Bulleted list"],["ol","ol","Numbered list"],["table","tb","Table"],["attach","at","Attach a file"],["undo","↶","Undo"],["redo","↷","Redo"]];
function cncRte(id){ return `<div class="cnc-rtb" role="toolbar" aria-label="Formatting" aria-controls="${id}">${CNC_RT.map(([k,g,l],i)=>`${[6,9,12,16,18].includes(i)?'<span class="cnc-rsep" aria-hidden="true"></span>':""}<button type="button" data-cnc-rt="${k}" data-for="${id}" aria-label="${l}" title="${l}">${["link","al","ac","ar","ul","ol","tb","at"].includes(g)?I("cnc-rt-"+g):`<span class="cnc-rg ${k}">${g}</span>`}</button>`).join("")}</div>`; }
function cncTypePicker(i){ const w=CNC.w, q=cncLow(w.q), L=CNC_QT.filter(([t,d])=>!q||cncLow(t+" "+d).includes(q));
  return `<div class="cnc-wpop cnc-wpop-qt" role="dialog" aria-label="Question type">${cncPopSearch("cncPopQ","Search type",w.q)}<div class="cnc-plist" role="listbox" aria-label="Question types">${L.map(([t,d])=>`<button type="button" role="option" class="cnc-popt" data-cnc-qtype="${i}" data-v="${t}" aria-selected="${w.qs[i].type===t}"><span><b>${t}</b><small>${d}</small></span></button>`).join("")}</div></div>`; }
function vCncNew(){
  const h=location.hash.slice(1), m=h.match(/^concept-new-(\d)(?:-([a-z]+))?$/), step=h==="concept-new-done"?"done":(m?+m[1]:1), sub=m&&m[2]||"";
  cncOnce(h,(prev)=>{ const inW=prev&&/^concept-new/.test(prev); if(!CNC.w||!inW&&(CNC.w.created||step!=="done"&&step<=1)||sub) CNC.w=cncDraft(); const w=CNC.w;
    if(step!=="done"){ if(sub==="pickcampaign") w.camp=null; cncWfill(w,step); w.step=step; w.show={}; w.pop=null; w.q=""; w.optOpen=null;
      if(sub==="pickcampaign") w.pop="camp";
      if(sub==="addproduct"){ w.pop="prod"; w.psel=new Set(["Hydrating face wash · 150 ml"]); }
      if(sub==="mood") w.pop="places";
      if(sub==="noquestions"){ w.qs=[]; w.stage="before"; }
      if(sub==="type"){ w.stage="before"; w.qs.splice(2,0,{stage:"before",type:null,req:false,en:"",ar:"",opts:[]}); w.pop="qt:2"; }
      if(sub==="options"){ w.stage="before"; w.qs=w.qs.filter(q=>q.type==="Select"||q.stage==="after"); const s=w.qs.find(q=>q.type==="Select"); s.opts=CNC_SKIN.map(o=>({...o})).concat([{en:"",ar:""}]); w.optOpen=w.qs.indexOf(s); }
      cncAfter(()=>{ if(w.pop) $("#cncPopQ")?.focus({preventScroll:true}); else $(".cnc-wmain h1")?.focus({preventScroll:true}); }); }
    else { if(!w.created){ cncWfill(w,7); w.created=cncCreate(w,true); } cncAfter(()=>$(".cnc-wmain h1")?.focus({preventScroll:true})); } });
  cncAfter(()=>{ document.body.style.overflow="hidden"; });
  const w=CNC.w, cp=w.camp?cncCamp(w.camp):null, br=cp?cncBrand(cp.brand):{name:"",branches:[]}, E=step==="done"?[]:cncWv(w,step), shE=f=>{ const x=E.find(e=>e.f===f); return x&&w.show[step]?x.msg:""; };
  const free=cp?Math.max(cp.free,0):0, left=step==="done"?0:6-step+1;
  let tag="",title="",lead="",body="";
  if(step===1){ tag="Basics"; title="Which campaign, and how many videos?"; lead=cp?"A concept belongs to one campaign. It can only use the campaign’s videos that aren’t in another concept yet.":"A concept belongs to one campaign and its brand. You can only use videos that aren’t in another concept yet.";
    body=`<div class="cnc-wpw">${cp?`<div class="cnc-wcamp">${cncLogo(cp.brand)}<div><b>${esc(cp.name)}</b><small>${esc(br.name)} · #${cp.no} · ${free} of ${cp.videos} videos not in a concept yet</small></div><button type="button" class="cnc-ul" data-cnc-pick aria-expanded="${w.pop==="camp"}" aria-haspopup="dialog">Change</button></div>`:
      `<div class="cnc-fl"><span id="cncWcampL">Campaign *</span><button type="button" class="cnc-in cnc-selbtn${shE("cncWcamp")?" bad":""}" id="cncWcamp" data-cnc-pick aria-expanded="${w.pop==="camp"}" aria-haspopup="dialog" aria-labelledby="cncWcampL cncWcamp"><span>Select a campaign</span>${I("chevron-down")}</button>${shE("cncWcamp")?`<em class="cnc-err">${shE("cncWcamp")}</em>`:""}</div>`}
      ${w.pop==="camp"?cncCampPicker(w):""}</div>
     <div class="cnc-w3">${cncWfield("cncWn","Number of videos *",w.n,{type:"number",k:"n",suf:cp?`of ${free} left`:"",err:shE("cncWn")})}${cncWfield("cncWmin","Minimum Video Duration *",w.min,{type:"number",k:"min",suf:"sec",err:shE("cncWmin")})}${cncWfield("cncWmax","Maximum Video Duration *",w.max,{type:"number",k:"max",suf:"sec",err:shE("cncWmax")})}</div>
     <fieldset class="cnc-wfs"><legend>When it’s created</legend><div class="cnc-w2">${[[true,"Published","Creators can see it and apply"],[false,"Draft","Hidden until you publish it"]].map(([v,t,s])=>`<label class="cnc-opt${w.pub===v?" on":""}"><input type="radio" name="cncPub" class="cnc-rad" value="${v}"${w.pub===v?" checked":""}><span><b>${t}</b><small>${s}</small></span></label>`).join("")}</div></fieldset>`; }
  if(step===2){ tag="Type"; title="What will creators feature?"; lead="This decides how creators get hands-on — and which details you fill in next.";
    const T=[["Product","eye","A product","We ship it — as a gift or a loan.","Products · Gifts"],["Service","cnc-service","A service","Creators try it with a promo code.","Service · Promo code"],["Branch visit","location","A branch visit","Creators visit a branch at a set time.","Branches · Schedule"]];
    body=`<fieldset class="cnc-wfs"><legend class="cnc-vh">Concept type</legend><div class="cnc-wtypes">${T.map(([v,ic,t,s,f])=>`<label class="cnc-type${w.type===v?" on":""}"><input type="radio" name="cncType" class="cnc-rad" value="${v}"${w.type===v?" checked":""}><span class="cnc-tic">${I(ic)}</span><b>${t}</b><span class="cnc-tsub">${s}</span><small>${f}</small></label>`).join("")}</div></fieldset>
     ${w.type==="Product"?`<h3 class="cnc-wh3" id="cncWprod">Which ${esc(br.name)} products?</h3>${w.prods.map((p,i)=>`<div class="cnc-prod"><span class="cnc-pimg" aria-hidden="true"></span><b>${esc(p.name)}</b><button type="button" class="cnc-mode" data-cnc-mode="${i}" aria-label="${p.mode} — change to ${p.mode==="Gift"?"loan":"gift"}">${p.mode==="Gift"?"Gift — creator keeps it":"Loan — creator returns it"}</button><button type="button" role="switch" class="cnc-sw" aria-checked="${p.on}" data-cnc-prod="${i}" aria-label="Include ${esc(p.name)}"></button></div>`).join("")}${shE("cncWprod")?`<em class="cnc-err">${shE("cncWprod")}</em>`:""}<div class="cnc-wpw up"><button type="button" class="cnc-add" id="cncAddProd" data-cnc-addprod aria-expanded="${w.pop==="prod"}" aria-haspopup="dialog">${I("plus")}<span>Add another product</span></button>${w.pop==="prod"?cncProdPicker(w,br):""}</div>`:""}
     ${w.type==="Service"?`<div class="cnc-w2">${cncWfield("cncWsvc","Which service? *",w.svc,{k:"svc",ph:"e.g. Home skin check",err:shE("cncWsvc")})}${cncWfield("cncWcode","Promo code prefix",w.code,{k:"code",ph:"e.g. GLOW"})}</div><p class="cnc-mut2">Each creator gets their own code after you accept them.</p>`:""}
     ${w.type==="Branch visit"?`<fieldset class="cnc-wfs" id="cncWbr"><legend>Which ${esc(br.name)} branches? *</legend><div class="cnc-w2">${(br.branches.length?br.branches:["Main branch"]).map(b=>`<label class="cnc-opt${w.branches.includes(b)?" on":""}"><input type="checkbox" class="ck cnc-ck" data-cnc-branch="${esc(b)}"${w.branches.includes(b)?" checked":""}><span><b>${esc(b)}</b><small>You add time slots after it’s created</small></span></label>`).join("")}</div>${shE("cncWbr")?`<em class="cnc-err">${shE("cncWbr")}</em>`:""}</fieldset>`:""}`; }
  if(step===3){ tag="Who"; title="Who can apply, and how should it feel?"; lead="Only creators in the tiers you pick see this concept.";
    body=`<fieldset class="cnc-wfs"><legend>Eligible tiers *</legend><div class="cnc-w3">${[1,2,3].map(t=>`<label class="cnc-opt cnc-optck${w.tiers.includes(t)?" on":""}"><input type="checkbox" class="ck cnc-ck" id="cncWt${t}" data-cnc-tier="${t}"${w.tiers.includes(t)?" checked":""}><span><b>Tier ${t}</b><small>${fmt(typeof tiers!=="undefined"&&tiers[t-1]?tiers[t-1].price:t*1000)} LE per video</small></span></label>`).join("")}</div>${shE("cncWt1")?`<em class="cnc-err">${shE("cncWt1")}</em>`:""}</fieldset>
     <div class="cnc-w2">${cncMS("places","Place &amp; mood · pick one or more",CNC_PLACES,w.places,shE("cncMSplaces"))}${cncMS("roles","Role to play · pick one or more",CNC_ROLES,w.roles,shE("cncMSroles"))}</div>
     ${cncWfield("cncWrem","Reminder for creators",w.rem,{k:"rem",ph:"Something creators should keep in mind"})}`; }
  if(step===4){ tag="Names"; title="Name the concept — in English and Arabic"; lead="Both required, 2–70 characters for the title, unique per language. Creators see the one that matches their app.";
    const enE=E.some(e=>/cncW(en|den)$/.test(e.f)), arE=E.some(e=>/cncW(ar|dar)$/.test(e.f));
    const card=(l,code,name,t,d,tid,did,ph1,ph2)=>{ const bad=l==="ar"?arE:enE, rtl=l==="ar", show=bad&&(rtl||w.show[4]), bt=rtl?!w.ar.trim()||w.ar.trim().length<2:false, bd=rtl?!w.dar.trim():false;
      const cnt=(n,mx)=>`<small class="cnc-cnt">${n}/${mx}</small>`, lab=(txt,f,n,mx)=>`<span class="cnc-lbl${rtl?" rtl":""}"><label for="${f}"${rtl?' dir="rtl" lang="ar"':""}>${txt}</label>${cnt(n,mx)}</span>`;
      return `<div class="cnc-lang"><div class="cnc-lh"><span class="cnc-lc">${code}</span><b${rtl?' dir="rtl" lang="ar"':""}>${name}</b>${bad?`<span class="cnc-lp r">${I("close-circle")}${rtl?"Required":"Check"}</span>`:`<span class="cnc-lp g">${I("circle-check")}Complete</span>`}</div>
      <div class="cnc-fl">${lab(rtl?"العنوان *":"Title *",tid,t.length,70)}<input id="${tid}" class="cnc-in${show&&(rtl?bt:true)?" bad":""}" value="${esc(t)}" placeholder="${ph1}" data-cnc-w="${rtl?"ar":"en"}" maxlength="70"${rtl?' dir="rtl" lang="ar"':""}${shE(tid)?` aria-invalid="true" aria-describedby="${tid}-e"`:""}>${shE(tid)?`<em class="cnc-err" id="${tid}-e">${esc(shE(tid))}</em>`:""}</div>
      <div class="cnc-fl">${lab(rtl?"الوصف *":"Description *",did,d.length,3000)}<div class="cnc-rte${show&&(rtl?bd:true)?" bad":""}">${cncRte(did)}<textarea id="${did}" class="cnc-in" rows="3" maxlength="3000" placeholder="${ph2}" data-cnc-w="${rtl?"dar":"den"}"${rtl?' dir="rtl" lang="ar"':""}${shE(did)?` aria-invalid="true" aria-describedby="${did}-e"`:""}>${esc(d)}</textarea></div>${shE(did)?`<em class="cnc-err" id="${did}-e">${esc(shE(did))}</em>`:""}</div></div>`; };
    body=`${card("en","EN","English",w.en,w.den,"cncWen","cncWden","Write the title…","Write the description…")}${card("ar","AR","العربية",w.ar,w.dar,"cncWar","cncWdar","اكتب العنوان هنا...","اكتب الوصف هنا...")}`; }
  if(step===5){ tag="Apply form"; title="What should creators answer when they apply?"; lead="Every question is asked in both languages. Mark the ones they must answer.";
    const st=w.stage, L=w.qs.map((q,i)=>[q,i]).filter(([q])=>q.stage===st);
    const opts=(q,i)=>{ if(q.type!=="Select") return ""; const O=q.opts||[], er=shE("cncQo"+i);
      if(w.optOpen!==i) return `<p class="cnc-osum">${O.filter(o=>o.en.trim()).length} options · ${esc(O.filter(o=>o.en.trim()).map(o=>o.en).join(", ")||"none yet")} · <button type="button" class="cnc-lk" data-cnc-oedit="${i}">Edit options</button></p>${er?`<em class="cnc-err" id="cncQo${i}">${esc(er)}</em>`:""}`;
      return `<div class="cnc-opts" role="group" aria-label="Options for question"><p class="cnc-ohd">Options · creators pick one · at least 2</p>${O.map((o,j)=>`<div class="cnc-orow"><span class="cnc-on">${j+1}</span><label class="cnc-qin${er&&!o.en.trim()?" bad":""}"><span aria-hidden="true">EN</span><input id="cncO${i}e${j}" class="cnc-in" value="${esc(o.en)}" placeholder="Option in English" aria-label="Option ${j+1} in English" data-cnc-opt="${i}:${j}" data-k="en"></label><label class="cnc-qin${er&&!o.ar.trim()?" bad":""}" dir="rtl" lang="ar"><span aria-hidden="true">AR</span><input id="cncO${i}a${j}" class="cnc-in" value="${esc(o.ar)}" placeholder="الخيار بالعربي" aria-label="Option ${j+1} in Arabic" data-cnc-opt="${i}:${j}" data-k="ar"></label><button type="button" class="cnc-del" data-cnc-odel="${i}:${j}" aria-label="Delete option ${j+1}">${I("trash")}</button></div>`).join("")}
        <div class="cnc-ofoot"><button type="button" class="cnc-add" data-cnc-oadd="${i}">${I("plus")}<span>Add option</span></button><span class="cnc-sp"></span><button type="button" class="cnc-lk" data-cnc-odone="${i}">Done</button></div>${er?`<em class="cnc-err" id="cncQo${i}">${esc(er)}</em>`:""}</div>`; };
    body=`<div class="cnc-seg" role="tablist" aria-label="Form stage">${["before","after"].map(s=>`<button type="button" role="tab" aria-selected="${st===s}" data-cnc-wstage="${s}">${CNC_STG[s]} · ${w.qs.filter(q=>q.stage===s).length}</button>`).join("")}</div>
     ${L.length?L.map(([q,i],n)=>`<div class="cnc-q"><div class="cnc-qh"><b>Q${n+1}</b><span class="cnc-qtw"><button type="button" class="cnc-qt${shE("cncQt"+i)?" bad":""}" id="cncQt${i}" data-cnc-qt="${i}" aria-haspopup="listbox" aria-expanded="${w.pop==="qt:"+i}" aria-label="Question ${n+1} type: ${q.type||"not chosen"}">${q.type||"Choose type"}${I("chevron-down")}</button>${w.pop==="qt:"+i?cncTypePicker(i):""}</span><span class="cnc-sp"></span><span class="cnc-rq" id="cncQr${i}">Required</span><button type="button" role="switch" class="cnc-sw" aria-checked="${q.req}" aria-labelledby="cncQr${i}" data-cnc-qreq="${i}"></button><button type="button" class="cnc-del" data-cnc-qdel="${i}" aria-label="Delete question ${n+1}">${I("trash")}</button></div>
      <div class="cnc-w2"><label class="cnc-qin${shE("cncQen"+i)?" bad":""}"><span aria-hidden="true">EN</span><input id="cncQen${i}" class="cnc-in" value="${esc(q.en)}" aria-label="Question ${n+1} in English" data-cnc-q="${i}" data-k="en" placeholder="Question in English"></label><label class="cnc-qin${shE("cncQar"+i)?" bad":""}" dir="rtl" lang="ar"><span aria-hidden="true">AR</span><input id="cncQar${i}" class="cnc-in" value="${esc(q.ar)}" aria-label="Question ${n+1} in Arabic" data-cnc-q="${i}" data-k="ar" placeholder="السؤال بالعربي"></label></div>${shE("cncQt"+i)?`<em class="cnc-err">${shE("cncQt"+i)}</em>`:""}${opts(q,i)}</div>`).join("")+`<button type="button" class="cnc-add" data-cnc-addwq>${I("plus")}<span>Add question · Text, Number, Select or Attachment</span></button>`:
     `<div class="cnc-qempty"><span class="cnc-eic sm">${I("plus")}</span><h2>No ${CNC_STG[st]} questions yet</h2><p>Questions are optional. Add one when you need something ${st==="before"?"before accepting a creator":"after a creator posts"} — a photo, their skin type or a number.</p><button type="button" class="btn sec" data-cnc-addwq>Add Question</button></div>`}`; }
  if(step===6){ tag="Review"; title="Everything looks good — create it?"; lead=w.pub?`It’s published right away, so ${cncTierRange(w.tiers)} creators can apply.`:"It’s saved as a Draft. Creators won’t see it until you publish it.";
    const R=[["Basics",`${esc(cp.name)} · ${w.n} videos · ${w.min}–${w.max} sec · ${w.pub?"Published":"Draft"}`,1],["Type",w.type==="Product"?`Product · ${w.prods.filter(p=>p.on).map(p=>esc(p.name.split(" · ")[0])+` (${p.mode.toLowerCase()})`).join(", ")}`:cncWtype(w),2],["Who can apply",`${cncTiers(w.tiers)} · ${esc(w.places.join(", "))} · ${esc(w.roles.join(", "))}`,3],["Apply form",`${w.qs.filter(q=>q.stage==="before").length} before filming · ${w.qs.filter(q=>q.stage==="after").length} after posting`,5]];
    body=`<ul class="cnc-rev">${R.map(([k,v,s])=>`<li>${I("circle-check")}<b>${k}</b><span>${v}</span><a href="#concept-new-${s}" aria-label="Edit ${k}">${I("pencil")}Edit</a></li>`).join("")}</ul>
     <h3 class="cnc-wh3">How creators will see it</h3><div class="cnc-w2"><div class="cnc-see"><small>English app</small><b>${esc(w.en)}</b><p>${esc(w.den)}</p></div><div class="cnc-see" dir="rtl" lang="ar"><small>التطبيق بالعربية</small><b>${esc(w.ar)}</b><p>${esc(w.dar)}</p></div></div>`; }
  if(step==="done"){ const k=cncOf(w.created)||OB_CONCEPTS[0];
    title=`${esc(k.en)} is ${k.status==="Published"?"live":"saved as a Draft"}`; lead=k.status==="Published"?`${cncTierRange(k.tiers)} creators can apply now. You’ll see applications in Concept requests.`:"Publish it from the concept page when you’re ready.";
    body=`<div class="cnc-done"><a class="cnc-dt pri" href="#concept-${k.id}">${I("chevron-right")}<b>Open the concept</b><small>See it as creators do</small></a><button type="button" class="cnc-dt" data-cnc-dlg="attach" data-id="${k.id}">${I("plus")}<b>Attach a creator</b><small>Add someone directly</small></button><button type="button" class="cnc-dt" data-cnc-again>${I("plus")}<b>Add another concept</b><small>${w.n} videos are used · ${Math.max(cncCamp(w.camp).free,0)} left</small></button></div>`; }
  const hint=step==="done"?"":step===6?"All steps done · EN ✓ AR ✓":E.length&&step===4?(()=>{ const en=E.some(e=>/cncW(en|den)$/.test(e.f)), ar=E.some(e=>/cncW(ar|dar)$/.test(e.f)); return `${en&&ar?"2 things":"1 thing"} left: ${[en?"English title + description":"",ar?"Arabic title + description":""].filter(Boolean).join(" · ")}`; })():`Enter ↵ to continue`;
  const k=w.created&&cncOf(w.created), off=step===1&&!cp;
  return `<div class="cnc-wiz" role="region" aria-label="New concept">
   <header class="cnc-wtop"><button type="button" class="cnc-wx" data-cnc-wclose aria-label="${step==="done"?"Close":"Close without saving"}">${I("close-circle")}</button><div><b>New concept${cp?" · "+esc(cp.name):""}</b><small>${step==="done"&&k?`Created · #${k.no} · ${k.status}`:"Nothing is saved until the last step"}</small></div><span class="cnc-sp"></span>${step==="done"?"":`<span class="cnc-wstep">${I("clock")}<span>Step ${step} of 6<span class="cnc-wmin"> · about ${left} min left</span></span></span>`}</header>
   <div class="cnc-wgrid">${cncWrail(w,step)}
    <main class="cnc-wmain"><form id="cncWf" novalidate>${tag?`<span class="cnc-wtag">${tag}</span>`:""}<h1 tabindex="-1">${title}</h1><p class="cnc-wlead">${lead}</p>${body}
     ${step==="done"?"":`<div class="cnc-wfoot">${step===1?`<button type="button" class="btn ylred cnc-cancel" data-cnc-wclose>Cancel</button>`:`<a class="btn sec" href="#concept-new-${step-1}">Back</a>`}<span class="cnc-sp"></span><span class="cnc-whint" aria-live="polite">${hint}</span><button type="submit" class="btn pri${off?" cnc-soft":""}">${step===6?"Create Concept":"Continue"}</button></div>`}</form></main>
    ${cncWsum(w,step)}</div></div>`;
}
function cncCreate(w,quiet){ const base=cncLow(w.en).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"concept"; let id=base,i=2; while(cncOf(id)||id==="new"||id==="requests") id=base+"-"+(i++);
  const no=Math.max(...OB_CONCEPTS.map(c=>c.no))+1, cp=CNC_CP[w.camp];
  OB_CONCEPTS.unshift({id,no,en:w.en.trim(),ar:w.ar.trim(),den:w.den.trim(),dar:w.dar.trim(),camp:w.camp,type:w.type,status:w.pub?"Published":"Draft",active:w.pub,tiers:w.tiers.slice().sort(),att:0,slots:w.n,min:w.min,max:w.max,qs:w.qs.map(q=>({...q,opts:(q.opts||[]).map(o=>({...o}))})),appsBase:0,wBase:0,
    products:w.type==="Product"?w.prods.filter(p=>p.on).map(p=>`${p.name.split(" · ")[0]} (${p.mode==="Gift"?"gifted":"loan"})`).join(", "):w.type==="Service"?w.svc:w.branches.join(", "),place:w.places.join(", "),role:w.roles.join(", "),channels:"Instagram Reels, TikTok",interests:"—",reminder:w.rem,
    trk:{kind:"none"},team:[],act:[["Gamal Admin","created this concept","just now"]]});
  if(cp) cp.free=Math.max(0,cp.free-w.n);
  if(!quiet) yToast("ok",`“${w.en.trim()}” created`,`#${no} · ${w.pub?"Published — creators can apply now":"Saved as a Draft"}`);
  return id; }
function cncWnext(){ const w=CNC.w, h=location.hash.slice(1), step=+(h.match(/^concept-new-(\d)/)||[0,1])[1]; if(!w||isNaN(step)) return;
  w.pop=null; const E=cncWv(w,step); if(E.length){ w.show[step]=true; const oe=E.find(e=>/^cncQo/.test(e.f)); if(oe) w.optOpen=+oe.f.slice(5); render(true); let f=document.getElementById(E[0].f); const om=E[0].f.match(/^cncQo(\d+)$/); if(om) f=[...document.querySelectorAll(`[data-cnc-opt^="${om[1]}:"]`)].find(x=>!x.value.trim())||document.querySelector(`[data-cnc-oadd="${om[1]}"]`); f&&f.focus&&f.focus(); return; }
  if(step===6){ w.created=cncCreate(w); location.hash="concept-new-done"; return; }
  location.hash="concept-new-"+(step+1); }
function cncRtApply(k,id){ const ta=document.getElementById(id); if(!ta) return; ta.focus(); const s=ta.selectionStart, e=ta.selectionEnd, sel=ta.value.slice(s,e)||"text";
  const W={bold:["**","**"],italic:["_","_"],underline:["<u>","</u>"],strike:["~~","~~"],sub:["<sub>","</sub>"],sup:["<sup>","</sup>"],code:["`","`"],link:["[","](https://)"],al:['<p align="left">',"</p>"],ac:['<p align="center">',"</p>"],ar:['<p align="right">',"</p>"]};
  const P={h2:"## ",h3:"### ",quote:"> ",ul:"- ",ol:"1. "};
  if(k==="undo"||k==="redo"){ document.execCommand(k); return; }
  if(k==="attach"){ toast("Attach files after the concept is created"); return; }
  let txt; if(W[k]) txt=W[k][0]+sel+W[k][1]; else if(P[k]) txt=sel.split("\n").map(l=>P[k]+l).join("\n"); else if(k==="table") txt="\n| Column | Column |\n| --- | --- |\n| | |\n"; else return;
  ta.setSelectionRange(s,e); if(!document.execCommand("insertText",false,txt)){ ta.setRangeText(txt,s,e,"end"); ta.dispatchEvent(new Event("input",{bubbles:true})); } }

/* ---------- route-once + post-render ---------- */
function cncOnce(h,fn){ if(CNC.last===h) return; const prev=CNC.last; CNC.last=h; fn(prev); }
function cncPostRender(){ cncOpenCampGroup();
  const p=$("#cncPop"); if(p){ const b=$(`[data-cnc-menu="${CNC.pop}"]`); if(!b){ CNC.pop=null; p.remove(); return; } const r=b.getBoundingClientRect(), hgt=p.offsetHeight, wd=p.offsetWidth;
    let top=r.bottom+6; if(top+hgt>innerHeight-8) top=Math.max(8,r.top-hgt-6); p.style.top=top+"px"; p.style.left=Math.max(8,Math.min(innerWidth-wd-8,r.right-wd))+"px"; p.style.right="auto"; }
  if(CNC.sheet||document.querySelector(".cnc-wiz")) document.body.style.overflow="hidden";
  if(CNC.keepY!=null){ const y=CNC.keepY; CNC.keepY=null; scrollTo(0,y); } }

/* ---------- registration ---------- */
routes["cnc-list"]=vCncList; routes["cnc-req"]=vCncReq; routes["cnc-page"]=vCncPage; routes["cnc-new"]=vCncNew;
MODNAV["cnc-list"]="concepts"; MODNAV["cnc-page"]="concepts"; MODNAV["cnc-new"]="concepts"; MODNAV["cnc-req"]="concept-requests";
MODROUTES.push(h=>{
  if(/^concepts(-actions|-empty|-deactivate|-deactivated|-activate)?$/.test(h)) return {r:"cnc-list"};
  if(/^concept-requests(-(actions|reject|answers|empty|accept3))?$/.test(h)) return {r:"cnc-req"};
  if(/^concept-new(-[1-6](-(pickcampaign|addproduct|mood|noquestions|type|options))?|-done)?$/.test(h)) return {r:"cnc-new"};
  const m=h.match(/^concept-(.+)$/); if(m&&cncSplit(m[1])) return {r:"cnc-page"};
  return null; });

/* ---------- events ---------- */
addEventListener("hashchange",()=>{ if(CNC.sheet&&CNC.sheet.k==="camp") CNC.sheet=null; },true); /* campaign answers belong to the page they were opened on */
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-cnc-tab],[data-cnc-rtab],[data-cnc-chip],[data-cnc-rchip],[data-cnc-view],[data-cnc-menu],[data-cnc-go],[data-cnc-dlg],[data-cnc-do],[data-cnc-acc],[data-cnc-backup],[data-cnc-ans],[data-cnc-shclose],[data-cnc-copy],[data-cnc-del],[data-cnc-pub],[data-cnc-bulk],[data-cnc-bulkbk],[data-cnc-rclear],[data-cnc-rclearf],[data-cnc-clear],[data-cnc-qc],[data-cnc-qc-clear],[data-cnc-attach-any],[data-cnc-stage],[data-cnc-addq],[data-cnc-brief],[data-cnc-vid],[data-cnc-vacc],[data-cnc-vchg],[data-cnc-timer],[data-cnc-code],[data-cnc-appt],[data-cnc-wclose],[data-cnc-pick],[data-cnc-prod],[data-cnc-mode],[data-cnc-addprod],[data-cnc-wstage],[data-cnc-qreq],[data-cnc-qdel],[data-cnc-addwq],[data-cnc-again],[data-cnc-camp],[data-cnc-addsel],[data-cnc-wpop-close],[data-cnc-ms],[data-cnc-msrm],[data-cnc-msadd],[data-cnc-rt],[data-cnc-qt],[data-cnc-qtype],[data-cnc-oedit],[data-cnc-odone],[data-cnc-oadd],[data-cnc-odel],[data-cnc-act]");
  if(CNC.w&&CNC.w.pop&&!e.target.closest(".cnc-wpop")&&!(t&&(t.dataset.cncPick!==undefined||t.dataset.cncAddprod!==undefined||t.dataset.cncMs||t.dataset.cncQt))){ CNC.w.pop=null; CNC.w.q=""; if(!t){ render(true); return; } }
  const ra=!t&&!CNC.pop&&e.target.closest("[data-cnc-rowans]"); if(ra&&!e.target.closest("a,button,input,label,.cb,.cnc-acx")){ cncOpenSheet({k:"ans",id:ra.dataset.cncRowans},`button.cnc-nm[data-cnc-ans="${ra.dataset.cncRowans}"]`); return; }
  if(!t){ if(CNC.pop&&(!e.target.closest("#cncPop")||e.target.closest("[role=menuitem]"))){ CNC.pop=null; render(); } return; }
  const d=t.dataset;
  if(d.cncMenu){ e.stopPropagation(); CNC.pop=CNC.pop===d.cncMenu?null:d.cncMenu; render(); if(CNC.pop) $("#cncPop button:not([disabled])")?.focus({preventScroll:true}); else t.focus(); return; }
  if(CNC.pop&&!t.closest("#cncPop")) CNC.pop=null;
  if(d.cncTab){ CNC.tab=d.cncTab; CNC.sel.clear(); render(); return; }
  if(d.cncRtab){ CNC.rtab=d.cncRtab; CNC.rsel.clear(); render(); return; }
  if(d.cncChip){ CNC.chips.has(d.cncChip)?CNC.chips.delete(d.cncChip):CNC.chips.add(d.cncChip); render(); return; }
  if(d.cncRchip){ CNC.rchips.has(d.cncRchip)?CNC.rchips.delete(d.cncRchip):CNC.rchips.add(d.cncRchip); render(); return; }
  if(d.cncView){ if(t.closest(".cnc-card")&&location.hash.slice(1).startsWith("concepts")) { CNC.view=d.cncView; render(); } else toast("Card view is coming for applications"); return; }
  if(d.cncClear!==undefined){ CNC.chips.clear(); CNC.q=""; CNC.tab="All"; render(); return; }
  if(d.cncRclearf!==undefined){ CNC.rchips.clear(); CNC.rq=""; CNC.rtab="All"; CNC.rqc=null; render(); return; }
  if(d.cncQc&&!d.cncGo){ CNC.rqc=d.cncQc; CNC.rtab="All"; return; } /* let the link navigate */
  if(d.cncQcClear!==undefined){ CNC.rqc=null; render(); return; }
  if(d.cncGo){ CNC.pop=null; if(d.cncQc) CNC.rqc=d.cncQc; if(location.hash.slice(1)===d.cncGo) render(); else location.hash=d.cncGo; return; }
  if(d.cncDlg){ CNC.pop=null; render(); cncDlg(d.cncDlg,d.id); return; }
  if(d.cncAct){ const k=cncOf(d.cncAct); if(k&&k.status==="Published") cncDlg(k.active?"deactivate":"activate",k.id); return; }
  if(d.cncAttachAny!==undefined){ cncDlg("attach",""); return; }
  if(d.cncShclose!==undefined){ cncCloseSheet(); return; }
  if(d.cncAns){ CNC.pop=null; cncOpenSheet({k:"ans",id:d.cncAns},`button.cnc-nm[data-cnc-ans="${d.cncAns}"]`); return; }
  if(d.cncVid){ const [cid,c]=d.cncVid.split(":"); cncOpenSheet({k:"vid",cid,c},t); return; }
  if(d.cncAcc){ CNC.pop=null; cncAccept([d.cncAcc]); return; }
  if(d.cncBackup){ CNC.pop=null; cncBackup([d.cncBackup]); return; }
  if(d.cncBulkbk!==undefined){ cncBackup([...CNC.rsel]); return; }
  if(d.cncRclear!==undefined){ CNC.rsel.clear(); render(); return; }
  if(d.cncBulk){ if(d.cncBulk==="clear"){ CNC.sel.clear(); render(); return; } const L=[...CNC.sel].map(cncOf).filter(k=>k&&k.status==="Draft"); L.forEach(k=>{ k.status="Published"; k.active=true; }); CNC.sel.clear(); yToast(L.length?"ok":"warn",L.length?`${cncPl(L.length,"draft")} published`:"No drafts selected",L.length?"Creators in the picked tiers can apply now.":"Only Draft concepts can be published."); render(); return; }
  if(d.cncCopy){ CNC.pop=null; render(); const ok=()=>toast("Apply link copied"); try{ navigator.clipboard.writeText(d.cncCopy).then(ok,ok); }catch(err){ ok(); } return; }
  if(d.cncDel){ const k=cncOf(d.cncDel); CNC.pop=null; if(k&&k.status==="Draft"){ const ar=CNC_MORE.includes(k)?CNC_MORE:OB_CONCEPTS; ar.splice(ar.indexOf(k),1); yToast("ok",`“${k.en}” deleted`,"Drafts can be deleted because nobody has applied yet."); } render(); return; }
  if(d.cncPub){ const k=cncOf(d.cncPub); CNC.pop=null; if(k){ k.status="Published"; k.active=true; yToast("ok",`“${k.en}” published`,"Creators in the picked tiers can apply now."); } render(); return; }
  if(d.cncStage){ CNC.stage=d.cncStage; render(); return; }
  if(d.cncAddq){ const k=cncOf(d.cncAddq); k.qs.push({stage:CNC.stage,type:"Text",req:false,en:"Anything you want to tell the brand?",ar:"في حاجة حابة تقوليها للبراند؟"}); yToast("ok","Question added",`Asked ${CNC.stage==="before"?"before filming":"after posting"} in English and Arabic.`); render(); return; }
  if(d.cncBrief){ const k=cncOf(d.cncBrief); k.team.filter(x=>x.brief==="Not sent").forEach(x=>{ x.brief="Sent"; x.briefAt="20 Dec, now"; if(!x.file) x.file="page.pdf · shared file"; }); yToast("ok","Brief sent","Creators see it in the app now."); render(); return; }
  if(d.cncVacc!==undefined||d.cncVchg!==undefined){ const s=CNC.sheet, k=cncOf(s.cid), x=k&&k.team.find(y=>y.c===s.c), note=$("#cncNote"); if(!x) return;
    if(d.cncVchg!==undefined){ if(!note.value.trim()){ note.setAttribute("aria-invalid","true"); note.focus(); toast("Write a note so the creator knows what to change"); return; } x.note=note.value; x.video="Changes requested"; yToast("ok","Changes requested",`${cncCr(x.c).name} sees your note in the app.`); }
    else { x.video="Accepted"; x.st="Done"; x.paid=true; if(k.vid){ k.vid.rev=Math.max(0,k.vid.rev-1); k.vid.ok++; } yToast("ok","Video accepted",`${cncCr(x.c).name}’s payout of ${cncLE(cncPrice(cncCr(x.c)))} is locked.`); }
    cncCloseSheet(); return; }
  if(d.cncTimer){ const k=cncOf(d.cncTimer), ns=k.team.filter(x=>!x.code); if(ns.length){ yToast("warn","Send promo codes first",`${ns.map(x=>cncCr(x.c).name).join(", ")} ${ns.length>1?"have":"has"} no code yet.`); return; } k.trk.timer="20 Dec"; yToast("ok","Timer started",`Creators have ${k.trk.days} days.`); render(); return; }
  if(d.cncCode){ const [cid,c]=d.cncCode.split(":"), k=cncOf(cid), x=k.team.find(y=>y.c===c); if(!x.code){ x.code="GLOW"+cncCr(c).name.split(" ")[0].toUpperCase()+"15"; x.codeAt="20 Dec"; x.used=0; if(x.brief==="Not sent"){ x.brief="Sent"; x.briefAt="20 Dec"; x.file="brief-"+c+".pdf · own file"; } yToast("ok","Promo code sent",`${x.code} sent to ${cncCr(c).name}.`); } else toast(`${x.code} sent again to ${cncCr(c).name}`); render(); return; }
  if(d.cncAppt){ const k=cncOf(d.cncAppt); k.trk.slots.push(["Mall of Arabia","23 Dec","12:00 – 14:00","2 of 2 free"]); yToast("ok","Appointment added","Mall of Arabia · 23 Dec · 12:00 – 14:00"); render(); return; }
  if(d.cncDo){ const a=d.cncDo, id=d.id;
    if(a==="reroll"){ const k=cncOf(id), base=k.id+"-copy"; let nid=base,i=2; while(cncOf(nid)) nid=base+"-"+(i++); const cp=JSON.parse(JSON.stringify(k)); Object.assign(cp,{id:nid,no:Math.max(...OB_CONCEPTS.map(c=>c.no))+1,en:k.en+" (copy)",ar:k.ar+" (نسخة)",status:"Draft",active:false,att:0,team:[],appsBase:0,wBase:0,trk:{kind:"none"},act:[["Gamal Admin",`re-rolled “${k.en}”`,"just now"]]}); delete cp.vid; delete cp.budget; OB_CONCEPTS.unshift(cp); M.close(); yToast("ok","Draft copy created",`“${cp.en}” · #${cp.no}`,"Open",()=>location.hash="concept-"+nid); render(); return; }
    if(a==="cancel"){ const k=cncOf(id); k.status="Canceled"; k.active=false; cncReqAll().filter(r=>r.concept===id&&cncCanDecide(r)).forEach(r=>{ r.st="Admin rejected"; r.link="—"; }); M.close(); yToast("ok",`“${k.en}” canceled`,"Applications closed and creators were notified."); render(); return; }
    if(a==="attach"){ const k=cncOf(id), cid=CNC.attSel, c=cid&&cncCr(cid); if(!c) return; k.att++; k.team.push({c:cid,how:"Added by AM",st:"Running",brief:"Not sent",briefAt:"",file:"page.pdf · shared file",step:"Waiting",video:"Not submitted",late:!!(k.trk&&k.trk.kind==="product"),date:""});
      const r=cncReqAll().find(x=>x.concept===id&&x.c===cid&&cncCanDecide(x)); if(r) r.st="Admin approved"; M.close(); yToast("ok",`${c.name} attached`,`Added by AM to “${k.en}” · ${cncLE(cncPrice(c))} locked.`); render(); return; }
    if(a==="reject"){ const r=cncReqOf(id), cm=$("#cncRC",M); if(!cm.value.trim()){ cm.setAttribute("aria-invalid","true"); $("#cncRCe",M).hidden=false; cm.focus(); return; }
      r.st="Admin rejected"; r.link="—"; r.reason=$("#cncRR",M).value; r.comment=cm.value; const c=cncCr(r.c); CNC.rsel.delete(id); M.close();
      const nx=cncReqAll().find(x=>x.st==="Applicant"); if(CNC.sheet) CNC.sheet=null; yToast("ok",`${c.name} rejected`,nx?`Next up: ${cncCr(nx.c).name}`:"No more applications waiting.");
      if(nx&&location.hash.slice(1).startsWith("concept-requests")) cncOpenSheet({k:"ans",id:nx.id}); else render(); return; }
    if(a==="accept"){ M.close(); cncAccept([...CNC.rsel]); return; }
    if(a==="deactivate"||a==="activate"){ const k=cncOf(id); k.active=a==="activate"; M.close(); cncToastOk(`“${k.en}” ${a==="activate"?"activated":"deactivated"}`); render(); cncAfter(()=>$(`[data-cnc-act="${id}"]`)?.focus()); return; }
    if(a==="setdate"){ const k=cncOf(id), x=k.team.find(y=>y.c===d.c), a1=$("#cncD1",M).value, a2=$("#cncD2",M).value; if(!a1||!a2||a2<a1){ $("#cncDe",M).hidden=false; $("#cncD2",M).setAttribute("aria-invalid","true"); $("#cncD2",M).focus(); return; }
      const f=s=>new Date(s+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}); x.date=`${f(a1)} → ${f(a2)}`; M.close(); yToast("ok","Delivery date saved",`${cncCr(x.c).name}: ${x.date}`); render(); return; } }
  /* wizard */
  const w=CNC.w;
  if(d.cncWclose!==undefined){ const was=w&&!w.created; CNC.w=null; location.hash="concepts"; if(was) toast("Nothing was saved"); return; }
  if(d.cncAgain!==undefined){ CNC.w=cncDraft(); const cp=cncCamp(CNC.w.camp); if(cp.free<1){ const alt=Object.keys(CNC_CP).find(k=>CNC_CP[k].free>0); if(alt) CNC.w.camp=alt; } CNC.w.n=Math.min(CNC.w.n,Math.max(cncCamp(CNC.w.camp).free,1)); CNC.w.en=""; CNC.w.den=""; CNC.last="concept-new-x"; location.hash="concept-new-1"; return; }
  if(!w) return;
  const wOpen=(k)=>{ w.pop=w.pop===k?null:k; w.q=""; render(true); if(w.pop) cncAfter(()=>$("#cncPopQ")?.focus({preventScroll:true})); };
  if(d.cncPick!==undefined){ wOpen("camp"); return; }
  if(d.cncCamp){ w.camp=d.cncCamp; w.pop=null; w.q=""; w.show[1]=false; w.n=Math.min(Number.isNaN(w.n)?8:w.n,Math.max(cncCamp(w.camp).free,1)); const L=cncProdList(cncCamp(w.camp).brand).filter(x=>x[2]); w.prods=L.slice(0,2).map((x,i)=>({name:x[0],on:i===0,mode:i===0?"Gift":"Loan"})); w.branches=[]; render(true); cncAfter(()=>$("#cncWn")?.focus()); return; }
  if(d.cncWpopClose!==undefined){ const k=w.pop; w.pop=null; w.q=""; render(true); if(k==="prod") cncAfter(()=>$("#cncAddProd")?.focus()); return; }
  if(d.cncAddsel!==undefined){ const n=w.psel.size; w.psel.forEach(nm=>w.prods.push({name:nm,on:true,mode:"Gift"})); w.psel=new Set(); w.pop=null; w.q=""; render(true); if(n) toast(n===1?"1 product added":n+" products added"); cncAfter(()=>$("#cncAddProd")?.focus()); return; }
  if(d.cncMs){ wOpen(d.cncMs); return; }
  if(d.cncMsrm){ const k=d.cncMsrm; w[k]=w[k].filter(x=>x!==d.v); render(true); cncAfter(()=>$("#cncMS"+k)?.focus()); return; }
  if(d.cncMsadd){ const k=d.cncMsadd, v=w.q.trim(), L=k==="places"?CNC_PLACES:CNC_ROLES; if(!v){ toast("Type the new option in the search box first"); $("#cncPopQ")?.focus(); return; } if(!L.some(o=>cncLow(o)===cncLow(v))) L.push(v); const o=L.find(x=>cncLow(x)===cncLow(v)); if(!w[k].includes(o)) w[k].push(o); w.q=""; render(true); cncAfter(()=>$("#cncPopQ")?.focus()); return; }
  if(d.cncRt){ cncRtApply(d.cncRt,d.for); return; }
  if(d.cncQt){ wOpen("qt:"+d.cncQt); return; }
  if(d.cncQtype){ const i=+d.cncQtype, q=w.qs[i]; q.type=d.v; if(q.type==="Select"&&!(q.opts&&q.opts.length)){ q.opts=[{en:"",ar:""},{en:"",ar:""}]; w.optOpen=i; } w.pop=null; w.q=""; render(true); cncAfter(()=>document.getElementById(q.en?"cncQt"+i:"cncQen"+i)?.focus()); return; }
  if(d.cncOedit){ w.optOpen=+d.cncOedit; render(true); cncAfter(()=>document.getElementById(`cncO${d.cncOedit}e0`)?.focus()); return; }
  if(d.cncOdone){ w.optOpen=null; render(true); return; }
  if(d.cncOadd){ const i=+d.cncOadd; (w.qs[i].opts=w.qs[i].opts||[]).push({en:"",ar:""}); render(true); cncAfter(()=>document.getElementById(`cncO${i}e${w.qs[i].opts.length-1}`)?.focus()); return; }
  if(d.cncOdel){ const [i,j]=d.cncOdel.split(":").map(Number); w.qs[i].opts.splice(j,1); render(true); return; }
  if(d.cncProd){ const p=w.prods[+d.cncProd]; p.on=!p.on; render(true); return; }
  if(d.cncMode){ const p=w.prods[+d.cncMode]; p.mode=p.mode==="Gift"?"Loan":"Gift"; render(true); return; }
  if(d.cncAddprod!==undefined){ w.psel=new Set(); wOpen("prod"); return; }
  if(d.cncWstage){ w.stage=d.cncWstage; render(true); return; }
  if(d.cncQreq){ const q=w.qs[+d.cncQreq]; q.req=!q.req; render(true); return; }
  if(d.cncQdel){ const i=+d.cncQdel; w.qs.splice(i,1); if(w.optOpen===i) w.optOpen=null; else if(w.optOpen>i) w.optOpen--; w.pop=null; render(true); toast("Question removed"); return; }
  if(d.cncAddwq!==undefined){ w.qs.push({stage:w.stage,type:null,req:false,en:"",ar:"",opts:[]}); w.pop="qt:"+(w.qs.length-1); w.q=""; render(true); cncAfter(()=>$("#cncPopQ")?.focus()); return; }
});
document.addEventListener("change",e=>{ const t=e.target;
  if(t.dataset.cncSel){ t.checked?CNC.sel.add(t.dataset.cncSel):CNC.sel.delete(t.dataset.cncSel); render(); return; }
  if(t.dataset.cncRsel){ t.checked?CNC.rsel.add(t.dataset.cncRsel):CNC.rsel.delete(t.dataset.cncRsel); render(); return; }
  if(t.dataset.cncSelall==="c"){ pgRows("concepts",cncRows()).forEach(c=>t.checked?CNC.sel.add(c.id):CNC.sel.delete(c.id)); render(); return; }
  if(t.dataset.cncSelall==="r"){ pgRows("requests",cncRRows()).forEach(r=>t.checked?CNC.rsel.add(r.id):CNC.rsel.delete(r.id)); render(); return; }
  if(t.name==="cncAtt"){ CNC.attSel=t.value; const b=$("#cncAttBtn",M); if(b) b.disabled=false; return; }
  const w=CNC.w; if(!w) return;
  if(t.dataset.cncPsel){ const v=t.dataset.cncPsel; t.checked?w.psel.add(v):w.psel.delete(v); render(true); return; }
  if(t.dataset.cncMsv){ const k=t.dataset.cncMsv, v=t.value; w[k]=t.checked?[...w[k],v]:w[k].filter(x=>x!==v); render(true); return; }
  if(t.name==="cncPub"){ w.pub=t.value==="true"; render(true); return; }
  if(t.name==="cncType"){ w.type=t.value; w.show[2]=false; render(true); return; }
  if(t.dataset.cncTier){ const n=+t.dataset.cncTier; w.tiers=t.checked?[...new Set([...w.tiers,n])]:w.tiers.filter(x=>x!==n); render(true); return; }
  if(t.dataset.cncBranch){ const b=t.dataset.cncBranch; w.branches=t.checked?[...w.branches,b]:w.branches.filter(x=>x!==b); render(true); return; }
  if(t.dataset.cncW&&t.tagName==="SELECT"){ w[t.dataset.cncW]=t.value; render(true); return; }
  if(t.dataset.cncQ!=null&&t.tagName==="SELECT"){ w.qs[+t.dataset.cncQ].type=t.value; render(true); return; }
});
document.addEventListener("input",e=>{ const t=e.target;
  if(t.id==="cncQ"){ CNC.q=t.value; render(true); return; }
  if(t.id==="cncRQ"){ CNC.rq=t.value; render(true); return; }
  if(t.id==="cncRC"&&t.value.trim()){ t.removeAttribute("aria-invalid"); const er=$("#cncRCe",M); if(er) er.hidden=true; }
  if(t.id==="cncNote"){ const s=CNC.sheet, k=s&&cncOf(s.cid), x=k&&k.team.find(y=>y.c===s.c); if(x) x.note=t.value; if(t.value.trim()) t.removeAttribute("aria-invalid"); return; }
  const w=CNC.w; if(!w) return;
  if(t.dataset.cncW&&t.tagName!=="SELECT"){ const k=t.dataset.cncW; w[k]=["n","min","max"].includes(k)?(t.value===""?NaN:+t.value):t.value; render(true); return; }
  if(t.dataset.cncQ!=null&&t.tagName!=="SELECT"){ w.qs[+t.dataset.cncQ][t.dataset.k]=t.value; render(true); return; }
  if(t.dataset.cncOpt){ const [i,j]=t.dataset.cncOpt.split(":").map(Number); w.qs[i].opts[j][t.dataset.k]=t.value; render(true); return; }
  if(t.id==="cncPopQ"){ w.q=t.value; render(true); return; }
});
document.addEventListener("submit",e=>{ if(e.target.id==="cncWf"){ e.preventDefault(); cncWnext(); } });
document.addEventListener("keydown",e=>{
  if(e.key==="Enter"&&e.target.id==="cncPopQ"){ e.preventDefault(); const w=CNC.w; if(w&&(w.pop==="places"||w.pop==="roles")) $(`[data-cnc-msadd="${w.pop}"]`)?.click(); else $(".cnc-wpop .cnc-popt:not([disabled])")?.click(); return; }
  if(e.key==="Enter"&&e.target.closest&&e.target.closest(".cnc-wpop")) { if(e.target.tagName==="INPUT") e.preventDefault(); }
  if(e.key==="Escape"){ if(M.open) return;
    if(CNC.pop){ const b=$(`[data-cnc-menu="${CNC.pop}"]`); CNC.pop=null; const h=location.hash.slice(1); if(/-actions$/.test(h)) cncSettle(h.replace(/-actions$/,"")); render(); b&&document.contains(b)&&b.focus(); e.stopPropagation(); return; }
    if(CNC.sheet){ cncCloseSheet(); e.stopPropagation(); return; }
    if(CNC.w&&CNC.w.pop&&document.querySelector(".cnc-wiz")){ const k=CNC.w.pop; CNC.w.pop=null; CNC.w.q=""; render(true); const sel=k==="camp"?"[data-cnc-pick]":k==="prod"?"#cncAddProd":k.startsWith("qt:")?"#cncQt"+k.slice(3):"#cncMS"+k; cncAfter(()=>$(sel)?.focus()); e.stopPropagation(); return; }
    if(document.querySelector(".cnc-wiz")&&!e.defaultPrevented){ $("[data-cnc-wclose]")?.focus(); return; } }
  if(e.key==="Tab"&&CNC.sheet){ const sh=$(".cnc-sheet"); if(!sh) return; const f=[...sh.querySelectorAll("a[href],button:not([disabled]),input,textarea,select,[tabindex='0']")]; if(!f.length) return;
    if(!sh.contains(document.activeElement)){ e.preventDefault(); f[0].focus(); return; }
    if(e.shiftKey&&document.activeElement===f[0]){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey&&document.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus(); } }
  if(e.key==="Tab"&&CNC.pop&&e.target.closest&&e.target.closest("#cncPop")){ CNC.pop=null; render(); }
  if((e.key==="ArrowRight"||e.key==="ArrowLeft")&&e.target.closest&&e.target.closest(".cnc-tabs[role=tablist],.cnc-seg")){ const L=[...e.target.closest("[role=tablist]").querySelectorAll("[role=tab]")], i=L.indexOf(e.target); if(i<0) return; e.preventDefault(); const n=L[(i+(e.key==="ArrowRight"?1:-1)+L.length)%L.length]; n.click(); cncAfter(()=>{ const sel=n.getAttribute("data-cnc-tab")?`[data-cnc-tab="${n.dataset.cncTab}"]`:n.dataset.cncRtab?`[data-cnc-rtab="${n.dataset.cncRtab}"]`:n.dataset.cncStage?`[data-cnc-stage="${n.dataset.cncStage}"]`:`[data-cnc-wstage="${n.dataset.cncWstage}"]`; $(sel)?.focus(); }); }
});
