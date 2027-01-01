/* =====================================================================
   63 · Dashboard: its numbers and its lists (prefix df) · OGBEES-234
   The page itself, for every role, is in 64-dashboard-by-role.js
   Figma "Admin Portal: Dashboard key numbers": D.1 dashboard · D.2 states ·
   N2 videos to review · N3 late creators (N1 lives in 41, N4 in 50)
   #overview = #dashboard · #dashboard-period · #dashboard-custom
   #dashboard-noaccess (role without the Campaigns page) · #dashboard-empty
   #videos-to-review · #video-review-<n> · #late-creators[-deduction|-warning]
   Every number that opens a list is counted from that same list, so the card
   and the list always agree. Period numbers are sample data. Counts only.
   ===================================================================== */
["vrev","late"].forEach(s=>{ BR2.tab[s]=s==="late"?"All late":"All"; BR2.q[s]=""; BR2.chip[s]=null; BR2.flt[s]="Any"; BR2.hide[s]=[]; BR2.view[s]="list"; BR2.per[s]=10; BR2.page[s]=0; });
Object.assign(BR2.tabDef||(BR2.tabDef={}),{late:"All late"});
const dfPub=()=>cmpAll().filter(c=>c.status==="Published"&&!c.deleted), dfSum=(l,f)=>l.reduce((a,x)=>a+(f(x)||0),0), dfPc=(n,t)=>t?Math.round(n/t*100):0;
const dfBr=c=>br2B(c.brandId)||{name:c.brandId}, dfKs=c=>cncAll().filter(k=>k.camp===c.id&&k.status==="Published");

/* ---------- the rows behind the cards ---------- */
/* creators for a campaign: the ones on its concepts first, then others from the same tiers */
const dfUsed=new Set();
function dfPick(c,n,want,seed){ const out=[], add=(k,id,t)=>{ const key=k.id+id; if(out.length<n&&!dfUsed.has(id)&&cOf(id)){ dfUsed.add(id); out.push({k,c:id,t,key}); } };
  const ks=dfKs(c); if(!ks.length) return out; ks.forEach(k=>k.team.filter(want).forEach(t=>add(k,t.c,t)));
  for(let i=0;out.length<n&&i<CX.length;i++){ const x=CX[(seed*37+i*7)%CX.length], k=ks[(seed+out.length)%ks.length]; if(x.status==="Active"&&x.warn<2&&k.tiers.includes(x.tier)) add(k,x.id,null); }
  return out; }
const DF_LATE=(()=>{ const D=[[9,6],[5],[8,5],[11,6]]; let n=0; return dfPub().filter(c=>c.lateN).flatMap((c,i)=>dfPick(c,c.lateN,t=>t.st==="Running"&&(t.late||t.video==="Not submitted"),i+3).map((x,j)=>({n:++n,c:x.c,k:x.k.id,camp:c.id,am:c.am,day:(D[i%4][j]||5+j%2),of:1+(x.k.no+j)%3,up:(i+j)%3===2?1:0}))).map(r=>({...r,up:r.of>1?r.up:0})).sort((a,b)=>b.day-a.day); })();
const DF_REV=(()=>{ let n=0; return dfPub().filter(c=>c.review).flatMap((c,i)=>dfPick(c,c.review,t=>t.video==="In review",i+11).map((x,j)=>{ const w=[1,2,1,3,2,0,2,5,1,4,2,3,6][(i*3+j)%13], of=1+(x.k.no+j)%2; return {n:++n,c:x.c,k:x.k.id,camp:c.id,am:c.am,type:x.k.type,ts:ADM_NOW-w*ADM_DAY-((i*5+j*3)%9+1)*36e5,w,of,v:of>1&&j%2===0?2:1,t:x.t}; })).sort((a,b)=>b.ts-a.ts); })();
const DF={client:0}, dfRev=()=>DF_REV.filter(r=>!r.done&&(!r.t||r.t.video==="In review")), dfLate=()=>DF_LATE.filter(r=>r.day>rules.nT), dfWarn=r=>r.day>rules.dT;
window.dfLateOf=c=>dfLate().filter(r=>r.c===c.id).sort((a,b)=>b.day-a.day)[0]||null;
const dfRg=(a,b)=>a===b?`Day ${a}`:`Day ${a}–${b}`, dfStage=()=>({b:dfRg(1,rules.bT),n:dfRg(rules.bT+1,rules.nT),d:dfRg(rules.nT+1,rules.dT),w:`Day ${rules.dT+1}+`});
const dfK=r=>cncOf(r.k)||{en:""}, dfC=r=>cmpById(r.camp), dfCr=r=>cncCr(r.c), dfCell=r=>`<span class="br2v">${esc(dfK(r).en)}</span><small>${esc(dfBr(dfC(r)).name)} · ${esc(dfC(r).en.t)}</small>`, dfSub=r=>`Tier ${dfCr(r).tier}${dfCr(r).niche?" · "+esc(dfCr(r).niche):""}`;

