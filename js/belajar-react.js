(function(){var $=function(s){return document.querySelector(s)};
var e=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function kad(p){return '<div class="pulau" style="border:2px solid #cfe7e4;border-radius:14px;padding:12px 16px;max-width:240px;background:#fff">'+(p.baharu?'<span style="background:#fff0d6;color:#7a4a00;border-radius:99px;padding:2px 9px;font-size:11px;font-weight:700">Baharu</span>':'')+'<h3 style="margin:6px 0 2px">'+e(p.nama)+'</h3><b>RM '+e(p.harga)+'</b></div>'}
function r1(){var p={nama:$('#p-n').value,harga:$('#p-h').value,baharu:$('#p-b').checked};$('#p-o').textContent='<Kad nama="'+p.nama+'" harga={'+(p.harga||0)+'} baharu={'+p.baharu+'} />';$('#p-v').innerHTML=kad(p)}
['#p-n','#p-h','#p-b'].forEach(function(s){$(s).addEventListener('input',r1)});r1();
var S={kira:0,tugas:[{id:1,t:'Belajar JSX'},{id:2,t:'Cuba useState'}],id:3};
function render(){$('#c-v').textContent=S.kira;$('#c-s').textContent=S.kira<0?'negatif':S.kira===0?'sifar':'positif';
$('#t-l').innerHTML=S.tugas.map(function(x){return '<li data-id="'+x.id+'">'+e(x.t)+' <button class="btn" data-d="'+x.id+'" style="padding:1px 8px">x</button></li>'}).join('');
$('#t-o').textContent='state = '+JSON.stringify({kira:S.kira,tugas:S.tugas.length+' item'})+'\nrender() dipanggil semula selepas setiap perubahan'}
function set(f){f();render()}
$('#c-p').onclick=function(){set(function(){S.kira++})};$('#c-m').onclick=function(){set(function(){S.kira--})};
$('#t-a').onclick=function(){var v=$('#t-i').value.trim();if(!v)return;set(function(){S.tugas=S.tugas.concat([{id:S.id++,t:v}])});$('#t-i').value=''};
$('#t-l').onclick=function(ev){var d=ev.target.getAttribute('data-d');if(d)set(function(){S.tugas=S.tugas.filter(function(x){return x.id!=d})})};
render();
BL.quiz($('#qz'),[["React menerangkan UI sebagai?",["Arahan DOM langkah demi langkah","Fungsi daripada data (state dan props)","Fail CSS","Pangkalan data"],1,"Anda terangkan rupa untuk keadaan data; React urus perubahan."],["Props ialah?",["Ingatan dalaman komponen","Input yang dihantar kepada komponen","Pelayan","Satu jenis CSS"],1,"Props datang dari luar; state milik komponen."],["Cara betul menambah item pada state array?",["tugas.push(x)","setTugas([...tugas, x])","tugas = x","Tidak boleh"],1,"Buat array baharu supaya React sedar perubahan."],["Untuk apa key dalam senarai?",["Menghias","Mengenal pasti item dengan stabil semasa dipaparkan semula","Menyimpan kata laluan","Menukar warna"],1,"Key membantu React memadankan item lama dan baharu."],["Laman portfolio mudah paling sesuai dengan?",["HTML dan CSS biasa","Pasukan React besar","Pangkalan data awan","Kubernetes"],0,"Jangan guna alat besar untuk masalah kecil."]],'kuiz')})();
