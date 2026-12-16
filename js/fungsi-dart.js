(function(){
  var $=function(s){return document.querySelector(s)};
  var DATA=[
    /* Butang & Interaksi (7) */
    ['ElevatedButton','Butang & Interaksi','Butang tindakan utama dengan latar berwarna dan bayang lembut.',
      "ElevatedButton(\n  onPressed: () => print('Bayar ditekan'),\n  child: const Text('Bayar Sekarang'),\n)",
      'Butang solid menonjol; onPressed: null akan nyahaktifkan butang.','Guna 1 butang utama sahaja per skrin supaya pengguna fokus.'],
    ['FilledButton','Butang & Interaksi','Butang utama gaya Material 3 tanpa bayang berat (lebih moden).',
      "FilledButton.icon(\n  onPressed: simpanData,\n  icon: const Icon(Icons.save),\n  label: const Text('Simpan'),\n)",
      'Butang penuh warna primer dengan ikon simpan di sebelah kiri.','Pilihan disyorkan dalam Flutter Material 3 untuk CTA utama.'],
    ['OutlinedButton','Butang & Interaksi','Butang sekunder dengan garis luar dan latar lutsinar.',
      "OutlinedButton(\n  onPressed: () => Navigator.pop(context),\n  child: const Text('Batal'),\n)",
      'Butang berbingkai nipis, sesuai bersebelahan ElevatedButton.','Ideal untuk tindakan sekunder seperti Batal atau Kongsi.'],
    ['TextButton','Butang & Interaksi','Butang teks ringkas tanpa bingkai, biasa digunakan dalam dialog.',
      "TextButton(\n  onPressed: lupaKataLaluan,\n  child: const Text('Lupa kata laluan?'),\n)",
      'Teks boleh klik dengan kesan riak (ripple) apabila disentuh.','Elakkan guna untuk tindakan paling utama kerana kurang menonjol.'],
    ['IconButton','Butang & Interaksi','Butang berbentuk ikon sahaja (contoh: cari, suka, padam di AppBar).',
      "IconButton(\n  icon: const Icon(Icons.favorite, color: Colors.red),\n  tooltip: 'Tambah ke kegemaran',\n  onPressed: toggleSuka,\n)",
      'Ikon hati boleh klik dengan kawasan sentuh minimum 48x48dp.','Sentiasa tambah tooltip untuk aksesibiliti pembaca skrin.'],
    ['FloatingActionButton','Butang & Interaksi','Butang bulat/segi terapung di penjuru kanan bawah untuk tindakan cipta baharu.',
      "FloatingActionButton(\n  onPressed: bukaBorangBaru,\n  child: const Icon(Icons.add),\n)",
      'Butang terapung (+) yang kekal kelihatan walaupun skrin ditatal.','Letakkan pada parameter floatingActionButton di dalam Scaffold.'],
    ['InkWell / GestureDetector','Butang & Interaksi','Jadikan mana-mana kad, gambar atau kotak biasa boleh diklik/disentuh.',
      "InkWell(\n  borderRadius: BorderRadius.circular(12),\n  onTap: () => bukaProduk(id),\n  child: const Padding(padding: EdgeInsets.all(16), child: Text('Kad Produk')),\n)",
      'Keseluruhan kad boleh ditekan dengan kesan riak Material.','InkWell memberi kesan riak; GestureDetector menyokong seret/cubit.'],

    /* Susun Atur (9) */
    ['Scaffold','Susun Atur','Kerangka asas satu halaman Flutter (AppBar, Body, Drawer, BottomNav, FAB).',
      "Scaffold(\n  appBar: AppBar(title: const Text('Utama')),\n  body: const Center(child: Text('Hai Flutter!')),\n  floatingActionButton: FloatingActionButton(onPressed: () {}, child: const Icon(Icons.add)),\n)",
      'Skrin penuh lengkap dengan bar atas dan butang terapung.','Hampir setiap halaman aplikasi dibalut dengan Scaffold.'],
    ['Column','Susun Atur','Menyusun widget anak dari atas ke bawah secara menegak.',
      "Column(\n  crossAxisAlignment: CrossAxisAlignment.start,\n  children: const [Text('Tajuk'), SizedBox(height: 8), Text('Huraian')],\n)",
      'Dua teks tersusun menegak dengan jarak 8 piksel.','Gunakan SingleChildScrollView jika kandungan boleh melebihi tinggi skrin.'],
    ['Row','Susun Atur','Menyusun widget anak dari kiri ke kanan secara mendatar.',
      "Row(\n  mainAxisAlignment: MainAxisAlignment.spaceBetween,\n  children: const [Text('Jumlah'), Text('RM 45.00')],\n)",
      'Label di kiri dan harga di hujung kanan dalam satu baris.','Balut teks panjang dengan Expanded supaya tidak keluar skrin (overflow).'],
    ['Container','Susun Atur','Kotak serba guna dengan padding, margin, warna latar, bingkai dan bucu bulat.',
      "Container(\n  padding: const EdgeInsets.all(16),\n  decoration: BoxDecoration(\n    color: Colors.teal.shade50,\n    borderRadius: BorderRadius.circular(14),\n  ),\n  child: const Text('Notis Penting'),\n)",
      'Kotak berwarna teal lembut dengan bucu membulat 14px.','Jangan set color di luar dan di dalam BoxDecoration serentak.'],
    ['Stack & Positioned','Susun Atur','Menindih widget di atas satu sama lain (contoh: lencana diskaun atas gambar).',
      "Stack(\n  children: [\n    Image.asset('assets/produk.jpg'),\n    Positioned(top: 8, right: 8, child: Chip(label: Text('-20%'))),\n  ],\n)",
      'Lencana -20% terapung di penjuru kanan atas gambar.','Sangat berguna untuk avatar bertanda status dalam talian.'],
    ['Expanded & Flexible','Susun Atur','Membahagikan baki ruang dalam Row atau Column mengikut nisbah flex.',
      "Row(children: [\n  Expanded(flex: 2, child: Container(color: Colors.teal, height: 40)),\n  Expanded(flex: 1, child: Container(color: Colors.orange, height: 40)),\n])",
      'Kotak teal mengambil 2/3 lebar dan kotak jingga 1/3 lebar.','Hanya boleh diletakkan secara terus di dalam Row, Column atau Flex.'],
    ['ListView.builder','Susun Atur','Membina senarai panjang secara malas (lazy) hanya untuk item yang kelihatan.',
      "ListView.builder(\n  itemCount: produk.length,\n  itemBuilder: (ctx, i) => ListTile(title: Text(produk[i].nama)),\n)",
      'Senarai 1,000 item tetap lancar 60fps kerana memori dijimatkan.','Sentiasa pilih .builder untuk data dinamik daripada API/SQL.'],
    ['GridView.builder','Susun Atur','Memaparkan kad dalam bentuk grid berlajur (seperti katalog e-dagang).',
      "GridView.builder(\n  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2),\n  itemCount: 10,\n  itemBuilder: (ctx, i) => Card(child: Center(child: Text('Item $i'))),\n)",
      'Grid 2 lajur yang boleh ditatal secara menegak.','Guna SliverGridDelegateWithMaxCrossAxisExtent untuk grid responsif tablet.'],
    ['SafeArea & SizedBox','Susun Atur','Elakkan UI terlindung oleh takuk kamera (notch) dan tambah jarak konsisten.',
      "SafeArea(\n  child: Column(children: const [Text('Selamat'), SizedBox(height: 16), Text('Selesa')]),\n)",
      'Kandungan kekal bersih di bawah bar status telefon moden.','SizedBox lebih ringan daripada Container jika sekadar memberi ruang jarak.'],

    /* Borang & Input (7) */
    ['TextField','Borang & Input','Kotak input teks ringkas dengan TextEditingController untuk membaca nilai.',
      "final _nama = TextEditingController();\nTextField(\n  controller: _nama,\n  decoration: const InputDecoration(labelText: 'Nama Penuh', border: OutlineInputBorder()),\n)",
      'Medan input berbingkai yang labelnya naik ke atas apabila ditaip.','Ingat panggil _nama.dispose() dalam method dispose() untuk jimat memori.'],
    ['Form & TextFormField','Borang & Input','Borang lengkap dengan fungsi pengesahan (validator) sebelum dihantar.',
      "final _kunci = GlobalKey<FormState>();\nForm(\n  key: _kunci,\n  child: TextFormField(\n    validator: (v) => (v == null || v.isEmpty) ? 'Wajib diisi' : null,\n  ),\n)",
      'Memaparkan mesej ralat merah automatik jika _kunci.currentState!.validate() gagal.','Guna bersama keyboardType: TextInputType.emailAddress untuk emel.'],
    ['CheckboxListTile','Borang & Input','Kotak semak bersebelahan label yang seluruh barisnya boleh diklik.',
      "CheckboxListTile(\n  title: const Text('Saya setuju dengan Terma'),\n  value: setuju,\n  onChanged: (v) => setState(() => setuju = v ?? false),\n)",
      'Baris tanda semak yang mengubah nilai boolean setuju.','Lebih mesra jari berbanding Checkbox kecil bersendirian.'],
    ['SwitchListTile','Borang & Input','Suis hidup/mati gaya tetapan telefon (contoh: Mod Gelap atau Notifikasi).',
      "SwitchListTile(\n  title: const Text('Aktifkan Notifikasi'),\n  value: notif,\n  onChanged: (v) => setState(() => notif = v),\n)",
      'Suis gelongsor interaktif dengan label jelas.','Sesuai untuk tetapan yang berkuat kuasa serta-merta.'],
    ['DropdownButtonFormField','Borang & Input','Senarai pilihan jatuh bawah yang menyokong pengesahan borang.',
      "DropdownButtonFormField<String>(\n  value: negeri,\n  items: ['Selangor','Johor','Sabah'].map((n) => DropdownMenuItem(value: n, child: Text(n))).toList(),\n  onChanged: (v) => setState(() => negeri = v!),\n)",
      'Menu pilihan negeri bersepadu dengan gaya InputDecoration.','Pastikan nilai awal wujud tepat satu kali dalam senarai items.'],
    ['Slider','Borang & Input','Pelaras nilai julat seperti bajet harga, kelantangan bunyi atau penilaian.',
      "Slider(\n  value: bajet, min: 0, max: 500, divisions: 10,\n  label: 'RM${bajet.round()}',\n  onChanged: (v) => setState(() => bajet = v),\n)",
      'Pelaras gelongsor dengan belon nombor RM semasa ditarik.','Tambah divisions untuk langkah nombor yang kemas.'],
    ['showDatePicker()','Borang & Input','Buka kalendar asli Android/iOS untuk memilih tarikh tempahan.',
      "final tarikh = await showDatePicker(\n  context: context,\n  initialDate: DateTime.now(),\n  firstDate: DateTime(2025),\n  lastDate: DateTime(2030),\n);",
      'Memulangkan objek DateTime atau null jika pengguna tekan Batal.','Semak if (tarikh != null) sebelum guna nilainya.'],

    /* Navigasi & Maklum Balas (6) */
    ['Navigator.push / pop','Navigasi & Maklum Balas','Berpindah ke halaman baharu dan kembali semula sambil membawa data.',
      "Navigator.push(\n  context,\n  MaterialPageRoute(builder: (_) => const ButiranPage(id: 42)),\n);\n// Kembali:\nNavigator.pop(context);",
      'Skrin baharu meluncur masuk dengan butang kembali automatik di AppBar.','Untuk aplikasi besar/Web URL, guna pakej go_router.'],
    ['NavigationBar','Navigasi & Maklum Balas','Bar navigasi bawah (Material 3) untuk 3 hingga 5 tab utama aplikasi.',
      "NavigationBar(\n  selectedIndex: tab,\n  onDestinationSelected: (i) => setState(() => tab = i),\n  destinations: const [\n    NavigationDestination(icon: Icon(Icons.home), label: 'Utama'),\n    NavigationDestination(icon: Icon(Icons.person), label: 'Profil'),\n  ],\n)",
      'Bar bawah moden dengan sorotan pil pada ikon aktif.','Hadkan kepada maksimum 5 destinasi supaya mudah dicapai ibu jari.'],
    ['showDialog() & AlertDialog','Navigasi & Maklum Balas','Tetingkap pengesahan sebelum tindakan penting seperti padam rekod.',
      "showDialog(\n  context: context,\n  builder: (ctx) => AlertDialog(\n    title: const Text('Padam Rekod?'),\n    content: const Text('Tindakan ini tidak boleh diundur.'),\n    actions: [\n      TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Batal')),\n      FilledButton(onPressed: () { padam(); Navigator.pop(ctx); }, child: const Text('Padam')),\n    ],\n  ),\n);",
      'Kotak dialog tengah skrin dengan latar belakang gelap.','Sentiasa sediakan butang Batal yang jelas.'],
    ['SnackBar','Navigasi & Maklum Balas','Notis ringkas di bahagian bawah skrin selama beberapa saat.',
      "ScaffoldMessenger.of(context).showSnackBar(\n  const SnackBar(content: Text('Berjaya disimpan ke troli!')),\n);",
      'Bar notifikasi muncul di bawah dan hilang sendiri selepas 4 saat.','Boleh tambah SnackBarAction seperti butang Buat Asal (Undo).'],
    ['showModalBottomSheet()','Navigasi & Maklum Balas','Panel gelongsor dari bawah skrin untuk tapisan, kongsi atau butiran cepat.',
      "showModalBottomSheet(\n  context: context,\n  builder: (_) => const Padding(padding: EdgeInsets.all(20), child: Text('Pilih kaedah bayaran')),\n);",
      'Lembaran muncul dari bawah dan boleh ditarik turun untuk tutup.','Sangat selesa digunakan dengan sebelah tangan di telefon.'],
    ['CircularProgressIndicator','Navigasi & Maklum Balas','Penunjuk sedang memuatkan data supaya pengguna tahu sistem sedang bekerja.',
      "sedangMuat\n  ? const Center(child: CircularProgressIndicator())\n  : SenaraiProduk()",
      'Lingkaran animasi berpusing sehingga sedangMuat menjadi false.','Guna LinearProgressIndicator untuk muat naik fail beratusan %.'],

    /* State & API (6) */
    ['StatefulWidget & setState()','State & API','Menyimpan data berubah dalam satu skrin dan melukis semula UI bila berubah.',
      "int kira = 0;\nvoid tambah() {\n  setState(() {\n    kira++;\n  });\n}",
      'Setiap panggilan setState() mencetuskan build() dengan nilai kira terkini.','Jangan panggil API berat di dalam build(); letak di initState().'],
    ['initState() & dispose()','State & API','Kitaran hayat widget: mula muat data sekali dan bersihkan sumber bila keluar.',
      "@override\nvoid initState() {\n  super.initState();\n  muatProfil();\n}\n@override\nvoid dispose() {\n  _ctrl.dispose();\n  super.dispose();\n}",
      'muatProfil() hanya jalan sekali ketika skrin dibuka; memori dibebaskan bila ditutup.','Wajib panggil super.initState() di awal dan super.dispose() di hujung.'],
    ['FutureBuilder','State & API','Melukis UI berbeza secara automatik mengikut status loading, error atau siap data.',
      "FutureBuilder<String>(\n  future: ambilBerita(),\n  builder: (ctx, snap) {\n    if (snap.connectionState == ConnectionState.waiting) return const CircularProgressIndicator();\n    if (snap.hasError) return Text('Ralat: ${snap.error}');\n    return Text(snap.data ?? '');\n  },\n)",
      'UI automatik bertukar daripada spinner kepada teks berita apabila API selesai.','Simpan objek Future dalam pemboleh ubah di initState supaya tidak dipanggil berulang.'],
    ['http.get() & jsonDecode()','State & API','Ambil data JSON daripada REST API pelayan luar (pakej http).',
      "final res = await http.get(Uri.parse('https://api.contoh.my/produk'));\nif (res.statusCode == 200) {\n  final List data = jsonDecode(res.body);\n  print(data.length);\n}",
      'Menukar teks JSON pelayan kepada List/Map Dart sedia dipakai.','Balut dengan try/catch untuk tangani kes tiada sambungan internet.'],
    ['SharedPreferences','State & API','Simpan tetapan ringkas (tema, token, bahasa) secara kekal dalam telefon.',
      "final prefs = await SharedPreferences.getInstance();\nawait prefs.setBool('modGelap', true);\nfinal gelap = prefs.getBool('modGelap') ?? false;",
      'Data kekal wujud walaupun aplikasi ditutup dan dibuka semula.','Jangan simpan kata laluan sensitif di sini; guna flutter_secure_storage.'],
    ['ValueNotifier & ValueListenableBuilder','State & API','Kemas kini hanya bahagian kecil UI tanpa melukis semula seluruh halaman.',
      "final kira = ValueNotifier<int>(0);\nValueListenableBuilder<int>(\n  valueListenable: kira,\n  builder: (_, nilai, __) => Text('Jumlah: $nilai'),\n)",
      'Hanya widget Text dilukis semula bila kira.value++ dipanggil.','Penyelesaian ringan terbina dalam Flutter sebelum guna Riverpod/Bloc.'],

    /* Teras Dart (7) */
    ['List.where() / .map() / .fold()','Teras Dart','Tapis, ubah bentuk dan jumlahkan item senarai dalam satu aliran bersih.',
      "final harga = [10.0, 25.0, 5.0];\nfinal jumlah = harga.where((x) => x >= 10).fold(0.0, (a, b) => a + b);\nprint(jumlah);",
      '35.0','Ingat tambah .toList() selepas .map() atau .where() jika perlukan List sebenar.'],
    ['String kaedah harian','Teras Dart','Trim ruang kosong, tukar huruf besar, pecah teks dan semak kandungan.',
      "final s = '  belajar dart  '.trim();\nprint('${s.toUpperCase()} | ${s.split(' ').length} perkataan');",
      'BELAJAR DART | 2 perkataan','Interpolasi $pemboleh dan ${ungkapan} jauh lebih kemas daripada + .'],
    ['DateTime & Duration','Teras Dart','Kira tarikh luput, beza hari dan format masa dalam aplikasi tempahan.',
      "final kini = DateTime.now();\nfinal tamat = kini.add(const Duration(days: 7));\nprint(tamat.difference(kini).inDays);",
      '7','Guna pakej intl (DateFormat) untuk format tarikh mesra Bahasa Melayu.'],
    ['Operator Null (??, ?., ??=)','Teras Dart','Kawal nilai boleh kosong dengan selamat tanpa ralat NullPointerException.',
      "String? kod;\nkod ??= 'TIADA';\nprint(kod.toLowerCase());",
      'tiada','??= hanya mengisi nilai jika pemboleh ubah masih null.'],
    ['try / on / catch / finally','Teras Dart','Tangkap ralat masa larian seperti format nombor salah atau rangkaian putus.',
      "try {\n  final n = int.parse('abc');\n  print(n);\n} on FormatException {\n  print('Sila masukkan angka sahaja');\n}",
      'Sila masukkan angka sahaja','Guna int.tryParse(teks) untuk pulangkan null tanpa lempar pengecualian.'],
    ['Timer & Timer.periodic','Teras Dart','Jalankan fungsi selepas kelewatan (debounce carian) atau berulang setiap saat.',
      "Timer(const Duration(seconds: 2), () => print('Tamat 2 saat'));",
      'Tamat 2 saat (selepas 2 saat)','Sentiasa batalkan Timer.periodic dalam dispose() untuk elak kebocoran memori.'],
    ['enum & switch (Dart 3)','Teras Dart','Senaraikan status tetap dan pastikan semua kes dikendalikan (exhaustive).',
      "enum Status { baru, proses, siap }\nString label(Status s) => switch (s) {\n  Status.baru => 'Baru diterima',\n  Status.proses => 'Sedang dibuat',\n  Status.siap => 'Sedia diambil',\n};",
      'Jika tertinggal satu status, pengkompil Dart terus memberi amaran.','Switch expression Dart 3 menjadikan kod status jauh lebih pendek dan selamat.']
  ];

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var list=$('#dartList');
  list.innerHTML=DATA.map(function(d){
    return '<article class="rc" data-c="'+esc(d[1])+'">'+
      '<h4><code>'+esc(d[0])+'</code><span class="rt">'+esc(d[1])+'</span></h4>'+
      '<p>'+esc(d[2])+'</p>'+
      '<pre class="cd">'+esc(d[3])+'</pre>'+
      '<div class="rk">Hasil / Kesan</div>'+
      '<pre class="ro">'+esc(d[4])+'</pre>'+
      '<p class="rm">💡 '+esc(d[5])+'</p>'+
    '</article>';
  }).join('');

  var q=$('#rfq'),cs=[].slice.call(document.querySelectorAll('#dartChips button')),cards=[].slice.call(list.querySelectorAll('.rc')),n=$('#rfn'),none=document.querySelector('.rf-none'),cat='';
  function ap(){
    var t=(q.value||'').toLowerCase().trim(),c=0;
    cards.forEach(function(x){
      var ok=(!cat||x.dataset.c===cat)&&(!t||x.textContent.toLowerCase().indexOf(t)>-1);
      x.style.display=ok?'':'none';
      if(ok)c++;
    });
    n.textContent=c+' / '+cards.length;
    none.style.display=c?'none':'block';
  }
  q.addEventListener('input',ap);
  cs.forEach(function(b){
    b.addEventListener('click',function(){
      cs.forEach(function(x){x.classList.remove('on')});
      b.classList.add('on');
      cat=b.dataset.c;
      ap();
    });
  });
  ap();

  BL.quiz($('#qz'),[
    ['Widget manakah patut dipilih untuk memaparkan 500 item produk tanpa melambatkan telefon?',['Column biasa','ListView.builder','Stack','SizedBox'],1,'ListView.builder hanya membina item yang berada di skrin (lazy loading).'],
    ['Anda mahu kad produk biasa boleh diklik dengan kesan riak Material. Guna apa?',['InkWell','Divider','Padding','Spacer'],0,'InkWell membungkus mana-mana widget agar boleh ditekan dengan efek ripple.'],
    ['Widget apakah yang automatik memaparkan spinner semasa menunggu panggilan Future API selesai?',['FutureBuilder','AlertDialog','Scaffold','SwitchListTile'],0,'FutureBuilder menyemak snapshot.connectionState, hasError dan data secara automatik.'],
    ['Apa perlu dipanggil dalam dispose() selepas menggunakan TextEditingController?',['setState()','controller.dispose()','Navigator.push()','jsonDecode()'],1,'Memanggil dispose() mengelakkan kebocoran memori (memory leak).']
  ],'kuiz');
})();