/* ---------- which pages this role can open ---------- */
const DF_ACC={camp:"Brands & campaigns/Campaigns",conc:"Brands & campaigns/Concepts",apps:"Brands & campaigns/Concept applications",cr:"Creators/Creators",sreq:"Creators/Status requests",brand:"Brands & campaigns/Brands",tier:"Creators/Creators",perf:"Creators/Performance records",adm:"Core/Admins",roles:"Core/Roles",act:"Core/Activity",del:"Creators/Account deletion requests"};
const dfPerm=()=>ADM.as?ADM.as.perm:ui.drole?new Set(admRolePerm(ui.drole)):null, dfCan=k=>(!dfPerm()||dfPerm().has(DF_ACC[k]+"/View"))&&!(db2Hash()==="dashboard-noaccess"&&k==="camp");
const dfL=(k,href,txt)=>db2Link(href,txt,dfCan(k));

/* ---------- numbers ---------- */
function dfData(){
  const empty=db2Hash()==="dashboard-empty", B=db2Data(empty), p=B.p, z=n=>empty?0:n, mk=p.k==="month", sc=mk?1:Math.pow(p.days/14,.85), P=(n,k)=>z(Math.round(n*sc*(mk?1:.9+db2Seed("df"+k+p.k+db2Key(p.s)+db2Key(p.e))*.2)));
  const pub=empty?[]:dfPub(), all=empty?[]:cmpAll().filter(c=>!c.deleted), stuck=pub.filter(c=>c.noUpd>=10).sort((a,b)=>b.noUpd-a.noUpd), rev=empty?[]:dfRev(), late=empty?[]:dfLate();
  const need=dfSum(pub,c=>c.total), del=dfSum(pub,c=>c.del), left=need-del-rev.length, ap=Math.round(left*.26), cl=Math.min(left-ap,Math.round(left*.2)+DF.client), ns=left-ap-cl;
  const ks=empty?[]:cncAll(), ksOf=s=>ks.filter(k=>k.status===s).length, live=ks.filter(k=>k.status==="Published"&&pub.some(c=>c.id===k.camp)), nc=ks.filter(k=>k.status!=="Canceled"), rq=empty?[]:cncReqAll(), rqOf=s=>rq.filter(r=>r.st===s).length;
  const run=new Set([...live.flatMap(k=>k.team.filter(t=>t.st==="Running").map(t=>t.c)),...late.map(r=>r.c),...rev.map(r=>r.c)]), cr=empty?[]:crAll(), crOf=s=>cr.filter(c=>c.status===s).length, acc=cr.filter(c=>c.status==="Active"||c.status==="Inactive");
  const deliv=P(64,"dl"), ont=B.vid.ont, on=Math.round(deliv*ont/100), warn=late.filter(dfWarn).length, ded=late.length-warn, ok=run.size-late.length, bon=Math.round(ok*.37);
  const span=(p.e.getFullYear()-p.s.getFullYear())*12+p.e.getMonth()-p.s.getMonth()+1, mo=[]; for(let i=Math.min(12,Math.max(6,span))-1;i>=0;i--){ const d=db2D(p.e.getFullYear(),p.e.getMonth()-i,1), m=d.getFullYear()*100+d.getMonth()+1, l=all.filter(c=>(c.ts/100|0)===m); mo.push({name:DB2_MON[d.getMonth()],m,v:l.length,u:l.filter(c=>c.type==="UGC").length}); }
  const six=all.filter(c=>mo.some(m=>m.m===(c.ts/100|0))), brs=empty?[]:OB_BRANDS, inP=b=>{ const t=new Date(b.added); return t>=p.s&&t<=db2D(p.e.getFullYear(),p.e.getMonth(),p.e.getDate()+1); };
  const team=empty?[]:OB_ADMINS.filter(a=>a.st!=="Deleted"), dn=all.filter(c=>c.status==="Completed");
  /* every two weeks for 6 months: campaigns running, and brands on board */
  const dt=t=>Date.UTC(t/10000|0,(t/100|0)%100-1,t%100), now=dt(20261214), pts=f=>[...Array(13)].map((_,i)=>{ const d=now-(12-i)*14*864e5, x=new Date(d); return [`${x.getUTCDate()} ${DB2_MON[x.getUTCMonth()]}`,empty?0:f(d,i===12)]; });
  const actTr=pts((d,l)=>l?pub.length:all.filter(c=>{ const s=dt(c.ts); return s<=d&&(c.status==="Published"||c.status==="Completed"&&s+(c.doneDays||c.day)*864e5>d); }).length), brTr=pts((d,l)=>l?brs.length:brs.filter(b=>new Date(b.added)<=d).length);
  const am={}; pub.forEach(c=>{ am[c.am]=(am[c.am]||0)+c.total-c.del; });
  return {empty,p,z,actTr,brTr,inP:DB3_IN[p.k]||"in this period",need,del,rev:rev.length,cl,ap,ns,act:pub.length,stuck,late:late.length,ded,warn,bon,neu:ok-bon,run:run.size,runT:[1,2,3].map(t=>[...run].filter(id=>cncCr(id).tier===t).length),
    deliv,on,ont,avg:B.vid.avg,done:P(4,"cp"),doneAll:dn.length,dur:dn.length?Math.round(dfSum(dn,c=>c.doneDays||c.day)/dn.length):0,
    apps:[rqOf("Admin approved"),rqOf("Applicant"),rqOf("Admin rejected")],ks:["Draft","Published","Completed","Canceled"].map(s=>[s,ksOf(s)]),kn:ks.length,kP:[P(6,"kd"),P(14,"kp"),P(4,"kc"),P(2,"kx")],per:nc.length?nc.length/new Set(nc.map(k=>k.camp)).size:0,vids:dfSum(nc,k=>k.slots),ncN:nc.length,all:all.length,
    crN:cr.length,cr:[["Accepted",acc.length,"brand"],["In review",crOf("In review"),"amber"],["Incomplete",crOf("Incomplete"),"rest"],["Suspended",crOf("Suspended"),"grey"]],accN:acc.length,tier:[1,2,3].map(t=>[t,acc.filter(c=>c.tier===t).length]),sign:B.cr.sign,mv:B.cr.up,rate:B.cr.rate,
    sreq:empty?0:R.filter(r=>r.status==="Pending"&&!r.mine).length,brN:brs.length,brRun:brs.filter(b=>pub.some(c=>c.brandId===b.id)).length,brNew:brs.filter(inP).length,brAg:z(2),brRet:brs.filter(b=>all.filter(c=>c.brandId===b.id&&c.status!=="Draft").length>1).length,
    team:team.length,roles:Object.entries(team.reduce((o,a)=>{ const k=/admin$/i.test(a.roles[0]||"")?"Admin":a.roles[0]||"No role yet"; o[k]=(o[k]||0)+1; return o; },{})).sort((a,b)=>b[1]-a[1]),
    lists:empty?0:OB_LISTREQ.filter(admOpen).length,due:empty?0:OB_LISTREQ.filter(x=>admOpen(x)&&x.week).length,delReq:empty?0:admDAll().length,
    tr:{months:mo,inProg:B.tr.inProg},type:[["UGC",six.filter(c=>c.type==="UGC").length,"brand"],["Activation",six.filter(c=>c.type!=="UGC").length,"teal"]],six:six.length,am:Object.entries(am).sort((a,b)=>b[1]-a[1]).slice(0,5)};
}


