(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})};
function tbl(cols,rows,cls){return '<div class="twrap"><table class="dt"><thead><tr>'+cols.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+'</tr></thead><tbody>'+rows.map(function(r,i){var c=cls&&cls[i]?cls[i]:'';return '<tr class="'+c+'">'+r.map(function(v){return v==null?'<td class="nul">NULL</td>':'<td>'+esc(v)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
/* ===== data ===== */
var T={jabatan:{c:['id','nama'],r:[[1,'Jualan'],[2,'Pengeluaran'],[3,'IT'],[4,'Kewangan']]},
pekerja:{c:['id','nama','jabatan_id','gaji','mula'],r:[[1,'Aina',1,3200,'2023-02-01'],[2,'Bakri',2,2600,'2022-06-15'],[3,'Chong',2,2800,'2021-09-01'],[4,'Dewi',3,4500,'2024-01-10'],[5,'Ekmal',3,3900,'2025-07-01'],[6,'Farid',1,3000,'2024-05-20'],[7,'Gita',null,2400,'2026-01-05'],[8,'Hafiz',2,2700,'2020-03-12']]},
kehadiran:{c:['id','pekerja_id','tarikh','masuk','lewat'],r:[[1,1,'2026-12-08','08:55',0],[2,2,'2026-12-08','09:20',1],[3,3,'2026-12-08','08:58',0],[4,4,'2026-12-08','09:01',0],[5,1,'2026-12-09','09:12',1],[6,2,'2026-12-09','08:50',0],[7,5,'2026-12-09','08:45',0],[8,6,'2026-12-09','09:30',1],[9,2,'2026-12-10','09:25',1],[10,3,'2026-12-10','08:59',0],[11,4,'2026-12-10','08:40',0],[12,8,'2026-12-10','09:18',1]]}};
$('#sch').innerHTML=Object.keys(T).map(function(k){return '<div><b>'+k+'</b>'+T[k].c.join('<br>')+'</div>'}).join('');
$('#pv').innerHTML=Object.keys(T).slice(0,3).map(function(k){return '<div><b style="font-size:13px">'+k+'</b>'+tbl(T[k].c,T[k].r.slice(0,4))+'</div>'}).join('');
/* ===== enjin SQL mini ===== */
function val(tok){tok=tok.trim();var m=tok.match(/^'(.*)'$/);if(m)return m[1];if(/^-?\d+(\.\d+)?$/.test(tok))return parseFloat(tok);if(/^null$/i.test(tok))return null;return{col:tok}}
function getv(row,name){if(name in row)return row[name];var k=Object.keys(row).filter(function(x){return x.split('.').pop()===name.split('.').pop()&&(name.indexOf('.')<0||x===name)})[0];if(k===undefined)throw new Error('Lajur tidak dikenali: '+name);return row[k]}
function cond(row,s){return s.split(/\s+or\s+/i).some(function(orp){return orp.split(/\s+and\s+/i).every(function(a){var m=a.trim().match(/^([\w.]+)\s*(<>|!=|<=|>=|=|<|>|like|is not|is)\s*(.+)$/i);if(!m)throw new Error('Syarat WHERE tidak difahami: '+a.trim());var l=getv(row,m[1]),op=m[2].toLowerCase(),r=val(m[3]);if(r&&r.col)r=getv(row,r.col);
 if(op==='is')return l==null;if(op==='is not')return l!=null;if(l==null||r==null)return false;
 if(op==='like'){var re=new RegExp('^'+String(r).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*').replace(/_/g,'.')+'$','i');return re.test(String(l))}
 switch(op){case '=':return l==r;case '<>':case '!=':return l!=r;case '<':return l<r;case '>':return l>r;case '<=':return l<=r;case '>=':return l>=r}})})}
function tabrows(n,alias){if(!T[n])throw new Error('Jadual tidak wujud: '+n+' (ada: '+Object.keys(T).join(', ')+')');return T[n].r.map(function(r){var o={};T[n].c.forEach(function(c,i){o[n+'.'+c]=r[i]});return o})}
function run(sql){sql=sql.trim().replace(/;$/,'').replace(/\s+/g,' ');
 var m=sql.match(/^select (.+?) from (\w+)(?: (left |inner )?join (\w+) on ([\w.]+) ?= ?([\w.]+))?(?: where (.+?))?(?: group by ([\w.]+))?(?: order by ([\w.]+)(?: (asc|desc))?)?(?: limit (\d+))?$/i);
 if(!m)throw new Error('Hanya SELECT disokong: SELECT ... FROM jadual [JOIN ...] [WHERE ...] [GROUP BY ...] [ORDER BY ...] [LIMIT n]');
 var sel=m[1],ft=m[2],jl=(m[3]||'').trim().toLowerCase(),jt=m[4],ja=m[5],jb=m[6],wh=m[7],gb=m[8],ob=m[9],od=(m[10]||'asc').toLowerCase(),lim=m[11];
 var rows=tabrows(ft);
 if(jt){var rr=tabrows(jt),out=[];rows.forEach(function(l){var hit=false;rr.forEach(function(r){var mix=Object.assign({},l,r);var a=getv(mix,ja),b=getv(mix,jb);if(a!=null&&a==b){out.push(mix);hit=true}});if(!hit&&jl==='left'){var nulls={};T[jt].c.forEach(function(c){nulls[jt+'.'+c]=null});out.push(Object.assign({},l,nulls))}});rows=out}
 if(wh)rows=rows.filter(function(r){return cond(r,wh)});
 var cols=sel.split(/,(?![^(]*\))/).map(function(x){return x.trim()}),agg=cols.some(function(c){return /\(.*\)/.test(c)}),head=[],res=[];
 if(agg||gb){var groups={};rows.forEach(function(r){var k=gb?getv(r,gb):'_';(groups[k]=groups[k]||[]).push(r)});if(!rows.length&&!gb)groups._=[];
  cols.forEach(function(c){var mm=c.match(/^(count|sum|avg|min|max)\((\*|[\w.]+)\)(?: as (\w+))?$/i);head.push(mm?(mm[3]||mm[1].toLowerCase()+'('+mm[2]+')'):c.split(/ as /i).pop())});
  Object.keys(groups).forEach(function(k){var g=groups[k];res.push(cols.map(function(c){var mm=c.match(/^(count|sum|avg|min|max)\((\*|[\w.]+)\)(?: as (\w+))?$/i);if(!mm){var cc=c.split(/ as /i)[0];if(cc!==gb&&cc.split('.').pop()!==(gb||'').split('.').pop())throw new Error('Lajur "'+c+'" mesti ada dalam GROUP BY atau fungsi agregat');return g.length?getv(g[0],cc):null}var f=mm[1].toLowerCase(),a=mm[2],v=a==='*'?g:g.map(function(r){return getv(r,a)}).filter(function(x){return x!=null});if(f==='count')return v.length;if(!v.length)return null;if(f==='sum')return v.reduce(function(s,x){return s+x},0);if(f==='avg')return Math.round(v.reduce(function(s,x){return s+x},0)/v.length*100)/100;if(f==='min')return Math.min.apply(0,v);return Math.max.apply(0,v)}))});
  if(ob){var ix=head.indexOf(ob.split('.').pop());if(ix<0)throw new Error('ORDER BY mesti guna lajur dalam SELECT');res.sort(function(a,b){return(a[ix]>b[ix]?1:a[ix]<b[ix]?-1:0)*(od==='desc'?-1:1)})}}
 else{if(ob)rows.sort(function(a,b){var x=getv(a,ob),y=getv(b,ob);return(x>y?1:x<y?-1:0)*(od==='desc'?-1:1)});
  var keys=rows.length?Object.keys(rows[0]):Object.keys(tabrows(ft)[0]||{}).concat(jt?T[jt].c.map(function(c){return jt+'.'+c}):[]);
  var pick=[];cols.forEach(function(c){if(c==='*'){keys.forEach(function(k){pick.push([k.split('.').pop(),k])})}else{var p=c.split(/ as /i);pick.push([(p[1]||p[0].split('.').pop()).trim(),p[0].trim()])}});
  head=pick.map(function(p){return p[0]});res=rows.map(function(r){return pick.map(function(p){return getv(r,p[1])})})}
 if(lim)res=res.slice(0,+lim);return{c:head,r:res}}
var EX=[['Semua pekerja','SELECT * FROM pekerja'],['Gaji tinggi','SELECT nama, gaji FROM pekerja WHERE gaji > 3000 ORDER BY gaji DESC'],['Cari nama','SELECT nama FROM pekerja WHERE nama LIKE \'%a\''],['JOIN: nama + jabatan','SELECT pekerja.nama, jabatan.nama AS jabatan FROM pekerja JOIN jabatan ON pekerja.jabatan_id = jabatan.id'],['LEFT JOIN (termasuk tiada jabatan)','SELECT pekerja.nama, jabatan.nama AS jabatan FROM pekerja LEFT JOIN jabatan ON pekerja.jabatan_id = jabatan.id'],['Kira per jabatan','SELECT jabatan_id, COUNT(*) AS bil, AVG(gaji) AS purata FROM pekerja GROUP BY jabatan_id ORDER BY bil DESC'],['Siapa kerap lewat?','SELECT pekerja.nama, COUNT(*) AS kali_lewat FROM kehadiran JOIN pekerja ON kehadiran.pekerja_id = pekerja.id WHERE kehadiran.lewat = 1 GROUP BY pekerja.nama ORDER BY kali_lewat DESC'],['Gaji tertinggi','SELECT MAX(gaji) AS tertinggi FROM pekerja']];
$('#ex').innerHTML=EX.map(function(e,i){return '<button class="bt g" data-i="'+i+'">'+e[0]+'</button>'}).join('');
function go(){var q=$('#q').value;try{var r=run(q);$('#qo').innerHTML=r.r.length?tbl(r.c,r.r):'<div class="cap">Tiada baris sepadan.</div>';$('#qm').textContent=r.r.length+' baris';$('#qe').textContent=''}catch(e){$('#qo').innerHTML='';$('#qm').textContent='';$('#qe').textContent='⚠ '+e.message}}
$('#ex').onclick=function(e){var b=e.target.closest('button');if(b){$('#q').value=EX[+b.dataset.i][1];go()}};$('#go').onclick=go;$('#q').addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))go()});
$('#q').value=EX[3][1];go();
/* ===== JOIN langkah demi langkah ===== */
var J={t:'inner',i:-1};
function jr(){var P=T.pekerja.r,D=T.jabatan.r,i=J.i;var lc=P.map(function(r,k){return k===i?'hl':''});var cur=i>=0?P[i]:null;var d=cur&&cur[2]!=null?D.filter(function(x){return x[0]===cur[2]})[0]:null;
 var rc=D.map(function(x){return d&&x[0]===d[0]?'ok':''});
 $('#jl').innerHTML=tbl(['id','nama','jabatan_id'],P.map(function(r){return[r[0],r[1],r[2]]}),lc);$('#jrt').innerHTML=tbl(['id','nama'],D,rc);
 var out=[];P.forEach(function(r,k){if(k>i&&i>=0&&false)return;var dd=r[2]!=null?D.filter(function(x){return x[0]===r[2]})[0]:null;if(k<=i){if(dd)out.push([r[1],dd[1]]);else if(J.t==='left')out.push([r[1],null])}});
 $('#jo').innerHTML=tbl(['nama','jabatan'],out);
 $('#jc').innerHTML=i<0?'Tekan <b>Langkah seterusnya</b>. JOIN mengambil setiap baris kiri dan mencari baris kanan yang nilai <code>jabatan_id</code>-nya sama dengan <code>id</code>.':cur?('<b>'+cur[1]+'</b> ada jabatan_id = '+(cur[2]==null?'NULL':cur[2])+'. '+(d?'Dijumpai jabatan <b>'+d[1]+'</b> → baris digabung.':(J.t==='left'?'Tiada padanan, tetapi <b>LEFT JOIN</b> mengekalkan baris ini dengan jabatan NULL.':'Tiada padanan, jadi <b>INNER JOIN</b> membuang baris ini.'))):''}
$('#jn').onclick=function(){J.i=(J.i+1)%(T.pekerja.r.length+1)-0;if(J.i>=T.pekerja.r.length)J.i=-1;jr()};$('#jt').onclick=function(){J.t=J.t==='inner'?'left':'inner';this.textContent='Jenis: '+J.t.toUpperCase()+' (tukar)';jr()};$('#jr').onclick=function(){J.i=-1;jr()};jr();
/* ===== indeks ===== */
function idx(){var N=+$('#in').value;$('#inv').textContent=N.toLocaleString('en-US');var ids=new Int32Array(N);for(var i=0;i<N;i++)ids[i]=i*2+1;var targets=[];for(var k=0;k<60;k++)targets.push(ids[Math.floor(Math.random()*N)]);
 var t0=performance.now(),cl=0,fl=0;targets.forEach(function(t){for(var i=0;i<N;i++){cl++;if(ids[i]===t){fl+=1;break}}});var tl=performance.now()-t0;
 t0=performance.now();var cb=0;targets.forEach(function(t){var lo=0,hi=N-1;while(lo<=hi){cb++;var mid=(lo+hi)>>1;if(ids[mid]===t)break;if(ids[mid]<t)lo=mid+1;else hi=mid-1}});var tb=performance.now()-t0;
 var al=Math.round(cl/60),ab=Math.round(cb/60);$('#il').style.width='100%';$('#ib').style.width=Math.max(.6,ab/al*100)+'%';
 $('#ic').innerHTML='Mencari satu baris dalam <b>'+N.toLocaleString('en-US')+'</b> baris (purata 60 carian):<br>• <b style="color:var(--kdc2626-t)">Tanpa indeks</b> (imbas penuh): purata <b>'+al.toLocaleString('en-US')+'</b> baris diperiksa, '+tl.toFixed(2)+' ms jumlah.<br>• <b style="color:var(--k16a34a-t)">Dengan indeks</b> (carian terbahagi dua, seperti B-tree): purata <b>'+ab+'</b> langkah, '+tb.toFixed(2)+' ms jumlah.<br>Indeks sebenar pangkalan data (B-tree) berfungsi mengikut prinsip yang sama. Masa dalam pelayar anda hanyalah petunjuk.'}
$('#in').oninput=idx;$('#in').onchange=idx;idx();
/* ===== transaksi ===== */
var AC={a:100,b:50};function ac(){$('#aa').textContent=AC.a;$('#ab').textContent=AC.b;$('#at').textContent=AC.a+AC.b;$('#at').parentNode.style.borderColor=(AC.a+AC.b===150)?'#16a34a':'#ef4444'}
function tx(mode){var log=[];AC={a:100,b:50};log.push('Mula: A=100, B=50 (jumlah 150)');if(mode==='tx')log.push('BEGIN;');AC.a-=30;log.push('UPDATE akaun SET baki=baki-30 WHERE id=A; → A=70');
 var crash=$('#cr').checked;if(crash){log.push('💥 SISTEM TERHENTI sebelum langkah seterusnya');if(mode==='tx'){AC={a:100,b:50};log.push('Transaksi tidak COMMIT → ROLLBACK automatik: A=100, B=50. Wang selamat.')}else{log.push('Tiada transaksi: A sudah ditolak tetapi B tidak ditambah. <b>30 hilang!</b>')}}
 else{AC.b+=30;log.push('UPDATE akaun SET baki=baki+30 WHERE id=B; → B=80');if(mode==='tx')log.push('COMMIT; ✔ kedua-dua perubahan disimpan serentak')}
 $('#tl').innerHTML=log.map(function(l){return '<div>'+l+'</div>'}).join('');ac()}
$('#t1').onclick=function(){tx('no')};$('#t2').onclick=function(){tx('tx')};ac();
/* ===== normalisasi ===== */
var NA='Jalan Mawar 1, Sg Petani';
function nz(){var rows=[[1,'Aina',NA,'Kotak A',2],[2,'Aina',NA,'Kotak B',5],[3,'Aina',NA,'Pita',9],[4,'Bakri','Lorong Kenari 3, Alor Setar','Kotak A',4]];
 $('#nd').innerHTML=tbl(['id','pelanggan','alamat','produk','kuantiti'],rows,rows.map(function(r){return r[1]==='Aina'&&window._ch?'hl':''}));
 $('#n1').innerHTML=tbl(['id','nama','alamat'],[[1,'Aina',NA],[2,'Bakri','Lorong Kenari 3, Alor Setar']],[window._ch?'hl':'','']);$('#n2').innerHTML=tbl(['id','pelanggan_id','produk','kuantiti'],rows.map(function(r){return[r[0],r[1]==='Aina'?1:2,r[3],r[4]]}),[]);
 $('#nm').innerHTML=window._ch?'Alamat Aina berubah. <b style="color:var(--kdc2626-t)">Jadual tunggal:</b> perlu ubah <b>3</b> baris (jika terlupa satu, data bercanggah). <b style="color:var(--k16a34a-t)">Jadual dipisah:</b> ubah <b>1</b> baris sahaja.':'Aina dibuat 3 pesanan. Dalam satu jadual besar, alamatnya diulang 3 kali. Tekan butang untuk melihat masalahnya.'}
$('#nb').onclick=function(){window._ch=!window._ch;NA=window._ch?'No 8, Taman Baru, Sg Petani':'Jalan Mawar 1, Sg Petani';nz()};nz();
})();
