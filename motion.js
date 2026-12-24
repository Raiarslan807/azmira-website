(()=>{
if(calm)return;
const b=document.body,fine=matchMedia("(pointer:fine)").matches,clamp=v=>Math.max(0,Math.min(1,v)),r=e=>e.getBoundingClientRect(),html=(s,w,h)=>$(s).insertAdjacentHTML(w,h);
document.documentElement.classList.add("smooth");b.classList.add("anim","loading");
html("body","beforeend",'<div id="loader" aria-hidden="true"><img src="assets/logo.webp" alt=""></div>');
setTimeout(()=>b.classList.remove("loading"),1600);setTimeout(()=>$("#loader").remove(),2500);
html("#home","afterbegin",`<div class="leaves" aria-hidden="true">${Array.from({length:16},(_,i)=>`<b style="--x:${i*37%100}%;--d:${8+i%5*2}s;--w:-${i*1.3}s;--z:${12+i%4*7}px"></b>`).join("")}</div>`);
$$("h1,h2").forEach(h=>h.innerHTML=h.textContent.split(" ").map((w,i)=>`<span class="w"><span style="--n:${i}">${w}</span></span>`).join(" "));
const hio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("up")),{threshold:.4});$$("h2").forEach(h=>hio.observe(h));
const intro=$("#intro p");intro.classList.remove("reveal");intro.innerHTML=intro.textContent.split(" ").map(w=>`<i>${w}</i>`).join(" ");
const iw=$$("i",intro),j=$("#journey"),ol=$("ol",j),stage=$(".stage"),arches=$$("#oil .arch,#shampoo .arch");arches.forEach(a=>a.classList.remove("reveal"));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;cio.unobserve(el);const box=el.closest("[data-buy]"),p=P[box.dataset.buy];box.classList.add("struck");let t0;
const f=t=>{t0??=t;const k=Math.min((t-t0)/1500,1);el.textContent=rs(Math.round(p.mrp-(p.mrp-p.price)*(1-(1-k)**3)));k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:1});
$$(".price strong").forEach(e=>cio.observe(e));
// scroll effects glide toward their target each frame
let cur={},done={},x=-99,y=-99,cx=-99,cy=-99,c,last=0,f=0;
const ease=(k,t,fn)=>{let v=cur[k]??t;v+=(t-v)*f;if(Math.abs(t-v)<.0005)v=t;cur[k]=v;if(done[k]!==v){done[k]=v;fn(v)}};
addEventListener("resize",()=>done={});
if(fine){html("body","beforeend",'<div id="cur" aria-hidden="true"></div>');c=$("#cur")}
(function frame(t=0){const h=innerHeight;f=1-Math.exp(-Math.min(t-last,50)/140);last=t;
ease("i",clamp((h*.85-r(intro).top)/(h*.55)),v=>iw.forEach((w,i)=>w.style.opacity=i<v*iw.length?1:.18));
arches.forEach((el,n)=>ease("a"+n,clamp((h-r(el.parentElement).top)/(h*.85)),v=>{el.style.scale=.75+v*.25;el.style.rotate=`${(1-v)*(n?10:-10)}deg`}));
ease("j",clamp(-r(j).top/(j.offsetHeight-h)),v=>ol.style.translate=`${-v*Math.max(0,ol.scrollWidth-innerWidth)}px 0`);
$$("#story,#contact").forEach((s,n)=>ease("c"+n,1-clamp((h-r(s).top)/(h*.7)),k=>s.style.clipPath=`inset(0 ${k*7}% round ${k*70}px)`));
ease("s",Math.min(scrollY,h),v=>stage.style.translate=`0 ${v*-.08}px`);
if(c){cx+=(x-cx)*f*1.6;cy+=(y-cy)*f*1.6;c.style.translate=`${cx}px ${cy}px`}
requestAnimationFrame(frame)})();
if(!fine)return;
const tilt=(a,px,py,s=1)=>a.style.transform=`perspective(900px) rotateY(${px*16*s}deg) rotateX(${-py*10}deg) translate(${px*26*s}px,${py*18}px)`;
$("#home").onpointermove=e=>$$(".stage .arch").forEach((a,i)=>tilt(a,e.clientX/innerWidth-.5,e.clientY/innerHeight-.5,i?-1:1));
arches.forEach(a=>{a.onpointermove=e=>{const q=r(a);tilt(a,(e.clientX-q.left)/q.width-.5,(e.clientY-q.top)/q.height-.5)};a.onpointerleave=()=>a.style.transform=""});
$$(".btn").forEach(n=>{n.onpointermove=e=>{const q=r(n);n.style.translate=`${(e.clientX-q.left-q.width/2)*.2}px ${(e.clientY-q.top-q.height/2)*.3}px`};n.onpointerleave=()=>n.style.translate=""});
addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;c.classList.toggle("big",!!e.target.closest("a,button,.arch"))});
})();
