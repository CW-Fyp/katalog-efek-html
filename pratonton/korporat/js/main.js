/* Animasi ringan: bayang nav bila skrol, count-up nombor, reveal on scroll */
const nav=document.getElementById('nav');if(nav)addEventListener('scroll',()=>nav.classList.toggle('sh',scrollY>10),{passive:true});
const cu=el=>{const to=+el.dataset.n,t0=performance.now();(function f(t){const p=Math.min((t-t0)/1600,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en')+(to>=100?'+':'');if(p<1)requestAnimationFrame(f)})(t0)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');if(e.target.dataset.n)cu(e.target);io.unobserve(e.target)}),{threshold:.2});
document.querySelectorAll('.rv,[data-n]').forEach(el=>io.observe(el));
