/* =====================================================================
   43 · Brands list and brand profile numbers (prefix bp; Figma Brands B.1–B.22)
   One page per brand: the client, how often they come back, who worked with them.
   Counts come from the campaigns and concepts in this file, so a brand and the
   Campaigns & concepts page always agree. SAMPLE DATA ONLY.
   ===================================================================== */
const BP_IND=["Beauty & Skincare","Food & Grocery","Food & Beverage","Tech & Mobiles","Groceries","Home & Living","Fashion & Kids","E-commerce"];
const bpIso=c=>Date.UTC(c.ts/1e4|0,(c.ts/100|0)%100-1,c.ts%100), bpMo=ts=>{ const d=new Date(ts); return `${ADM_MO[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const bpCamps=id=>cmpAll().filter(c=>c.brandId===id&&!c.deleted).sort((a,b)=>b.ts-a.ts);
const bpClient=b=>({n:b.client||"",p:b.phone||""});
/* who worked with the brand: made-up creators, but their videos add up to what the campaigns delivered */
const BP_M={};
function bpTeam(b){ const ran=bpCamps(b.id).filter(c=>c.del), D=ran.reduce((s,c)=>s+c.del,0), key=b.id+D; if(BP_M[key]) return BP_M[key]; if(!D) return BP_M[key]=[];
  const fit=c=>b.interests.concat(b.cat||[]).some(i=>i.toLowerCase().includes(String(c.niche||"~").toLowerCase().split(" ")[0])), all=crAll().filter(c=>c.name&&c.status==="Active"&&c.concepts>1), st=b.num*7%40, on=new Set(cncAll().filter(k=>ran.some(c=>c.id===k.camp)).flatMap(k=>k.team.map(t=>t.c)));
  const P=[...all.filter(c=>on.has(c.id)),...all.filter(c=>!on.has(c.id)&&fit(c)).slice(st%9),...all.filter(c=>!on.has(c.id)&&!fit(c)).slice(st)], n=Math.min(P.length,Math.max(1,Math.round(D*.31)));
  const T=P.slice(0,n).map((c,i)=>({c,v:Math.min(c.concepts,1+(i*7+3)%6+(i%17===3?6:i%11===5?3:0))})); let d=D-T.reduce((s,t)=>s+t.v,0), g=0;
  while(d&&g++<9e3){ const t=T[g%n]; if(d>0&&(t.v<t.c.concepts||g>4e3)){ t.v++; d--; } else if(d<0&&t.v>1){ t.v--; d++; } }
  T.forEach((t,i)=>{ t.k=Math.min(ran.length,Math.max(1,Math.ceil(t.v/2.2))); t.of=t.v+(i%9===4?1:0); t.ts=bpIso(ran[Math.min(ran.length-1,i*5%Math.max(1,Math.ceil(ran.length/t.k)))]); });
  return BP_M[key]=T.sort((a,b)=>b.k-a.k||b.v-a.v||b.ts-a.ts); }
function bpStat(b){ const L=bpCamps(b.id), ran=L.filter(c=>c.status==="Published"||c.status==="Completed"), last=ran[0], T=bpTeam(b), del=L.reduce((s,c)=>s+c.del,0), first=L[L.length-1];
  return {L,n:L.length,last,lts:last?bpIso(last):0,since:first?bpMo(bpIso(first)):"",live:L.filter(c=>c.status==="Published").length,cr:T.length,again:T.filter(t=>t.k>1).length,del,on:del?90+b.num*7%9:null,am:last?last.am:L[0]?L[0].am:""}; }
const bpTimes=n=>n>4?"5+ times":n>1?"2–4 times":n?"Once":"", bpOld=s=>s.n>0&&s.lts<ADM_NOW-90*ADM_DAY;

/* ---------- list ---------- */
const BP_F=()=>[{id:"st",l:"Status",opts:["Active","Inactive"]},{id:"tm",l:"Worked with us",opts:["5+ times","2–4 times","Once"]},{id:"ind",l:"Industry",any:"All industries",sel:1,opts:[...new Set(OB_BRANDS.map(b=>b.ind).filter(Boolean))]},{id:"am",l:"Account manager",any:"Anyone",sel:1,opts:[...new Set(cmpAll().map(c=>c.am))].sort()},{id:"dt",l:"Last campaign between",type:"date"},{id:"cr",l:"Creators worked with",any:"Any number",rows:1,opts:["10 or more","None yet"]}];
function bpRows(){ const k="b", q=BR2.q.b.trim().toLowerCase().replace(/^#/,""), f=id=>lxF(k,id), dig=q.replace(/\D/g,"");
  return OB_BRANDS.map(b=>({b,s:bpStat(b)})).filter(({b,s})=>(BR2.tab.b==="All"||(BR2.tab.b==="Active")===b.active)
    &&(BR2.chip.b!=="Worked with us 5+ times"||s.n>4)&&(BR2.chip.b!=="No campaign in 90 days"||bpOld(s))
    &&(f("st")==="Any"||(f("st")==="Active")===b.active)&&(f("tm")==="Any"||bpTimes(s.n)===f("tm"))&&(f("ind")==="Any"||b.ind===f("ind"))&&(f("am")==="Any"||s.am===f("am"))
    &&(f("dt")==="Any"||s.lts&&lxIn(f("dt"),s.lts))&&(f("cr")==="Any"||(f("cr")==="None yet"?!s.cr:s.cr>9))
    &&(!q||`${b.name} ${b.ar} ${b.num} ${b.web} ${b.client||""}`.toLowerCase().includes(q)||dig.length>2&&(b.phone||"").replace(/\D/g,"").includes(dig.replace(/^0/,"")))); }
const bpMenu=b=>[["View brand profile","go:brand-"+b.id],["Edit brand",`go:brand-${b.id}-edit`],...(b.active&&br2St(b)==="Active"?[["New campaign","go:"+br2NewCmpHash(b)]]:[]),...(b.phone?[["Call client","call:"+b.id]]:[]),b.active?["Deactivate brand","btoggle:"+b.id,"br2danger"]:["Reactivate brand","btoggle:"+b.id]];
const bpIndPop=()=>{ const o=BR2.pop==="ind", v=lxF("b","ind"); return `<span class="br2pw"><button type="button" class="br2chip" data-br2-pop="ind" aria-haspopup="menu" aria-expanded="${o}" aria-pressed="${v!=="Any"}">${v==="Any"?"Industry":esc(v)}${I("chevron-down")}</button>${o?`<div class="br2pop br2menu bp-ind" role="menu">${["Any",...BP_F()[2].opts].map(x=>`<button type="button" role="menuitemradio" aria-checked="${v===x}" data-br2-act="ind:${esc(x)}">${v===x?I("check"):"<i></i>"}<span>${x==="Any"?"All industries":esc(x)}</span></button>`).join("")}</div>`:""}</span>`; };
function br2BList(p){ const k="b", all=p.empty?[]:OB_BRANDS, btn=`<a class="btn pri br2nb" href="#brand-new">${I("plus")}New Brand</a>`;
  const head=br2Head("Brands","Every brand OG Bees works with — the client, how often they come back and when they last ran a campaign.",btn);
  const tabs=br2Tabs(k,[["All",all.length],["Active",all.filter(b=>b.active).length],["Inactive",all.filter(b=>!b.active).length]],"Brand status");
  if(!all.length) return head+`<section class="br2card">${tabs}${br2Empty(I("element-3"),"","No brands yet","Add the first brand you work with. Then add its branches and products — you need both before you can create its first campaign.",btn)}</section>`;
  const cols=[{k:"brand",l:"Brand",w:232,f:({b})=>`<div class="br2who">${br2Logo(b)}<div><a class="br2nm" href="#brand-${b.id}" ${sumLink("brand",b.id)}>${esc(b.name)}</a><small>#${b.num} · ${b.web?esc(b.web):"No website"}</small></div></div>`},
    {k:"ind",l:"Industry",w:150,f:({b})=>esc(b.ind||"—")},{k:"cl",l:"Client",w:150,f:({b})=>b.client?`<span class="br2v">${esc(b.client)}</span><small>${esc(b.phone||"No phone")}</small>`:"Not added"},
    {k:"cr",l:"Creators",w:82,f:({s})=>fmt(s.cr)},{k:"st",l:"Status",w:124,f:({b})=>br2Pill(br2St(b))},{k:"lc",l:"Last campaign",w:134,f:({s})=>s.last?`<span class="br2v">${admDate(s.lts)}</span><small>${esc(s.last.en.t)}</small>`:"None yet"},{k:"wk",l:"Worked with us",w:126,f:({s})=>s.n?lxN(s.n,"campaign"):"Not yet"},
    {k:"act",l:"",f:({b},i,n)=>lxRow("bl",b.id,["View brand","go:brand-"+b.id],["Edit brand",`go:brand-${b.id}-edit`],bpMenu(b),i,n)}];
  const S=all.map(bpStat), chips=[["Worked with us 5+ times",S.filter(s=>s.n>4).length],["No campaign in 90 days",S.filter(bpOld).length]], rows=bpRows(), page=br2Page_(k,rows), q=BR2.q.b.trim();
  const tb=br2Toolbar(k,"Brand, client or phone",chips,"",[],null,BP_F()).replace('<span class="br2tbr">',bpIndPop()+'<span class="br2tbr">');
  const body=!rows.length?(q?br2Empty(I("br2-hex"),"amber",`No brands match “${esc(q)}”`,"Try part of the brand name, the client’s name or their phone number. If it’s a new brand, add it.",`<button type="button" class="btn sec" data-br2-clear="b">Clear Search</button>${btn.replace(" br2nb","")}`):br2Empty(I("filter"),"","No brands match these filters","Try another tab, or remove a filter.",`<button type="button" class="btn sec" data-br2-clear="b">Clear Filters</button>`))
    :(BR2.view.b==="grid"?`<div class="br2grid">${page.map(({b,s})=>`<a class="br2gc" href="#brand-${b.id}" ${sumLink("brand",b.id)}>${br2Logo(b,"lg")}<b>${esc(b.name)}</b><small>${esc(b.ind||"No industry")} · ${esc(b.client||"No client yet")}</small><span class="br2gm"><span>${lxN(s.n,"campaign")} · ${lxN(s.cr,"creator")}</span>${br2Pill(br2St(b))}</span></a>`).join("")}</div>`:br2Table(k,cols,page,({b})=>sumRow("brand",b.id)))+br2Pager(k,rows.length,page.length);
  return head+`<section class="br2card">${tabs}${tb}${body}</section>${br2Note(`${lxN(all.length,"brand")} stand in for the full list.`)}`; }

