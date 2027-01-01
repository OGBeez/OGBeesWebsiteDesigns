/* ======================= Concept tracking as a popup over the concept page =======================
   Same frame as the dashboard popups (65) and the same sections as the tracking page (40), so every action works the same.
   Video reviews open as a side sheet above it; dialogs open on top and come back here. The full page stays at #concept-<id>-tracking. */
const CTK={id:null,y:0,fresh:false};
function ctkHtml(k){ if(CTK.id!==k.id) return ""; const {attn,body}=vCncTrack(k,"","popup"), cp=cncCamp(k.camp), br=cncBrand(cp.brand), fresh=CTK.fresh, was=$(".ctk"); CTK.fresh=false; if(was&&!fresh) CTK.y=was.scrollTop;
  cncAfter(()=>{ const b=$(".ctk"); if(!b) return; b.scrollTop=CTK.y; if(!M.open&&!CNC.sheet&&!b.contains(document.activeElement)) $("#ctkT").focus({preventScroll:true}); });
  return `<div class="ctk-w"><section class="ctk${fresh?" in":""}" role="dialog" aria-modal="true" aria-labelledby="ctkT"><div class="ds-top"><p>${I("circle-check")}Concept tracking</p><button type="button" class="ds-x" data-ctk-x aria-label="Close">${I("x")}</button></div>
  <div class="ctk-b"><header class="cnc-hdr">${cncLogo(cp.brand)}<div class="cnc-hdt"><h2 id="ctkT" tabindex="-1">${esc(k.en)} ${cncSt(k.status)}${typeTag(k.type)}</h2><p>#${k.no} · ${esc(cp.name)} (${esc(br.name)})</p></div><a class="btn sec" href="#concept-${k.id}-tracking">Open Full Page</a></header>${cncAttnBar(attn)}${body}<p class="note">Sample data for design review.</p></div></section></div>`; }
function ctkShut(){ const id=CTK.id; if(!id) return; CTK.id=null; CNC.sheet=null; render(true); $(`[data-ctk="${CSS.escape(id)}"]`)?.focus({preventScroll:true}); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-ctk]"); if(b){ CNC.pop=null; CTK.id=b.dataset.ctk; CTK.y=0; CTK.fresh=true; render(true); return; }
  if(CTK.id&&(e.target.closest("[data-ctk-x]")||e.target.classList.contains("ctk-w"))) ctkShut(); });
document.addEventListener("keydown",e=>{ if(!CTK.id||M.open||CNC.sheet||CNC.pop) return; const b=$(".ctk"); if(!b||e.key!=="Escape"&&e.key!=="Tab") return; if(e.key==="Escape") e.stopPropagation(); fsTrap(e,b,ctkShut); },true);
addEventListener("hashchange",()=>{ CTK.id=null; },true);
