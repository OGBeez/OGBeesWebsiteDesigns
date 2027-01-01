/* =====================================================================
   65 · Dashboard sheet (prefix ds)
   Every click on the dashboard opens here, over the page: a main number, a list
   behind a link, or one record. The sheet shows the details and the quick
   actions the role may use, and it has a Back button. Ctrl or ⌘ + click still opens
   the page itself. A photo shows only where there is a video to look at; people
   show their picture and campaigns their brand logo. Records show only to roles that may open them. No money amounts.
   ===================================================================== */
/* st: what is open, oldest first · note: the action that waits for a comment · done: reminders already sent */
const DSV={st:[],note:null,txt:"",bad:false,done:new Set(),from:""};
const dsCan=p=>!dfPerm()||dfPerm().has(p), BC="Brands & campaigns/";
const dsMay={vid:()=>dsCan(BC+"Campaigns/Edit")||drMe().role==="Video reviewer",camp:()=>dsCan(BC+"Campaigns/Edit"),cr:()=>dsCan("Creators/Creators/Edit"),sreq:()=>dsCan("Creators/Status requests/Approve"),app:()=>dsCan(BC+"Concept applications/Edit"),conc:()=>dsCan(BC+"Concepts/Edit"),del:()=>dsCan("Creators/Account deletion requests/Delete")};
/* a button: [label, action, look, already done] */
const dsB=([l,a,t,done])=>`<button type="button" class="sb ${t||"s"} sm" data-dsa="${esc(a)}"${done?" disabled":""}>${done?I("check")+esc(done):l}</button>`;
const dsNudge=(a,l)=>[l||"Nudge",a,"s",DSV.done.has(a)?"Nudged":""];

/* ---------- one record as a card (with a photo) or a row ---------- */
const DSR={
  camp:c=>({go:`campaign-${c.id}-overview`,lg:br2Logo(dfBr(c)),n:c.en.t,s:dfBr(c).name,b:c.status==="Published"&&c.noUpd>=10?["a",`Stuck ${c.noUpd} days`]:c.status==="Draft"?["n","Draft"]:null,p:c.status==="Draft"?null:[c.del,c.total,"videos delivered"],
    acts:!dsMay.camp()?[]:c.status==="Draft"?[cmpConcepts(c).some(k=>k.status==="Published")?["Publish","pub:"+c.id,"p"]:["Add a concept","addc:"+c.id]]:[]}),
  vid:r=>({go:"video-review-"+r.n,img:A("ugc-"+((dfCr(r).ugc||[])[0]||"serum")),av:avatar(dfCr(r)),n:dfCr(r).name,s:dfC(r).en.t,b:[r.w>=3?"a":"n",r.w?`Waiting ${lxN(r.w,"day")}`:"Today"],acts:dsMay.vid()?[["Ask for changes","chg:"+r.n],["Accept","ok:"+r.n,"p"]]:[]}),
  late:r=>({go:"profile-"+r.c,av:avatar(dfCr(r)),n:dfCr(r).name,s:`${dfC(r).en.t} · ${r.up?`${r.up} of ${r.of} uploaded`:"no video yet"}`,b:[dfWarn(r)?"r":"a","Day "+r.day],acts:dsMay.cr()?[dsNudge("late:"+r.n)]:[]}),
  cre:c=>({go:"profile-"+c.id,av:avatar(c),n:c.name,s:c.city,b:["n","Tier "+c.tier]}),
  conc:k=>{ const c=cmpAll().find(x=>x.id===k.camp); return {go:"concept-"+k.id,lg:c?br2Logo(dfBr(c)):"",n:k.en,s:c?c.en.t:"",b:k.slots>k.att&&k.status==="Published"?["n",`${k.slots-k.att} free slots`]:null,p:k.slots?[k.att,k.slots,"creators"]:null}; },
  brand:b=>{ const n=dfPub().filter(c=>c.brandId===b.id).length; return {go:"brand-"+b.id,lg:br2Logo(b),n:b.name,s:b.ind||b.cat||"",b:n?["g",`${n} running`]:["n","Nothing running"],acts:!n&&dsCan(BC+"Campaigns/Create")?[["New campaign","go:"+br2NewCmpHash(b)]]:[]}; },
  sreq:r=>({go:"dsr-"+r.id,av:avatar(rc(r)),n:`${verb(r)} ${rc(r).name}`,s:r.reason,b:[r.urgent?"r":"n","Auto-approves "+r.left],acts:dsMay.sreq()?[["Reject","sno:"+r.id],["Approve","sok:"+r.id,"p"]]:[]}),
  app:r=>{ const k=cncOf(r.concept)||{}; return {go:"dsa-"+r.id,av:avatar(cncCr(r.c)),n:cncCr(r.c).name,s:`${k.en||"—"} · applied ${r.ago||r.at}`,b:r.st==="Backup"?["a","Backup"]:null,acts:dsMay.app()?[["Reject","ano:"+r.id],["Accept","aok:"+r.id,"p"]]:[]}; },
  list:x=>({go:"creator-list-"+x.id,ic:"clipboard-check",n:x.name,s:`${x.got} of ${x.need} creators · asked by ${x.by}`,b:[x.week?"a":"n","Due "+x.due],acts:!dsMay.camp()?[]:x.st==="New"?[["Start","start:"+x.id,"p"]]:x.st==="In progress"?[["Mark as sent","listsent:"+x.id,"p"]]:[]}),
  del:x=>({go:"deletion-"+x.id,av:admAv(x.name),n:x.name,s:x.why.join(", "),b:[ADM_DS[x.st],x.st],acts:[]}),
  adm:x=>({go:"admin-"+x.id,av:admAv(x.name,1),n:x.name,s:x.role||"No role yet",b:["n",x.st==="Invited"?"Invited":admSeen(x)]}),
  log:x=>({go:"activity-"+x.n,av:admAv(x.who),n:x.who,s:`${x.ev} ${x.s1}`,b:["n",admAgo(x.ts)]}),
  set:(k,x)=>({go:`${SET[k].one}-${x.id}`,...(x.img&&k==="countries"?{av:setImg(SET[k].pic(x))}:{ic:SET[k].ic}),n:x.name,s:dsTxt(x.ans||x.desc||"").slice(0,90)||x.ar,sw:x.fixed?null:[k,x.id,x.on!==false]}) };
