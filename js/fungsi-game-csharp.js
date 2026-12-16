(function(){
  var $=function(s){return document.querySelector(s)};

  /* ===== 1. Makmal Game Feel (Canvas) ===== */
  var cv=$('#jfCanvas'), ctx=cv.getContext('2d');
  var score=0, combo=0, shake=0, hitstop=0;
  var target={x:280,y:130,r:28,vx:115,vy:85,flash:0,scale:1};
  var parts=[], pops=[];
  function moveTarget(){
    target.x=50+Math.random()*(cv.width-100);
    target.y=50+Math.random()*(cv.height-100);
    var a=Math.random()*Math.PI*2, spd=105+Math.min(combo*8,120);
    target.vx=Math.cos(a)*spd; target.vy=Math.sin(a)*spd;
  }
  function hitAt(mx,my){
    var dx=mx-target.x, dy=my-target.y;
    if(dx*dx+dy*dy<=(target.r+12)*(target.r+12)){
      combo++; score+=10*combo;
      $('#jfScore').textContent='Skor: '+score;
      $('#jfCombo').textContent='Kombo: '+combo+'x';
      if($('#tShake').checked) shake=10;
      if($('#tHitstop').checked) hitstop=0.048;
      if($('#tFlash').checked){target.flash=0.14; target.scale=1.42;}
      if($('#tPop').checked) pops.push({x:target.x,y:target.y-12,t:'+'+(10*combo),life:0.7});
      if($('#tPart').checked){
        for(var i=0;i<16;i++){
          var ang=Math.random()*Math.PI*2, sp=60+Math.random()*180;
          parts.push({x:target.x,y:target.y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,life:0.45+Math.random()*0.25,c:i%2?'#fb923c':'#2dd4bf',r:3+Math.random()*3});
        }
      }
      moveTarget();
    }else{
      combo=0; $('#jfCombo').textContent='Kombo: 0x';
    }
  }
  cv.addEventListener('pointerdown',function(e){
    var r=cv.getBoundingClientRect();
    hitAt((e.clientX-r.left)*(cv.width/r.width),(e.clientY-r.top)*(cv.height/r.height));
  });
  $('#jfAllOn').addEventListener('click',function(){['tShake','tHitstop','tPart','tPop','tFlash'].forEach(function(id){$('#'+id).checked=true})});
  $('#jfAllOff').addEventListener('click',function(){['tShake','tHitstop','tPart','tPop','tFlash'].forEach(function(id){$('#'+id).checked=false})});

  var last=performance.now();
  function loop(now){
    var dt=Math.min((now-last)/1000,0.05); last=now;
    if(hitstop>0){hitstop-=dt;}
    else{
      target.x+=target.vx*dt; target.y+=target.vy*dt;
      if(target.x<target.r||target.x>cv.width-target.r)target.vx*=-1;
      if(target.y<target.r||target.y>cv.height-target.r)target.vy*=-1;
      target.x=Math.max(target.r,Math.min(cv.width-target.r,target.x));
      target.y=Math.max(target.r,Math.min(cv.height-target.r,target.y));
      target.flash=Math.max(0,target.flash-dt);
      target.scale+=(1-target.scale)*Math.min(1,dt*14);
      shake=Math.max(0,shake-dt*36);
      parts=parts.filter(function(p){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=240*dt;p.life-=dt;return p.life>0});
      pops=pops.filter(function(p){p.y-=55*dt;p.life-=dt;return p.life>0});
    }
    ctx.save();
    ctx.clearRect(0,0,cv.width,cv.height);
    if(shake>0)ctx.translate((Math.random()-.5)*shake*2,(Math.random()-.5)*shake*2);
    /* grid latar */
    ctx.strokeStyle='rgba(148,163,184,0.12)'; ctx.lineWidth=1;
    for(var gx=0;gx<cv.width;gx+=40){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,cv.height);ctx.stroke()}
    for(var gy=0;gy<cv.height;gy+=40){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(cv.width,gy);ctx.stroke()}
    /* sasaran */
    ctx.save();
    ctx.translate(target.x,target.y);
    ctx.scale(target.scale,2-target.scale);
    ctx.beginPath(); ctx.arc(0,0,target.r,0,Math.PI*2);
    ctx.fillStyle=target.flash>0?'#ffffff':'#f97316'; ctx.fill();
    ctx.lineWidth=3; ctx.strokeStyle='#fed7aa'; ctx.stroke();
    ctx.fillStyle='#0f172a'; ctx.font='bold 12px system-ui'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText('KLIK',0,0);
    ctx.restore();
    /* zarah */
    parts.forEach(function(p){
      ctx.globalAlpha=Math.max(0,p.life*1.6);
      ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    });
    ctx.globalAlpha=1;
    /* teks terapung */
    pops.forEach(function(p){
      ctx.globalAlpha=Math.max(0,p.life*1.4);
      ctx.fillStyle='#5eead4'; ctx.font='bold 18px system-ui'; ctx.textAlign='center';
      ctx.fillText(p.t,p.x,p.y);
    });
    ctx.restore();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ===== 2. Pustaka 32 Fungsi C# Game Dev ===== */
  var DATA=[
    /* Pergerakan & Fizik (7) */
    ['Awake() & Start()','Pergerakan & Fizik','Sediakan rujukan komponen (GetComponent) dan nilai awal sebelum game bermula.',
      "Rigidbody2D rb;\nvoid Awake() => rb = GetComponent<Rigidbody2D>();\nvoid Start() => nyawa = 100;",
      'Awake() jalan walaupun skrip tidak aktif; Start() jalan sekali sebelum frame pertama.','Ambil komponen di Awake() supaya tidak lambat dipanggil setiap frame.'],
    ['Update() & Time.deltaTime','Pergerakan & Fizik','Gerakkan watak sama laju pada monitor 60Hz mahupun 144Hz.',
      "float h = Input.GetAxisRaw(\"Horizontal\");\ntransform.Translate(Vector2.right * h * laju * Time.deltaTime);",
      'Objek bergerak mengikut unit per saat, bukan per bingkai.','Sentiasa darab Time.deltaTime untuk semua perubahan berterusan dalam Update().'],
    ['FixedUpdate() & Rigidbody2D.linearVelocity','Pergerakan & Fizik','Kawal pergerakan watak berfizik pada langkah masa tetap (50 kali/saat).',
      "void FixedUpdate() {\n  rb.linearVelocity = new Vector2(inputX * laju, rb.linearVelocity.y);\n}",
      'Pergerakan lancar tanpa menembusi dinding atau lantai.','Baca input butang di Update(), tetapi laksanakan fizik di FixedUpdate().'],
    ['Rigidbody2D.AddForce() (Lompat)','Pergerakan & Fizik','Berikan daya tolakan serta-merta ke atas apabila pemain menekan lompat.',
      "if (Input.GetButtonDown(\"Jump\") && atasTanah) {\n  rb.AddForce(Vector2.up * kuasaLompat, ForceMode2D.Impulse);\n}",
      'Watak melompat dengan lengkungan graviti semula jadi.','Tambah "Coyote Time" (0.12s selepas keluar tebing) supaya lompatan terasa responsif.'],
    ['Vector3.MoveTowards()','Pergerakan & Fizik','Gerakkan musuh atau lif menuju sasaran pada kelajuan tepat tanpa melebihi titik.',
      "transform.position = Vector3.MoveTowards(\n  transform.position, sasaran.position, laju * Time.deltaTime\n);",
      'Objek berhenti tepat pada posisi sasaran.','Sangat sesuai untuk platform bergerak dan musuh peronda.'],
    ['Vector3.Lerp() & SmoothDamp()','Pergerakan & Fizik','Jadikan kamera mengikuti pemain secara lembut dengan nyahpecutan semula jadi.',
      "void LateUpdate() {\n  Vector3 s = pemain.position + new Vector3(0, 2, -10);\n  transform.position = Vector3.Lerp(transform.position, s, 6f * Time.deltaTime);\n}",
      'Kamera meluncur halus mengekori pergerakan pemain tanpa bergegar.','Letak pergerakan kamera di LateUpdate() selepas pemain selesai bergerak.'],
    ['Quaternion.LookRotation()','Pergerakan & Fizik','Pusingkan menara meriam atau musuh 3D menghadap arah pemain.',
      "Vector3 arah = sasaran.position - transform.position;\nif (arah != Vector3.zero)\n  transform.rotation = Quaternion.LookRotation(arah);",
      'Hadapan (paksi Z) objek sentiasa mengarah tepat kepada sasaran.','Guna Quaternion.Slerp untuk pusingan beransur yang realistik.'],

    /* Perlanggaran & Raycast (5) */
    ['OnCollisionEnter2D()','Perlanggaran & Raycast','Kesan pelanggaran fizikal pepejal seperti bola melantun dinding atau pemain kena duri.',
      "void OnCollisionEnter2D(Collision2D col) {\n  if (col.gameObject.CompareTag(\"Musuh\")) KurangNyawa(10);\n}",
      'Dipanggil sekali tepat ketika dua Collider2D pepejal bersentuhan.','Guna CompareTag() kerana ia lebih laju daripada == tag (tiada sampah memori).'],
    ['OnTriggerEnter2D()','Perlanggaran & Raycast','Kesan masuk zon tanpa sekatan fizikal seperti kutip syiling atau garis penamat.',
      "void OnTriggerEnter2D(Collider2D other) {\n  if (other.CompareTag(\"Syiling\")) { skor += 10; Destroy(other.gameObject); }\n}",
      'Pemain lalu menembusi syiling, skor naik dan syiling hilang.','Pastikan kotak "Is Trigger" ditanda pada Collider syiling.'],
    ['Physics2D.Raycast()','Perlanggaran & Raycast','Tembak pancaran halimunan untuk semak adakah kaki menyentuh tanah atau musuh nampak pemain.',
      "var kena = Physics2D.Raycast(transform.position, Vector2.down, 1.1f, lapisanTanah);\nbool atasTanah = kena.collider != null;",
      'atasTanah menjadi true hanya jika tanah wujud dalam jarak 1.1 unit di bawah kaki.','Guna LayerMask (lapisanTanah) supaya pancaran tidak terkena tubuh pemain sendiri.'],
    ['Physics2D.OverlapCircle()','Perlanggaran & Raycast','Kesan semua musuh dalam radius letupan bom atau zon serangan pedang.',
      "Collider2D[] musuh = Physics2D.OverlapCircleAll(pusatLetupan, 3.5f, lapisanMusuh);\nforeach (var m in musuh) m.GetComponent<Musuh>()?.KenaSerang(25);",
      'Semua musuh dalam bulatan radius 3.5 unit menerima kerosakan serentak.','Lukis kawasan dengan OnDrawGizmosSelected() agar mudah dilihat di editor.'],
    ['Mathf.Clamp()','Perlanggaran & Raycast','Hadkan nilai nyawa (0–100) atau kedudukan kapal angkasa supaya tidak keluar skrin.',
      "nyawa = Mathf.Clamp(nyawa - kerosakan, 0, 100);\nfloat x = Mathf.Clamp(transform.position.x, -8f, 8f);",
      'Nyawa tidak akan turun bawah 0 atau naik melebihi 100.','Antara fungsi matematik paling kerap dipakai dalam setiap game.'],

    /* UI & Butang Game (5) */
    ['Button.onClick.AddListener()','UI & Butang Game','Sambungkan butang menu Unity UI kepada fungsi C# secara kod (Main, Jeda, Keluar).',
      "public Button btnMain;\nvoid Start() {\n  btnMain.onClick.AddListener(() => SceneManager.LoadScene(\"Tahap1\"));\n}",
      'Klik butang Main terus memuatkan skrin Tahap1.','Kelebihan daftar dalam kod: mudah dicari semula berbanding pautan Inspector.'],
    ['TMP_Text (TextMeshPro)','UI & Butang Game','Kemas kini paparan skor, nyawa dan pemasa HUD dengan teks tajam.',
      "using TMPro;\npublic TMP_Text teksSkor;\npublic void KemasSkor(int s) => teksSkor.text = $\"SKOR: {s:N0}\";",
      'Paparan HUD menunjukkan "SKOR: 1,250" yang kemas dan jelas.','Sentiasa pilih TextMeshPro berbanding komponen Text legasi yang kabur bila dibesarkan.'],
    ['Slider (Bar Nyawa / HP Bar)','UI & Butang Game','Gerakkan bar nyawa atau bar pengalaman (XP) mengikut peratusan.',
      "public Slider barNyawa;\nbarNyawa.maxValue = 100;\nbarNyawa.value = nyawaSemasa;",
      'Bar merah mengecil secara langsung setiap kali pemain terkena serangan.','Matikan pilihan Interactable pada Slider supaya pemain tidak boleh seret bar nyawa sendiri!'],
    ['SceneManager.LoadScene()','UI & Butang Game','Tukar antara Menu Utama, Tahap 1, Tahap 2 dan skrin Game Over.',
      "using UnityEngine.SceneManagement;\npublic void MulaSemula() => SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);",
      'Memuatkan semula tahap semasa dari keadaan segar.','Pastikan semua Scene telah ditambah dalam File > Build Settings.'],
    ['Time.timeScale (Jeda & Gerak Perlahan)','UI & Butang Game','Bekukan dunia game untuk Menu Jeda atau cipta kesan gerak perlahan (slow-motion).',
      "Time.timeScale = 0f;   // Jeda penuh\nTime.timeScale = 0.2f; // Gerak perlahan 20%\nTime.timeScale = 1f;   // Kelajuan normal",
      'Semua pergerakan berasaskan Time.deltaTime dan fizik berhenti ketika 0f.','Guna Time.unscaledDeltaTime untuk animasi butang di dalam menu jeda.'],

    /* Spawn, Audio & Animasi (5) */
    ['Instantiate() & Destroy()','Spawn, Audio & Animasi','Cipta peluru, musuh atau efek letupan daripada Prefab dan buang selepas tamat tempoh.',
      "GameObject p = Instantiate(prefabPeluru, titikTembak.position, titikTembak.rotation);\nDestroy(p, 3f); // Padam automatik selepas 3 saat",
      'Peluru muncul di hujung muncung senjata dan dipadam automatik agar memori tidak penuh.','Untuk ribuan peluru (bullet hell), gunakan teknik Object Pooling.'],
    ['AudioSource.PlayOneShot()','Spawn, Audio & Animasi','Mainkan bunyi lompat, syiling atau tembakan bertindih tanpa memotong bunyi sebelumnya.',
      "public AudioSource sfx;\npublic AudioClip bunyiSyiling;\nsfx.pitch = Random.Range(0.92f, 1.08f);\nsfx.PlayOneShot(bunyiSyiling);",
      'Bunyi syiling dimainkan dengan sedikit variasi nada supaya tidak membosankan.','Variasi pitch 0.92–1.08 ialah rahsia mudah menjadikan audio game terasa profesional.'],
    ['Animator.SetBool() / SetTrigger()','Spawn, Audio & Animasi','Tukar animasi watak antara diam (Idle), berlari (Run), lompat dan menyerang.',
      "anim.SetFloat(\"Laju\", Mathf.Abs(rb.linearVelocity.x));\nif (serang) anim.SetTrigger(\"Serang\");",
      'Watak bertukar klip animasi secara lancar mengikut kelajuan sebenar.','Guna Animator.StringToHash() untuk elak kesilapan ejaan nama parameter.'],
    ['ParticleSystem.Play()','Spawn, Audio & Animasi','Cetuskannya percikan habuk ketika mendarat, api roket atau letupan bintang.',
      "public ParticleSystem kesanMendarat;\nvoid BilaMendarat() => kesanMendarat.Play();",
      'Awan habuk kecil terpancar tepat pada kaki watak semasa menyentuh lantai.','Pasangkan bersama Screen Shake ringan untuk rasa hentaman yang mantap.'],
    ['IEnumerator & StartCoroutine()','Spawn, Audio & Animasi','Jalankan aksi berperingkat ikut masa seperti tunggu 2 saat sebelum musuh seterusnya muncul.',
      "IEnumerator SpawnGelombang() {\n  for (int i = 0; i < 5; i++) {\n    Instantiate(musuh, titik.position, Quaternion.identity);\n    yield return new WaitForSeconds(1.2f);\n  }\n}",
      'Melahirkan 5 musuh satu demi satu dengan selang 1.2 saat.','Sangat berguna untuk tempoh kebal seketika (invulnerability frames) selepas kena serang.'],

    /* Data, Masa & Seni Bina (5) */
    ['PlayerPrefs (Simpan Skor Tertinggi)','Data, Masa & Seni Bina','Simpan skor tertinggi, tahap dibuka dan kelantangan audio secara kekal.',
      "int tinggi = PlayerPrefs.GetInt(\"SkorTertinggi\", 0);\nif (skor > tinggi) {\n  PlayerPrefs.SetInt(\"SkorTertinggi\", skor);\n  PlayerPrefs.Save();\n}",
      'Skor tertinggi kekal walaupun pemain menutup dan membuka semula game.','Untuk inventori kompleks, tukar kelas C# ke JSON menggunakan JsonUtility.ToJson().'],
    ['ScriptableObject','Data, Masa & Seni Bina','Simpan data aset (statistik senjata, profil musuh, dialog) berasingan daripada kod.',
      "[CreateAssetMenu(menuName = \"Game/Senjata\")]\npublic class DataSenjata : ScriptableObject {\n  public string nama; public int kerosakan; public float julat;\n}",
      'Cipta fail aset "Pedang Api" atau "Panah Ais" terus daripada menu klik kanan Unity.','Memudahkan pereka game mengubah keseimbangan tanpa menyentuh skrip C#.'],
    ['C# Event (Action<T>)','Data, Masa & Seni Bina','Hantar isyarat antara sistem (contoh: pemain mati → HUD, Audio dan Spawner bertindak balas).',
      "public static event Action<int> OnSkorBerubah;\n// Pancar:\nOnSkorBerubah?.Invoke(skor);\n// Dengar:\nvoid OnEnable() => OnSkorBerubah += KemasHUD;",
      'Kod kekal bersih dan tidak berselirat dengan rujukan antara semua objek.','Sentiasa nyahlanggan (-=) dalam OnDisable() supaya tiada ralat memori.'],
    ['State Machine (enum Status)','Data, Masa & Seni Bina','Urus AI musuh (Ronda → Kejar → Serang → Rehat) tanpa blok if-else berserabut.',
      "enum FasaAI { Ronda, Kejar, Serang }\nFasaAI fasa = FasaAI.Ronda;\nswitch (fasa) {\n  case FasaAI.Ronda: Ronda(); break;\n  case FasaAI.Kejar: KejarPemain(); break;\n}",
      'Tingkah laku musuh mudah difahami, dibaiki dan ditambah fasa baharu.','Corak wajib untuk pengaturcara game profesional dan projek FYP.'],
    ['Object Pooling (Ringkas)','Data, Masa & Seni Bina','Kitar semula peluru sedia ada (SetActive false/true) daripada asyik mencipta dan memadam.',
      "GameObject AmbilPeluru() {\n  foreach (var p in kolam) if (!p.activeInHierarchy) { p.SetActive(true); return p; }\n  return Instantiate(prefab);\n}",
      'Menghilangkan sangkut (GC spike) pada telefon pintar semasa tembakan laju.','Unity 2021+ juga ada kelas terbina dalam UnityEngine.Pool.ObjectPool<T>.'],

    /* Godot 4 C# (5) */
    ['CharacterBody2D.MoveAndSlide()','Godot 4 C#','Gerakkan watak 2D di Godot 4 dengan pengesanan cerun, dinding dan lantai terbina dalam.',
      "public override void _PhysicsProcess(double delta) {\n  Vector2 v = Velocity;\n  if (!IsOnFloor()) v.Y += 980f * (float)delta;\n  v.X = Input.GetAxis(\"ui_left\", \"ui_right\") * 260f;\n  Velocity = v; MoveAndSlide();\n}",
      'Watak berjalan, jatuh dengan graviti dan meluncur kemas di lereng tanpa tersangkut.','Godot 4 ialah enjin sumber terbuka 100% percuma tanpa royalti.'],
    ['Signal & Pressed += (Butang Godot)','Godot 4 C#','Sambungkan butang UI Godot kepada kaedah C# menggunakan event Signal.',
      "public override void _Ready() {\n  var btn = GetNode<Button>(\"BtnMula\");\n  btn.Pressed += () => GetTree().ChangeSceneToFile(\"res://tahap1.tscn\");\n}",
      'Klik BtnMula terus menukar scene kepada tahap1.tscn.','Guna [Signal] untuk cipta isyarat tersuai bagi objek anda sendiri.'],
    ['PackedScene.Instantiate()','Godot 4 C#','Lahirkan musuh atau peluru baharu dalam Godot 4 dan tambah ke pokok scene.',
      "[Export] public PackedScene PeluruScene;\nvoid Tembak() {\n  var p = PeluruScene.Instantiate<Node2D>();\n  p.GlobalPosition = GlobalPosition;\n  GetTree().CurrentScene.AddChild(p);\n}",
      'Peluru muncul tepat di lokasi pemain sebagai anak dunia semasa.','[Export] membolehkan anda seret fail .tscn terus dalam Inspector Godot.'],
    ['Area2D.BodyEntered','Godot 4 C#','Kesan pemain masuk kawasan syiling, perangkap atau zon pencetus dialog.',
      "public override void _Ready() {\n  BodyEntered += (Node2D badan) => {\n    if (badan.IsInGroup(\"pemain\")) { QueueFree(); }\n  };\n}",
      'Objek dipadam selamat (QueueFree) sebaik sahaja pemain menyentuhnya.','QueueFree() lebih selamat daripada Free() kerana menunggu akhir frame.'],
    ['Tween (Animasi Kod Godot)','Godot 4 C#','Animasikan saiz butang, pudar UI atau gegaran dalam 2 baris C# tanpa Animator.',
      "var tw = CreateTween();\ntw.TweenProperty(this, \"scale\", new Vector2(1.25f, 1.25f), 0.12f);\ntw.TweenProperty(this, \"scale\", Vector2.One, 0.12f);",
      'Objek membesar anjal dan kembali ke saiz asal dalam 0.24 saat.','Sangat pantas untuk menambah "Game Juice" pada menu dan kad.']
  ];

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var list=$('#gmList');
  list.innerHTML=DATA.map(function(d){
    return '<article class="rc" data-c="'+esc(d[1])+'">'+
      '<h4><code>'+esc(d[0])+'</code><span class="rt">'+esc(d[1])+'</span></h4>'+
      '<p>'+esc(d[2])+'</p>'+
      '<pre class="cd">'+esc(d[3])+'</pre>'+
      '<div class="rk">Kesan dalam Game</div>'+
      '<pre class="ro">'+esc(d[4])+'</pre>'+
      '<p class="rm">💡 '+esc(d[5])+'</p>'+
    '</article>';
  }).join('');

  var q=$('#rfq'),cs=[].slice.call(document.querySelectorAll('#gmChips button')),cards=[].slice.call(list.querySelectorAll('.rc')),n=$('#rfn'),none=document.querySelector('.rf-none'),cat='';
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
    ['Kenapa pergerakan dalam Update() wajib didarab dengan Time.deltaTime?',['Supaya grafiknya lebih cerah','Supaya kelajuan sama pada semua kadar bingkai (60fps dan 144fps)','Supaya bunyi tidak pecah','Supaya skor berganda'],1,'Tanpa Time.deltaTime, komputer laju akan menggerakkan watak 2 hingga 3 kali lebih pantas.'],
    ['Apakah fungsi teknik "Hitstop" dalam Game Feel?',['Membekukan aksi seketika (~40ms) untuk memberi rasa impak pukulan','Menutup permainan secara automatik','Mengurangkan resolusi skrin','Memadam data simpanan'],0,'Jeda mikro semasa hentaman membuat serangan terasa berat dan memuaskan.'],
    ['Dalam Unity, di manakah kod fizik Rigidbody2D sebaiknya diletakkan?',['Awake()','FixedUpdate()','OnDestroy()','Start()'],1,'FixedUpdate() berjalan pada selang masa fizik tetap yang stabil.'],
    ['Dalam Godot 4 C#, kaedah manakah paling selamat untuk membuang objek selepas diambil?',['DeleteNow()','QueueFree()','StopNode()','HideAll()'],1,'QueueFree() menandakan nod untuk dipadam dengan selamat pada penghujung frame.']
  ],'kuiz');
})();
