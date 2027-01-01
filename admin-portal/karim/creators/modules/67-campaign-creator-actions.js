/* ======================= Creator actions inside a campaign (concept page) =======================
   Only what the tickets let an admin do to a creator on a concept: OGBEES-111 (brief, timeline), 112 (product), 114 (branch visit),
   116 (promo code), 119 (video review, remove creator), 123 (publish date), 157 (warning, restriction).
   Account actions (edit, tier, password, suspend, delete) stay on the Creators page. */
CNC_ST.Removed="r";
const TCA_MAX=300, tcaIt=(ic,t,a,h,o={})=>`<button role="menuitem" type="button"${o.d?' class="d"':""} data-tca="${a}"${o.off?" disabled":""}>${I(ic)}<span class="mi">${t}</span>${h?`<em class="mx">${h}</em>`:""}</button>`;
const tcaT=(k,id)=>k.team.find(t=>t.c===id), tcaFirst=c=>esc(c.name.split(" ")[0]);
const tcaLog=(t,x,d)=>{ (t.log=t.log||[]).unshift([x,d||"","20 Dec, now"]); };
const tcaWarned=(k,c)=>PRF_L.some(r=>r.t==="W"&&r.c===c.id&&r.k===k.id&&!r.void);
/* the concept under the page, or under the creator sheet that opened over it */
const tcaK=()=>{ const h=ui.open?(lastList==="cnc-page"?listHash:""):location.hash.slice(1); const k=crSc&&cncOf(crSc.cid); return k&&h.startsWith("concept-"+k.id)?k:null; };
function tcaMenu(k,c,inl){ const t=tcaT(k,c.id); if(!t) return ""; const gone=t.st==="Removed", kind=k.trk&&k.trk.kind, A=a=>`${a}:${k.id}:${c.id}`, g=x=>`<div class="mg" role="presentation">${x}</div>`, rs=dActiveRestr(c), w=tcaWarned(k,c);
  const now=gone?"":(t.brief==="Sent"?tcaIt("document","Send brief",A("brief"),"Sent",{off:1}):tcaIt("document","Send brief",A("brief"),"Not sent"))
    +(kind==="product"&&t.late&&!t.date&&t.step!=="Received"?tcaIt("calendar","Set delivery date",A("date"),"No date yet"):"")
    +(t.issue?tcaIt("box","Replace product",A("replace"),"Problem reported")+tcaIt("circle-check","Proceed as delivered",A("proceed")):"")
    +(t.step==="Overdue"?tcaIt("circle-check","Confirm delivery",A("confirm"),"Overdue")+tcaIt("box","Replace product",A("replace")):"")
    +(kind==="branch"&&!t.arrival?tcaIt("calendar","Assign appointment",A("appt"),t.at?esc(t.at.split(" · ")[0]):"Not booked"):"")
    +(kind==="service"?tcaIt("tag",t.code?"Send new code":"Send promo code",A("code"),t.code?esc(t.code):"Not sent"):"")
    +(t.video==="Accepted"?tcaIt("calendar","Edit publish date",A("pub"),esc(t.pub||"21 Dec")):"");
  return `<div class="pop r mnu${inl?" dpop":" fx"}" ${inl?"":'id="rowPop" '}role="menu" aria-label="Actions for ${esc(c.name)} on ${esc(k.en)}">
  ${g("Follow up")}${tcaIt("square-play","Review video",A("video"),esc(t.video||"Not submitted"))}${tcaIt("clock","Timeline",A("log"))}
  ${now?g("This concept")+now:""}
  ${g("Warnings")}${tcaIt("triangle-alert","Send warning",A("warn"),c.warn?`${c.warn} so far`:"")}${rs?tcaIt("circle-play","Remove restriction",A("free"),"Active"):tcaIt("ban","Send restriction",A("restrict"),w?"":"Needs a warning here",{off:!w})}
  ${gone?"":g("Leave")+tcaIt("user-remove","Remove from concept",A("remove"),"",{d:1})}</div>`; }
{ const base=rowMenu; rowMenu=function(c,inl){ const k=inl==="page"?null:tcaK(); return k&&tcaT(k,c.id)?tcaMenu(k,c,inl):base(c,inl); }; }

