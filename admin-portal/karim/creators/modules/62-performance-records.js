/* =====================================================================
   62 · Performance records (prefix prf; Figma section "Performance records", P.1–P.9)
   One permanent record of every bonus, deduction and warning, month by month.
   #performance-records[-2026-11|-all|-2027-01] · #performance-records-creator-<id>
   #record-<n>[-void|-note]
   Delivery rules add records on their own (Bonus & deductions); a warning an admin sends from a creator is saved too.
   The warnings here are the same ones shown on creator profiles (whOf).
   SAMPLE DATA ONLY.
   ===================================================================== */
const PRF_M=["2026-12","2026-11","2026-10","2026-09","2026-08","2026-07"], PRF_NOW="2026-12";
const PRF={m:PRF_NOW,c:null}, PRF_T={B:["Bonus","g","Bonuses"],D:["Deduction","r","Deductions"],W:["Warning","a","Warnings"]};
const PRF_WHY={B:["Brand asked to work with them again","Extra video delivered for free","Helped another creator on set"],D:["Product returned damaged","Reshoot paid by OGBees","Left the visit early"],W:["Didn’t follow the brand guidelines","Missed the requested revision","Unprofessional communication","Video didn’t follow the script"]};
let PRF_L=[], PRF_SEQ=20600;
["perf"].forEach(s=>{ BR2.tab[s]="All"; BR2.q[s]=""; BR2.chip[s]=null; BR2.flt[s]="Any"; BR2.hide[s]=[]; BR2.view[s]="list"; BR2.per[s]=10; BR2.page[s]=0; });