/* ---------- N2 · videos to review ---------- */
function dfRevList(){ const s="vrev", all=dfRev(), t=BR2.tab[s], T={"Waiting 3+ days":r=>r.w>=3,Product:r=>r.type==="Product","Branch visit":r=>r.type==="Branch visit"}, cp=lxF(s,"camp"), ty=lxF(s,"tier");
  const rows=all.filter(r=>(!T[t]||T[t](r))&&(BR2.flt[s]==="Any"||r.am===BR2.flt[s])&&(cp==="Any"||dfC(r).en.t===cp)&&(ty==="Any"||"Tier "+dfCr(r).tier===ty)&&admFind(s,`${dfCr(r).name} ${dfK(r).en} ${dfC(r).en.t} ${dfBr(dfC(r)).name}`));
  const cols=[{k:"c",l:"Creator",w:250,s:r=>dfCr(r).name,f:r=>admWho(dfCr(r).name,"","#video-review-"+r.n).replace("<small></small>",`<small>${dfSub(r)}</small>`)},{k:"k",l:"Concept · campaign",w:270,s:r=>dfK(r).en,f:dfCell},{k:"s",l:"Status",w:130,f:()=>admPill("AM review","adm-b")},{k:"u",l:"Uploaded",w:130,s:r=>r.ts,f:r=>`<span class="adm-nw">${admDate(r.ts)}</span><small>Video ${r.v} of ${r.of}</small>`},{k:"w",l:"Waiting",w:100,s:r=>-r.ts,f:r=>r.w?lxN(r.w,"day"):"Today"},
    {k:"act",l:"",f:(r,i,n)=>lxRow(s,r.n,["Review video","go:video-review-"+r.n],"Only the creator can change the video. Request changes instead.",[["Review video","go:video-review-"+r.n],["View creator profile","go:profile-"+r.c],["View campaign","go:campaign-"+r.camp]],i,n)}];
  const uq=f=>[...new Set(all.map(f))].sort(); if(cols.length) cols.splice(3,0,cols.splice(2,1)[0]);
  return admList({s,rows,cols,head:br2Head("Videos to review","Uploaded by creators and waiting for an account manager. Approve to send to the client, or ask for changes.",""),tabs:br2Tabs(s,[["All",all.length],...Object.keys(T).map(k=>[k,all.filter(T[k]).length])],"Videos"),ph:"Search creator, concept or campaign",chips:[],pick:[["AM",BR2.flt[s]],["Campaign",cp]],flt:"Account manager",fopts:uq(r=>r.am),more:[{id:"camp",l:"Campaign",any:"All campaigns",sel:1,opts:uq(r=>dfC(r).en.t)},{id:"tier",l:"Tier",opts:["Tier 1","Tier 2","Tier 3"]}],
    none:all.length?admEmptyQ(s,"video matches","Try the creator, the concept or the campaign."):br2Empty(I("circle-check"),"","Nothing to review","Every uploaded video has been reviewed.",""),row:r=>`data-br2-row="#video-review-${r.n}"`,card:()=>"",note:"these videos are made up. The number matches the dashboard."}); }