/* the same list component: Removed status, half pay for removed creators, and only ticket actions in bulk */
{ const base=cncTeamSc; cncTeamSc=function(k){ const s=base(k), T=new Map(k.team.map(t=>[t.c,t])), cells=s.cells, stp=s.stp, acts=s.acts;
  s.stp=c=>(T.get(c.id)||{}).st==="Removed"?"s-sus":stp(c);
  if(k.team.some(t=>t.st==="Removed")){ s.fs=[...s.fs,["Removed","red"]]; s.tabs=[...s.tabs.slice(0,3),["Removed","Removed",c=>(T.get(c.id)||{}).st==="Removed"],["nobrief","Brief not sent",c=>{ const t=T.get(c.id)||{}; return t.brief==="Not sent"&&t.st!=="Removed"; }]]; }
  s.cells=c=>{ const t=T.get(c.id)||{}; return t.st==="Removed"?cells(c).replace(/<td class="c">(?:(?!<td).)*$/,`<td class="c">${cncLE(t.half)}<small class="ctt-h">Half pay</small></td>`):cells(c); };
  s.acts=()=>acts().split("</button>")[0]+"</button>";
  s.quick=c=>qBtn("square-play","Review video",`data-tca="video:${k.id}:${c.id}"`,{aria:"Review the video of "+esc(c.name)});
  s.card=c=>`<button type="button" class="ib2" data-tca="video:${k.id}:${c.id}" aria-label="Review the video of ${esc(c.name)}" data-tip="Review video">${I("square-play")}</button>`;
  return s; }; }

/* Overview tab: a short read-only summary. Filters, sorting, selection and actions are on the Creators tab. */
const TCM_MAX=5;
function cncTeamMini(k){ crScope(cncTeamSc(k)); /* keeps the creator sheet's menu on this concept */
  const L=k.team.map(t=>({t,c:cOf(t.c)})).filter(x=>x.c), need=({t,c})=>t.st==="Removed"?3:lateOf(c)?0:t.brief==="Not sent"?1:2, n=s=>L.filter(x=>x.t.st===s).length, nb=L.filter(x=>x.t.brief==="Not sent"&&x.t.st!=="Removed").length;
  const sub=[[n("Running"),"running"],[n("Done"),"done"],[n("Removed"),"removed"],[nb,nb===1?"brief not sent":"briefs not sent"]].filter(x=>x[0]).map(x=>x.join(" ")).join(" · "), rows=L.map((x,i)=>({...x,i})).sort((a,b)=>need(a)-need(b)||a.i-b.i).slice(0,TCM_MAX);
  return `<section class="cnc-card cnc-sec tcm">${cncSecH("Creators on this concept",sub,`<a class="cnc-more" href="#concept-${k.id}-creators">${L.length>TCM_MAX?`View all ${L.length} creators`:"View creators"}${I("chevron-right")}</a>`)}
  <ul class="tcm-l">${rows.map(({t,c})=>`<li data-open="${c.id}"><div class="who"><span class="avt">${avatar(c)}${tierB(c.tier)}</span><div class="nm"><button type="button" class="tcm-n" data-open="${c.id}">${esc(c.name)}</button><small>${c.niche?`${c.niche} · ${esc(c.city)}`:""}</small></div></div><span class="tcm-s">${t.st!=="Removed"&&lateOf(c)?`<span class="chip red">Late · Day ${lateOf(c).day}</span>`:""}${t.st!=="Removed"&&t.brief==="Not sent"?`<span class="chip amber">Brief not sent</span>`:""}${cncSt(t.st)}</span></li>`).join("")}</ul></section>`; }