/* ---------- sample records ---------- */
const prfTs=(m,d,h,n)=>Date.UTC(+m.slice(0,4),+m.slice(5)-1,d,h,n||0), prfSd=n=>{ const x=Math.sin(n*12.9898+4.1)*43758.5453; return x-Math.floor(x); };
const prfCmpT=c=>Date.UTC(Math.floor(c.ts/1e4),Math.floor(c.ts/100)%100-1,c.ts%100);
function prfAdd(o){ const r={note:"",void:null,...o}; r.n=PRF_SEQ++; PRF_L.push(r); return r; }
(function(){
  const K=cncAll().filter(k=>!k.deleted&&k.status!=="Draft").map(k=>({k,c:cmpById(k.camp)})).filter(x=>x.c).map(x=>({...x,t:prfCmpT(x.c)})), used={};
  cncReqAll().filter(r=>r.st==="Admin approved").forEach(r=>(used[r.c]=used[r.c]||[]).push(r.concept));
  const conc=(c,ts,s)=>{ const own=K.filter(x=>(used[c.id]||[]).includes(x.k.id)&&x.t<ts-3*ADM_DAY); if(own.length) return own[Math.floor(prfSd(s)*own.length)].k.id;
    const ok=K.filter(x=>x.k.tiers.includes(c.tier)&&x.t<ts-3*ADM_DAY), near=ok.filter(x=>x.t>ts-70*ADM_DAY), L=near.length?near:ok.length?ok:K; return L[Math.floor(prfSd(s)*L.length)].k.id; };
  const day=(k,ts,c,d,s)=>{ const o={c:c.id,day:d,k:conc(c,ts,s),ts,by:"System"}; if(k==="B") return prfAdd({...o,t:"B",amt:rules.bonus}); prfAdd({...o,t:"D",amt:-rules.ded}); if(d>rules.dT) prfAdd({...o,t:"W",ts:ts+6e4}); };
  const man=(t,ts,c,why,amt,by,s)=>prfAdd({t,c:c.id,k:conc(c,ts,s),ts,by,why,amt});
  const BY=["Mariam Fouad","Karim Samy","Gamal Admin"], X=i=>CX[(i*29+7)%CX.length], joined=(c,ts)=>Date.parse(c.joined+" UTC")<ts-10*ADM_DAY;
  /* earlier months: [bonuses, late on day 5–6, late on day 7+, warnings by an admin] */
  [["2026-07",22,6,3,2],["2026-08",27,5,4,1],["2026-09",31,8,4,2],["2026-10",35,6,5,3],["2026-11",41,8,6,2]].forEach(([m,b,d,w,a],mi)=>{ const N=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate(); let s=mi*1000+1;
    const at=i=>prfTs(m,1+Math.floor(prfSd(s+i)*N),9+Math.floor(prfSd(s+i+.5)*9),Math.floor(prfSd(s+i+.7)*60)), who=ts=>{ for(let j=0;;j++){ const q=prfSd(++s+j*.31), c=q<.3?C[Math.floor(q/.3*C.length)]:X(s+j); if(c.name&&c.concepts>2&&joined(c,ts)) return c; } };
    const pin=(l,i,ts)=>{ const c=l&&l[i]&&cOf(l[i]); return c&&joined(c,ts)?c:who(ts); }, PB=["mariam","yara","nour","salma","omar","salwa","farida","hala","mona"], PW=m==="2026-11"?["yara","salma","ziad"]:m==="2026-10"?["lina","ahmed"]:null;
    for(let i=0;i<b;i++){ const ts=at(i); day("B",ts,pin(PB,i,ts),i%3?2:1,++s); } for(let i=0;i<d;i++){ const ts=at(i+100); day("D",ts,who(ts),5+i%2,++s); } for(let i=0;i<w;i++){ const ts=at(i+200); day("D",ts,pin(PW,i,ts),7+i%3,++s); }
    for(let i=0;i<a;i++){ const ts=at(i+300); man("W",ts,who(ts),PRF_WHY.W[(i+mi)%4],0,BY[(i+mi)%3],++s); }
    if(mi%2) { const ts=at(400); man("B",ts,who(ts),PRF_WHY.B[mi%3],750,BY[mi%3],++s); } else { const ts=at(401); man("D",ts,who(ts),PRF_WHY.D[mi%3],-300,BY[(mi+1)%3],++s); } });
  /* December, up to today: 64 videos delivered = 38 early, 12 on time, 6 on day 5–6, 8 on day 7+ */
  const D=(d,h,n)=>prfTs("2026-12",d,h,n), c=id=>cOf(id); let s=7000;
  [["yara",12,8],["nour",11,9],["salma",9,7],["lina",8,10],["lina",10,8],["karim",13,7],["ahmed",9,9],["ziad",10,8]].forEach(([id,d,n],i)=>day("D",D(d,10+i%7,(i*13)%60),c(id),n,++s));
  [["omar",13,6],["rana",6,5]].forEach(([id,d,n],i)=>day("D",D(d,16+i,5),c(id),n,++s)); for(let i=0;i<4;i++) day("D",D(2+i*3,12+i,(i*17)%60),X(600+i),5+i%2,++s);
  man("W",D(12,15,20),c("salma"),PRF_WHY.W[3],0,BY[0],++s); man("W",D(11,13,45),c("lina"),PRF_WHY.W[1],0,BY[2],++s); man("W",D(13,16,30),c("dina"),PRF_WHY.W[0],0,BY[0],++s); man("W",D(10,9,10),c("ahmed"),PRF_WHY.W[2],0,BY[1],++s);
  const tw=CX.find(x=>x.warn>1); man("W",D(8,14,25),tw,PRF_WHY.W[1],0,BY[1],++s); man("W",D(13,11,5),tw,PRF_WHY.W[3],0,BY[0],++s); man("W",D(3,12,0),X(640),PRF_WHY.W[0],0,BY[0],++s);
  const B=["mariam","salwa","farida","omar","hala","mostafa","jana","mona","tamer"].map(c); for(let i=0;i<22;i++) B.push(X(700+i)); [...B,...B.slice(0,3),...B.slice(9,13)].forEach((x,i)=>day("B",i===0?D(14,12,20):D(1+(i*5)%13,9+i%9,(i*23)%60),x,i%3===1?1:2,++s));
  PRF_L.sort((a,b)=>a.ts-b.ts); PRF_L.forEach((r,i)=>{ r.n=20000+i; }); PRF_SEQ=20000+PRF_L.length;
})();

