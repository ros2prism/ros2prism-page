(() => {
 'use strict';
 const order = ['publish', 'identity', 'send', 'tx', 'network', 'rx', 'receive', 'executor', 'take', 'callback'];
 const buttons = order.map(point => document.querySelector('[data-point="' + point + '"]'));
 function show(button){
  const point=window.OBSERVATION_POINTS[button.dataset.point];
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  document.querySelector('#point-where').textContent=point.where;
  document.querySelector('#point-title').textContent=point.title;
  document.querySelector('#point-captures').textContent=point.captures;
  document.querySelector('#point-technical').textContent=point.technical;
  document.querySelector('#point-cost').textContent=point.cost;
 }
 buttons.forEach((b,i)=>{
  b.addEventListener('click',()=>{show(b);if(matchMedia('(max-width:680px)').matches)document.querySelector('#observation-detail').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});});
  b.addEventListener('focus',()=>show(b));
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(b);});
  b.addEventListener('keydown',e=>{
   const dir=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0;
   if(dir){e.preventDefault();buttons[(i+dir+buttons.length)%buttons.length].focus();}
  });
 });
 document.querySelector('#follow-path').addEventListener('click', () => {
  const current = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
  show(buttons[(current + 1) % buttons.length]);
 });
 const links=[...document.querySelectorAll('.docs-nav a')];
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   const active=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];
   if(active)links.forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+active.target.id)));
  },{rootMargin:'-80px 0px -60% 0px'});
  links.forEach(a=>{const el=document.querySelector(a.hash);if(el)observer.observe(el);});
 }
})();
