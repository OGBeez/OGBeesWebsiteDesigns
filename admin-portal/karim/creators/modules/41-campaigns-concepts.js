/* =====================================================================
   41 · Campaigns & concepts on one page (prefix cc; Figma 25.1–25.3)
   A campaign row opens to its concepts, a concept row opens to who applied.
   The list itself is vCmpList (30); the applicant rows, menus and dialogs are
   the ones from Concept requests (40), so a decision made here shows there too.
   #campaigns-open-<campaign> · #campaigns-stuck|-late|-draft|-published|-completed|-canceled
   #concepts keeps working: it opens this page with the first campaign open.
   SAMPLE DATA ONLY.
   ===================================================================== */
const CC={open:new Set(),conc:new Set(),q:""}, CC_PRE={stuck:1,late:1,draft:1,published:1,completed:1,canceled:1};
const ccOf=cid=>cncAll().filter(k=>k.camp===cid&&!k.deleted).sort((a,b)=>b.no-a.no);
/* counts shown on the campaign rows come from the concepts and applications themselves */
function ccSync(){ const by={}, app={}; cncReqAll().forEach(r=>{ if(r.st==="Applicant") app[r.concept]=(app[r.concept]||0)+1; });
  cncAll().forEach(k=>{ if(k.deleted) return; const b=by[k.camp]||(by[k.camp]=[0,0]); b[0]++; b[1]+=k.wBase+(app[k.id]||0); });
  cmpAll().forEach(c=>{ const b=by[c.id]||[0,0]; c.concepts=b[0]; c.waiting=b[1]; }); }
/* a concept's older applications are only a number until someone opens it; this turns them into rows */
function ccFill(k){ const n=k.appsBase; if(!n) return; const have=cncReqAll().filter(r=>r.concept===k.id), w=Math.min(n,k.wBase), ok=Math.min(n-w,Math.max(0,k.att-have.filter(r=>r.st==="Admin approved").length)), used=new Set(have.map(r=>r.c));
  const pool=[...k.team.map(t=>cOf(t.c)),...C,...CX].filter(c=>c&&c.name&&c.status==="Active"&&(k.tiers.includes(c.tier)||k.team.some(t=>t.c===c.id))), off=k.no%7;
  let i=0; const next=()=>{ while(i<pool.length){ const c=pool[i<k.team.length?i++:(i+=1+off)-1]; if(c&&!used.has(c.id)){ used.add(c.id); return c; } } return null; };
  for(let j=0;j<n;j++){ const c=next(); if(!c) break; const st=j<ok?"Admin approved":j<ok+w?"Applicant":"Admin rejected", ago=st==="Applicant"?9+j%4:11+j*2, d=new Date(ADM_NOW-ago*ADM_DAY);
    REQ_MORE.push({id:"r"+(cncReqAll().length+1),c:c.id,concept:k.id,st,link:st==="Admin approved"||st==="Applicant"?"Shared":"—",at:`${ADM_MO[d.getUTCMonth()]} ${d.getUTCDate()}`,ago:ago<14?"1 week ago":Math.floor(ago/7)+" weeks ago",ans:[]}); }
  k.appsBase=0; k.wBase=0; }
/* the Yellow Friday campaign had its concept only on the campaign page */
if(!cncOf("yellow-friday-haul")){ const g=cncOf("gift-box"); OB_CONCEPTS.push({...JSON.parse(JSON.stringify(g)),id:"yellow-friday-haul",no:379,en:"Yellow Friday haul",ar:"مشتريات الجمعة الصفراء",den:"Show what you picked in the sale and how much you saved.",dar:"ورّونا اشتريتوا إيه في التخفيضات ووفّرتوا كام.",camp:"yellow-friday",type:"Product",status:"Canceled",active:false,tiers:[1,2,3],att:4,slots:8,qs:[],appsBase:6,wBase:0,team:[],act:[],products:"Noon voucher",place:"Home, daylight",role:"Smart shopper"}); }

