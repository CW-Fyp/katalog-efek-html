<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    try { $c = json_decode(post('troli'), true); if (!is_array($c)) { throw new Ralat('Data troli rosak.'); } $id = buat_jualan($c, post('kaedah'), (float)post('diterima'), (float)post('diskaun')); echo json_encode(['ok' => 1, 'id' => $id]); }
    catch (Ralat $x) { http_response_code(422); echo json_encode(['err' => $x->getMessage()]); }
    exit;
}
$p = rows('SELECT id,kod,nama,harga,stok FROM produk WHERE aktif=1 ORDER BY nama');
head('Kaunter', 'Ketik produk untuk tambah. Imbas kod bar ke dalam kotak carian dan tekan Enter.');
?>
<div class="kaunter">
  <div>
    <input id="cari" class="cari" type="search" placeholder="Cari nama atau imbas kod bar…" autofocus>
    <div id="grid" class="pgrid"></div>
  </div>
  <div class="kad" id="troli">
    <h3>Troli</h3><div id="item"><p class="kosong">Belum ada item.</p></div>
    <label class="med"><span>Diskaun (RM)</span><input id="dis" type="number" min="0" step="0.01" value="0"></label>
    <div class="jumlah"><span>Jumlah</span><b id="jum">RM 0.00</b></div>
    <div class="baris"><label><input type="radio" name="kd" value="Tunai" checked> Tunai</label><label><input type="radio" name="kd" value="QR"> QR</label><label><input type="radio" name="kd" value="Kad"> Kad</label></div>
    <label class="med" id="wt"><span>Wang diterima (RM)</span><input id="trm" type="number" min="0" step="0.01"></label>
    <div id="baki" class="senyap"></div><div id="mesej"></div>
    <button class="btn besar" id="bayar" style="width:100%">Bayar</button> <button class="btn sekunder" id="kosongkan" style="width:100%;margin-top:6px">Kosongkan</button>
  </div>
</div>
<style>.kaunter{display:grid;grid-template-columns:1fr 340px;gap:16px}.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:10px}.pk{border:1px solid var(--garis);border-radius:12px;padding:12px;background:var(--kad);text-align:left;cursor:pointer;font:inherit;color:inherit}.pk:hover{border-color:var(--c)}.pk[disabled]{opacity:.4;cursor:not-allowed}.pk span,.pk small{display:block}.pk b{display:block;font-size:1.05rem;margin-top:4px}.pk small{color:var(--senyap)}.jumlah{display:flex;justify-content:space-between;font-size:1.5rem;margin:10px 0}.it{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--garis)}.it button{width:28px;height:28px;border-radius:8px;border:1px solid var(--garis);background:none;cursor:pointer;color:inherit}@media(max-width:860px){.kaunter{grid-template-columns:1fr}}</style>
<script>
const P=<?= json_encode($p, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) ?>, CSRF=<?= json_encode(csrf()) ?>;
let C={}; const $=s=>document.querySelector(s), rm=n=>'RM '+(+n).toFixed(2);
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function grid(){const t=$('#cari').value.toLowerCase();$('#grid').innerHTML=P.filter(p=>!t||p.nama.toLowerCase().includes(t)||p.kod.toLowerCase()===t).map(p=>`<button class="pk" data-id="${p.id}" ${p.stok<=0?'disabled':''}><small>${esc(p.kod)}</small><span>${esc(p.nama)}</span><b>${rm(p.harga)}</b><small>Stok ${p.stok}</small></button>`).join('')||'<p class="kosong">Tiada produk.</p>'}
function jum(){let j=0;for(const id in C){const p=P.find(x=>x.id==id);j+=p.harga*C[id]}return Math.max(0,j-(+$('#dis').value||0))}
function lukis(){const k=Object.keys(C);$('#item').innerHTML=k.length?k.map(id=>{const p=P.find(x=>x.id==id);return `<div class="it"><span>${esc(p.nama)}<br><small>${rm(p.harga)}</small></span><span><button data-m="${id}">−</button> <b>${C[id]}</b> <button data-t="${id}">+</button></span></div>`}).join(''):'<p class="kosong">Belum ada item.</p>';$('#jum').textContent=rm(jum());ubah()}
function ubah(){const tn=document.querySelector('[name=kd]:checked').value==='Tunai';$('#wt').style.display=tn?'':'none';const b=(+$('#trm').value||0)-jum();$('#baki').textContent=tn&&$('#trm').value?(b>=0?'Baki: '+rm(b):'Kurang '+rm(-b)):''}
function tambah(id){const p=P.find(x=>x.id==id);if((C[id]||0)+1>p.stok){$('#mesej').innerHTML='<div class="mesej err">Stok '+esc(p.nama)+' hanya '+p.stok+'.</div>';return}C[id]=(C[id]||0)+1;$('#mesej').innerHTML='';lukis()}
$('#grid').onclick=e=>{const b=e.target.closest('.pk');if(b&&!b.disabled)tambah(b.dataset.id)};
$('#item').onclick=e=>{const m=e.target.dataset.m,t=e.target.dataset.t;if(m){if(--C[m]<=0)delete C[m];lukis()}if(t)tambah(t)};
$('#cari').oninput=grid;$('#cari').onkeydown=e=>{if(e.key==='Enter'){const p=P.find(x=>x.kod.toLowerCase()===e.target.value.trim().toLowerCase());if(p){tambah(p.id);e.target.value='';grid()}e.preventDefault()}};
$('#dis').oninput=lukis;$('#trm').oninput=ubah;document.querySelectorAll('[name=kd]').forEach(r=>r.onchange=ubah);$('#kosongkan').onclick=()=>{C={};lukis()};
$('#bayar').onclick=async()=>{const t=Object.keys(C).map(id=>({id:+id,qty:C[id]}));if(!t.length){$('#mesej').innerHTML='<div class="mesej err">Troli kosong.</div>';return}
 const f=new URLSearchParams({csrf:CSRF,troli:JSON.stringify(t),kaedah:document.querySelector('[name=kd]:checked').value,diterima:$('#trm').value||0,diskaun:$('#dis').value||0});$('#bayar').disabled=true;
 try{const r=await fetch('kaunter.php',{method:'POST',body:f});const j=await r.json();if(j.ok){location.href='resit.php?id='+j.id+'&baru=1'}else{$('#mesej').innerHTML='<div class="mesej err">'+esc(j.err||'Ralat')+'</div>'}}catch(x){$('#mesej').innerHTML='<div class="mesej err">Sambungan terputus. Cuba lagi.</div>'}$('#bayar').disabled=false};
grid();lukis();
</script>
<?php foot();
