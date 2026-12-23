/* =====================================================================
   60 · General settings, Roles, User sessions, Platform settings (prefix set)
   OGBEES-263 / 264 (revamp, no logic change) and their R1 tickets:
   39-40 Countries · 41-42 Interests · 43-44 Places & moods, Roles to play · 45-46 Leave reasons
   47-48 FAQs · 49-50 Governance tags · 51-52 Creator tags · 53-54 Static pages
   101 Roles · 58 Platform settings · 60 User sessions
   Every list has: #<list>[-empty|-noresults] · #<item>-new · #<item>-<id>[-edit|-delete]
   Built on the Brands list and form helpers (br2*), the admin screen shell (adm*)
   and the campaign rich text editor (cmpRte). To add a list, add one entry to SET.
   SAMPLE DATA ONLY.
   ===================================================================== */
const SET_RT=["bold","italic","insertUnorderedList","insertOrderedList","undo","redo"];
const setImg=(l,sz)=>`<span class="br2logo t-n set-im${sz?" "+sz:""}" aria-hidden="true">${l}</span>`;
const setPic=(src)=>`<img src="${esc(src)}" alt="">`;
const setFlagEG="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path fill="#CE1126" d="M0 0h36v12H0z"/><path fill="#fff" d="M0 12h36v12H0z"/><path fill="#000" d="M0 24h36v12H0z"/><circle cx="18" cy="18" r="3.4" fill="#C09300"/></svg>');
/* rows: compact sample tables → records {id,name,ar,on,ts,...} */
const setTs=s=>{ const [d,m,y]=s.split(" "); return Date.UTC(+y,ADM_MO.indexOf(m),+d,10,0); };
const setRows=(rows,keys)=>rows.map((r,i)=>{ const o={id:String(i+1),on:true,ts:setTs("12 Jan 2026")+i*3*ADM_DAY}; keys.forEach((k,j)=>{ if(r[j]!==undefined) o[k]=r[j]; }); if(typeof o.at==="string") o.ts=setTs(o.at); return o; });
const p_=t=>`<p>${t}</p>`;

