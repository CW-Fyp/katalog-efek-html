(function(){var $=function(s){return document.querySelector(s)};

(function(){var $=function(i){return document.getElementById(i)};
var t=120;setInterval(function(){t=t>0?t-1:120;if($('m503'))$('m503').textContent=('0'+((t/60)|0)).slice(-2)+':'+('0'+(t%60)).slice(-2)},1000);
$('boff').onclick=function(){$('doff').classList.toggle('on')};
function chk(){var v=$('vem').value.trim(),m=$('mem'),i=$('vem');if(!v){m.textContent='⚠️ Sila isi e-mel anda.';i.className='ei bad';return 0}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){m.textContent='⚠️ Format e-mel tidak sah. Contoh: nama@contoh.my';i.className='ei bad';return 0}
m.textContent='';i.className='ei ok';return 1}
$('vem').onblur=chk;$('vgo').onclick=function(){if(!chk()){$('vem').classList.remove('shk');void $('vem').offsetWidth;$('vem').classList.add('shk');$('vem').focus()}else{$('mem').style.color='#15803d';$('mem').textContent='✅ Dihantar (demo).'}};
var tm;$('tgo').onclick=function(){var s=$('tst');s.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){s.classList.remove('on')},4000)};
$('rgo').onclick=function(){var n=0,d=1000,l=$('rlog');l.textContent='';(function go(){n++;l.textContent='Percubaan '+n+' gagal…';if(n>=4){l.textContent='Gagal selepas 4 percubaan. Sila cuba lagi nanti.';return}l.textContent+=' cuba semula dalam '+d/1000+'s';setTimeout(go,d);d*=2})()};
function sk(){$('sk').innerHTML='<div class="sk"></div><div class="sk" style="width:70%"></div><div class="sk" style="width:85%"></div>';setTimeout(function(){$('sk').innerHTML='<div class="fail">⚠️ Tidak dapat memuat kad ini.<br><button class="eb g" id="sr" style="margin-top:6px">Cuba lagi</button></div>';$('sr').onclick=sk},1400)}
$('sgo').onclick=sk;sk();
var lt;$('lgo').onclick=function(){clearInterval(lt);var s=5,o=$('llog');o.textContent='Terlalu banyak percubaan. Cuba lagi dalam '+s+'s';lt=setInterval(function(){s--;o.textContent=s>0?'Terlalu banyak percubaan. Cuba lagi dalam '+s+'s':'Anda boleh cuba lagi.';if(s<=0)clearInterval(lt)},1000)};
$('ugo').onclick=function(){var b=$('ubar'),i=b.firstChild;b.className='bar';i.style.width='0';$('umsg').textContent='';setTimeout(function(){i.style.width='40%'},50);setTimeout(function(){b.className='bar err';i.style.width='40%';$('umsg').textContent='⚠️ Fail terlalu besar (150 MB). Had ialah 50 MB. Mampatkan video atau pilih fail lain.'},900)};
})();
BL.quiz($('#qz'),[["Tiga bahagian mesej ralat yang baik?", ["Kod, jejak, fail", "Apa berlaku, kenapa, apa boleh buat", "Maaf, maaf, maaf", "Warna, ikon, bunyi"], 1, "Beritahu kejadian, sebab ringkas dan langkah seterusnya."], ["Halaman 404 mesti menghantar status?", ["200", "404", "301", "500"], 1, "Jika 200 enjin carian menganggapnya halaman sah."], ["Retry yang baik?", ["Ulang tanpa henti", "Gandakan jeda dan had percubaan", "Sekali sahaja tanpa pilihan", "Padam data"], 1, "Exponential backoff dengan had."], ["Mesej log masuk salah patut?", ["Nyatakan e-mel tidak wujud", "Umum: e-mel atau kata laluan salah", "Tunjuk kata laluan betul", "Kosongkan halaman"], 1, "Jangan dedah sama ada akaun wujud."]],'kuiz')})();