const dsTxt=h=>{ const e=document.createElement("div"); e.innerHTML=String(h).replace(/<\/(h2|p|li)>/g,". "); return e.textContent.replace(/\.\. /g,". ").trim(); };
function dsItem(x){ const key=(x.acts||[]).map(a=>a[1]).find(a=>a===DSV.note), ac=(x.acts||[]).length?`<span class="qa">${x.acts.map(dsB).join("")}</span>`:"", bd=x.b?`<em class="${x.b[0]}">${esc(x.b[1])}</em>`:"", tag=x.go?["a",` href="#${x.go}" data-dsg="${x.go}"`]:["div",""];
  return `<li><${tag[0]}${tag[1]}>${x.img?`<span class="ph"><img src="${x.img}" alt="" loading="lazy">${bd}</span>`:""}<span class="w">${x.lg||x.av||(x.ic?`<i class="gi">${I(x.ic)}</i>`:"")}<span class="tx"><b>${esc(x.n)}</b><small>${esc(x.s)}</small></span>${x.img?"":bd}</span>${x.p?`<span class="pr"><span class="tr"><i class="brand" style="width:${dfPc(x.p[0],x.p[1])}%"></i></span><small>${x.p[0]} of ${x.p[1]} ${x.p[2]}</small></span>`:""}</${tag[0]}>${x.sw?`<span class="qa">${dsSw(x.sw,x.n)}</span>`:ac}${key?dsNote(key):""}</li>`; }
const dsSw=([k,id,on],n)=>`<label class="br2tg"><input type="checkbox" role="switch" data-dst="${k}|${id}" aria-label="${esc(n)} is active"${on?" checked":""}${dsCan(FS_ACC[k]+"/Edit")?"":" disabled"}><span class="br2sw" aria-hidden="true"></span></label>`;
/* a comment the creator or the requester will read; the action waits for it */
const DS_NOTE={chg:["Note to the creator","e.g. Please show the label for 2 seconds at the start","Send"],sno:["Comment for the requester","Why is this request rejected?","Reject request"],ano:["Comment for the creator","Why isn’t this a match?","Reject application"]};
function dsNote(a){ const n=DS_NOTE[a.split(":")[0]]; return `<form class="ds-n" data-dsn="${esc(a)}" novalidate><label for="dsN">${n[0]} <span>(required)</span></label><textarea id="dsN" rows="2" placeholder="${n[1]}"${DSV.bad?' aria-invalid="true" aria-describedby="dsNe"':""}>${esc(DSV.txt)}</textarea>${DSV.bad?`<small id="dsNe">Write a short comment first.</small>`:""}<span><button type="button" class="sb s sm" data-dsa="nonote">Cancel</button><button type="submit" class="sb p sm">${n[2]}</button></span></form>`; }

const dsDay=n=>`${drN1(n)} days`, dsRun=D=>D.p.k==="custom"?"Selected dates":D.p.label;
const dsStageRows=D=>{ const S=dfStage(); return [["Bonus",D.bon,"brand","",S.b],["Neutral",D.neu,"teal","",S.n],["Deduction",D.ded,"amber",["cr","#late-creators-deduction"],S.d],["Warning",D.warn,"red2",["cr","#late-creators-warning"],S.w]]; };
const dsStepRows=D=>drSteps(D).map((s,i)=>i===1?[...s,["camp","#videos-to-review"]]:s);
const dsPick={
  camps:(t,f)=>D=>({k:"camp",t,l:(D.empty?[]:f(D).slice(0,6)).map(DSR.camp)}),
  late:D=>({k:"cr",t:"Late creators",l:dsLate(D).slice(0,6).map(DSR.late)}),
  rev:D=>({k:"camp",t:"Waiting the longest",l:dsRev(D).slice(0,6).map(DSR.vid)}),
  conc:D=>({k:"conc",t:"Published concepts",l:(D.empty?[]:cncAll()).filter(k=>k.status==="Published"&&k.slots).slice(0,6).map(DSR.conc)}),
  cre:(t,f)=>D=>({k:"cr",t,l:(D.empty?[]:crAll()).filter(c=>c.status==="Active"&&f(c)).slice(0,6).map(DSR.cre)}),
  brands:(t,f)=>D=>({k:"brand",t,l:(D.empty?[]:OB_BRANDS).filter(b=>f(b,D)).slice(0,8).map(DSR.brand)}) };
