/* ===== Rangka kerja laman penuh (satu fail, tiada library) ===== */
(()=>{
'use strict';
const A=window.APP;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const fmt=n=>'RM '+Number(n||0).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2});
const LK=A.key+'-db-v1',SK=A.key+'-sesi-v1';
const mem={};const ls={get(k){try{return localStorage.getItem(k)}catch(e){return mem[k]||null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}},del(k){try{localStorage.removeItem(k)}catch(e){delete mem[k]}}};
let db;
const SH=(()=>{const P=[];for(let n=2;P.length<64;n++)if(P.every(p=>n%p))P.push(n);const fr=x=>(x-Math.floor(x))*4294967296|0;return{k:P.map(p=>fr(Math.cbrt(p))),h:P.slice(0,8).map(p=>fr(Math.sqrt(p)))}})();
const sha=m=>{const r=(n,x)=>x>>>n|x<<32-n,k=SH.k;let h=SH.h.slice();
 const b=[...new TextEncoder().encode(m)],l=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
 for(let o=0;o<b.length;o+=64){const w=[];for(let i=0;i<16;i++)w[i]=b[o+4*i]<<24|b[o+4*i+1]<<16|b[o+4*i+2]<<8|b[o+4*i+3];
  for(let i=16;i<64;i++){const s0=r(7,w[i-15])^r(18,w[i-15])^w[i-15]>>>3,s1=r(17,w[i-2])^r(19,w[i-2])^w[i-2]>>>10;w[i]=w[i-16]+s0+w[i-7]+s1|0}
  let[a,c,d,e,f,g,hh,j]=h;
  for(let i=0;i<64;i++){const S1=r(6,f)^r(11,f)^r(25,f),ch=f&g^~f&hh,t1=j+S1+ch+k[i]+w[i]|0,S0=r(2,a)^r(13,a)^r(22,a),mj=a&c^a&d^c&d,t2=S0+mj|0;j=hh;hh=g;g=f;f=e+t1|0;e=d;d=c;c=a;a=t1+t2|0}
  h=[h[0]+a|0,h[1]+c|0,h[2]+d|0,h[3]+e|0,h[4]+f|0,h[5]+g|0,h[6]+hh|0,h[7]+j|0]}
 return h.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')};
const old=p=>'d'+btoa(unescape(encodeURIComponent(p))).slice(0,14);
/* demo sahaja: SHA-256 + garam ikut tapak; pelayan sebenar guna password_hash()/bcrypt */
const hash=p=>'s$'+sha(A.key+'|'+p);
function baseUsers(){return[{id:'u1',nama:'Pentadbir Demo',email:'admin@contoh.my',pass:hash('admin123'),role:'admin',tel:'012-000 0001'},{id:'u2',nama:'Aina Demo',email:'aina@contoh.my',pass:hash('demo123'),role:'user',tel:'012-000 0002'}]}
function load(){try{db=JSON.parse(ls.get(LK))}catch(e){db=null}if(!db||typeof db!=='object'){db=A.seed();db.users=baseUsers();save()}}
function save(){ls.set(LK,JSON.stringify(db))}
const me=()=>{const id=ls.get(SK);return id?db.users.find(u=>u.id===id)||null:null};
function toast(m){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function dlg(title,body,onSub,okText){const d=document.createElement('dialog');d.innerHTML=`<form method="dialog" id="dlf"><div class="row sp mb"><h2 style="margin:0">${esc(title)}</h2><button class="btn s o" value="x" type="button" data-x>✕</button></div>${body}${onSub?`<div class="row mt" style="justify-content:flex-end"><button class="btn o" type="button" data-x>Batal</button><button class="btn" type="submit">${esc(okText||'Simpan')}</button></div>`:''}</form>`;document.body.appendChild(d);
 d.addEventListener('click',e=>{if(e.target.closest('[data-x]')||e.target===d)d.close()});d.addEventListener('close',()=>d.remove());
 $('#dlf',d).addEventListener('submit',e=>{e.preventDefault();if(onSub&&onSub(Object.fromEntries(new FormData(e.target)))===false)return;d.close()});
 d.showModal();return d}
function field(f,v){v=v==null?'':v;const r=f.req?' required':'';const id='';
 if(f.t==='select')return`<label class="f">${esc(f.l)}<select name="${f.k}"${r}>${(typeof f.o==='function'?f.o():f.o||[]).map(o=>{const [ov,ol]=Array.isArray(o)?o:[o,o];return`<option value="${esc(ov)}"${String(ov)===String(v)?' selected':''}>${esc(ol)}</option>`}).join('')}</select></label>`;
 if(f.t==='textarea')return`<label class="f">${esc(f.l)}<textarea name="${f.k}" rows="3"${r}>${esc(v)}</textarea></label>`;
 return`<label class="f">${esc(f.l)}<input name="${f.k}" type="${f.t||'text'}" value="${esc(v)}"${r}${f.t==='number'?' step="any"':''}${f.ph?` placeholder="${esc(f.ph)}"`:''}${f.min!=null?` min="${f.min}"`:''}${f.max!=null?` max="${f.max}"`:''}></label>`}
const form=(fs,v={})=>`<div class="fg">${fs.map(f=>field(f,v[f.k])).join('')}</div>`;
const coerce=(fs,o)=>{const r={...o};fs.forEach(f=>{if(f.t==='number'&&r[f.k]!=='')r[f.k]=Number(r[f.k])});return r};
function bars(d){const mx=Math.max(1,...d.map(x=>x.v));return`<div class="bars" role="img" aria-label="Carta bar">${d.map(x=>`<div title="${esc(x.l)}: ${x.v}"><em>${x.v}</em><i style="height:${Math.max(4,x.v/mx*100)}%"></i><span>${esc(x.l)}</span></div>`).join('')}</div>`}
const go=h=>{location.hash=h};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); // tarikh tempatan (bukan UTC)
const today=()=>ymd(new Date());
const addDays=(n,d=new Date())=>{const x=new Date(d);x.setDate(x.getDate()+n);return ymd(x)};
const hari=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const tarikh=s=>{const d=new Date(s+'T00:00:00');return isNaN(d)?s:`${hari[d.getDay()]}, ${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`};
const badge=(s,m={})=>{const c=m[s]||'';return`<span class="pill ${c}">${esc(s)}</span>`};
const empty=t=>`<div class="empty">${esc(t||'Tiada rekod lagi.')}</div>`;
const table=(cols,rows,act)=>rows.length?`<div class="tw"><table><thead><tr>${cols.map(c=>`<th>${esc(c[1])}</th>`).join('')}${act?'<th></th>':''}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c[2]?c[2](r):esc(r[c[0]])}</td>`).join('')}${act?`<td class="r" style="white-space:nowrap">${act(r)}</td>`:''}</tr>`).join('')}</tbody></table></div>`:empty();
function countUp(root){$$('[data-cu]',root).forEach(el=>{const to=+el.dataset.cu,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en-MY');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
const FW=window.FW={ymd,$,$$,esc,uid,fmt,toast,dlg,field,form,coerce,bars,go,today,addDays,tarikh,badge,empty,table,hari,hash,sha,save,me,countUp,get db(){return db},ACT:{},SUB:{}};

/* ---------- laluan piawai ---------- */
const R={};
const adminTabs=()=>[{id:'ringkasan',label:'📊 Ringkasan'},...(A.admin||[]).map(t=>({id:t.id,label:t.label}))];
function crudView(t){const rows=db[t.coll]||[];const q=(FW._q||'').toLowerCase();const fr=q?rows.filter(r=>JSON.stringify(r).toLowerCase().includes(q)):rows;
 return`<div class="row sp mb"><input class="in" style="max-width:260px;margin:0" id="adq" placeholder="🔍 Cari..." value="${esc(FW._q||'')}" aria-label="Cari"><div class="row">${t.csv===false?'':`<button class="btn s o" data-act="csv" data-c="${t.coll}">⬇ CSV</button>`}${t.noadd?'':`<button class="btn s" data-act="add" data-c="${t.coll}">＋ Tambah</button>`}</div></div>${table(t.cols,fr,r=>`<button class="btn s o" data-act="edit" data-c="${t.coll}" data-id="${r.id}" aria-label="Sunting">✎</button> <button class="btn s d" data-act="del" data-c="${t.coll}" data-id="${r.id}" aria-label="Padam">🗑</button>`)}<p class="sm mu mt">${fr.length} daripada ${rows.length} rekod</p>`}
R.akaun={html(){const u=me();
 if(!u)return`<div class="grid g2" style="max-width:860px;margin:0 auto"><div class="card"><h2>Log Masuk</h2><p class="sub">Guna akaun demo atau daftar baharu.</p><form data-sub="login">${form([{k:'email',l:'Emel',t:'email',req:1,ph:'aina@contoh.my'},{k:'pass',l:'Kata laluan',t:'password',req:1}])}<button class="btn" type="submit" style="width:100%">Log Masuk</button></form><div class="mt sm mu"><b>Demo:</b> <a href="#" data-act="fill" data-e="aina@contoh.my" data-p="demo123">Pengguna (aina@contoh.my / demo123)</a><br><a href="#" data-act="fill" data-e="admin@contoh.my" data-p="admin123">Pentadbir (admin@contoh.my / admin123)</a></div></div>
 <div class="card"><h2>Daftar Akaun</h2><p class="sub">Percuma. Data disimpan dalam pelayar anda sahaja.</p><form data-sub="reg">${form([{k:'nama',l:'Nama penuh',req:1},{k:'email',l:'Emel',t:'email',req:1},{k:'tel',l:'No. telefon',t:'tel',ph:'01x-xxx xxxx'},{k:'pass',l:'Kata laluan (min 6)',t:'password',req:1}])}<button class="btn a" type="submit" style="width:100%">Daftar</button></form></div></div>`;
 return`<div class="row sp mb"><div><h2>Hai, ${esc(u.nama)} 👋</h2><p class="sub" style="margin:0">${esc(u.email)} · <span class="pill">${u.role==='admin'?'Pentadbir':'Ahli'}</span></p></div><div class="row">${u.role==='admin'?'<a class="btn a" href="#/admin">Portal Admin</a>':''}<button class="btn o" data-act="logout">Log Keluar</button></div></div>${A.mine?A.mine(u):''}`}};
R.admin={admin:1,html(tab){tab=tab||'ringkasan';const T=adminTabs();const cur=(A.admin||[]).find(x=>x.id===tab);
 let body;if(tab==='ringkasan'){body=`<div class="grid g4">${(A.stats?A.stats():[]).map(s=>`<div class="card stat"><div class="ic">${s.ic||'📌'}</div><b>${s.raw!=null?esc(s.raw):`<span data-cu="${s.v}">0</span>`}</b><span>${esc(s.l)}</span></div>`).join('')}</div><div class="card mt"><h3 class="mb">${esc(A.chartTitle||'Ringkasan')}</h3>${A.chart?bars(A.chart()):''}</div>${A.adminExtra?A.adminExtra():''}<div class="card mt"><h3>Data demo</h3><p class="sub">Semua data disimpan dalam pelayar ini (localStorage).</p><button class="btn d s" data-act="reset">Set semula data demo</button></div>`}
 else if(cur&&cur.custom)body=cur.custom();else body=cur?crudView(cur):empty('Tab tidak wujud');
 return`<h1 style="font-size:28px" class="mb">Portal Pengurusan</h1><div class="tabs np">${T.map(t=>`<a href="#/admin/${t.id}" class="${t.id===tab?'on':''}">${t.label}</a>`).join('')}</div>${body}`},
 init(tab){countUp($('#app'));const q=$('#adq');if(q)q.oninput=()=>{FW._q=q.value;const p=q.selectionStart;render(true);const n=$('#adq');n&&(n.focus(),n.setSelectionRange(p,p))}}};
FW.R=R;

/* ---------- tindakan ---------- */
FW.ACT.fill=(el,e)=>{e.preventDefault();$('[name=email]').value=el.dataset.e;$('[name=pass]').value=el.dataset.p};
FW.ACT.logout=()=>{ls.del(SK);toast('Anda telah log keluar');go('#/');render()};
FW.ACT.reset=()=>{if(!confirm('Set semula semua data demo?'))return;ls.del(LK);ls.del(SK);load();toast('Data demo disetkan semula');go('#/');render()};
FW.SUB.login=(f,d)=>{const pw=String(d.get('pass')),u=db.users.find(x=>x.email.toLowerCase()===String(d.get('email')).trim().toLowerCase()&&(x.pass===hash(pw)||x.pass===old(pw)));if(!u)return toast('Emel atau kata laluan salah');if(u.pass!==hash(pw)){u.pass=hash(pw);save()}ls.set(SK,u.id);toast('Selamat datang, '+u.nama);go(u.role==='admin'?'#/admin':'#/akaun');render()};
FW.SUB.reg=(f,d)=>{const e=String(d.get('email')).trim().toLowerCase();if(String(d.get('pass')).length<6)return toast('Kata laluan minimum 6 aksara');if(db.users.some(x=>x.email.toLowerCase()===e))return toast('Emel sudah didaftarkan');const u={id:uid(),nama:String(d.get('nama')).trim(),email:e,tel:d.get('tel'),pass:hash(d.get('pass')),role:'user'};db.users.push(u);save();ls.set(SK,u.id);toast('Akaun berjaya didaftarkan');render()};
const cfg=c=>(A.admin||[]).find(t=>t.coll===c);
FW.ACT.add=el=>{const t=cfg(el.dataset.c);dlg('Tambah — '+t.label.replace(/^\S+\s/,''),form(t.fields,t.def||{}),o=>{const r=coerce(t.fields,o);r.id=uid();if(t.before&&t.before(r)===false)return false;db[t.coll].unshift(r);save();toast('Rekod ditambah');render(true)})};
FW.ACT.edit=el=>{const t=cfg(el.dataset.c);const r=db[t.coll].find(x=>x.id===el.dataset.id);dlg('Sunting rekod',form(t.fields,r),o=>{Object.assign(r,coerce(t.fields,o));save();toast('Rekod dikemas kini');render(true)})};
FW.ACT.del=el=>{const t=cfg(el.dataset.c);if(!confirm('Padam rekod ini?'))return;db[t.coll]=db[t.coll].filter(x=>x.id!==el.dataset.id);save();toast('Rekod dipadam');render(true)};
FW.ACT.csv=el=>{const t=cfg(el.dataset.c);const rows=db[t.coll];const ks=t.fields.map(f=>f.k);const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const csv=[ks.join(','),...rows.map(r=>ks.map(k=>q(r[k])).join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv'}));a.download=t.coll+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)};
FW.ACT.go=el=>go(el.dataset.go);
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t&&FW.ACT[t.dataset.act]){FW.ACT[t.dataset.act](t,e)}const m=e.target.closest('nav.m a');if(m)$('nav.m').classList.remove('open')});
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-sub]');if(f&&FW.SUB[f.dataset.sub]){e.preventDefault();FW.SUB[f.dataset.sub](f,new FormData(f))}});

/* ---------- pemaparan ---------- */
let lastH='';
function render(keep){const h=location.hash.replace(/^#\/?/,'');const [name,...args]=h.split('/');if(!keep||h!==lastH)FW._q='';lastH=h;
 const routes={...R,...(A.routes||{})};const r=routes[name||'home']||routes.home;
 if(r.auth&&!me()){toast('Sila log masuk dahulu');go('#/akaun');return}
 if(r.admin&&(!me()||me().role!=='admin')){toast('Akses pentadbir sahaja');go('#/akaun');return}
 const app=$('#app');const y=window.scrollY;const keepV=keep?$$('form [name]',app).filter(e=>e.type!=='checkbox'&&e.type!=='radio'&&e.name).map(e=>[e.name,e.value]):[];app.innerHTML=r.html(...args);keepV.forEach(([n,v])=>{const e=app.querySelector(`form [name="${n}"]`);if(e&&v!=='')e.value=v});r.init&&r.init(...args);
 $$('nav.m a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#/'+(name||'')||(!name&&a.getAttribute('href')==='#/')));
 const u=me();$('#navacc').textContent=u?'👤 '+u.nama.split(' ')[0]:'👤 Masuk';document.title=(r.t?r.t+' — ':'')+A.name;
 keep?window.scrollTo(0,y):window.scrollTo(0,0);countUp(app)}
FW.render=render;
function shell(){$('#root').innerHTML=`<div class="demo np">🧪 <b>Demo templat</b> — semua jenama &amp; data rekaan. Data disimpan dalam pelayar anda sahaja (localStorage). Admin: <b>admin@contoh.my</b> / <b>admin123</b></div>
<header class="top np"><div class="wrap bar"><a class="brand" href="#/"><i>${A.icon}</i><span>${esc(A.name)}</span></a><button class="burger" aria-label="Menu" aria-expanded="false" id="bg">☰</button><nav class="m" id="nv">${A.nav.map(n=>`<a href="#/${n[0]}">${esc(n[1])}</a>`).join('')}<a href="#/akaun" id="navacc">👤 Masuk</a></nav></div></header>
<main><div class="wrap" id="app" tabindex="-1"></div></main>
<footer class="ft np"><div class="wrap row sp"><div><b>${esc(A.name)}</b><br>${esc(A.foot||'Templat demo — semua nama, nombor dan alamat adalah rekaan.')}</div><div>Dibina dengan HTML + CSS + JS sahaja · <a href="#/admin">Admin</a></div></div></footer>`;
 $('#bg').onclick=()=>{const n=$('#nv');const o=n.classList.toggle('open');$('#bg').setAttribute('aria-expanded',o)}}
window.addEventListener('DOMContentLoaded',()=>{load();shell();render();window.addEventListener('hashchange',()=>render())});
})();