/* ---------- restriction: sent by hand, one at a time ---------- */
{ const base=whOf; whOf=function(c){ const L=base(c); if(c.restrOff) L.filter(x=>x.k==="r"&&x.st==="Active").forEach(x=>{ x.st="Removed"; }); (c.restr||[]).forEach(r=>L.unshift({k:"r",t:"Restriction · can’t apply to projects",b:`Sent from “${esc(r.en)}”.${r.end?" Removed by "+ME+".":""}`,m:`${prfD(ADM_NOW)} · by ${ME}`,st:r.end?"Removed":"Active"})); return L; }; }
const tcaActive=c=>cncAll().flatMap(k=>k.team.filter(t=>t.c===c.id&&t.st==="Running").map(t=>({k,t}))), tcaPend=c=>cncReqAll().filter(r=>r.c===c.id&&cncCanDecide(r));
function tcaOut(k,t,why){ const c=cncCr(t.c); t.st="Removed"; t.half=Math.round(cncPrice(c)/2); t.issue=null; k.att=Math.max(0,k.att-1); tcaLog(t,"Removed from concept",why); for(let i=DF_LATE.length-1;i>=0;i--) if(DF_LATE[i].c===t.c&&DF_LATE[i].k===k.id) DF_LATE.splice(i,1); }

