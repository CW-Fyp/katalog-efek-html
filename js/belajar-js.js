(function(){var $=function(s){return document.querySelector(s)};
var n=0;$('#jb').onclick=function(){n++;$('#jo').textContent='Anda tekan '+n+' kali'};
$('#tv').onclick=function(e){var b=e.target.closest('button');if(!b)return;var v=b.dataset.v,t,x;
 try{x=eval('('+v+')');t=x===null?'object':Array.isArray(x)?'object (array)':typeof x}catch(_){t='?'}
 $('#to').textContent='typeof '+v+'  →  '+t+(v==='null'?'\n(kelakar: null dilaporkan "object", ini kesilapan lama JS)':'')};
function hg(u){return u<5?'Percuma':u<13?'RM5':'RM10'}
function ua(){var u=+$('#ua').value;$('#uav').textContent=u;$('#uo2').textContent='harga('+u+') → "'+hg(u)+'"'}$('#ua').oninput=ua;ua();
$('#ta').onclick=function(){var i=$('#ti'),v=i.value.trim();if(!v)return;var li=document.createElement('li');li.textContent=v;li.style.cursor='pointer';li.title='Tekan untuk padam';li.onclick=function(){li.remove()};$('#tl').appendChild(li);i.value='';i.focus()};
$('#ti').onkeydown=function(e){if(e.key==='Enter')$('#ta').click()};
function ga(){var n=+$('#ga').value;$('#gav').textContent=n;var h='';for(var i=1;i<=n;i++)h+='<div>'+i+'</div>';$('#gl').innerHTML=h}$('#ga').oninput=ga;ga();
BL.quiz($('#qz'),[['Apa beza let dan const?',['Tiada beza','const tidak boleh diberi nilai lain selepas ditetapkan','let untuk teks sahaja','const lebih laju'],1,'const bermaksud pemalar: rujukan tidak boleh ditukar.'],
['Apa fungsi console.log()?',['Memadam fail','Mencetak nilai ke Console untuk semakan','Membuka laman','Menyimpan data'],1,'Alat utama untuk melihat apa yang berlaku dalam kod.'],
['Apa itu DOM?',['Satu bahasa baharu','Peta elemen laman yang boleh diubah oleh JS','Pelayan web','Jenis pangkalan data'],1,'Document Object Model: JS membaca dan mengubah laman melaluinya.'],
['Apa hasil 3 + "4" dalam JS?',['7','"34"','Ralat','undefined'],1,'Nombor + teks menyambung jadi teks "34". Ini sebab jenis data penting.']],'kuiz')})();