const dsLate=D=>(D.empty?[]:[...dfLate()]).sort((a,b)=>b.day-a.day), dsRev=D=>(D.empty?[]:[...dfRev()]).sort((a,b)=>b.w-a.w), dsNew=(b,D)=>{ const t=new Date(b.added); return t>=D.p.s&&t<=db2D(D.p.e.getFullYear(),D.p.e.getMonth(),D.p.e.getDate()+1); };
const dsCampF=D=>[[dsRun(D),`${D.done} completed`],["Average duration",lxN(D.dur,"day")],["All campaigns so far",fmt(D.all)]], dsVidF=D=>[["Still to deliver",lxN(D.need-D.del,"video")],["Average delivery",dsDay(D.avg)],["Delivered on time",`${D.ont}% ${D.inP}`]];
const dsBrF=D=>[["All brands",fmt(D.brN)],["Agencies",fmt(D.brAg)],[dsRun(D),`${D.brNew} new`]], dsLeft=dsPick.camps("Most videos still to deliver",()=>dfPub().sort((a,b)=>(b.total-b.del)-(a.total-a.del)));
const DS={
  act:{to:["camp","#campaigns","View campaigns"],two:["camp","#campaigns-stuck","See stuck ones"],cap:"Active campaigns, last 6 months",ch:D=>drLine(D.actTr,"Active campaigns, last 6 months",1),rows:D=>[["In progress",D.act-D.stuck.length,"brand"],["Stuck",D.stuck.length,"amber",["camp","#campaigns-stuck"],"no update for 10 days"]],f:dsCampF,l:dsPick.camps("Running campaigns",D=>[...D.stuck,...dfPub().filter(c=>c.noUpd<10).sort((a,b)=>b.ts-a.ts)])},
  done:{to:["camp","#campaigns","View campaigns"],cap:"All campaigns by status",rows:D=>{ const n=s=>D.empty?0:cmpAll().filter(c=>c.status===s&&!c.deleted).length; return [["Completed",D.doneAll,"brand"],["Active",D.act,"teal"],["Draft",n("Draft"),"rest"],["Canceled",n("Canceled"),"grey"]]; },f:dsCampF,l:dsPick.camps("Completed most recently",()=>cmpAll().filter(c=>c.status==="Completed"&&!c.deleted).sort((a,b)=>b.ts-a.ts))},
  del:{to:["camp","#campaigns","View campaigns"],cap:"Where the videos are now",rows:dsStepRows,f:dsVidF,l:dsLeft},
  cl:{to:["camp","#campaigns","View campaigns"],cap:"Where the videos are now",rows:dsStepRows,f:dsVidF,l:dsLeft},
  rev:{to:["camp","#videos-to-review","Review videos"],cap:"Where the videos are now",rows:dsStepRows,f:dsVidF,l:dsPick.rev},
  ont:{to:["cr","#late-creators","See late creators"],cap:D=>`Deliveries ${D.inP}`,rows:D=>[["On time",D.on,"brand"],["Late",D.deliv-D.on,"amber"]],f:D=>[["Deliveries",`${fmt(D.deliv)} ${D.inP}`],["Average delivery",dsDay(D.avg)],["Late right now",lxN(D.late,"creator")]],l:dsPick.late},
  avg:{to:["cr","#late-creators","See late creators"],cap:"Creators by delivery stage",rows:dsStageRows,f:D=>[["Deliveries",`${fmt(D.deliv)} ${D.inP}`],["Delivered on time",D.ont+"%"],["Late right now",lxN(D.late,"creator")]],l:dsPick.late},
  run:{to:["cr","#creators","View creators"],two:["cr","#late-creators","See late ones"],cap:"Creators by delivery stage",ch:D=>drStg(D),rows:null,f:D=>[["Working now",`${fmt(D.run)} of ${fmt(D.accN)} accepted`],["Late",lxN(D.late,"creator")],["By tier",D.runT.map((n,i)=>`Tier ${i+1}: ${n}`).join(", ")]],l:dsPick.late},
  pub:{to:["conc","#concepts","View concepts"],cap:"All concepts by status",rows:D=>D.ks.map((k,i)=>[k[0],k[1],["amber","brand","teal","grey"][i]]),f:D=>[["Concepts per campaign",drN1(D.per)],["Videos needed",fmt(D.vids)],[dsRun(D),`${D.kP[1]} published`]],l:dsPick.conc},
  acc:{to:["cr","#creators","View creators"],cap:"Accepted creators by tier",rows:D=>D.tier.map(([t,n],i)=>["Tier "+t,n,["brand","teal","aqua"][i],["tier",`#creators-tier-${t}-accepted`],`${tiers[i].min}–${tiers[i].max} concepts`]),f:D=>[["All creators",fmt(D.crN)],[dsRun(D),`${fmt(D.sign)} joined`],["Average AM rating",`${db2N(D.rate)} of 5`]],l:dsPick.cre("Accepted creators",()=>1)},
  brRun:{to:["brand","#brands","View brands"],cap:"Brands right now",rows:D=>[["With a running campaign",D.brRun,"brand"],["Nothing running",D.brN-D.brRun,"rest"]],f:dsBrF,l:dsPick.brands("All brands",()=>1)},
  brRet:{to:["brand","#brands","View brands"],cap:"Brands by number of campaigns",rows:D=>[["2 campaigns or more",D.brRet,"brand"],["Fewer",D.brN-D.brRet,"rest"]],f:dsBrF,l:dsPick.brands("Returning brands",b=>cmpAll().filter(c=>!c.deleted&&c.brandId===b.id&&c.status!=="Draft").length>1)},
  brNew:{to:["brand","#brands","View brands"],cap:"All brands, last 6 months",ch:D=>drLine(D.brTr,"All brands, last 6 months",1),rows:D=>[["New",D.brNew,"teal"],["Joined before",D.brN-D.brNew,"rest"]],f:dsBrF,l:dsPick.brands("New brands",dsNew)} };
DS.late={...DS.run,to:["cr","#late-creators","See late creators"],two:null}; DS.bon={...DS.run,two:null}; DS.mv={...DS.acc,l:dsPick.cre("Creators in Tier 2 or 3",c=>c.tier>1)};