/* ---------- profile ---------- */
function bpKpis(b,s){ return lxKpis([["","","Worked with us",s.n?lxN(s.n,"campaign"):"Not yet",s.n?`Since ${s.since} · ${s.live?s.live+" live now":"none live"}`:"No campaigns so far"],["","","Creators worked with",fmt(s.cr),s.again?`${fmt(s.again)} more than once`:"None more than once"],
    ["","","Last campaign",s.last?admDate(s.lts):"None yet",s.last?`${s.last.en.t} · ${s.last.status==="Published"?"live":"completed"}`:"Nothing has run yet"],["","","Videos delivered",fmt(s.del),s.on?`${s.on}% on time`:"None delivered yet"]]); }
function bpCampT(L,all){ const page=all?br2Page_("bc",L):L.slice(0,4);
  return br2Table("x",[{k:"n",l:"Campaign",w:300,f:c=>`<a class="br2nm" href="#campaign-${c.id}" ${sumLink("camp",c.id)}>${esc(c.en.t)}</a><small>#${c.num} · ${esc(c.type)} · ${bpMo(bpIso(c))}</small>`},{k:"s",l:"Status",w:140,f:c=>`<span class="ylpill sm ${br2Live(c.status)?"g":c.status==="Completed"?"cnc-b":/draft/i.test(c.status)?"a":"n"}"><i></i>${esc(cmpSt(c.status))}</span>`},{k:"c",l:"Concepts",w:120,f:c=>c.concepts},{k:"v",l:"Videos",w:160,f:c=>`${c.del} of ${c.total}`},{k:"bu",l:"Budget used",f:c=>c.spent?"EGP "+fmt(c.spent):"—"},{k:"act",l:"",f:(c,i,n)=>lxRow("bpc",c.id,["View campaign","go:campaign-"+c.id],/completed|canceled/i.test(c.status)?`${c.status} campaigns can’t be edited`:["Edit campaign",`go:campaign-${c.id}-edit`],[["View campaign","go:campaign-"+c.id],["Open concepts",`go:campaign-${c.id}-concepts`],["Open applications",`go:campaign-${c.id}-applications`]],i,n)}],page,c=>sumRow("camp",c.id))
    +(all?L.length>10?br2Pager("bc",L.length,page.length):"":""); }
