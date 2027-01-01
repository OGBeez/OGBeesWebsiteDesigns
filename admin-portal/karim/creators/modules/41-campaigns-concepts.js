/* =====================================================================
   41 · Campaigns & concepts on one page (prefix cc; Figma 25.1–25.3)
   The list is vCmpList (30). The number of concepts on a row links to the
   Concepts tab of that campaign; applications are on Concept requests (40).
   #campaigns-open-<campaign> · #campaigns-stuck|-late|-draft|-published|-completed|-canceled
   #concepts keeps working: it opens this page.
   SAMPLE DATA ONLY.
   ===================================================================== */
const CC={was:false}, CC_PRE={stuck:1,late:1,draft:1,published:1,completed:1,canceled:1};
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

const ccHit=(k,q)=>`${k.en} #${k.no}`.toLowerCase().includes(q);
/* a search that found the campaign through one of its concepts says which one */
const ccFound=c=>{ const q=CMP.q.trim().toLowerCase().replace(/^#/,""), k=q.length>1&&!c.en.t.toLowerCase().includes(q)&&ccOf(c.id).find(k=>ccHit(k,q)); return k?`<small>Found: ${esc(k.en)}</small>`:""; };
/* hashes that open the page already filtered */
function ccPreset(h){ let m; const clear=()=>{ CMP.q=""; CMP.f={st:[],ty:[],br:[],am:"Any",from:"",to:"",del:"without"}; CMP.qf={noupd:false,late:false,mine:false}; CMP.tab="All"; CMP.view="table"; CMP.sort={k:"created",dir:1}; };
  if(CC.was&&h==="campaigns") clear(); CC.was=false;
  if(/^concepts/.test(h)){ clear(); return; }
  if((m=h.match(/^campaigns-open-(.+)$/))&&cmpById(m[1])){ clear(); const c=cmpById(m[1]); CMP.q="#"+c.num; CC.was=true; return; }
  if((m=h.match(/^campaigns-([a-z]+)$/))&&CC_PRE[m[1]]){ clear(); CC.was=true; if(m[1]==="stuck") CMP.qf.noupd=true; else if(m[1]==="late") CMP.qf.late=true; else CMP.tab=m[1][0].toUpperCase()+m[1].slice(1); } }
/* menus, selection bar and answer sheet borrowed from the concept screens */
function ccExtras(){ cncAfter(cncPostRender); const p=CNC.pop||"", k=p.startsWith("c:")&&cncOf(p.slice(2)), r=p.startsWith("r:")&&cncReqOf(p.slice(2)); return (k?cncConceptMenu(k):"")+(r?cncReqMenu(r):"")+cncSheet(); }
