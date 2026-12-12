(function(){var $=function(s){return document.querySelector(s)},k='',q='';
var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')};
function f(){var n=0;[].forEach.call(document.querySelectorAll('#kd .it'),function(c){var ok=(!k||c.dataset.k===k)&&(!q||norm(c.textContent).indexOf(q)>-1);c.style.display=ok?'':'none';if(ok)n++});$('#kc').textContent=n+' istilah'}
$('#kq').oninput=function(){q=norm(this.value.trim());f()};
$('#kf').onclick=function(e){var b=e.target.closest('button');if(!b)return;k=b.dataset.k;[].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});f()};
if(location.hash){var t=document.querySelector(location.hash);if(t){t.style.outline='3px solid #f97316';t.scrollIntoView({block:'center'})}}})();
