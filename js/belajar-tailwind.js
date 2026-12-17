(function(){var $=function(s){return document.querySelector(s)};
var C={teal:{50:'#f0fdfa',100:'#ccfbf1',200:'#99f6e4',500:'#14b8a6',600:'#0d9488',700:'#0f766e',800:'#115e59',900:'#134e4a'},red:{500:'#ef4444',600:'#dc2626',700:'#b91c1c'},orange:{500:'#f97316',600:'#ea580c'},zinc:{100:'#f4f4f5',200:'#e4e4e7',500:'#71717a',800:'#27272a',900:'#18181b'},blue:{500:'#3b82f6',600:'#2563eb',700:'#1d4ed8'},green:{500:'#22c55e',600:'#16a34a'},yellow:{400:'#facc15',500:'#eab308'},pink:{500:'#ec4899'},violet:{500:'#8b5cf6',600:'#7c3aed'}};
var SP=function(n){return n==='px'?'1px':(+n*.25)+'rem'};
var RD={none:'0',sm:'.125rem',md:'.375rem',lg:'.5rem',xl:'.75rem','2xl':'1rem','3xl':'1.5rem',full:'9999px',DEFAULT:'.25rem'};
var FS={xs:['.75rem','1rem'],sm:['.875rem','1.25rem'],base:['1rem','1.5rem'],lg:['1.125rem','1.75rem'],xl:['1.25rem','1.75rem'],'2xl':['1.5rem','2rem'],'3xl':['1.875rem','2.25rem'],'4xl':['2.25rem','2.5rem']};
var FW={thin:100,light:300,normal:400,medium:500,semibold:600,bold:700,extrabold:800,black:900};
var SH={sm:'0 1px 2px 0 rgb(0 0 0/.05)',DEFAULT:'0 1px 3px 0 rgb(0 0 0/.1),0 1px 2px -1px rgb(0 0 0/.1)',md:'0 4px 6px -1px rgb(0 0 0/.1),0 2px 4px -2px rgb(0 0 0/.1)',lg:'0 10px 15px -3px rgb(0 0 0/.1),0 4px 6px -4px rgb(0 0 0/.1)',xl:'0 20px 25px -5px rgb(0 0 0/.1),0 8px 10px -6px rgb(0 0 0/.1)','2xl':'0 25px 50px -12px rgb(0 0 0/.25)',none:'none'};
function col(n){if(n==='white')return '#fff';if(n==='black')return '#000';if(n==='transparent')return 'transparent';var m=n.match(/^([a-z]+)-(\d+)$/);return m&&C[m[1]]&&C[m[1]][m[2]]||null}
function tr(c){var m,v;
if(m=c.match(/^(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml)-(\d+(?:\.\d+)?|px)$/)){v=SP(m[2]);var P=m[1][0]==='p'?'padding':'margin',s=m[1].slice(1);var o={'':[P],x:[P+'-left',P+'-right'],y:[P+'-top',P+'-bottom'],t:[P+'-top'],r:[P+'-right'],b:[P+'-bottom'],l:[P+'-left']}[s];return o.map(function(k){return k+':'+v})}
if(m=c.match(/^gap-(\d+(?:\.\d+)?)$/))return['gap:'+SP(m[1])];
if(m=c.match(/^(w|h)-(\d+(?:\.\d+)?|full|screen|auto)$/)){var k=m[1]==='w'?'width':'height',x=m[2];return[k+':'+(x==='full'?'100%':x==='screen'?(m[1]==='w'?'100vw':'100vh'):x==='auto'?'auto':SP(x))]}
if(m=c.match(/^bg-(.+)$/)){v=col(m[1]);if(v)return['background-color:'+v]}
if(m=c.match(/^text-(.+)$/)){if(FS[m[1]])return['font-size:'+FS[m[1]][0],'line-height:'+FS[m[1]][1]];if(['left','center','right'].indexOf(m[1])>=0)return['text-align:'+m[1]];v=col(m[1]);if(v)return['color:'+v]}
if(m=c.match(/^font-(.+)$/)){if(FW[m[1]])return['font-weight:'+FW[m[1]]];if(m[1]==='mono')return['font-family:ui-monospace,monospace'];if(m[1]==='serif')return['font-family:ui-serif,Georgia,serif']}
if(m=c.match(/^rounded(?:-(.+))?$/)){v=RD[m[1]||'DEFAULT'];if(v)return['border-radius:'+v]}
if(m=c.match(/^shadow(?:-(.+))?$/)){v=SH[m[1]||'DEFAULT'];if(v)return['box-shadow:'+v]}
if(c==='border')return['border-width:1px'];if(m=c.match(/^border-(\d)$/))return['border-width:'+m[1]+'px'];
if(m=c.match(/^border-(.+)$/)){v=col(m[1]);if(v)return['border-color:'+v]}
if(c==='flex')return['display:flex'];if(c==='grid')return['display:grid'];if(c==='hidden')return['display:none'];if(c==='block')return['display:block'];if(c==='inline-block')return['display:inline-block'];
if(c==='items-center')return['align-items:center'];if(c==='justify-center')return['justify-content:center'];if(c==='justify-between')return['justify-content:space-between'];if(c==='flex-col')return['flex-direction:column'];
if(c==='uppercase')return['text-transform:uppercase'];if(c==='italic')return['font-style:italic'];if(c==='underline')return['text-decoration-line:underline'];
if(m=c.match(/^opacity-(\d+)$/))return['opacity:'+(m[1]/100)];
if(m=c.match(/^grid-cols-(\d+)$/))return['grid-template-columns:repeat('+m[1]+',minmax(0,1fr))'];
if(c==='mx-auto')return['margin-left:auto','margin-right:auto'];
if(m=c.match(/^max-w-(xs|sm|md|lg|xl)$/))return['max-width:'+{xs:'20rem',sm:'24rem',md:'28rem',lg:'32rem',xl:'36rem'}[m[1]]];
return null}
function run(){var cl=$('#tw-i').value.split(/\s+/).filter(Boolean),css=[],un=[];cl.forEach(function(c){var r=tr(c);if(r){css.push('/* '+c+' */');r.forEach(function(d){css.push(d+';')})}else un.push(c)});
$('#tw-o').textContent=css.join('\n')||'(tiada kelas dikenali)';$('#tw-u').textContent=un.length?'Tidak dikenali dalam penterjemah mini ini: '+un.join(', ')+' (Tailwind sebenar menyokong lebih banyak).':'';
var x=$('#tw-x');x.removeAttribute('style');x.style.cssText=css.filter(function(l){return l[0]!=='/'}).join('');x.textContent='Pratonton'}
$('#tw-i').oninput=run;run();
function rs(){var w=+$('#rw').value;$('#rwv').textContent=w+'px';$('#rg').style.width=w+'px';var c=w>=1024?4:w>=640?2:1;$('#rgi').style.gridTemplateColumns='repeat('+c+',minmax(0,1fr))';$('#rgi').innerHTML='<i>1</i><i>2</i><i>3</i><i>4</i>';$('#ro').textContent='lebar '+w+'px → '+(w>=1024?'lg: grid-cols-4':w>=640?'sm: grid-cols-2':'asas: grid-cols-1')}
$('#rw').oninput=rs;rs();
BL.quiz($('#qz'),[["Tailwind ialah?",["Bahasa pengaturcaraan","Rangka kerja CSS utiliti-dahulu","Pangkalan data","Pelayan web"],1,"Anda gabungkan kelas kecil terus dalam HTML."],["p-4 bersamaan dengan?",["padding 4px","padding 1rem (16px)","margin 4px","border 4px"],1,"4 × 0.25rem = 1rem."],["Awalan md: bermaksud?",["Mod gelap","Terpakai pada skrin lebar 768px ke atas","Hanya mudah alih","Bila ditudingi"],1,"md ialah titik henti 768px."],["Pendekatan Tailwind terhadap responsif?",["Desktop dahulu","Mudah alih dahulu, awalan untuk skrin besar","Tiada responsif","Hanya JavaScript"],1,"Tanpa awalan = telefon; awalan menambah untuk skrin lebih besar."],["Kelemahan biasa Tailwind?",["CSS akhir sangat besar","HTML menjadi panjang","Tidak boleh guna dengan React","Tiada mod gelap"],1,"Kelas banyak dalam HTML; komponen membantu."]],'kuiz')})();