/* ---------- lists behind the links and the “Needs you” items ---------- */
function dsList(h,need,D){ const me=drMe().name, E=D.empty, mine=l=>/^my/.test(need||"")?l.filter(x=>x.am===me):l, L=(perm,ic,t,sub,items,to,all)=>({perm,ic,t,sub,items,to,all}), cs=E?[]:cmpAll().filter(c=>!c.deleted), S=dfStage(); let m;
  const camps=(t,sub,l,to)=>L("camp","cmp-cal",t,sub,l.map(DSR.camp),to);
  if(h==="campaigns-stuck"){ const l=mine(E?[]:D.stuck); return camps("Stuck campaigns","No update for 10 days or more",l,"Open all stuck campaigns"); }
  if(h==="campaigns-draft") return camps("Draft campaigns","A campaign goes live once one of its concepts is published",cs.filter(c=>c.status==="Draft"),"Open all drafts");
  if(h==="campaigns") return camps("Active campaigns",`${D.act-D.stuck.length} moving · ${D.stuck.length} stuck`,[...D.stuck,...(E?[]:dfPub()).filter(c=>c.noUpd<10).sort((a,b)=>b.ts-a.ts)],"Open the campaigns page");
  if(m=h.match(/^late-creators(-deduction|-warning)?$/)){ const l=mine(dsLate(D)).filter(r=>!m[1]||dfWarn(r)===(m[1]==="-warning")); return L("cr","clock",m[1]?`Creators in ${m[1]==="-warning"?"Warning":"Deduction"}`:"Late creators",m[1]?(m[1]==="-warning"?S.w:S.d)+" of their delivery window":`Deduction is ${S.d}, Warning is ${S.w}`,l.map(DSR.late),"Open the late creators page",dsMay.cr()&&l.length>1&&[`Nudge all ${l.length}`,l.map(r=>"late:"+r.n)]); }
  if(h==="videos-to-review"){ const l=mine(dsRev(D)).filter(r=>need!=="rev3"||r.w>=3); return L("camp","square-play",need==="rev3"?"Videos waiting 3 days or more":"Videos to review","The longest wait comes first",l.map(DSR.vid),"Open the review page"); }
  if(h==="status-requests") return L("sreq","shield-tick","Status requests","Each one approves itself when its time is up",(E?[]:R.filter(r=>r.status==="Pending"&&!r.mine)).map(DSR.sreq),"Open the requests page");
  if(h==="concept-requests-waiting") return L("apps","clipboard-check","Applications to answer","Creators who want to join a concept",(E?[]:cncReqAll().filter(r=>r.st==="Applicant")).map(DSR.app),"Open the applications page");
  if(h==="concepts") return L("conc","cmp-cal","Published concepts",`${fmt(D.vids)} videos needed`,(E?[]:cncAll().filter(k=>k.status==="Published")).map(DSR.conc),"Open the concepts page");
  if(h==="brands"){ const run=b=>dfPub().some(c=>c.brandId===b.id), A1=E?[]:OB_BRANDS, l=need==="idle"?A1.filter(b=>!run(b)):need==="brNew"?A1.filter(b=>dsNew(b,D)):A1; return L("brand","shop",need==="idle"?"Brands with nothing running":need==="brNew"?"New brands":"Brands",need==="brNew"?`Joined ${D.inP}`:`${D.brRun} of ${D.brN} have a running campaign`,l.map(DSR.brand),"Open the brands page"); }
  if(m=h.match(/^creators(?:-tier-(\d)-accepted)?$/)){ const l=E?[]:crAll().filter(c=>c.status==="Active"&&(!m[1]||c.tier===+m[1])); return L("cr","users",m[1]?`Tier ${m[1]} creators`:"Accepted creators",m[1]?`${tiers[m[1]-1].min}–${tiers[m[1]-1].max} concepts done`:`${fmt(D.run)} are working now`,l.map(DSR.cre),"Open the creators page"); }
  if(h==="deletion-requests") return L("del","user-remove","Account deletion requests","Each account is removed for good 30 days after the request",(E?[]:admDAll()).map(DSR.del),"Open the requests page");
  if(h==="creator-lists-due") return L("camp","clipboard-check","Creator lists due this week","Account managers wait for these",(E?[]:OB_LISTREQ.filter(x=>admOpen(x)&&x.week)).map(DSR.list),"Open all list requests");
  if(h==="activity-logs") return L("act","activity","Latest activity","What people changed in the portal",(E?[]:ADM_LOGS).slice(0,48).map(DSR.log),"Open the activity log");
  if(h==="admins") return L("adm","people","Team","People who can sign in to this portal",OB_ADMINS.map(DSR.adm),"Open the admins page");
  if(SET[h]&&h in FS_ACC){ const d=SET[h], n=d.data.filter(x=>x.on!==false).length; return L(FS_ACC[h],d.ic||"document",d.title,`${n} on · ${d.data.length-n} off`,d.data.map(x=>DSR.set(h,x)),`Open ${d.title.toLowerCase().replace("faqs","the FAQs")}`); }
  return null; }