/* ---------- helpers ---------- */
const prfMo=ts=>new Date(ts).toISOString().slice(0,7), prfMn=(m,y)=>`${MON[+m.slice(5)-1]}${y?" "+m.slice(0,4):""}`;
const prfExp=r=>r.ts+rules.wExp*ADM_DAY, prfLive=r=>r.t==="W"&&!r.void&&prfExp(r)>ADM_NOW;
const prfActive=id=>PRF_L.filter(r=>r.c===id&&prfLive(r)).length;
/* how many warnings the creator had when this one was added */
const prfNth=r=>Math.min(rules.wN,PRF_L.filter(x=>x.c===r.c&&x.t==="W"&&!x.void&&x.ts<=r.ts&&prfExp(x)>r.ts).length);
const prfWhy=r=>r.why||`Delivered on day ${r.day}`, prfAmt=r=>r.t==="W"?"—":`${r.amt<0?"−":"+"} EGP ${fmt(Math.abs(r.amt))}`;
const prfK=r=>cncOf(r.k), prfC=r=>{ const k=prfK(r); return k&&cmpById(k.camp); }, prfB=r=>{ const c=prfC(r); return c&&cmpBr(c); };
const prfRule=r=>r.by!=="System"?"Manual":r.t==="W"?`Day ${rules.dT+1}+ rule`:"Delivery rule";
const prfSt=r=>r.void?"Voided":r.t!=="W"?"Applied":prfLive(r)?"Active":"Expired";
const prfPill=r=>admPill(PRF_T[r.t][0],PRF_T[r.t][1])+(r.void?admPill("Voided","n"):"");
const prfNm=r=>(cOf(r.c)||{}).name||"Deleted creator", prfSub=c=>`Tier ${c.tier} · ${c.niche||"No interests"}`;
const prfHash=()=>PRF.c?"performance-records-creator-"+PRF.c:PRF.m===PRF_NOW?"performance-records":"performance-records-"+PRF.m;

/* ---------- warnings on creator profiles come from here ---------- */
const prfD=ts=>{ const d=new Date(ts); return `${ADM_MO[d.getUTCMonth()]} ${String(d.getUTCDate()).padStart(2,"0")}`; };
const whUntil=c=>{ const l=PRF_L.filter(r=>r.c===c.id&&prfLive(r)); return l.length?prfD(Math.max(...l.map(prfExp))):prfD(ADM_NOW+7*ADM_DAY); };
whOf=function(c){ const L=[], W=PRF_L.filter(r=>r.c===c.id&&r.t==="W").sort((a,b)=>b.ts-a.ts), on=W.filter(prfLive);
  if((c.warn||0)>=2&&on.length) L.push({k:"r",t:"Restriction · can’t apply to projects",b:`Auto-applied after 2 warnings in ${rules.wExp} days.`,m:`${prfD(on[on.length-2]?.ts||on[0].ts)} → ${whUntil(c)} · by System`,st:"Active"});
  W.forEach(r=>{ const k=prfK(r), x={k:"w",r,t:"Warning · "+(r.why?r.why.replace(/^./,m=>m.toLowerCase()):"late delivery"),b:r.void?`Removed by ${r.void.by}${r.void.why?": "+r.void.why:""}.`:`${r.why?"":`Delivered on day ${r.day}. `}${k?`“${k.en}”`:""}`,m:`${prfD(r.ts)} · by ${r.by}${prfLive(r)?" · expires "+prfD(prfExp(r)):""}`};
    Object.defineProperty(x,"st",{get:()=>({Voided:"Removed"})[prfSt(r)]||prfSt(r),set:v=>{ if(v==="Removed"&&!r.void) r.void={by:ME,ts:ADM_NOW,why:""}; }}); Object.defineProperty(x,"left",{get:()=>prfLive(r)?`Expires ${prfD(prfExp(r))} · ${lxN(Math.ceil((prfExp(r)-ADM_NOW)/ADM_DAY),"day")} left`:r.void?`Removed ${prfD(r.void.ts)}`:`Expired ${prfD(prfExp(r))}`}); L.push(x); });
  return L; };