/* ---------- dialogs ---------- */
const tcaFoot=(go,o={})=>`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="submit" class="btn ${o.d?"cnc-dan":"pri"}" value="ok">${go}</button>`;
function tcaDlg(o,fn){ lcDlg({title:o.title,sub:o.sub,body:o.body,foot:tcaFoot(o.go,o)}); const f=$("#ylf"); let done=false; f.onsubmit=e=>{ if(e.submitter&&e.submitter.value!=="ok") return; e.preventDefault(); if(done||fn(f)===false) return; done=true; M.close(); render(true); }; const a=f.querySelector("textarea,input"); a&&a.focus(); }
const tcaDay=s=>new Date(s+"T00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"});
const tcaDate=(name,label,val)=>`<label class="ylfl"><span>${label} *</span><input type="date" class="ylin2" name="${name}" value="${val}" min="2026-12-20" required></label>`;
const TCA={
  video:(k,t)=>cncOpenSheet({k:"vid",cid:k.id,c:t.c},`[data-rowmenu="${t.c}"]`),
  log:(k,t)=>cncOpenSheet({k:"tca",cid:k.id,c:t.c},`[data-rowmenu="${t.c}"]`),
  brief:(k,t,c)=>{ tcaLog(t,"Brief sent"); cncTeamBrief([c]); },
  date:(k,t,c)=>tcaNewDate(k,t,c,`Set a delivery date for ${esc(c.name)}`,`${tcaFirst(c)} joined after the shared window was set. Nobody else’s date changes.`,"Save Date",d=>{ tcaLog(t,"Delivery date set",d); yToast("ok","Delivery date saved",`${c.name}: ${d}`); }),
  replace:(k,t,c)=>tcaNewDate(k,t,c,`Replace the product for ${esc(c.name)}?`,`${t.issue?`“${esc(t.issue)}” `:""}Set a new delivery date for ${tcaFirst(c)} only.`,"Replace Product",d=>{ t.issue=null; t.step="Waiting to resend"; tcaLog(t,"Product replaced","New delivery "+d); yToast("ok","New delivery date set",`${c.name} is now waiting for the new product.`); }),
  proceed:(k,t,c)=>tcaDlg({title:`Proceed with the product as delivered?`,sub:`${esc(c.name)} reported: “${esc(t.issue)}”`,body:lcTa("note","Note to the creator","",1,"Explain why they can film with it as it is"),go:"Approve"},f=>{ if(!lcReqd(f,"note","Add a note explaining the decision before approving.")) return false; tcaLog(t,"Proceed as delivered",f.elements.note.value.trim()); t.issue=null; t.step="Received"; yToast("ok","Approved as delivered",`${c.name} sees your note in the app.`); }),
  confirm:(k,t,c)=>tcaDlg({title:`Confirm the delivery for ${esc(c.name)}?`,sub:"Use this after you checked by phone that the product arrived.",body:lcInfo(t.brief==="Sent"?"Their bonus and deduction days start now.":"Their bonus and deduction days start once the brief is sent."),go:"Confirm Delivery"},()=>{ t.step="Received"; tcaLog(t,"Delivery confirmed by the team"); yToast("ok","Delivery confirmed",`${c.name} can film now.`); }),
  appt:(k,t,c)=>{ const S=k.trk.slots.filter(s=>s[3]!=="Full");
    if(!S.length){ yToast("warn","No free appointments","Add an appointment in Concept tracking first."); return; }
    tcaDlg({title:`Assign an appointment to ${esc(c.name)}`,sub:t.at?`Now: ${esc(t.branch)} · ${esc(t.at)}`:"Nothing booked yet",body:`<fieldset class="ylfs"><legend>Free appointments</legend>${S.map((s,i)=>lcRadio("slot",k.trk.slots.indexOf(s),`${esc(s[1])} · ${esc(s[2])}`,esc(s[0]),!i,esc(s[3]))).join("")}</fieldset>`,go:"Assign"},f=>{ const s=k.trk.slots[+f.elements.slot.value], m=/^(\d+) of (\d+)/.exec(s[3]); t.branch=s[0]; t.at=`${s[1]} · ${s[2].split(" ")[0]}`; t.attend="Yes"; if(m) s[3]=+m[1]>1?`${m[1]-1} of ${m[2]} free`:"Full"; tcaLog(t,"Appointment assigned",`${t.branch} · ${t.at}`); yToast("ok","Appointment assigned",`${c.name}: ${t.branch} · ${t.at}`); }); },
  code:(k,t,c)=>tcaDlg({title:`${t.code?"Send a new code":"Send a promo code"} to ${esc(c.name)}`,sub:t.code?`This replaces ${esc(t.code)} for ${tcaFirst(c)} only. Their days keep counting.`:"Only this creator gets it.",body:`<label class="ylfl"><span>Promo code *</span><input class="ylin2" name="code" maxlength="20" autocomplete="off" placeholder="e.g. GLOW15"><em class="ylerr" hidden></em></label>`,go:"Send Code"},f=>{ if(!lcReqd(f,"code","Enter a promo code to send.")) return false; t.code=f.elements.code.value.trim().toUpperCase(); t.codeAt="20 Dec"; if(t.used==null) t.used=0; tcaLog(t,`Promo code ${t.code} sent`); yToast("ok","Promo code sent",`${t.code} sent to ${c.name}.`); }),
  pub:(k,t,c)=>tcaDlg({title:`Edit the publish date for ${esc(c.name)}`,sub:`Now ${esc(t.pub||"21 Dec")}. ${tcaFirst(c)} is told about the new date.`,body:tcaDate("d","Publish date",t.pubIso||"2026-12-21"),go:"Save Date"},f=>{ t.pubIso=f.elements.d.value; if(!t.pubIso||t.pubIso<"2026-12-20") return false; t.pub=tcaDay(t.pubIso); tcaLog(t,"Publish date changed",t.pub); yToast("ok","Publish date saved",`${c.name}: ${t.pub}`); }),
  warn:(k,t,c)=>{ const l=DF_LATE.find(r=>r.c===c.id&&r.k===k.id); dfWarnDlg({c:c.id,k:k.id,day:l&&l.day,why:l?"Missed delivery deadline":"Sent by the team"}); },
  restrict:(k,t,c)=>{ const A=tcaActive(c), P=tcaPend(c).length;
    tcaDlg({title:`Send a restriction to ${esc(c.name)}?`,sub:"They leave every active campaign below and can’t apply to any campaign until you remove the restriction. Campaigns they leave aren’t restored.",
      body:`<div class="tca-l"><h3>Active campaigns</h3>${A.length?`<ul>${A.map(x=>`<li><b>${esc(cncCamp(x.k.camp).name)}</b><small>${esc(x.k.en)} · ${esc(x.k.type)}</small></li>`).join("")}</ul>`:`<p>${esc(c.name)} is not in any active campaign.</p>`}<p>${cncPl(P,"pending application")} will be rejected.</p></div>`,go:"Send Restriction",d:1},
      ()=>{ const L=tcaActive(c), Q=tcaPend(c); L.forEach(x=>tcaOut(x.k,x.t,"Restriction sent")); Q.forEach(r=>{ r.st="Admin rejected"; r.link="—"; }); c.restrOff=false; (c.restr=c.restr||[]).push({en:k.en}); yToast("ok","Restriction sent",`${c.name} was removed from ${cncPl(L.length,"active campaign")} and ${cncPl(Q.length,"pending application")} ${Q.length===1?"was":"were"} rejected.`); }); },
  free:(k,t,c)=>{ c.restrOff=true; (c.restr||[]).forEach(r=>{ r.end=1; }); tcaLog(t,"Restriction removed"); yToast("ok",`Restriction removed from ${c.name}`,"They can apply to campaigns again."); render(true); },
  remove:(k,t,c)=>tcaDlg({title:`Remove ${esc(c.name)} from this concept?`,sub:`“${esc(k.en)}” only. Their account and other campaigns stay as they are.`,body:lcTa("why","Reason","",1,"Only your team sees this")+lcInfo(`${tcaFirst(c)} is told they were removed and gets ${cncLE(Math.round(cncPrice(c)/2))}, half of their money to take.`),go:"Remove Creator",d:1},f=>{ if(!lcReqd(f,"why","A reason is required to remove this creator.")) return false; tcaOut(k,t,f.elements.why.value.trim()); k.act.unshift([c.name,"was removed from the concept","Just now"]); ui.sel.delete(c.id); yToast("ok",`${c.name} removed from the concept`,`${cncLE(t.half)} stays due to them.`); })
};
function tcaNewDate(k,t,c,title,sub,go,fn){ tcaDlg({title,sub,body:`<div class="tca-2">${tcaDate("a","From","2026-12-21")}${tcaDate("b","To","2026-12-23")}</div><em class="ylerr" id="tcaE" hidden>The end date must be on or after the start date.</em>`,go},f=>{ const a=f.elements.a.value, b=f.elements.b.value; if(!a||!b||a<"2026-12-20"||b<a){ $("#tcaE",M).hidden=false; f.elements.b.focus(); return false; } t.date=`${tcaDay(a)} → ${tcaDay(b)}`; fn(t.date); }); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-tca]"); if(!b||b.disabled) return; e.stopPropagation(); const [a,kid,cid]=b.dataset.tca.split(":"), k=cncOf(kid), t=k&&tcaT(k,cid); if(!t) return; const go=()=>TCA[a](k,t,cncCr(cid));
  ui.pop=null; $("#toast").hidden=true; /* an older message must not cover the new sheet's buttons */ if(ui.open&&(a==="video"||a==="log")){ location.hash=listHash; setTimeout(go,40); return; } render(true); go(); },true);

