const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],P=SITE.products,rs=n=>"PKR "+n.toLocaleString("en-US");
const wa=t=>`https://wa.me/${SITE.wa}?text=${encodeURIComponent(t)}`;
const msg=p=>`Assalam o Alaikum AZMIRA, I would like to order ${p.name} (${p.size}) at ${rs(p.price)}. Please confirm availability and delivery details.`;
$$("[data-buy]").forEach(e=>{const p=P[e.dataset.buy];e.innerHTML=`<p class="tag">${p.line}</p><p class="price"><strong>${rs(p.price)}</strong> <s>MRP ${rs(p.mrp)}</s> <em>Save ${rs(p.mrp-p.price)}</em></p><p class="meta">${p.size}<br>Batch ${p.batch}</p><a class="btn" target="_blank" rel="noopener" href="${wa(msg(p))}">Order ${p.name.replace("Herbal ","")} on WhatsApp</a>`});
$$("[data-wa]").forEach(a=>a.href=wa("Assalam o Alaikum AZMIRA, I would like to ask about your hair-care products."));
function show(k){const p=P[k];$("#panel").innerHTML=(k==="shampoo"?`<ul class="chips" aria-label="Ingredients">${p.ing.map((x,i)=>`<li style="--n:${i}">${x}</li>`).join("")}</ul>`:"")+`<div class="cards">${p.ben.map((b,i)=>`<article class="card" style="--n:${i}"><h3>${b[0]}</h3><p>${b[1]}</p></article>`).join("")}</div>`;$$("[data-tab]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tab===k))}
$$("[data-tab]").forEach(b=>b.onclick=()=>show(b.dataset.tab));show("oil");
$("#year").textContent=new Date().getFullYear();
const menu=$("#menu"),nav=$("#nav");
const toggle=o=>{menu.setAttribute("aria-expanded",o);nav.classList.toggle("open",o);document.body.style.overflow=o?"hidden":""};
menu.onclick=()=>toggle(menu.getAttribute("aria-expanded")!=="true");
$$("#links a").forEach(a=>a.addEventListener("click",()=>toggle(false)));
addEventListener("keydown",e=>e.key==="Escape"&&toggle(false));
matchMedia("(min-width:801px)").addEventListener("change",()=>toggle(false));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
$$(".reveal").forEach(e=>io.observe(e));
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;let tick;
function scroll(){tick=0;const y=scrollY;nav.classList.toggle("solid",y>20);$("#up").classList.toggle("show",y>600);
$("#thread").style.transform=`scaleY(${y/(document.body.scrollHeight-innerHeight)||0})`;
let cur="home";$$("main>section[id]").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
$$("#links a[href^='#']").forEach(a=>a.toggleAttribute("aria-current",a.hash==="#"+cur))}
addEventListener("scroll",()=>tick||=requestAnimationFrame(scroll),{passive:true});scroll();
const PIC=["mustard","coconut","castor","almond","amla","methi","bhringraj","hibiscus","curry","kalonji"];
$("#oil").insertAdjacentHTML("afterend",`<div id="journey"><div class="pin"><h2>Ten ingredients, one oil</h2><ol>${P.oil.ing.map((x,i)=>`<li><span class="ph"><img src="assets/ing/${PIC[i]}.jpg" alt="${x}" onerror="this.remove()"></span>${x}</li>`).join("")}</ol></div></div>`);