/* a warning added from a creator page, a row menu or in bulk is saved here too */
function prWarn(c,why,note,k){ /* k: the concept it is about */ const q=cncReqAll().find(r=>r.c===c.id&&r.st==="Admin approved"); prfAdd({t:"W",c:c.id,k:k||(q?q.concept:null),ts:ADM_NOW,by:ME,why,note:note||"",amt:0}); c.warn=prfActive(c.id); }

/* ---------- routing ---------- */
const prfOf=n=>PRF_L.find(r=>r.n===+n);
function prfParse(h){ let m; const b={r:"performance-records",k:"perf",g:"creators",x:PRF_X};
  if(h==="performance-records") return {...b,m:PRF_NOW};
  if((m=h.match(/^performance-records-(all|20\d\d-(?:0[1-9]|1[0-2]))$/))) return {...b,m:m[1]};
  if((m=h.match(/^performance-records-creator-([a-z0-9]+)$/))&&cOf(m[1])) return {...b,m:"all",c:m[1]};
  if((m=h.match(/^record-(\d+)(?:-(void|note))?$/))&&prfOf(m[1])&&!(m[2]==="void"&&prfOf(m[1]).void)) return {...b,id:+m[1],dlg:m[2]||null,sheet:!m[2]};
  return null; }
const PRF_X={list:p=>prfList(p),sheet:p=>prfSheet(prfOf(p.id)),dlg:(p,no,go)=>prfDlg(prfOf(p.id),p.dlg,no,go),do:(a,id)=>prfDo(a,prfOf(id))};
ADM_X.push(prfParse); MODNAV["performance-records"]="performance-records"; routes["performance-records"]=admView;