/* ---------- delivery address on product concepts (OGBEES-112): given in the app when applying, or picked when the team attaches the creator (251).
   Kept with the application, so later changes to the saved addresses don't change it. Sample addresses only. ---------- */
const TCA_ADR=[["Road 9","Building 22","4","12","Next to the pharmacy"],["North 90 St","Building 7","2","5",""],["Mosaddak St","Building 31","6","14","Ring the second bell"],["El Hegaz St","Building 48","1","3","Above the bookshop"],["14 May St","Building 10","5","9",""],["Central Axis","Building 3","3","8","Gate 1"]];
function tcaAddr(k,t){ if(k.type!=="Product") return null; if(t.addr) return t.addr;
  const L=ADDR[t.c]||(ADDR[t.c]=[]); if(!L.length){ const n=[...t.c].reduce((n,x)=>n*31+x.charCodeAt(0)>>>0,7), own=(cncCr(t.c).city||"Cairo").split(",")[0], near=CITIES.filter(x=>x.endsWith(", "+own)), city=near.length?near[n%near.length]:own, [street,bld,floor,flat,det]=TCA_ADR[n%TCA_ADR.length]; L.push({city,street,bld,floor,flat,det}); }
  return t.addr={label:"Home",...L[0]}; }
cncAll().forEach(k=>k.team.forEach(t=>tcaAddr(k,t)));
const tcaAddrL=a=>[[a.street,a.bld].filter(Boolean).join(", "),[a.floor&&"Floor "+a.floor,a.flat&&"Flat "+a.flat].filter(Boolean).join(", "),a.city,a.det].filter(Boolean);
const tcaCopy=(v,l,aria)=>`<button type="button" class="tca-cp" data-tca-cp="${esc(v)}"${aria?` aria-label="${aria}"`:""}>${I("cnc-copy")}<span aria-live="polite">${l}</span></button>`;
const tcaAddrCp=(c,ad)=>tcaCopy([c.name,c.phone,...tcaAddrL(ad)].filter(Boolean).join("\n"),"Copy address");
/* says "Copied" on the button itself, so no message covers the sheet */
document.addEventListener("click",e=>{ const b=e.target.closest("[data-tca-cp]"); if(!b) return; const s=b.querySelector("span"), l=b.dataset.l||(b.dataset.l=s.textContent), say=(x,on)=>{ s.textContent=x; b.classList.toggle("on",on); clearTimeout(b._t); b._t=setTimeout(()=>{ s.textContent=l; b.classList.remove("on"); },2000); };
  (navigator.clipboard?navigator.clipboard.writeText(b.dataset.tcaCp):Promise.reject()).then(()=>say("Copied",true),()=>say("Couldn\u2019t copy",false)); });

