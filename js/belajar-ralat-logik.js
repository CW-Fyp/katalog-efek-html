(function(){var $=function(s){return document.querySelector(s)};

(function(){var $=function(i){return document.getElementById(i)};
function on(i,f){$('b'+i).onclick=function(){$('o'+i).textContent=f()}}
on(1,function(){var a=+$('x1').value,b=+$('y1').value,s=a+b;return a+' + '+b+' = '+s+'\n'+(s===0.3?'sama dengan 0.3':'TIDAK sama dengan 0.3 (===)')+'\ntoFixed(2): '+s.toFixed(2)});
on(2,function(){var L=['a','b','c','d','e'],v=$('s2').value,o=[];var st=v=='1'?1:0,en=v=='2'?5:4;for(var i=st;i<=en;i++)o.push(i+': '+L[i]);return o.join('\n')});
on(3,function(){var a=+$('a3').value,b=+$('b3x').value;return 'JS (/): '+(a/b)+'\nbahagi integer (C/Java): '+Math.trunc(a/b)+'\nsisa (%): '+(a%b)});
on(4,function(){var a=$('a4').value,b=$('b3x')&&$('b4').value;return 'a + b (teks)   = "'+(a+b)+'"\nNumber(a)+Number(b) = '+(Number(a)+Number(b))+'\n"10" < "9" ? '+("10"<"9")+'\n10 < 9 ? '+(10<9)});
on(6,function(){var o=[];o.push('1');setTimeout(function(){},0);Promise.resolve().then(function(){});o.push('4');return 'Urutan dalam konsol:\n1\n4\n3 (promise)\n2 (setTimeout)'});
on(7,function(){var a=[1,2],b=a;b.push(3);var c=a.slice();c.push(9);return 'a = ['+a+']  (ikut berubah)\nc (salinan) = ['+c+']  a kekal ['+a+']'});
on(9,function(){var n=1;function f(){var n=2;return n}var r=f();return 'dalam fungsi n = '+r+'\ndi luar n = '+n});
on(10,function(){var d=new Date(2026,0,1);return 'new Date(2026,0,1) bulan = '+d.getMonth()+' (0 = Januari)\nISO UTC: '+new Date('2026-12-12').toISOString()+'\nKuala Lumpur: '+new Date('2026-12-12T00:00:00Z').toLocaleString('ms-MY',{timeZone:'Asia/Kuala_Lumpur'})});
})();
BL.quiz($('#qz'),[["Ciri ralat logik?", ["Ada mesej merah", "Tiada mesej, hasil salah", "Skrip tidak mula", "Pelayar crash"], 1, "Program berjalan seperti ditulis tetapi bukan seperti dimaksudkan."], ["Kenapa 0.1+0.2 !== 0.3?", ["Pepijat pelayar", "Pecahan binari tidak tepat", "Salah tarikh", "Salah jenis"], 1, "Format titik terapung."], ["\"5\" + 3 dalam JavaScript ialah?", ["8", "\"53\"", "Ralat", "NaN"], 1, "+ dengan teks menggabung."], ["Cara terbaik tangani stok serentak?", ["Harap tak berlaku", "Transaksi / kemas kini atom", "Muat semula", "Padam cache"], 1, "Pangkalan data perlu pastikan operasi atom."]],'kuiz')})();