/* ---------- the list ---------- */
function prfRows(){ return PRF_L.filter(r=>PRF.c?r.c===PRF.c:PRF.m==="all"||prfMo(r.ts)===PRF.m).sort((a,b)=>b.ts-a.ts); }
const prfPer=()=>PRF.c||PRF.m==="all"?"Jul to Dec 2026":prfMn(PRF.m,1);
function prfList(p){ const s="perf"; if(!p.id){ if(PRF.m!==p.m||PRF.c!==(p.c||null)){ BR2.page[s]=0; if(PRF.c!==(p.c||null)){ BR2.tab[s]="All"; BR2.q[s]=""; BR2.chip[s]=null; BR2.flt[s]="Any"; BR2.fx[s]={}; } } PRF.m=p.m; PRF.c=p.c||null; } else if(p.id&&!prfRows().some(r=>r.n===p.id)){ PRF.c=null; PRF.m=prfMo(prfOf(p.id).ts); ADM.base.perf=prfHash(); }
  const all=prfRows(), t=BR2.tab[s], W=t==="Warnings", ok=all.filter(r=>!r.void), T=k=>ok.filter(r=>r.t===k), sum=k=>T(k).reduce((a,r)=>a+r.amt,0), ppl=k=>new Set(T(k).map(r=>r.c)).size, B=sum("B"), Dd=sum("D"), net=B+Dd, sg=n=>`${n>0?"+ ":n<0?"− ":""}EGP ${fmt(Math.abs(n))}`, one=PRF.c&&cOf(PRF.c);
  const three=new Set(all.filter(r=>r.t==="W"&&prfActive(r.c)>=rules.wN).map(r=>r.c)).size, act=one?prfActive(one.id):0;
  const i=PRF_M.indexOf(PRF.m), opts=[...PRF_M,...(PRF.m!=="all"&&i<0?[PRF.m]:[])].sort().reverse(), go=m=>m===PRF_NOW?"#performance-records":"#performance-records-"+m, nb=(d,l,ic,c)=>{ const m=PRF.m==="all"?null:PRF_M[i+d]; return m?`<a class="prf-nb ${c||""}" href="${go(m)}" aria-label="${l}: ${prfMn(m,1)}" data-tip="${prfMn(m,1)}">${I(ic)}</a>`:`<span class="prf-nb off ${c||""}" aria-hidden="true">${I(ic)}</span>`; };
  const pick=one?"":`<div class="prf-m" role="group" aria-label="Month">${nb(1,"Earlier month","chevron-right","l")}<span class="prf-ms">${I("calendar")}<select id="prf-m" aria-label="Month">${opts.map(m=>`<option value="${m}"${m===PRF.m?" selected":""}>${prfMn(m,1)}</option>`).join("")}<option value="all"${PRF.m==="all"?" selected":""}>All months</option></select>${I("chevron-down")}</span>${nb(-1,"Later month","chevron-right")}</div>`;
  const head=br2Head("Performance records",one?`Every bonus, deduction and warning for ${esc(one.name)}, newest first.`:"Every bonus, deduction and warning given to creators, kept month by month.",`<div class="prf-hd">${pick}<button type="button" class="btn sec" data-prf-csv>${I("download")}Export</button></div>`);
  const kp=[["","g","Bonuses",sg(B),B||T("B").length?`${lxN(T("B").length,"bonus","bonuses")}${one?"":` · ${lxN(ppl("B"),"creator")}`}`:"No bonuses yet"],["","r","Deductions",sg(Dd),T("D").length?`${lxN(T("D").length,"deduction")}${one?"":` · ${lxN(ppl("D"),"creator")}`}`:"No deductions yet"],["","a","Warnings",T("W").length,one?`Active now: ${act} of ${rules.wN}`:T("W").length?`${lxN(three,"creator")} at ${rules.wN} active warnings`:"No warnings yet"],["","","Net effect on payouts",sg(net),prfPer()]];
  const cnt=k=>all.filter(r=>r.t===k).length, tabs=br2Tabs(s,[["All",all.length],["Bonuses",cnt("B")],["Deductions",cnt("D")],["Warnings",cnt("W")]],"Record type")+(one?`<div class="lx-on prf-one"><span>Showing</span><a class="br2chip" href="#performance-records" aria-label="Remove filter Creator: ${esc(one.name)}">Creator: ${esc(one.name)}${I("x")}</a></div>`:"");
  if(!all.length) return head+lxKpis(kp)+`<section class="br2card adm" data-adm-k="${s}">${tabs}${br2Empty(I("clock"),"",one?`Nothing recorded for ${esc(one.name)} yet`:`Nothing recorded in ${prfMn(PRF.m)} yet`,"Bonuses, deductions and warnings show up here as soon as a delivery is checked.",one||i===0?"":`<a class="btn sec" href="#performance-records">Go To ${prfMn(PRF_NOW)}</a>`)}</section>`;
  const TK={Bonuses:"B",Deductions:"D",Warnings:"W"}[t], CH={"Added by an admin":r=>r.by!=="System","Active only":prfLive,[`At ${rules.wN} warnings`]:r=>prfActive(r.c)>=rules.wN}, at3=`At ${rules.wN} warnings`, inT=all.filter(r=>!TK||r.t===TK);
  const chs=W?["Active only",at3]:["Added by an admin"], ch=chs.includes(BR2.chip[s])?BR2.chip[s]:null;
  const rows=inT.filter(r=>{ const c=cOf(r.c)||{}, cp=prfC(r), b=prfB(r); return (!ch||CH[ch](r))&&(BR2.flt[s]==="Any"||(BR2.flt[s]==="System · delivery rules")===(r.by==="System"))&&(lxF(s,"tier")==="Any"||"Tier "+c.tier===lxF(s,"tier"))&&(lxF(s,"st")==="Any"||prfSt(r)===lxF(s,"st"))&&(lxF(s,"camp")==="Any"||cp&&cp.en.t===lxF(s,"camp"))&&(lxF(s,"brand")==="Any"||b&&b.name===lxF(s,"brand"))&&admFind(s,`${prfNm(r)} ${cp?cp.en.t:""} ${(prfK(r)||{}).en||""} ${b?b.name:""} ${r.n} ${prfWhy(r)}`); });
  const why=(r,w)=>`<span class="br2v">${esc(prfWhy(r))}${w&&r.t==="W"&&!r.void?` · warning ${prfNth(r)} of ${rules.wN}`:""}</span><small>${prfK(r)?`${esc(prfK(r).en)} · ${esc(prfB(r).name)}`:"Not linked to a concept"}</small>`;
  const cr={k:"c",l:"Creator",w:210,fix:1,s:prfNm,f:r=>{ const c=cOf(r.c)||{tier:1}; return admWho(prfNm(r),prfSub(c),"#record-"+r.n); }}, dt={k:"d",l:"Date",w:112,s:r=>r.ts,f:r=>admDT(r.ts)}, by={k:"by",l:"Added by",w:118,s:r=>r.by,f:r=>`<span class="br2v">${esc(r.by)}</span><small>${prfRule(r)}</small>`};
  const menu={k:"act",l:"",f:(r,j,n)=>{ const cp=prfC(r); return lxRow("perf",r.n,["View details","go:record-"+r.n],r.void?"This record is voided.":["Edit note",`go:record-${r.n}-note`],[["View details","go:record-"+r.n],["View creator profile","go:profile-"+r.c],...(cp&&br2Resolves("campaign-"+cp.id)?[["View campaign","go:campaign-"+cp.id]]:[]),...(one?[]:[["All records for this creator","go:performance-records-creator-"+r.c]]),[r.note?"Edit note":"Add note",`go:record-${r.n}-note`],...(r.void?[]:[["Void record",`go:record-${r.n}-void`,"br2danger"]])],j,n); }};
  const cols=W?[cr,{k:"wst",l:"State",w:96,s:prfSt,f:r=>admPill(prfSt(r),{Active:"a",Voided:"n"}[prfSt(r)]||"n")},{k:"ct",l:"Count",w:80,s:r=>r.void?0:prfNth(r),f:r=>r.void?"—":`${prfNth(r)} of ${rules.wN}`},{k:"w",l:"Reason",w:240,s:prfWhy,f:r=>why(r)},by,{k:"ex",l:"Expires",w:118,s:prfExp,f:r=>r.void?"—":`<span class="adm-nw">${admDate(prfExp(r))}</span><small>${prfLive(r)?"in "+lxN(Math.ceil((prfExp(r)-ADM_NOW)/ADM_DAY),"day"):"Expired"}</small>`},dt,menu]
    :[cr,{k:"t",l:"Type",w:120,s:r=>PRF_T[r.t][0],f:prfPill},{k:"a",l:"Amount",w:100,s:r=>r.amt||0,f:r=>`<span class="adm-nw prf-a ${r.void?"x":r.t}">${prfAmt(r)}</span>`},{k:"w",l:"Reason",w:270,s:prfWhy,f:r=>why(r,1)},by,dt,menu];
  const uq=f=>[...new Set(all.map(f).filter(Boolean))].sort(), H=admList({s,rows,cols,head,tabs,kp,
    ph:"Creator or campaign",chips:chs.map(k=>[k,inT.filter(CH[k]).length]),flt:"Added by",fopts:["System · delivery rules","An admin · by hand"],more:[{id:"tier",l:"Tier",opts:["Tier 1","Tier 2","Tier 3"]},{id:"st",l:"Status",opts:["Applied","Active","Expired","Voided"]},{id:"camp",l:"Campaign",any:"All campaigns",opts:uq(r=>(prfC(r)||{en:{}}).en.t)},{id:"brand",l:"Brand",any:"All brands",opts:uq(r=>(prfB(r)||{}).name)}],
    none:admEmptyQ(s,"record matches","Try the creator, the campaign or the brand, or pick another month."),row:r=>`data-br2-row="#record-${r.n}"`,card:r=>`<a class="br2gc" href="#record-${r.n}">${admAv(prfNm(r))}<b>${esc(prfNm(r))}</b><small>${esc(prfWhy(r))}</small><span class="br2gm"><span>${r.t==="W"?admDate(r.ts):`${prfAmt(r)} · ${admDate(r.ts)}`}</span>${prfPill(r)}</span></a>`,note:"these records are made up. Warnings match the creator profiles, and the December numbers match the dashboard."});
  LX_LAST.perf=lxSort(s,rows,cols).map(r=>String(r.n)); return H; }

