/* Chart details: hover any part of a chart (or tap it on a phone) to see what it is, its value and its share.
   Parts carry data-ct from drTip(); the same #tip box is used, so it also shows above popups. */
const ctN=(t,c,x)=>{ const e=document.createElement(t); if(c) e.className=c; if(x!==undefined&&x!=="") e.textContent=x; return e; };
let ctOn=null;
/* a legend row lights its part of the chart, and the other way round */
const ctPair=el=>{ const box=el.closest(".dr-bar,.dr-ring"), row=el.closest(".dr-l li,.dr-steps li"); if(!box&&!row) return [];
  const chart=box||row.parentNode.previousElementSibling, list=box?box.nextElementSibling:row.parentNode; if(!chart||!chart.matches(".dr-bar,.dr-ring")) return [];
  const parts=[...chart.querySelectorAll("[data-ct]")], rows=list&&list.matches(".dr-l,.dr-steps")?[...list.children]:[], name=x=>{ const i=x.querySelector("i"); return i?i.className:""; };
  const part=box?el:parts.find(p=>p.getAttribute("class")===name(row)); return part?[chart,part,rows.find(r=>name(r)===part.getAttribute("class"))]:[]; };
function ctLight(el){ $$(".ct-lit,.ct-hot").forEach(x=>x.classList.remove("ct-lit","ct-hot")); if(!el) return; const [c,p,r]=ctPair(el); if(c){ c.classList.add("ct-lit"); p.classList.add("ct-hot"); if(r) r.classList.add("ct-hot"); } else if(el.dataset.ct&&el.parentNode.matches(".dr-mc,.dr-stg,.dr-cols,.dr-scale>div,.dr-gauge svg")){ el.parentNode.classList.add("ct-lit"); el.classList.add("ct-hot"); } }
const ctCol=el=>{ const q=el.matches("g")?el.querySelector("circle"):el.matches("i,path")?el:el.querySelector("i:not(.track)"); if(!q) return ""; const s=getComputedStyle(q); return q.matches("circle")?s.fill:q.matches("path")?s.stroke:s.backgroundColor; };
function ctShow(el,x,y){ let d; try{ d=JSON.parse(el.dataset.ct); }catch(_){ return; }
  if(tipFor!==el){ clearTimeout(tipT); tipFor=el; tipEl.textContent=""; tipEl.className="ct";
    const h=ctN("span","l",d.l), c=ctCol(el); if(c&&!d.r){ const k=ctN("i"); k.style.background=c; h.prepend(k); } tipEl.append(h);
    const v=ctN("b","",d.v); if(d.u) v.append(" ",ctN("small","",d.u)); tipEl.append(v); if(d.s) tipEl.append(ctN("span","s",d.s));
    (d.r||[]).forEach(r=>{ const p=ctN("span","r"), i=ctN("i"), q=el.querySelector("i."+r[2]); if(q) i.style.background=getComputedStyle(q).backgroundColor; p.append(i,ctN("em","",r[0]),ctN("strong","",fmt(r[1]))); tipEl.append(p); });
    if(d.n) tipEl.append(ctN("span","n",d.n)); tipUp(); tipEl.classList.add("on"); }
  const w=tipEl.offsetWidth, H=tipEl.offsetHeight, top=y-H-14; tipEl.style.left=Math.max(8,Math.min(innerWidth-w-8,x-w/2))+"px"; tipEl.style.top=(top<8?y+20:top)+"px"; }
const ctAt=e=>e.target.closest?e.target.closest("[data-ct]"):null;
if(matchMedia("(hover:hover)").matches) document.addEventListener("mousemove",e=>{ const el=ctAt(e), row=!el&&e.target.closest&&e.target.closest(".dr-l li,.dr-steps li"), at=el||row||null;
  if(at!==ctOn){ ctOn=at; ctLight(at); if(!el&&tipEl.classList.contains("ct")) hideTip(); } if(el) ctShow(el,e.clientX,e.clientY); });
document.addEventListener("mouseleave",()=>{ ctOn=null; ctLight(null); if(tipEl.classList.contains("ct")) hideTip(); });
/* touch: tap a part to see it, tap elsewhere to close; parts inside a link or button keep that action */
let ctTouch=false; document.addEventListener("pointerdown",e=>{ ctTouch=e.pointerType==="touch"; },true);
document.addEventListener("click",e=>{ const tr=e.target.closest&&e.target.closest(".dr-tb tr.go .m[data-ct]"); if(tr){ tr.closest("tr").querySelector("a").click(); return; } /* the bar lies above the row link */
  if(!ctTouch) return; const el=ctAt(e), a=el&&el.closest("a,button")||el&&el.querySelector("a"); ctLight(el&&!a?el:null); if(el&&!a) ctShow(el,e.clientX,e.clientY); });
