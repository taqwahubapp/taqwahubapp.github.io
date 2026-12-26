(()=>{const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Wheel smoothing for a mouse only. Phones already scroll smoothly by themselves. */
if(!still&&window.Lenis&&matchMedia('(hover:hover) and (pointer:fine)').matches)new Lenis({autoRaf:true,lerp:.11,anchors:true});
const L=$('#sc');if(L)document.querySelectorAll('.ar button').forEach(b=>b.onclick=()=>L.scrollBy({left:b.dataset.d*644,behavior:still?'auto':'smooth'}));
const D=$('dialog');if(D&&L){const I=[...L.querySelectorAll('img')],m=D.querySelector('img');let c=0;const go=i=>{c=(i+I.length)%I.length;m.src=I[c].currentSrc||I[c].src;m.alt=I[c].alt};L.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{go(i);D.showModal()});
D.querySelector('.l').onclick=()=>go(c-1);D.querySelector('.r').onclick=()=>go(c+1);D.querySelector('.x').onclick=()=>D.close();D.onclick=e=>{if(e.target==D)D.close()};D.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')go(c-1);if(e.key=='ArrowRight')go(c+1)});let x=0;D.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});D.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(c+(d<0?1:-1))})}
const sp=$('#sp');if(!sp)return;const N=sp.children.length,two=()=>matchMedia('(min-width:860px)').matches,W=()=>sp.clientWidth,last=()=>(two()?N/2:N)-1,at=()=>Math.round(-sp.scrollLeft/W()),nx=$('#nx'),pv=$('#pv');let q=0;
const to=i=>sp.scrollTo({left:-Math.max(0,Math.min(last(),i))*W(),behavior:still?'auto':'smooth'});
const label=()=>{q=0;const i=at();$('#lb').textContent=two()?`Para 1, pages ${i*2+1} and ${i*2+2}`:`Para 1, page ${i+1}`;pv.disabled=i<=0;nx.disabled=i>=last()};
sp.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(label)},{passive:true});addEventListener('resize',label);nx.onclick=()=>to(at()+1);pv.onclick=()=>to(at()-1);
sp.addEventListener('keydown',e=>{const d=e.key=='ArrowLeft'?1:e.key=='ArrowRight'?-1:0;if(d){e.preventDefault();to(at()+d)}});
let x0=null,s0=0,i0=0;sp.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'||e.button)return;x0=e.clientX;s0=sp.scrollLeft;i0=at();sp.classList.add('g');sp.setPointerCapture(e.pointerId)});
sp.addEventListener('pointermove',e=>{if(x0!==null)sp.scrollLeft=s0-(e.clientX-x0)});
const up=e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;const i=Math.max(0,Math.min(last(),i0+(Math.abs(d)>W()*.1?Math.sign(d):0)));to(i);let n=0;const t=setInterval(()=>{if(Math.abs(sp.scrollLeft+i*W())<2||++n>40){clearInterval(t);if(x0===null)sp.classList.remove('g')}},25)};
sp.addEventListener('pointerup',up);sp.addEventListener('pointercancel',up);label()})();
