(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
/* ===== Cerita animasi ===== */
var S={
web:{n:'Kenali Web',A:{u:['🧑‍💻','Anda'],b:['🖥️','Pelayar'],d:['📒','DNS'],s:['🗄️','Pelayan'],p:['📨','Permintaan'],f:['📄','HTML'],c:['🎨','CSS'],j:['⚙️','JS'],g:['🖼️','Halaman siap']},
 sc:[{t:'Anda taip kedai.my dan tekan Enter. Pelayar (browser) ialah wakil anda di internet.',v:{u:[12,60],b:[32,60]}},
 {t:'Pelayar belum tahu di mana kedai.my berada. Ia bertanya DNS, seperti menyelak buku telefon.',v:{u:[12,60],b:[32,60],d:[55,22],p:[44,38,'kedai.my ?']}},
 {t:'DNS menjawab dengan alamat IP pelayan: 203.0.113.10. Sekarang pelayar tahu ke mana hendak pergi.',v:{u:[12,60],b:[32,60],d:[55,22],p:[32,60,'IP 203.0.113.10']}},
 {t:'Pelayar menghantar permintaan HTTP(S) kepada pelayan: "Tolong beri halaman utama."',v:{u:[12,60],b:[32,60],s:[85,60],p:[60,60,'GET /']}},
 {t:'Pelayan menyediakan fail dan menghantarnya balik: HTML (struktur), CSS (rupa), JS (kelakuan).',v:{u:[12,60],b:[32,60],s:[85,60],f:[62,30],c:[56,60],j:[62,88]}},
 {t:'Pelayar menyusun semuanya dan melukis halaman. Semua ini berlaku dalam sesaat dua.',v:{u:[12,60],b:[32,60],g:[62,55,'Siap!']}}]},
hosting:{n:'Kenali Hosting',A:{dm:['🏷️','Domain'],bd:['🏢','Pelayan (hosting)'],h1:['🏠','Laman A'],h2:['🏠','Laman B'],h3:['🏠','Laman anda'],fl:['📦','Fail anda'],cp:['🧰','cPanel'],dn:['📒','DNS'],vs:['👥','Pelawat'],vp:['🏗️','Naik taraf: VPS']},
 sc:[{t:'Domain ialah nama atau alamat rumah anda di internet, contoh kedai.my. Anda sewa nama itu setahun demi setahun.',v:{dm:[50,50]}},
 {t:'Hosting ialah bangunan (pelayan) yang kekal hidup 24 jam untuk menyimpan fail laman anda.',v:{dm:[22,50],bd:[72,50]}},
 {t:'Dalam hosting kongsi, satu pelayan menempatkan ramai penyewa. Murah, tetapi sumber (CPU, RAM) dikongsi.',v:{dm:[14,50],bd:[62,28],h1:[48,66],h2:[62,66],h3:[76,66]}},
 {t:'Anda memuat naik fail melalui cPanel atau FTP ke ruang anda sahaja.',v:{dm:[14,50],bd:[62,28],h1:[48,70],h2:[62,70],h3:[76,70],cp:[28,28],fl:[38,52]}},
 {t:'DNS menyambungkan nama domain kepada bangunan itu supaya orang tidak perlu menghafal nombor IP.',v:{dm:[14,50],dn:[38,20],bd:[66,28],h1:[52,72],h2:[66,72],h3:[80,72]}},
 {t:'Pelawat menaip nama anda, DNS menunjukkan jalan, dan pelayan menghantar laman anda.',v:{vs:[14,70],dm:[34,28],dn:[48,12],bd:[78,40],h3:[78,76]}},
 {t:'Bila pelawat terlalu ramai atau sistem makin berat, anda boleh naik taraf kepada VPS yang sumbernya khas untuk anda.',v:{h3:[30,50],vp:[72,50]}}]}};
var st={k:'web',i:0,t:null,play:true,done:false};
function build(){var s=S[st.k],h='';Object.keys(s.A).forEach(function(id){h+='<div class="ac h" data-id="'+id+'" style="left:50%;top:50%"><span class="em">'+s.A[id][0]+'</span><small>'+s.A[id][1]+'</small></div>'});$('#sty').innerHTML=h}
function show(i){var s=S[st.k],sc=s.sc[i];st.i=i;$('#sty-c').textContent=(i+1)+'/'+s.sc.length+' · '+sc.t;$('#sty-bar').style.width=((i+1)/s.sc.length*100)+'%';
 $$('#sty .ac').forEach(function(el){var v=sc.v[el.dataset.id];if(v){el.classList.remove('h');el.style.left=v[0]+'%';el.style.top=v[1]+'%';el.querySelector('small').textContent=v[2]||s.A[el.dataset.id][1]}else el.classList.add('h')})}
function next(user){var n=S[st.k].sc.length;if(st.i<n-1)show(st.i+1);else if(user)show(0);else{st.play=false;$('#sty-p').textContent='↺ Ulang'}}
function loop(){clearTimeout(st.t);st.t=setTimeout(function(){if(st.play&&!document.hidden&&vis)next(false);loop()},4800)}
var vis=false;new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe($('#sty'));
function sel(k){st.k=k;st.play=true;$('#sty-p').textContent='⏸ Jeda';$$('#sty-t .bt').forEach(function(b){b.classList.toggle('on',b.dataset.k===k)});build();requestAnimationFrame(function(){requestAnimationFrame(function(){show(0)})})}
$('#sty-t').innerHTML=Object.keys(S).map(function(k){return'<button class="bt g" data-k="'+k+'">▶ '+S[k].n+'</button>'}).join('');
$('#sty-t').onclick=function(e){var b=e.target.closest('button');if(b)sel(b.dataset.k)};
$('#sty-p').onclick=function(){if($('#sty-p').textContent.indexOf('Ulang')>-1){st.play=true;show(0);this.textContent='⏸ Jeda';return}st.play=!st.play;this.textContent=st.play?'⏸ Jeda':'▶ Main'};
$('#sty-n').onclick=function(){next(true)};$('#sty-b').onclick=function(){show(Math.max(0,st.i-1))};
sel('web');loop();
/* ===== API playground ===== */
var DB=[{id:1,tajuk:'Beli sensor suhu',siap:false},{id:2,tajuk:'Pasang label QR',siap:true}],nid=3;
var presets={senarai:['GET','/api/tugasan',true,''],cipta:['POST','/api/tugasan',true,'{"tajuk":"Uji pengimbas"}'],satu:['GET','/api/tugasan/1',true,''],kemas:['PATCH','/api/tugasan/1',true,'{"siap":true}'],padam:['DELETE','/api/tugasan/2',true,''],hilang:['GET','/api/tugasan/99',true,''],tiadakunci:['GET','/api/tugasan',false,''],rosak:['POST','/api/tugasan',true,'{tajuk: rosak'],kosong:['POST','/api/tugasan',true,'{}']};
function api(m,p,key,body){var r={s:200,t:'OK',b:null,h:{}};if(!key)return{s:401,t:'Unauthorized',b:{ralat:'Kunci API tiada atau salah'}};
 var mm=p.match(/^\/api\/tugasan(?:\/(\d+))?$/);if(!mm)return{s:404,t:'Not Found',b:{ralat:'Laluan tidak wujud'}};var id=mm[1]?+mm[1]:null;
 var it=id?DB.filter(function(x){return x.id===id})[0]:null;
 if(m==='GET'){if(id&&!it)return{s:404,t:'Not Found',b:{ralat:'Tugasan '+id+' tiada'}};return{s:200,t:'OK',b:id?it:DB}}
 if(m==='POST'){if(id)return{s:405,t:'Method Not Allowed',b:{ralat:'POST tidak dibenarkan pada /:id'}};var d;try{d=JSON.parse(body||'')}catch(e){return{s:400,t:'Bad Request',b:{ralat:'JSON tidak sah'}}}if(!d.tajuk||typeof d.tajuk!=='string')return{s:422,t:'Unprocessable Entity',b:{ralat:'Medan "tajuk" wajib'}};var n={id:nid++,tajuk:d.tajuk.slice(0,80),siap:false};DB.push(n);return{s:201,t:'Created',b:n,h:{Location:'/api/tugasan/'+n.id}}}
 if(m==='PATCH'||m==='PUT'){if(!it)return{s:404,t:'Not Found',b:{ralat:'Tugasan '+id+' tiada'}};var e;try{e=JSON.parse(body||'')}catch(x){return{s:400,t:'Bad Request',b:{ralat:'JSON tidak sah'}}}if('siap'in e)it.siap=!!e.siap;if('tajuk'in e)it.tajuk=String(e.tajuk).slice(0,80);return{s:200,t:'OK',b:it}}
 if(m==='DELETE'){if(!it)return{s:404,t:'Not Found',b:{ralat:'Tugasan '+id+' tiada'}};DB=DB.filter(function(x){return x.id!==id});return{s:204,t:'No Content',b:null}}
 return{s:405,t:'Method Not Allowed',b:{ralat:'Kaedah tidak disokong'}}}
function send(){var m=$('#ap-m').value,p=$('#ap-p').value.trim(),k=$('#ap-k').checked,b=$('#ap-b').value;var r=api(m,p,k,b);
 var req=m+' '+p+' HTTP/1.1\nHost: domain-anda.my\n'+(k?'X-API-Key: ••••••••\n':'')+(m==='GET'||m==='DELETE'?'':'Content-Type: application/json\n\n'+b);
 var cls=r.s<300?'sc2':r.s<500?'sc4':'sc5';var rb=r.b===null?'(tiada kandungan)':JSON.stringify(r.b,null,2);
 var hd=Object.keys(r.h||{}).map(function(x){return x+': '+r.h[x]}).join('\n');
 $('#ap-rq').textContent=req;$('#ap-rs').innerHTML='<span class="'+cls+'" style="font-weight:800">HTTP/1.1 '+r.s+' '+r.t+'</span>\nContent-Type: application/json'+(hd?'\n'+hd:'')+'\n\n'+rb.replace(/</g,'&lt;');
 $('#ap-db').textContent=JSON.stringify(DB)}
$$('[data-ps]').forEach(function(b){b.onclick=function(){var x=presets[b.dataset.ps];$('#ap-m').value=x[0];$('#ap-p').value=x[1];$('#ap-k').checked=x[2];$('#ap-b').value=x[3];send()}});$('#ap-go').onclick=send;
$('#ap-rq').textContent='Pilih satu contoh di atas atau tekan Hantar.';$('#ap-db').textContent=JSON.stringify(DB);
})();