/* ---------- the lists ---------- */
const SET={
  countries:{one:"country",One:"Country",g:"content",ic:"loc",title:"Countries",desc:"Countries the platform supports. They set the phone number rules and the currency.",noDel:1,onLabel:"Active country",
    data:setRows([["Egypt","مصر","EG","مصر","EGP","جنيه مصري","20","10","14",setFlagEG]],["name","ar","short","shortAr","cur","curAr","code","phone","nid","img"]),
    cols:[["code","Country code",140,x=>"+"+esc(x.code)],["phone","Phone number limit",170,x=>`${esc(x.phone)} digits`]],
    pic:x=>x.img?setPic(x.img):br2Ini(x.name),
    form:[["Basic information","Names and currency need English and Arabic.",[{k:"name",l:"Country name",la:"اسم الدولة",ph:"e.g. Saudi Arabia",pa:"اكتب اسم الدولة",t:"bi",req:1},{k:"short",l:"Short name",la:"الاسم المختصر",ph:"e.g. KSA",pa:"مثال: السعودية",t:"bi",req:1},{k:"cur",l:"Currency",la:"العملة",ph:"e.g. SAR",pa:"مثال: ريال",t:"bi",req:1},{k:"code",l:"Country code",ph:"e.g. 966",t:"num",req:1}]],
      ["Flag","Shown next to phone numbers.",[{k:"img",l:"Country flag",t:"img",req:1,acc:"image/png,image/jpeg,image/svg+xml,image/webp",hint:"PNG, JPG, SVG or WebP"}]],
      ["Limits & rules","",[{k:"phone",l:"Phone number limit",ph:"e.g. 9",t:"num",req:1,hint:"Maximum digits allowed."},{k:"nid",l:"National ID limit",ph:"e.g. 10",t:"num",hint:"Leave empty if not applicable."}]]]},
  interests:{one:"interest",One:"Interest",g:"content",ic:"heart",title:"Interests",desc:"What creators pick from in “Choose Your Interests” in the app.",noDel:1,onLabel:"Active interest",
    data:setRows([["Beauty","الجمال","magic"],["Skincare","العناية بالبشرة","sun"],["Fashion","الموضة","tag"],["Lifestyle","أسلوب الحياة","heart"],["Kids","الأطفال","smile"],["Food & Beverage","الأطعمة والمشروبات","shop"],["Groceries","البقالة","box"],["Tech","التكنولوجيا","monitor"],["Home & Living","المنزل والمعيشة","house"],["E-commerce & Retail","التجارة الإلكترونية","wallet"],["Fitness","اللياقة","activity"],["Travel","السفر","location"],["Music","الموسيقى","headphone"],["Film & Series","الأفلام والمسلسلات","video-square"],["Education","التعليم","lamp"],["Football","كرة القدم",""],["Pets","الحيوانات الأليفة",""],["Cars","السيارات","",false]],["name","ar","icon","on"]),
    pic:x=>x.img?setPic(x.img):x.icon?I(x.icon):br2Ini(x.name), chips:[["No icon",x=>!x.img&&!x.icon]],
    form:[["Name","Creators see the language their app is in.",[{k:"name",l:"Name",la:"الاسم",ph:"e.g. Gaming",pa:"اكتب الاسم",t:"bi",req:1}]],["Icon","Shown on the interest in the app.",[{k:"img",l:"Icon",t:"img",acc:"image/svg+xml",max:100,hint:"Upload icon as SVG. Maximum size is 100KB."}]]]},
  "places-moods":{one:"place-mood",One:"Place and mood",g:"content",ic:"smile",title:"Places & moods",desc:"The setting and feel brands can ask for in a concept.",nw:"New Place And Mood",onLabel:"Active",
    data:setRows([["Driving","أثناء القيادة"],["Ramadan Vibes","أجواء رمضان"],["Cooking Moments","لحظات الطبخ"],["Morning Routine","روتين الصباح"],["At The Gym","في الجيم"],["Beach Day","يوم على البحر"],["Cozy Home","أجواء المنزل"],["Coffee Shop","في الكافيه"],["Family Gathering","لمة العيلة"],["Night Out","سهرة"],["Office Day","يوم في المكتب"],["Shopping Trip","جولة تسوق"],["Winter Evening","ليلة شتوية",false]],["name","ar","on"])},
  "roles-to-play":{one:"role-to-play",One:"Role to play",g:"content",ic:"user-square",title:"Roles to play",desc:"The kind of person brands can ask a creator to be in a concept.",nw:"New Role To Play",onLabel:"Active",
    data:setRows([["Newly Married Couples","متزوجون حديثًا"],["Gen-Z Hijabis","محجبات جيل زد"],["Coffee Lover","محب القهوة"],["Busy Mom","أم مشغولة"],["University Student","طالب جامعي"],["Home Cook","طباخ منزلي"],["Fitness Fan","محب الرياضة"],["Tech Reviewer","مراجع تقني"],["Pet Owner","صاحب حيوان أليف"],["Office Worker","موظف مكتب"],["Frequent Traveler","كثير السفر",false]],["name","ar","on"])},
  "leave-reasons":{one:"leave-reason",One:"Leave reason",g:"content",ic:"logout",title:"Leave reasons",desc:"What creators pick from when they leave a concept.",onLabel:"Active",nameL:"Title",nameLa:"العنوان",
    data:setRows([[ADM_BEES,"لا يتم اختياري في الحملات"],["Not enough bees available","لا توجد حملات كافية"],["Sample reason","سبب تجريبي",false]],["name","ar","on"]), noDate:1},
  faqs:{one:"faq",One:"FAQ",g:"app",ic:"message-question",title:"FAQs",desc:"Questions and answers people see in Help.",onLabel:"Active",nameL:"Question",nw:"New FAQ",wide:1,noDate:1,
    data:setRows([["Which payment methods do you accept?","ما طرق الدفع المتاحة؟","You can pay by bank transfer or card. The invoice is sent once the campaign is approved.","يمكنك الدفع بتحويل بنكي أو بالبطاقة. تُرسل الفاتورة بعد الموافقة على الحملة."],["How many revisions are included?","كم عدد التعديلات المتاحة؟","Each video includes two rounds of changes.","كل فيديو يشمل جولتين من التعديلات."],["How long does delivery take?","كم تستغرق مدة التسليم؟","Most videos are ready within 7 to 10 days after the creator is chosen.","معظم الفيديوهات تكون جاهزة خلال ٧ إلى ١٠ أيام من اختيار صانع المحتوى."],["How are creators chosen?","كيف يتم اختيار صنّاع المحتوى؟","We match your brief with creators by interest, tier and location.","نطابق طلبك مع صنّاع المحتوى حسب الاهتمام والمستوى والمكان."],["What are the steps from start to finish?","ما الخطوات من البداية للنهاية؟","Share your brief, approve the concepts, review the videos, then download them.","شارك طلبك، وافق على الأفكار، راجع الفيديوهات ثم حمّلها."],["Why work with OGBees?","لماذا العمل مع OGBees؟","You get real content from real people, managed in one place.","تحصل على محتوى حقيقي من أشخاص حقيقيين في مكان واحد."],["Can I use the videos in ads?","هل يمكنني استخدام الفيديوهات في الإعلانات؟","Yes, if usage rights are part of your package.","نعم، إذا كانت حقوق الاستخدام ضمن باقتك.",false]],["name","ar","ans","ansAr","on"]),
    cols:[["ans","Answer",400,x=>`<span class="set-cl">${esc(x.ans)}</span>`]],
    form:[["General information","People see the language their app is in.",[{k:"name",l:"Question",la:"السؤال",ph:"e.g. How do I get paid?",pa:"اكتب السؤال",t:"bi",req:1},{k:"ans",l:"Answer",la:"الإجابة",ph:"Write a short, clear answer",pa:"اكتب إجابة قصيرة وواضحة",t:"area",req:1}]]]},
  "governance-tags":{one:"governance-tag",One:"Governance tag",g:"content",ic:"shield-tick",title:"Governance tags",desc:"Ready-made reasons the team picks when rejecting or suspending a creator.",onLabel:"Active",
    data:setRows([["Low video quality","جودة فيديو منخفضة",p_("The video is blurry, dark or hard to hear."),p_("الفيديو غير واضح أو مظلم أو صوته ضعيف."),"Rejection"],["Off brief","لا يطابق المطلوب",p_("The content doesn’t follow the concept brief."),p_("المحتوى لا يتبع تفاصيل الفكرة."),"Rejection"],["Incomplete profile","ملف غير مكتمل",p_("Required details or social accounts are missing."),p_("بيانات مطلوبة أو حسابات تواصل ناقصة."),"Rejection"],["Repeated late delivery","تأخر متكرر في التسليم",p_("Missed the deadline on three or more concepts."),p_("تجاوز الموعد في ثلاث أفكار أو أكثر."),"Suspension"],["Unreachable","لا يمكن التواصل معه",p_("Didn’t answer calls or messages for 14 days."),p_("لم يرد على الاتصالات أو الرسائل لمدة ١٤ يومًا."),"Suspension"],["Policy violation","مخالفة السياسة",p_("Broke the content or behaviour rules."),p_("خالف قواعد المحتوى أو السلوك."),"Suspension",false]],["name","ar","desc","descAr","type","on"]),
    tabs:[["Rejection",x=>x.type==="Rejection"],["Suspension",x=>x.type==="Suspension"]],
    cols:[["desc","Description",310,x=>`<span class="set-cl">${esc(setText(x.desc))}</span>`],["type","Type",120,x=>admPill(x.type,x.type==="Rejection"?"a":"r")]],
    form:[["Translations","The team and the creator see their own language.",[{k:"name",l:"Name",la:"الاسم",ph:"e.g. Wrong product shown",pa:"اكتب الاسم",t:"bi",req:1},{k:"desc",l:"Description",la:"الوصف",ph:"When should the team use this reason?",pa:"متى يُستخدم هذا السبب؟",t:"rich",req:1}]],["Type","Where the team can pick this reason.",[{k:"type",l:"Type",t:"sel",opts:()=>[["Rejection","Rejection"],["Suspension","Suspension"]],ph:"Choose a type",req:1}]]]},
  "creator-tags":{one:"creator-tag",One:"Creator tag",g:"content",ic:"tag",title:"Creator tags",desc:"Internal labels for grouping creators. Brands and creators don’t see them.",onLabel:"Active",
    data:setRows([["Social Class","المستوى الاجتماعي","","0"],["A","أ","1","1"],["B","ب","1","2"],["C","ج","1","3"],["English level","مستوى الإنجليزية","","1"],["Fluent","طليق","5","1"],["Good","جيد","5","2"],["Basic","أساسي","5","3",false],["Camera setup","معدات التصوير","","2"],["Phone only","هاتف فقط","9","1"],["Full kit","معدات كاملة","9","2"]],["name","ar","parent","sort","on"]),
    order:l=>l.filter(x=>!x.parent).sort((a,b)=>a.sort-b.sort).flatMap(a=>[a,...l.filter(x=>x.parent===a.id).sort((x,y)=>x.sort-y.sort)]),
    tabs:[["Top level",x=>!x.parent],["Subtags",x=>!!x.parent]],
    nm:x=>x.parent?`<span class="set-sub" aria-hidden="true"></span>`:"",
    cols:[["parent","Parent tag",210,x=>x.parent?esc(setOf("creator-tags",x.parent)?.name||"—"):"—"],["sort","Sort order",120,x=>esc(x.sort)]],
    form:[["Translations","Used by the team only.",[{k:"name",l:"Name",la:"الاسم",ph:"e.g. Arabic level",pa:"اكتب الاسم",t:"bi",req:1},{k:"desc",l:"Description",la:"الوصف",ph:"What this tag means",pa:"معنى هذه العلامة",t:"rich"}]],["Relations","",[{k:"parent",l:"Parent tag",t:"sel",ph:"No parent, top level",opts:f=>SET["creator-tags"].data.filter(x=>!x.parent&&x.id!==f.id).map(x=>[x.id,x.name]),hint:"Only top-level tags can be selected as parent (two levels only).",lock:f=>f.id&&SET["creator-tags"].data.some(x=>x.parent===f.id)?"This tag has subtags, so it has to stay at the top level.":""},{k:"sort",l:"Sort order",t:"num",req:1,def:"0",hint:"Lower numbers come first."}]]],
    block:x=>{ const n=SET["creator-tags"].data.filter(y=>y.parent===x.id).length; return n?`It has ${n} subtag${n>1?"s":""}. Move or delete ${n>1?"them":"it"} first.`:""; }},
  "static-pages":{one:"static-page",One:"Static page",g:"app",ic:"document",title:"Static pages",desc:"Legal and company pages people can open in the app.",onLabel:"Active",nameL:"Title",
    data:setRows([["Privacy Policy","سياسة الخصوصية","<h2>What we collect</h2><p>Your name, phone number and the social accounts you connect.</p><h2>How we use it</h2><ul><li>To match you with campaigns</li><li>To pay you</li></ul>","<h2>ما نجمعه</h2><p>اسمك ورقم هاتفك وحسابات التواصل التي تربطها.</p>","Privacy policy",""],["Our Vision","رؤيتنا",p_("Every brand can tell its story through real people."),p_("كل علامة تروي قصتها من خلال أشخاص حقيقيين."),"Vision","assets/ugc-sunset.jpg"],["Our Mission","مهمتنا",p_("Make creator content simple for brands and fair for creators."),p_("نجعل محتوى الصنّاع سهلًا للعلامات وعادلًا للصنّاع."),"Mission","assets/ugc-latte.jpg"],["About Us","من نحن",p_("OGBees connects brands with everyday creators."),p_("OGBees تربط العلامات بصنّاع المحتوى."),"About","assets/ugc-yoga.jpg"],["Terms & Conditions","الشروط والأحكام","<h2>Using OGBees</h2><p>By creating an account you agree to these terms.</p>","<h2>استخدام OGBees</h2><p>بإنشاء حساب فأنت توافق على هذه الشروط.</p>","Terms",""]],["name","ar","desc","descAr","type","img"]),
    pic:x=>x.img?setPic(x.img):I("document"),
    cols:[["desc","Description",320,x=>`<span class="set-cl">${esc(setText(x.desc))}</span>`],["type","Type",130,x=>esc(x.type)]],
    form:[["Translations","People see the language their app is in.",[{k:"name",l:"Title",la:"العنوان",ph:"e.g. Refund policy",pa:"اكتب العنوان",t:"bi",req:1},{k:"desc",l:"Description",la:"الوصف",ph:"Write the page here",pa:"اكتب الصفحة هنا",t:"rich",full:1,req:1}]],["Image","Shown at the top of the page.",[{k:"img",l:"Image",t:"img",acc:"image/png,image/jpeg,image/webp",hint:"Best if image size is between 500KB and 1MB."}]],["Type","Tells the app where to show this page.",[{k:"type",l:"Type",t:"sel",req:1,ph:"Choose a type",opts:()=>["Privacy policy","Terms","About","Mission","Vision"].map(t=>[t,t])}]]]}
};
const SET_NAME=(l,la)=>[["Translations","People see the language their app is in.",[{k:"name",l,la,ph:"Write it in English",pa:"اكتبه بالعربية",t:"bi",req:1}]]];
const setOf=(r,id)=>SET[r].data.find(x=>x.id===id);
function setText(h){ const d=document.createElement("template"); d.innerHTML=String(h||"").replace(/<\/(p|h2|h3|li|div)>/g," "); return d.content.textContent.replace(/\s+/g," ").trim(); }
Object.entries(SET).forEach(([r,d])=>{ d.r=r; d.s="set-"+r; d.form=d.form||SET_NAME(d.nameL||"Name",d.nameLa||"الاسم"); d.nw=d.nw||"New "+d.One.replace(/\b[a-z]/g,m=>m.toUpperCase()); d.fields=d.form.flatMap(x=>x[2]); });

