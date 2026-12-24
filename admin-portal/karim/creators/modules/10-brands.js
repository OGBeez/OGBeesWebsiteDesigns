/* ==== Brand Management (Figma "Admin Portal..." sections 25 Brands, 26 Brand branches, 27 Brand products) ====
   Prefix br2 / BR2. Owns the shared sample data var OB_BRANDS (read by the campaigns and concepts modules).
   SAMPLE DATA: every brand, branch, product, contact and number below is sample data for design review. */

/* ---------- shared sample data ---------- */
var OB_BRANDS=(function(){
  const P=(id,name,ar,desc,type,gift,img,used,status)=>({id,name,ar,desc,type,gift,img,used,status:status||"Active"});
  const R=(id,name,ar,area,desc,map,used,next,status,live)=>({id,name,ar,area,desc,map,used,next,status:status||"Active",live:!!live});
  return [
  {id:"raw-african",logo:"assets/brand-raw-african.png",num:186,name:"Raw African",ar:"رو أفريكان",briefEn:"Natural African skincare made in Egypt: shea butter, black soap and vitamin C serums.",briefAr:"",web:"rawafrican.net",interests:["Beauty","Skincare"],cat:"Beauty",tone:"g",active:true,added:"15 Dec 2026",contact:"Hana Mostafa",portal:"Has access since 15 Dec",
   branches:[R("cairo-festival-city","Cairo Festival City","كايرو فستيفال سيتي","New Cairo, Cairo","New Cairo · Ring Road","https://maps.app.goo.gl/cfc186",2,"18 Dec, 11:00","Active",true),R("mall-of-arabia","Mall of Arabia","مول العرب","6th of October, Giza","6th of October","",1,"19 Dec, 16:00","Active",true)],
   products:[P("vitamin-c-serum","Vitamin C serum","سيروم فيتامين سي","30 ml · skincare","Physical",true,"ugc-serum",2),P("night-cream","Night cream","كريم ليلي","50 ml","Physical",true,null,0),P("raw-african-voucher","Raw African app voucher","قسيمة تطبيق رو أفريكان","Promo code","Digital",false,null,0),P("velvet-lipstick","Velvet lipstick","أحمر شفاه مخملي","Shade 04","Physical",true,"ugc-lipstick",1)],
   log:[["15 Dec 2026","Brand created by Gamal Admin"],["15 Dec 2026","Hana Mostafa invited to the brand portal"],["16 Dec 2026","Campaign “Winter glow” published"]]},
  {id:"breadfast",logo:"assets/brand-breadfast.png",num:185,name:"Breadfast",ar:"بريدفاست",briefEn:"Groceries and fresh bakery delivered to your door every morning.",briefAr:"بقالة ومخبوزات طازجة توصل لباب بيتك كل صباح.",web:"breadfast.com",interests:["Food & Beverage"],cat:"Food & Beverage",tone:"r",active:true,added:"2 Dec 2026",contact:"Omar Saleh",portal:"Has access since 2 Dec",
   branches:[R("zamalek","Zamalek","الزمالك","Zamalek, Cairo","26th of July St.","https://maps.app.goo.gl/zmk185",1,"","Active",true),R("maadi","Maadi","المعادي","Maadi, Cairo","Road 9","https://maps.app.goo.gl/mad185",0,""),R("fifth-settlement","Fifth Settlement","التجمع الخامس","New Cairo, Cairo","90th St.","https://maps.app.goo.gl/tgm185",0,"")],
   products:[P("breakfast-box","Breakfast box","صندوق الفطار","Serves 2","Physical",true,"ugc-latte",1),P("bakery-bundle","Fresh bakery bundle","باقة المخبوزات","6 pieces","Physical",true,null,0),P("cold-brew","Cold brew","قهوة باردة","1 L","Physical",false,null,1),P("breadfast-plus","Breadfast Plus · 1 month","بريدفاست بلس شهر","Subscription","Digital",false,null,0),P("granola-jar","Granola jar","برطمان جرانولا","400 g","Physical",true,null,0),P("organic-eggs","Organic eggs","بيض أورجانيك","12 pieces","Physical",false,null,0)],
   log:[["2 Dec 2026","Brand created by Karim S."]]},
  {id:"juhayna",logo:"assets/brand-juhayna.png",num:184,name:"Juhayna",ar:"جهينة",briefEn:"Egypt’s dairy and juice brand.",briefAr:"",web:"",interests:["Food & Beverage"],cat:"Food & Beverage",tone:"b",active:true,added:"28 Nov 2026",contact:"",portal:"",
   branches:[R("juhayna-6-october","Juhayna factory outlet","منفذ مصنع جهينة","6th of October, Giza","Industrial zone","https://maps.app.goo.gl/jhy184",0,"")],
   products:[P("acai-bowl","Acai bowl","وعاء أساي","Large · in store","Physical",false,"ugc-acai",1),P("pure-juice","Pure juice 1 L","عصير بيور ١ لتر","Orange","Physical",true,null,0),P("greek-yogurt","Greek yogurt","زبادي يوناني","Pack of 4","Physical",true,null,0)],
   log:[["28 Nov 2026","Brand created by Gamal Admin"]]},
  {id:"oppo",logo:"assets/brand-oppo.png",num:183,name:"OPPO",ar:"أوبو",briefEn:"Smartphones and smart devices.",briefAr:"هواتف ذكية وأجهزة ذكية.",web:"oppo.com/eg",interests:["Tech","Mobiles"],cat:"Tech",tone:"g",active:true,added:"20 Nov 2026",contact:"Laila Gamal",portal:"Has access since 21 Nov",
   branches:[R("sheikh-zayed","Sheikh Zayed","الشيخ زايد","Sheikh Zayed, Giza","Arkan Plaza","https://maps.app.goo.gl/szd183",1,"22 Dec, 10:00","Active",true),R("city-stars","City Stars","سيتي ستارز","Nasr City, Cairo","Phase 2","https://maps.app.goo.gl/cst183",0,""),R("mall-of-egypt","Mall of Egypt","مول مصر","6th of October, Giza","Ground floor","https://maps.app.goo.gl/moe183",0,""),R("san-stefano","San Stefano","سان ستيفانو","San Stefano, Alexandria","Corniche","https://maps.app.goo.gl/sst183",0,"")],
   products:[P("reno12-voucher","OPPO Reno12 launch voucher","قسيمة إطلاق أوبو رينو ١٢","EGP 1,000 off · promo code","Digital",false,"ugc-phone",1),P("runner-sneakers","Runner sneakers","حذاء جري","Sizes 38–45","Physical",true,"ugc-sneakers",0,"Inactive")],
   log:[["20 Nov 2026","Brand created by Karim S."]]},
  {id:"rabbit",logo:"assets/brand-rabbit.png",num:182,name:"Rabbit",ar:"رابيت",briefEn:"Groceries delivered in 20 minutes.",briefAr:"بقالة توصلك في ٢٠ دقيقة.",web:"rabbitmart.com",interests:["Groceries"],cat:"Groceries",tone:"a",active:true,added:"12 Nov 2026",contact:"Ziad Fathy",portal:"Has access since 12 Nov",
   branches:[R("heliopolis","Heliopolis","مصر الجديدة","Heliopolis, Cairo","Korba","https://maps.app.goo.gl/hel182",0,""),R("nasr-city","Nasr City","مدينة نصر","Nasr City, Cairo","Abbas El Akkad","https://maps.app.goo.gl/nsr182",0,"")],
   products:[P("snack-box","Snack box","صندوق سناكس","Mixed","Physical",true,"ugc-burger",0),P("pasta-kit","Pasta kit","طقم مكرونة","Serves 4","Physical",true,"ugc-pasta",0),P("coffee-beans","Coffee beans","حبوب قهوة","250 g","Physical",true,null,0),P("rabbit-credit","Rabbit credit EGP 200","رصيد رابيت ٢٠٠ جنيه","Promo code","Digital",false,null,0),P("plant-pot","Desk plant","نبتة مكتب","Small","Physical",true,"ugc-plant",0)],
   log:[["12 Nov 2026","Brand created by Gamal Admin"]]},
  {id:"homzmart",logo:"assets/brand-homzmart.png",num:181,name:"Homzmart",ar:"هومزمارت",briefEn:"Furniture and home décor online.",briefAr:"أثاث وديكور للبيت أونلاين.",web:"homzmart.com",interests:["Home & Living"],cat:"Home & Living",tone:"n",active:true,added:"Today",contact:"",portal:"",branches:[],products:[],
   log:[["Today","Brand created by Gamal Admin"]]},
  {id:"cottonil",logo:"assets/brand-cottonil.png",num:180,name:"Cottonil",ar:"قطونيل",briefEn:"Cotton basics and kidswear.",briefAr:"ملابس قطنية أساسية وملابس أطفال.",web:"cottonilonline.com",interests:["Fashion","Kids"],cat:"Fashion",tone:"b",active:false,added:"1 Oct 2026",contact:"Mona Adel",portal:"Has access since 1 Oct",
   branches:[R("mohandessin","Mohandessin","المهندسين","Mohandessin, Giza","Shehab St.","https://maps.app.goo.gl/moh180",0,"","Inactive")],
   products:["Kids pyjama set","Cotton tee","Boxer pack","Socks pack","Hoodie","Leggings","Polo shirt","Tank top"].map((n,i)=>P("cottonil-"+(i+1),n,"","Cotton","Physical",true,i===0?"ugc-jeans":null,0,"Inactive")),
   log:[["1 Oct 2026","Brand created by Karim S."],["30 Nov 2026","Brand deactivated by Karim S."]]},
  {id:"noon",logo:"assets/brand-noon.png",num:179,name:"Noon",ar:"نون",briefEn:"The region’s online marketplace.",briefAr:"السوق الإلكتروني في المنطقة.",web:"noon.com",interests:["E-commerce"],cat:"E-commerce",tone:"a",active:true,added:"25 Sep 2026",contact:"Karim Nabil",portal:"Has access since 25 Sep",
   branches:[R("downtown","Downtown","وسط البلد","Downtown, Cairo","Talaat Harb","https://maps.app.goo.gl/dtn179",0,"","Inactive"),R("noon-hub","Nasr City hub","مركز مدينة نصر","Nasr City, Cairo","Pickup point","https://maps.app.goo.gl/nhb179",0,"")],
   products:[P("reed-diffuser","Reed diffuser","معطر أعواد","50 ml","Physical",false,"ugc-candle",0),P("noon-voucher","noon voucher EGP 300","قسيمة نون ٣٠٠ جنيه","Promo code","Digital",false,null,0),P("travel-case","Travel case","شنطة سفر","Cabin size","Physical",true,"ugc-suitcase",0)],
   log:[["25 Sep 2026","Brand created by Gamal Admin"]]}
  ].map(b=>(b.initials=b.name.split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase(),b));
})();