const dfOf=n=>DF_REV.find(r=>r.n===+n);
function dfRevSheet(r){ const c=dfCr(r), k=dfK(r), cp=dfC(r);
  return {t:`${c.name} — video`,sub:`${k.en} · ${dfBr(cp).name} · Video ${r.v} of ${r.of}`,html:`<figure class="cnc-vid"><img src="${A("ugc-"+((c.ugc&&c.ugc[0])||"serum"))}" alt="Sample still from ${esc(c.name)}’s video"><button type="button" class="cnc-play" aria-label="Play video" data-toast="Video preview plays here">${I("circle-play")}</button></figure>
    <dl class="cnc-kv sm"><div><dt>Video status</dt><dd class="cnc-am">Waiting for AM review</dd></div><div><dt>Campaign</dt><dd><a class="cnc-lk" href="#campaign-${cp.id}">${esc(cp.en.t)}</a></dd></div><div><dt>Account manager</dt><dd>${esc(r.am)}</dd></div><div><dt>Uploaded</dt><dd>${admDate(r.ts,true)}</dd></div></dl>
    <label class="cnc-fl" for="dfNote"><span>Note To The Creator (Needed To Request Changes)</span><input id="dfNote" class="cnc-in" placeholder="e.g. Please show the label for 2 seconds at the start" autocomplete="off"></label>`,
    foot:`<button type="button" class="btn sec" data-toast="Downloading ${esc(c.name)}’s video">Download</button><button type="button" class="btn sec" data-df-rev="chg:${r.n}">Request Changes</button><button type="button" class="btn pri" data-df-rev="ok:${r.n}">${I("plus")}Accept Video</button>`}; }