const ccBtn=(on,attr,nm,id)=>`<button type="button" class="cc-x${on?" on":""}" ${attr} id="${id}" aria-expanded="${on}" aria-label="${on?"Close":"Open"} ${esc(nm)}" data-tip="${on?"Close":attr.includes("cc-camp")?"See its concepts":"See who applied"}">${I("chevron-right")}</button>`;
const CC_ORD={Applicant:0,"Admin approved":1,Backup:2,"Admin rejected":3,"Cancelled by creator":4};
function ccApplicants(k){ ccFill(k); const all=cncReqAll().filter(r=>r.concept===k.id), n=s=>all.filter(r=>r.st===s).length, L=all.slice().sort((a,b)=>CC_ORD[a.st]-CC_ORD[b.st]).slice(0,5);
  const bits=[`${all.length} applied`,n("Applicant")&&`${n("Applicant")} waiting for review`,k.att&&`${k.att} attached`,n("Backup")&&`${n("Backup")} on backup`,n("Admin rejected")&&`${n("Admin rejected")} rejected`].filter(Boolean).join(" · ");
  if(!all.length) return `<div class="cc-none"><span>${k.status==="Draft"?"Nobody can apply yet. Publish the concept to open it to creators.":"Nobody has applied yet."}</span>${k.status==="Published"&&k.att<k.slots?`<button type="button" class="btn sec sm" data-cnc-dlg="attach" data-id="${k.id}">${I("plus")}Attach Creator</button>`:""}</div>`;
  const on=L.every(r=>CNC.rsel.has(r.id));
  return `<div class="cc-sum"><b>${bits}</b><button type="button" class="cc-lk" data-cnc-go="concept-requests" data-cnc-qc="${k.id}">View all ${all.length} in Concept requests${I("arrow-right")}</button></div>
    <table class="cnc-t cc-a">${cncReqHead({noconcept:1,all:on}).replace('data-cnc-selall="r"',`data-cc-all="${k.id}"`).replace("on this page",`for ${esc(k.en)}`)}<tbody>${L.map(r=>cncReqRow(r,{noconcept:1})).join("")}</tbody></table>`; }
function ccConcepts(c){ const L=ccOf(c.id), ro=c.status==="Completed"||c.status==="Canceled", add=ro?"":`<button type="button" class="cc-lk cc-add" data-cmp="mi" data-a="addconcept" data-id="${c.id}">${I("plus")}Add concept to ${esc(c.en.t)}</button>`;
  if(!L.length) return `<div class="cc-none"><span>No concepts yet. Creators apply to concepts, so add one to get started.</span></div>${add}`;
  return `<table class="cnc-t cc-c"><thead><tr><th class="cc-xh"></th><th>Concept</th><th class="h2">Type</th><th>Status</th><th class="h1">Tiers</th><th class="h2">Creators</th><th class="h3">Applications</th><th>Active</th><th class="cnc-acx">Actions</th></tr></thead><tbody>${L.map(k=>{ const on=CC.conc.has(k.id), w=cncWaiting(k);
    return `<tr class="${on?"cc-on":""}" ${sumRow("conc",k.id)}><td class="cc-xc">${ccBtn(on,`data-cc-conc="${k.id}"`,k.en,"cc-k-"+k.id)}</td><td><a class="cnc-ct" href="#concept-${k.id}" ${sumLink("conc",k.id)}>${cncLogo(cncCamp(k.camp).brand)}<span><b>${esc(k.en)}</b><small>#${k.no} · ${esc(k.type==="Product"?"Product video":k.type)}</small></span></a></td><td class="h2">${typeTag(k.type)}</td><td>${cncSt(k.status)}</td><td class="h1">${cncTiers(k.tiers)}</td><td class="h2">${cncBar(k)}</td><td class="h3"><span class="cnc-num">${cncApps(k)}</span>${w?`<small class="cnc-wait">${w} waiting</small>`:""}</td><td>${cncActSw(k)}</td>
      <td class="cnc-acx">${qActs([qBtn("eye","View concept",`data-cnc-go="concept-${k.id}"`),qBtn("edit-2","Edit concept",`data-toast="Editing “${esc(k.en)}” opens the same 6 steps"`)],qBtn("ellipsis","More actions",`data-cnc-menu="c:${k.id}" aria-haspopup="menu" aria-expanded="${CNC.pop==="c:"+k.id}"`,{aria:"Actions for "+esc(k.en)}))}</td></tr>${on?`<tr class="cc-r"><td colspan="9"><div class="cc-in">${ccApplicants(k)}</div></td></tr>`:""}`; }).join("")}</tbody></table>${add}`; }