/* sample brand users (primary contact options) */
const BR2_USERS={"Hana Mostafa":["+20 100 123 4567","hana@rawafrican.net"],"Omar Saleh":["+20 122 555 0199","omar@breadfast.com"],"Laila Gamal":["+20 111 222 3344","laila@oppo.com"],"Ziad Fathy":["+20 109 876 5432","ziad@rabbitmart.com"],"Mona Adel":["+20 128 333 2211","mona@cottonil.com"],"Karim Nabil":["+20 100 765 4321","karim@noon.com"],"Sara Fouad":["+20 101 444 7788","sara@maisonnour.com"]};
const BR2_INT=["Beauty","Skincare","Fashion","Lifestyle","Kids","Food & Beverage","Groceries","Tech","Mobiles","Home & Living","E-commerce","Fitness","Pets","Travel"];
const BR2_AREAS=["Zamalek, Cairo","Maadi, Cairo","New Cairo, Cairo","Heliopolis, Cairo","Nasr City, Cairo","Downtown, Cairo","6th of October, Giza","Sheikh Zayed, Giza","Mohandessin, Giza","Smouha, Alexandria","San Stefano, Alexandria"];
/* local fallback campaigns, used only when the campaigns module (OB_CAMPAIGNS) is missing. Sample data. */
const BR2_CMPF={"raw-african":[{id:"winter-glow",num:356,name:"Winter glow",type:"UGC",status:"Published",concepts:2,videos:"12 of 20",budget:"22,500 LE"},{id:"summer-skin",num:301,name:"Summer skin",type:"UGC",status:"Completed",concepts:3,videos:"30 of 30",budget:"45,000 LE"}],
  breadfast:[{id:"ramadan-table",num:352,name:"Ramadan table",type:"UGC",status:"Published",concepts:3,videos:"8 of 24",budget:"18,000 LE"},{id:"morning-run",num:349,name:"Morning run",type:"UGC",status:"Published",concepts:2,videos:"10 of 16",budget:"12,400 LE"}],
  oppo:[{id:"reno12-launch",num:350,name:"Reno12 launch",type:"UGC",status:"Published",concepts:2,videos:"6 of 12",budget:"30,000 LE"}],
  rabbit:[{id:"20-minute-challenge",num:355,name:"20-minute challenge",type:"UGC",status:"Draft",concepts:1,videos:"0 of 8",budget:"—"}]};

/* ---------- state ---------- */
const BR2_HOST=[]; /* other modules that reuse this list framework and its events push a hash test here */
const BR2={tab:{b:"All",r:"All",p:"All"},q:{b:"",r:"",p:""},chip:{b:null,r:null,p:null},flt:{b:"Any",r:"Any",p:"Any"},hide:{b:[],r:[],p:[]},view:{b:"list",r:"list",p:"list"},per:{b:10,r:10,p:10},page:{b:0,r:0,p:0},
  pop:null,form:null,last:null,base:null,lastHash:null,saved:null,seq:190};

/* ---------- helpers ---------- */
const br2B=id=>OB_BRANDS.find(b=>b.id===id);
const br2AllR=()=>OB_BRANDS.flatMap(b=>b.branches.map(r=>({...r,_b:b})));
const br2AllP=()=>OB_BRANDS.flatMap(b=>b.products.map(p=>({...p,_b:b})));
const br2FindR=id=>{ for(const b of OB_BRANDS){ const r=b.branches.find(x=>x.id===id); if(r) return [r,b]; } return [null,null]; };
const br2FindP=id=>{ for(const b of OB_BRANDS){ const p=b.products.find(x=>x.id===id); if(p) return [p,b]; } return [null,null]; };
function br2St(b){ return !b.active?"Inactive":(!b.branches.length||!b.products.length)?"Setup not finished":"Active"; }
function br2Pill(s){ const k=s==="Active"?"g":s==="Inactive"?"n":"a"; return `<span class="ylpill sm ${k}"><i></i>${esc(s)}</span>`; }
function br2Ini(n){ const w=String(n||"?").trim().split(/\s+/); return (w.length>1?w[0][0]+w[1][0]:w[0].slice(0,2)).toUpperCase(); }
function br2Logo(b,sz){ return `<span class="br2logo t-${b.tone||"n"}${sz?" "+sz:""}" aria-hidden="true">${b.logo?`<img src="${b.logo}" alt="">`:br2Ini(b.name)}</span>`; }
function br2Slug(s,list){ let base=String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"item"; if(["new","branches","products","empty","noresults","saved"].includes(base)) base+="-1"; let id=base,i=2; while(list(id)) id=base+"-"+(i++); return id; }
function br2Cmp(b){ /* campaigns for a brand: campaigns module first, local fallback otherwise */
  const all=(typeof OB_CAMPAIGNS!=="undefined"&&Array.isArray(OB_CAMPAIGNS))?OB_CAMPAIGNS:null;
  if(all&&all.length) return all.filter(c=>c.brandId===b.id).map(c=>{ const nm=c.en&&c.en.t||(typeof c.name==="string"?c.name:c.name&&c.name.en)||c.nameEn||c.title||c.id;
    return {id:c.id,num:c.num||c.no||"",name:nm,type:c.type||"UGC",status:c.status||"Draft",concepts:Array.isArray(c.concepts)?c.concepts.length:(c.concepts??(Array.isArray(c.conceptIds)?c.conceptIds.length:"—")),
      videos:c.total!=null?`${c.del||0} of ${c.total}`:(c.videos||"—"),budget:c.spent!=null?(c.spent?fmt(c.spent)+" LE":"—"):(c.budgetUsed||(typeof c.budget==="number"?fmt(c.budget)+" LE":c.budget)||"—")}; });
  return BR2_CMPF[b.id]||[]; }
const br2Live=s=>/publish|live|running|active|in progress/i.test(s||"");
function br2CmpTxt(b){ const c=br2Cmp(b), l=c.filter(x=>br2Live(x.status)).length, d=c.filter(x=>/draft/i.test(x.status)).length; return l?`${l} live`:d?`${d} draft`:"—"; }
function br2Resolves(h){ return MODROUTES.some(f=>{ try{ const m=f(h); return m&&m.r!=="notfound"; }catch(e){ return false; } }); }
function br2CmpHref(c){ const h="campaign-"+c.id; return br2Resolves(h)?"#"+h:null; }
function br2NewCmpHash(b){ for(const h of ["campaign-new-"+b.id,"campaign-new","campaigns-new"]) if(br2Resolves(h)) return h; return "campaigns"; }
function br2Attn(b){ const a=[]; const st=br2St(b);
  if(!b.branches.length&&!b.products.length) a.push("Add a branch and a product to create the first campaign");
  else if(!b.branches.length) a.push("Add a branch to create the first campaign"); else if(!b.products.length) a.push("Add a product to create the first campaign");
  if(!b.ar) a.push("Arabic name missing"); if(!b.briefAr) a.push("Arabic brief missing");
  const nl=b.branches.filter(r=>!r.map).length; if(nl) a.push(`${nl} branch${nl>1?"es have":" has"} no location link`);
  return st==="Inactive"?[]:a; }
function br2Log(b,m){ (b.log=b.log||[]).push(["Today",m]); }
function br2Ext(){ return `<svg class="ic br2ext" aria-hidden="true"><use href="#i-br2-export"/></svg>`; }
(function(){ const s=document.querySelector("svg symbol"); if(s) s.parentNode.insertAdjacentHTML("beforeend",'<symbol id="i-br2-export" viewBox="0 0 24 24"><path d="M13 11l8.2-8.2M22 6.8V2h-4.8M11 2H9C4 2 2 4 2 9v6c0 5 2 7 7 7h6c5 0 7-2 7-7v-2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-br2-lock" viewBox="0 0 24 24"><path d="M6 10V8c0-3.3 1-6 6-6s6 2.7 6 6v2M12 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM17 22H7c-4 0-5-1-5-5v-2c0-4 1-5 5-5h10c4 0 5 1 5 5v2c0 4-1 5-5 5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-br2-trash" viewBox="0 0 24 24"><path d="M21 5.98c-3.33-.33-6.68-.5-10.02-.5-1.98 0-3.96.1-5.94.3L3 5.98M8.5 4.97l.22-1.31C8.88 2.71 9 2 10.69 2h2.62c1.69 0 1.82.75 1.97 1.67l.22 1.3M18.85 9.14l-.65 10.07C18.09 20.78 18 22 15.21 22H8.79C6 22 5.91 20.78 5.8 19.21L5.15 9.14M10.33 16.5h3.33M9.5 12.5h5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-br2-hex" viewBox="0 0 24 24"><path d="M12 7.75V13M21.08 8.58v6.84c0 1.12-.6 2.16-1.57 2.73l-5.94 3.43c-.97.56-2.17.56-3.15 0l-5.94-3.43a3.15 3.15 0 01-1.57-2.73V8.58c0-1.12.6-2.16 1.57-2.73l5.94-3.43c.97-.56 2.17-.56 3.15 0l5.94 3.43c.97.57 1.57 1.6 1.57 2.73zM12 16.2v.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>'); })();

/* ---------- routing ---------- */
function br2Parse(h){
  let m;
  if(h==="brands"||h==="brands-empty"||h==="brands-noresults") return {r:"brands",v:"blist",empty:h==="brands-empty",nores:h==="brands-noresults"};
  if(h==="brand-new") return {r:"brands",v:"bform"};
  if(h==="brand-new-saved") return {r:"brands",v:"blist",dlg:"saved"};
  if(h==="brand-branches"||h==="brand-branches-empty") return {r:"brand-branches",v:"rlist",empty:h.endsWith("-empty")};
  if(h==="brand-products"||h==="brand-products-empty") return {r:"brand-products",v:"plist",empty:h.endsWith("-empty")};
  if((m=h.match(/^branch-new(?:-([a-z0-9-]+))?$/))&&(!m[1]||br2B(m[1]))) return {r:"brand-branches",v:"rform",bid:m[1]||null};
  if((m=h.match(/^branch-edit-([a-z0-9-]+)$/))&&br2FindR(m[1])[0]) return {r:"brand-branches",v:"rform",id:m[1]};
  if((m=h.match(/^branch-(delete|blocked)(?:-([a-z0-9-]+))?$/))&&(!m[2]||br2FindR(m[2])[0])) return {r:"brand-branches",v:"rlist",dlg:m[1],id:m[2]||(m[1]==="delete"?"maadi":"cairo-festival-city")};
  if((m=h.match(/^product-new(?:-([a-z0-9-]+))?$/))&&(!m[1]||br2B(m[1]))) return {r:"brand-products",v:"pform",bid:m[1]||null};
  if((m=h.match(/^product-edit-([a-z0-9-]+)$/))&&br2FindP(m[1])[0]) return {r:"brand-products",v:"pform",id:m[1]};
  if((m=h.match(/^product-(deactivate)(?:-([a-z0-9-]+))?$/))&&(!m[2]||br2FindP(m[2])[0])) return {r:"brand-products",v:"plist",dlg:"pdeact",id:m[2]||"vitamin-c-serum"};
  if((m=h.match(/^brand-([a-z0-9-]+?)(?:-(overview|campaigns|branches|products|activity|fresh|deactivate|edit))?$/))&&br2B(m[1])){
    const t=m[2]||"overview";
    if(t==="edit") return {r:"brands",v:"bform",id:m[1]};
    return {r:"brands",v:"bpage",id:m[1],tab:t==="fresh"||t==="deactivate"?"overview":t,dlg:t==="deactivate"?"bdeact":null};
  }
  return null;
}
MODROUTES.push(h=>{ const p=br2Parse(h); return p?{r:p.r}:null; });
MODNAV["brands"]="brands"; MODNAV["brand-branches"]="brand-branches"; MODNAV["brand-products"]="brand-products";
function br2View(){
  const h=location.hash.slice(1), p=br2Parse(h)||{v:"blist"};
  if(BR2.lastHash!==h){ /* entering a route */
    if(p.nores){ BR2.q.b="maison noor"; BR2.tab.b="All"; BR2.chip.b=null; }
    if(p.v==="bform"||p.v==="rform"||p.v==="pform"){ if(!BR2.form||BR2.form.h!==h) BR2.form=br2FormInit(p,h); } else BR2.form=null;
    BR2.pop=null; BR2.lastHash=h; }
  if(!p.dlg) BR2.base=h;
  BR2.cur=p; setTimeout(br2After,0);
  return p.v==="blist"?br2BList(p):p.v==="rlist"?br2RList(p):p.v==="plist"?br2PList(p):p.v==="bpage"?br2Page(p):br2Form(p);
}
routes["brands"]=br2View; routes["brand-branches"]=br2View; routes["brand-products"]=br2View;

