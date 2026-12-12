(function(){var $=function(s){return document.querySelector(s)};
var bs='content';
function box(){var w=+$('#bw').value,p=+$('#bp').value,b=+$('#bb').value,m=+$('#bm').value,e=$('#bxm');
 e.style.setProperty('--m',m+'px');e.style.setProperty('--b',b+'px');e.style.setProperty('--p',p+'px');
 var c=$('#bxc');c.style.boxSizing=bs==='content'?'content-box':'border-box';
 var cw=bs==='content'?w:Math.max(0,w-2*p-2*b);
 /* lebar yang dipaparkan = lebar isi sebenar */
 e.style.setProperty('--w',cw+'px');c.textContent='isi '+cw+'px';
 var tot=cw+2*p+2*b;
 $('#bwv').textContent=w+'px';$('#bpv').textContent=p+'px';$('#bbv').textContent=b+'px';$('#bmv').textContent=m+'px';
 $('#bo').textContent=(bs==='content'?'width: '+w+'px; (content-box)\n':'width: '+w+'px; box-sizing: border-box;\n')+'isi sebenar  = '+cw+'px\nlebar kotak  = '+cw+' + '+2*p+' (padding) + '+2*b+' (border) = '+tot+'px\nruang di DOM = '+tot+' + '+2*m+' (margin) = '+(tot+2*m)+'px';}
['bw','bp','bb','bm'].forEach(function(i){$('#'+i).oninput=box});
$('#bs1').onclick=function(){bs='content';$('#bs1').classList.add('on');$('#bs2').classList.remove('on');box()};
$('#bs2').onclick=function(){bs='border';$('#bs2').classList.add('on');$('#bs1').classList.remove('on');box()};box();
function un(){var p=+$('#up').value||0,b=+$('#ub').value||16;$('#uo').textContent=p+'px = '+(p/b).toFixed(3).replace(/\.?0+$/,'')+'rem\nem (jika induk '+b+'px) = '+(p/b).toFixed(3).replace(/\.?0+$/,'')+'em\n% daripada lebar 360px = '+(p/360*100).toFixed(1)+'%\n% daripada lebar 1280px = '+(p/1280*100).toFixed(1)+'%'}
$('#up').oninput=un;$('#ub').oninput=un;un();
function bt(){var y=+$('#by').value,x=+$('#bx').value,f=+$('#bf').value,r=+$('#br').value,d=$('#db');
 d.style.setProperty('--py',y+'px');d.style.setProperty('--px',x+'px');d.style.setProperty('--fs',f+'px');d.style.setProperty('--r',r+'px');
 var h=Math.round(d.getBoundingClientRect().height);
 $('#bco').textContent='.butang {\n  padding: '+y+'px '+x+'px;\n  font-size: '+f+'px;\n  border-radius: '+r+'px;\n}\ntinggi butang kira-kira '+h+'px';
 var w=$('#bw2');if(h<44){w.style.display='block';w.textContent='⚠️ Terlalu kecil untuk jari di telefon. Disyorkan sekurang-kurangnya 44px tinggi supaya mudah ditekan.'}else w.style.display='none'}
['by','bx','bf','br'].forEach(function(i){$('#'+i).oninput=bt});bt();
var jv='flex-start',av='stretch';
function fl(){var e=$('#fx');e.style.justifyContent=jv;e.style.alignItems=av;$('#fc').textContent='.baris {\n  display: flex;\n  justify-content: '+jv+';\n  align-items: '+av+';\n}'}
$('#fj').onclick=function(e){var b=e.target.closest('button');if(!b)return;jv=b.dataset.v;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});fl()};
$('#fa').onclick=function(e){var b=e.target.closest('button');if(!b)return;av=b.dataset.v;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});fl()};fl();
BL.quiz($('#qz'),[['Apa beza padding dan margin?',['Padding di luar, margin di dalam','Padding ruang di dalam kotak, margin ruang di luar','Sama sahaja','Padding untuk gambar sahaja'],1,'Padding menolak kandungan dari sempadan; margin menolak elemen lain.'],
['Kotak width:300px, padding:20px, border:2px (content-box). Lebar penuh?',['300px','320px','344px','324px'],2,'300 + 40 + 4 = 344px. Dengan border-box ia kekal 300px.'],
['Unit mana mengikut saiz asas halaman?',['px','rem','mm','pt'],1,'rem bergantung pada saiz asas (biasanya 16px), baik untuk teks.'],
['Tinggi minimum butang disyorkan untuk telefon?',['10px','20px','sekitar 44px','100px'],2,'Jari lebih besar daripada kursor, jadi sasaran perlu cukup besar.'],
['Tag mana untuk pautan?',['&lt;link&gt;','&lt;a&gt;','&lt;p&gt;','&lt;span&gt;'],1,'&lt;a href="..."&gt; ialah pautan.']],'kuiz');
})();
