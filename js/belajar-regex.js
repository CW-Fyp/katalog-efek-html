(function(){var $=function(s){return document.querySelector(s)};

var P=$('#rp'),T=$('#rt'),F=$('#rf'),O=$('#ro'),S=$('#rs');
function run(){O.textContent='';S.textContent='';S.className='';var p=P.value;if(!p){S.textContent='Taip corak di atas.';T.dataset.n=0;return}
var fl=F.value.replace(/[^gimsu]/g,'');if(fl.indexOf('g')<0)fl+='g';var re;try{re=new RegExp(p,fl)}catch(e){S.textContent='Ralat corak: '+e.message;S.className='bad';return}
var txt=T.value.slice(0,2000),m,i=0,last=0,n=0,list=[];
while((m=re.exec(txt))!==null&&n<500){if(m[0]===''){re.lastIndex++;continue}n++;O.appendChild(document.createTextNode(txt.slice(last,m.index)));var mk=document.createElement('mark');mk.textContent=m[0];O.appendChild(mk);last=m.index+m[0].length;list.push(m)}
O.appendChild(document.createTextNode(txt.slice(last)));
S.textContent=n?n+' padanan ditemui':'Tiada padanan';S.className=n?'ok':'bad';
var g=$('#rg');g.textContent='';list.slice(0,8).forEach(function(m,k){var d=document.createElement('div');d.textContent='#'+(k+1)+' "'+m[0]+'"'+(m.length>1?'  kumpulan: '+m.slice(1).map(function(x){return x===undefined?'(tiada)':'"'+x+'"'}).join(', '):'');g.appendChild(d)})}
[P,T,F].forEach(function(e){e.oninput=run});
var EX=[['E-mel','[\\w.+-]+@[\\w-]+\\.[\\w.-]+','Hubungi aina@contoh.com atau budi.santoso@syarikat.my untuk maklumat.','g'],['No. telefon Malaysia','\\b01\\d-?\\d{7,8}\\b','Hubungi 012-3456789 atau 0198765432 atau 03-12345678.','g'],['Tarikh DD/MM/YYYY','\\b(\\d{2})/(\\d{2})/(\\d{4})\\b','Majlis pada 25/12/2026 dan 01/01/2027, bukan 5/6/26.','g'],['Warna hex','#(?:[0-9a-f]{3}){1,2}\\b','Guna #0f766e, #fff dan #ff7a1a tetapi bukan #xyz.','gi'],['URL','https?:\\/\\/[^\\s]+','Lawati https://contoh.com/belajar dan http://ujian.my hari ini.','g'],['Nombor harga','RM\\s?\\d+(?:\\.\\d{2})?','Harga RM12.50, RM 99 dan RM3.','g'],['Kata laluan kuat','^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$','Abcdef12','g']];
var ex=$('#rx');EX.forEach(function(e){var b=document.createElement('button');b.type='button';b.className='btn';b.textContent=e[0];b.onclick=function(){P.value=e[1];T.value=e[2];F.value=e[3];run()};ex.appendChild(b)});
EX[0] && (P.value=EX[0][1],T.value=EX[0][2],F.value=EX[0][3]);run();

BL.quiz($('#qz'),[["Simbol apakah untuk satu digit?", ["\\w", "\\d", "\\s", "\\b"], 1, "\\d = digit 0-9."], ["Apa beza + dan *?", ["Tiada beza", "+ minimum satu, * boleh sifar", "* minimum satu, + boleh sifar", "+ untuk huruf sahaja"], 1, "+ bermaksud satu atau lebih; * sifar atau lebih."], ["Bagaimana padankan titik sebenar?", [".", "\\.", "[.]]", "dot"], 1, "Escape dengan \\. kerana . bermaksud mana-mana aksara."], ["Apa fungsi tanda ? selepas .*", ["Padam padanan", "Jadikan malas (ambil sedikit)", "Jadikan wajib", "Tiada fungsi"], 1, ".*? mengambil padanan sependek mungkin."], ["Untuk apa kurungan ( ) digunakan?", ["Komen", "Mengumpul bahagian padanan", "Menghentikan program", "Menukar bendera"], 1, "Kurungan mencipta kumpulan tangkapan."]],'kuiz')})();