/* ---------- one record ---------- */
const dsKv=l=>`<ul class="ds-q">${l.map(([a,b])=>`<li><small>${esc(a)}</small><b>${esc(b)}</b></li>`).join("")}</ul>`;
function dsOne(h,D){ let m; const P=(perm,o)=>({perm,one:1,...o});
  if((m=h.match(/^campaign-(.+?)(?:-overview)?$/))&&cmpById(m[1])){ const c=cmpById(m[1]), x=DSR.camp(c), b=dfBr(c), rev=dfRev().filter(r=>r.camp===c.id), late=dfLate().filter(r=>r.camp===c.id), left=Math.max(0,c.total-c.del-rev.length);
    return P("camp",{ic:"cmp-cal",l:"Campaign",lg:x.lg,t:c.en.t,sub:b.name+" · "+(c.status==="Published"?`Day ${c.day} · ${c.noUpd>=10?`no update for ${c.noUpd} days`:"running"}`:cmpSt(c.status)),to:[`campaign-${c.id}`,"Open the campaign"],acts:x.acts,cap:"Videos",body:(()=>{ const r=[["Delivered",c.del,"brand"],["Waiting for review",rev.length,"amber"],["Still to come",left,"rest"]]; return drBar(r,"Videos","tall")+`<ul class="dr-l">${r.map(y=>drRow(y[0],y[1],c.total,y[2])).join("")}</ul>`; })(),f:[["Account manager",c.am],["Started",c.created||"—"],["Concepts",fmt(cmpConcepts(c).length||c.concepts||0)]],
      more:[["camp","Videos to review",rev.map(DSR.vid)],["cr","Late creators",late.map(DSR.late)],["conc","Concepts",cncAll().filter(k=>k.camp===c.id&&k.status==="Published").map(DSR.conc)]]}); }
  if((m=h.match(/^video-review-(\d+)$/))&&dfRev().includes(dfOf(m[1]))){ const r=dfOf(m[1]), c=dfCr(r), k=dfK(r), x=DSR.vid(r); return P("camp",{ic:"square-play",l:"Video to review",av:x.av,play:x.img,t:c.name,sub:`${k.en} · ${dfBr(dfC(r)).name}`,acts:x.acts,to:["video-review-"+r.n,"Open the full review"],cap:"About this video",body:dsKv([["Campaign",dfC(r).en.t],["Concept",k.en],["Video",`${r.v} of ${r.of}`]]),f:[["Uploaded",admDate(r.ts,true)],["Waiting",r.w?lxN(r.w,"day"):"Since today"],["Account manager",r.am]],more:[["cr","The creator",[DSR.cre(c)]],["camp","Next to review",dsRev(D).filter(y=>y!==r).slice(0,3).map(DSR.vid)]]}); }
  if((m=h.match(/^profile-(.+)$/))&&dfCr({c:m[1]})){ const c=dfCr({c:m[1]}), late=dfLate().filter(r=>r.c===c.id); return P("cr",{ic:"users",l:"Creator",av:avatar(c),t:c.name,sub:`Tier ${c.tier} · ${c.city}`,acts:dsMay.cr()?[["Send a WhatsApp message","msg:"+c.id]]:[],to:["profile-"+c.id,"Open the full profile"],cap:"How they work",body:dsKv([["Concepts done",fmt(c.concepts||0)],["Approval rate",(c.approval||0)+"%"],["Active warnings",fmt(c.warn||0)]]),f:[["Status",c.status],["Niche",c.niche||"—"],["Joined",c.joined||"—"]],more:[["cr","Late right now",late.map(DSR.late)],["cr","Their videos",(c.ugc||[]).slice(0,3).map((u,i)=>({img:A("ugc-"+u),n:`Sample video ${i+1}`,s:c.niche||"Video"}))]]}); }
  if((m=h.match(/^brand-(.+)$/))&&OB_BRANDS.some(b=>b.id===m[1])){ const b=OB_BRANDS.find(y=>y.id===m[1]), l=cmpAll().filter(c=>c.brandId===b.id&&!c.deleted), run=l.filter(c=>c.status==="Published"), n=s=>l.filter(c=>c.status===s).length, r=[["Active",run.length,"brand"],["Completed",n("Completed"),"teal"],["Draft",n("Draft"),"rest"],["Canceled",n("Canceled"),"grey"]]; return P("brand",{ic:"shop",l:"Brand",lg:br2Logo(b),t:b.name,sub:b.ind||b.cat||"",acts:dsCan(BC+"Campaigns/Create")?[["New campaign","go:"+br2NewCmpHash(b)]]:[],to:["brand-"+b.id,"Open the brand"],cap:"Campaigns",body:drBar(r,"Campaigns","tall")+`<ul class="dr-l">${r.map(y=>drRow(y[0],y[1],l.length,y[2])).join("")}</ul>`,f:[["Contact",b.contact||"—"],["Joined",b.added||"—"],["Branches",fmt((b.branches||[]).length)]],more:[["camp","Running campaigns",run.slice(0,6).map(DSR.camp)]]}); }
  if((m=h.match(/^concept-(.+)$/))&&cncOf(m[1])){ const k=cncOf(m[1]), x=DSR.conc(k), c=cmpById(k.camp), w=cncReqAll().filter(r=>r.concept===k.id&&r.st==="Applicant"); return P("conc",{ic:"cmp-cal",l:"Concept",lg:x.lg,t:k.en,sub:x.s,acts:dsMay.conc()&&k.status==="Published"?[[k.active?"Stop applications":"Open applications","cact:"+k.id]]:[],to:["concept-"+k.id,"Open the concept"],cap:"Creators",body:(()=>{ const r=[["Joined",k.att,"brand"],["Free slots",Math.max(0,k.slots-k.att),"rest"]]; return drBar(r,"Creators","tall")+`<ul class="dr-l">${r.map(y=>drRow(y[0],y[1],k.slots,y[2])).join("")}</ul><p class="ds-p">${esc(k.den)}</p>`; })(),f:[["Type",k.type],["Video length",`${k.min}–${k.max} seconds`],["Tiers",k.tiers.join(", ")],["Applications",k.active?"Open":"Closed"]],more:[["apps","Applications to answer",w.map(DSR.app)],["camp","Campaign",c?[DSR.camp(c)]:[]]]}); }
  if((m=h.match(/^dsr-(\d+)$/))){ const r=R.find(y=>y.id===+m[1]&&y.status==="Pending"); if(!r) return null; const c=rc(r), x=DSR.sreq(r), ev=r.ev||{i:[]}; return P("sreq",{ic:"shield-tick",l:"Status request",av:avatar(c),t:x.n,sub:r.reason,acts:x.acts,to:["status-requests","Open the requests page"],cap:ev.t||"Why",body:`<ul class="ds-li">${ev.i.map(t=>`<li>${esc(t)}</li>`).join("")||`<li>${esc(r.reason)}</li>`}</ul>${r.msg?`<p class="ds-p"><b>Message to the creator</b>${esc(r.msg)}</p>`:""}`,f:[["Raised by",r.by],["On",r.at],["Auto-approves",r.left]],more:[["cr","The creator",c.id?[DSR.cre(c)]:[]]]}); }
  if((m=h.match(/^dsa-(.+)$/))){ const r=cncReqOf(m[1]); if(!r||!cncCanDecide(r)) return null; const c=cncCr(r.c), k=cncOf(r.concept)||{}, x=DSR.app(r); return P("apps",{ic:"clipboard-check",l:"Application",av:avatar(c),t:c.name,sub:k.en||"",acts:[...(dsMay.app()&&r.st==="Applicant"?[["Keep as backup","abk:"+r.id]]:[]),...x.acts],to:["concept-requests","Open the applications page"],cap:"Their answers",body:(r.ans||[]).length?dsKv(r.ans):`<p class="ds-p">This concept has no questions.</p>`,f:[["Applied",r.ago||r.at],["Tier",String(c.tier||"—")],["Free slots",k.slots?`${Math.max(0,k.slots-k.att)} of ${k.slots}`:"—"]],more:[["conc","Concept",k.id?[DSR.conc(k)]:[]],["cr","The creator",dfCr({c:r.c})?[DSR.cre(dfCr({c:r.c}))]:[]]]}); }
  if((m=h.match(/^creator-list-(.+)$/))&&OB_LISTREQ.some(y=>y.id===m[1])){ const q=OB_LISTREQ.find(y=>y.id===m[1]), x=DSR.list(q), r=[["Found",q.got,"brand"],["Missing",Math.max(0,q.need-q.got),"rest"]]; return P("camp",{ic:"clipboard-check",l:"Creator list request",t:q.name,sub:`${q.st} · due ${q.due}`,acts:x.acts,to:["creator-list-"+q.id,"Open the request"],cap:"Creators found",body:drBar(r,"Creators","tall")+`<ul class="dr-l">${r.map(y=>drRow(y[0],y[1],q.need,y[2])).join("")}</ul>${q.note?`<p class="ds-p">${esc(q.note)}</p>`:""}`,f:[["Asked by",q.by],["Tier",q.tier],["Category",q.cat],["Location",q.loc]],more:[]}); }
  if((m=h.match(/^deletion-(.+)$/))&&OB_DELREQ.some(y=>y.id===m[1])){ const q=OB_DELREQ.find(y=>y.id===m[1]); return P("del",{ic:"user-remove",l:"Account deletion request",av:admAv(q.name),t:q.name,sub:q.st,acts:dsMay.del()?[["Delete request","reqdel:"+q.id]]:[],to:["deletion-"+q.id,"Open the request"],cap:"Why they want to leave",body:`<ul class="ds-li">${q.why.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`,f:[["Requested",admDate(q.ts,true)],["Removed for good",admDate(q.perm)],["Phone",q.phone]],more:[]}); }
  if((m=h.match(/^admin-(.+)$/))&&OB_ADMINS.some(y=>y.id===m[1])){ const q=OB_ADMINS.find(y=>y.id===m[1]); return P("adm",{ic:"people",l:"Team member",av:admAv(q.name,1),t:q.name,sub:(q.roles||[]).join(", ")||"No role yet",acts:!q.me&&q.st==="Active"&&dsCan("Core/User sessions/Sign out anyone")?[["Sign out everywhere","signout:"+q.id]]:[],to:["admin-"+q.id,"Open the profile"],cap:"Account",body:dsKv([["Email",q.email],["Status",q.st],["Campaigns they manage",fmt(dfPub().filter(c=>c.am===q.name).length)]]),f:[["Last seen",admSeen(q)],["Added",q.created]],more:[["camp","Campaigns they manage",dfPub().filter(c=>c.am===q.name).slice(0,3).map(DSR.camp)]]}); }
  if((m=h.match(/^activity-(\d+)$/))&&ADM_LOGS.some(y=>y.n===+m[1])){ const q=ADM_LOGS.find(y=>y.n===+m[1]); return P("act",{ic:"activity",l:q.ev,av:admAv(q.who),t:q.who,sub:`${q.s1}${q.s2?` · ${q.s2}`:""}`,acts:[],to:["activity-"+q.n,"Open the full entry"],cap:"What changed",body:q.ch.length?`<ul class="ds-q">${q.ch.map(([a,x,y])=>`<li><small>${esc(a)}</small><b><s>${esc(x)}</s>${I("arrow-right")}${esc(y)}</b></li>`).join("")}</ul>`:`<p class="ds-p">Nothing was edited. This entry only records “${esc(q.ev.toLowerCase())}”.</p>`,f:[["When",admDate(q.ts,true)],["Role",q.kind],["Device",q.br]],more:[["act",`More from ${q.who}`,ADM_LOGS.filter(y=>y!==q&&y.who===q.who).slice(0,4).map(DSR.log)]]}); }
  for(const k in SET) if((m=h.match(new RegExp(`^${SET[k].one}-(\\d+)$`)))&&FS_ACC[k]){ const d=SET[k], q=d.data.find(y=>y.id===m[1]); if(!q) return null; return P(FS_ACC[k],{ic:d.ic||"document",l:d.One,t:q.name,sub:q.on===false?"Off now":"On now",acts:!q.fixed&&dsCan(FS_ACC[k]+"/Edit")?[[q.on===false?"Turn on":"Turn off",`set:${k}|${q.id}`]]:[],to:[h,"Open it"],cap:"What people read",body:`<p class="ds-p">${esc(dsTxt(q.ans||q.desc||q.name))}</p>`,f:[["Arabic name",q.ar||"—"],["Last change",q.up?admDate(q.up):"—"],["By",q.by||"—"]],more:[]}); }
  return null; }