function br2After(){
  const g=document.querySelector('.ngp[data-ng="brands"]'); if(g&&!g.classList.contains("open")){ g.classList.add("open"); g.querySelector(".ngh")?.setAttribute("aria-expanded","true"); }
  const p=BR2.cur; if(!p) return;
  if(p.dlg&&!(M.open&&M.dataset.br2===location.hash)) br2Dlg(p);
}

/* ---------- list framework ---------- */
function br2Head(title,desc,btn){ return `<div class="br2h"><div><h1>${title}</h1><p>${desc}</p></div>${btn}</div>`; }
function br2Tabs(k,list,label){ return `<div class="br2tabs" role="tablist" aria-label="${label}">${list.map(([t,n])=>`<button type="button" role="tab" aria-selected="${BR2.tab[k]===t}" data-br2-tab="${k}|${t}">${t}<span class="br2n">${fmt(n)}</span></button>`).join("")}</div>`; }
function br2Toolbar(k,ph,chips,fltLabel,fltOpts,cols,more){ /* more: extra filter groups, see 45-list-tools.js */
  const ch=chips.map(([t,n])=>`<button type="button" class="br2chip" aria-pressed="${BR2.chip[k]===t}" data-br2-chip="${k}|${t}">${t}${n!=null?`<span>${n}</span>`:""}</button>`).join("");
  const fo=BR2.pop==="flt-"+k, co=BR2.pop==="col-"+k, fon=(BR2.flt[k]!=="Any"?1:0)+lxFon(k,more);
  return `<div class="br2tb"><label class="br2srch">${I("search")}<span class="br2sr">Search</span><input id="br2q-${k}" data-br2-q="${k}" value="${esc(BR2.q[k])}" placeholder="${ph}" autocomplete="off"></label>${ch}
    <span class="br2tbr">${fltOpts.length||more?.length?`<span class="br2pw"><button type="button" class="br2tbtn${fon?" on":""}" data-br2-pop="flt-${k}" aria-expanded="${fo}" aria-haspopup="true">${I("setting-4")}Filters${fon?" · "+fon:""}</button>${fo?`<div class="br2pop" role="group" aria-label="${fltLabel||"Filters"}">${fltOpts.length?`<b>${fltLabel}</b>${["Any",...fltOpts].map(o=>`<button type="button" role="menuitemradio" aria-checked="${BR2.flt[k]===o}" data-br2-flt="${k}|${esc(o)}">${o==="Any"?"All":esc(o)}${BR2.flt[k]===o?I("check"):""}</button>`).join("")}`:""}${lxGroups(k,more)}</div>`:""}</span>`:""}
    <span class="br2pw"><button type="button" class="br2tbtn" data-br2-pop="col-${k}" aria-expanded="${co}" aria-haspopup="true">${I("element-3")}Columns</button>${co?`<div class="br2pop" role="group" aria-label="Columns"><b>Show columns</b>${(cols.some(c=>c.fix)?cols.filter(c=>!c.fix):cols.slice(1)).map(c=>`<label><input type="checkbox" data-br2-col="${k}|${c.k}" ${BR2.hide[k].includes(c.k)?"":"checked"}>${c.l}</label>`).join("")}</div>`:""}</span>
    <div class="vt2 br2vt" role="radiogroup" aria-label="Layout" data-v="${BR2.view[k]==="grid"?"grid":"list"}"><button type="button" role="radio" data-br2-view="${k}|grid" aria-checked="${BR2.view[k]==="grid"}" aria-label="Cards">${I("grid")}</button><button type="button" role="radio" data-br2-view="${k}|list" aria-checked="${BR2.view[k]!=="grid"}" aria-label="Table">${I("list")}</button></div></span></div>`;
}
function br2Table(k,cols,rows,rowAttr,x){ /* x (admin lists): {id(row), name(row), act:"lx-w"} → checkboxes, sorting, widths that share the space */
  const vis=cols.filter(c=>!(BR2.hide[k]||[]).includes(c.k)), sel=x&&x.id&&lxSel(k), on=r=>sel&&sel.has(String(x.id(r))), tot=vis.reduce((a,c)=>a+(c.k==="act"?0:c.w||120),0);
  const w=c=>c.k==="act"?"":x?`width:${((c.w||120)/tot*100).toFixed(2)}%`:c.w?`width:${c.w}px`:"", ac=c=>c.k==="act"?` class="br2ac${x?" "+(x.act||""):" lx-w"}"`:"";
  const n=sel?rows.filter(on).length:0;
  return `<div class="br2tw${tot>(x?780:700)?" lx-wide":""}"><table class="br2t"><thead><tr>${sel?`<th scope="col" class="lx-c"><input type="checkbox" class="ck" data-lx-page="${k}" aria-label="Select all on this page"${n&&n===rows.length?" checked":""}${n&&n<rows.length?' data-mixed="1"':""}></th>`:""}${vis.map(c=>`<th scope="col" style="${w(c)}"${ac(c)}${x?lxAria(k,c):""}>${c.k==="act"?'Actions':x?lxTh(k,c):c.l}</th>`).join("")}</tr></thead><tbody>${rows.map((r,i)=>`<tr ${rowAttr?rowAttr(r):""}${on(r)?' class="sel"':""}>${sel?`<td class="lx-c"><input type="checkbox" class="ck" data-lx-row="${k}|${esc(x.id(r))}" aria-label="Select ${esc(x.name(r))}"${on(r)?" checked":""}></td>`:""}${vis.map(c=>`<td${ac(c)}>${c.f(r,i,rows.length)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function br2Pager(k,total,shown){
  const per=BR2.per[k], pg=BR2.page[k], from=total?pg*per+1:0, to=pg*per+shown;
  return `<div class="br2pg"><span class="br2pgs">Showing ${from}–${to} of ${fmt(total)}</span><label class="br2pp"><span>Rows per page</span><span class="br2selw sm"><select data-br2-per="${k}" aria-label="Rows per page">${[10,20,50].map(n=>`<option${n===per?" selected":""}>${n}</option>`).join("")}</select>${I("chevron-down")}</span></label>
  <span class="br2pgb"><button type="button" class="btn sec" data-br2-pg="${k}|-1"${pg?"":" disabled"}>Previous</button><button type="button" class="btn sec" data-br2-pg="${k}|1"${to<total?"":" disabled"}>Next</button></span></div>`;
}
function br2Empty(icon,tone,title,body,btns){ return `<div class="br2empty"><span class="br2eic ${tone||""}">${icon}</span><h2>${title}</h2><p>${body}</p><div class="br2eb">${btns}</div></div>`; }
function br2Page_(k,rows){ const per=BR2.per[k]; let pg=BR2.page[k]; if(pg*per>=rows.length) pg=BR2.page[k]=Math.max(0,Math.ceil(rows.length/per)-1); return rows.slice(pg*per,pg*per+per); }
function br2Menu(kind,id,items,up){ const open=BR2.pop===`m-${kind}-${id}`;
  return `<span class="br2pw"><button type="button" class="dots br2dots" data-br2-pop="m-${kind}-${id}" data-tip="More actions" aria-haspopup="menu" aria-expanded="${open}" aria-label="More actions">${I("ellipsis")}</button>${open?`<div class="br2pop br2menu${up?" up":""}" role="menu">${items.map(([l,a,cls,why])=>`<button type="button" role="menuitem" class="${cls||""}" ${why?`disabled`:`data-br2-act="${a}"`}>${l}${why?`<small>${why}</small>`:""}</button>`).join("")}</div>`:""}</span>`; }
const br2Note=t=>`<p class="br2note">Sample data: ${t}</p>`;

/* ---------- 25.1–25.3 Brands list ---------- */
function br2BRows(){ const k="b"; let r=OB_BRANDS.slice();
  if(BR2.tab.b!=="All") r=r.filter(b=>br2St(b)===BR2.tab.b);
  const c=BR2.chip.b; if(c==="Has live campaigns") r=r.filter(b=>br2Cmp(b).some(x=>br2Live(x.status))); if(c==="No branches yet") r=r.filter(b=>!b.branches.length); if(c==="Arabic missing") r=r.filter(b=>!b.ar||!b.briefAr);
  if(BR2.flt.b!=="Any") r=r.filter(b=>b.interests.includes(BR2.flt.b));
  const q=BR2.q.b.trim().toLowerCase(); if(q) r=r.filter(b=>(b.name+" "+b.ar+" #"+b.num+" "+b.num+" "+b.web).toLowerCase().includes(q.replace(/^#/,"")));
  return r; }
function br2BList(p){
  const all=p.empty?[]:OB_BRANDS, cnt=s=>all.filter(b=>br2St(b)===s).length;
  const tabs=br2Tabs("b",[["All",all.length],["Active",cnt("Active")],["Inactive",cnt("Inactive")],["Setup not finished",cnt("Setup not finished")]],"Brand status");
  const btn=`<a class="btn pri br2nb" href="#brand-new">${I("plus")}New Brand</a>`;
  const head=br2Head("Brands","Every brand you run campaigns for — its branches, products and contact.",btn);
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("element-3"),"","No brands yet","Add the first brand you work with. Then add its branches and products — you need both before you can create its first campaign.",`<a class="btn pri" href="#brand-new">${I("plus")}New Brand</a>`)}</section>`;
  const rows=br2BRows(), page=br2Page_("b",rows);
  const cols=[{k:"brand",l:"Brand",w:210,f:b=>`<div class="br2who">${br2Logo(b)}<div><a class="br2nm" href="#brand-${b.id}">${esc(b.name)}</a><small>#${b.num} · ${b.web?esc(b.web):"No website"}</small></div></div>`},
    {k:"int",l:"Interests",w:130,f:b=>esc(b.interests.join(", "))},{k:"br",l:"Branches",w:78,f:b=>b.branches.length},{k:"pr",l:"Products",w:78,f:b=>b.products.length},
    {k:"cmp",l:"Campaigns",w:92,f:b=>br2CmpTxt(b)},{k:"ct",l:"Primary contact",w:136,f:b=>b.contact?`<b class="br2b">${esc(b.contact)}</b><small>${esc((BR2_USERS[b.contact]||[""])[0])}</small>`:"Not linked"},{k:"st",l:"Status",f:b=>br2Pill(br2St(b))},
    {k:"act",l:"",f:(b,i,n)=>{ const c=br2Cmp(b).length; return lxActs("bl",b.id,[["eye","View brand","go:brand-"+b.id],["edit-2","Edit brand",`go:brand-${b.id}-edit`],["trash","Delete brand","bdel:"+b.id,"d",c?`Has ${c} campaign${c>1?"s":""}, so it can’t be deleted`:""]],[["View","go:brand-"+b.id],["Edit",`go:brand-${b.id}-edit`],["Add branch","go:branch-new-"+b.id],["Add product","go:product-new-"+b.id],[b.active?"Deactivate brand":"Activate brand","btoggle:"+b.id]],i,n); }}];
  const chips=[["Has live campaigns",OB_BRANDS.filter(b=>br2Cmp(b).some(x=>br2Live(x.status))).length],["No branches yet",OB_BRANDS.filter(b=>!b.branches.length).length],["Arabic missing",null]];
  const q=BR2.q.b.trim();
  const body=!rows.length?(q?br2Empty(I("br2-hex"),"amber",`No brands match “${esc(q)}”`,"Try part of the name, the brand ID, or the Arabic name. If it’s a new brand, add it.",`<button type="button" class="btn sec" data-br2-clear="b">Clear Search</button><a class="btn pri" href="#brand-new">${I("plus")}New Brand</a>`):br2Empty(I("filter"),"","No brands match these filters","Try another tab, or remove a filter.",`<button type="button" class="btn sec" data-br2-clear="b">Clear Filters</button>`))
    :BR2.view.b==="grid"?`<div class="br2grid">${page.map(b=>`<a class="br2gc" href="#brand-${b.id}">${br2Logo(b,"lg")}<b>${esc(b.name)}</b><small>#${b.num} · ${esc(b.interests.join(", "))}</small><span class="br2gm"><span>${b.branches.length} branches · ${b.products.length} products</span>${br2Pill(br2St(b))}</span></a>`).join("")}</div>${br2Pager("b",rows.length,page.length)}`
    :br2Table("b",cols,page,b=>`data-br2-row="#brand-${b.id}"`)+br2Pager("b",rows.length,page.length);
  return head+`<section class="br2card">${tabs}${br2Toolbar("b","Brand name or ID",chips,"Interest",BR2_INT,cols)}${body}</section>${br2Note("8 brands stand in for the full list.")}`;
}

/* ---------- 26.1–26.2 Branches list ---------- */
function br2RRows(){ let r=br2AllR();
  if(BR2.tab.r!=="All") r=r.filter(x=>x.status===BR2.tab.r);
  if(BR2.chip.r==="Location link missing") r=r.filter(x=>!x.map); if(BR2.chip.r==="Used in live concepts") r=r.filter(x=>x.live&&x.used);
  if(BR2.flt.r!=="Any") r=r.filter(x=>x._b.name===BR2.flt.r);
  const q=BR2.q.r.trim().toLowerCase(); if(q) r=r.filter(x=>(x.name+" "+x.ar+" "+x._b.name+" "+x.area+" "+x.desc).toLowerCase().includes(q));
  return r; }
function br2RCols(withBrand){ return [{k:"name",l:"Branch",w:210,f:r=>`<b class="br2b">${esc(r.name)}</b><small>${esc(r.desc||r.area)}</small>`},
  ...(withBrand?[{k:"brand",l:"Brand",w:170,f:r=>`<div class="br2who sm">${br2Logo(r._b,"sm")}<div><a class="br2nm" href="#brand-${r._b.id}">${esc(r._b.name)}</a><small>#${r._b.num}</small></div></div>`}]:[]),
  {k:"loc",l:"Location",w:130,f:r=>r.map?`<a class="br2map" href="${esc(r.map)}" target="_blank" rel="noopener">Open map${br2Ext()}<span class="br2sr"> (opens in a new tab)</span></a>`:`<span class="ylpill sm a"><i></i>Link missing</span>`},
  {k:"used",l:"Used in",w:110,f:r=>r.used?`${r.used} concept${r.used>1?"s":""}`:"—"},{k:"next",l:"Next visit",w:124,f:r=>r.next||"—"},{k:"st",l:"Status",f:r=>br2Pill(r.status)},
  {k:"act",l:"",f:(r,i,n)=>lxActs("r",r.id,[["edit-2","Edit branch","redit:"+r.id],["trash","Delete branch","rdel:"+r.id,"d"]],[["Edit","redit:"+r.id],[r.status==="Active"?"Deactivate":"Activate","rtoggle:"+r.id],["Delete","rdel:"+r.id,"br2danger"]],i,n)}]; }
function br2RList(p){
  const all=p.empty?[]:br2AllR();
  const tabs=br2Tabs("r",[["All",all.length],["Active",all.filter(x=>x.status==="Active").length],["Inactive",all.filter(x=>x.status==="Inactive").length]],"Branch status");
  const head=br2Head("Brand branches","Physical locations creators visit, grouped by brand.",`<a class="btn pri br2nb" href="#branch-new">${I("plus")}New Branch</a>`);
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("location"),"","No branches yet","Add a branch to a brand so creators can visit it or pick up products. You’ll need its Google Maps link.",`<a class="btn pri" href="#branch-new">${I("plus")}New Branch</a>`)}</section>`;
  const rows=br2RRows(), page=br2Page_("r",rows), cols=br2RCols(true);
  const chips=[["Location link missing",all.filter(x=>!x.map).length],["Used in live concepts",all.filter(x=>x.live&&x.used).reduce((s,x)=>s+x.used,0)]];
  const body=!rows.length?br2Empty(I("search"),"","No branches match",BR2.q.r?`Nothing matches “${esc(BR2.q.r)}”. Try the area or the brand name.`:"Try another tab, or remove a filter.",`<button type="button" class="btn sec" data-br2-clear="r">Clear Search</button>`)
    :BR2.view.r==="grid"?`<div class="br2grid">${page.map(r=>`<div class="br2gc">${br2Logo(r._b,"lg")}<b>${esc(r.name)}</b><small>${esc(r._b.name)} · ${esc(r.desc||r.area)}</small><span class="br2gm"><span>${r.map?`<a class="br2map" href="${esc(r.map)}" target="_blank" rel="noopener">Open map${br2Ext()}</a>`:"Link missing"}</span>${br2Pill(r.status)}</span></div>`).join("")}</div>${br2Pager("r",rows.length,page.length)}`
    :br2Table("r",cols,page)+br2Pager("r",rows.length,page.length);
  return head+`<section class="br2card">${tabs}${br2Toolbar("r","Branch, brand or area",chips,"Brand",OB_BRANDS.map(b=>b.name),cols)}${body}</section>${br2Note(`${all.length} branches across ${OB_BRANDS.length} brands stand in for the full list.`)}`;
}

/* ---------- 27.1–27.2 Products list ---------- */
function br2PRows(){ let r=br2AllP(); const t=BR2.tab.p;
  if(t==="Physical"||t==="Digital") r=r.filter(x=>x.type===t&&x.status==="Active"); if(t==="Inactive") r=r.filter(x=>x.status==="Inactive");
  if(BR2.chip.p==="Gifts") r=r.filter(x=>x.gift); if(BR2.chip.p==="No image") r=r.filter(x=>!x.img);
  if(BR2.flt.p!=="Any") r=r.filter(x=>x._b.name===BR2.flt.p);
  const q=BR2.q.p.trim().toLowerCase(); if(q) r=r.filter(x=>(x.name+" "+x.ar+" "+x.id+" "+x._b.name).toLowerCase().includes(q));
  return r; }
function br2Thumb(p){ return `<span class="br2th" aria-hidden="true">${p.img?`<img src="${p.img.startsWith("data:")?p.img:A(p.img)}" alt="">`:I("box")}</span>`; }
function br2Type(p){ return `<span class="br2type ${p.type==="Digital"?"d":"p"}"><i></i>${p.type}</span>`; }
function br2PCols(withBrand){ return [{k:"name",l:"Product",w:260,f:p=>`<div class="br2who">${br2Thumb(p)}<div><b class="br2b">${esc(p.name)}</b><small>${esc(p.desc)}</small></div></div>`},
  ...(withBrand?[{k:"brand",l:"Brand",w:180,f:p=>`<div class="br2who sm">${br2Logo(p._b,"sm")}<div><a class="br2nm" href="#brand-${p._b.id}">${esc(p._b.name)}</a><small>#${p._b.num}</small></div></div>`}]:[]),
  {k:"type",l:"Type",w:110,f:br2Type},{k:"gift",l:"Gift",w:70,f:p=>p.type==="Digital"?"—":p.gift?"Yes":"No"},{k:"used",l:"Used in",w:120,f:p=>p.used?`${p.used} concept${p.used>1?"s":""}`:"—"},{k:"st",l:"Status",f:p=>br2Pill(p.status)},
  {k:"act",l:"",f:(p,i,n)=>lxActs("p",p.id,[["edit-2","Edit product","pedit:"+p.id],["trash","Delete product","pdel:"+p.id,"d",p.used?`Used in ${p.used} concept${p.used>1?"s":""}, so it can’t be deleted`:""]],[["Edit","pedit:"+p.id],[p.status==="Active"?"Deactivate":"Activate","ptoggle:"+p.id],...(p.used?[]:[["Delete","pdel:"+p.id,"br2danger"]])],i,n)}]; }
