(function(){var $=function(s){return document.querySelector(s)};
var tm,n=0,ti=0;function tx(){var t=$('#ty');if(!t)return}
document.addEventListener('click',function(e){var b=e.target.closest('[data-u]');if(!b)return;var k=b.dataset.u;
if(k=='toast'){var t=document.createElement('div');t.className='toast9';t.textContent='Disimpan!';document.body.appendChild(t);setTimeout(function(){t.remove()},2000)}
if(k=='modal')$('#dlg').showModal();if(k=='modalx')$('#dlg').close();
if(k=='tab'){[].forEach.call($('#tb').children,function(x){x.classList.toggle('on',x===b)});$('#tbo').textContent='Panel '+['satu','dua','tiga'][b.dataset.i]}
if(k=='ring'){var r=$('#ring');r.style.strokeDashoffset=226*(1-.75)}
if(k=='salin'){var tt=$('#cpt').textContent;(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(tt):Promise.reject()).then(function(){$('#cpo').textContent='Disalin!'},function(){$('#cpo').textContent='Tidak dapat salin (izin pelayar)'})}
if(k=='riak'){var s=document.createElement('span');s.className='rp';var q=b.getBoundingClientRect();s.style.left=(e.clientX-q.left)+'px';s.style.top=(e.clientY-q.top)+'px';b.appendChild(s);setTimeout(function(){s.remove()},650)}
if(k=='taip'){clearInterval(tm);var m='Hai! Selamat datang ke katalog.',i=0,el=$('#ty');el.textContent='';tm=setInterval(function(){el.textContent=m.slice(0,++i);if(i>=m.length)clearInterval(tm)},70)}});
$('#swc').onchange=function(){$('#swo').textContent=this.checked?'Hidup':'Mati'};
$('#st').onclick=function(e){var r=this.getBoundingClientRect(),n=Math.max(1,Math.ceil((e.clientX-r.left)/(r.width/5)));this.textContent='★'.repeat(n)+'☆'.repeat(5-n);$('#sto').textContent='Nilai: '+n+' / 5'};
BL.quiz($('#qz'),[["Elemen HTML untuk dialog terbina dalam?", ["dialog", "popup", "modalbox", "window"], 0, "Elemen dialog dengan showModal()."], ["Akordion tanpa JavaScript guna?", ["details dan summary", "div", "span", "img"], 0, "Elemen details/summary."], ["Skeleton berguna untuk?", ["Semasa data dimuat", "Bunyi", "Cetak", "Padam"], 0, "Menunjukkan tempat kandungan akan muncul."], ["Tooltip yang boleh difokus dengan papan kekunci memerlukan?", ["tabindex", "alt", "href", "lang"], 0, "tabindex=\"0\" membolehkan fokus."]],'kuiz')})();
