(function(){var $=function(s){return document.querySelector(s)};
var cv=$('#gc'),c=cv.getContext('2d'),W=320,H=220,st=null;
function reset(){st={x:140,s:[],sc:0,t:25,run:false,f:0}}reset();
function draw(){c.clearRect(0,0,W,H);c.fillStyle='#fff';c.fillRect(st.x,H-20,40,12);st.s.forEach(function(o){c.fillStyle=o.bad?'#ef4444':'#fbbf24';c.beginPath();c.arc(o.x,o.y,8,0,7);c.fill()})}
var last=0;function loop(t){if(!st.run)return;var dt=Math.min(.05,(t-last)/1000);last=t;st.t-=dt;st.f+=dt;
if(st.f>.6){st.f=0;st.s.push({x:Math.random()*(W-16)+8,y:-8,bad:Math.random()<.3})}
st.s.forEach(function(o){o.y+=110*dt});
st.s=st.s.filter(function(o){if(o.y>H-24&&o.x>st.x-6&&o.x<st.x+46){st.sc+=o.bad?-2:1;return false}return o.y<H+10});
$('#gs').textContent='Skor: '+st.sc+' | Masa: '+Math.max(0,Math.ceil(st.t));draw();
if(st.t<=0){st.run=false;$('#gs').textContent='Tamat! Skor akhir: '+st.sc;$('#gm').textContent='▶ Main lagi';return}requestAnimationFrame(loop)}
$('#gm').onclick=function(){reset();st.run=true;last=performance.now();requestAnimationFrame(loop)};
function mv(d){if(st&&st.run)st.x=Math.max(0,Math.min(W-40,st.x+d*24))}
$('#gl').onclick=function(){mv(-1)};$('#gr').onclick=function(){mv(1)};
document.addEventListener('keydown',function(e){if(!$('#gc')||!st.run)return;if(e.key=='ArrowLeft'){mv(-1);e.preventDefault()}if(e.key=='ArrowRight'){mv(1);e.preventDefault()}});draw();window.__gameState=function(){return st};
BL.quiz($('#qz'),[["Tiga langkah gelung game?", ["Input, kemas kini, lukis", "Cetak, padam, simpan", "Beli, jual, hantar", "Salin, tampal, tutup"], 0, "Input → kemas kini → lukis."], ["Mengapa guna deltaTime?", ["Supaya gerakan sama pada kelajuan komputer berbeza", "Untuk warna", "Untuk bunyi", "Untuk simpan"], 0, "dt menjadikan gerakan bergantung masa, bukan bingkai."], ["Cara C++ dijalankan dalam pelayar?", ["WebAssembly", "CSS", "HTML", "Tidak boleh"], 0, "Emscripten menghasilkan WebAssembly."], ["Fungsi Unity yang dipanggil setiap bingkai?", ["Update", "Start sahaja", "Main sahaja", "Print"], 0, "Update dipanggil setiap bingkai."]],'kuiz')})();