function bpCreators(b,s,card){ const T=bpTeam(b), all=BR2.bcAll===b.id, page=all?br2Page_("bk",T):T.slice(0,4);
  if(!T.length) return card(`Creators who worked with ${esc(b.name)}`,"","",br2Empty(I("people"),"sm","No creators yet","Creators show here after they deliver a video for this brand."));
  return card(`Creators who worked with ${esc(b.name)}`,`<p class="br2cs">${lxN(T.length,"creator")} · ${s.again} worked with this brand more than once</p>`,`<button type="button" class="br2lk" data-br2-act="bkcsv:${b.id}">Export${I("chevron-right")}</button>`,
    br2Table("x",[{k:"n",l:"Creator",w:300,f:t=>`<a class="br2nm" href="#profile-${t.c.id}">${esc(t.c.name)}</a><small>${esc(t.c.niche||"Creator")} · ${esc((t.c.city||"").split(", ")[0])}</small>`},{k:"t",l:"Tier",w:140,f:t=>`<span class="ylpill sm n"><i></i>Tier ${t.c.tier}</span>`},{k:"c",l:"Campaigns",w:120,f:t=>t.k},{k:"v",l:"Videos delivered",w:160,f:t=>`${t.v} of ${t.of}`},{k:"l",l:"Last worked",f:t=>bpMo(t.ts)}],page)
    +(all?br2Pager("bk",T.length,page.length):T.length>4?`<button type="button" class="br2more" data-br2-act="bkall:${b.id}">View all ${T.length} creators${I("arrow-right")}</button>`:"")); }
