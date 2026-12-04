(() => {
  'use strict';
  const toast = document.querySelector('#toast');
  let toastTimer;
  function notify(message) { toast.textContent=message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove('show'),2200); }
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return; } catch (_) { /* Offline fallback follows. */ }
    }
    const el=document.createElement('textarea'); el.value=text; el.setAttribute('readonly',''); el.style.cssText='position:fixed;left:-9999px;top:0'; document.body.appendChild(el); el.select();
    const success=document.execCommand('copy'); el.remove(); if(!success) throw new Error('Clipboard unavailable');
  }
  document.querySelectorAll('.copy').forEach(button=>button.addEventListener('click',async()=>{
    const text=button.closest('.codebox').querySelector('code').textContent;
    try {await copyText(text);button.textContent='Copied';notify('Command copied');setTimeout(()=>button.textContent='Copy',1800);}catch(_){notify('Select and copy the command manually.');}
  }));
  const tabs=[...document.querySelectorAll('[data-recipe]')];
  function selectTab(tab,focus=false) {tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById('recipe-'+t.dataset.recipe).hidden=!active;});if(focus)tab.focus();}
  tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectTab(tabs[next],true);}});});
  let paused=true;
  const motion=document.querySelector('#motion');
  function setMotion(value){paused=value;document.body.classList.toggle('motion-paused',value);motion.textContent=value?'Play motion':'Pause motion';motion.setAttribute('aria-pressed',String(value));document.querySelectorAll('img.animated').forEach(img=>{if(!img.dataset.original)img.dataset.original=img.getAttribute('src');img.src=value?img.dataset.original.replace('.svg','-still.svg'):img.dataset.original;});document.querySelectorAll('picture source').forEach(s=>{if(!s.parentElement.querySelector('img.animated'))return;if(!s.dataset.original)s.dataset.original=s.srcset;s.srcset=value?s.dataset.original.replace('.svg','-still.svg'):s.dataset.original;});document.querySelectorAll('video').forEach(v=>{if(value){v.dataset.wasPlaying=String(!v.paused);v.pause();}else if(v.dataset.wasPlaying==='true')v.play().catch(()=>{});});}
  motion.addEventListener('click',()=>setMotion(!paused));
  if(paused)setMotion(true);
  document.querySelector('#replay-terminal').addEventListener('click',()=>{if(paused){notify('Motion is paused. Use Play motion to animate.');return;}const el=document.querySelector('#terminal-lines');el.querySelectorAll('img,source').forEach(node=>{const attr=node.tagName==='SOURCE'?'srcset':'src';const base=node.dataset.original||node.getAttribute(attr).split('?')[0];node.setAttribute(attr,base+'?replay='+Date.now());});notify('Replaying recorded output');});
  // Print every recipe and FAQ answer, then restore the visitor's reading state.
  let printState=[];
  addEventListener('beforeprint',()=>{printState=[...document.querySelectorAll('details')].map(d=>[d,d.open]);printState.forEach(([d])=>d.open=true);});
  addEventListener('afterprint',()=>printState.forEach(([d,open])=>d.open=open));
})();
