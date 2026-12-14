(()=>{
'use strict';
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const stage=one('.stage .sample'),mode=one('.mode');
let current=5;
all('.sample img').forEach(image=>{
 const check=()=>image.classList.toggle('failed',image.complete&&!image.naturalWidth);
 image.addEventListener('load',check);image.addEventListener('error',check);check();
});
function render(a,index,lang){
 const project=ffProjects[index],row=project.data[lang];
 a.dataset.project=index;
 a.href=row.url;
 a.setAttribute('aria-label',studioText[lang].demo+' · '+row.label);
 a.querySelector('[data-brand]').textContent=row.brand;
 a.querySelector('[data-title]').textContent=row.title;
 a.querySelectorAll('[data-label]').forEach(x=>x.textContent=row.label);
 const image=a.querySelector('img');
 if(image.getAttribute('src')!==project.img)image.src=project.img;
}
function words(){
 const heading=one('.pitch h1');
 for(const parent of [heading,heading.querySelector('em')]){
  if(!parent)continue;
  for(const node of [...parent.childNodes])if(node.nodeType===3){
   node.replaceWith(...node.textContent.split(/(\s+)/).map(w=>{
    if(!w.trim())return w;
    const span=document.createElement('span');span.textContent=w;return span;
   }));
  }
 }
 if(!reduce.matches&&window.gsap)gsap.from(heading.querySelectorAll('span'),{y:22,opacity:0,duration:.65,stagger:.07,ease:'power3.out',clearProps:'all'});
}
window.syncStudio=lang=>{
 all('.sample').forEach(a=>render(a,+a.dataset.project,lang));
 all('[data-label-key]').forEach(x=>x.setAttribute('aria-label',studioText[lang][x.dataset.labelKey]));
 const u=new URL(location.href);
 if(u.searchParams.has('lang')&&u.searchParams.get('lang')!==lang){u.searchParams.set('lang',lang);history.replaceState(null,'',u)}
 queueMicrotask(words);
};
syncStudio(root.lang);
all('.controls button').forEach((btn,i)=>btn.addEventListener('click',()=>{
 current=(current+(i?1:5))%6;
 render(stage,current,root.lang);
 one('.controls span').textContent='0'+(current+1)+' / 06';
 if(!reduce.matches)stage.animate([{opacity:.55,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320});
}));
function theme(light){
 root.classList.toggle('light',light);mode.setAttribute('aria-pressed',String(light));
}
try{theme(localStorage.getItem('ff-mode')==='light')}catch{theme(false)}
mode.addEventListener('click',()=>{theme(!root.classList.contains('light'));try{localStorage.setItem('ff-mode',root.classList.contains('light')?'light':'dark')}catch{}});
const header=one('header.nav'),device=one('.device');
function scroll(){
 header.classList.toggle('compact',scrollY>45);
 device.style.translate=reduce.matches||innerWidth<980?'none':'0 '+Math.min(scrollY*.065,36)+'px';
}
addEventListener('scroll',scroll,{passive:true});scroll();
if(!reduce.matches&&window.Lenis&&fine.matches){
 const lenis=new Lenis({lerp:.14,smoothWheel:true,prevent:n=>n.id==='ff-links'||n.tagName==='TEXTAREA'});
 function frame(t){if(!reduce.matches){lenis.raf(t);requestAnimationFrame(frame)}}requestAnimationFrame(frame);
 reduce.addEventListener('change',()=>{if(reduce.matches)lenis.destroy()});
}
const animate=(el,frames,duration)=>el.animate(frames,{duration,easing:'ease-out'});
all('#faq details').forEach(item=>{
 item.querySelector('summary').addEventListener('click',e=>{
  if(reduce.matches)return;
  e.preventDefault();
  if(item.dataset.busy)return;
  const p=item.querySelector('p'),frames=[{opacity:0,transform:'translateY(-9px)'},{opacity:1,transform:'none'}];
  if(item.open){
   item.dataset.busy='1';animate(p,frames.reverse(),155).onfinish=()=>{item.open=false;delete item.dataset.busy};
  }else{item.open=true;animate(p,frames,260)}
 });
});
if(reduce.matches)return;
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const el=entry.target;io.unobserve(el);
   if(reduce.matches)continue;
   if(el.dataset.count){
    const target=+el.dataset.count,start=performance.now();
    function tick(t){const f=Math.max(0,Math.min(1,(t-start)/800));el.textContent=Math.round(target*(1-(1-f)**3));if(f<1)requestAnimationFrame(tick)}
    requestAnimationFrame(tick);continue;
   }
   const delay=([...el.parentElement.children].indexOf(el)%3)*65;
   el.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:550,delay,fill:'backwards',easing:'cubic-bezier(.15,.7,.25,1)'});
  }
 },{rootMargin:'0px 0px -3%'});
 all('.section-head,.gallery .sample,.card,.step,.card li,.cta,.chatbot-card,.faq-list details,[data-count]').forEach(el=>io.observe(el));
}
if(!fine.matches)return;
const dot=document.createElement('div');dot.className='pointer';dot.setAttribute('aria-hidden','true');document.body.append(dot);
let x=0,y=0,raf=0;
document.addEventListener('pointermove',ev=>{
 x=ev.clientX;y=ev.clientY;
 if(!raf)raf=requestAnimationFrame(()=>{
  dot.style.transform='translate3d('+x+'px,'+y+'px,0)';dot.style.opacity=reduce.matches?'0':'.65';raf=0;
 });
},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>dot.style.opacity=0);
for(const el of all('.primary,.gallery .sample,#prijzen .card')){
 let box;
 el.addEventListener('pointerenter',()=>box=el.getBoundingClientRect());
 el.addEventListener('pointermove',e=>{
  if(!box||reduce.matches)return;
  const dx=(e.clientX-box.left)/box.width-.5,dy=(e.clientY-box.top)/box.height-.5;
  el.style.transform=el.classList.contains('primary')?'translate('+dx*14+'px,'+dy*10+'px)':'perspective(1100px) translateY(-4px) rotateX('+(-dy*5)+'deg) rotateY('+dx*5+'deg)';
 });
 el.addEventListener('pointerleave',()=>{el.style.transform='';box=null});
}
})();