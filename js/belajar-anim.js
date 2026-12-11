(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var sleep=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
function story(id,nodes,steps){var st=$('#'+id),bub=$('.bub',st),pk={},cur=0,run=0;
 nodes.forEach(function(n){var d=document.createElement('div');d.className='n';d.id=id+n.k;d.style.left=n.x+'%';d.style.top=n.y+'%';d.innerHTML='<b>'+n.e+'</b>'+n.t;st.appendChild(d)});
 function node(k){return $('#'+id+k)}
 function put(e,k){var p=document.createElement('div');p.className='pk';p.textContent=e;var n=nodes.filter(function(x){return x.k===k})[0];p.style.left=n.x+'%';p.style.top=(n.y-6)+'%';st.appendChild(p);return p}
 function mv(p,k){var n=nodes.filter(function(x){return x.k===k})[0];p.style.left=n.x+'%';p.style.top=(n.y-6)+'%'}
 var paused=false;async function psl(ms){var t=0;while(t<ms){await sleep(100);if(!paused)t+=100}}
 async function play(){var my=++run;$$('.pk',st).forEach(function(x){x.remove()});$$('.n',st).forEach(function(n){n.classList.remove('on')});
  for(var i=0;i<steps.length&&my===run;i++){var s=steps[i];bub.textContent=s.say;$$('.n',st).forEach(function(n){n.classList.remove('on')});(s.on||[]).forEach(function(k){node(k).classList.add('on')});
   if(s.send){var p=put(s.send[0],s.send[1]);await psl(60);mv(p,s.send[2]);pk[i]=p;await psl(1900);if(s.fade)p.style.opacity=0}else await psl(s.wait||2200);await psl(Math.max(1800,s.say.length*70))}
  if(my===run)bub.textContent='✨ Tamat! Tekan Main lagi untuk ulang.'}
 var pb=$('[data-play="'+id+'"]');pb.onclick=function(){paused=false;pj.textContent='⏸ Jeda';play()};
 var pj=document.createElement('button');pj.className='bt g';pj.textContent='⏸ Jeda';pj.onclick=function(){paused=!paused;pj.textContent=paused?'▶ Sambung':'⏸ Jeda'};pb.after(pj);
 var o=new IntersectionObserver(function(e){if(e[0].isIntersecting&&!st.dataset.auto){st.dataset.auto=1;play()}},{threshold:.5});o.observe(st)}
/* 1 restoran */
story('s1',[{k:'a',x:16,y:50,e:'🧒',t:'Pelanggan (pelayar)'},{k:'b',x:40,y:50,e:'🧑‍🍳',t:'Pelayan (API)'},{k:'c',x:64,y:28,e:'👨‍🍳',t:'Dapur (pelayan web)'},{k:'d',x:85,y:52,e:'🧊',t:'Peti sejuk (pangkalan data)'}],
[{say:'Anda lapar dan mahu nasi lemak. Anda tidak masuk dapur sendiri.',on:['a']},
{say:'1. Anda beri PESANAN kepada pelayan. Dalam web ini dipanggil "request" (GET /menu/nasi-lemak).',send:['📝','a','b'],on:['a','b']},
{say:'2. Pelayan hantar pesanan ke dapur. Pelayan = API: orang tengah yang tahu cara bercakap dengan dapur.',send:['📝','b','c'],on:['b','c']},
{say:'3. Dapur ambil bahan dari peti sejuk (pangkalan data).',send:['🥚','c','d'],on:['c','d']},
{say:'4. Bahan kembali ke dapur, dimasak jadi hidangan.',send:['🍛','d','c'],on:['c','d']},
{say:'5. Pelayan hantar hidangan kepada anda. Ini RESPONS. Kod 200 OK bermaksud "berjaya"!',send:['🍛','b','a'],on:['a','b']},
{say:'Kalau menu tiada? Pelayan cakap 404: "tiada dalam menu". Kalau dapur terbakar? 500: "masalah di dapur".',on:['b','c'],wait:3000}]);
/* 2 DNS */
story('s2',[{k:'a',x:16,y:52,e:'💻',t:'Komputer anda'},{k:'b',x:50,y:22,e:'📖',t:'Buku alamat (DNS)'},{k:'c',x:84,y:52,e:'🏠',t:'Rumah laman web (pelayan)'}],
[{say:'Anda taip "contoh.com". Tetapi komputer hanya faham nombor, macam 203.0.113.7 (alamat IP).',on:['a']},
{say:'Komputer bertanya buku alamat internet (DNS): "Di mana rumah contoh.com?"',send:['❓','a','b'],on:['a','b']},
{say:'DNS menjawab: "Di 203.0.113.7!"',send:['📍','b','a'],on:['a','b']},
{say:'Sekarang komputer pergi terus ke rumah itu dan minta laman web.',send:['🚶','a','c'],on:['a','c']},
{say:'Pelayan hantar laman balik. Semua ini berlaku dalam sekelip mata! Domain = nama rumah, hosting = tanah dan rumah itu.',send:['📄','c','a'],on:['a','c'],wait:2500}]);
/* 3 UI vs UX */
var tg=$('#tg'),tsz=$('#tsz'),hit=0,miss=0,t0=0;
function spawn(){var s=+tsz.value,w=tg.clientWidth,h=tg.clientHeight;var b=document.createElement('button');b.className='tgt';b.style.width=b.style.height=s+'px';b.style.left=Math.random()*(w-s)+'px';b.style.top=Math.random()*(h-s)+'px';b.textContent='★';b.onclick=function(e){e.stopPropagation();hit++;b.remove();upd();spawn()};tg.innerHTML='';tg.appendChild(b);t0=t0||Date.now()}
function upd(){var t=(Date.now()-t0)/1000;$('#tgs').textContent='Kena: '+hit+' · Tersasar: '+miss+(hit?' · purata '+(t/hit).toFixed(1)+' s/sasaran':'')}
tg.onclick=function(){miss++;upd()};$('#tgr').onclick=function(){hit=miss=0;t0=0;upd();spawn()};tsz.oninput=function(){$('#tsv').textContent=tsz.value+'px';spawn()};spawn();
function ctr(){var f=+$('#uc').value,s=+$('#us').value;var b=$('#ub');var l=30+f*8;b.style.cssText='background:hsl(260,60%,'+(f<4?(75+f):45)+'%);color:'+(f<4?'#c9c0ee':'#fff')+';padding:'+(s*4)+'px '+(s*9)+'px;font-size:'+(10+s*1.6)+'px;border:0;border-radius:10px;font-weight:700';$('#uv').textContent=f<4||s<2?'😖 Susah dibaca / ditekan':f>=7&&s>=4?'😀 Jelas dan mudah ditekan':'🙂 Boleh, tetapi boleh lebih baik'}
$('#uc').oninput=$('#us').oninput=ctr;ctr();
/* 4 SEO */
var seoI=$$('#seo input');function seo(){var pts=0,tx=[];seoI.forEach(function(i){if(i.checked)pts+=+i.value});var rank=Math.max(1,10-Math.round(pts/10));$('#sm').style.width=pts+'%';$('#sr').textContent='#'+rank;
 var names=['Kedai Anda','Pesaing A','Pesaing B','Pesaing C'],list=[{n:'Pesaing A',s:62},{n:'Pesaing B',s:48},{n:'Pesaing C',s:30},{n:'Kedai Anda',s:pts}].sort(function(a,b){return b.s-a.s});
 $('#sl').innerHTML=list.map(function(x,i){return '<div class="'+(x.n==='Kedai Anda'?'me':'')+'"><span>'+(i+1)+'. '+x.n+'</span><span>'+x.s+' mata</span></div>'}).join('')}
seoI.forEach(function(i){i.onchange=seo});seo();
(function(){var svg=$('#spd'),pages=[[50,50],[20,25],[80,25],[20,78],[80,78],[50,12],[50,88]],links=[[0,1],[0,2],[0,3],[0,4],[1,5],[2,5],[3,6],[4,6]],ns='http://www.w3.org/2000/svg',h='';
 links.forEach(function(l){h+='<line x1="'+pages[l[0]][0]+'" y1="'+pages[l[0]][1]+'" x2="'+pages[l[1]][0]+'" y2="'+pages[l[1]][1]+'" stroke="#c9c0ee" stroke-width="1.2"/>'});
 pages.forEach(function(p,i){h+='<circle class="nd" id="nd'+i+'" cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#bfe0dc"/><text x="'+p[0]+'" y="'+(p[1]+1.8)+'" font-size="5" text-anchor="middle">'+(i?'📄':'🏠')+'</text>'});h+='<text id="bot" x="50" y="50" font-size="9" text-anchor="middle" style="transition:all 1s">🕷️</text>';svg.innerHTML=h;
 var order=[0,1,5,2,3,6,4],bot=$('#bot',svg);async function crawl(){$('#spt').textContent='Robot Google mula merangkak...';$$('.nd',svg).forEach(function(n){n.setAttribute('fill','#bfe0dc')});for(var i=0;i<order.length;i++){var p=pages[order[i]];bot.setAttribute('x',p[0]);bot.setAttribute('y',p[1]-4);await sleep(900);$('#nd'+order[i]).setAttribute('fill','#16a34a');$('#spt').textContent='Dibaca: '+(i+1)+' daripada 7 halaman'}$('#spt').textContent='✅ Semua halaman dijumpai dan dimasukkan ke indeks. Halaman yang tiada pautan ke mana-mana tidak akan dijumpai!'}$('#spg').onclick=crawl})();
/* 5 SME */
var smeI=$$('#sme input');function sme(){var v=1000,lines=[['Pelawat',1000]],r=0.3,i;var m={};smeI.forEach(function(x){m[x.dataset.k]=x.checked});
 var intr=0.2+(m.foto?.15:0)+(m.harga?.1:0)+(m.mob?.1:0),chat=intr*(0.3+(m.wa?.3:0)),beli=chat*(0.25+(m.bayar?.2:0)+(m.ulas?.1:0));
 var a=[['👀 Pelawat',1000],['❤️ Berminat',Math.round(1000*intr)],['💬 Bertanya',Math.round(1000*chat)],['🛒 Membeli',Math.round(1000*beli)]];
 $('#fn').innerHTML=a.map(function(x,i){return '<div style="width:'+Math.max(18,x[1]/10)+'%">'+x[0]+': '+x[1]+'</div>'}).join('');$('#fb').textContent=a[3][1]}
smeI.forEach(function(i){i.onchange=sme});sme();

/* 6 satu klik */
story('s6',[{k:'a',x:15,y:52,e:'⌨️',t:'Anda tekan Enter'},{k:'b',x:33,y:22,e:'📖',t:'DNS'},{k:'c',x:52,y:50,e:'🔒',t:'Salam selamat (TLS)'},{k:'d',x:70,y:24,e:'🖥️',t:'Pelayan web'},{k:'e',x:86,y:52,e:'🗄️',t:'Pangkalan data'}],
[{say:'1. Anda taip alamat dan tekan Enter.',on:['a']},{say:'2. Cari alamat IP melalui DNS.',send:['❓','a','b'],on:['b']},{say:'3. Berjabat tangan secara rahsia (HTTPS) supaya tiada yang mengintip.',send:['🤝','b','c'],on:['c']},{say:'4. Hantar permintaan ke pelayan web.',send:['📝','c','d'],on:['d']},{say:'5. Pelayan bertanya pangkalan data.',send:['🔎','d','e'],on:['e']},{say:'6. Data kembali, halaman disusun dan dihantar ke skrin anda.',send:['📄','e','a'],on:['a'],wait:2000},{say:'Semua ini biasanya kurang daripada satu saat! ⚡',on:['a'],wait:2200}]);
/* 7 sebelum selepas */
var bs=0,bsteps=[['Mula: sukar dibaca','Laman ini susah dibaca. Tekan "Baiki".',function(){}],['Teks lebih besar dan jelas','Saiz dan jenis huruf yang selesa dibaca.',function(){$('#ba-p').style.cssText='font:15px/1.6 system-ui;color:#555'}],['Kontras warna yang betul','Tajuk kuning atas putih tidak kelihatan. Tukar kepada gelap.',function(){$('#ba-t').style.cssText='font:800 22px system-ui;color:#0b2e2b'}],['Satu tindakan utama yang jelas','Butang besar, berwarna, dengan kata kerja yang jelas.',function(){var b=$('#ba-b');b.textContent='Lihat produk';b.style.cssText='font:700 16px system-ui;padding:12px 22px;background:#0f766e;color:#fff;border:0;border-radius:12px;margin-top:8px'}],['Ruang dan susunan','Jarak lega membantu mata berehat. Laman nampak profesional.',function(){$('#ba').style.padding='24px';$('#ba-t').textContent='Kedai Kami: barang berkualiti, harga berpatutan';$('#ba-p').textContent='Pilih daripada ratusan produk. Penghantaran ke seluruh Malaysia.'}]];
function bafix(){if(bs>=bsteps.length-0)return;var s=bsteps[bs];s[2]();$('#bac').textContent=s[1];bs++;$('#bam').style.width=(bs/bsteps.length*100)+'%'}
$('#bafix').onclick=bafix;$('#bare').onclick=function(){location.hash='#s-7';var a=$('#ba');a.removeAttribute('style');a.style.cssText='background:#fff;min-height:210px;text-align:left;place-items:start;align-content:start';$('#ba-t').style.cssText='font:700 12px serif;color:#ff0';$('#ba-t').textContent='KEDAI KAMI LAGI MURAH';$('#ba-p').style.cssText='font-size:11px;color:#aaa';$('#ba-p').textContent='kami jual macam-macam barang murah murah semua ada datang la beli sekarang tekan sini';var b=$('#ba-b');b.textContent='klik';b.style.cssText='font-size:9px;padding:2px 6px';bs=0;$('#bam').style.width='0';$('#bac').textContent='Laman ini susah dibaca. Tekan "Baiki".'};
/* 8 kurier */
var VB=[['GET /produk/5','Ambil: kurier pergi ke gudang dan bawa pulang salinan produk 5. Tiada apa diubah.','📦','🏬'],['POST /produk','Hantar baharu: kurier letak produk baharu di gudang. Jawapan: 201 Created.','🆕','🏬'],['PUT /produk/5','Kemas kini: kurier ganti produk 5 dengan versi baharu.','✏️','🏬'],['DELETE /produk/5','Buang: kurier keluarkan produk 5 dari gudang. Hati-hati, tidak boleh dipatah balik!','🗑️','🏬']];
(function(){var st=$('#s8'),bub=$('.bub',st);st.insertAdjacentHTML('beforeend','<div class="n" style="left:16%;top:50%"><b>🧑</b>Anda</div><div class="n" style="left:84%;top:50%"><b>🏬</b>Gudang (pelayan)</div>');
 $('#vb').onclick=async function(e){var b=e.target.closest('button');if(!b)return;$$('#vb .bt').forEach(function(x){x.classList.add('g')});b.classList.remove('g');var v=VB[+b.dataset.v];$$('.pk',st).forEach(function(x){x.remove()});bub.textContent=v[0]+': '+v[1];var p=document.createElement('div');p.className='pk';p.textContent='🛵';p.style.left='16%';p.style.top='44%';st.appendChild(p);await sleep(60);p.style.left='84%';await sleep(1100);p.textContent=v[2];await sleep(300);p.style.left='16%';await sleep(1100)}})();
/* kuiz & lencana */
var QS=[['Apa itu API dalam analogi restoran?',['Pelanggan','Pelayan yang menghubungkan anda dengan dapur','Peti sejuk','Menu'],1,'API ialah orang tengah yang membawa permintaan dan jawapan.'],['Kod 404 bermaksud apa?',['Berjaya','Pelayan rosak','Tidak dijumpai','Perlu log masuk'],2,'404 = tiada sumber itu di alamat tersebut.'],['Apa fungsi DNS?',['Menyimpan gambar','Menukar nama domain kepada alamat IP','Menghantar e-mel','Memadam virus'],1,'DNS ialah buku alamat internet.'],['Mana satu penambahbaikan UX?',['Warna kelip-kelip','Butang utama yang jelas dan cukup besar','Teks sangat kecil','Seratus butang'],1,'Satu tindakan utama yang jelas memudahkan pengguna.'],['Mengapa halaman tanpa pautan sukar dijumpai Google?',['Google malas','Robot merangkak melalui pautan','Warna salah','Terlalu cantik'],1,'Robot mengikut pautan dari halaman ke halaman.'],['PUT dalam API biasanya untuk...',['Mengambil data','Mengemas kini data','Memadam data','Melihat lencana'],1,'PUT menggantikan atau mengemas kini sumber sedia ada.']];
BL.quiz($('#qz'),QS);
function bd(){$('#bd').innerHTML=Object.keys(BL.badges).filter(function(k){return k==='anim'||k==='kuiz'||k==='kuiz5'}).map(function(k){var b=BL.badges[k];return '<span class="badge '+(BL.have(k)?'':'off')+'" title="'+b[2]+'">'+b[0]+' '+b[1]+'</span>'}).join('')}
BL.onaward=bd;bd();document.addEventListener('click',function(e){if(e.target.closest('[data-play]'))BL.award('anim')});
})();