function dfDecide(a,r,txt){ /* txt: decided from the dashboard sheet, with the note it was given */ const c=dfCr(r), k=dfK(r), cp=dfC(r), note=txt===undefined?$("#dfNote"):{value:txt};
  if(a==="chg"&&!note.value.trim()){ note.setAttribute("aria-invalid","true"); note.focus(); toast("Write a note so the creator knows what to change"); return; }
  const back=[r.t&&r.t.video,k.vid&&k.vid.rev,cp.review,DF.client]; r.done=true; cp.review=Math.max(0,cp.review-1); if(k.vid) k.vid.rev=Math.max(0,k.vid.rev-1);
  if(a==="ok"){ DF.client++; if(r.t) r.t.video="Accepted"; } else if(r.t){ r.t.video="Changes requested"; r.t.note=note.value; }
  if(txt===undefined) admClose(); else render(true); yToast("ok",a==="ok"?"Video accepted":"Changes requested",a==="ok"?`${c.name}’s video goes to the client for review.`:`${c.name} sees your note in the app.`,"Undo",()=>{ r.done=false; if(r.t) r.t.video=back[0]; if(k.vid) k.vid.rev=back[1]; cp.review=back[2]; DF.client=back[3]; render(true); }); }

/* ---------- N3 · late creators ---------- */
function dfLateList(){ const s="late", all=dfLate(), t=BR2.tab[s], S=dfStage(), tD="Deduction · "+S.d, tW="Warning · "+S.w, cp=lxF(s,"camp"), ty=lxF(s,"tier"), f=r=>ADM_NOW-(r.day-1)*ADM_DAY;
  const rows=all.filter(r=>(t===tD?!dfWarn(r):t===tW?dfWarn(r):true)&&(BR2.flt[s]==="Any"||r.am===BR2.flt[s])&&(cp==="Any"||dfC(r).en.t===cp)&&(ty==="Any"||"Tier "+dfCr(r).tier===ty)&&admFind(s,`${dfCr(r).name} ${dfK(r).en} ${dfC(r).en.t} ${dfBr(dfC(r)).name}`));
  const cols=[{k:"c",l:"Creator",w:250,s:r=>dfCr(r).name,f:r=>admWho(dfCr(r).name,"","#profile-"+r.c).replace("<small></small>",`<small>${dfSub(r)}</small>`)},{k:"k",l:"Concept · campaign",w:270,s:r=>dfK(r).en,f:dfCell},{k:"s",l:"Stage",w:130,s:r=>r.day,f:r=>dfWarn(r)?admPill("Warning","r"):admPill("Deduction","a")},{k:"d",l:"Day",w:90,s:r=>r.day,f:r=>"Day "+r.day},{k:"w",l:"Delivery window",w:150,s:f,f:r=>`<span class="adm-nw">Started ${admDate(f(r)).replace(/ \d{4}$/,"")}</span><small>${r.up?`${r.up} of ${r.of} uploaded`:"No video yet"}</small>`},
    {k:"act",l:"",f:(r,i,n)=>lxRow(s,r.n,["View creator profile","go:profile-"+r.c],["Edit creator","cedit:"+r.c],[["Send warning","adm:warn-"+r.n],["Open campaign","go:campaign-"+r.camp],["View creator profile","go:profile-"+r.c]],i,n)}];
  const uq=g=>[...new Set(all.map(g))].sort();
  return admList({s,rows,cols,head:br2Head("Late creators",`Creators in Deduction (${S.d}) or Warning (${S.w}) right now. Send a warning or open the campaign.`,""),tabs:br2Tabs(s,[["All late",all.length],[tD,all.filter(r=>!dfWarn(r)).length],[tW,all.filter(dfWarn).length]],"Stage"),ph:"Search creator or campaign",chips:[],pick:[["Campaign",cp],["AM",BR2.flt[s]]],flt:"Account manager",fopts:uq(r=>r.am),more:[{id:"camp",l:"Campaign",any:"All campaigns",sel:1,opts:uq(r=>dfC(r).en.t)},{id:"tier",l:"Tier",opts:["Tier 1","Tier 2","Tier 3"]}],
    none:all.length?admEmptyQ(s,"creator matches","Try the creator’s name or the campaign."):br2Empty(I("circle-check"),"","No late creators","Everyone is inside their delivery window.",""),row:r=>`data-br2-row="#campaign-${r.camp}"`,card:()=>"",note:"these creators are made up. The number matches the dashboard."}); }