function br2PList(p){
  const all=p.empty?[]:br2AllP(), act=all.filter(x=>x.status==="Active");
  const tabs=br2Tabs("p",[["All",all.length],["Physical",act.filter(x=>x.type==="Physical").length],["Digital",act.filter(x=>x.type==="Digital").length],["Inactive",all.filter(x=>x.status==="Inactive").length]],"Product type");
  const head=br2Head("Brand products","Everything creators can feature, by brand.",`<a class="btn pri br2nb" href="#product-new">${I("plus")}New Product</a>`);
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("element-3"),"","No products yet","Add what creators will feature — a physical product you ship or gift, or a digital one like a voucher or app feature.",`<a class="btn pri" href="#product-new">${I("plus")}New Product</a>`)}</section>`;
  const rows=br2PRows(), page=br2Page_("p",rows), cols=br2PCols(true);
  const chips=[["Gifts",all.filter(x=>x.gift).length],["No image",all.filter(x=>!x.img).length]];
  const body=!rows.length?br2Empty(I("search"),"","No products match",BR2.q.p?`Nothing matches “${esc(BR2.q.p)}”. Try the brand name or product ID.`:"Try another tab, or remove a filter.",`<button type="button" class="btn sec" data-br2-clear="p">Clear Search</button>`)
    :BR2.view.p==="grid"?`<div class="br2grid">${page.map(x=>`<div class="br2gc">${br2Thumb(x).replace("br2th","br2th lg")}<b>${esc(x.name)}</b><small>${esc(x._b.name)} · ${esc(x.desc)}</small><span class="br2gm">${br2Type(x)}${br2Pill(x.status)}</span></div>`).join("")}</div>${br2Pager("p",rows.length,page.length)}`
    :br2Table("p",cols,page)+br2Pager("p",rows.length,page.length);
  return head+`<section class="br2card">${tabs}${br2Toolbar("p","Product, brand or ID",chips,"Brand",OB_BRANDS.map(b=>b.name),cols)}${body}</section>${br2Note(`${all.length} products across ${OB_BRANDS.length} brands stand in for the full list.`)}`;
}

/* ---------- 25.6 / 25.7 Brand page ---------- */
function br2Crumb(a,ah,b){ return `<nav class="br2crumb" aria-label="Breadcrumb"><a href="#${ah}">${a}</a>${I("chevron-right")}<b aria-current="page">${esc(b)}</b></nav>`; }
function br2Page(p){
  const b=br2B(p.id), st=br2St(b), cmp=br2Cmp(b), att=br2Attn(b), ready=st==="Active";
  const ct=b.contact?BR2_USERS[b.contact]||["",""]:null;
  const tabs=[["overview","Overview"],["campaigns","Campaigns",cmp.length],["branches","Branches",b.branches.length],["products","Products",b.products.length],["activity","Activity"]];
  const head=`<section class="br2card br2ph"><div class="br2phr">${br2Logo(b,"xl")}<div class="br2pht"><div class="br2pn"><h1>${esc(b.name)}</h1>${br2Pill(st)}<span class="br2tag">${esc(b.cat||b.interests[0]||"")}</span></div>
    <p>Brand #${b.num}${b.web?` · ${esc(b.web)}`:""} · Added ${b.added==="Today"?"today":esc(b.added)} · ${b.contact?`Primary contact: ${esc(b.contact)}`:"No primary contact"}</p></div>
    <div class="br2pha"><a class="btn sec" href="#brand-${b.id}-edit">${I("edit-2")}Edit</a>${ready?`<a class="btn pri" href="#${br2NewCmpHash(b)}">${I("circle-check")}New Campaign</a>`:`<button type="button" class="btn pri" disabled aria-describedby="br2att">${I("circle-check")}New Campaign</button>`}
    ${br2Menu("b",b.id,[[b.active?"Deactivate brand":"Activate brand","btoggle:"+b.id],["Add branch","go:branch-new-"+b.id],["Add product","go:product-new-"+b.id]].concat(cmp.length?[]:[["Delete brand","bdel:"+b.id,"br2danger"]]))}</div></div>
    ${att.length?`<div class="br2att" id="br2att">${I("info-circle")}<b>Needs attention:</b><ul>${att.map(a=>`<li>${esc(a)}</li>`).join("")}</ul></div>`:""}
    <div class="br2ptabs" role="tablist" aria-label="Brand sections">${tabs.map(([k,l,n])=>`<a role="tab" href="#brand-${b.id}${k==="overview"?"":"-"+k}" aria-selected="${p.tab===k}">${l}${n!=null?`<span class="br2n">${n}</span>`:""}</a>`).join("")}</div></section>`;
  const cmpT=cmp.length?br2Table("x",[{k:"n",l:"Campaign",w:300,f:c=>{const hr=br2CmpHref(c);return `${hr?`<a class="br2nm" href="${hr}">${esc(c.name)}</a>`:`<b class="br2b">${esc(c.name)}</b>`}<small>#${c.num} · ${esc(c.type)}</small>`}},{k:"s",l:"Status",w:140,f:c=>`<span class="ylpill sm ${br2Live(c.status)?"g":/draft/i.test(c.status)?"a":"n"}"><i></i>${esc(c.status)}</span>`},{k:"c",l:"Concepts",w:120,f:c=>c.concepts},{k:"v",l:"Videos",w:160,f:c=>esc(c.videos)},{k:"bu",l:"Budget used",f:c=>esc(c.budget)}],cmp):"";
  const rT=b.branches.length?br2Table("x",[{k:"n",l:"Branch",w:260,f:r=>`<b class="br2b">${esc(r.name)}</b><small>${esc(r.area.split(",")[0])}</small>`},{k:"l",l:"Location",f:r=>r.map?`<a class="br2map" href="${esc(r.map)}" target="_blank" rel="noopener">Open map${br2Ext()}</a>`:"Missing link"}],b.branches.slice(0,3)):"";
  const pT=b.products.length?br2Table("x",[{k:"n",l:"Product",w:260,f:x=>`<b class="br2b">${esc(x.name)}</b><small>${x.type==="Digital"?esc(x.desc):x.gift?"Gift":"Not a gift"}</small>`},{k:"t",l:"Type",f:x=>x.type}],b.products.slice(0,3)):"";
  const sub=(n,one,many,extra)=>`<p class="br2cs">${n} ${n===1?one:many}${extra?` · ${extra}`:""}</p>`;
  const live=cmp.filter(c=>br2Live(c.status)).length, nolink=b.branches.filter(r=>!r.map).length, phys=b.products.filter(x=>x.type==="Physical").length;
  const eBr=br2Empty(I("location"),"sm","No branches yet","Needed for branch-visit concepts and product pickup.",`<a class="btn pri" href="#branch-new-${b.id}">${I("plus")}Add Branch</a>`);
  const ePr=br2Empty(I("element-3"),"sm","No products yet","Creators feature a product in every concept.",`<a class="btn pri" href="#product-new-${b.id}">${I("plus")}Add Product</a>`);
  const eCm=!ready&&st!=="Inactive"?br2Empty(I("br2-lock"),"sm","Campaigns unlock after setup",`Add at least one branch and one product, then create ${esc(b.name)}’s first campaign from here.`,`<button type="button" class="btn sec" disabled>New Campaign</button>`):br2Empty(I("megaphone"),"sm","No campaigns yet",st==="Inactive"?"Activate the brand to create campaigns.":`Create ${esc(b.name)}’s first campaign.`,ready?`<a class="btn pri" href="#${br2NewCmpHash(b)}">${I("plus")}New Campaign</a>`:"");
  const card=(t,s,link,body,cls)=>`<section class="br2card br2sc${cls?" "+cls:""}"><div class="br2sch"><div><h2>${t}</h2>${s||""}</div>${link||""}</div>${body}</section>`;
  const lk=(h,t)=>`<a class="br2lk" href="#${h}">${t}${I("chevron-right")}</a>`;
  let body="";
  if(p.tab==="overview"){
    if(!b.branches.length&&!b.products.length){ /* 25.7 just created */
      body=`<div class="br2two">${card("Branches",sub(0,"branch","branches","add one to unlock campaigns"),"",eBr)}${card("Products",sub(0,"product","products","add one to unlock campaigns"),"",ePr)}</div>${card("Campaigns",sub(0,"campaign","campaigns"),"",eCm)}`;
    } else {
      const kv=(k,v)=>`<div class="br2kv"><dt>${k}</dt><dd>${v}</dd></div>`;
      const setup=`<dl class="br2dl">${kv("Branches",b.branches.length?`<a class="br2g" href="#brand-${b.id}-branches">${b.branches.length} · ${esc(b.branches.map(r=>r.name).join(", "))}</a>`:`<a class="br2o" href="#branch-new-${b.id}">None yet · add one</a>`)}${kv("Products",b.products.length?`<a class="br2g" href="#brand-${b.id}-products">${b.products.length} · ${phys} physical, ${b.products.length-phys} digital</a>`:`<a class="br2o" href="#product-new-${b.id}">None yet · add one</a>`)}${kv("Arabic text",!b.ar?`<a class="br2o" href="#brand-${b.id}-edit">Name missing</a>`:!b.briefAr?`<a class="br2o" href="#brand-${b.id}-edit">Brief missing</a>`:`<span class="br2g">Complete</span>`)}${kv("Interests",`<b>${esc(b.interests.join(", "))}</b>`)}</dl>`;
      const contact=ct?`<dl class="br2dl">${kv("Name",`<b>${esc(b.contact)}</b>`)}${kv("Phone",`<b>${esc(ct[0])}</b>`)}${kv("Email",`<b>${esc(ct[1])}</b>`)}${kv("Brand portal",`<b>${esc(b.portal||"Invite not sent")}</b>`)}</dl>`:br2Empty(I("user"),"sm","No primary contact","Link a brand user so the team knows who to call.",`<a class="btn sec" href="#brand-${b.id}-edit">Choose Contact</a>`);
      body=`<div class="br2two">${card("Setup","",`<a class="br2lk u" href="#brand-${b.id}-edit">Edit${I("chevron-right")}</a>`,setup)}${card("Primary contact","",`<a class="br2lk u" href="#brand-${b.id}-edit">Change${I("chevron-right")}</a>`,contact)}</div>
        ${card("Campaigns",sub(cmp.length,"campaign","campaigns",live?`${live} live`:""),ready?lk(br2NewCmpHash(b),"New campaign"):"",cmp.length?cmpT:eCm)}
        <div class="br2two">${card("Branches",sub(b.branches.length,"branch","branches",nolink?`${nolink} missing a location link`:""),lk("branch-new-"+b.id,"Add branch"),b.branches.length?rT+(b.branches.length>3?`<a class="br2more" href="#brand-${b.id}-branches">View all ${b.branches.length}</a>`:""):eBr)}
        ${card("Products",sub(b.products.length,"product","products",`${phys} physical, ${b.products.length-phys} digital`),lk("product-new-"+b.id,"Add product"),b.products.length?pT+(b.products.length>3?`<a class="br2more" href="#brand-${b.id}-products">View all ${b.products.length}</a>`:""):ePr)}</div>`;
    }
  } else if(p.tab==="campaigns") body=card("Campaigns",sub(cmp.length,"campaign","campaigns",live?`${live} live`:""),ready?lk(br2NewCmpHash(b),"New campaign"):"",cmp.length?cmpT:eCm);
  else if(p.tab==="branches") body=card("Branches",sub(b.branches.length,"branch","branches",nolink?`${nolink} missing a location link`:""),lk("branch-new-"+b.id,"Add branch"),b.branches.length?br2Table("r",br2RCols(false),b.branches.map(r=>({...r,_b:b}))):eBr);
  else if(p.tab==="products") body=card("Products",sub(b.products.length,"product","products",`${phys} physical, ${b.products.length-phys} digital`),lk("product-new-"+b.id,"Add product"),b.products.length?br2Table("p",br2PCols(false),b.products.map(x=>({...x,_b:b}))):ePr);
  else body=card("Activity","",``,`<ol class="br2act">${(b.log||[]).slice().reverse().map(([d,m])=>`<li><span>${esc(d)}</span>${esc(m)}</li>`).join("")}</ol>`);
  return br2Crumb("Brands","brands",b.name)+head+body+br2Note("brand, contact and campaign figures are samples.");
}