/* ---------- details ---------- */
const prfDl=l=>`<dl class="cnc-qa prf-q">${l.map(([a,b,c])=>`<div><dt>${a}</dt><dd><b>${b}</b>${c?`<small>${c}</small>`:""}</dd></div>`).join("")}</dl>`;
function prfSheet(r){ const c=cOf(r.c)||{tier:1}, k=prfK(r), cp=prfC(r), b=prfB(r), mo=prfMn(prfMo(r.ts)), T=PRF_T[r.t][0];
  const rule=r.by!=="System"?"Added by hand":r.t==="B"?`Rule: delivered on ${dRange(1,rules.bT).toLowerCase()} adds EGP ${fmt(rules.bonus)}`:r.t==="D"?`Rule: delivered on day ${rules.nT+1} or later takes EGP ${fmt(rules.ded)}`:`Rule: delivered on day ${rules.dT+1} or later adds a warning`;
  const due=r.day?r.ts-(r.day-rules.nT)*ADM_DAY:0;
  const html=`<div class="prf-s"><h3>Record</h3>${prfDl([["Type",T],r.t==="W"?["Count",r.void?"—":`${prfNth(r)} of ${rules.wN}`,r.void?"":`Expires ${admDate(prfExp(r))}`]:["Amount",prfAmt(r),r.void?"Not counted any more":r.amt<0?`Taken from the ${mo} payout`:`Added to the ${mo} payout`],["Reason",esc(prfWhy(r)),rule],["Status",admPill(prfSt(r),{Active:"a",Applied:"g"}[prfSt(r)]||"n"),r.void?`Voided by ${esc(r.void.by)} on ${admDate(r.void.ts)}${r.void.why?`: ${esc(r.void.why)}`:""}`:""]])}</div>
    <div class="prf-s"><h3>Creator and project</h3>${prfDl([["Creator",esc(prfNm(r)),`${prfSub(c)} · <a class="cnc-lk" href="#performance-records-creator-${r.c}">All their records</a>`],["Campaign",cp?`<a class="cnc-lk" href="#campaign-${cp.id}">${esc(cp.en.t)}</a>`:"Not linked",k?`${esc(b.name)} · ${esc(k.en)}`:""],...(r.day?[["Video delivered",admDate(r.ts-18e5,true),`Due ${admDate(due)}${r.day>rules.nT?` · ${lxN(r.day-rules.nT,"day")} late`:""}`]]:[])])}</div>
    <div class="prf-s"><h3>Added by</h3>${prfDl([["Added by",esc(r.by),r.by==="System"?`${prfRule(r)}, checked automatically`:"By hand"],["Note",r.note?esc(r.note):"—",`<a class="cnc-lk" href="#record-${r.n}-note">${r.note?"Edit":"Add"} note</a>`]])}</div>`;
  return {t:`${T}${r.t==="W"?"":" · "+prfAmt(r)}`,sub:`${admDate(r.ts,true)} · Record PR-${r.n}`,html,foot:`${r.void?"":`<a class="btn sec" href="#record-${r.n}-void">Void Record</a>`}<a class="btn pri" href="#profile-${r.c}">View Creator Profile</a>`}; }
