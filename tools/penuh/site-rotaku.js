(()=>{
const E=s=>FW.esc(s);
const adm=f=>f.me()&&f.me().role==='admin';
const SY={P:{n:'Pagi',j:'07:00–15:00',c:'#f59e0b'},T:{n:'Petang',j:'15:00–23:00',c:'#2563eb'},M:{n:'Malam',j:'23:00–07:00',c:'#7c3aed'}};
const PERLU={P:2,T:2,M:1};
const MAXJAM=48,JAMS=8,MAXBERTURUT=6;
const ISN=f=>{const d=new Date(f.today()+'T00:00:00');const g=(d.getDay()+6)%7;return FW.addDays(-g,d)};
let minggu=0;
const mg=f=>FW.addDays(minggu*7,new Date(ISN(f)+'T00:00:00'));
const hr=(f,s,n)=>FW.addDays(n,new Date(s+'T00:00:00'));
const NM=['Isn','Sel','Rab','Kha','Jum','Sab','Ahd'];
const jd=(f,sid,t)=>f.db.jadual.find(x=>x.staf===sid&&x.tarikh===t);
const cuti=(f,sid,t)=>f.db.cuti.some(c=>c.staf===sid&&c.tarikh===t&&c.status==='Lulus');
const staf=(f,id)=>f.db.staf.find(s=>s.id===id)||{nama:'-'};
// peraturan: tidak bertindih cuti; Malam tidak boleh diikuti Pagi esok (rehat <11 jam); maksimum 6 hari berturut; maksimum 48 jam seminggu
const semak=(f,sid,t,sy,abaikanId)=>{
 if(cuti(f,sid,t))return'Staf bercuti pada hari itu';
 const semalam=jd(f,sid,hr(f,t,-1)),esok=jd(f,sid,hr(f,t,1));
 if(sy==='P'&&semalam&&semalam.syif==='M'&&semalam.id!==abaikanId)return'Rehat kurang 11 jam (Malam semalam → Pagi)';
 if(sy==='M'&&esok&&esok.syif==='P'&&esok.id!==abaikanId)return'Rehat kurang 11 jam (Malam → Pagi esok)';
 const mon=FW.addDays(-((new Date(t+'T00:00:00').getDay()+6)%7),new Date(t+'T00:00:00'));
 let jam=0;for(let i=0;i<7;i++){const x=jd(f,sid,hr(f,mon,i));if(x&&x.id!==abaikanId&&x.tarikh!==t)jam+=JAMS}
 if(jam+JAMS>MAXJAM)return'Melebihi '+MAXJAM+' jam seminggu';
 let b=0;for(let i=1;i<=MAXBERTURUT;i++){const x=jd(f,sid,hr(f,t,-i));if(x&&x.id!==abaikanId)b++;else break}
 let a=0;for(let i=1;i<=MAXBERTURUT;i++){const x=jd(f,sid,hr(f,t,i));if(x&&x.id!==abaikanId)a++;else break}
 if(b+a+1>MAXBERTURUT)return'Lebih '+MAXBERTURUT+' hari bekerja berturut-turut';
 return''};
const tetap=(f,sid,t,sy)=>{const e=jd(f,sid,t);if(e){if(!sy){f.db.jadual.splice(f.db.jadual.indexOf(e),1);return}e.syif=sy}else if(sy)f.db.jadual.push({id:f.uid(),staf:sid,tarikh:t,syif:sy})};
const liputan=(f,t,sy)=>f.db.jadual.filter(x=>x.tarikh===t&&x.syif===sy).length;
K.site({key:'rotaku',name:'RotaKu',icon:'🗓️',foot:'Sistem rekaan: staf dan syif ialah contoh. Peraturan (rehat 11 jam, 48 jam seminggu, 6 hari berturut) ialah contoh ringkas, bukan penafsiran Akta Kerja.',
hero:{h:'Jadual syif yang adil dan cukup orang',p:'Susun syif seminggu dengan semakan peraturan rehat, had jam dan hari berturut; jana jadual automatik; staf mohon tukar syif dan penyelia lulus dengan semakan semula.',cta:[['Lihat Rota','rota'],['Jana Automatik','auto']],em:'🗓️'},
feats:[['🧮','Semakan peraturan','Rehat, jam dan hari berturut.'],['⚙️','Jana automatik','Isi liputan minimum.'],['🔄','Tukar syif','Lulus dengan semakan.'],['📈','Liputan & jam','Kekurangan nampak jelas.']],
data:f=>{const m=ISN(f);const S=['r0','r1','r2','r3','r4','r5'];const rows=[];const plan={r0:'PPPPP..',r1:'TTTTT..',r2:'PP..TTT',r3:'..MMMMM',r4:'TTPP...',r5:'.PPPPP.'};Object.entries(plan).forEach(([s,p])=>[...p].forEach((c,i)=>{if(c!=='.')rows.push([s,FW.addDays(i,new Date(m+'T00:00:00')),c])}));return{staf:K.rows('nama,peranan',[['Aina','Penyelia'],['Hakim','Juruwang'],['Mei Ling','Juruwang'],['Daniel','Pengawal'],['Suresh','Juruwang'],['Farah','Juruwang']]),jadual:K.rows('staf,tarikh,syif',rows),cuti:K.rows('staf,tarikh,status',[['r4',FW.addDays(5,new Date(m+'T00:00:00')),'Lulus']]),tukar:K.rows('daripada,kepada,tarikh,status',[])}},
pages:[
{id:'rota',nav:'Rota',html:f=>{const m=mg(f),hh=Array.from({length:7},(_,i)=>hr(f,m,i)),a=adm(f);return`<h2>Rota Mingguan</h2><div class="row mb"><button class="btn s o" data-act="mg" data-d="-1">← Minggu lepas</button><b>${f.tarikh(m)} – ${f.tarikh(hh[6])}</b><button class="btn s o" data-act="mg" data-d="1">Minggu depan →</button></div><div class="card" style="overflow:auto"><table class="tb" style="min-width:680px"><thead><tr><th>Staf</th>${hh.map((d,i)=>`<th>${NM[i]} ${d.slice(8)}</th>`).join('')}<th>Jam</th></tr></thead><tbody>${f.db.staf.map(s=>{let j=0;return`<tr><td><b>${E(s.nama)}</b><br><small>${E(s.peranan)}</small></td>${hh.map(d=>{const x=jd(f,s.id,d),c=cuti(f,s.id,d);if(x)j+=JAMS;return`<td>${c?'<span class="pill a">Cuti</span>':a?`<select data-rs="${s.id}|${d}" style="width:70px"><option value="">—</option>${Object.entries(SY).map(([k,v])=>`<option value="${k}" ${x&&x.syif===k?'selected':''}>${v.n}</option>`).join('')}</select>`:x?`<span class="pill" style="background:${SY[x.syif].c};color:#fff">${SY[x.syif].n}</span>`:'—'}</td>`}).join('')}<td><b style="color:${j>MAXJAM?'#dc2626':'inherit'}">${j}</b></td></tr>`}).join('')}</tbody><tfoot><tr><td><b>Liputan</b></td>${hh.map(d=>`<td>${Object.keys(SY).map(k=>{const n=liputan(f,d,k);return`<small style="color:${n<PERLU[k]?'#dc2626':'#16a34a'}">${k}${n}/${PERLU[k]}</small>`}).join(' ')}</td>`).join('')}<td></td></tr></tfoot></table></div><p class="sub mt">Merah = kekurangan orang. P Pagi 07–15, T Petang 15–23, M Malam 23–07. ${a?'Pilih syif untuk menukar; peraturan disemak.':'Log masuk sebagai admin untuk mengubah rota.'}</p>`},
 init:f=>{document.querySelectorAll('[data-rs]').forEach(s=>s.addEventListener('change',()=>{const [sid,t]=s.dataset.rs.split('|'),sy=s.value;if(sy){const e=semak(f,sid,t,sy,(jd(f,sid,t)||{}).id);if(e){f.toast('⛔ '+e);return f.render(true)}}tetap(f,sid,t,sy);f.save();f.render(true)}))}},
{id:'auto',nav:'Jana Automatik',auth:1,html:f=>{if(!adm(f))return f.empty('Hanya admin.');return`<h2>Jana Rota Automatik</h2><div class="card" style="max-width:560px"><p>Mengosongkan minggu <b>${f.tarikh(mg(f))}</b>, kemudian mengisi setiap syif mengikut liputan minimum (Pagi 2, Petang 2, Malam 1) dengan staf paling kurang jam dahulu, sambil mematuhi semua peraturan.</p><button class="btn" data-act="jana">Jana minggu ini (paparan)</button></div><div id="out" class="mt"></div>`}},
{id:'saya',nav:'Syif Saya',auth:1,html:f=>{const me=(f.me()||{}).nama,s=f.db.staf.find(x=>x.nama===me)||f.db.staf[0],m=ISN(f),hh=Array.from({length:14},(_,i)=>hr(f,m,i)).filter(d=>jd(f,s.id,d));return`<h2>Syif ${E(s.nama)}</h2>${hh.length?f.table([['t','Tarikh',d=>f.tarikh(d)],['s','Syif',d=>`${SY[jd(f,s.id,d).syif].n} <small>${SY[jd(f,s.id,d).syif].j}</small>`]],hh,d=>`<form data-sub="mt" class="row"><input type="hidden" name="s" value="${s.id}"><input type="hidden" name="t" value="${d}"><select name="k">${f.db.staf.filter(x=>x.id!==s.id).map(x=>`<option value="${x.id}">${E(x.nama)}</option>`).join('')}</select><button class="btn s">Minta tukar</button></form>`):f.empty('Tiada syif dalam 2 minggu.')}<div id="out" class="mt"></div>`}},
{id:'tukar',nav:'Permohonan Tukar',auth:1,html:f=>`<h2>Permohonan Tukar Syif</h2>${f.table([['a','Daripada',x=>E(staf(f,x.daripada).nama)],['b','Kepada',x=>E(staf(f,x.kepada).nama)],['t','Tarikh',x=>f.tarikh(x.tarikh)],['s','Status',x=>f.badge(x.status,{Menunggu:'wn',Lulus:'ok',Tolak:'bd'})]],f.db.tukar.slice().reverse(),x=>adm(f)&&x.status==='Menunggu'?`<button class="btn s" data-act="lulus" data-id="${x.id}">Lulus</button> <button class="btn s o" data-act="tolak" data-id="${x.id}">Tolak</button>`:'')}${f.db.tukar.length?'':f.empty('Tiada permohonan. Staf boleh memohon dari halaman Syif Saya.')}`},
{id:'laporan',nav:'Laporan',html:f=>{const PB='<button class="btn o np" data-act="print">🖨️ Cetak / PDF</button>';const m=mg(f),hh=Array.from({length:7},(_,i)=>hr(f,m,i));const jam=f.db.staf.map(s=>({s,j:hh.filter(d=>jd(f,s.id,d)).length*JAMS,mlm:hh.filter(d=>{const x=jd(f,s.id,d);return x&&x.syif==='M'}).length}));let kurang=0;hh.forEach(d=>Object.keys(SY).forEach(k=>{const n=liputan(f,d,k);if(n<PERLU[k])kurang+=PERLU[k]-n}));return`<h2>Laporan Minggu ${f.tarikh(m)}</h2>${PB}<div class="grid g3 mb"><div class="card"><small>Jumlah jam kerja</small><div class="big2">${jam.reduce((s,x)=>s+x.j,0)}</div></div><div class="card"><small>Kekurangan liputan</small><div class="big2" style="color:${kurang?'#dc2626':'#16a34a'}">${kurang}</div></div><div class="card"><small>Syif malam</small><div class="big2">${jam.reduce((s,x)=>s+x.mlm,0)}</div></div></div>${f.table([['n','Staf',x=>E(x.s.nama)],['j','Jam',x=>x.j],['m','Malam',x=>x.mlm],['b','Beban',x=>K.prog(x.j/MAXJAM*100)]],jam)}`}}],
tabs:[['staf','👥 Staf','nama:Nama*,peranan:Peranan'],['cuti','🌴 Cuti','staf:ID staf*,tarikh:Tarikh~*,status:Status|Menunggu/Lulus/Tolak']],
chartTitle:'Syif minggu ini ikut staf',stats:d=>[{l:'Staf',v:d.staf.length,ic:'👥'},{l:'Syif dijadual',v:d.jadual.length,ic:'🗓️'},{l:'Cuti',v:d.cuti.length,ic:'🌴'},{l:'Tukar menunggu',v:d.tukar.filter(t=>t.status==='Menunggu').length,ic:'🔄'}],
chart:d=>d.staf.map(s=>({l:s.nama.slice(0,5),v:d.jadual.filter(j=>j.staf===s.id).length})),
init:f=>{
 f.ACT.mg=el=>{minggu+=+el.dataset.d;f.render(true)};
 f.ACT.jana=()=>{if(!adm(f))return;const m=mg(f),hh=Array.from({length:7},(_,i)=>hr(f,m,i));f.db.jadual=f.db.jadual.filter(x=>!hh.includes(x.tarikh));const jam=id=>f.db.jadual.filter(x=>x.staf===id&&hh.includes(x.tarikh)).length;let kurang=0;
  hh.forEach(d=>['M','P','T'].forEach(k=>{for(let n=liputan(f,d,k);n<PERLU[k];n++){const c=f.db.staf.filter(s=>!jd(f,s.id,d)&&!semak(f,s.id,d,k)).sort((a,b)=>jam(a.id)-jam(b.id))[0];if(!c){kurang++;continue}f.db.jadual.push({id:f.uid(),staf:c.id,tarikh:d,syif:k})}}));
  f.save();K.out('out',`<div class="alrt">${kurang?`⚠️ Siap, tetapi ${kurang} slot tidak dapat diisi tanpa melanggar peraturan.`:'✅ Semua liputan minimum dipenuhi tanpa melanggar peraturan.'} <a href="#/rota">Lihat rota</a></div>`)};
 f.SUB.mt=(fm,d)=>{const sid=d.get('s'),t=d.get('t'),k=d.get('k');if(f.db.tukar.some(x=>x.daripada===sid&&x.tarikh===t&&x.status==='Menunggu'))return K.out('out','<div class="alrt" style="border-color:#dc2626">❌ Permohonan untuk tarikh ini sudah ada</div>');f.db.tukar.push({id:f.uid(),daripada:sid,kepada:k,tarikh:t,status:'Menunggu'});f.save();K.out('out',`<div class="alrt">✅ Permohonan dihantar kepada penyelia.</div>`)};
 f.ACT.tolak=el=>{f.db.tukar.find(x=>x.id===el.dataset.id).status='Tolak';f.save();f.render(true)};
 f.ACT.lulus=el=>{const x=f.db.tukar.find(y=>y.id===el.dataset.id),a=jd(f,x.daripada,x.tarikh),b=jd(f,x.kepada,x.tarikh);if(!a){x.status='Tolak';f.save();return f.toast('Syif asal sudah tiada; ditolak')}
  const e1=semak(f,x.kepada,x.tarikh,a.syif,b&&b.id);if(e1)return f.toast('⛔ '+staf(f,x.kepada).nama+': '+e1);
  if(b){const e2=semak(f,x.daripada,x.tarikh,b.syif,a.id);if(e2)return f.toast('⛔ '+staf(f,x.daripada).nama+': '+e2);[a.staf,b.staf]=[x.kepada,x.daripada]}else{a.staf=x.kepada}
  x.status='Lulus';f.save();f.toast('Tukar diluluskan dan disemak');f.render(true)}}});
})();