/* branches and products: the full lists, for this brand only */
const BP_RF=[{id:"map",l:"Location link",opts:["Added","Missing"]},{id:"us",l:"In concepts",opts:["Used","Not used"]}], BP_PF=[{id:"gift",l:"Gift",opts:["Yes","No"]},{id:"img",l:"Image",opts:["Added","Missing"]},{id:"us",l:"In concepts",opts:["Used","Not used"]}];
function bpList(k,b){ const R=k==="r", all=b[R?"branches":"products"].map(x=>({...x,_b:b})), n=f=>all.filter(f).length, t=BR2.tab[k], f=id=>lxF(k,id), yes=(id,y,v)=>f(id)==="Any"||(f(id)===y)===!!v, q=BR2.q[k].trim().toLowerCase();
  const act=x=>x.status==="Active", tab={All:()=>1,Active:act,Inactive:x=>!act(x),Physical:x=>act(x)&&x.type==="Physical",Digital:x=>act(x)&&x.type==="Digital"}, T=R?["All","Active","Inactive"]:["All","Physical","Digital","Inactive"];
  const rows=all.filter(x=>(tab[t]||tab.All)(x)&&(R?yes("map","Added",x.map):yes("gift","Yes",x.gift)&&yes("img","Added",x.img))&&yes("us","Used",x.used)&&(!q||`${x.name} ${x.ar} ${x.id} ${x.desc} ${x.area||""}`.toLowerCase().includes(q))), page=br2Page_(k,rows), cols=(R?br2RCols:br2PCols)(false), one=R?"branch":"product";
  const add=`<a class="btn pri" href="#${one}-new-${b.id}">${I("plus")}Add ${R?"Branch":"Product"}</a>`;
  if(!all.length) return `<section class="br2card">${br2Empty(I(R?"location":"element-3"),"sm",R?"No branches yet":"No products yet",R?"Needed for branch-visit concepts and product pickup.":"Creators feature a product in every concept.",add)}</section>`;
  const body=!rows.length?br2Empty(I("search"),"",R?"No branches match":"No products match",q?`Nothing matches “${esc(BR2.q[k])}”.`:"Try another tab, or remove a filter.",`<button type="button" class="btn sec" data-br2-clear="${k}">Clear Filters</button>`)
    :(BR2.view[k]==="grid"?`<div class="br2grid">${page.map(x=>`<div class="br2gc" ${sumRow(one,x.id)}>${R?br2Logo(b,"lg"):br2Thumb(x).replace("br2th","br2th lg")}<b>${esc(x.name)}</b><small>${esc(x.desc||x.area)}</small><span class="br2gm"><span>${R?(x.map?"Location added":"Link missing"):br2Type(x)}</span>${br2Pill(x.status)}</span></div>`).join("")}</div>`:br2Table(k,cols,page,x=>sumRow(one,x.id)))+br2Pager(k,rows.length,page.length);
  return `<section class="br2card">${br2Tabs(k,T.map(x=>[x,n(tab[x])]),R?"Branch status":"Product type")}${br2Toolbar(k,R?"Branch or area":"Product or ID",[],"",[],cols,R?BP_RF:BP_PF).replace('<span class="br2tbr">',`<span class="br2tbr">`)}${body}</section>`; }
function bpAct(a,id){ const b=br2B(id);
  if(a==="ind"){ lxFsSet("b","ind",id); return 1; }
  if(a==="call"){ yToast("ok",`Calling ${b.client}`,`${b.phone} · ${b.name}`); return 1; }
  if(a==="bkall"){ BR2.bcAll=id; BR2.page.bk=0; render(true); return 1; }
  if(a==="bkcsv"){ lxCsv(b.id+"-creators",["Creator","Tier","Niche","City","Campaigns","Videos delivered","Videos asked for","Last worked"],bpTeam(b).map(t=>[t.c.name,"Tier "+t.c.tier,t.c.niche,t.c.city,t.k,t.v,t.of,bpMo(t.ts)]),"creator","creators"); return 1; } }
Object.assign(BR2.page,{bc:0,bk:0}); Object.assign(BR2.per,{bc:10,bk:10});
(function(){ const s=document.querySelector("svg symbol"); s&&s.parentNode.insertAdjacentHTML("beforeend",'<symbol id="i-bp-mobile" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="4"/><path d="M10 5h4M12 18.200h.01"/></g></symbol>'); })();
