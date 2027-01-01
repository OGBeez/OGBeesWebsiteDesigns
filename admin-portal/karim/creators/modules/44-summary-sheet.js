/* =====================================================================
   One rule for every list: a click on a row opens a summary on the right.
   Items with their own page (creators, campaigns, concepts, brands) also have the
   eye icon and a "View All Details" button; the rest are complete in the sheet.
   Same parts as the creator sheet in app.html. Rows opt in with data-sum="kind:id".
   ===================================================================== */
const sumRow=(k,id)=>`data-sum="${k}:${esc(id)}"`, sumLink=(k,id)=>`${sumRow(k,id)} aria-haspopup="dialog"`;
const sumKv=l=>`<div class="dkv">${l.filter(x=>x&&x[1]!==""&&x[1]!=null).map(([a,b,raw])=>`<div><span>${a}</span><b>${raw?b:esc(b)}</b></div>`).join("")}</div>`;
const sumCard=(t,b)=>`<div class="dcard"><h3>${t}</h3>${b}</div>`, sumNo=v=>v||"Not added";
const sumPl=(n,w)=>`${n} ${w}${n===1?"":w==="branch"?"es":"s"}`;
/* list of items that have their own page: the whole row is the link */
const sumGo=l=>`<div class="dkv sum-go">${l.map(([h,t,d,pill])=>`<a href="#${h}"><span class="sum-n">${esc(t)}<small>${esc(d)}</small></span>${pill}${I("chevron-right")}</a>`).join("")}</div>`;
const SUM={
  camp:id=>{ const c=cmpById(id); if(!c) return null; const b=cmpBr(c), cs=cmpConcepts(c), late=c.status==="Published"&&(c.lateN?`${sumPl(c.lateN,"creator")} late`:c.noUpd>=10?`No update for ${c.noUpd} days`:"");
    return {t:c.en.t,page:"campaign-"+c.id,media:c.media,logo:cmpLogo(b),meta:`<span>#${c.num}</span>${typeTag(c.type)}${cmpStPill(c.status)}`,warn:late,
      st:[[cs.length||c.concepts,"Concepts"],[`${c.del}/${c.total}`,"Videos"],[c.waiting||0,"Waiting"],[(c.budget?Math.round(c.spent/c.budget*100):0)+"%","Budget used"]],
      body:sumCard("Campaign info",sumKv([["Brand",b.name],["Account manager",c.am],["Timing",c.status==="Draft"?"Not published yet":c.status==="Completed"?`Done in ${c.doneDays||c.day} days`:c.status==="Canceled"?`Canceled on ${c.ended||"Dec 2"}`:`Day ${c.day}`],["Budget",c.budget?`${fmt(c.spent)} of ${cmpLE(c.budget)}`:"Not added"],["Interests",(c.interests||[]).join(", ")],["Created",c.created]]))
        +sumCard("Concepts",cs.length?sumGo(cs.map(k=>["concept-"+k.id,k.name,k.type+(k.slots?` · ${k.att} of ${sumPl(k.slots,"creator")}`:""),cmpPill(k.status)])):`<p class="sum-p">No concepts yet. Add one so the campaign can go live.</p>`)}; },
  conc:id=>{ const k=cncOf(id); if(!k) return null; const cp=cncCamp(k.camp), c=cmpById(cp.id);
    return {t:k.en,page:"concept-"+k.id,media:c?c.media:[],logo:cncLogo(cp.brand),meta:`<span>#${k.no}</span>${typeTag(k.type)}${cncSt(k.status)}`,
      st:[[`${k.att}/${k.slots}`,"Creators"],[cncApps(k),"Applications"],[cncWaiting(k),"Waiting"],[k.qs.length,"Questions"]],
      body:sumCard("Concept info",sumKv([["Campaign",cp.name],["Brand",cncBrand(cp.brand).name],["Applications",k.status==="Published"?(k.active?"Open":"Turned off"):"Closed"],["Tiers",cncTiers(k.tiers)],["Video length",k.min&&k.max?`${k.min} to ${k.max} seconds`:""],["Channels",k.channels],["Product",k.products],["Place",k.place]]))
        +(k.den?sumCard("What creators do",`<p class="sum-p">${esc(k.den)}</p>`):"")}; },
  brand:id=>{ const b=br2B(id); if(!b) return null; const cs=br2Cmp(b), at=br2Attn(b);
    return {t:b.name,page:"brand-"+b.id,media:[...new Set(OB_CAMPAIGNS.filter(c=>c.brandId===b.id&&!c.deleted).flatMap(c=>c.media))].slice(0,4),logo:br2Logo(b),meta:`<span>#${b.num}</span>${br2Pill(br2St(b))}`,warn:at[0],
      st:[[cs.length,"Campaigns"],[cs.filter(c=>br2Live(c.status)).length,"Live"],[b.branches.length,"Branches"],[b.products.length,"Products"]],
      body:sumCard("Brand info",sumKv([["Website",sumNo(b.web)],["Interests",b.interests.join(", ")],["Industry",sumNo(b.ind)],["Primary contact",b.client||"Not added"],["Phone",b.phone||""],["Arabic name",b.ar?`<span lang="ar" dir="rtl">${esc(b.ar)}</span>`:"Not added",1],["Added",b.added]]))
        +sumCard("Campaigns",cs.length?sumGo(cs.slice(0,4).map(c=>["campaign-"+c.id,c.name,`${c.type} · ${c.videos} videos`,cmpStPill(c.status)])):`<p class="sum-p">No campaigns yet.</p>`)}; },
  branch:id=>{ const [r,b]=br2FindR(id); if(!r) return null;
    return {t:r.name,sub:`${b.name} branch`,edit:["branch-edit-"+r.id,"Edit Branch"],q:[["Status",br2Pill(r.status),1],["Brand",b.name],["Arabic name",r.ar?`<span lang="ar" dir="rtl">${esc(r.ar)}</span>`:"Not added",1],["Area",sumNo(r.area)],["Description",sumNo(r.desc)],["Location",r.map?`<a class="br2map" href="${esc(r.map)}" target="_blank" rel="noopener">Open map${br2Ext()}<span class="br2sr"> (opens in a new tab)</span></a>`:"Link missing",1],["Used in",r.used?sumPl(r.used,"concept"):"Not used yet"],["Next visit",r.next||"None planned"]]}; },
  product:id=>{ const [p,b]=br2FindP(id); if(!p) return null;
    return {t:p.name,sub:`${b.name} product`,edit:["product-edit-"+p.id,"Edit Product"],q:[["Status",br2Pill(p.status),1],["Image",p.img?br2Thumb(p):"Not added",1],["Brand",b.name],["Arabic name",p.ar?`<span lang="ar" dir="rtl">${esc(p.ar)}</span>`:"Not added",1],["Type",p.type],["Gift",p.type==="Digital"?"":p.gift?"Yes":"No"],["Description",sumNo(p.desc)],["Used in",p.used?sumPl(p.used,"concept"):"Not used yet"]]}; }
};
function sumSheet(){ const s=ui.sum, o=s.h===location.hash&&SUM[s.k](s.id); /* belongs to the page it was opened on */ 
  if(!o){ ui.sum=null; return sumDrawer(); }
  const x=`data-sum-close aria-label="Close"`;
  if(!o.page) return `<div class="cnc-scrim" data-sum-close></div><aside class="cnc-sheet sum" role="dialog" aria-modal="true" aria-labelledby="sumT"><header class="cnc-shh"><div class="adm-sht"><h2 id="sumT" tabindex="-1">${esc(o.t)}</h2><p>${esc(o.sub)}</p></div><button type="button" class="cnc-x" ${x}>${I("x")}</button></header>
    <div class="cnc-shb"><dl class="cnc-qa">${o.q.filter(r=>r[1]).map(([a,b,raw])=>`<div${!raw&&String(b).length>46?' class="st"':""}><dt>${a}</dt><dd>${raw?b:esc(b)}</dd></div>`).join("")}</dl></div><footer class="cnc-shf"><a class="btn pri" href="#${o.edit[0]}">${I("edit-2")}${o.edit[1]}</a></footer></aside>`;
  const m=(o.media||[]).slice(0,4);
  return `<div class="scrim" data-sum-close></div><aside class="drawer sum" role="dialog" aria-modal="true" aria-labelledby="sumT"><div class="dscroll">
    <div class="dcov n${m.length}">${m.length?m.map(u=>`<img src="${A("ugc-"+u)}" alt="">`).join(""):`<div class="dcov-empty">${I("square-play")}No content yet</div>`}<button type="button" class="dx" ${x}>${I("x")}</button><span class="dav">${o.logo}</span></div>
    <div class="dc"><div class="dhd"><div class="dnm"><h2 id="sumT" tabindex="-1"><span>${esc(o.t)}</span></h2><div class="dmeta">${o.meta}</div></div></div>
      ${o.warn?`<div class="drec">${I("warning-2")}<span><b>${esc(o.warn)}</b></span></div>`:""}
      <div class="dst">${o.st.map(([a,b])=>`<div><b>${a}</b><small>${b}</small></div>`).join("")}</div>
      <a class="btn out vpf" href="#${o.page}">View All Details</a>${o.body}</div></div></aside>`; }
