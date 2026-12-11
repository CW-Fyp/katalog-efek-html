(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
/* 1. aliran IoT */
var FL=[['📡','Sensor','Mengukur dunia fizikal: suhu, kelembapan, gerakan, berat, tekanan, cahaya, kod QR/RFID. Keluarannya isyarat elektrik mentah.'],['🧠','Pengawal','Mikropengawal (cth ESP32) membaca sensor, menukar kepada nombor, dan boleh membuat keputusan setempat (cth hidupkan kipas tanpa tunggu awan).'],['📶','Rangkaian','WiFi, Ethernet, LoRa, 4G atau Bluetooth membawa data. Pilih ikut jarak, kuasa bateri dan kos.'],['☁️','Pelayan / awan','Menerima data (HTTP API atau MQTT), mengesahkan, menyimpan dalam pangkalan data dan menjalankan peraturan/amaran.'],['📊','Web & app','Dashboard, laporan, notifikasi, dan butang untuk menghantar arahan balik ke peranti (kawalan).']];
$('#iot-fl').innerHTML=FL.map(function(f,i){return'<button data-i="'+i+'"><i>'+f[0]+'</i>'+f[1]+'</button>'}).join('');
function fl(i){$$('#iot-fl button').forEach(function(b,j){b.classList.toggle('on',j<=i&&j===i)});$('#iot-fc').innerHTML='<b>'+(i+1)+'. '+FL[i][1]+'.</b> '+FL[i][2]}
$('#iot-fl').onclick=function(e){var b=e.target.closest('button');if(b)fl(+b.dataset.i)};fl(0);
var ai=0;setInterval(function(){if(document.hidden)return;if(!$('#iot-fl').dataset.hold){ai=(ai+1)%5;fl(ai)}},2800);$('#iot-fl').addEventListener('click',function(){this.dataset.hold=1});
/* 2. MQTT */
var CL=[{id:'s1',n:'🌡️ Sensor peti sejuk',sub:[],pub:'kilang/sejuk/suhu'},{id:'s2',n:'🚪 Sensor pintu stor',sub:[],pub:'kilang/stor/pintu'},{id:'d',n:'📊 Dashboard suhu',sub:['kilang/+/suhu']},{id:'p',n:'📱 Telefon penyelia',sub:['kilang/#']},{id:'l',n:'🗄️ Log stor',sub:['kilang/stor/#']}];
function match(f,t){var a=f.split('/'),b=t.split('/');for(var i=0;i<a.length;i++){if(a[i]==='#')return true;if(i>=b.length)return false;if(a[i]!=='+'&&a[i]!==b[i])return false}return a.length===b.length}
$('#mq-l').innerHTML=CL.filter(function(c){return c.pub}).map(function(c){return'<div class="box" data-id="'+c.id+'"><b>'+c.n+'</b>menerbit <code>'+c.pub+'</code><br><button class="bt" data-p="'+c.id+'" style="margin-top:6px;padding:5px 10px;font-size:12px">Terbit mesej</button></div>'}).join('');
$('#mq-r').innerHTML=CL.filter(function(c){return c.sub.length}).map(function(c){return'<div class="box" data-id="'+c.id+'"><b>'+c.n+'</b>melanggan <code>'+c.sub.join(', ')+'</code></div>'}).join('');
$('#mq-l').onclick=function(e){var b=e.target.closest('[data-p]');if(!b)return;var c=CL.filter(function(x){return x.id===b.dataset.p})[0],val=c.id==='s1'?(2+Math.random()*10).toFixed(1)+'°C':(Math.random()>.5?'TERBUKA':'TUTUP');var hits=[];
 $('#mq-b').classList.remove('pulse');void $('#mq-b').offsetWidth;$('#mq-b').classList.add('pulse');
 $$('#mq-r .box').forEach(function(bx){var cl=CL.filter(function(x){return x.id===bx.dataset.id})[0],m=cl.sub.some(function(s){return match(s,c.pub)});bx.classList.toggle('hit',m);bx.classList.toggle('miss',!m);if(m)hits.push(cl.n)});
 $('#mq-c').innerHTML='Topik <code>'+c.pub+'</code>, muatan <code>'+val+'</code>. Broker menghantar kepada: <b>'+(hits.join(', ')||'tiada')+'</b>. Pengirim tidak tahu siapa penerima, dan penerima tidak tahu siapa pengirim. Itulah kuasa <i>publish/subscribe</i>.';
 setTimeout(function(){$$('#mq-r .box').forEach(function(x){x.classList.remove('hit','miss')})},2600)};
$('#mq-c').textContent='Tekan "Terbit mesej" pada sensor. Lihat siapa yang menerima ikut corak langganan (+ = satu peringkat, # = semua di bawah).';
/* 3. Sensor -> dashboard */
var cv=$('#sd-cv'),cx=cv.getContext('2d'),data=[],tmr=null,T=4;
function drawS(){var W=cv.width,H=cv.height;cx.clearRect(0,0,W,H);var lim=+$('#sd-th').value,lo=-5,hi=20,Y=function(v){return H-14-(v-lo)/(hi-lo)*(H-28)};cx.strokeStyle='#e8e4f7';cx.lineWidth=1;for(var v=0;v<=15;v+=5){cx.beginPath();cx.moveTo(0,Y(v));cx.lineTo(W,Y(v));cx.stroke();cx.fillStyle='#9a95b5';cx.font='11px system-ui';cx.fillText(v+'°',3,Y(v)-3)}
 cx.strokeStyle='#ef4444';cx.setLineDash([6,5]);cx.beginPath();cx.moveTo(0,Y(lim));cx.lineTo(W,Y(lim));cx.stroke();cx.setLineDash([]);cx.fillStyle='#ef4444';cx.fillText('had '+lim+'°',W-60,Y(lim)-4);
 cx.strokeStyle='#6d4aff';cx.lineWidth=3;cx.beginPath();data.forEach(function(d,i){var x=i/29*W;i?cx.lineTo(x,Y(d)):cx.moveTo(x,Y(d))});cx.stroke();data.forEach(function(d,i){cx.fillStyle=d>lim?'#ef4444':'#6d4aff';cx.beginPath();cx.arc(i/29*W,Y(d),3.5,0,6.3);cx.fill()})}
function tick(){var base=+$('#sd-t').value,v=+(base+(Math.random()-.5)*.8).toFixed(1);data.push(v);if(data.length>30)data.shift();var lim=+$('#sd-th').value;
 var js=JSON.stringify({device:'peti-01',suhu:v,unit:'C',ts:new Date().toISOString().slice(11,19)});$('#sd-js').textContent='POST /api/baca.php\nX-API-Key: ••••••••\n\n'+js;
 $('#sd-st').innerHTML=v>lim?'<span class="alarm">⚠ AMARAN: '+v+'° melebihi had '+lim+'°. Pelayan hantar notifikasi (e-mel/WhatsApp/Telegram).</span>':'<span class="okk">✔ Normal: '+v+'°</span>';drawS()}
function runS(){if(tmr)clearInterval(tmr);tmr=setInterval(function(){if(!document.hidden)tick()},900);tick()}
['sd-t','sd-th'].forEach(function(i){$('#'+i).oninput=function(){$('#'+i+'v').textContent=this.value+'°';if(i==='sd-th')drawS()}});$('#sd-t').oninput();$('#sd-th').oninput();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!tmr)runS()}else if(tmr){clearInterval(tmr);tmr=null}})});io.observe(cv);
/* 4. CCTV pengesanan */
var c2=$('#cc-cv'),x2=c2.getContext('2d'),W=c2.width,H=c2.height,P=[{x:90,y:190,s:1,b:.93,v:.6,l:'Orang A'},{x:240,y:215,s:1.15,b:.88,v:-.5,l:'Orang B'},{x:400,y:120,s:.55,b:.58,v:.35,l:'Orang C (jauh)'},{x:520,y:170,s:.9,b:.8,v:-.4,l:'Orang D (membelakangi)'}],OBJ={x:330,y:230,s:.7,b:.47,l:'Pasu bunga'},t0=0;
function person(x,y,s,col){x2.strokeStyle=col;x2.lineWidth=5*s;x2.lineCap='round';x2.beginPath();x2.arc(x,y-52*s,9*s,0,6.3);x2.moveTo(x,y-43*s);x2.lineTo(x,y-14*s);x2.moveTo(x-14*s,y-34*s);x2.lineTo(x+14*s,y-34*s);x2.moveTo(x,y-14*s);x2.lineTo(x-10*s,y+14*s);x2.moveTo(x,y-14*s);x2.lineTo(x+10*s,y+14*s);x2.stroke()}
function box(x,y,s,conf,lab,ok){var w=44*s,h=86*s,l=x-w/2,t=y-62*s;x2.strokeStyle=ok?'#16a34a':'#ef4444';x2.lineWidth=2;x2.strokeRect(l,t,w,h);x2.fillStyle=ok?'#16a34a':'#ef4444';x2.fillRect(l,t-16,Math.max(w,86),16);x2.fillStyle='#fff';x2.font='11px system-ui';x2.fillText(lab+' '+conf.toFixed(2),l+3,t-4)}
var ccT=null;function frame(ts){var th=+$('#cc-th').value,det=0,fp=0,miss=0;x2.fillStyle='#1d2433';x2.fillRect(0,0,W,H);x2.fillStyle='#2a3348';x2.fillRect(0,250,W,70);x2.strokeStyle='#3b4660';for(var i=0;i<W;i+=60){x2.beginPath();x2.moveTo(i,0);x2.lineTo(i,250);x2.stroke()}
 x2.fillStyle='#9fb4ff';x2.font='11px ui-monospace,monospace';x2.fillText('CAM-01 · '+new Date().toTimeString().slice(0,8)+' · RTSP',8,16);
 P.forEach(function(p){p.x+=p.v*.5;if(p.x>W-30||p.x<30)p.v*=-1;var conf=Math.max(.05,Math.min(.99,p.b+Math.sin(ts/500+p.x/40)*.05));person(p.x,p.y,p.s,'#d9e2ff');if(conf>=th){det++;box(p.x,p.y,p.s,conf,'orang',true)}else{miss++;x2.setLineDash([4,4]);x2.strokeStyle='#f59e0b';x2.strokeRect(p.x-22*p.s,p.y-62*p.s,44*p.s,86*p.s);x2.setLineDash([]);x2.fillStyle='#f59e0b';x2.fillText('terlepas',p.x-20*p.s,p.y-66*p.s)}});
 x2.fillStyle='#5a8f5a';x2.fillRect(OBJ.x-12,OBJ.y-16,24,30);x2.fillStyle='#7bc47b';x2.beginPath();x2.arc(OBJ.x,OBJ.y-26,17,0,6.3);x2.fill();var oc=OBJ.b+Math.sin(ts/400)*.04;if(oc>=th){fp++;box(OBJ.x,OBJ.y+4,.55,oc,'orang',false)}
 $('#cc-st').innerHTML='Dikesan: <b>'+det+'</b> orang · <span class="'+(miss?'alarm':'okk')+'">terlepas: '+miss+'</span> · <span class="'+(fp?'alarm':'okk')+'">salah (pasu): '+fp+'</span>';$('#cc-thv').textContent=th.toFixed(2)}