/* ---------- the sheet ---------- */
const dsPerm=k=>/\//.test(k)?dsCan(k+"/View"):dfCan(k);
function dsGrid(l,lim){ const a=l.slice(0,lim||l.length); return `<ul class="ds-g${a[0].img?"":a.some(x=>(x.acts||[]).length||x.sw||x.p&&x.b)?" flat one":" flat"}">${a.map(dsItem).join("")}</ul>${a.length<l.length?`<p class="ds-more"><button type="button" class="sb s sm" data-dsa="more">Show ${Math.min(12,l.length-a.length)} more</button><small>${a.length} of ${fmt(l.length)}</small></p>`:""}`; }
const dsSec=([k,t,l])=>dsPerm(k)&&l.length?`<section class="ds-m dr"><h3>${esc(t)}</h3>${dsGrid(l)}</section>`:"";
function dsHtml(v){ const D=dfData(); let H, B="";
  if(v.n){ const o=DS[v.n], k=DR_K[v.n](D), rows=o.rows?o.rows(D):null, t=rows?dfSum(rows,r=>r[1]):0, cap=typeof o.cap==="function"?o.cap(D):o.cap, L=o.l(D), go=x=>x&&dfCan(x[0])?x:null;
    H={ic:k[3],l:k[0],big:k[1],sub:k[2],to:go(o.to)&&[o.to[1].slice(1),o.to[2]],two:go(o.two)};
    B=dsBody(cap,`${o.ch?o.ch(D):""}${rows?`${drBar(rows,cap,o.ch?"":"tall")}<ul class="dr-l">${rows.map(r=>drRow(r[0],r[1],t,r[2],r[3]&&r[1]&&dfCan(r[3][0])?r[3][1]:"",r[4])).join("")}</ul>`:""}`,o.f(D))+(dfCan(L.k)?`<section class="ds-m dr"><h3>${L.t}</h3>${L.l.length?dsGrid(L.l):drNone("Nothing here right now.")}</section>`:""); }
  else { const L=dsList(v.h,v.need,D), o=L||dsOne(v.h,D); if(!o||!dsPerm(o.perm)) return "";
    if(L){ H={ic:L.ic,l:L.t,big:fmt(L.items.length),sub:L.sub,to:[v.h,L.to],all:L.all}; B=`<section class="ds-m dr lst">${L.items.length?dsGrid(L.items,v.lim||12):`<div class="ds-0"><i>${I("circle-check")}</i><b>Nothing left here</b><span>You’re all caught up.</span></div>`}</section>`; }
    else { H={...o}; B=(DSV.note&&o.acts.some(a=>a[1]===DSV.note)?`<div class="ds-nt">${dsNote(DSV.note)}</div>`:"")+(o.play?dsVid(o):dsBody(o.cap,o.body,o.f))+o.more.map(dsSec).join(""); } }
  const acts=(H.acts||[]).slice().reverse(), pri=acts.find(a=>a[2]==="p")||acts.find(a=>/^late:/.test(a[1])), bt=([l,a,t,done])=>`<button type="button" class="btn ${a===(pri||[])[1]?"pri":"sec"} sm" data-dsa="${esc(a)}"${done?" disabled":""}>${done?I("check")+done:l}</button>`, all=H.all&&(H.all[1].every(a=>DSV.done.has(a))?`<button type="button" class="btn pri sm" disabled>${I("check")}All nudged</button>`:`<button type="button" class="btn pri sm" data-dsa="all:${H.all[1].join(",")}">${I("bell")}${H.all[0]}</button>`);
  const lead=H.lg||H.av||"";
  return `<div class="ds db3"><div class="ds-top">${DSV.st.length>1?`<button type="button" class="ds-x" data-dsa="back" aria-label="Back">${I("arrow-right")}</button>`:""}<p>${I(H.ic)}${esc(H.l)}</p><button type="button" class="ds-x" data-dsa="close" aria-label="Close">${I("x")}</button></div>
  <header class="ds-h">${lead?`<span class="ld">${lead}</span>`:""}<div class="ti"><h2 id="xdT" tabindex="-1"${H.big?` aria-label="${esc(`${H.l}: ${String(H.big).replace(/<[^>]+>/g,"")}`)}"`:` class="nm"`}>${H.big||esc(H.t)}</h2><span>${v.n?H.sub:esc(H.sub)}</span></div>
  <div class="ds-a">${H.two?`<a class="btn sec sm" href="${H.two[1]}" data-dsg="${H.two[1].slice(1)}">${H.two[2]}</a>`:""}${H.to?`<a class="btn ${acts.length||all?"sec":"pri"} sm" href="#${H.to[0]}">${H.to[1]}${I("chevron-right")}</a>`:""}${acts.filter(a=>a!==pri).map(bt).join("")}${all||""}${pri?bt(pri):""}</div></header>${B}<p class="db2-sample">Sample data for design review.</p></div>`; }