const sumDrawer=drawer; drawer=function(){ return ui.sum?sumSheet():sumDrawer(); };

function sumOpen(v){ const i=v.indexOf(":"); ui.sum={k:v.slice(0,i),id:v.slice(i+1),v,h:location.hash}; render(); $("#sumT")?.focus({preventScroll:true}); }
function sumClose(){ const v=ui.sum&&ui.sum.v; if(!v) return; ui.sum=null; render(); $(`:is(a,button)[data-sum="${CSS.escape(v)}"]`)?.focus({preventScroll:true}); }
let sumPop=false;
document.addEventListener("click",()=>{ sumPop=!!(CMP.pop||CNC.pop||BR2.pop); },true);
document.addEventListener("click",e=>{
  if(e.target.closest("[data-sum-close]")){ sumClose(); return; }
  const t=e.target.closest("[data-sum]"); if(!t||e.target.closest(".cs")||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey) return;
  const own=t.matches("a,button"), hit=e.target.closest("a,button,input,label,select,.cb,.cmp-cbc,.cmp-ac,.cnc-acx,.br2ac,.br2pop");
  if(!own&&hit&&t.contains(hit)) return; /* buttons and checkboxes in the row keep their own job */
  e.preventDefault(); if(!own&&sumPop){ render(); return; } /* this click only closes the open menu */
  sumOpen(t.dataset.sum); });
document.addEventListener("keydown",e=>{ if(!ui.sum||M.open) return;
  if(e.key==="Escape"){ e.preventDefault(); e.stopImmediatePropagation(); sumClose(); return; }
  if(e.key!=="Tab") return; const f=[...document.querySelectorAll("aside.sum :is(a[href],button)")]; if(!f.length) return;
  const i=f.indexOf(document.activeElement); if(e.shiftKey?i<=0:i===f.length-1||i<0){ e.preventDefault(); f[e.shiftKey?f.length-1:0].focus(); } },true);
