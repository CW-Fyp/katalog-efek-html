var STOP=/^(w|on|in|rv|off|vis|hidden|show|open|active|btn|card|row|col|item|tag|ok|err|new|big|sm|lg|[a-z])$/;
function secJs(el){
 var ids={},cls={};
 [el].concat([].slice.call(el.querySelectorAll('*'))).forEach(function(x){
  if(x.closest&&x.closest('.tcp-btn'))return;
  if(x.id)ids[x.id]=1;
  if(typeof x.className==='string')x.className.split(/\s+/).forEach(function(c){if(c&&c.length>2&&!STOP.test(c)&&!/^tcp-/.test(c))cls[c]=1});
 });
 var esc=function(v){return v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')};
 var idL=Object.keys(ids),clL=Object.keys(cls);
 var reId=idL.length?new RegExp('[\'"`]#?('+idL.map(esc).join('|')+')(?![\\w-])'):null;
 /* Kelas hanya dikira bila muncul sebagai pemilih (.kelas) atau dalam classList/closest, bukan dalam class="..." templat HTML */
 var cj=clL.map(esc).join('|');
 var reCl=clL.length?new RegExp('([\'"`(,>\\s]\\.('+cj+')(?![\\w-]))|(classList\\.\\w+\\([\'"`]('+cj+')[\'"`])'):null;
 /* Kumpul baris menjadi pernyataan lengkap (kurungan seimbang) supaya fungsi berbilang baris tidak terpotong */
 var lines=[];
 [].forEach.call(document.querySelectorAll('script:not([src]):not(#tcp-js)'),function(sc){var buf='',bal=0;
  sc.textContent.split('\n').forEach(function(l){if(!l.trim()&&!buf)return;buf+=(buf?'\n':'')+l;
   var t=l.replace(/\\./g,'').replace(/'[^'\n]*'|"[^"\n]*"/g,'');for(var k=0;k<t.length;k++){var ch=t[k];if(ch==='('||ch==='{'||ch==='[')bal++;else if(ch===')'||ch==='}'||ch===']')bal--}
   if(bal<=0){if(buf.trim())lines.push(buf);buf='';bal=0}});if(buf.trim())lines.push(buf)});
 var keep=lines.map(function(l){return !!((reId&&reId.test(l))||(reCl&&reCl.test(l)))});
 /* Rujukan id di luar seksyen ini (contoh dialog/laci lain) */
 var luar=function(l){var m,r=/getElementById\(['"`]([\w-]+)|['"`]#([\w-]+)/g;while((m=r.exec(l))){if(!ids[m[1]||m[2]])return true}return false};
 /* Laluan hadapan: baris yang memanggil fungsi / guna elemen yang diisytiharkan oleh baris terpilih */
 var decl=[];lines.forEach(function(l,i){if(!keep[i])return;l.replace(/(?:^|[;,{(\s])(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g,function(a,n){decl.push(n)});l.replace(/(?:^|[,;])\s*([A-Za-z_$][\w$]*)\s*=(?!=)/g,function(a,n){decl.push(n)})});
 decl=decl.filter(function(n){return n.length>1});
 if(decl.length){var reD=new RegExp('(^|[^\\w$.])('+decl.map(esc).join('|')+')(?![\\w$])');lines.forEach(function(l,i){if(!keep[i]&&!/^\s*(const|let|var|function)\s/.test(l)&&reD.test(l)&&!luar(l))keep[i]=true})}
 /* Tambah baris yang mengisytiharkan pembolehubah/fungsi yang digunakan oleh baris terpilih */
 for(var pass=0;pass<4;pass++){
  var used=keep.map(function(k,i){return k?lines[i]:''}).join('\n');
  lines.forEach(function(l,i){
   if(keep[i])return;
   var names=[];
   l.replace(/(?:^|[;,{(\s])(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g,function(a,n){names.push(n)});
   l.replace(/(?:^|[,;])\s*([A-Za-z_$][\w$]*)\s*=(?!=)/g,function(a,n){names.push(n)});
   if(names.some(function(n){return (n.length>1||/[A-Z]/.test(n))&&new RegExp('(^|[^\\w$.])'+esc(n)+'(?![\\w$])').test(used)}))keep[i]=true;
  });
 }
 var out=lines.filter(function(l,i){return keep[i]});var nl=out.join('\n').split('\n').length;
 var need={};out.forEach(function(l){var m,r=/getElementById\(['"`]([\w-]+)|['"`]#([\w-]+)/g;while((m=r.exec(l))){var x=m[1]||m[2];if(!ids[x]&&document.getElementById(x))need['#'+x]=1}});need=Object.keys(need);
 return {n:out.length?nl:0,code:out.length?'/* JS untuk seksyen '+label(el).replace('.tcp-on','')+' dari '+NAME+'.html (dipilih automatik: baris yang merujuk id/kelas seksyen ini + pembolehubah yang diperlukan). Semak sebelum guna. */\n'+(need.length?'/* ⚠️ Kod ini juga guna elemen di luar seksyen: '+need.join(', ')+' — salin elemen/seksyen itu juga. */\n':'')+out.join('\n'):'/* Seksyen ini tiada JS khusus. */'};
}