/* ---------- who this creator is and where they stand on this concept ---------- */
function tcaSum(k,t,c){ const kind=k.trk&&k.trk.kind, l=t.st!=="Removed"&&lateOf(c), gone=t.st==="Removed", ad=tcaAddr(k,t), v=t.video||"Not submitted", row=(a,b,x)=>`<div><dt>${a}</dt><dd${x?` class="${x}"`:""}>${b}</dd></div>`;
  const step=k.type==="Product"?row("Delivery",esc(t.step==="Received"?"Received":t.issue?"Problem reported":t.step==="Overdue"||t.step==="Waiting to resend"?t.step:t.late&&!t.date?"No date yet":"Expected "+(t.date||(k.trk&&k.trk.window)||"soon")),t.step==="Received"?"cnc-gr":t.issue||t.step==="Overdue"?"cnc-rd":t.late&&!t.date?"cnc-am":"")
    :kind==="branch"||k.type==="Branch visit"?row("Appointment",t.at?`${esc(t.branch)} · ${esc(t.at)}`:"Not booked",t.at?"":"cnc-am")
    :row("Promo code",t.code?`${esc(t.code)} · used ${cncPl(t.used||0,"time")}`:"Not sent",t.code?"":"cnc-am");
  return `<section class="tca-sum" aria-label="Creator summary"><div class="who"><span class="avt">${avatar(c)}${tierB(c.tier)}</span><div class="nm"><b>${esc(c.name)}</b><small>${[c.niche,c.city].filter(Boolean).map(esc).join(" · ")||"No details yet"}</small></div><span class="tca-st">${l?`<span class="chip red">Late · Day ${l.day}</span>`:""}${cncSt(t.st)}</span></div>
  <dl class="cnc-kv sm">${c.phone?row("Phone",`${esc(c.phone)}${tcaCopy(c.phone,"Copy","Copy phone number")}`,"tca-ph"):""}${ad?row("Address",`${tcaAddrL(ad).map(x=>`<span>${esc(x)}</span>`).join("")}${tcaAddrCp(c,ad)}`,"tca-da"):""}${row("Tier",`Tier ${c.tier}`)}${row(gone?"Half pay":"Money to take",cncLE(gone?t.half:cncPrice(c)))}${row("Brief",t.brief==="Sent"?"Sent"+(t.briefAt?" · "+esc(t.briefAt):""):"Not sent",t.brief==="Sent"?"":"cnc-am")}${step}${row("Video",v==="In review"?"Waiting for your review":esc(v),v==="In review"?"cnc-am":v==="Accepted"?"cnc-gr":v==="Changes requested"?"cnc-rd":"")}${c.warn?row("Warnings",c.warn):""}</dl>
  ${cOf(c.id)?`<a class="btn out tca-pf" href="#profile-${c.id}">Open Full Profile</a>`:""}</section>`; }

