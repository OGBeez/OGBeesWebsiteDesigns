/* =====================================================================
   45 · List tools (prefix lx): what every admin and settings list shares
   Row selection + bulk bar (creators table .fbar.fb3), sortable columns, on/off switch
   in the row, quick-action icons (.rqa), more filter groups with removable chips,
   summary cards (.skps/.skp from Status requests) and CSV export.
   br2Table / br2Toolbar (10-brands.js) call the lx* hooks; admList (50-admin.js) turns them on.
   State lives in BR2: sort{list:{c,d}} · sel{list:Set} · fx{list:{group:value}}
   ===================================================================== */
BR2.sort={}; BR2.sel={}; BR2.fx={};
const LX_BULK={}, LX_TG={}; /* list key → what bulk buttons and row switches do */
const lxSel=k=>BR2.sel[k]||(BR2.sel[k]=new Set());
const lxN=(n,one,many)=>`${fmt(n)} ${n===1?one:many||one+"s"}`;

/* ---------- table parts ---------- */
function lxTh(k,c){ const s=BR2.sort[k], on=s&&s.c===c.k; if(!c.s) return c.l;
  return `<button type="button" class="lx-so${on?" on":""}" data-lx-sort="${k}|${c.k}">${c.l}${I(on?(s.d>0?"chevron-up":"chevron-down"):"chevron-down")}</button>`; }
const lxAria=(k,c)=>{ const s=BR2.sort[k]; return c.s?` aria-sort="${s&&s.c===c.k?(s.d>0?"ascending":"descending"):"none"}"`:""; };
function lxSort(k,rows,cols){ const s=BR2.sort[k], c=s&&cols.find(x=>x.k===s.c); if(!c||!c.s) return rows;
  return rows.map((r,i)=>[c.s(r),i,r]).sort((a,b)=>{ const x=a[0], y=b[0]; if(x===y) return a[1]-b[1]; if(x==null||x==="") return 1; if(y==null||y==="") return -1; /* empty values stay last */
    return s.d*(typeof x==="number"&&typeof y==="number"?x-y:String(x).localeCompare(String(y),"en",{numeric:true})); }).map(x=>x[2]); }
const lxTg=(k,id,on,name)=>`<label class="br2tg lx-tg"><input type="checkbox" role="switch" data-lx-tg="${k}|${esc(id)}" aria-label="${esc(name)} is active"${on?" checked":""}><span class="br2sw"></span><span class="lx-tl">${on?"Active":"Inactive"}</span></label>`;
/* quick: [icon, tooltip, action, "d" for red, reason when it can't be used] */
const lxActs=(k,id,quick,menu,i,n)=>`<span class="rqa lx-qa">${quick.map(([ic,l,a,c,why])=>`<button type="button" class="br2dots lx-q${c?" "+c:""}" data-tip="${esc(why||l)}" aria-label="${esc(l)}"${why?' aria-disabled="true"':` data-br2-act="${a}"`}>${I(ic)}</button>`).join("")}${menu?admMenu(k,id,menu,i,n):""}</span>`;
const lxShare=(n,max)=>`<span class="prog lx-sh"><span class="b"><i style="width:${max?Math.round(n/max*100):0}%"></i></span></span>`;
const lxFlag=w=>w.length?`<span class="lx-fl" role="img" tabindex="0" aria-label="Needs attention: ${esc(w.join(", "))}" data-tip="${esc(w.join(" · "))}">${I("warning-2")}</span>`:"";

/* ---------- summary cards ---------- */
const lxKpis=l=>`<div class="skps lx-k">${l.map(([ic,t,a,b,c,txt])=>`<div class="skp"><span class="ski ${t}">${I(ic)}</span><span class="skt"><span>${esc(a)}</span><b${txt?` class="lx-kt" title="${esc(b)}"`:""}>${esc(b)}</b><small title="${esc(c)}">${esc(c)}</small></span></div>`).join("")}</div>`;

/* ---------- filters ---------- */
const lxF=(k,id)=>(BR2.fx[k]||{})[id]||"Any";
const lxFon=(k,more)=>(more||[]).filter(g=>lxF(k,g.id)!=="Any").length;
const lxGroups=(k,more)=>(more||[]).map(g=>`<b>${g.l}</b>${["Any",...g.opts].map(o=>`<button type="button" role="menuitemradio" aria-checked="${lxF(k,g.id)===o}" data-lx-flt="${k}|${g.id}|${esc(o)}">${o==="Any"?"All":esc(o)}${lxF(k,g.id)===o?I("check"):""}</button>`).join("")}`).join("");
function lxOn(k,l,more){ const a=[...(BR2.flt[k]!=="Any"?[[l,BR2.flt[k],""]]:[]),...(more||[]).filter(g=>lxF(k,g.id)!=="Any").map(g=>[g.l,lxF(k,g.id),g.id])];
  return a.length?`<div class="lx-on"><span>Active filters</span>${a.map(([n,v,id])=>`<button type="button" class="br2chip" data-lx-rm="${k}|${id}" aria-label="Remove filter ${esc(n)}: ${esc(v)}">${esc(n)}: ${esc(v)}${I("x")}</button>`).join("")}${a.length>1?`<button type="button" class="lx-lk" data-lx-rm="${k}|*">Clear all</button>`:""}</div>`:""; }
