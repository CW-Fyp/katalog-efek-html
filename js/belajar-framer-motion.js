(function(){var $=function(s){return document.querySelector(s)};var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function an(el,k,o){return RM?null:el.animate(k,o)}
function m1(){an($('#m1b'),[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'})}
$('#m1g').onclick=m1;m1();
var b=$('#m2');b.onmouseenter=function(){b.style.transform='scale(1.08)'};b.onmouseleave=function(){b.style.transform=''};b.onpointerdown=function(){b.style.transform='scale(.94)'};b.onpointerup=function(){b.style.transform='scale(1.08)'};b.style.transition='transform .25s cubic-bezier(.34,1.56,.64,1)';
function spring(k,d,n){var o=[],x=0,v=0,dt=1/60;for(var i=0;i<n;i++){var a=-k*(x-1)-d*v;v+=a*dt;x+=v*dt;o.push(x)}return o}
['m3s','m3d'].forEach(function(i){$('#'+i).oninput=function(){$('#'+i+'v').textContent=this.value}});
$('#m3g').onclick=function(){if(RM)return;var w=$('#m3a').parentNode.clientWidth-34,k=+$('#m3s').value,d=+$('#m3d').value;
$('#m3a').animate([{transform:'translateX(0)'},{transform:'translateX('+w+'px)'}],{duration:700,easing:'ease-in-out',fill:'forwards'});
var S=spring(k,d,90),kf=S.map(function(x){return{transform:'translateX('+(x*w)+'px)'}});$('#m3b').animate(kf,{duration:1500,fill:'forwards'})};
var L=['Satu','Dua','Tiga','Empat'];$('#m4').innerHTML=L.map(function(x){return '<li>'+x+'</li>'}).join('');
function m4(){[].forEach.call($('#m4').children,function(li,i){an(li,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:400,delay:i*100,fill:'backwards',easing:'ease-out'})})}
$('#m4g').onclick=m4;m4();
var T=[1,2],id=3,ul=$('#m5');
function rd(first){var f=new Map();[].forEach.call(ul.children,function(l){f.set(l.dataset.id,l.getBoundingClientRect())});
ul.innerHTML=T.map(function(x){return '<li data-id="'+x+'">Tugas '+x+'<button data-d="'+x+'">x</button></li>'}).join('');
[].forEach.call(ul.children,function(l){var o=f.get(l.dataset.id);if(!o){an(l,[{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'none'}],{duration:250});return}var n=l.getBoundingClientRect();an(l,[{transform:'translateY('+(o.top-n.top)+'px)'},{transform:'none'}],{duration:350,easing:'ease-out'})})}
rd();
$('#m5a').onclick=function(){T.push(id++);rd()};$('#m5s').onclick=function(){T.sort(function(){return Math.random()-.5});rd()};
ul.onclick=function(ev){var d=ev.target.getAttribute('data-d');if(!d)return;var li=ev.target.parentNode,rm=function(){T=T.filter(function(x){return x!=d});rd()};var a=an(li,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(40px)'}],{duration:220,fill:'forwards'});a?a.onfinish=rm:rm()};
BL.quiz($('#qz'),[["Prop mana mentakrifkan keadaan akhir animasi?",["initial","animate","exit","variants"],1,"initial = mula, animate = akhir, exit = keluar."],["Spring dengan redaman rendah akan?",["Berhenti serta-merta","Melantun lebih banyak","Tidak bergerak","Menjadi tween"],1,"Redaman rendah memberi lebih banyak ayunan."],["Untuk animasi keluar elemen yang dibuang, guna?",["useState","AnimatePresence dengan exit","staggerChildren","whileTap"],1,"AnimatePresence menahan elemen sehingga exit selesai."],["Sifat paling lancar untuk dianimasi?",["width dan height","transform dan opacity","top dan left","margin"],1,"transform dan opacity tidak mencetus susun atur semula."],["Pengguna memilih gerakan dikurangkan, apa patut dibuat?",["Abaikan","Kurangkan atau matikan animasi (useReducedMotion)","Tambah lagi","Tutup laman"],1,"Hormati keutamaan kebolehcapaian."]],'kuiz')})();
/* Muat Motion sebenar atas permintaan (CDN); gagal dengan baik bila luar talian. */
(function(){var $=function(s){return document.querySelector(s)},b=$('#rm-load');if(!b)return;
b.onclick=function(){b.disabled=true;$('#rm-st').textContent='Memuat…';var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/motion@15/dist/motion.js';
sc.onload=function(){var M=window.Motion;if(!M||!M.animate){$('#rm-st').textContent='Gagal: library tidak sah.';return}
$('#rm-st').textContent='Dimuat ✓ (Motion sebenar)';$('#rm-box').hidden=false;b.hidden=true;var on=false;
$('#rm-go').onclick=function(){on=!on;M.animate('#rm-a',{x:on?160:0},{type:M.spring,stiffness:300,damping:14});M.animate('#rm-l li',{opacity:[0,1],y:[16,0]},{delay:M.stagger(0.1)})}};
sc.onerror=function(){b.disabled=false;$('#rm-st').textContent='Tidak dapat memuat (luar talian?). Cuba lagi.'};document.head.appendChild(sc)}})();