/* ---------- list, sheet, form and dialogs for every entry in SET ---------- */
const setLow=d=>d.One==="FAQ"?"FAQ":d.One.toLowerCase();
const setStat=x=>br2Pill(x.on?"Active":"Inactive");
function setList(p){ const d=SET[p.r], s=d.s, all=p.empty?[]:(d.order?d.order(d.data):d.data), t=BR2.tab[s];
  const tb=d.tabs||[["Active",x=>x.on],["Inactive",x=>!x.on]], head=br2Head(d.title,d.desc,`<a class="btn pri br2nb" href="#${d.one}-new">${I("plus")}${d.nw}</a>`);
  const tabs=br2Tabs(s,[["All",all.length],...tb.map(([l,f])=>[l,all.filter(f).length])],d.tabs?"Type":"Status");
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I(d.ic),"",`No ${d.title==="FAQs"?"FAQs":d.title.toLowerCase()} yet`,`Add the first one and it shows up here.`,`<a class="btn pri" href="#${d.one}-new">${I("plus")}${d.nw}</a>`)}</section>`;
  const tf=tb.find(x=>x[0]===t), chips=(d.chips||[]).map(([l,f])=>[l,f]), ch=chips.find(c=>c[0]===BR2.chip[s]);
  const rows=all.filter(x=>(!tf||tf[1](x))&&(BR2.flt[s]==="Any"||x.on===(BR2.flt[s]==="Active"))&&(!ch||ch[1](x))&&admFind(s,[x.name,x.ar,x.ans,x.type,x.short,x.code,"#"+x.id].filter(Boolean).join(" ")));
  const pic=x=>d.pic?setImg(d.pic(x)):"", h=x=>`${d.one}-${x.id}`;
  const cols=[{k:"n",l:d.nameL||"Name",w:d.wide?320:d.cols?270:420,f:x=>`<div class="br2who">${d.nm?d.nm(x):""}${pic(x)}<div><a class="br2nm" href="#${h(x)}">${esc(x.name)}</a><small>#${x.id} · <span lang="ar" dir="rtl">${esc(x.ar||"")}</span></small></div></div>`},...(d.cols||[]).map(([k,l,w,f])=>({k,l,w,f})),{k:"on",l:"Status",w:d.cols?120:200,f:setStat},...(d.noDate?[]:[{k:"c",l:"Created",f:x=>admDate(x.ts)}]),
    {k:"act",l:"",w:56,f:(x,i,n)=>admMenu(s,x.id,[["View","go:"+h(x)],["Edit",`go:${h(x)}-edit`],...(d.noDel?[]:[["Delete…",`go:${h(x)}-delete`,"br2danger",d.block&&d.block(x)]])],i,n)}];
  return admList({s,rows,cols,head,tabs,ph:d.r==="faqs"?"Question or answer":"Name or ID",chips:chips.map(([l,f])=>[l,all.filter(f).length]),flt:"Status",fopts:d.tabs?["Active","Inactive"]:[],
    none:admEmptyQ(s,(d.r==="faqs"?"FAQ":setLow(d))+" matches","Check the spelling, or search in the other language."),row:x=>`data-br2-row="#${h(x)}"`,card:x=>admCard("#"+h(x),d.pic?setImg(d.pic(x),"lg"):setImg(I(d.ic),"lg"),x.name,x.ar||"",d.noDate?"#"+x.id:admDate(x.ts),setStat(x)),note:`${all.length} sample ${all.length===1?setLow(d):d.title==="FAQs"?"FAQs":d.title.toLowerCase()}. Some names come from the tickets, the rest are made up.`}); }