const ccRow=(c,span)=>CC.open.has(c.id)?`<tr class="cc-r"><td colspan="${span}"><div class="cc-in cc-1">${ccConcepts(c)}</div></td></tr>`:"";
/* searching a concept name opens the campaign it lives in */
function ccSearch(rows){ const q=CMP.q.trim().toLowerCase().replace(/^#/,""); if(CC.q===q) return; CC.q=q; if(q.length<2) return; rows.forEach(c=>{ if(!c.en.t.toLowerCase().includes(q)&&ccOf(c.id).some(k=>ccHit(k,q))) CC.open.add(c.id); }); }
const ccHit=(k,q)=>`${k.en} #${k.no}`.toLowerCase().includes(q);
/* hashes that open the page already filtered or with a campaign open */
function ccPreset(h){ let m; const clear=()=>{ CMP.q=""; CMP.f={st:[],ty:[],br:[],am:"Any",from:"",to:"",del:"without"}; CMP.qf={noupd:false,late:false,mine:false}; CMP.tab="All"; CMP.view="table"; CMP.sort={k:"created",dir:1}; };
  if(CC.was&&h==="campaigns") clear(); CC.was=false;
  if(/^concepts/.test(h)){ clear(); const f=cmpRows().find(c=>ccOf(c.id).length); if(f){ CC.open.clear(); CC.conc.clear(); CC.open.add(f.id); } return; }
  if((m=h.match(/^campaigns-open-(.+)$/))&&cmpById(m[1])){ clear(); const c=cmpById(m[1]); CMP.q="#"+c.num; CC.q=String(c.num); CC.open.add(c.id); CC.was=true; return; }
  if((m=h.match(/^campaigns-([a-z]+)$/))&&CC_PRE[m[1]]){ clear(); CC.was=true; if(m[1]==="stuck") CMP.qf.noupd=true; else if(m[1]==="late") CMP.qf.late=true; else CMP.tab=m[1][0].toUpperCase()+m[1].slice(1); } }
/* menus, selection bar and answer sheet borrowed from the concept screens */
function ccExtras(){ cncAfter(cncPostRender); const p=CNC.pop||"", k=p.startsWith("c:")&&cncOf(p.slice(2)), r=p.startsWith("r:")&&cncReqOf(p.slice(2)); return (k?cncConceptMenu(k):"")+(r?cncReqMenu(r):"")+cncSheet(); }
function ccBar(){ const sel=[...CNC.rsel].map(cncReqOf).filter(Boolean), dec=sel.filter(cncCanDecide); return sel.length?selBar(sel.length,"application","",[["p","circle-check",`Accept ${dec.length}`,'data-cnc-dlg="accept"',dec.length,`Accept ${dec.length}`],["s","clock","Keep as backup","data-cnc-bulkbk",dec.length,"Keep as backup"]],"data-cnc-rclear"):""; }
document.addEventListener("click",e=>{ const t=e.target.closest("[data-cc-camp],[data-cc-conc]"); if(!t) return; e.stopPropagation(); e.preventDefault(); const S=t.dataset.ccCamp?CC.open:CC.conc, id=t.dataset.ccCamp||t.dataset.ccConc; S.has(id)?S.delete(id):S.add(id); CMP.pop=null; CNC.pop=null; render(true); document.getElementById(t.id)?.focus({preventScroll:true}); },true);
document.addEventListener("change",e=>{ const id=e.target.dataset&&e.target.dataset.ccAll; if(!id) return; const box=e.target.closest("table"); box.querySelectorAll("[data-cnc-rsel]").forEach(x=>e.target.checked?CNC.rsel.add(x.dataset.cncRsel):CNC.rsel.delete(x.dataset.cncRsel)); render(true); });