const LX_WHEN={id:"when",l:"Date",opts:["Today","Last 7 days","Last 30 days"]};
const lxWhen=(k,ts)=>{ const v=lxF(k,"when"); return v==="Any"||(v==="Today"?admDate(ts)===admDate(ADM_NOW):ADM_NOW-ts<=(v==="Last 7 days"?7:30)*ADM_DAY); };

/* ---------- bulk bar: b={id(row), one, many, acts:[[key,icon,label,"p|s|d"]]} ---------- */
function lxBar(k,b,rows,page){ const s=lxSel(k), n=s.size; if(!n) return "";
  return `<section class="fbar fb3 lx-bar" role="region" aria-label="Bulk actions"><div class="sm1"><span class="cnt" aria-hidden="true">${fmt(n)}</span><span class="st" role="status" aria-live="polite">${n===rows.length&&n>1?`All ${lxN(n,b.one,b.many)} selected`:`${lxN(n,b.one,b.many)} selected`}</span>${n<rows.length?`<button type="button" class="lk" data-lx-all="${k}">Select all ${fmt(rows.length)}</button>`:""}</div><span class="dv" aria-hidden="true"></span><div class="acts">${b.acts.map(([a,ic,l,c])=>`<button type="button" class="ba ${c}" data-lx-bulk="${k}|${a}" aria-label="${l}">${I(ic)}<span>${l}</span></button>`).join("")}</div><button type="button" class="cl" data-lx-none="${k}" aria-label="Clear selection" data-tip="Clear selection">${I("x")}</button></section>`; }
const LX_LAST={}; /* what is on screen, so "select all" knows the rows */

/* ---------- export and confirm ---------- */
function lxCsv(file,head,rows,one,many){ const u=URL.createObjectURL(new Blob(["\ufeff"+[head,...rows].map(r=>r.map(c=>`"${String(c==null?"":c).replace(/"/g,'""').replace(/^([=+\-@])/,"'$1")}"`).join(",")).join("\r\n")],{type:"text/csv"})), a=document.createElement("a"); a.href=u; a.download=file+"-sample.csv"; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),4000);
  yToast("ok","Export started",`${lxN(rows.length,one,many)} as a CSV file. Sample data.`); }
function lxAsk(tone,icon,title,body,card,label,fn){ xModal("br2dlg",br2DlgHtml(I(icon),tone,title,body,card,`<button type="button" class="btn sec" data-mclose>Cancel</button><button type="button" class="btn ${tone==="r"?"ylred":"pri"}" data-lx-go>${label}</button>`)); M.dataset.lx="1"; lxAsk.fn=fn; $("#xdT",M).focus(); }
M.addEventListener("click",e=>{ if(!M.dataset.lx||!e.target.closest("[data-lx-go]")) return; const f=lxAsk.fn; M.close(); f&&f(); });
M.addEventListener("close",()=>{ delete M.dataset.lx; });
addEventListener("hashchange",()=>{ if(M.open&&M.dataset.lx) M.close(); });

/* ---------- events ---------- */
document.addEventListener("click",e=>{ const t=e.target.closest("[data-lx-sort],[data-lx-flt],[data-lx-rm],[data-lx-all],[data-lx-none],[data-lx-bulk]"); if(!t) return; const d=t.dataset;
  if(d.lxSort){ const [k,c]=d.lxSort.split("|"), s=BR2.sort[k]; BR2.sort[k]=!s||s.c!==c?{c,d:1}:s.d>0?{c,d:-1}:null; BR2.page[k]=0; render(true); return; } /* A–Z, Z–A, then back to the usual order */
  if(d.lxFlt){ const [k,g,v]=d.lxFlt.split("|"); (BR2.fx[k]||(BR2.fx[k]={}))[g]=v; BR2.pop=null; BR2.page[k]=0; render(true); $(`[data-br2-pop="flt-${k}"]`)?.focus(); return; }
  if(d.lxRm){ const [k,g]=d.lxRm.split("|"); if(!g||g==="*") BR2.flt[k]="Any"; if(g==="*") BR2.fx[k]={}; else if(g) BR2.fx[k][g]="Any"; BR2.page[k]=0; render(true); $(`[data-br2-pop="flt-${k}"]`)?.focus(); return; }
  if(d.lxAll){ (LX_LAST[d.lxAll]||[]).forEach(id=>lxSel(d.lxAll).add(id)); render(true); return; }
  if(d.lxNone){ lxSel(d.lxNone).clear(); render(true); $(`[data-lx-page="${d.lxNone}"]`)?.focus(); return; }
  const [k,a]=d.lxBulk.split("|"); LX_BULK[k]&&LX_BULK[k](a,[...lxSel(k)]); });
document.addEventListener("change",e=>{ const t=e.target, d=t.dataset; if(!d) return;
  if(d.lxRow){ const [k,id]=d.lxRow.split("|"); t.checked?lxSel(k).add(id):lxSel(k).delete(id); render(true); return; }
  if(d.lxPage){ const s=lxSel(d.lxPage); document.querySelectorAll(`[data-lx-row^="${d.lxPage}|"]`).forEach(x=>{ const id=x.dataset.lxRow.split("|")[1]; t.checked?s.add(id):s.delete(id); }); render(true); return; }
  if(d.lxTg){ const [k,id]=d.lxTg.split("|"); LX_TG[k]&&LX_TG[k](id,t.checked); } });