const setBi=(a,b)=>`${esc(a||"—")}${b?`<span class="set-ar" lang="ar" dir="rtl">${esc(b)}</span>`:""}`;
function setSheet(p){ const d=SET[p.r], x=setOf(p.r,p.id), q=[["Status",setStat(x),1]];
  d.fields.forEach(f=>{ const v=x[f.k], va=x[f.k+"Ar"]||(f.k==="name"?x.ar:"");
    if(f.t==="bi"||f.t==="area") q.push([f.l,setBi(v,va),1]);
    else if(f.t==="rich") q.push([f.l,v?`<div class="cmp-rtv">${cmpClean(v)}</div>${va?`<div class="cmp-rtv set-ar" lang="ar" dir="rtl">${cmpClean(va)}</div>`:""}`:"None",1]);
    else if(f.t==="img") q.push([f.l,v||x.icon?setImg(d.pic(x),"lg"):"Not added",1]);
    else if(f.t==="sel") q.push([f.l,(f.opts({}).find(o=>o[0]===v)||["",v||"None"])[1]]);
    else q.push([f.l,v||"Not set"]); });
  if(d.r==="creator-tags"){ const c=d.data.filter(y=>y.parent===x.id); if(c.length) q.push(["Subtags",c.map(y=>y.name).join(", ")]); }
  if(!d.noDate) q.push(["Created",admDate(x.ts)]);
  const why=d.block&&d.block(x);
  return {t:x.name,sub:`${d.One} #${x.id}`,q,foot:`${d.noDel||why?"":`<a class="btn sec adm-red" href="#${d.one}-${x.id}-delete">Delete…</a>`}<a class="btn pri" href="#${d.one}-${x.id}-edit">${I("edit-2")}Edit</a>`}; }
function setInit(p,h){ const d=SET[p.r], x=p.id?setOf(p.r,p.id):null, v={on:x?x.on:true}, rt={};
  d.fields.forEach(f=>{ [f.k,...(["bi","area","rich"].includes(f.t)?[f.k+"Ar"]:[])].forEach(k=>{ const val=x?(k==="nameAr"?x.ar:x[k])||"":f.def||""; if(f.t==="rich") rt[k]={d:setText(val),dh:val,free:1,attach:f.full?setAttach:null}; else v[k]=val; }); });
  if(x&&x.icon) v.icon=x.icon; return {k:"adm",set:p.r,h,id:p.id||null,err:{},tried:false,v,rt}; }
/* one field → html */
function setTa(f,key,label,ph,ar,req){ const e=f.err[key], id="br2f-"+key; return `<div class="br2f${ar?" ar":""}"><label for="${id}">${ar?`<span dir="rtl" lang="ar">${label}</span>`:label}</label><textarea id="${id}" rows="4" data-br2-in="${key}" placeholder="${esc(ph)}"${ar?' dir="rtl" lang="ar"':""}${req?' aria-required="true"':""}${e?` aria-invalid="true" aria-describedby="${id}-e"`:""}>${esc(f.v[key]||"")}</textarea>${e?`<small class="br2err" id="${id}-e">${esc(e)}</small>`:""}</div>`; }
function setRich(f,c,ar){ const k=c.k+(ar?"Ar":""), o=f.rt[k], id="br2f-"+k, bad=f.tried&&c.req&&!o.d.trim(), lab=ar?`${c.la} (Arabic)${c.req?"*":""}`:`${c.l} (English)${c.req?"*":""}`;
  return `<div class="br2f${ar?" ar":""}"><span class="br2fl" id="${id}-l"${ar?' dir="rtl" lang="ar"':""}>${lab}</span>${cmpRte(id,"s-"+k,cmpClean(o.dh),{ar,bad,ph:ar?c.pa:c.ph,lab:`${c.l} in ${ar?"Arabic":"English"}`,tools:c.full?null:SET_RT})}${bad?`<small class="br2err" id="${id}-e">Add the ${c.l.toLowerCase()} in ${ar?"Arabic":"English"}</small>`:""}</div>`; }
function setField(f,c){ const st=c.req?"*":"", hint=c.hint&&c.t!=="img"?`<small class="set-h">${c.hint}</small>`:"";
  if(c.t==="bi"||c.t==="area"){ const la=`${c.la} (Arabic)${st}`, l=`${c.l} (English)${st}`; return c.t==="bi"?br2In(f,c.k,l,c.ph,{req:c.req})+br2In(f,c.k+"Ar",la,c.pa,{ar:1,req:c.req}):setTa(f,c.k,l,c.ph,0,c.req)+setTa(f,c.k+"Ar",la,c.pa,1,c.req); }
  if(c.t==="rich") return `<div class="set-w${c.full?"":" two"}">${setRich(f,c,false)}${setRich(f,c,true)}</div>`;
  if(c.t==="num") return `<div class="set-f">${br2In(f,c.k,c.l+st,c.ph||"",{req:c.req,type:"tel"})}${hint}</div>`;
  if(c.t==="sel"){ const lock=c.lock&&c.lock(f); return `<div class="set-f">${lock?br2Sel(f,c.k,c.l+st,[],c.ph).replace("<select ","<select disabled "):br2Sel(f,c.k,c.l+st,c.opts(f),c.ph,c.req)}<small class="set-h">${lock||c.hint||""}</small></div>`; }
  const e=f.err[c.k], src=f.v[c.k];
  return `<div class="br2f set-w"><span class="br2fl" id="set-il">${c.l}${st}</span>${src||f.v.icon?`<div class="br2up has"><span class="br2upi set-pv">${src?setPic(src):I(f.v.icon)}</span><span><b>${c.l} added</b><small>${c.hint}</small></span><button type="button" class="btn sec sm" data-set-rmimg="${c.k}">Remove</button></div>`:`<label class="br2up${e?" bad":""}"><input type="file" class="br2file" id="br2f-${c.k}" accept="${c.acc}" data-set-file="${c.k}" aria-labelledby="set-il"${e?` aria-invalid="true" aria-describedby="br2f-${c.k}-e"`:""}><span class="br2upp">${I("plus")}</span><span><b>Drop the file here or browse</b><small>${c.hint}</small></span></label>`}${e?`<small class="br2err" id="br2f-${c.k}-e">${esc(e)}</small>`:""}</div>`; }
const setFoot=(ed,one,back,note)=>`<div class="br2ff"><p>${note}</p><div><a class="btn sec" href="#${back}">Cancel</a>${ed?`<button type="submit" class="btn pri">${I("check")}Save Changes</button>`:`<button type="submit" class="btn sec" data-set-save="another">Create &amp; Create Another</button><button type="submit" class="btn pri">${I("plus")}Create ${one}</button>`}</div></div>`;
function setForm(p){ const d=SET[p.r], f=BR2.form, x=f.id?setOf(p.r,f.id):null, n=setLow(d);
  return br2Crumb(d.title.replace("&","&amp;"),d.r,x?x.name:"New "+n)+`<div class="br2h"><div><h1>${x?"Edit":"New"} ${n}</h1><p>Fields with * are required.</p></div></div>
  <form class="br2form" id="setform" novalidate>${d.form.map(([t,s,fs])=>`<section class="br2card br2fs"><h2>${esc(t)}</h2>${s?`<p class="br2cs">${s}</p>`:""}<div class="br2g2">${fs.map(c=>setField(f,c)).join("")}</div></section>`).join("")}
    <section class="br2card br2fs"><h2>Status</h2>${br2Tgl(f,"on",`<b>${d.onLabel}</b><small>${f.v.on?"People can pick or see it now.":"Hidden until you turn it on."}</small>`)}</section>
    ${setFoot(!!x,d.One.replace(/\b[a-z]/g,m=>m.toUpperCase()),d.r,x?"Changes show up the next time someone opens the app.":f.v.on?"It’s live as soon as you save.":"It’s saved but stays hidden.")}</form>`; }