/* the video itself, then its facts */
const dsVid=o=>`<div class="ds-b vid dr"><button type="button" class="ds-v" data-toast="Video preview plays here" aria-label="Play ${esc(o.t)}’s video"><img src="${o.play}" alt=""><i>${I("circle-play")}</i></button><section><h3>${esc(o.cap)}</h3>${o.body}<dl class="ds-f">${o.f.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></section></div>`;
const dsBody=(cap,body,f)=>`<div class="ds-b dr"><section><h3>${esc(cap)}</h3>${body}</section><dl class="ds-f">${f.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div>`;

/* toasts belong to the page; while the sheet is open they sit inside it, so they show and Undo works */
const dsToast=on=>{ const t=$("#toast"); if(t&&t.parentNode!==(on?M:document.body)) (on?M:document.body).append(t); };
const dsModal=xModal;
xModal=function(cls,html){ if(cls!=="xdsdlg"&&DSV.st.length) dsEnd(); return dsModal(cls,html); };
function dsPaint(keep){ let h=""; while(DSV.st.length&&!(h=dsHtml(DSV.st[DSV.st.length-1]))){ DSV.st.pop(); keep=false; } /* an answered request leaves the list, so its own page closes */
  if(!h){ dsShut(); return; }
  const a=document.activeElement, sel=M.contains(a)&&a.dataset?(a.dataset.dsa?`[data-dsa="${a.dataset.dsa}"]`:a.dataset.dst?`[data-dst="${a.dataset.dst}"]`:a.dataset.dsg?`a[data-dsg="${a.dataset.dsg}"]`:a.id==="dsN"?"#dsN":""):"", v=DSV.st[DSV.st.length-1], y=keep?M.scrollTop:v.y||0;
  dsToast(false); xModal("xdsdlg",h); dsToast(true); document.body.classList.add("ds-on"); M.scrollTop=y; const f=keep&&sel&&M.querySelector(sel+":not(:disabled)"); (f||M.querySelector("h2")).focus({preventScroll:true}); if(f&&f.id==="dsN") f.setSelectionRange(f.value.length,f.value.length); }
