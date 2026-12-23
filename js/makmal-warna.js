(function(){
  var $=function(s){return document.querySelector(s)};
  function toast(msg){
    var old=document.querySelector('.wc-toast'); if(old)old.remove();
    var t=document.createElement('div'); t.className='wc-toast'; t.textContent=msg;
    document.body.appendChild(t); setTimeout(function(){t.remove()},1800);
  }
  function copyText(txt,msg){
    if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(function(){});
    toast(msg||'✓ Disalin: '+txt);
  }

  /* ===== Fungsi Matematik Warna (sRGB, Luminance, HSL, OKLCH) ===== */
  function hexToRgb(hex){
    hex=String(hex||'').replace('#','').trim();
    if(hex.length===3)hex=hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
    if(!/^[0-9a-fA-F]{6}$/.test(hex))return null;
    return [parseInt(hex.slice(0,2),16),parseInt(hex.slice(2,4),16),parseInt(hex.slice(4,6),16)];
  }
  function rgbToHex(r,g,b){
    return '#'+[r,g,b].map(function(v){return Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')}).join('');
  }
  function srgbLin(c){var v=c/255; return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4)}
  function lum(rgb){return 0.2126*srgbLin(rgb[0])+0.7152*srgbLin(rgb[1])+0.0722*srgbLin(rgb[2])}
  function contrast(a,b){var l1=lum(a),l2=lum(b); return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}
  function bestInk(rgb){return contrast(rgb,[15,23,42])>=contrast(rgb,[255,255,255])?'#0f172a':'#ffffff'}
  function rgbToHsl(r,g,b){
    r/=255;g/=255;b/=255;
    var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2,d=mx-mn;
    if(d!==0){
      s=l>0.5?d/(2-mx-mn):d/(mx+mn);
      if(mx===r)h=((g-b)/d+(g<b?6:0));
      else if(mx===g)h=((b-r)/d+2);
      else h=((r-g)/d+4);
      h*=60;
    }
    return [Math.round(h),Math.round(s*100),Math.round(l*100)];
  }
  function hslToRgb(h,s,l){
    h=((h%360)+360)%360; s/=100; l/=100;
    var c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2, r=0,g=0,b=0;
    if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}
    return [Math.round((r+m)*255),Math.round((g+m)*255),Math.round((b+m)*255)];
  }
  function rgbToOklch(rgb){
    var r=srgbLin(rgb[0]),g=srgbLin(rgb[1]),b=srgbLin(rgb[2]);
    var l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b);
    var m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b);
    var s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);
    var L=0.2104542553*l+0.7936177850*m-0.0040720468*s;
    var A=1.9779984951*l-2.4285922050*m+0.4505937099*s;
    var B=0.0259040371*l+0.7827717662*m-0.8086757660*s;
    var C=Math.sqrt(A*A+B*B);
    var H=(Math.atan2(B,A)*180/Math.PI+360)%360;
    return 'oklch('+(L*100).toFixed(1)+'% '+C.toFixed(3)+' '+(C<0.005?0:H).toFixed(0)+')';
  }
  function mixRgb(a,b,t){
    return [Math.round(a[0]+(b[0]-a[0])*t),Math.round(a[1]+(b[1]-a[1])*t),Math.round(a[2]+(b[2]-a[2])*t)];
  }
  /* Simulasi buta warna (matriks Viénot/Machado ringkas) */
  var CB_MAT={
    'Protanopia (Kurang Merah)':[[0.567,0.433,0],[0.558,0.442,0],[0,0.242,0.758]],
    'Deuteranopia (Kurang Hijau)':[[0.625,0.375,0],[0.7,0.3,0],[0,0.3,0.7]],
    'Tritanopia (Kurang Biru)':[[0.95,0.05,0],[0,0.433,0.567],[0,0.475,0.525]],
    'Achromatopsia (Monokrom)':[[0.299,0.587,0.114],[0.299,0.587,0.114],[0.299,0.587,0.114]]
  };
  function simCb(rgb,mat){
    return rgbToHex(
      mat[0][0]*rgb[0]+mat[0][1]*rgb[1]+mat[0][2]*rgb[2],
      mat[1][0]*rgb[0]+mat[1][1]*rgb[1]+mat[1][2]*rgb[2],
      mat[2][0]*rgb[0]+mat[2][1]*rgb[1]+mat[2][2]*rgb[2]
    );
  }

  /* ===== 1. Penyemak Kontras WCAG ===== */
  function updateContrast(){
    var fg=hexToRgb($('#fgHex').value), bg=hexToRgb($('#bgHex').value);
    if(!fg||!bg)return;
    var fh=rgbToHex(fg[0],fg[1],fg[2]), bh=rgbToHex(bg[0],bg[1],bg[2]);
    $('#fgCol').value=fh; $('#bgCol').value=bh;
    var r=contrast(fg,bg);
    $('#wcPrev').style.color=fh;
    $('#wcPrev').style.background=bh;
    $('#wcRatioOut').textContent='Nisbah Kontras: '+r.toFixed(2)+' : 1  |  Teks '+fh+' atas Latar '+bh;
    var checks=[
      ['Teks Biasa AA (≥4.5:1)',r>=4.5],
      ['Teks Besar AA (≥3.0:1)',r>=3.0],
      ['Sempadan / Ikon UI (≥3.0:1)',r>=3.0],
      ['Teks Biasa AAA (≥7.0:1)',r>=7.0]
    ];
    $('#wcBadges').innerHTML=checks.map(function(c){
      return '<div class="wc-b '+(c[1]?'ok':'no')+'">'+(c[1]?'✓ LULUS':'✗ GAGAL')+'<br><small>'+c[0]+'</small></div>';
    }).join('');
  }
  $('#fgCol').addEventListener('input',function(){$('#fgHex').value=this.value;updateContrast()});
  $('#bgCol').addEventListener('input',function(){$('#bgHex').value=this.value;updateContrast()});
  $('#fgHex').addEventListener('input',updateContrast);
  $('#bgHex').addEventListener('input',updateContrast);
  $('#wcSwap').addEventListener('click',function(){
    var a=$('#fgHex').value; $('#fgHex').value=$('#bgHex').value; $('#bgHex').value=a; updateContrast();
  });
  $('#wcFix').addEventListener('click',function(){
    var fg=hexToRgb($('#fgHex').value), bg=hexToRgb($('#bgHex').value);
    if(!fg||!bg)return;
    var target=lum(bg)>0.5?[0,0,0]:[255,255,255];
    for(var i=0;i<=100;i++){
      var m=mixRgb(fg,target,i/100);
      if(contrast(m,bg)>=4.6){$('#fgHex').value=rgbToHex(m[0],m[1],m[2]);updateContrast();toast('✓ Warna teks dilaras ke ≥4.5:1');return;}
    }
  });
  updateContrast();

  /* ===== 2. Penjana Palet, Skala 50-950 & Buta Warna ===== */
  function updatePalette(){
    var rgb=hexToRgb($('#palHex').value); if(!rgb)return;
    var hex=rgbToHex(rgb[0],rgb[1],rgb[2]); $('#palCol').value=hex;
    var hsl=rgbToHsl(rgb[0],rgb[1],rgb[2]);
    var mode=$('#palMode').value;
    var offsets={comp:[0,180],analog:[-30,0,30,60],triad:[0,120,240],split:[0,150,210],tetrad:[0,90,180,270]}[mode]||[0,180];
    var harm=offsets.map(function(o){
      var c=hslToRgb(hsl[0]+o,hsl[1],hsl[2]);
      return rgbToHex(c[0],c[1],c[2]);
    });
    $('#harmRow').innerHTML=harm.map(function(h,i){
      var cr=hexToRgb(h), ink=bestInk(cr);
      return '<button type="button" class="sw" data-hex="'+h+'" style="background:'+h+';color:'+(+cw>+cb?'#fff':'#000')+'">'+h.toUpperCase()+'<small>'+(i===0?'Utama':'Harmoni '+(i+1))+'</small></button>';
    }).join('');

    /* Skala 50..950 */
    var steps=[
      ['50',0.90,[255,255,255]],['100',0.78,[255,255,255]],['200',0.60,[255,255,255]],
      ['300',0.40,[255,255,255]],['400',0.20,[255,255,255]],['500',0,[255,255,255]],
      ['600',0.16,[0,0,0]],['700',0.32,[0,0,0]],['800',0.50,[0,0,0]],['900',0.68,[0,0,0]],['950',0.80,[0,0,0]]
    ];
    var scaleHex=[];
    $('#scaleRow').innerHTML=steps.map(function(st){
      var m=mixRgb(rgb,st[2],st[1]), mh=rgbToHex(m[0],m[1],m[2]), ink=bestInk(m);
      scaleHex.push([st[0],mh]);
      return '<button type="button" class="sw" data-hex="'+mh+'" style="background:'+mh+';color:'+(+cw>+cb?'#fff':'#000')+'">'+st[0]+'<small>'+mh+'</small></button>';
    }).join('');

    /* Bandingan gradien sRGB vs OKLAB */
    var endHex=harm[1]||'#f97316';
    $('#gLbl1').textContent=hex+' → '+endHex;
    $('#gLbl2').textContent=hex+' → '+endHex+' (in oklab)';
    $('#gradSrgb').style.background='linear-gradient(to right, '+hex+', '+endHex+')';
    $('#gradOklab').style.background='linear-gradient(to right var(--in-oklab), '+hex+', '+endHex+')';

    /* Token CSS :root */
    var cssLines=[':root {','  --brand: '+hex+';','  --brand-soft: color-mix(in oklab, var(--brand) 16%, white);','  --brand-deep: color-mix(in oklab, var(--brand) 72%, black);'];
    scaleHex.forEach(function(s){cssLines.push('  --brand-'+s[0]+': '+s[1]+';')});
    harm.slice(1).forEach(function(h,i){cssLines.push('  --accent-'+(i+1)+': '+h+';')});
    cssLines.push('}');
    $('#palCss').textContent=cssLines.join('\n');

    /* Simulator buta warna */
    var sampleCols=harm.concat([scaleHex[1][1],scaleHex[8][1]]).slice(0,5);
    var cbHtml='<div class="cb-card"><b>Penglihatan Biasa (Asal)</b><div class="cb-strip">'+sampleCols.map(function(c){return '<span style="background:'+c+'" title="'+c+'"></span>'}).join('')+'</div></div>';
    Object.keys(CB_MAT).forEach(function(k){
      cbHtml+='<div class="cb-card"><b>'+k+'</b><div class="cb-strip">'+sampleCols.map(function(c){var s=simCb(hexToRgb(c),CB_MAT[k]);return '<span style="background:'+s+'" title="'+c+' -> '+s+'"></span>'}).join('')+'</div></div>';
    });
    $('#cbGrid').innerHTML=cbHtml;
  }
  $('#palCol').addEventListener('input',function(){$('#palHex').value=this.value;updatePalette()});
  $('#palHex').addEventListener('input',updatePalette);
  $('#palMode').addEventListener('change',updatePalette);
  document.addEventListener('click',function(e){
    var sw=e.target.closest('.sw[data-hex]');
    if(sw)copyText(sw.dataset.hex,'✓ Kod warna disalin: '+sw.dataset.hex);
  });
  $('#copyCss').addEventListener('click',function(){
    copyText($('#palCss').textContent,'✓ Token :root CSS disalin!');
    var b=$('#cssCopied'); b.style.display='inline-block'; setTimeout(function(){b.style.display='none'},1800);
  });
  updatePalette();

  /* ===== 3. Semua 148 Warna Bernama Rasmi HTML/CSS ===== */
  var HTML148=[
    ['AliceBlue','#F0F8FF','Neutral'],['AntiqueWhite','#FAEBD7','Neutral'],['Aqua','#00FFFF','Biru'],['Aquamarine','#7FFFD4','Hijau'],
    ['Azure','#F0FFFF','Neutral'],['Beige','#F5F5DC','Neutral'],['Bisque','#FFE4C4','Perang'],['Black','#000000','Neutral'],
    ['BlanchedAlmond','#FFEBCD','Perang'],['Blue','#0000FF','Biru'],['BlueViolet','#8A2BE2','Ungu'],['Brown','#A52A2A','Perang'],
    ['BurlyWood','#DEB887','Perang'],['CadetBlue','#5F9EA0','Biru'],['Chartreuse','#7FFF00','Hijau'],['Chocolate','#D2691E','Perang'],
    ['Coral','#FF7F50','Jingga'],['CornflowerBlue','#6495ED','Biru'],['Cornsilk','#FFF8DC','Perang'],['Crimson','#DC143C','Merah'],
    ['Cyan','#00FFFF','Biru'],['DarkBlue','#00008B','Biru'],['DarkCyan','#008B8B','Hijau'],['DarkGoldenRod','#B8860B','Perang'],
    ['DarkGray','#A9A9A9','Neutral'],['DarkGreen','#006400','Hijau'],['DarkGrey','#A9A9A9','Neutral'],['DarkKhaki','#BDB76B','Jingga'],
    ['DarkMagenta','#8B008B','Ungu'],['DarkOliveGreen','#556B2F','Hijau'],['DarkOrange','#FF8C00','Jingga'],['DarkOrchid','#9932CC','Ungu'],
    ['DarkRed','#8B0000','Merah'],['DarkSalmon','#E9967A','Merah'],['DarkSeaGreen','#8FBC8F','Hijau'],['DarkSlateBlue','#483D8B','Ungu'],
    ['DarkSlateGray','#2F4F4F','Neutral'],['DarkSlateGrey','#2F4F4F','Neutral'],['DarkTurquoise','#00CED1','Biru'],['DarkViolet','#9400D3','Ungu'],
    ['DeepPink','#FF1493','Merah'],['DeepSkyBlue','#00BFFF','Biru'],['DimGray','#696969','Neutral'],['DimGrey','#696969','Neutral'],
    ['DodgerBlue','#1E90FF','Biru'],['FireBrick','#B22222','Merah'],['FloralWhite','#FFFAF0','Neutral'],['ForestGreen','#228B22','Hijau'],
    ['Fuchsia','#FF00FF','Ungu'],['Gainsboro','#DCDCDC','Neutral'],['GhostWhite','#F8F8FF','Neutral'],['Gold','#FFD700','Jingga'],
    ['GoldenRod','#DAA520','Perang'],['Gray','#808080','Neutral'],['Green','#008000','Hijau'],['GreenYellow','#ADFF2F','Hijau'],
    ['Grey','#808080','Neutral'],['HoneyDew','#F0FFF0','Neutral'],['HotPink','#FF69B4','Merah'],['IndianRed','#CD5C5C','Merah'],
    ['Indigo','#4B0082','Ungu'],['Ivory','#FFFFF0','Neutral'],['Khaki','#F0E68C','Jingga'],['Lavender','#E6E6FA','Ungu'],
    ['LavenderBlush','#FFF0F5','Neutral'],['LawnGreen','#7CFC00','Hijau'],['LemonChiffon','#FFFACD','Jingga'],['LightBlue','#ADD8E6','Biru'],
    ['LightCoral','#F08080','Merah'],['LightCyan','#E0FFFF','Biru'],['LightGoldenRodYellow','#FAFAD2','Jingga'],['LightGray','#D3D3D3','Neutral'],
    ['LightGreen','#90EE90','Hijau'],['LightGrey','#D3D3D3','Neutral'],['LightPink','#FFB6C1','Merah'],['LightSalmon','#FFA07A','Jingga'],
    ['LightSeaGreen','#20B2AA','Hijau'],['LightSkyBlue','#87CEFA','Biru'],['LightSlateGray','#778899','Neutral'],['LightSlateGrey','#778899','Neutral'],
    ['LightSteelBlue','#B0C4DE','Biru'],['LightYellow','#FFFFE0','Jingga'],['Lime','#00FF00','Hijau'],['LimeGreen','#32CD32','Hijau'],
    ['Linen','#FAF0E6','Neutral'],['Magenta','#FF00FF','Ungu'],['Maroon','#800000','Perang'],['MediumAquaMarine','#66CDAA','Hijau'],
    ['MediumBlue','#0000CD','Biru'],['MediumOrchid','#BA55D3','Ungu'],['MediumPurple','#9370DB','Ungu'],['MediumSeaGreen','#3CB371','Hijau'],
    ['MediumSlateBlue','#7B68EE','Ungu'],['MediumSpringGreen','#00FA9A','Hijau'],['MediumTurquoise','#48D1CC','Biru'],['MediumVioletRed','#C71585','Merah'],
    ['MidnightBlue','#191970','Biru'],['MintCream','#F5FFFA','Neutral'],['MistyRose','#FFE4E1','Neutral'],['Moccasin','#FFE4B5','Jingga'],
    ['NavajoWhite','#FFDEAD','Perang'],['Navy','#000080','Biru'],['OldLace','#FDF5E6','Neutral'],['Olive','#808000','Hijau'],
    ['OliveDrab','#6B8E23','Hijau'],['Orange','#FFA500','Jingga'],['OrangeRed','#FF4500','Jingga'],['Orchid','#DA70D6','Ungu'],
    ['PaleGoldenRod','#EEE8AA','Jingga'],['PaleGreen','#98FB98','Hijau'],['PaleTurquoise','#AFEEEE','Biru'],['PaleVioletRed','#DB7093','Merah'],
    ['PapayaWhip','#FFEFD5','Jingga'],['PeachPuff','#FFDAB9','Jingga'],['Peru','#CD853F','Perang'],['Pink','#FFC0CB','Merah'],
    ['Plum','#DDA0DD','Ungu'],['PowderBlue','#B0E0E6','Biru'],['Purple','#800080','Ungu'],['RebeccaPurple','#663399','Ungu'],
    ['Red','#FF0000','Merah'],['RosyBrown','#BC8F8F','Perang'],['RoyalBlue','#4169E1','Biru'],['SaddleBrown','#8B4513','Perang'],
    ['Salmon','#FA8072','Merah'],['SandyBrown','#F4A460','Perang'],['SeaGreen','#2E8B57','Hijau'],['SeaShell','#FFF5EE','Neutral'],
    ['Sienna','#A0522D','Perang'],['Silver','#C0C0C0','Neutral'],['SkyBlue','#87CEEB','Biru'],['SlateBlue','#6A5ACD','Ungu'],
    ['SlateGray','#708090','Neutral'],['SlateGrey','#708090','Neutral'],['Snow','#FFFAFA','Neutral'],['SpringGreen','#00FF7F','Hijau'],
    ['SteelBlue','#4682B4','Biru'],['Tan','#D2B48C','Perang'],['Teal','#008080','Hijau'],['Thistle','#D8BFD8','Ungu'],
    ['Tomato','#FF6347','Jingga'],['Turquoise','#40E0D0','Biru'],['Violet','#EE82EE','Ungu'],['Wheat','#F5DEB3','Perang'],
    ['White','#FFFFFF','Neutral'],['WhiteSmoke','#F5F5F5','Neutral'],['Yellow','#FFFF00','Jingga'],['YellowGreen','#9ACD32','Hijau']
  ];

  var grid=$('#htmlColors'), fam='';
  function render148(){
    var q=($('#colQ').value||'').toLowerCase().trim();
    var items=HTML148.filter(function(c){
      return (!fam||c[2]===fam)&&(!q||c[0].toLowerCase().indexOf(q)>-1||c[1].toLowerCase().indexOf(q)>-1);
    });
    $('#colN').textContent=items.length+' / '+HTML148.length;
    $('#colNone').style.display=items.length?'none':'block';
    grid.innerHTML=items.map(function(c){
      var rgb=hexToRgb(c[1]), ink=bestInk(rgb);
      var cw=contrast(rgb,[255,255,255]).toFixed(1), cb=contrast(rgb,[0,0,0]).toFixed(1);
      return '<button type="button" class="hc" data-hex="'+c[1]+'" data-name="'+c[0]+'">'+
        '<div class="hc-top" style="background:'+c[1]+';color:'+(+cw>+cb?'#fff':'#000')+'"><span>'+c[1]+'</span><span>W:'+cw+' B:'+cb+'</span></div>'+
        '<div class="hc-bot"><b>'+c[0]+'</b><small>'+rgbToOklch(rgb)+'</small></div>'+
      '</button>';
    }).join('');
  }
  grid.addEventListener('click',function(e){
    var c=e.target.closest('.hc[data-hex]');
    if(!c)return;
    $('#palHex').value=c.dataset.hex; updatePalette();
    copyText(c.dataset.hex,'✓ '+c.dataset.name+' ('+c.dataset.hex+') disalin & dimuat ke penjana palet');
  });
  $('#colQ').addEventListener('input',render148);
  document.querySelectorAll('#colFam button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('#colFam button').forEach(function(x){x.classList.remove('on')});
      b.classList.add('on'); fam=b.dataset.f; render148();
    });
  });
  render148();

  BL.quiz($('#qz'),[
    ['Berapakah nisbah kontras minimum WCAG 2.2 AA untuk teks perenggan biasa?',['2.0 : 1','3.0 : 1','4.5 : 1','10.0 : 1'],2,'Teks biasa memerlukan sekurang-kurangnya 4.5:1; teks besar dan sempadan UI memerlukan 3.0:1.'],
    ['Mengapa tidak boleh menggunakan warna merah/hijau semata-mata untuk status ralat?',['Warna merah lambat dimuat','Pengguna buta warna atau mod kontras tinggi tidak dapat membezakannya tanpa ikon/teks','Pelayar mengharamkan warna merah','Ia menaikkan saiz fail HTML'],1,'Prinsip WCAG 1.4.1 mewajibkan gandingan ikon atau label teks selain warna.'],
    ['Ruang warna apakah yang disyorkan dalam color-mix() apabila mencampur warna dengan putih atau hitam?',['in oklab','in srgb-linear sahaja','in cmyk','in hex'],0,'in oklab mengekalkan rona tepat tanpa anjakan warna merah jambu pada warna rendah tepu.'],
    ['Berapakah bilangan warna bernama rasmi dalam piawaian CSS moden?',['16 warna','64 warna','148 warna','512 warna'],2,'Piawaian CSS Color Module menyenaraikan tepat 148 nama warna rasmi termasuk RebeccaPurple.']
  ],'kuiz');
})();
