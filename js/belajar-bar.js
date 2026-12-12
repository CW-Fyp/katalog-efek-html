(function(){var $=function(s){return document.querySelector(s)};
$('#hm').onclick=function(){this.classList.toggle('x');$('#hmo').textContent=this.classList.contains('x')?'Terbuka: menu muncul di sini':'Tertutup'};
$('#n1').onclick=function(e){var a=e.target.closest('a');if(!a)return;[].forEach.call(this.querySelectorAll('a'),function(x){x.classList.toggle('on',x===a)})};
$('#n2').onclick=function(){this.classList.toggle('big');this.innerHTML=this.classList.contains('big')?'<span style="font-size:28px">🎵</span><span><b>Lagu Contoh</b><br><small>Artis Contoh</small></span><span style="font-size:22px">⏮ ⏸ ⏭</span>':'<span>🎵</span><span>Sedang main</span>'};
$('#sdb').onclick=function(){$('#n3').classList.toggle('min')};
$('#n4').onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)})};
var tx=$('#n5'),ti=tx.querySelector('i');function pos(b){ti.style.left=b.offsetLeft+'px';ti.style.width=b.offsetWidth+'px'}
tx.onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(tx.querySelectorAll('button'),function(x){x.classList.toggle('on',x===b)});pos(b)};setTimeout(function(){pos(tx.querySelector('.on'))},50);
var sb=$('#n6'),h=$('#n6h'),pg=$('#n6p'),ly=0,fb=document.createElement('button');fb.className='fab';fb.textContent='↑';fb.style.display='none';fb.setAttribute('aria-label','Ke atas');$('#n6').parentNode.style.position='relative';$('#n6').parentNode.appendChild(fb);
sb.addEventListener('scroll',function(){var y=sb.scrollTop;h.classList.toggle('hide',y>ly&&y>30);ly=y;pg.style.transform='scaleX('+(y/Math.max(1,sb.scrollHeight-sb.clientHeight))+')';fb.style.display=y>40?'block':'none'},{passive:true});
fb.onclick=function(){sb.scrollTo({top:0,behavior:'smooth'})};
BL.quiz($('#qz'),[['Apa itu hamburger menu?',['Menu makanan','Ikon ☰ yang membuka menu tersembunyi','Bar bawah telefon','Jenis font'],1,'Tiga garisan seperti burger, membuka menu tersembunyi.'],
['Bar mana paling sesuai untuk dashboard dengan banyak menu?',['Bottom tab (10 item)','Sidebar','Announcement bar','Breadcrumb'],1,'Sidebar menampung banyak menu sambil memberi ruang kandungan besar.'],
['Bottom tab bar biasa mengandungi berapa item?',['2 hingga 5','10 hingga 15','Lebih 20','Tidak penting'],0,'Terlalu banyak item menjadi sempit dan mengelirukan.'],
['Apa itu breadcrumb?',['Roti bakar','Jejak lokasi seperti Utama › Belajar › Python','Butang ke atas','Iklan'],1,'Menunjukkan lokasi semasa dan cara kembali.'],
['Efek bar yang boleh berat pada telefon lama?',['Garis bawah gelongsor','backdrop-filter blur (kaca)','Sembunyi bila skrol','Progress skrol'],1,'Blur memerlukan pengiraan GPU yang lebih banyak.']],'kuiz')})();