function setErr(f,d){ const e={}, v=f.v; d.fields.forEach(c=>{ const miss=k=>!String(v[k]||"").trim(), n=c.l.toLowerCase();
    if(c.t==="rich"){ if(c.req) [c.k,c.k+"Ar"].forEach((k,i)=>{ if(!f.rt[k].d.trim()) e[k]=1; }); return; }
    if(c.t==="bi"||c.t==="area"){ if(c.req){ if(miss(c.k)) e[c.k]=`Add the ${n} in English`; if(miss(c.k+"Ar")) e[c.k+"Ar"]=`Add the ${n} in Arabic`; } return; }
    if(c.req&&miss(c.k)&&!(c.t==="img"&&v.icon)) e[c.k]=c.t==="sel"?"Please select an item in the list.":c.t==="img"?`Add the ${n}`:`Add the ${n}`;
    else if(c.t==="num"&&!miss(c.k)&&!/^\d+$/.test(v[c.k].trim())) e[c.k]="Use numbers only"; }); return e; }
function setBad(f,e){ f.tried=true; f.err=e; const ks=Object.keys(e); if(!ks.length) return false; render(true); setTimeout(()=>document.getElementById("br2f-"+ks[0])?.focus(),0); yToast("err","Check the highlighted fields",`${ks.length} field${ks.length>1?"s need":" needs"} attention.`); return true; }
function setSave(mode){ const f=BR2.form; if(f.set==="roles") return setRoleSave(mode); if(f.set==="platform-settings") return setPlatSave();
  const d=SET[f.set]; if(setBad(f,setErr(f,d))) return;
  const o={on:f.v.on,img:f.v.img,icon:f.v.icon}; d.fields.forEach(c=>{ (["bi","area","rich"].includes(c.t)?[c.k,c.k+"Ar"]:[c.k]).forEach(k=>{ const val=c.t==="rich"?(f.rt[k].d.trim()?cmpClean(f.rt[k].dh):""):String(f.v[k]||"").trim(); o[k==="nameAr"?"ar":k]=val; }); });
  if(f.id) Object.assign(setOf(f.set,f.id),o); else d.data.push({id:String(Math.max(0,...d.data.map(x=>+x.id))+1),ts:ADM_NOW,...o});
  BR2.form=null; if(!f.id&&mode==="another"){ BR2.form=setInit({r:d.r},d.one+"-new"); render(); scrollTo(0,0); setTimeout(()=>$("#br2f-name")?.focus(),0); } else { if(!f.id){ BR2.tab[d.s]="All"; BR2.q[d.s]=""; BR2.chip[d.s]=null; BR2.flt[d.s]="Any"; BR2.page[d.s]=Math.floor((d.data.length-1)/BR2.per[d.s]); } location.hash=d.r; }
  yToast("ok",f.id?`${o.name} is saved`:`${o.name} is added`,o.on?"It’s active.":"It’s hidden until you turn it on."); }
function setAttach(el){ const sel=getSelection(), rg=sel.rangeCount&&el.contains(sel.anchorNode)?sel.getRangeAt(0).cloneRange():null, i=document.createElement("input"); i.type="file"; i.onchange=()=>{ const x=i.files[0]; if(!x) return; el.focus(); if(rg){ sel.removeAllRanges(); sel.addRange(rg); } document.execCommand("insertText",false,`[File: ${x.name}] `); }; i.click(); }
CMP_RTE_X.push(k=>{ const f=BR2.form; return f&&f.rt&&k.startsWith("s-")?f.rt[k.slice(2)]:null; });
const SET_X={init:setInit,form:setForm,list:setList,sheet:setSheet,
  dlg:(p,no,go)=>{ const d=SET[p.r], x=setOf(p.r,p.id); if(d.block&&d.block(x)) return "";
    const use={"places-moods":"Brands can’t pick it for new concepts anymore.","roles-to-play":"Brands can’t pick it for new concepts anymore.","leave-reasons":"Creators can’t pick it anymore.",faqs:"It’s removed from Help in the app.","governance-tags":"The team can’t pick it anymore.","creator-tags":"It’s removed from the tag list.","static-pages":"People can’t open this page in the app anymore."}[p.r];
    return br2DlgHtml(I("br2-trash"),"r",`Delete ${d.r==="faqs"?"this FAQ":`“${esc(x.name)}”`}?`,`${use} This can’t be undone.`,br2DCard(setImg(d.pic?d.pic(x):I(d.ic)),esc(x.name),`${d.One} #${x.id} · ${x.on?"Active":"Inactive"}`),no("Cancel")+go("ylred","Delete "+setLow(d))); },
  do:(a,id)=>{ const r=ADM.cur.r, d=SET[r], x=setOf(r,id); if(a!=="delete"||!x) return; d.data.splice(d.data.indexOf(x),1); yToast("ok",`${x.name} is deleted`,`It’s removed from ${d.title}.`); }};

