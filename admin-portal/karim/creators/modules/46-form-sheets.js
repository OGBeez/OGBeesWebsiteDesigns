/* =====================================================================
   46 · Shared side sheets for lists (Figma "Settings" page 32–41, prefix fs / lx)
   1 Filter sheet: same sheet as Creators, for every list that uses br2Toolbar
   2 Form sheet: new and edit forms open beside their list
   3 Leave without saving? guard, for any form that has f.s0
   4 Row menu icons · 5 What a role can see and do while logged in as someone
   ===================================================================== */
(function(){ const s=document.querySelector("svg symbol"), P={
  "set-globe":'<circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4M12 2.8c2.4 2.5 3.6 5.6 3.6 9.2s-1.2 6.7-3.6 9.2c-2.4-2.5-3.6-5.6-3.6-9.2S9.600 5.300 12 2.800z"/>',
  "set-up":'<path d="M12 20V4M6 10l6-6 6 6"/>',"set-down":'<path d="M12 4v16M6 14l6 6 6-6"/>',
  "set-copy":'<rect x="8.500" y="8.500" width="12" height="12" rx="3"/><path d="M15.500 8.500v-2a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2"/>',
  "set-login":'<path d="M9 7.500V6.500a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3v-1M3.500 12h11M11.500 8.800l3.200 3.200-3.200 3.200"/>',
  "set-undo":'<path d="M7.500 4.500L3.500 8.500l4 4M3.500 8.500h10.500a5.500 5.500 0 0 1 0 11H8"/>',
  "set-grip":'<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="2.600"/>',
  "set-fb":'<path d="M14 21v-7.500h2.800l.5-3.300H14V8.300c0-1.100.5-1.800 1.800-1.800h1.600V3.600c-.5-.1-1.300-.2-2.200-.2-2.600 0-4.200 1.500-4.200 4.200v2.600H8.200v3.300H11V21"/>',
  "set-li":'<path d="M4.500 9.500V20M4.500 4.800v.01M9.500 20V9.500M9.500 14c0-2.700 1.700-4.300 4.500-4.300s4.500 1.600 4.500 4.300v6"/>',
  "set-ig":'<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.800"/><path d="M17 7h.01"/>',
  "set-tt":'<path d="M13.500 3.500v11.700a4 4 0 1 1-4-4M13.500 3.500c.300 2.900 2.200 4.800 5 5"/>',
  "set-and":'<path d="M7 10.500h10v7H7zM4.500 11v5M19.500 11v5M9.700 17.500V21M14.300 17.500V21M7 10.500a5 5 0 0 1 10 0M8.700 3.500l1.100 2M15.300 3.500l-1.100 2"/>',
  "set-ios":'<path d="M12 7.300c1-.700 2-1.100 3.100-1.100 1.800 0 3.200 1 4 2.300-2.800 1.700-2.300 5.300.6 6.400-.8 2.400-2.500 5.300-4.500 5.300-1.100 0-1.700-.7-3.200-.7s-2.100.7-3.200.7C6.300 20.200 4 15.700 4 12.100c0-3.500 2.200-5.900 4.900-5.900 1.200 0 2.200.4 3.100 1.100zM12.300 4.900c.1-1.500 1.200-2.600 2.600-2.800"/>'};
  if(s) s.parentNode.insertAdjacentHTML("beforeend",Object.entries(P).map(([k,p])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${p}</symbol>`).join("")); })();

/* ---------- row menu icons, by what the item does ---------- */
const LX_MI=[[/^(View|Preview)/,"eye"],[/^Call/,"bp-mobile"],[/^Reactivate/,"circle-check"],[/^Edit/,"edit-2"],[/^Reset password/,"key"],[/^Log in/,"set-login"],[/^(Revoke|Sign out)/,"logout"],[/^(Timeline|Version)/,"clock"],[/^(Deactivate|Turn off)/,"eye-slash"],[/^Pause/,"circle-pause"],[/^Open sign/,"circle-play"],[/^(Activate|Turn on|Mark as)/,"circle-check"],[/^Restore/,"set-undo"],[/^Move (up|to top)/,"set-up"],[/^Move (down|to bottom)/,"set-down"],[/^Duplicate/,"set-copy"],[/^Delete/,"br2-trash"],[/^(Add|New|Create)/,"plus"],[/^Start/,"circle-play"],[/^Cancel/,"close-circle"]];
const lxMi=l=>(LX_MI.find(([r])=>r.test(l))||[0,"arrow-right"])[1];

/* ---------- filter sheet ---------- */
const lxIn=(v,ts)=>{ const [a,b]=v.split(".."); return (!a||ts>=Date.parse(a+"T00:00:00Z"))&&(!b||ts<Date.parse(b+"T00:00:00Z")+864e5); };
const lxD1=d=>d?admDate(Date.parse(d+"T00:00:00Z")).replace(/ 20\d\d$/,""):"";
const lxFv=v=>{ if(!/\.\./.test(v)) return v; const [a,b]=v.split("..").map(lxD1); return a&&b?`${a} to ${b}`:a?`from ${a}`:`until ${b}`; };
const lxFsN=(html,n,w="Result")=>html.replace(/%%N%%/g,n?`Show ${fmt(n)} ${w}${n===1?"":"s"}`:"No Results");
function lxFSheet(k,l,opts,more){ const g=[...(opts.length?[{id:"",l,opts}]:[]),...(more||[])], val=x=>x.id?lxF(k,x.id):BR2.flt[k], on=g.filter(x=>val(x)!=="Any").length;
  const one=x=>{ const v=val(x);
    if(x.type==="date"){ const [a,b]=/\.\./.test(v)?v.split(".."):["",""], i=(p,t,z)=>`<label class="sdf"><span class="sdl">${t}</span><input type="date" id="lxfd-${p}" data-lx-fd="${k}|${x.id}|${p}" value="${z}"></label>`; return `<div class="lx-fg"><b>${x.l}</b><div class="two">${i("from","From",a)}${i("to","Until",b)}</div></div>`; }
    if(x.rows) return `<div class="lx-fg" role="radiogroup" aria-label="${esc(x.l)}"><b>${x.l}</b><div class="lx-rw">${["Any",...x.opts].map(o=>`<button type="button" role="radio" id="lxfc-${x.id}-${esc(o).replace(/\W/g,"")}" aria-checked="${v===o}" data-lx-fg="${k}|${x.id}|${esc(o)}"><i>${I("check")}</i>${o==="Any"?x.any||"Any":esc(o)}</button>`).join("")}</div></div>`;
    if(x.sel||x.opts.length>6) return `<label class="sdf"><span class="sdl">${x.l}</span><span class="sdsel"><select id="lxfs-${x.id||"m"}" data-lx-fsel="${k}|${x.id}"><option value="Any">${x.any||"All"}</option>${x.opts.map(o=>`<option value="${esc(o)}"${v===o?" selected":""}>${esc(o)}</option>`).join("")}</select>${I("chevron-down")}</span></label>`;
    return `<div class="lx-fg" role="group" aria-label="${esc(x.l)}"><b>${x.l}</b><div class="lx-fc">${["Any",...x.opts].map(o=>`<button type="button" class="br2chip" id="lxfc-${x.id||"m"}-${esc(o).replace(/\W/g,"")}" aria-pressed="${v===o}" data-lx-fg="${k}|${x.id}|${esc(o)}">${o==="Any"?"All":esc(o)}</button>`).join("")}</div></div>`; };
  return `<div class="fscrim" data-lx-fx="cancel"></div><aside class="fsheet lx-fsh" role="dialog" aria-modal="true" aria-labelledby="lxFT"><header><h2 id="lxFT" tabindex="-1">Filters${on?` · ${on} selected`:""}</h2><button type="button" class="rs" data-lx-fx="reset">Reset</button><button type="button" class="xb" data-lx-fx="cancel" aria-label="Close filters">${I("x")}</button></header><div class="fb2">${g.map(one).join("")}</div><footer><button type="button" class="btn sec" data-lx-fx="cancel">Cancel</button><button type="button" class="btn pri" data-lx-fx="done">%%N%%</button></footer></aside>`; }
/* the list behind the sheet filters as you choose; Cancel puts the earlier filters back */
function lxFsOpen(k){ BR2.pop=null; BR2.fsh=k; BR2.fsk={flt:BR2.flt[k],fx:{...(BR2.fx[k]||{})}}; render(true); $("#lxFT")?.focus({preventScroll:true}); }
function lxFsEnd(back){ const k=BR2.fsh; if(!k) return; if(back){ BR2.flt[k]=BR2.fsk.flt; BR2.fx[k]=BR2.fsk.fx; } BR2.fsh=null; render(true); $(`[data-lx-fs="${k}"]`)?.focus({preventScroll:true}); }
function lxFsSet(k,g,v){ if(g) (BR2.fx[k]||(BR2.fx[k]={}))[g]=v; else BR2.flt[k]=v; BR2.page[k]=0; render(true); }
document.addEventListener("click",e=>{ const t=e.target.closest("[data-lx-fs],[data-lx-fx],[data-lx-fg]"); if(!t) return; const d=t.dataset;
  if(d.lxFs){ lxFsOpen(d.lxFs); return; }
  if(d.lxFg){ lxFsSet(...d.lxFg.split("|")); return; }
  if(d.lxFx==="reset"){ const k=BR2.fsh; BR2.flt[k]="Any"; BR2.fx[k]={}; BR2.page[k]=0; render(true); return; }
  lxFsEnd(d.lxFx==="cancel"); });
document.addEventListener("change",e=>{ const d=e.target.dataset||{}; if(d.lxFsel!==undefined){ lxFsSet(...d.lxFsel.split("|"),e.target.value); return; }
  if(d.lxFd){ const [k,g,p]=d.lxFd.split("|"), v=lxF(k,g), a=/\.\./.test(v)?v.split(".."):["",""]; a[p==="from"?0:1]=e.target.value; lxFsSet(k,g,a[0]||a[1]?a.join(".."):"Any"); } });
addEventListener("hashchange",()=>{ BR2.fsh=null; });

/* keyboard: stay inside the open sheet, Escape closes it */
function fsTrap(e,sh,close){ if(e.key==="Escape"){ if(e.defaultPrevented) return; e.preventDefault(); close(); return; } if(e.key!=="Tab") return;
  const f=[...sh.querySelectorAll('a[href],button:not([disabled]):not([tabindex="-1"]),input:not([disabled]),select:not([disabled]),textarea,[contenteditable=true]')].filter(x=>x.offsetParent!==null||x.type==="checkbox"); if(!f.length) return; const a=document.activeElement;
  if(!sh.contains(a)){ e.preventDefault(); f[0].focus(); } else if(e.shiftKey&&(a===f[0]||a.tabIndex===-1)){ e.preventDefault(); f[f.length-1].focus(); } else if(!e.shiftKey&&a===f[f.length-1]){ e.preventDefault(); f[0].focus(); } }
document.addEventListener("keydown",e=>{ if(M.open) return; const s=$(".lx-fsh"); if(s) fsTrap(e,s,()=>lxFsEnd(true)); });

/* ---------- form sheet: o={id,ic,plus,title,sub,wide,body,foot} ---------- */
const fsShell=o=>`<div class="cnc-scrim" data-fs-cancel></div><aside class="cnc-sheet adm-sh fs${o.wide?" wide":""}" role="dialog" aria-modal="true" aria-labelledby="fsH"><form id="${o.id}" novalidate autocomplete="off"><header class="cnc-shh"><div class="fs-h"><span class="fs-ic" aria-hidden="true">${I(o.ic)}${o.plus?`<i>${I("plus")}</i>`:""}</span><h2 id="fsH" tabindex="-1">${esc(o.title)}</h2>${o.sub?`<p>${esc(o.sub)}</p>`:""}</div><button type="button" class="cnc-x" data-fs-cancel aria-label="Close">${I("x")}</button></header><div class="cnc-shb">${o.body}</div><footer class="cnc-shf">${o.foot}</footer></form></aside>`;
const fsFoot=(l,no,off)=>`<button type="button" class="btn sec" data-fs-cancel>${no||"Cancel"}</button><button type="submit" class="btn pri"${off?" disabled":""}>${l}</button>`;
const fsNote=(t,c)=>`<p class="fs-note${c?" "+c:""}">${t}</p>`;
const fsStat=(f,key,label,sub,head)=>`<div class="br2f"><span class="br2fl">${head||"Status"}</span><label class="br2tg fs-tg"><input type="checkbox" role="switch" id="br2f-${key}" data-br2-in="${key}"${f.v[key]?" checked":""}><span class="br2sw" aria-hidden="true"></span><span><b>${label}</b><small>${sub}</small></span></label></div>`;
const fsMore=f=>`<label class="adm-cb fs-more"><input type="checkbox" class="ck" id="fs-more" data-fs-more${f.more?" checked":""}><span>Keep this open to add another</span></label>`;
/* text field with a live counter */
const fsCt=(key,n,max)=>`<small class="fs-ct" data-ct="${key}" data-max="${max}">${n}/${max}</small>`;
function fsIn(f,key,label,ph,o){ let h=br2In(f,key,label,ph,o); if(o&&o.max) h=h.replace("<input ",`<input maxlength="${o.max}" `).replace(/<\/div>$/,fsCt(key,String(f.v[key]||"").length,o.max)+"</div>"); if(o&&o.off) h=h.replace("<input ","<input disabled "); return h; }

/* ---------- leave without saving? ---------- */
const fsSnap=f=>JSON.stringify([f.v,f.rt?Object.entries(f.rt).map(([k,o])=>[k,cmpClean(o.dh||"")]):0,f.perm?[...f.perm].sort():0]);
const fsDirty=f=>!!f&&f.s0!=null&&fsSnap(f)!==f.s0;
function fsWhat(f){ const [a,r]=JSON.parse(f.s0), v=f.v, n=Object.keys(v).filter(k=>JSON.stringify(v[k])!==JSON.stringify(a[k])).length;
  if(f.set==="platform-settings") return f.tab==="social"?`You changed ${lxN(n,"social link")}. If you leave now, the website keeps the old ${n===1?"link":"links"}.`:`You changed ${lxN(n,"setting")}. If you leave now, the old ${n===1?"value stays":"values stay"}.`;
  if(f.set==="static-pages"&&f.id){ const c=(r||[]).filter(([k,h])=>cmpClean(f.rt[k].dh||"")!==h).map(([k])=>k==="desc"?"English":"Arabic"); return `You edited the ${c.length?c.join(" and ")+" content":"page"}. Save a draft to keep your changes without publishing them.`; }
  return f.id?"Your changes aren’t saved. If you leave now, everything stays as it was.":"What you added isn’t saved. If you leave now, you’ll need to start again."; }
const fsAsk=(f,fn)=>lxAsk("r","info-circle","Leave without saving?",fsWhat(f),"","Discard changes",fn,"Keep Editing");
/* called first by the route listener in app.html, so it also covers the sidebar, tabs and the browser's Back button */
function fsGuard(e){ const f=BR2.form, to=location.hash.slice(1); if(!f||!f.h||to===f.h||!fsDirty(f)) return false; e.stopImmediatePropagation(); history.replaceState(null,"","#"+f.h); if(M.open) M.close(); fsAsk(f,()=>{ BR2.form=null; location.hash=to; }); return true; }
/* another click handler may draw the page between the hash change and the guard: wait for the answer first */
function fsHold(){ const f=BR2.form; return !!f&&!!f.h&&location.hash.slice(1)!==f.h&&fsDirty(f); }
addEventListener("beforeunload",e=>{ if(fsDirty(BR2.form)) e.preventDefault(); });
document.addEventListener("click",e=>{ if(e.target.closest("[data-fs-cancel]")) admClose(); });
document.addEventListener("change",e=>{ if(e.target.dataset&&e.target.dataset.fsMore!==undefined&&BR2.form) BR2.form.more=e.target.checked; });
document.addEventListener("input",e=>{ const k=e.target.dataset&&e.target.dataset.br2In, c=k&&document.querySelector(`[data-ct="${k}"]`); if(c) c.textContent=`${e.target.value.length}/${c.dataset.max}`; });
document.addEventListener("keydown",e=>{ if(M.open) return; const s=$(".cnc-sheet.fs"); if(s) fsTrap(e,s,admClose); });

/* ---------- access: what the person you are logged in as may do ---------- */
const FS_ACC={countries:"Catalog/Countries",interests:"Catalog/Interests","places-moods":"Catalog/Places and moods","roles-to-play":"Catalog/Roles to play","creator-tags":"Creators/Creator tags","governance-tags":"Content/Governance tags","leave-reasons":"Content/Leave reasons",faqs:"Content/FAQs","static-pages":"Content/Static pages",admins:"Core/Admins",roles:"Core/Roles","activity-logs":"Core/Activity","user-activities":"Core/Activity","user-sessions":"Core/User sessions","platform-settings":"Core/Settings","deletion-requests":"Creators/Account deletion requests"};
const FS_PAGE={roles:"Roles & permissions",admins:"Admins","activity-logs":"Activity logs","user-activities":"User activities","user-sessions":"User sessions","platform-settings":"Platform settings","deletion-requests":"Account deletion requests"};
const fsTitle=r=>FS_PAGE[r]||(SET[r]?SET[r].title:r);
const admCan=(r,a)=>!ADM.as||!FS_ACC[r]||ADM.as.perm.has(`${FS_ACC[r]}/${a}`);
const admRoute=()=>(admParse(location.hash.slice(1))||{}).r;
function admAllow(l){ if(!ADM.as) return true; const r=admRoute(); if(!r||/^(View|Timeline|Version|Preview|Export)/.test(l)) return true;
  return admCan(r,/^Delete/.test(l)?"Delete":/^(Add|Duplicate|New)/.test(l)?"Create":/^Log in as/.test(l)?"Log in as":r==="user-sessions"?"Sign out":"Edit"); }
const fsNoAcc=r=>{ const a=ADM.as, t=esc(fsTitle(r)); return br2Head(t,"","")+`<section class="br2card">${br2Empty(I("lock"),"",`You don’t have access to ${t}`,`${a.roles.length?`Your role${a.roles.length>1?"s":""} (${esc(a.roles.join(", "))}) ${a.roles.length>1?"don’t":"doesn’t"} include “${esc(admPl(FS_ACC[r]+"/View"))}”`:"You don’t have a role yet"}. Ask a super admin if you need it.`,`<a class="btn sec" href="#overview">Back To Dashboard</a>`)}</section>`; };
const fsRo=r=>ADM.as&&FS_ACC[r]&&!admCan(r,r==="user-sessions"?"Sign out":"Edit")&&!/^(activity-logs|user-activities|deletion-requests)$/.test(r)?`<p class="fs-ro">${I("lock")}<span>View only: your role can see ${esc(fsTitle(r).replace(/^\w(?!AQ)/,m=>m.toLowerCase()))} but not change ${r==="platform-settings"||SET[r]||/s$/.test(r)?"them":"it"}.</span></p>`:"";
