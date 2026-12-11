<?php require __DIR__ . '/db.php'; ?>
<!DOCTYPE html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dashboard suhu</title>
<style>
body{font-family:system-ui,sans-serif;background:#f4f6fb;margin:0;color:#1d2433}
main{max-width:900px;margin:0 auto;padding:20px}
h1{font-size:22px;margin:0 0 14px}
.row{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:14px}
.k{background:#fff;border:1px solid #e3e8f2;border-radius:14px;padding:14px}.k small{color:#6b7488;display:block}.k b{font-size:28px}
.k.bad{border-color:#f4b4b4;background:#fff3f3}.k.bad b{color:#b91c1c}
canvas{width:100%;height:260px;background:#fff;border:1px solid #e3e8f2;border-radius:14px}
select{padding:7px 10px;border-radius:9px;border:1px solid #cfd6e6;font:inherit}
.amaran{background:#fff3f3;border:1px solid #f4b4b4;color:#9b1c1c;border-radius:12px;padding:10px 14px;margin-bottom:12px;display:none}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:14px;overflow:hidden;margin-top:14px}td,th{padding:8px 12px;border-bottom:1px solid #eef1f8;text-align:left;font-size:14px}
</style></head><body><main>
<h1>🌡️ Suhu <select id="dv"></select> <select id="jm"><option value="6">6 jam</option><option value="24" selected>24 jam</option><option value="72">3 hari</option></select></h1>
<div class="amaran" id="am"></div>
<div class="row"><div class="k" id="kt"><small>Terkini</small><b>—</b><small id="km"></small></div><div class="k"><small>Minimum</small><b id="kmin">—</b></div><div class="k"><small>Maksimum</small><b id="kmax">—</b></div><div class="k"><small>Purata</small><b id="kav">—</b></div></div>
<canvas id="cv" width="860" height="260"></canvas>
<table><thead><tr><th>Masa</th><th>Suhu (°C)</th></tr></thead><tbody id="tb"></tbody></table>
</main>
<script>
var $=function(s){return document.querySelector(s)};
function fmt(v){return v==null?'—':v.toFixed(1)+'°'}
function muat(){var d=$('#dv').value;if(!d)return;fetch('data.php?device='+encodeURIComponent(d)+'&jam='+$('#jm').value).then(r=>r.json()).then(j=>{
 $('#kt b').textContent=j.terkini?fmt(j.terkini.suhu):'—';$('#km').textContent=j.terkini?j.terkini.masa:'Tiada data';
 $('#kmin').textContent=fmt(j.min);$('#kmax').textContent=fmt(j.maks);$('#kav').textContent=fmt(j.purata);
 var lebih=j.terkini&&j.terkini.suhu>j.had;$('#kt').classList.toggle('bad',!!lebih);
 var am=$('#am');am.style.display=(lebih||j.senyap)?'block':'none';am.textContent=lebih?'⚠ Suhu '+fmt(j.terkini.suhu)+' melebihi had '+j.had+'°':'⚠ Peranti senyap: tiada bacaan terkini';
 graf(j);$('#tb').innerHTML=j.siri.slice(-12).reverse().map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1].toFixed(2)+'</td></tr>').join('')})}
function graf(j){var c=$('#cv'),x=c.getContext('2d'),W=c.width,H=c.height;x.clearRect(0,0,W,H);var s=j.siri;if(!s.length){x.fillStyle='#8a93a8';x.font='16px system-ui';x.fillText('Tiada data',20,40);return}
 var v=s.map(r=>r[1]),lo=Math.min.apply(0,v.concat(j.had))-1,hi=Math.max.apply(0,v.concat(j.had))+1,t0=new Date(s[0][0].replace(' ','T')).getTime(),t1=new Date(s[s.length-1][0].replace(' ','T')).getTime()||t0+1;
 var X=function(t){return 40+(t-t0)/Math.max(1,t1-t0)*(W-60)},Y=function(y){return H-24-(y-lo)/(hi-lo)*(H-44)};
 x.strokeStyle='#e6eaf4';x.fillStyle='#8a93a8';x.font='11px system-ui';for(var g=Math.ceil(lo);g<=hi;g+=Math.max(1,Math.round((hi-lo)/5))){x.beginPath();x.moveTo(40,Y(g));x.lineTo(W-10,Y(g));x.stroke();x.fillText(g+'°',6,Y(g)+4)}
 x.strokeStyle='#ef4444';x.setLineDash([6,5]);x.beginPath();x.moveTo(40,Y(j.had));x.lineTo(W-10,Y(j.had));x.stroke();x.setLineDash([]);
 x.strokeStyle='#2563eb';x.lineWidth=2.5;x.beginPath();s.forEach((r,i)=>{var px=X(new Date(r[0].replace(' ','T')).getTime()),py=Y(r[1]);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
fetch('data.php').then(r=>r.json()).then(j=>{$('#dv').innerHTML=j.peranti.map(p=>'<option>'+p+'</option>').join('');muat()});
$('#dv').onchange=muat;$('#jm').onchange=muat;setInterval(muat,30000);
</script></body></html>