function prfDlg(r,d,no,go){ const T=PRF_T[r.t][0], fn=esc(prfNm(r)), mo=prfMn(prfMo(r.ts)), card=br2DCard(admAv(prfNm(r)),`${T}${r.t==="W"?"":" · "+prfAmt(r)}`,`${fn} · ${prfC(r)?esc(prfC(r).en.t)+" · ":""}${admDate(r.ts)}`);
  if(d==="note") return br2DlgHtml(I("edit-2"),"g",r.note?"Edit the note":"Add a note","Only admins can see it. It stays with this record.",card+`<div class="br2f"><label for="adm-inp">Note</label><input id="adm-inp" data-adm-inp maxlength="200" value="${esc(r.note)}" placeholder="e.g. The brand sent the product two days late" autocomplete="off"></div>`,no("Cancel")+go("pri","Save Note"));
  return br2DlgHtml(I("set-undo"),"r",`Void this ${T.toLowerCase()}?`,`It stays in ${mo}’s record marked as Voided, so you can always see what happened. ${r.t==="W"?`${fn} will have ${lxN(Math.max(0,prfActive(r.c)-(prfLive(r)?1:0)),"active warning")}.`:r.amt<0?`EGP ${fmt(-r.amt)} will be added back to ${fn}’s next payout.`:`EGP ${fmt(r.amt)} will be taken off ${fn}’s next payout.`}`,card+`<div class="br2f"><label for="adm-inp">Why? (optional)</label><input id="adm-inp" data-adm-inp maxlength="160" placeholder="e.g. The brand delayed the brief" autocomplete="off"></div>`,no("Keep Record")+go("ylred","Void record")); }