function dsGo(v,from){ const cur=DSV.st[DSV.st.length-1]; if(cur) cur.y=M.scrollTop; else DSV.from=from||""; DSV.note=null; DSV.txt=""; DSV.st.push(v); dsPaint(); }
function dsEnd(){ DSV.st=[]; DSV.note=null; DSV.txt=""; document.body.classList.remove("ds-on"); dsToast(false); }
function dsShut(){ const f=DSV.from; dsEnd(); if(M.open) M.close(); const b=f&&document.querySelector(f); b&&b.focus({preventScroll:true}); }
M.addEventListener("close",()=>{ if(DSV.st.length&&!M.open) dsShut(); });
addEventListener("hashchange",()=>{ if(DSV.st.length){ DSV.from=""; dsShut(); } });
/* whatever changes the data redraws the page; the sheet follows, Undo included */
const dsRender=render; render=function(){ const r=dsRender.apply(this,arguments); if(DSV.st.length&&M.open) dsPaint(true); return r; };

/* ---------- quick actions: the same code the pages use ---------- */
function dsDo(a,txt){ const i=a.indexOf(":"), k=i<0?a:a.slice(0,i), id=i<0?"":a.slice(i+1);
  if(k==="close"){ dsShut(); return; }
  if(k==="back"){ DSV.st.pop(); DSV.note=null; dsPaint(); return; }
  if(k==="more"){ const v=DSV.st[DSV.st.length-1]; v.lim=(v.lim||12)+12; dsPaint(true); return; }
  if(k==="nonote"){ const n=DSV.note; DSV.note=null; DSV.txt=""; dsPaint(true); M.querySelector(`[data-dsa="${n}"]`)?.focus(); return; }
  if(k==="go"){ location.hash=id; return; }
  if(DS_NOTE[k]&&txt===undefined){ DSV.note=a; DSV.txt=""; DSV.bad=false; dsPaint(true); const n=$("#dsN"); n.focus({preventScroll:true}); n.scrollIntoView({block:"center"}); return; }
  if(k==="ok"||k==="chg") dfDecide(k,dfOf(id),txt||"");
  else if(k==="sok"||k==="sno"){ ui.rcm=txt||""; srDecide(+id,k==="sok"); ui.rcm=""; }
  else if(k==="aok") cncAccept([id]); else if(k==="abk") cncBackup([id]);
  else if(k==="ano"){ const r=cncReqOf(id); r.st="Admin rejected"; r.link="—"; r.comment=txt; render(true); yToast("ok",`${cncCr(r.c).name} rejected`,"They see your comment in the app.","Undo",()=>{ r.st="Applicant"; delete r.comment; render(true); }); }
  else if(k==="late"){ DSV.done.add(a); DF_X.late.act("nudge",id); dsPaint(true); }
  else if(k==="all"){ const l=id.split(",").filter(x=>!DSV.done.has(x)); l.forEach(x=>DSV.done.add(x)); yToast("ok",`${lxN(l.length,"creator")} ${l.length===1?"was":"were"} nudged`,"The reminder is sent in the app."); dsPaint(true); }
  else if(k==="pub") cmpPublish(cmpById(id)); else if(k==="addc"){ DSV.from=""; dsShut(); cmpAddConcept(id); }
  else if(k==="cact"){ const c=cncOf(id); c.active=!c.active; render(true); yToast("ok",c.active?"Applications are open":"Applications are stopped",`“${c.en}”`,"Undo",()=>{ c.active=!c.active; render(true); }); }
  else if(k==="msg") yToast("ok","Message sent",`${dfCr({c:id}).name} gets it on WhatsApp.`);
  else if(k==="set"){ const [r,x]=id.split("|"); dsSet(r,x,SET[r].data.find(y=>y.id===x).on===false); }
  else if(["start","listsent","signout","reqdel"].includes(k)){ admDo(k,id); render(true); } }
const dsSet=(r,id,on)=>{ const d=SET[r]; setOn(d,d.data.filter(y=>y.id===id),on); if(DSV.st.length&&M.open) dsPaint(true); };
M.addEventListener("click",e=>{ if(!DSV.st.length) return; if(e.target===M){ dsShut(); return; }
  const b=e.target.closest("[data-dsa]"), a=e.target.closest("a[href]"); if(b){ if(!b.disabled) dsDo(b.dataset.dsa); return; }
  if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){ const h=a.getAttribute("href").slice(1); if(a.closest(".ds-a")&&!a.dataset.dsg){ DSV.from=""; dsShut(); return; } const v={h}; if(dsHtml(v)){ e.preventDefault(); dsGo(v); } } });
M.addEventListener("input",e=>{ if(e.target.id==="dsN"){ DSV.txt=e.target.value; if(DSV.bad&&DSV.txt.trim()){ DSV.bad=false; e.target.removeAttribute("aria-invalid"); $("#dsNe")?.remove(); } } });
M.addEventListener("change",e=>{ const t=e.target.dataset.dst; if(t){ const [r,id]=t.split("|"); dsSet(r,id,e.target.checked); } });
M.addEventListener("submit",e=>{ const a=e.target.dataset.dsn; if(!a) return; e.preventDefault(); const t=DSV.txt.trim(); if(!t){ DSV.bad=true; dsPaint(true); $("#dsN").focus(); return; } DSV.note=null; DSV.txt=""; dsDo(a,t); });
/* the dashboard: main cards and every link */
document.addEventListener("click",e=>{ if(e.composedPath().includes(M)) return; const b=e.target.closest("[data-ds]"); if(b){ dsGo({n:b.dataset.ds},`[data-ds="${b.dataset.ds}"]`); return; }
  const a=e.target.closest("#view .dr a[href^='#']"); if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button) return; const h=a.getAttribute("href").slice(1), v={h,need:a.dataset.dsNeed||""}; if(dsHtml(v)){ e.preventDefault(); dsGo(v,`#view .dr a[href="#${h}"]${v.need?`[data-ds-need="${v.need}"]`:""}`); } });