/* ---------- forms (25.4, 26.3, 27.3) ---------- */
function br2FormInit(p,h){
  if(p.v==="bform"){ const b=p.id?br2B(p.id):null;
    return {h,k:"b",id:p.id||null,err:{},tried:false,v:b?{name:b.name,ar:b.ar,briefEn:b.briefEn,briefAr:b.briefAr,web:b.web,logo:b.logo||null,interests:b.interests.slice(),contact:b.contact,active:b.active}:{name:"",ar:"",briefEn:"",briefAr:"",web:"",logo:null,interests:[],contact:"",active:true}}; }
  if(p.v==="rform"){ const [r,b]=p.id?br2FindR(p.id):[null,null];
    return {h,k:"r",id:p.id||null,from:p.bid||null,err:{},tried:false,v:r?{brand:b.id,name:r.name,ar:r.ar,desc:r.desc,descAr:r.descAr||"",area:r.area,map:r.map,active:r.status==="Active"}:{brand:p.bid||"",name:"",ar:"",desc:"",descAr:"",area:"",map:"",active:true}}; }
  const [x,b]=p.id?br2FindP(p.id):[null,null];
  return {h,k:"p",id:p.id||null,from:p.bid||null,err:{},tried:false,v:x?{brand:b.id,type:x.type,gift:x.gift,name:x.name,ar:x.ar,desc:x.desc,descAr:x.descAr||"",imgs:x.img?[x.img.startsWith("data:")?x.img:A(x.img)]:[],active:x.status==="Active"}:{brand:p.bid||"",type:"Physical",gift:true,name:"",ar:"",desc:"",descAr:"",imgs:[],active:true}};
}
function br2In(f,key,label,ph,opt){ const v=f.v[key]||"", e=f.err[key], ar=opt&&opt.ar, id="br2f-"+key;
  return `<div class="br2f${ar?" ar":""}"><label for="${id}">${ar?`<span dir="rtl" lang="ar">${label}</span>`:label}</label><input id="${id}" data-br2-in="${key}" value="${esc(v)}" placeholder="${esc(ph)}"${ar?' dir="rtl" lang="ar"':""}${opt&&opt.type?` type="${opt.type}"`:""}${e?` aria-invalid="true" aria-describedby="${id}-e"`:""}${opt&&opt.req?' aria-required="true"':""}>${e?`<small class="br2err" id="${id}-e">${esc(e)}</small>`:""}</div>`; }