/* ---------- Roles (OGBEES-101) ---------- */
[["Creator manager",(t,g,i)=>t==="Creators"||(t==="Core"&&g==="Dashboard")],["Brand manager",(t,g,i)=>(t==="Brands & campaigns"&&/^Brand/.test(g))||(t==="Core"&&g==="Dashboard")],["Video reviewer",(t,g,i)=>i==="View"&&(t==="Brands & campaigns"||g==="Dashboard")],["Support agent",(t,g,i)=>i==="View"&&(t==="Creators"||t==="Content"||g==="Dashboard")],["Operations",(t,g,i)=>t!=="Core"&&i!=="Delete for good"],["Catalog editor",(t,g,i)=>t==="Catalog"],["Read only",(t,g,i)=>i==="View"]].forEach(([n,f])=>{ ADM_ROLES[n]=admPick(f); });
const SET_ROLE=Object.fromEntries(Object.keys(ADM_ROLES).map((n,i)=>[n,{id:br2Slug(n,()=>false),ts:setTs("12 Jan 2026")+i*11*ADM_DAY}]));
const setRole=id=>Object.keys(ADM_ROLES).find(n=>SET_ROLE[n].id===id), setHas=n=>OB_ADMINS.filter(a=>a.role===n), SET_LOCK="The Admin role can’t be edited or deleted.";
const setInUse=n=>{ const c=setHas(n).length; return c?`${c} admin${c>1?"s":""} currently ${c>1?"have":"has"} this role. Reassign or remove them before deleting it.`:""; };
const SET_ROLES={
  init:(p,h)=>{ const n=p.id&&setRole(p.id); return {k:"adm",set:"roles",h,id:p.id||null,err:{},tried:false,v:{name:n||""},perm:new Set(n?ADM_ROLES[n]:[])}; },
  list:p=>{ const s="set-roles", all=Object.keys(ADM_ROLES).map(n=>({n,...SET_ROLE[n],c:setHas(n).length,pc:ADM_ROLES[n].length})), t=BR2.tab[s], T=admKeys().length;
    const rows=all.filter(x=>(t==="All"||(t==="In use")===(x.c>0))&&admFind(s,x.n));
    const cols=[{k:"n",l:"Role",w:300,f:x=>`<div class="br2who">${setImg(I("key"))}<div><a class="br2nm" href="#role-${x.id}">${esc(x.n)}</a><small>${x.n==="Admin"?"Built in":"Custom"}</small></div></div>`},{k:"c",l:"Admins",w:180,f:x=>x.c?`<b class="br2b">${x.c} admin${x.c>1?"s":""}</b>`:"None"},{k:"p",l:"Permissions",w:200,f:x=>x.pc===T?"All permissions":`${x.pc} of ${T}`},{k:"d",l:"Created",f:x=>admDate(x.ts)},
      {k:"act",l:"",w:56,f:(x,i,n)=>admMenu("setrole",x.id,[["View","go:role-"+x.id],["Edit",`go:role-${x.id}-edit`,"",x.n==="Admin"&&SET_LOCK],["Delete…",`go:role-${x.id}-delete`,"br2danger",x.n==="Admin"?SET_LOCK:setInUse(x.n)]],i,n)}];
    return admList({s,rows,cols,head:br2Head("Roles","Ready-made permission sets. Pick one when you add an admin and the permissions fill in.",`<a class="btn pri br2nb" href="#role-new">${I("plus")}New Role</a>`),tabs:br2Tabs(s,[["All",all.length],["In use",all.filter(x=>x.c).length],["Not used",all.filter(x=>!x.c).length]],"Use"),ph:"Role name",chips:[],flt:"",fopts:[],none:admEmptyQ(s,"role matches","Try part of the role name."),row:x=>`data-br2-row="#role-${x.id}"`,card:x=>admCard("#role-"+x.id,setImg(I("key"),"lg"),x.n,x.pc===T?"All permissions":`${x.pc} of ${T} permissions`,x.c?`${x.c} admin${x.c>1?"s":""}`:"No admins",""),note:`${all.length} sample roles. Role names other than Admin are made up.`}); },
  sheet:p=>{ const n=setRole(p.id), a=setHas(n), f={perm:new Set(ADM_ROLES[n])}; return {t:n,sub:n==="Admin"?"Built-in role":"Custom role",q:[["Admins with this role",a.length?a.map(x=>x.name).join(", "):"None yet"],...ADM_PERM.map(([g])=>[g,`${admCount(f,g)} of ${admKeys(g).length} permissions`]),["Created",admDate(SET_ROLE[n].ts)]],
    foot:n==="Admin"?`<p class="set-lk">${I("lock")}${SET_LOCK}</p>`:`${a.length?"":`<a class="btn sec adm-red" href="#role-${p.id}-delete">Delete…</a>`}<a class="btn pri" href="#role-${p.id}-edit">${I("edit-2")}Edit Role</a>`}; },
  form:p=>{ const f=BR2.form, n=f.id&&setRole(f.id), c=n?setHas(n).length:0, k=admCount(f);
    return br2Crumb("Roles","roles",n||"New role")+`<div class="br2h"><div><h1>${n?"Edit role":"New role"}</h1><p>A role is a starting point. You can still change permissions for one person.</p></div></div>
    <form class="br2form" id="setform" novalidate><section class="br2card br2fs"><h2>Details</h2><div class="br2g2">${br2In(f,"name","Name*","e.g. Campaign reviewer",{req:1})}</div></section>
    ${admPerms(f,false,`${k} selected${c?` · ${c} admin${c>1?"s have":" has"} this role`:""}`)}${setFoot(!!n,"Role","roles",c?"You’ll be asked to confirm, because admins already have this role.":"It shows up in the Role list as soon as you save.")}</form>`; },
  dlg:(p,no,go)=>{ const n=setRole(p.id); if(n==="Admin"||setInUse(n)) return ""; return br2DlgHtml(I("br2-trash"),"r",`Delete the ${esc(n)} role?`,"No admin has it, so nobody loses access. You can’t pick it for new admins anymore.",br2DCard(setImg(I("key")),esc(n),`${ADM_ROLES[n].length} permissions · no admins`),no("Cancel")+go("ylred","Delete role")); },
  do:(a,id)=>{ const n=setRole(id); if(a!=="delete"||!n||setInUse(n)) return; delete ADM_ROLES[n]; delete SET_ROLE[n]; yToast("ok",`${n} is deleted`,"It’s removed from the Role list."); }};
function setRoleSave(mode){ const f=BR2.form, name=f.v.name.trim(), old=f.id&&setRole(f.id), e={};
  if(!name) e.name="Name is required."; else if(["Super admin",...Object.keys(ADM_ROLES)].some(n=>n!==old&&n.toLowerCase()===name.toLowerCase())) e.name="A role with this name already exists.";
  if(setBad(f,e)) return; const c=old?setHas(old).length:0;
  if(c){ xModal("br2dlg",br2DlgHtml(I("br2-hex"),"a","Update this role?",`This will update permissions for ${c} admin${c>1?"s":""} currently assigned this role. Any permissions individually customized for a specific admin will be kept as-is. Continue?`,br2DCard(setImg(I("key")),esc(name),`${c} admin${c>1?"s":""} · ${f.perm.size} permissions`),`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn pri" data-set-go>Continue</button>`)); M.dataset.set="1"; $("#xdT",M).focus(); return; }
  setRoleDo(mode); }
function setRoleDo(mode){ const f=BR2.form, name=f.v.name.trim(), old=f.id&&setRole(f.id), next=admKeys().filter(k=>f.perm.has(k));
  if(old){ const was=new Set(ADM_ROLES[old]), now=new Set(next); setHas(old).forEach(a=>{ admKeys().forEach(k=>{ if(a.perm.has(k)===was.has(k)) now.has(k)?a.perm.add(k):a.perm.delete(k); }); a.role=name; }); /* hand-changed permissions stay as they are */
    const ks=Object.keys(ADM_ROLES).map(n=>[n===old?name:n,n===old?next:ADM_ROLES[n],SET_ROLE[n]]); Object.keys(ADM_ROLES).forEach(n=>{ delete ADM_ROLES[n]; delete SET_ROLE[n]; }); ks.forEach(([n,l,m])=>{ ADM_ROLES[n]=l; SET_ROLE[n]=m; }); }
  else { ADM_ROLES[name]=next; SET_ROLE[name]={id:br2Slug(name,x=>x==="new"||Object.values(SET_ROLE).some(r=>r.id===x)),ts:ADM_NOW}; }
  BR2.form=null; if(!old&&mode==="another"){ BR2.form=SET_ROLES.init({},"role-new"); render(); scrollTo(0,0); setTimeout(()=>$("#br2f-name")?.focus(),0); } else { if(!old) BR2.page["set-roles"]=Math.floor((Object.keys(ADM_ROLES).length-1)/BR2.per["set-roles"]); location.hash="roles"; }
  yToast("ok",old?`${name} is saved`:`${name} is added`,old?"Admins with this role are updated.":"You can pick it when you add an admin."); }

