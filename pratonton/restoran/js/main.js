/* Tab menu + reveal. Data menu datang dari PHP (window.MENU) */
const list=document.getElementById('menuList'),M=window.MENU||{};
function show(t){list.innerHTML=M[t].map(([e,n,d,p,g],i)=>`<div class="mi" style="animation-delay:${i*.06}s"><span class="e">${e}</span><div><b>${n}</b>${g?`<span class="tag">${g}</span>`:''}<small>${d}</small></div><span class="pr">RM ${p}</span></div>`).join('')}
document.getElementById('tabs')&&document.getElementById('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x===b));show(b.dataset.t)});if(list)show(Object.keys(M)[0]);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.rv').forEach(el=>io.observe(el));