function br2Sel(f,key,label,opts,ph,req){ const v=f.v[key]||"", e=f.err[key], id="br2f-"+key;
  return `<div class="br2f"><label for="${id}">${label}</label><span class="br2selw${v?"":" ph"}"><select id="${id}" data-br2-in="${key}"${e?` aria-invalid="true" aria-describedby="${id}-e"`:""}${req?' aria-required="true"':""}><option value="">${esc(ph)}</option>${opts.map(([val,t])=>`<option value="${esc(val)}"${val===v?" selected":""}>${esc(t)}</option>`).join("")}</select>${I("chevron-down")}</span>${e?`<small class="br2err" id="${id}-e">${esc(e)}</small>`:""}</div>`; }
function br2Tgl(f,key,label){ return `<label class="br2tg"><input type="checkbox" role="switch" data-br2-in="${key}" ${f.v[key]?"checked":""}><span class="br2sw" aria-hidden="true"></span><span>${label}</span></label>`; }
function br2Form(p){
  const f=BR2.form; if(!f) return "";
  const foot=(note,btns)=>`<div class="br2ff"><p>${note}</p><div>${btns}</div></div>`;
  const brandOpts=OB_BRANDS.filter(b=>b.active||b.id===f.v.brand).map(b=>[b.id,b.name]);
  if(f.k==="b"){ const ed=!!f.id, b=ed?br2B(f.id):null, ie=f.err.interests, io=BR2.pop==="int";
    return br2Crumb("Brands","brands",ed?b.name:"New brand")+`<div class="br2h"><div><h1>${ed?"Edit brand":"New brand"}</h1><p>Fields with * are required. Names and brief need English and Arabic — creators see the language their app is in.</p></div></div>
    <form class="br2form" id="br2form" novalidate>
    <section class="br2card br2fs"><h2>Name &amp; brief</h2><p class="br2cs">Shown to creators on every campaign of this brand.</p>
      <div class="br2g2">${br2In(f,"name","Brand Name (English)*","e.g. Maison Nour",{req:1})}${br2In(f,"ar","اسم العلامة (Arabic)*","اكتب اسم العلامة",{ar:1,req:1})}${br2In(f,"briefEn","Brief (English)*","What the brand is, in one line",{req:1})}${br2In(f,"briefAr","النبذة (Arabic)*","Add the Arabic brief",{ar:1,req:1})}</div></section>
    <section class="br2card br2fs"><h2>Logo &amp; website</h2><p class="br2cs">Square logo, shown next to the brand name everywhere.</p>
      <div class="br2lw"><div class="br2f"><span class="br2fl" id="br2logo-l">Logo</span>${f.v.logo?`<div class="br2up has"><span class="br2upi"><img src="${f.v.logo}" alt="Logo preview"></span><span><b>Logo added</b><small>Shown at 36 × 36 in lists</small></span><button type="button" class="btn sec sm" data-br2-rmlogo>Remove</button></div>`:`<label class="br2up${f.err.logo?" bad":""}" aria-describedby="br2logo-l${f.err.logo?" br2f-logo-e":""}"><input type="file" class="br2file" accept="image/png,image/jpeg,image/svg+xml,image/webp" data-br2-file="logo"><span class="br2upp">${I("plus")}</span><span><b>Drop the logo here or browse</b><small>PNG, JPG, SVG or WebP · square · up to 100 KB</small></span></label>`}${f.err.logo?`<small class="br2err" id="br2f-logo-e">${esc(f.err.logo)}</small>`:""}</div>
      ${br2In(f,"web","Website","e.g. maisonnour.com",{})}</div></section>
    <section class="br2card br2fs"><h2>Audience &amp; contact</h2><p class="br2cs">Interests decide which creators see this brand’s concepts.</p>
      <div class="br2g2"><div class="br2f"><span class="br2fl" id="br2int-l">Interests*</span><span class="br2pw br2ms"><button type="button" class="br2msb${f.v.interests.length?"":" ph"}" data-br2-pop="int" aria-haspopup="true" aria-expanded="${io}" aria-labelledby="br2int-l br2int-v" id="br2int"${ie?' aria-invalid="true" aria-describedby="br2f-int-e"':""}><span id="br2int-v">${f.v.interests.length?esc(f.v.interests.join(", ")):"Choose one or more"}</span>${I("chevron-down")}</button>${io?`<div class="br2pop br2msp" role="group" aria-label="Interests">${BR2_INT.map(t=>`<label><input type="checkbox" data-br2-int="${esc(t)}" ${f.v.interests.includes(t)?"checked":""}>${esc(t)}</label>`).join("")}</div>`:""}</span>${ie?`<small class="br2err" id="br2f-int-e">${esc(ie)}</small>`:""}</div>
      ${br2Sel(f,"contact","Primary Contact",Object.keys(BR2_USERS).map(n=>[n,n]),"Choose a brand user (optional)")}</div>
      ${br2Tgl(f,"active","Active — campaigns can be created for this brand")}</section>
    ${ed?foot("Changes show to creators right away.",`<a class="btn sec" href="#brand-${f.id}">Cancel</a><button type="submit" class="btn pri" data-br2-save="done">${I("check")}Save Changes</button>`)
      :foot("Next you’ll add a branch, then a product. You can skip either.",`<a class="btn sec" href="#brands">Cancel</a><button type="submit" class="btn sec" data-br2-save="another">Save &amp; Add Another Brand</button><button type="submit" class="btn pri" data-br2-save="next">${I("plus")}Save &amp; Add Branch</button>`)}</form>`; }
  if(f.k==="r"){ const ed=!!f.id, fb=f.from?br2B(f.from):null;
    return br2Crumb("Brand branches","brand-branches",ed?f.v.name||"Edit branch":"New branch")+`<div class="br2h"><div><h1>${ed?"Edit branch":"New branch"}</h1><p>${fb?`Coming from ${esc(fb.name)}’s setup, so the brand is already picked.`:"Creators visit this branch or pick up products here."}</p></div></div>
    <form class="br2form" id="br2form" novalidate>
    <section class="br2card br2fs"><h2>Branch</h2>${br2Sel(f,"brand","Brand*",brandOpts,"Choose a brand",1)}
      <div class="br2g2">${br2In(f,"name","Branch Name (English)*","e.g. Zamalek flagship",{req:1})}${br2In(f,"ar","اسم الفرع (Arabic)*","اكتب اسم الفرع",{ar:1,req:1})}${br2In(f,"desc","Description (English)","e.g. Ground floor, next to the bookstore",{})}${br2In(f,"descAr","الوصف (Arabic)","Add Arabic description",{ar:1})}</div></section>
    <section class="br2card br2fs"><h2>Location</h2><p class="br2cs">Creators open this link to get directions.</p>
      <div class="br2g2">${br2Sel(f,"area","Area*",BR2_AREAS.map(a=>[a,a]),"Choose an area",1)}${br2In(f,"map","Google Maps Link*","https://maps.app.goo.gl/…",{type:"url",req:1})}</div>
      ${br2Tgl(f,"active","Active — can be picked in new concepts")}</section>
    ${ed?foot("Concepts already using this branch keep it.",`<a class="btn sec" href="#brand-branches">Cancel</a><button type="submit" class="btn pri" data-br2-save="done">${I("check")}Save Changes</button>`)
      :foot(fb?"Step 2 of 3 in brand setup · next: add a product":"Next you can add a product for this brand.",`<a class="btn sec" href="${fb?"#brand-"+fb.id:"#brand-branches"}">Cancel</a><button type="submit" class="btn sec" data-br2-save="another">Save &amp; Add Another Branch</button><button type="submit" class="btn pri" data-br2-save="next">${I("plus")}Save &amp; Add Product</button>`)}</form>`; }
  const ed=!!f.id, fb=f.from?br2B(f.from):null, dig=f.v.type==="Digital";
  const tc=(t,s)=>`<label class="br2rc${f.v.type===t?" on":""}"><input type="radio" name="br2type" data-br2-in="type" value="${t}" ${f.v.type===t?"checked":""}><span><b>${t}</b><small>${s}</small></span><span class="br2rd" aria-hidden="true">${f.v.type===t?I("check"):""}</span></label>`;
  return br2Crumb("Brand products","brand-products",ed?f.v.name||"Edit product":"New product")+`<div class="br2h"><div><h1>${ed?"Edit product":"New product"}</h1><p>The type decides what the concept asks for later: delivery dates for physical, promo codes for digital.</p></div></div>
    <form class="br2form" id="br2form" novalidate>
    <section class="br2card br2fs"><h2>Brand &amp; type</h2>${br2Sel(f,"brand","Brand*",brandOpts,"Choose a brand",1)}
      <fieldset class="br2rcs"><legend class="br2sr">Product type</legend>${tc("Physical","Shipped or picked up · can be a gift")}${tc("Digital","Voucher, subscription or app feature")}</fieldset>
      ${dig?"":br2Tgl(f,"gift","Gift — the creator keeps it")}</section>
    <section class="br2card br2fs"><h2>Name &amp; description</h2>
      <div class="br2g2">${br2In(f,"name","Product Name (English)*","e.g. Linen set — sand",{req:1})}${br2In(f,"ar","اسم المنتج (Arabic)*","اكتب اسم المنتج",{ar:1,req:1})}${br2In(f,"desc","Description (English)","e.g. Two-piece linen set, sizes S–XL",{})}${br2In(f,"descAr","الوصف (Arabic)","Add Arabic description",{ar:1})}</div></section>
    <section class="br2card br2fs"><h2>Images</h2><p class="br2cs">Best between 500 KB and 1 MB. The first image is the cover.</p>
      <div class="br2imgs"><label class="br2up${f.err.imgs?" bad":""}"><input type="file" class="br2file" multiple accept="image/png,image/jpeg" data-br2-file="imgs"><span class="br2upp">${I("plus")}</span><span><b>Drop images here or browse</b><small>PNG or JPG · up to 1 MB each</small></span></label>
      ${f.v.imgs.map((s,i)=>`<span class="br2im"><img src="${s}" alt="Product image ${i+1}${i?"":" (cover)"}">${i?"":`<em>Cover</em>`}<button type="button" data-br2-rmimg="${i}" aria-label="Remove image ${i+1}">${I("x")}</button></span>`).join("")}</div>${f.err.imgs?`<small class="br2err">${esc(f.err.imgs)}</small>`:""}
      ${br2Tgl(f,"active","Active — can be added to new concepts")}</section>
    ${ed?foot("Concepts already using this product keep it.",`<a class="btn sec" href="#brand-products">Cancel</a><button type="submit" class="btn pri" data-br2-save="done">${I("check")}Save Changes</button>`)
      :foot(fb?"Step 3 of 3 in brand setup · next: create the first campaign":"Next you can create a campaign for this brand.",`<a class="btn sec" href="${fb?"#brand-"+fb.id:"#brand-products"}">Cancel</a><button type="submit" class="btn sec" data-br2-save="another">Save &amp; Add Another Product</button><button type="submit" class="btn pri" data-br2-save="next">${I("plus")}Save &amp; Create Campaign</button>`)}</form>`;
}
function br2Validate(f){ const v=f.v, e={}; const req=(k,m)=>{ if(!String(v[k]||"").trim()) e[k]=m; };
  if(f.k==="b"){ req("name","Add the brand name in English"); req("ar","Add the brand name in Arabic"); req("briefEn","Add a one-line brief in English"); req("briefAr","Add the Arabic brief");
    if(!v.interests.length) e.interests="Choose at least one interest";
    if(v.name.trim()&&OB_BRANDS.some(b=>b.id!==f.id&&b.name.toLowerCase()===v.name.trim().toLowerCase())) e.name="A brand with this name already exists"; }
  if(f.k==="r"){ req("brand","Choose the brand"); req("name","Add the branch name in English"); req("ar","Add the branch name in Arabic"); req("area","Choose the area"); req("map","Paste the Google Maps link");
    if(v.map.trim()&&!/^https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)\//i.test(v.map.trim())) e.map="Use a Google Maps link (maps.app.goo.gl or google.com/maps)"; }
  if(f.k==="p"){ req("brand","Choose the brand"); req("name","Add the product name in English"); req("ar","Add the product name in Arabic"); }
  return e; }
function br2Save(mode){
  const f=BR2.form; f.tried=true; const keep=f.err.logo||f.err.imgs; f.err=br2Validate(f);
  if(Object.keys(f.err).length){ render(true); const k=Object.keys(f.err)[0]; setTimeout(()=>{ (document.getElementById("br2f-"+k)||$("#br2int"))?.focus(); },0); yToast("err","Check the highlighted fields",`${Object.keys(f.err).length} field${Object.keys(f.err).length>1?"s need":" needs"} attention.`); return; }
  const v=f.v;
  if(f.k==="b"){ let b;
    if(f.id){ b=br2B(f.id); Object.assign(b,{name:v.name.trim(),ar:v.ar.trim(),briefEn:v.briefEn.trim(),briefAr:v.briefAr.trim(),web:v.web.trim(),logo:v.logo,interests:v.interests.slice(),cat:v.interests[0],contact:v.contact,portal:v.contact&&!b.portal?"Invite sent today":b.portal,active:v.active}); br2Log(b,"Brand details edited by Gamal Admin"); BR2.form=null; location.hash="brand-"+b.id; yToast("ok","Brand saved",`${b.name} is updated.`); return; }
    b={id:br2Slug(v.name,br2B),num:++BR2.seq,name:v.name.trim(),initials:br2Ini(v.name),ar:v.ar.trim(),briefEn:v.briefEn.trim(),briefAr:v.briefAr.trim(),web:v.web.trim(),logo:v.logo,interests:v.interests.slice(),cat:v.interests[0],tone:["g","b","a","r","n"][BR2.seq%5],active:v.active,added:"Today",contact:v.contact,portal:v.contact?"Invite sent today":"",branches:[],products:[],log:[["Today","Brand created by Gamal Admin"]]};
    OB_BRANDS.unshift(b); BR2.saved=b.id; BR2.form=null;
    if(mode==="another"){ BR2.form=br2FormInit({v:"bform"},"brand-new"); render(); scrollTo(0,0); yToast("ok",`${b.name} is saved`,"Add the next brand, or open it later from Brands."); $("#br2f-name")?.focus(); }
    else location.hash="brand-new-saved";
    return; }
  if(f.k==="r"){ const b=br2B(v.brand); const data={name:v.name.trim(),ar:v.ar.trim(),desc:v.desc.trim(),descAr:v.descAr.trim(),area:v.area,map:v.map.trim(),status:v.active?"Active":"Inactive"};
    if(f.id){ const [r,ob]=br2FindR(f.id); Object.assign(r,data); if(ob!==b){ ob.branches.splice(ob.branches.indexOf(r),1); b.branches.push(r); } br2Log(b,`Branch “${r.name}” edited`); BR2.form=null; location.hash="brand-branches"; yToast("ok","Branch saved",`${r.name} · ${b.name}`); return; }
    const r={id:br2Slug(v.name,id=>br2FindR(id)[0]),...data,used:0,next:"",live:false}; b.branches.push(r); br2Log(b,`Branch “${r.name}” added`);
    if(mode==="another"){ BR2.form=br2FormInit({v:"rform",bid:f.from||b.id},f.h); BR2.form.v.brand=b.id; render(); scrollTo(0,0); yToast("ok",`${r.name} is saved`,`Branch ${b.branches.length} of ${b.name}. Add the next one.`); $("#br2f-name")?.focus(); }
    else { BR2.form=null; location.hash="product-new-"+b.id; yToast("ok",`${r.name} is saved`,`Now add a product for ${b.name}.`); }
    return; }
  const b=br2B(v.brand); const img=v.imgs[0]||null;
  const data={name:v.name.trim(),ar:v.ar.trim(),desc:v.desc.trim()||(v.type==="Digital"?"Digital":"—"),descAr:v.descAr.trim(),type:v.type,gift:v.type==="Physical"&&v.gift,img:img&&img.startsWith("assets/")?img.slice(7,-4):img,status:v.active?"Active":"Inactive"};
  if(f.id){ const [x,ob]=br2FindP(f.id); Object.assign(x,data); if(ob!==b){ ob.products.splice(ob.products.indexOf(x),1); b.products.push(x); } br2Log(b,`Product “${x.name}” edited`); BR2.form=null; location.hash="brand-products"; yToast("ok","Product saved",`${x.name} · ${b.name}`); return; }
  const x={id:br2Slug(v.name,id=>br2FindP(id)[0]),...data,used:0}; b.products.push(x); br2Log(b,`Product “${x.name}” added`);
  if(mode==="another"){ BR2.form=br2FormInit({v:"pform",bid:f.from||b.id},f.h); BR2.form.v.brand=b.id; render(); scrollTo(0,0); yToast("ok",`${x.name} is saved`,`Product ${b.products.length} of ${b.name}. Add the next one.`); $("#br2f-name")?.focus(); }
  else { BR2.form=null; const st=br2St(b); location.hash=st==="Active"?br2NewCmpHash(b):"brand-"+b.id; yToast("ok",`${x.name} is saved`,st==="Active"?`${b.name} is ready for its first campaign.`:`Finish ${b.name}’s setup to create a campaign.`); }
}

/* ---------- dialogs (25.5, 25.8, 26.4, 26.5, 27.4) ---------- */
function br2DlgHtml(icon,tone,title,body,card,btns){ return `<div class="br2d"><span class="br2dic ${tone}">${icon}</span><h2 id="xdT" tabindex="-1">${title}</h2><p>${body}</p>${card}<div class="br2db">${btns}</div></div>`; }
function br2DCard(logo,t,s){ return `<div class="br2dc">${logo}<div><b>${t}</b><small>${s}</small></div></div>`; }
function br2Dlg(p){
  let html="";
  if(p.dlg==="saved"){ const b=br2B(BR2.saved)||br2B("homzmart");
    html=br2DlgHtml(I("circle-check"),"g",`${esc(b.name)} is saved`,"Next, add a branch so creators know where to go, then a product. You can do this later from the brand page.",br2DCard(br2Logo(b),esc(b.name),`#${b.num} · ${esc(b.interests[0]||"")} · ${br2St(b)}`),`<a class="btn sec" href="#brand-${b.id}" data-br2-dgo>Open Brand Page</a><a class="btn pri" href="#branch-new-${b.id}" data-br2-dgo>${I("plus")}Add Branch</a>`); }
  if(p.dlg==="bdeact"){ const b=br2B(p.id), cmp=br2Cmp(b), live=cmp.filter(c=>br2Live(c.status));
    if(!b.active){ html=br2DlgHtml(I("circle-check"),"g",`Activate ${esc(b.name)}?`,"Campaigns can be created for this brand again.",br2DCard(br2Logo(b),esc(b.name),`#${b.num} · ${b.branches.length} branches · ${b.products.length} products`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-br2-do="bon:${b.id}">Activate</button>`); }
    else html=br2DlgHtml(I("br2-hex"),"a",`Deactivate ${esc(b.name)}?`,`No new campaigns can be created for ${esc(b.name)}.${live.length?` ${live.map(c=>`“${esc(c.name)}”`).join(", ")} ${live.length>1?"are":"is"} live and keep${live.length>1?"":"s"} running until ${live.length>1?"they’re":"it’s"} completed or canceled.`:""} You can reactivate any time.`,br2DCard(br2Logo(b),esc(b.name),`#${b.num} · ${live.length} live campaign${live.length===1?"":"s"} · ${b.branches.length} branches · ${b.products.length} products`),`<button type="button" class="btn sec" data-mclose>Keep Active</button><button type="button" class="btn pri" data-br2-do="boff:${b.id}">Deactivate</button>`); }
  if(p.dlg==="delete"||p.dlg==="blocked"){ const [r,b]=br2FindR(p.id);
    if(r.used&&r.status==="Active") html=br2DlgHtml(I("br2-hex"),"a",`${esc(r.name)} is in use`,`${r.used} live concept${r.used>1?"s have":" has"} appointments here. Deactivate it instead — it stays on ${r.used>1?"those concepts":"that concept"} but can’t be picked for new ones.`,br2DCard(br2Logo(b),`${esc(r.name)} · ${esc(b.name)}`,`${r.used} concept${r.used>1?"s":""}${r.next?` · next visit ${esc(r.next)}`:""}`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-br2-do="roff:${r.id}">Deactivate Instead</button>`);
    else if(r.used) html=br2DlgHtml(I("br2-hex"),"a",`${esc(r.name)} is in use`,`${r.used} concept${r.used>1?"s use":" uses"} this branch, so it can’t be deleted. It’s already inactive, so it can’t be picked for new concepts.`,br2DCard(br2Logo(b),`${esc(r.name)} · ${esc(b.name)}`,`${r.used} concept${r.used>1?"s":""}`),`<button type="button" class="btn sec" data-mclose>Close</button>`);
    else html=br2DlgHtml(I("br2-trash"),"r",`Delete ${esc(r.name)} branch?`,"It isn’t used in any concept, so nothing else changes. This can’t be undone.",br2DCard(br2Logo(b),`${esc(r.name)} · ${esc(b.name)}`,`${esc(r.desc||r.area)} · not used in concepts`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn ylred" data-br2-do="rdel:${r.id}">Delete branch</button>`); }
  if(p.dlg==="pdeact"){ const [x,b]=br2FindP(p.id);
    if(x.status!=="Active") html=br2DlgHtml(I("circle-check"),"g",`Activate ${esc(x.name)}?`,"It can be added to new concepts again.",br2DCard(br2Logo(b),`${esc(x.name)} · ${esc(b.name)}`,`${x.type}${x.gift?" · gift":""}`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-br2-do="pon:${x.id}">Activate</button>`);
    else html=br2DlgHtml(I("br2-hex"),"a",`Deactivate ${esc(x.name)}?`,`${x.used?`It stays on the ${x.used} concept${x.used>1?"s":""} already using it, but can’t be added to new ones. Creators waiting for delivery aren’t affected.`:"It can’t be added to new concepts. You can reactivate it any time."}`,br2DCard(br2Logo(b),`${esc(x.name)} · ${esc(b.name)}`,`${x.type}${x.gift?" · gift":""} · ${x.used?`${x.used} concept${x.used>1?"s":""}`:"not used yet"}`),`<button type="button" class="btn sec" data-mclose>Keep Active</button><button type="button" class="btn pri" data-br2-do="poff:${x.id}">Deactivate</button>`); }
  if(p.dlg==="pdel"){ const [x,b]=br2FindP(p.id);
    html=br2DlgHtml(I("br2-trash"),"r",`Delete ${esc(x.name)}?`,"It isn’t used in any concept, so nothing else changes. This can’t be undone.",br2DCard(br2Logo(b),`${esc(x.name)} · ${esc(b.name)}`,`${x.type} · not used in concepts`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn ylred" data-br2-do="pdel:${x.id}">Delete product</button>`); }
  if(p.dlg==="bdel"){ const b=br2B(p.id);
    html=br2DlgHtml(I("br2-trash"),"r",`Delete ${esc(b.name)}?`,`It has no campaigns. Its ${b.branches.length} branches and ${b.products.length} products are deleted too. This can’t be undone.`,br2DCard(br2Logo(b),esc(b.name),`#${b.num} · ${br2St(b)}`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn ylred" data-br2-do="bdel:${b.id}">Delete brand</button>`); }
  if(!html) return;
  xModal("br2dlg",html); M.dataset.br2=p.route?"":location.hash; M.dataset.br2back=p.back||"";
  $("#xdT",M).focus();
}
/* open a dialog without changing the hash (from row menus on any screen) */
function br2Open(dlg,id){ BR2.pop=null; render(); br2Dlg({dlg,id,route:true}); }
M.addEventListener("close",()=>{ if(!M.classList.contains("br2dlg")) return; M.className="m"; M.removeAttribute("aria-labelledby"); const h=M.dataset.br2; delete M.dataset.br2;
  if(h&&location.hash===h){ const p=br2Parse(h.slice(1)); location.hash=p.dlg==="saved"?"brands":p.dlg==="bdeact"?"brand-"+p.id:p.r; } });
M.addEventListener("click",e=>{ if(!M.classList.contains("br2dlg")) return;
  if(e.target.closest("[data-br2-dgo]")){ delete M.dataset.br2; M.close(); return; }
  const d=e.target.closest("[data-br2-do]"); if(!d) return; const [a,id]=d.dataset.br2Do.split(":");
  delete M.dataset.br2; const back=location.hash; M.close();
  if(a==="boff"||a==="bon"){ const b=br2B(id); b.active=a==="bon"; br2Log(b,`Brand ${b.active?"activated":"deactivated"} by Gamal Admin`); if(/-deactivate$/.test(back)) location.hash="brand-"+id; else render(); yToast("ok",`${b.name} is ${b.active?"active":"inactive"}`,b.active?"Campaigns can be created again.":"No new campaigns can be created. Live ones keep running."); }
  if(a==="roff"){ const [r,b]=br2FindR(id); r.status="Inactive"; br2Log(b,`Branch “${r.name}” deactivated`); location.hash=/branch-(delete|blocked)/.test(back)?"brand-branches":back.slice(1); render(); yToast("ok",`${r.name} is inactive`,"It stays on its concepts but can’t be picked for new ones."); }
  if(a==="rdel"){ const [r,b]=br2FindR(id); b.branches.splice(b.branches.indexOf(r),1); br2Log(b,`Branch “${r.name}” deleted`); location.hash=/branch-(delete|blocked)/.test(back)?"brand-branches":back.slice(1); render(); yToast("ok",`${r.name} branch deleted`,`${b.name} now has ${b.branches.length} branch${b.branches.length===1?"":"es"}.`); }
  if(a==="poff"||a==="pon"){ const [x,b]=br2FindP(id); x.status=a==="pon"?"Active":"Inactive"; br2Log(b,`Product “${x.name}” ${a==="pon"?"activated":"deactivated"}`); location.hash=/product-deactivate/.test(back)?"brand-products":back.slice(1); render(); yToast("ok",`${x.name} is ${x.status.toLowerCase()}`,a==="pon"?"It can be added to new concepts.":"It stays on existing concepts."); }
  if(a==="pdel"){ const [x,b]=br2FindP(id); b.products.splice(b.products.indexOf(x),1); br2Log(b,`Product “${x.name}” deleted`); render(); yToast("ok",`${x.name} deleted`,`${b.name} now has ${b.products.length} product${b.products.length===1?"":"s"}.`); }
  if(a==="bdel"){ const b=br2B(id); OB_BRANDS.splice(OB_BRANDS.indexOf(b),1); location.hash="brands"; yToast("ok",`${b.name} deleted`,"It’s removed from Brands."); }
});

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const h0=location.hash.slice(1); if(!BR2_HOST.some(f=>f(h0))&&(!BR2.cur||!/^(brands|brand-branches|brand-products)$/.test(br2Parse(h0)?.r||""))) return;
  const t=e.target.closest("[data-br2-tab],[data-br2-chip],[data-br2-pop],[data-br2-flt],[data-br2-view],[data-br2-pg],[data-br2-clear],[data-br2-act],[data-br2-row],[data-br2-rmlogo],[data-br2-rmimg]");
  if(BR2.pop&&!e.target.closest(".br2pop")&&!(t&&t.dataset.br2Pop)){ BR2.pop=null; if(!t){ render(); return; } }
  if(!t) return; const d=t.dataset;
  if(d.br2Tab){ const [k,v]=d.br2Tab.split("|"); BR2.tab[k]=v; BR2.page[k]=0; render(); return; }
  if(d.br2Chip){ const [k,v]=d.br2Chip.split("|"); BR2.chip[k]=BR2.chip[k]===v?null:v; BR2.page[k]=0; render(); return; }
  if(d.br2Pop){ e.stopPropagation(); BR2.pop=BR2.pop===d.br2Pop?null:d.br2Pop; render(); if(BR2.pop) $(".br2pop button,.br2pop input")?.focus(); return; }
  if(d.br2Flt){ const [k,v]=d.br2Flt.split("|"); BR2.flt[k]=v; BR2.pop=null; BR2.page[k]=0; render(); $(`[data-br2-pop="flt-${k}"]`)?.focus(); return; }
  if(d.br2View){ const [k,v]=d.br2View.split("|"); BR2.view[k]=v; render(); $(`[data-br2-view="${k}|${v}"]`)?.focus(); return; }
  if(d.br2Pg){ const [k,s]=d.br2Pg.split("|"); BR2.page[k]=Math.max(0,BR2.page[k]+ +s); render(); return; }
  if(d.br2Clear){ const k=d.br2Clear; BR2.q[k]=""; BR2.chip[k]=null; BR2.flt[k]="Any"; BR2.fx[k]={}; BR2.tab[k]=(BR2.tabDef&&BR2.tabDef[k])||"All"; if(/-noresults$/.test(location.hash)) location.hash=location.hash.slice(1).replace(/-noresults$/,""); else render(); $(`#br2q-${k}`)?.focus(); return; }
  if(d.br2Rmlogo!==undefined){ BR2.form.v.logo=null; render(); return; }
  if(d.br2Rmimg!==undefined){ BR2.form.v.imgs.splice(+d.br2Rmimg,1); render(); return; }
  if(d.br2Row){ if(e.target.closest("a,button,input,label,.lx-c")) return; location.hash=d.br2Row.slice(1); return; }
  if(d.br2Act){ const [a,id]=d.br2Act.split(/:(.+)/); BR2.pop=null;
    if(a==="go"){ location.hash=id; return; }
    if(a==="redit"){ location.hash="branch-edit-"+id; return; } if(a==="pedit"){ location.hash="product-edit-"+id; return; }
    if(a==="rtoggle"){ const [r,b]=br2FindR(id); if(r.status==="Active"&&r.used){ br2Open("blocked",id); return; } r.status=r.status==="Active"?"Inactive":"Active"; br2Log(b,`Branch “${r.name}” ${r.status==="Active"?"activated":"deactivated"}`); render(); yToast("ok",`${r.name} is ${r.status.toLowerCase()}`,""); return; }
    if(a==="rdel"){ br2Open("delete",id); return; }
    if(a==="ptoggle"){ br2Open("pdeact",id); return; } if(a==="pdel"){ br2Open("pdel",id); return; }
    if(a==="btoggle"){ br2Open("bdeact",id); return; } if(a==="bdel"){ br2Open("bdel",id); return; }
  }
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&BR2.pop&&!M.open){ const p=BR2.pop; BR2.pop=null; render(); $(`[data-br2-pop="${p}"]`)?.focus(); }
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("tr[data-br2-row]")){ e.preventDefault(); location.hash=e.target.dataset.br2Row.slice(1); } });
document.addEventListener("input",e=>{ const t=e.target;
  if(t.dataset&&t.dataset.br2Q!==undefined){ const k=t.dataset.br2Q; BR2.q[k]=t.value; BR2.page[k]=0; render(true); return; }
  const f=BR2.form; if(!f||!t.dataset) return;
  if(t.dataset.br2In){ const k=t.dataset.br2In; f.v[k]=t.type==="checkbox"?t.checked:t.value; if(f.tried&&f.err[k]){ const e2=br2Validate(f); if(!e2[k]){ delete f.err[k]; render(true); } } if(t.tagName==="SELECT"||t.type==="radio"||t.type==="checkbox") render(true); return; }
});
document.addEventListener("change",e=>{ const t=e.target; if(!t.dataset) return;
  if(t.dataset.br2Per){ const k=t.dataset.br2Per; BR2.per[k]=+t.value; BR2.page[k]=0; render(); return; }
  if(t.dataset.br2Col){ const [k,c]=t.dataset.br2Col.split("|"); const h=BR2.hide[k], i=h.indexOf(c); if(t.checked&&i>=0) h.splice(i,1); if(!t.checked&&i<0) h.push(c); render(); $(`[data-br2-col="${k}|${c}"]`)?.focus(); return; }
  if(t.dataset.br2Int){ const f=BR2.form, v=t.dataset.br2Int, a=f.v.interests, i=a.indexOf(v); if(t.checked&&i<0) a.push(v); if(!t.checked&&i>=0) a.splice(i,1); if(f.tried){ if(a.length) delete f.err.interests; else f.err.interests="Choose at least one interest"; } render(); $(`[data-br2-int="${CSS.escape(v)}"]`)?.focus(); return; }
  if(t.dataset.br2File){ const f=BR2.form, files=[...t.files]; if(!files.length) return;
    if(t.dataset.br2File==="logo"){ const x=files[0]; if(!/^image\/(png|jpeg|svg\+xml|webp)$/.test(x.type)){ f.err.logo="Use a PNG, JPG, SVG or WebP file"; render(); return; } if(x.size>100*1024){ f.err.logo=`This logo is ${Math.ceil(x.size/1024)} KB. Use one up to 100 KB.`; render(); return; }
      const rd=new FileReader(); rd.onload=()=>{ f.v.logo=rd.result; delete f.err.logo; render(); }; rd.readAsDataURL(x); return; }
    const bad=files.filter(x=>!/^image\/(png|jpeg)$/.test(x.type)||x.size>1024*1024); const ok=files.filter(x=>!bad.includes(x));
    if(bad.length) f.err.imgs=`${bad.length} file${bad.length>1?"s were":" was"} skipped: use PNG or JPG up to 1 MB.`; else delete f.err.imgs;
    let n=ok.length; if(!n){ render(); return; } ok.forEach(x=>{ const rd=new FileReader(); rd.onload=()=>{ f.v.imgs.push(rd.result); if(--n===0) render(); }; rd.readAsDataURL(x); }); }
});
document.addEventListener("submit",e=>{ if(e.target.id!=="br2form") return; e.preventDefault(); const s=e.submitter; br2Save(s&&s.dataset.br2Save||"next"); });