/* Send Warning (OGBEES-157): one creator at a time, the note is required and goes to the creator word for word */
const DF_WMAX=300;
function dfWarnSend(r,note){ const c=dfCr(r), k=cncOf(r.k); prWarn(c,r.why||"Missed delivery deadline",note,r.k); const t=k&&k.team.find(x=>x.c===c.id); if(t) tcaLog(t,"Warning sent",note); if(k&&k.act) k.act.unshift([c.name,"was sent a warning","Just now"]); render(true); yToast("ok",`Warning sent to ${c.name}`,`They now have ${lxN(c.warn,"warning")} and see your note in the app.`); }
function dfWarnDlg(r){ const c=dfCr(r);
  lcDlg({title:`Send a warning to ${esc(c.name)}?`,sub:`${esc(dfK(r).en)}${r.day?` · day ${r.day}`:""} · ${lxN(c.warn||0,"warning")} so far`,
    body:lcTa("note","Note to the creator","",1,"e.g. Your video is late. Please upload it today.").replace("<textarea ",`<textarea maxlength="${DF_WMAX}" `).replace('<em class="ylerr" hidden></em>',`<small class="df-ct">0 / ${DF_WMAX}</small>`)+lcInfo("They get it as a notification, with your note word for word."),
    foot:`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="submit" class="btn pri" value="ok" disabled>Send Warning</button>`});
  const f=$("#ylf"), t=f.elements.note, b=f.querySelector("[type=submit]"); t.oninput=()=>{ b.disabled=!t.value.trim(); $(".df-ct",M).textContent=`${t.value.length} / ${DF_WMAX}`; };
  f.onsubmit=e=>{ e.preventDefault(); const v=t.value.trim(); if(!v||b.disabled) return; b.disabled=true; M.close(); dfWarnSend(r,v); }; t.focus(); }

/* ---------- routing ---------- */
const DF_X={vrev:{list:dfRevList,sheet:p=>dfRevSheet(dfOf(p.id))},late:{list:dfLateList,act:(a,n)=>{ const r=DF_LATE.find(x=>x.n===+n); if(r) dfWarnDlg(r); }}};
ADM_X.push(h=>{ let m; if(h==="videos-to-review") return {r:h,k:"vrev",g:"campaigns",x:DF_X.vrev};
  if((m=h.match(/^video-review-(\d+)$/))&&dfOf(m[1])&&dfRev().includes(dfOf(m[1]))) return {r:"videos-to-review",k:"vrev",g:"campaigns",x:DF_X.vrev,id:+m[1],sheet:true};
  if((m=h.match(/^late-creators(-deduction|-warning)?$/))) return {r:"late-creators",k:"late",g:"creators",x:DF_X.late,st:m[1]}; return null; });
MODNAV["videos-to-review"]="campaigns"; MODNAV["late-creators"]="creators"; routes["videos-to-review"]=routes["late-creators"]=admView;
document.addEventListener("click",e=>{ const b=e.target.closest("[data-df-rev]"); if(b){ const [a,n]=b.dataset.dfRev.split(":"); dfDecide(a,dfOf(n)); } });
LX_MI.unshift([/^Send warning/,"warning-2"],[/^Review video/,"circle-play"],[/^Open campaign/,"eye"]);