function loop(ts){frame(ts);ccT=requestAnimationFrame(loop)}
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!ccT)ccT=requestAnimationFrame(loop)}else if(ccT){cancelAnimationFrame(ccT);ccT=null}})});io2.observe(c2);
/* 5. Saluran CCTV -> kehadiran */
var PL=[['📹','Kamera IP','Kamera menghantar video melalui rangkaian (strim RTSP). Kamera biasa sahaja sudah cukup; kualiti dan sudut menentukan ketepatan.'],['🖥️','Pemproses AI','Komputer kecil di tapak (cth mini-PC/Jetson/Coral) atau pelayan GPU mengambil bingkai, bukan seluruh video, beberapa kali sesaat.'],['🔍','Pengesan orang','Model pengesan objek (cth keluarga YOLO) mencari "ada orang di mana". Ini belum tahu siapa.'],['🪪','Pengecam wajah','Hanya jika perlu tahu identiti: wajah ditukar kepada nombor (embedding) dan dipadankan dengan pekerja berdaftar. Ini data biometrik.'],['🧾','Peraturan masuk','Jika dikenali ≥ N kali dalam M saat dekat pintu masuk, catat "masuk". Elak catatan berganda dengan masa tunggu.'],['🌐','API + web','Peranti hantar peristiwa ke API (nama/ID, masa, kamera). Web memaparkan kehadiran, lewat, laporan dan pembetulan oleh HR.']];
$('#pl').innerHTML=PL.map(function(f,i){return'<button data-i="'+i+'"><span style="font-size:22px">'+f[0]+'</span>'+f[1]+'</button>'}).join('');
function pl(i){$$('#pl button').forEach(function(b,j){b.classList.toggle('on',j===i)});$('#pl-c').innerHTML='<b>'+(i+1)+'. '+PL[i][1]+'.</b> '+PL[i][2]}
$('#pl').onclick=function(e){var b=e.target.closest('button');if(b)pl(+b.dataset.i)};pl(0);
})();