/* ---------- User sessions (OGBEES-60): read only, 14 active like the dashboard ---------- */
const SET_SES=[["Mohamed Elsherbiny","Creator","iOS",.3],["Mariam Fouad","Admin","iOS",.8],["Aya Mahmoud","Creator","Android",1.5],["Omar Nabil","Admin","Android",2.4],["Rana Tarek","Creator","iOS",3.1],["Salwa Anwar","Creator","Android",5],["Gamal Admin","Admin","iOS",6.2],["Omar Khalil","Creator","Android",9],["Yara Youssef","Creator","iOS",14],["Laila Hassan","Admin","iOS",20],["Nour Hassan","Creator","Android",27],["Hany Mostafa","Creator","iOS",51],["Karim Samy","Admin","Android",74],["Mariam Adel","Creator","iOS",98]].map(([n,ty,dv,h],i)=>({id:String(212-i*3),n,ty,dv,dev:((0x9e3779b1*(i+3))>>>0).toString(16).padStart(8,"0").toUpperCase()+"-"+((0x85ebca6b*(i+5))>>>16).toString(16).padStart(4,"0").toUpperCase(),tk:1+i%3,ts:ADM_NOW-h*ADM_H,exp:ADM_NOW-h*ADM_H+30*ADM_DAY}));
const SET_SESS={
  list:p=>{ const s="set-sessions", t=BR2.tab[s], all=p.empty?[]:SET_SES, rows=all.filter(x=>(t==="All"||x.ty+"s"===t)&&(BR2.flt[s]==="Any"||x.dv===BR2.flt[s])&&(!BR2.chip[s]||ADM_NOW-x.ts<24*ADM_H)&&admFind(s,`${x.n} ${x.dev} #${x.id}`));
    const head=br2Head("User sessions","Everyone signed in right now, on which device, and when they last used it.",""), tabs=br2Tabs(s,[["All",all.length],...["Admin","Creator"].map(y=>[y+"s",all.filter(x=>x.ty===y).length])],"User type");
    if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("monitor"),"","No active sessions","When someone signs in, their session shows up here.","")}</section>`;
    const cols=[{k:"n",l:"User",w:230,f:x=>admWho(x.n,"#"+x.id,"#user-session-"+x.id)},{k:"ty",l:"User type",w:100,f:x=>x.ty},{k:"dv",l:"Device type",w:110,f:x=>x.dv},{k:"dev",l:"Device ID",w:150,f:x=>x.dev},{k:"st",l:"Status",w:100,f:()=>br2Pill("Active")},{k:"tk",l:"Tokens",w:80,f:x=>x.tk},{k:"ts",l:"Last used",w:130,f:x=>`<time title="${admDate(x.ts,true)}">${admAgo(x.ts)}</time>`},{k:"ex",l:"Refresh expires",f:x=>admDate(x.exp)}];
    return admList({s,rows,cols,head,tabs,ph:"Name, device ID or ID",chips:[["Used in the last 24 hours",all.filter(x=>ADM_NOW-x.ts<24*ADM_H).length]],flt:"Device type",fopts:["iOS","Android"],none:admEmptyQ(s,"session matches","Try the person’s name or the device ID."),row:x=>`data-br2-row="#user-session-${x.id}"`,card:x=>admCard("#user-session-"+x.id,admAv(x.n),x.n,`${x.ty} · ${x.dv}`,admAgo(x.ts),br2Pill("Active")),note:`${all.length} sample sessions. People and device IDs aren’t real.`}); },
  sheet:p=>{ const x=SET_SES.find(y=>y.id===p.id); return {t:x.n,sub:`Session #${x.id}`,q:[["Status",br2Pill("Active"),1],["User type",x.ty],["Device type",x.dv],["Device ID",x.dev],["Tokens",x.tk],["Last used",admDate(x.ts,true)],["Refresh expires",admDate(x.exp,true)]],foot:`<button type="button" class="btn sec" data-adm-close>Close</button>`}; }};

/* ---------- Platform settings (OGBEES-58): Social links · Site · App update ---------- */
var OB_SETTINGS={web:"https://ogbees.com",fb:"https://facebook.com/sample",ig:"https://instagram.com/sample",li:"https://linkedin.com/company/sample",tt:"https://tiktok.com/@sample",aForce:false,aMin:"2.1.0",aLast:"2.4.0",aUrl:"https://play.google.com/store/apps/details?id=com.example.sample",iForce:true,iMin:"2.2.0",iLast:"2.4.1",iUrl:"https://apps.apple.com/app/id0000000000",msg:"A new version of OGBees is ready. Update to keep going.",msgAr:"يتوفر إصدار جديد من OGBees. حدّث التطبيق للمتابعة."};
const SET_PT=[["Social links","platform-settings","social"],["Site","platform-settings-site","site"],["App update","platform-settings-app-update","app"]];
const SET_URL=[["web","Website URL"],["fb","Facebook URL"],["ig","Instagram URL"],["li","LinkedIn URL"],["tt","TikTok URL"]], SET_APP=[["Android","a"],["iOS","i"]];
const SET_PLAT={ init:(p,h)=>({k:"adm",set:"platform-settings",tab:p.tab,h,id:null,err:{},tried:false,v:{...OB_SETTINGS}}),
  form:p=>{ const f=BR2.form, save=`<div class="br2ff"><p>${p.tab==="app"?"The app checks this each time it opens.":"Changes show up in the app and on the website."}</p><div><button type="submit" class="btn pri">${I("check")}Save Changes</button></div></div>`;
    const b=p.tab==="social"?`<section class="br2card br2fs"><h2>Social links</h2><p class="br2cs">The official pages people can open from the app and the website.</p><div class="br2g2">${SET_URL.map(([k,l])=>br2In(f,k,l,"https://",{type:"url"})).join("")}</div></section>${save}`
      :p.tab==="site"?`<section class="br2card">${br2Empty(I("settings"),"","Site fields aren’t confirmed yet","OGBEES-58 says this tab exists but doesn’t list its fields. Send a screenshot of the live tab and they go here.","")}</section>`
      :SET_APP.map(([n,k])=>`<section class="br2card br2fs"><h2>${n}</h2>${br2Tgl(f,k+"Force",`<b>${n} force update enabled</b><small>${f.v[k+"Force"]?`People below version ${esc(f.v[k+"Min"]||"—")} must update before they can use the app.`:"People can keep using older versions."}</small>`)}<div class="br2g2">${br2In(f,k+"Min",n+" minimum supported version","e.g. 2.1.0",{})}${br2In(f,k+"Last",n+" latest version","e.g. 2.4.0",{})}${br2In(f,k+"Url",n+" store URL","https://",{type:"url"})}</div></section>`).join("")+`<section class="br2card br2fs"><h2>Update message</h2><p class="br2cs">Shown on Android and iOS when an update is needed.</p><div class="br2g2">${setTa(f,"msg","Update message (English)","Write the message",0)}${setTa(f,"msgAr","رسالة التحديث (Arabic)","اكتب الرسالة",1)}</div></section>${save}`;
    return br2Head("Platform settings","Links and app versions, changed here without a new release.","")+`<nav class="br2ptabs set-pt" aria-label="Settings">${SET_PT.map(([l,h,t])=>`<a href="#${h}" ${p.tab===t?'aria-current="page" aria-selected="true"':""}>${l}</a>`).join("")}</nav><form class="br2form" id="setform" novalidate>${b}</form>${br2Note("links, versions and messages are examples.")}`; }};
