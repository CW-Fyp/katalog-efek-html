(function(){
  var $=function(s){return document.querySelector(s)};
  var SAMPLES={
    var:{
      t:'Pemboleh ubah (var, final, const)',
      d:'Gunakan final untuk nilai yang ditetapkan sekali semasa larian, dan const untuk nilai tetap sejak awal kompil.',
      c:"void main() {\n  String nama = 'Aina';\n  int umur = 19;\n  final double yuran = 49.90;\n  const String app = 'KatalogApp';\n\n  print('$app: $nama ($umur tahun) - RM$yuran');\n}",
      o:"KatalogApp: Aina (19 tahun) - RM49.9"
    },
    fn:{
      t:'Fungsi biasa, parameter bernama & arrow (=>)',
      d:'Flutter banyak guna parameter bernama ({required ...}) supaya kod UI mudah dibaca.',
      c:"double kiraDiskaun({required double harga, double peratus = 10}) =>\n    harga * (1 - peratus / 100);\n\nvoid main() {\n  print(kiraDiskaun(harga: 100));\n  print(kiraDiskaun(harga: 200, peratus: 25));\n}",
      o:"90.0\n150.0"
    },
    list:{
      t:'List, Map dan operasi .where() / .map()',
      d:'Cara paling bersih menapis dan menukar senarai data sebelum dipaparkan dalam ListView.',
      c:"void main() {\n  final harga = [12, 45, 8, 60];\n  final mahal = harga.where((h) => h >= 20).toList();\n  final label = mahal.map((h) => 'RM$h').join(', ');\n  final profil = {'nama': 'Farid', 'peranan': 'Pelajar'};\n\n  print('Tapisan: $label');\n  print('Pengguna: ${profil['nama']}');\n}",
      o:"Tapisan: RM45, RM60\nPengguna: Farid"
    },
    cls:{
      t:'Kelas, Konstruktor Ringkas & Kaedah',
      d:'Dalam Dart, this.nama pada konstruktor terus mengisi medan kelas secara automatik.',
      c:"class Produk {\n  final String nama;\n  final double harga;\n  const Produk(this.nama, this.harga);\n\n  String ringkas() => '$nama (RM${harga.toStringAsFixed(2)})';\n}\n\nvoid main() {\n  const p = Produk('Kopi Ais', 6.5);\n  print(p.ringkas());\n}",
      o:"Kopi Ais (RM6.50)"
    },
    async:{
      t:'Async, Await & Future (Panggilan API)',
      d:'Digunakan supaya skrin telefon tidak beku semasa menunggu data daripada pelayan internet.',
      c:"Future<String> ambilStatus() async {\n  await Future.delayed(const Duration(milliseconds: 300));\n  return 'Pesanan sedang dihantar';\n}\n\nFuture<void> main() async {\n  print('Memuatkan...');\n  final status = await ambilStatus();\n  print(status);\n}",
      o:"Memuatkan...\nPesanan sedang dihantar"
    }
  };

  function showTab(k){
    var s=SAMPLES[k]||SAMPLES.var;
    $('#dtTitle').textContent=s.t;
    $('#dtDesc').textContent=s.d;
    $('#dtCode').textContent=s.c;
    $('#dtOut').textContent='Output jangkaan:\n'+s.o;
    document.querySelectorAll('#dartTabs button').forEach(function(b){
      var on=b.dataset.t===k;
      b.classList.toggle('on',on);
      b.setAttribute('aria-selected',on?'true':'false');
    });
  }
  $('#dartTabs').addEventListener('click',function(e){
    var b=e.target.closest('button[data-t]');
    if(b)showTab(b.dataset.t);
  });
  showTab('var');

  /* Null safety demo */
  function updNs(){
    var v=$('#nsSel').value;
    var has=v.length>0;
    var disp=has?v:'Tetamu';
    var len=has?v.length:'null';
    $('#nsOut').textContent=
      "String? nama = "+(has?"'"+v+"'":"null")+";\n"+
      "nama ?? 'Tetamu'  =>  '"+disp+"'\n"+
      "nama?.length      =>  "+len;
  }
  $('#nsSel').addEventListener('change',updNs);
  updNs();

  /* Flutter widget simulator */
  var clicks=0;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function renderFlutter(msg){
    var w=$('#flWidget').value;
    var label=$('#flLabel').value.trim()||'Tekan Saya';
    var cp=$('#flColor').value.split('|');
    var hex=cp[0], cname=cp[1];
    var ip=$('#flIcon').value.split('|');
    var emoji=ip[0], iname=ip[1];
    $('#flBar').style.background=hex;
    $('#flFab').style.background=hex;

    var stageHtml='', dartCode='';
    if(w==='elevated'){
      stageHtml='<button type="button" class="fl-btn" id="flAct" style="background:'+hex+';color:var(--kfff-t)">'+emoji+' '+esc(label)+'</button>';
      dartCode="ElevatedButton.icon(\n  onPressed: () {\n    setState(() => kiraan++);\n  },\n  icon: const Icon("+iname+"),\n  label: const Text('"+label.replace(/'/g,"\\'")+"'),\n  style: ElevatedButton.styleFrom(\n    backgroundColor: "+cname+",\n    foregroundColor: Colors.white,\n  ),\n)";
    }else if(w==='outlined'){
      stageHtml='<button type="button" class="fl-btn fl-out" id="flAct" style="color:'+hex+'">'+emoji+' '+esc(label)+'</button>';
      dartCode="OutlinedButton.icon(\n  onPressed: () => setState(() => kiraan++),\n  icon: const Icon("+iname+"),\n  label: const Text('"+label.replace(/'/g,"\\'")+"'),\n  style: OutlinedButton.styleFrom(\n    foregroundColor: "+cname+",\n    side: const BorderSide(color: "+cname+", width: 2),\n  ),\n)";
    }else if(w==='text'){
      stageHtml='<button type="button" class="fl-btn fl-txt" id="flAct" style="color:'+hex+'">'+emoji+' '+esc(label)+'</button>';
      dartCode="TextButton.icon(\n  onPressed: () => setState(() => kiraan++),\n  icon: const Icon("+iname+"),\n  label: const Text('"+label.replace(/'/g,"\\'")+"'),\n  style: TextButton.styleFrom(foregroundColor: "+cname+"),\n)";
    }else if(w==='card'){
      stageHtml='<div class="fl-card"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:24px">'+emoji+'</span><div><strong style="display:block;font-size:14px">'+esc(label)+'</strong><small style="color:var(--k475569-t)">Klik untuk lihat butiran</small></div></div><div style="margin-top:10px;display:flex;justify-content:flex-end"><button type="button" class="fl-btn fl-txt" id="flAct" style="color:'+hex+';padding:6px 10px">Buka →</button></div></div>';
      dartCode="Card(\n  elevation: 2,\n  child: ListTile(\n    leading: Icon("+iname+", color: "+cname+"),\n    title: const Text('"+label.replace(/'/g,"\\'")+"'),\n    subtitle: const Text('Klik untuk lihat butiran'),\n    trailing: const Icon(Icons.chevron_right),\n    onTap: () => setState(() => kiraan++),\n  ),\n)";
    }else{
      stageHtml='<div style="width:100%;display:grid;gap:8px"><input class="fl-input" id="flTxtIn" placeholder="Taip nama anda..." aria-label="Input contoh"><button type="button" class="fl-btn" id="flAct" style="background:'+hex+';color:var(--kfff-t);justify-content:center">'+emoji+' '+esc(label)+'</button></div>';
      dartCode="Column(\n  children: [\n    TextField(\n      controller: _ctrl,\n      decoration: const InputDecoration(\n        labelText: 'Nama anda',\n        border: OutlineInputBorder(),\n      ),\n    ),\n    const SizedBox(height: 12),\n    ElevatedButton.icon(\n      onPressed: () => hantar(_ctrl.text),\n      icon: const Icon("+iname+"),\n      label: const Text('"+label.replace(/'/g,"\\'")+"'),\n    ),\n  ],\n)";
    }
    var countInfo='<div style="font-size:12.5px;color:var(--k475569-t)">State semasa: <strong>kiraan = '+clicks+'</strong></div>';
    var toast=msg?'<div class="fl-toast" role="status">'+esc(msg)+'</div>':'';
    $('#flStage').innerHTML=stageHtml+countInfo+toast;
    $('#flCode').textContent=dartCode;
    var act=$('#flAct');
    if(act){
      act.addEventListener('click',function(){
        clicks++;
        var inp=$('#flTxtIn');
        var extra=inp&&inp.value.trim()?' ("'+inp.value.trim()+'")':'';
        renderFlutter('SnackBar: '+label+extra+' ditekan (#'+clicks+')');
      });
    }
  }

  ['flWidget','flColor','flIcon'].forEach(function(id){$('#'+id).addEventListener('change',function(){renderFlutter('')})});
  $('#flLabel').addEventListener('input',function(){renderFlutter('')});
  $('#flFab').addEventListener('click',function(){clicks++;renderFlutter('FAB + ditekan: kiraan menjadi '+clicks)});
  $('#flCopy').addEventListener('click',function(){
    var txt=$('#flCode').textContent;
    if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(function(){});
    var b=$('#flCopied');b.style.display='inline-block';setTimeout(function(){b.style.display='none'},1800);
  });
  renderFlutter('');

  BL.quiz($('#qz'),[
    ['Apakah peranan utama Flutter bersama bahasa Dart?',['Hanya untuk pangkalan data','Bina aplikasi Android, iOS, Web & Desktop dari satu kod','Menggantikan HTML sepenuhnya di semua laman','Hanya untuk mencipta permainan 3D'],1,'Flutter melukis UI rentas platform daripada satu pangkalan kod Dart.'],
    ['Apakah maksud simbol ?? dalam Dart?',['Operasi bahagi','Berikan nilai ganti jika sebelah kiri adalah null','Cipta gelung tanpa henti','Padam pemboleh ubah'],1,'Contoh: nama ?? "Tetamu" memulangkan "Tetamu" jika nama bernilai null.'],
    ['Widget manakah sesuai untuk butang tindakan utama yang berbayang dalam Flutter?',['ElevatedButton','SizedBox','Divider','Padding'],0,'ElevatedButton ialah butang utama Material Design yang menonjol.'],
    ['Kenapa kita gunakan async dan await semasa memanggil API dalam Dart?',['Supaya kod jadi lebih panjang','Mengelakkan skrin aplikasi beku sementara menunggu pelayan','Menjadikan aplikasi tidak perlukan internet','Menukar warna tema automatik'],1,'Operasi rangkaian bersifat tak segerak (asynchronous) agar UI kekal lancar.']
  ],'kuiz');
})();