function prfDo(a,r){ const v=(ADM.inp||"").trim(), c=cOf(r.c);
  if(a==="note"){ r.note=v; yToast("ok",v?"Note saved":"Note removed",`Record PR-${r.n}`); return; }
  r.void={by:ME,ts:ADM_NOW,why:v}; if(r.t==="W"&&c) c.warn=prfActive(c.id);
  yToast("ok",`${PRF_T[r.t][0]} voided`,`It stays in the record, marked as Voided.`,"Undo",()=>{ r.void=null; if(r.t==="W"&&c) c.warn=prfActive(c.id); render(true); }); }

document.addEventListener("change",e=>{ const t=e.target; if(t.id==="prf-m"){ location.hash=t.value===PRF_NOW?"performance-records":"performance-records-"+t.value; return; } });
document.addEventListener("click",e=>{ const t=e.target.closest("[data-prf-csv]"); if(!t) return;
  const S=new Set(LX_LAST.perf||[]), l=PRF_L.filter(r=>S.has(String(r.n))).sort((a,b)=>b.ts-a.ts); if(!l.length){ yToast("warn","Nothing to export","No record matches this month and the filters."); return; }
  lxCsv("performance-records-"+(PRF.c||PRF.m),["Record","Creator","Tier","Type","Amount (EGP)","Status","Reason","Concept","Campaign","Brand","Added by","Date (UTC)","Note"],l.map(r=>["PR-"+r.n,prfNm(r),(cOf(r.c)||{}).tier,PRF_T[r.t][0],r.t==="W"?"":String(r.amt).replace("-","minus "),prfSt(r),prfWhy(r),(prfK(r)||{}).en,prfC(r)?prfC(r).en.t:"",(prfB(r)||{}).name,r.by,admDate(r.ts,true),r.note]),"record"); });
LX_MI.unshift([/^Void/,"set-undo"],[/^Add note/,"edit-2"],[/^All records/,"document"]);
FS_ACC["performance-records"]="Creators/Performance records"; FS_PAGE["performance-records"]="Performance records";