function setPlatSave(){ const f=BR2.form, e={}, urls=f.tab==="social"?SET_URL.map(x=>x[0]):["aUrl","iUrl"];
  urls.forEach(k=>{ const v=f.v[k].trim(); if(v&&!/^https?:\/\/[^\s.]+\.\S+$/i.test(v)) e[k]="Use a full link that starts with https://"; });
  if(f.tab==="app") ["aMin","aLast","iMin","iLast"].forEach(k=>{ const v=f.v[k].trim(); if(v&&!/^\d+(\.\d+){0,3}$/.test(v)) e[k]="Use a version number, like 2.4.0"; });
  if(setBad(f,e)) return; Object.assign(OB_SETTINGS,f.v); f.tried=false; f.err={}; render(true); yToast("ok",f.tab==="app"?"App update settings saved":"Social links saved","The changes are live."); }

/* ---------- routing ---------- */
function setParse(h){ let m;
  if(h==="roles"||h==="roles-noresults") return {r:"roles",k:"set-r",g:"admin",x:SET_ROLES,nores:h!=="roles",q:"intern"};
  if(h==="role-new") return {r:"roles",k:"set-r",g:"admin",x:SET_ROLES,v:"form"};
  if((m=h.match(/^role-([a-z0-9-]+?)(?:-(edit|delete))?$/))&&setRole(m[1])&&!(m[2]==="edit"&&m[1]==="admin")) return {r:"roles",k:"set-r",g:"admin",x:SET_ROLES,id:m[1],v:m[2]==="edit"?"form":"list",dlg:m[2]==="delete"?"delete":null,sheet:!m[2]};
  if((m=h.match(/^user-sessions(-empty)?$/))) return {r:"user-sessions",k:"set-u",g:"admin",x:SET_SESS,empty:!!m[1]};
  if((m=h.match(/^user-session-(\d+)$/))&&SET_SES.some(x=>x.id===m[1])) return {r:"user-sessions",k:"set-u",g:"admin",x:SET_SESS,id:m[1],sheet:true};
  const pt=SET_PT.find(x=>x[1]===h); if(pt) return {r:"platform-settings",k:"set-p",g:"admin",x:SET_PLAT,v:"form",tab:pt[2]};
  for(const r in SET){ const d=SET[r], b={r,k:d.s,g:d.g,x:SET_X};
    if(h===r||h===r+"-empty"||h===r+"-noresults") return {...b,empty:h===r+"-empty",nores:h===r+"-noresults",q:"qwerty"};
    if(h===d.one+"-new") return {...b,v:"form"};
    if(h.startsWith(d.one+"-")&&(m=h.slice(d.one.length+1).match(/^(\d+)(?:-(edit|delete))?$/))&&setOf(r,m[1])&&!(m[2]==="delete"&&d.noDel)) return {...b,id:m[1],v:m[2]==="edit"?"form":"list",dlg:m[2]==="delete"?"delete":null,sheet:!m[2]}; }
  return null; }
ADM_X.push(setParse);
[...Object.keys(SET).map(r=>SET[r].s),"set-roles","set-sessions"].forEach(s=>{ BR2.tab[s]="All"; BR2.q[s]=""; BR2.chip[s]=null; BR2.flt[s]="Any"; BR2.hide[s]=[]; BR2.view[s]="list"; BR2.per[s]=20; BR2.page[s]=0; });
[...Object.keys(SET),"roles","user-sessions","platform-settings"].forEach(r=>{ MODNAV[r]=r; routes[r]=admView; });
GOTO.push(["Admins","Administration","#admins","people"],["Roles","Administration","#roles","key"],["Activity logs","Administration","#activity-logs","activity"],["User activities","Administration","#user-activities","user-square"],["User sessions","Administration","#user-sessions","monitor"],["Account deletion requests","Administration","#deletion-requests","user-remove"],["Platform settings","Administration","#platform-settings","settings"],...Object.values(SET).map(d=>[d.title,d.g==="app"?"App content":"Content setup","#"+d.r,d.ic]));

/* ---------- events ---------- */
document.addEventListener("submit",e=>{ if(e.target.id!=="setform") return; e.preventDefault(); setSave(e.submitter&&e.submitter.dataset.setSave); });
document.addEventListener("click",e=>{ const f=BR2.form; if(!f||!f.set) return;
  const rb=e.target.closest("#setform [data-cmprtb]"); if(rb){ const el=document.getElementById(rb.dataset.for); if(el) cmpRteCmd(rb.dataset.cmprtb,el); return; }
  const rm=e.target.closest("[data-set-rmimg]"); if(rm){ f.v[rm.dataset.setRmimg]=""; f.v.icon=""; render(); $(`#br2f-${rm.dataset.setRmimg}`)?.focus(); } });
document.addEventListener("keydown",e=>{ const b=e.target.closest&&e.target.closest("#setform .cmp-rtbtn"); if(!b||!/^Arrow(Left|Right)$/.test(e.key)) return; const L=[...b.parentElement.querySelectorAll(".cmp-rtbtn")], n=L[(L.indexOf(b)+(e.key==="ArrowRight"?1:-1)+L.length)%L.length]; e.preventDefault(); L.forEach(x=>x.tabIndex=x===n?0:-1); n.focus(); });
document.addEventListener("change",e=>{ const k=e.target.dataset&&e.target.dataset.setFile, f=BR2.form; if(!k||!f||!f.set) return; const x=e.target.files[0]; if(!x) return; const c=SET[f.set].fields.find(y=>y.k===k);
  if(!c.acc.split(",").includes(x.type)){ f.err[k]=c.acc==="image/svg+xml"?"Use an SVG file":"Use a "+c.acc.split(",").map(t=>t.replace(/image\/|\+xml/g,"").toUpperCase().replace("JPEG","JPG")).join(", ").replace(/, (\w+)$/," or $1")+" file"; render(); return; }
  if(c.max&&x.size>c.max*1024){ f.err[k]=`This file is ${Math.ceil(x.size/1024)} KB. Use one up to ${c.max} KB.`; render(); return; }
  const rd=new FileReader(); rd.onload=()=>{ f.v[k]=rd.result; delete f.err[k]; render(); }; rd.readAsDataURL(x); });
M.addEventListener("click",e=>{ if(!M.dataset.set||!e.target.closest("[data-set-go]")) return; M.close(); setRoleDo(); });
M.addEventListener("close",()=>{ delete M.dataset.set; });
addEventListener("hashchange",()=>{ if(M.open&&M.dataset.set) M.close(); if(BR2.form&&BR2.form.set&&!setParse(location.hash.slice(1))) BR2.form=null; });