/* ---------- timeline of one creator on one concept (read only) ---------- */
function tcaLogHtml(k,t,c){ const L=[...(t.log||[])], has=x=>L.some(l=>l[0].startsWith(x));
  if(t.video&&t.video!=="Not submitted") L.push([t.video==="Accepted"?"Video accepted":t.video==="Changes requested"?"Changes requested":"Video submitted",t.video==="In review"?"Waiting for your review":t.note||"",""]);
  if(t.issue) L.push(["Problem reported",t.issue,""]); if(t.arrival) L.push([t.arrival,t.branch,t.at]); else if(t.at&&!has("Appointment")) L.push(["Appointment booked",t.branch,t.at]);
  if(t.step==="Received"&&!has("Delivery confirmed")&&!has("Proceed")) L.push(["Product received",k.trk.window||"",""]);
  if(t.code&&!has("Promo code")) L.push([`Promo code ${t.code} sent`,"By "+ME,t.codeAt]); if(t.brief==="Sent"&&!has("Brief sent")) L.push(["Brief sent",t.file||"",t.briefAt||""]); const by=t.how.startsWith("Added"), ad=tcaAddr(k,t); L.push([by?"Added to the concept":"Application accepted","By "+ME,t.how.replace(/^(Accepted|Added by AM) ?/,"")]);
  if(ad) L.push([by?"Delivery address chosen":"Applied with a delivery address",by?"Picked when they were added":"Sent from the app","",ad]); else if(!by) L.push(["Applied","Sent from the app",""]);
  return `<div class="tl tca-tl">${L.map(([a,b,d,ad])=>`<div><span><b>${esc(a)}</b>${b?`<small>${esc(b)}</small>`:""}${d?`<small>${esc(d)}</small>`:""}${ad?`<span class="tca-ad"><b>${esc(ad.label)}</b>${tcaAddrL(ad).map(x=>`<span>${esc(x)}</span>`).join("")}${tcaAddrCp(c,ad)}</span>`:""}</span></div>`).join("")}</div><p class="note">${ad?"Sample timeline and address.":"Sample timeline."}</p>`; }
{ const base=cncSheet; cncSheet=function(){ const s=CNC.sheet; if(!s||s.k!=="tca") return base().replace(/<button type="button" class="cnc-more" data-toast="Timeline of[^>]*>/,()=>`<button type="button" class="cnc-more" data-tca="log:${s.cid}:${s.c}">`);
  const k=cncOf(s.cid), t=k&&tcaT(k,s.c); if(!t) return ""; const c=cncCr(t.c);
  return `<div class="cnc-scrim" data-cnc-shclose></div><aside class="cnc-sheet" role="dialog" aria-modal="true" aria-labelledby="cncShT"><header class="cnc-shh"><h2 id="cncShT" tabindex="-1">Creator timeline</h2><button type="button" class="cnc-x" data-cnc-shclose aria-label="Close">${I("x")}</button></header><div class="cnc-shb"><p class="cnc-mut2">${esc(k.en)}</p>${tcaSum(k,t,c)}<h3 class="shc-t">Timeline</h3>${tcaLogHtml(k,t,c)}</div><footer class="cnc-shf"><button type="button" class="btn sec" data-cnc-shclose>Close</button><button type="button" class="btn pri" data-tca="video:${k.id}:${c.id}">Review Video</button></footer></aside>`; }; }

/* Sample data: one delivery problem and one overdue delivery, so those actions can be tried. Rows listed on the dashboard are left alone. */
{ const used=new Set([...DF_LATE,...DF_REV].map(r=>r.k+r.c)), free=k=>k.team.filter(t=>t.st==="Running"&&t.video==="In review"&&!used.has(k.id+t.c)), k=CNC_MORE.find(k=>k.status==="Published"&&k.trk&&k.trk.kind==="product"&&k.team.length<=10&&free(k).length>1);
  if(k){ const [a,b]=free(k); a.video=b.video="Not submitted"; a.issue="The box arrived open and one item is broken."; a.step="Problem reported"; b.step="Overdue"; k.trk.problems=1; } }
