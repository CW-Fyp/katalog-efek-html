(function(){var $=function(s){return document.querySelector(s)},k='',q='';
var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')};
var G=window.GLOSARI||[],LK={kod:'kod',web:'web',rekabentuk:'rekabentuk',perkakasan:'perkakasan'};
(function(){var d=$('#kd');if(!d||!G.length)return;var have=[].map.call(d.querySelectorAll('h3'),function(h){return norm(h.textContent)}).join(' | ');
var wb=function(a){var n=norm(a).replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');return new RegExp('(^|[^a-z0-9])'+n+'([^a-z0-9]|$)').test(have)};
G.forEach(function(t){if(t.a.some(wb))return;var e=document.createElement('div');e.className='it';e.dataset.k=LK[t.k]||'kod';e.id='g-'+t.s;
var h=document.createElement('h3');h.style.cssText='margin:0 0 4px;font-size:16px';h.textContent=t.n+(t.a.length>1?' ('+t.a.slice(1,3).join(', ')+')':'');
var p=document.createElement('p');p.textContent=t.m;var c=document.createElement('p');c.innerHTML='<small>Bayangkan:</small> ';c.appendChild(document.createTextNode(t.c));
e.appendChild(h);e.appendChild(p);e.appendChild(c);d.appendChild(e)});
var h2=document.querySelector('#s-1 h2');if(h2)h2.innerHTML=h2.innerHTML.replace(/\(\d+ istilah\)/,'('+d.children.length+' istilah)')})();
function f(){var n=0;[].forEach.call(document.querySelectorAll('#kd .it'),function(c){var ok=(!k||c.dataset.k===k)&&(!q||norm(c.textContent).indexOf(q)>-1);c.style.display=ok?'':'none';if(ok)n++});$('#kc').textContent=n+' istilah'}
$('#kq').oninput=function(){q=norm(this.value.trim());f()};
$('#kf').onclick=function(e){var b=e.target.closest('button');if(!b)return;k=b.dataset.k;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});f()};
f();if(location.hash.length>1){var t=document.getElementById(location.hash.slice(1));if(t){t.style.outline='3px solid #f97316';t.scrollIntoView({block:'center'})}}})();
