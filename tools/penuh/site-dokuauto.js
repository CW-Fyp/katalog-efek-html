(()=>{
const E=s=>FW.esc(s);
const SAMPLE={inv:`INVOIS CUKAI
Pembekal: Mega Bekalan Sdn Bhd
No. Invois: INV-2026-0142
Tarikh: 12/11/2026
Kertas A4 (10 rim)  RM 250.00
Tinta pencetak (4 unit)  RM 400.00
Jumlah kecil: RM 650.00
SST 8%: RM 52.00
Jumlah: RM 702.00`,res:`RESIT
Kedai Runcit Maju
No Resit: R-88231
Tarikh 03-12-2026
Jumlah RM 38.50`,kon:`PERJANJIAN PERKHIDMATAN
Perjanjian ini antara Syarikat Alpha Sdn Bhd dan Syarikat Beta Enterprise.
Tempoh: 01/01/2027 hingga 31/12/2027
Nilai kontrak: RM 120,000.00`};
const num=s=>parseFloat(String(s).replace(/,/g,''));
const M=(t,re)=>{const m=t.match(re);return m?m[1].trim():''};
function parse(t){const L=t.toLowerCase();let jenis='Tidak dikenali';
 if(/invois|invoice/.test(L))jenis='Invois';else if(/resit|receipt/.test(L))jenis='Resit';else if(/perjanjian|kontrak|agreement/.test(L))jenis='Kontrak';
 const rm=[...t.matchAll(/rm\s*([\d,]+(?:\.\d{1,2})?)/gi)].map(x=>num(x[1]));
 const fld={};
 fld.no=M(t,/(?:no\.?\s*(?:invois|resit)?|invoice\s*no\.?)\s*[:\-]?\s*([A-Z]{1,5}-[\w-]+)/i);
 const dt=t.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);fld.tarikh=dt?`${dt[3]}-${dt[2].padStart(2,'0')}-${dt[1].padStart(2,'0')}`:'';
 fld.pembekal=M(t,/(?:pembekal|kedai)\s*[:\-]?\s*(.+)/i)||(/^resit/i.test(t)?t.split('\n')[1]:'');
 const tl=t.split('\n').find(l=>/^\s*jumlah\s*(?:rm|:)/i.test(l)||/^\s*nilai kontrak/i.test(l));fld.jumlah=tl?num((tl.match(/rm\s*([\d,]+(?:\.\d{1,2})?)/i)||[])[1]):(rm.length?Math.max(...rm):0);
 fld.sst=num(M(t,/sst[^\n]*?rm\s*([\d,.]+)/i))||0;
 fld.kecil=num(M(t,/jumlah kecil[^\n]*?rm\s*([\d,.]+)/i))||0;
 if(jenis==='Kontrak'){const p=t.match(/antara\s+(.+?)\s+dan\s+(.+?)\./i);fld.pihak=p?p[1]+' & '+p[2]:'';const tp=t.match(/(\d{2}\/\d{2}\/\d{4})\s*hingga\s*(\d{2}\/\d{2}\/\d{4})/i);fld.tempoh=tp?tp[1]+' - '+tp[2]:''}
 const need=jenis==='Kontrak'?['pihak','tempoh','jumlah']:jenis==='Invois'?['no','tarikh','pembekal','jumlah']:['no','tarikh','jumlah'];
 const got=need.filter(k=>fld[k]).length,conf=jenis==='Tidak dikenali'?0:Math.round(got/need.length*100);
 const warn=[];if(jenis==='Invois'&&fld.kecil&&fld.sst&&Math.abs(fld.kecil+fld.sst-fld.jumlah)>.01)warn.push(`Jumlah tidak padan: ${fld.kecil}+${fld.sst} ≠ ${fld.jumlah}`);
 return{jenis,fld,conf,warn,need}}
const LBL={no:'Nombor',tarikh:'Tarikh (mula untuk kontrak)',pembekal:'Pembekal',jumlah:'Jumlah (RM)',sst:'SST (RM)',kecil:'Jumlah kecil (RM)',pihak:'Pihak',tempoh:'Tempoh'};
K.site({key:'dokuauto',name:'DokuAuto',icon:'🗂️',foot:'Demo pengekstrakan dokumen berasaskan peraturan (regex) dalam pelayar anda. Tiada OCR dan tiada data dihantar ke mana-mana. Dokumen sebenar yang berbeza format memerlukan model yang lebih canggih.',
hero:{h:'Dokumen masuk, data keluar',p:'Tampal teks invois, resit atau kontrak. Sistem mengenal jenis, mengekstrak medan, mengira keyakinan dan menyemak jumlah sebelum masuk ke daftar atau baris semakan.',cta:[['Cuba Ekstrak','ekstrak'],['Daftar','daftar']],em:'🗂️'},
feats:[['🔎','Kenal jenis','Invois, resit atau kontrak.'],['🧮','Semakan jumlah','Jumlah kecil + SST mesti sama dengan jumlah.'],['👀','Baris semakan','Keyakinan rendah perlu disemak manusia.']],
data:f=>({dok:K.rows('jenis,no,tarikh,pihak,jumlah,keyakinan,status',[['Invois','INV-2026-0099',f.addDays(-20),'Mega Bekalan Sdn Bhd',1280,100,'Disahkan'],['Resit','R-77120',f.addDays(-12),'Kedai Runcit Maju',38.5,100,'Disahkan'],['Kontrak','-',f.addDays(-30),'Alpha & Beta',90000,67,'Semak']])}),
pages:[
{id:'ekstrak',nav:'Ekstrak',html:f=>`<h2>Ekstrak Dokumen</h2><form class="card" data-sub="ek"><div class="chips">${[['inv','Contoh invois'],['res','Contoh resit'],['kon','Contoh kontrak']].map(x=>`<button type="button" data-act="cth" data-k="${x[0]}">${x[1]}</button>`).join('')}</div><label class="f"><span>Teks dokumen</span><textarea class="in" name="teks" rows="9" required>${E(SAMPLE.inv)}</textarea></label><button class="btn">Ekstrak</button></form><div id="out" class="mt"></div>`},
{id:'daftar',nav:'Daftar',html:f=>`<h2>Daftar Dokumen</h2>${K.list('dok',{cat:'jenis',q:['no','pihak'],table:[['jenis','Jenis'],['no','Nombor'],['tarikh','Tarikh',r=>f.tarikh(r.tarikh)],['pihak','Pihak'],['jumlah','Jumlah',r=>f.fmt(r.jumlah)],['keyakinan','Keyakinan',r=>r.keyakinan+'%'],['status','Status',r=>f.badge(r.status,{Disahkan:'ok',Semak:'wn'})]]})}`},
{id:'semak',nav:'Semakan',html:f=>{const q=f.db.dok.filter(d=>d.status==='Semak');return`<h2>Baris Semakan</h2>${q.length?q.map(d=>`<div class="card mb"><div class="row sp"><b>${E(d.jenis)} ${E(d.no)}</b><small>Keyakinan ${d.keyakinan}%</small></div><p class="sub">${E(d.pihak)} · ${f.fmt(d.jumlah)}</p><button class="btn s" data-act="sah" data-id="${d.id}">Sahkan</button> <button class="btn s o" data-act="tlk" data-id="${d.id}">Tolak</button></div>`).join(''):f.empty('Tiada dokumen menunggu semakan.')}`}}],
tabs:[['dok','🗂️ Dokumen','jenis:Jenis|Invois/Resit/Kontrak,no:Nombor,tarikh:Tarikh~,pihak:Pihak,jumlah:Jumlah#,keyakinan:Keyakinan %#,status:Status|Disahkan/Semak']],
chartTitle:'Dokumen ikut jenis',stats:d=>[{l:'Dokumen',v:d.dok.length,ic:'🗂️'},{l:'Menunggu semakan',v:d.dok.filter(x=>x.status==='Semak').length,ic:'👀'},{l:'Jumlah nilai',raw:FW.fmt(d.dok.reduce((s,x)=>s+(+x.jumlah),0)),ic:'💰'},{l:'Purata keyakinan',raw:Math.round(K.avg(d.dok.map(x=>+x.keyakinan))||0)+'%',ic:'🎯'}],
chart:d=>['Invois','Resit','Kontrak'].map(j=>({l:j,v:d.dok.filter(x=>x.jenis===j).length})),
init:f=>{let last=null;
 f.ACT.cth=el=>{document.querySelector('textarea[name=teks]').value=SAMPLE[el.dataset.k]};
 f.ACT.sah=el=>{f.db.dok.find(x=>x.id===el.dataset.id).status='Disahkan';f.save();f.render(true)};
 f.ACT.tlk=el=>{f.db.dok=f.db.dok.filter(x=>x.id!==el.dataset.id);f.save();f.render(true)};
 f.ACT.hantar=()=>{if(!last)return;const r=last,st=r.conf>=80&&!r.warn.length?'Disahkan':'Semak';f.db.dok.unshift({id:f.uid(),jenis:r.jenis,no:r.fld.no||'-',tarikh:r.fld.tarikh||f.today(),pihak:r.fld.pembekal||r.fld.pihak||'-',jumlah:r.fld.jumlah||0,keyakinan:r.conf,status:st});f.save();f.toast(st==='Disahkan'?'Masuk daftar':'Dihantar ke baris semakan');f.go(st==='Disahkan'?'#/daftar':'#/semak')};
 f.SUB.ek=(fm,d)=>{const t=String(d.get('teks')||'').trim();if(!t)return f.toast('Tiada teks');const r=parse(t);last=r;
  K.out('out',`<div class="card"><div class="row sp"><h3>Jenis: ${E(r.jenis)}</h3><div class="big2">${r.conf}%</div></div>${K.prog(r.conf)}${r.jenis==='Tidak dikenali'?'<p class="sub mt">Jenis tidak dikenali. Tambah kata kunci seperti invois, resit atau perjanjian.</p>':`<div class="mt">${Object.entries(r.fld).filter(([k,v])=>v||r.need.includes(k)).map(([k,v])=>`<div class="kv"><span>${LBL[k]||k}</span><b>${v?E(v):'<span style="color:#dc2626">tidak dijumpai</span>'}</b></div>`).join('')}</div>`}${r.warn.map(w=>`<p class="alrt">⚠️ ${E(w)}</p>`).join('')}${r.jenis!=='Tidak dikenali'?`<button class="btn mt" data-act="hantar">${r.conf>=80&&!r.warn.length?'Masukkan ke daftar':'Hantar ke semakan'}</button>`:''}</div>`)}}});
})();
