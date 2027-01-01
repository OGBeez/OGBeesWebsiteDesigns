/* =====================================================================
   Sample rows behind page 1 of Campaigns, Concepts and Concept requests.
   Everything here is made up. The totals come from CMP_BASE, CNC_TOT and CNC_RTOT,
   so tabs, search, filters and page numbers count real rows. The rows are linked:
   request -> creator + concept -> campaign -> brand. (More creators: CX in app.html.)
   ===================================================================== */
(function(){
  const MON="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "), NOW=Date.UTC(2026,11,20), DAY=864e5;
  const dt=n=>new Date(NOW-Math.round(n)*DAY), lab=n=>{ const d=dt(n); return `${MON[d.getUTCMonth()]} ${d.getUTCDate()}${d.getUTCFullYear()<2026?", "+d.getUTCFullYear():""}`; }, num=n=>{ const d=dt(n); return d.getUTCFullYear()*1e4+(d.getUTCMonth()+1)*100+d.getUTCDate(); };
  const left=(tot,arr,f)=>tot-arr.filter(f).length, rep=(n,v)=>Array(Math.max(0,n)).fill(v), slug=s=>s.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g,"-");
  /* spread b evenly through a, so statuses are mixed like in a real list */
  const mix=(a,b)=>{ const o=a.slice(), st=(a.length+1)/(b.length+1); b.forEach((x,i)=>o.splice(Math.round(st*(i+1))+i,0,x)); return o; };

  const BR=[["raw-african","رو أفريكان","Vitamin C glow serum","Bathroom, morning light","Skincare fan",["Skincare","Beauty"],["serum","lipstick","perfume","yoga"]],["breadfast","بريدفاست","Fresh breakfast box","Kitchen, daytime","Home cook",["Food","Family"],["pasta","latte","acai","burger"]],["juhayna","جهينة","Yogurt cups","Home, daytime","Everyday snacker",["Food","Health"],["acai","latte","pasta","sunset"]],["oppo","أوبو","Reno12","On the go","Phone photographer",["Tech","Photography"],["phone","laptop","suitcase","sunset"]],["rabbit","رابيت","Snack bundle","Home, evening","Busy student",["Groceries","Delivery"],["burger","acai","latte","pasta"]],["homzmart","هومزمارت","Cushion set","Living room","Home stylist",["Home","Decor"],["candle","plant","latte","perfume"]],["cottonil","قطونيل","Cotton basics pack","Bedroom","Parent",["Fashion","Kids"],["jeans","sneakers","handbag","yoga"]],["noon","نون","Home and tech picks","Home, daytime","Online shopper",["Shopping","Fashion"],["handbag","perfume","phone","sneakers"]]];
  const SE=[["Eid","العيد"],["Weekend","نهاية الأسبوع"],["Mother’s Day","عيد الأم"],["Road trip","رحلات الطريق"],["Match day","يوم الماتش"],["Rainy day","الأيام الممطرة"],["Payday","يوم المرتب"],["New year","السنة الجديدة"],["Exam season","موسم الامتحانات"],["Family night","سهرة العيلة"],["Early morning","الصباح الباكر"],["Beach season","موسم البحر"],["Spring","الربيع"],["Autumn","الخريف"],["White Friday","الجمعة البيضاء"],["Back home","الرجوع للبيت"],["Long flight","السفر الطويل"],["Moving day","يوم النقل"],["Picnic","النزهة"],["Desert camp","التخييم"]];
  const NO=[["essentials","أساسيات"],["favourites","مفضلات"],["moments","لحظات"],["stories","حكايات"],["picks","اختيارات"],["treats","هدايا"],["finds","اكتشافات"],["refresh","تجديد"],["ideas","أفكار"],["memories","ذكريات"],["surprises","مفاجآت"],["checklist","قائمة"],["secrets","أسرار"],["tips","نصائح"],["mood","أجواء"],["challenge","تحدي"]];
  const AMS=["Mariam Fouad","Omar Nabil","Salma Adel","Youssef Ali","Nada Samy"], FACE={"Mariam Fouad":"mariam","Salma Adel":"salma"};

  /* ---- campaigns ---- */
  const cs=k=>left(CMP_BASE[k],OB_CAMPAIGNS,c=>c.status===k);
  const cst=[...mix(rep(cs("Published"),"Published"),rep(cs("Draft"),"Draft")),...mix(rep(cs("Completed"),"Completed"),rep(cs("Canceled"),"Canceled"))], cno=Math.min(...OB_CAMPAIGNS.map(c=>c.num)), live=cs("Published")+cs("Draft");
  const FEW={2:3,5:4,[live+31]:7,[live+9]:4,[live+14]:3,[live+20]:5,[live+70]:3,[live+90]:5};
  cst.forEach((status,i)=>{
    const [bid,bar,prod,,,ints,med]=BR[FEW[i]??[0,1,2,6][(i*3+(i>>3))%4]], se=SE[i%20], no=NO[(i+(i/20|0))%16], t=`${se[0]} ${no[0]}`, am=AMS[(i*2+(i%3))%5], ago=i<live?54+i*.6:90+(i-live)*1.5, day=status==="Draft"?0:status==="Published"?Math.round(ago)-5:14+i%13, budget=12000+i*7%9*4000;
    CMP_MORE.push({id:slug(t),num:cno-1-i,brandId:bid,type:i%4===3?"Activation":"UGC",status,created:lab(ago),ts:num(ago),am,amFace:FACE[am],
      en:{t,d:`Show how ${prod} fits into your ${se[0].toLowerCase().replace("eid","Eid").replace("white friday","White Friday").replace("mother’s day","Mother’s Day")} plans, in your own style.`,r:"Film in daylight and show the product clearly."},ar:{t:`${no[1]} ${se[1]}`,d:`شاركونا ${no[1]} ${se[1]} مع ${bar} بطريقتكم.`,r:"صوّروا في ضوء النهار وأظهروا المنتج بوضوح."},
      concepts:0,waiting:0,del:0,total:0,review:0,day,noUpd:status==="Published"?i%7:0,lateN:0,budget,spent:0,deduct:0,interests:ints,post:{on:i%3>0,pl:i%3>1?["Instagram","TikTok"]:["Instagram"],code:i%2===0,ins:true},media:status==="Draft"?[]:med,dd:[0,0,0,0],slots:[0,0],appsWaiting:0,accRate:0,appTxt:"No applications yet",_b:i,
      ...(status==="Completed"?{doneDays:day,ended:lab(ago-day),reason:"All videos delivered"}:status==="Canceled"?{ended:lab(ago-day),reason:["Brand moved the dates","Budget moved to another campaign","Product out of stock"][i%3],by:am}:{})});
  });

  /* ---- concepts: each one sits in a campaign that fits its status ---- */
  const ks=f=>OB_CONCEPTS.filter(f).length, P=CNC_TOT.Published-ks(c=>c.status==="Published"), act=CNC_TOT.Active-ks(c=>c.active), dr=CNC_TOT.Draft-ks(c=>c.status==="Draft"), rest=CNC_TOT.All-OB_CONCEPTS.length-P-dr, canc=Math.round(rest*.3);
  const kst=[...mix([...rep(act,"A"),...rep(34,"P")],rep(dr,"Draft")),...mix(rep(P-act-34,"P"),mix(rep(rest-canc,"Completed"),rep(canc,"Canceled")))], pool={}, kno=Math.min(...OB_CONCEPTS.map(c=>c.no));
  const by=s=>pool[s]||(pool[s]={i:0,a:CMP_MORE.filter(c=>c.status===s)}), take=s=>{ const p=by(s); return p.a[p.i++%p.a.length]; };
  const KIND={Product:[["unboxing","فتح العلبة","Open the box on camera and show your first reaction.","افتحوا العلبة قدام الكاميرا وورّونا أول رد فعل."],["first try","أول تجربة","Try it for the first time and say what you really think.","جرّبوه لأول مرة وقولوا رأيكم بصراحة."],["daily routine","الروتين اليومي","Show how you use it on a normal day.","ورّونا بتستخدموه إزاي في يوم عادي."]],Service:[["promo code","كود الخصم","Use your promo code and show each step.","استخدموا كود الخصم وورّونا كل خطوة."]],"Branch visit":[["store visit","زيارة الفرع","Visit the branch and film the experience.","زوروا الفرع وصوّروا التجربة."]]};
  kst.forEach((s,i)=>{
    const status=s==="A"||s==="P"?"Published":s, c=take(s==="A"?"Published":s==="Draft"?(i%3===2?"Published":"Draft"):s==="P"?(i<act+34+dr?"Published":"Completed"):s), b=BR.find(x=>x[0]===c.brandId), type=["Product","Product","Service","Product","Branch visit"][i%5], kd=KIND[type][i%KIND[type].length], n=i%5===4?4:5+i*5%8, tiers=[[1,2],[1,2,3],[1],[2,3],[1,2]][(i*3)%5];
    let id=slug(`${c.en.t} ${kd[0]}`); if(cncOf(id)) id+="-"+i;
    CNC_MORE.push({id,no:kno-1-i,en:`${c.en.t} ${kd[0]}`,ar:`${c.ar.t} – ${kd[1]}`,den:kd[2],dar:kd[3],camp:c.id,type,status,active:s==="A",tiers,att:status==="Draft"?0:status==="Canceled"?Math.round(n/3):n,slots:n,min:15+i%3*5,max:30+i%3*15,
      qs:i%3===0?[]:[{stage:"before",type:"Text",req:true,en:"Have you used this brand before?",ar:"استخدمتي البراند ده قبل كده؟"}],appsBase:status==="Draft"?0:n+1+i%4,wBase:0,
      products:type==="Service"?`${b[2]} (promo code)`:type==="Product"?`${b[2]} (gifted)`:`Free ${b[2].toLowerCase()} at the branch`.replace("reno12","Reno12").replace("vitamin c","Vitamin C"),place:type==="Branch visit"?"Branch, daytime":b[3],role:b[4],channels:["Instagram Reels","TikTok","Instagram Reels, TikTok"][i%3],interests:b[5].join(", "),reminder:"Show the product label.",team:[],act:[],_s:s});
  });

  /* ---- requests: open slots and waiting applications sit on 5 active concepts ---- */
  const rl=(k,st)=>left(CNC_RTOT[k],OB_REQUESTS,r=>r.st===st), W=rl("Waiting","Applicant"), B=rl("Backup","Backup"), A0=rl("Approved","Admin approved"), R0=rl("Rejected","Admin rejected"), X=CNC_RTOT.All-OB_REQUESTS.length-W-B-A0-R0;
  const actv=CNC_MORE.filter(k=>k._s==="A"), open=actv.filter((k,i)=>i%2===0).slice(0,5), used=[], cur={}, out=[];
  open.forEach((k,i)=>{ k.slots=12+i*2; k.att=k.slots-3-i%3; });
  let ap=A0; for(const k of [...actv,...CNC_MORE.filter(k=>k._s==="P")]){ if(!ap) break; if(k.att>ap){ k.att=ap; if(!open.includes(k)) k.slots=ap; } ap-=k.att; k.appsBase=0; used.push(k); }
  const took={}, next=(t,k)=>{ for(let i=cur[t]||0;i<CX.length;i++) if(CX[i].tier===t&&CX[i].warn<2&&!(took[k.id]||(took[k.id]=new Set())).has(CX[i].id)){ cur[t]=i+1; return CX[i]; } cur[t]=0; return next(t,k); }, YN=["Yes, for about a year","Yes, once or twice","No, first time","Yes, I buy it every month"];
  const hot=[]; let q=0;
  const add=(k,st)=>{ const i=q++, wait=st==="Applicant"||st==="Backup", c=wait&&hot.length<5&&i%9===0?CX.find(x=>x.warn>1&&!hot.includes(x)&&k.tiers.includes(x.tier))||next(k.tiers[i%k.tiers.length],k):next(k.tiers[i%k.tiers.length],k); if(c.warn>1) hot.push(c); (took[k.id]||(took[k.id]=new Set())).add(c.id);
    const p=((i*137)%500)/500, ago=wait?9+p*12:11+p*60, r={c:c.id,concept:k.id,st,link:st==="Admin approved"?"Shared":wait?"Shared":"—",ago:ago<14?"1 week ago":ago<60?Math.floor(ago/7)+" weeks ago":"2 months ago",at:lab(ago),t:ago,ans:k.qs.map(x=>[x.en,YN[i%4]])}; out.push(r);
    if(st==="Admin approved"){ const done=!k.active, on=lab(ago-1), t={c:c.id,how:"Accepted "+on,st:done?"Done":"Running",brief:"Sent",briefAt:on,file:"brief.pdf · shared file"};
      k.team.push(k.type==="Service"?{...t,code:c.name.split(" ")[0].toUpperCase()+"15",codeAt:on,used:i%6}:k.type==="Branch visit"?{...t,branch:"Main branch",at:lab(ago-4)+" · 12:00",attend:"Yes",arrival:"Arrived 11:55"}:{...t,step:"Received",video:done?"Accepted":"In review",paid:done}); } };
  used.forEach(k=>{ for(let i=0;i<k.att;i++) add(k,"Admin approved"); });
  for(let i=0;i<W;i++) add(open[i%open.length],"Applicant");
  for(let i=0;i<B;i++) add(open[(i*2)%open.length],"Backup");
  for(let i=0;i<R0;i++) add(used[i%used.length],"Admin rejected");
  for(let i=0;i<X;i++) add(used[(i*3)%used.length],"Cancelled by creator");
  out.sort((a,b)=>a.t-b.t); let ns=41-OB_REQUESTS.filter(r=>r.link==="Not shared").length;
  out.forEach((r,i)=>{ r.id="r"+(OB_REQUESTS.length+1+i); delete r.t; if(ns>0&&(r.st==="Applicant"||r.st==="Backup")){ r.link="Not shared"; ns--; } REQ_MORE.push(r); });

  /* ---- numbers that follow from the rows above ---- */
  CNC_MORE.forEach((k,i)=>{ const done=k.status==="Draft"?0:k.active?Math.round(k.att*.5):k.att, rev=k.active?Math.min(2,k.att-done):0;
    k.vid={done,total:k.slots,ns:k.att-done-rev,rev,brand:0,ok:k.active?0:done}; k.budget={spent:k.att*1500,total:k.slots*2500,ded:0};
    k.trk=k.type==="Service"?{kind:"service",timer:"",days:7}:k.type==="Branch visit"?{kind:"branch",slots:k.team.length?[["Main branch",k.team[0].at.split(" · ")[0],"12:00 – 14:00","Full"]]:[]}:{kind:"product",window:"Shared window",expected:"Shared window",item:k.products,problems:0};
    if(k.team.length) k.act=[[cOf(k.team[0].c).name,k.active?"uploaded a new video":"finished the concept",k.active?"3 days ago":"1 month ago"]];
    const c=cmpById(k.camp); c.concepts++; c.total+=k.slots; c.del+=done; c.review+=rev; c.spent+=k.budget.spent; c.slots[0]+=k.att; c.slots[1]+=k.slots; const w=REQ_MORE.filter(r=>r.concept===k.id&&r.st==="Applicant").length; c.appsWaiting+=w; c.waiting+=w; delete k._s; });
  CMP_MORE.forEach(c=>{ delete c._b; if(c.budget<c.spent) c.budget=Math.ceil(c.spent/4000)*4000; if(c.slots[0]){ const rj=1+c.num%4; c.accRate=Math.round(c.slots[0]/(c.slots[0]+rj)*100); c.appTxt=`${c.slots[0]+rj+c.appsWaiting} applied · ${c.slots[0]} accepted · ${rj} rejected · 0 on backup`; const h=Math.round(c.del/2); c.dd=[c.del-h,h,0,0]; } });
})();
