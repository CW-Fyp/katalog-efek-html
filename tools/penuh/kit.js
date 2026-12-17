/* ===== Kit deklaratif untuk laman penuh (di atas fw.js) — K.site({...}) menjana window.APP ===== */
window.K=(()=>{
'use strict';
const F=()=>window.FW,E=s=>F().esc(s);
const S={},Q={};
const rows=(ks,arr)=>arr.map((a,i)=>{const o={id:'r'+i};ks.split(',').forEach((k,j)=>o[k]=a[j]);return o});
/* 'nama:Nama*,kat:Jenis|a/b/c,harga:Harga#,tarikh:Tarikh~,ket:Catatan@'  (*wajib #nombor ~tarikh @teks panjang) */
const spec=s=>s.split(',').map(p=>{const i=p.indexOf(':');const k=p.slice(0,i);let l=p.slice(i+1),o=null;
 if(l.includes('|')){const t=l.split('|');l=t[0];o=t[1].split('/')}
 const fl=(l.match(/[*#~@]+$/)||[''])[0];l=l.slice(0,l.length-fl.length);
 const f={k,l,req:fl.includes('*')?1:0};if(fl.includes('#'))f.t='number';if(fl.includes('~'))f.t='date';if(fl.includes('@'))f.t='textarea';if(o){f.t='select';f.o=o}return f});
const tab=a=>{const fs=spec(a[2]);return{id:a[0],label:a[1],coll:a[0],cols:fs.slice(0,a[3]||4).map(x=>[x.k,x.l]),fields:fs}};
const out=(id,h)=>{const e=document.getElementById(id);if(e)e.innerHTML=h};
const days=d=>Math.round((new Date(d+'T00:00:00')-new Date(F().today()+'T00:00:00'))/864e5);
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const sd=a=>{const m=avg(a);return Math.sqrt(avg(a.map(x=>(x-m)**2)))};
const pill=(t,c)=>`<span class="pill ${c||''}">${E(t)}</span>`;
const prog=p=>`<div class="prog"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></div>`;
const gauge=(p,t,col)=>`<div class="gauge" style="--p:${p};${col?`--g:${col};`:''}" role="img" aria-label="${E(t||p+'%')}"><b>${E(t==null?p+'%':t)}</b></div>`;
const donut=(parts)=>{let a=0;const g=parts.map(x=>{const s=a;a+=x.v;return`${x.c} ${s}% ${a}%`}).join(',');return`<div class="gauge" style="background:conic-gradient(${g||'var(--ln) 0 100%'})" role="img" aria-label="${E(parts.map(x=>x.l+' '+x.v+'%').join(', '))}"><b style="font-size:13px;text-align:center">${parts.map(x=>`<span style="display:block;color:${x.c}">${x.v}%</span>`).join('')}</b></div>`};
const line=(vals,o={})=>{const w=o.w||640,h=o.h||170,p=10;const mx=o.max!=null?o.max:Math.max(...vals,1),mn=o.min!=null?o.min:Math.min(...vals,0);
 const sx=i=>p+i*(w-2*p)/Math.max(1,vals.length-1),sy=v=>h-p-(v-mn)/((mx-mn)||1)*(h-2*p);
 const pts=vals.map((v,i)=>sx(i).toFixed(1)+','+sy(v).toFixed(1)).join(' ');
 return`<svg viewBox="0 0 ${w} ${h}" class="svgc" role="img" aria-label="${E(o.label||'Carta garis')}">${o.thr!=null?`<line x1="0" x2="${w}" y1="${sy(o.thr)}" y2="${sy(o.thr)}" stroke="#dc2626" stroke-dasharray="5 4"/>`:''}${o.band?`<polygon fill="var(--cs)" points="${o.band[0].map((v,i)=>sx(i)+','+sy(v)).join(' ')} ${o.band[1].map((v,i)=>[sx(i),sy(v)]).reverse().map(x=>x.join(',')).join(' ')}"/>`:''}<polyline fill="none" stroke="var(--c)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts}"/>${(o.hot||[]).map(i=>`<circle cx="${sx(i)}" cy="${sy(vals[i])}" r="5" fill="#dc2626"/>`).join('')}</svg>`};
/* senarai dengan carian + kepingan kategori */
const list=(coll,o)=>{const f=F();const st=S[coll]||(S[coll]={q:'',c:''});let rs=(o.rows||f.db[coll]).slice();
 const cats=o.cat?[...new Set(rs.map(r=>r[o.cat]))].filter(x=>x!=null&&x!==''):[];
 if(st.c)rs=rs.filter(r=>String(r[o.cat])===st.c);
 const q=st.q.toLowerCase();if(q)rs=rs.filter(r=>(o.q||Object.keys(r)).some(k=>String(r[k]).toLowerCase().includes(q)));
 return`<div class="row sp mb"><input class="in" style="max-width:280px;margin:0" data-kq="${coll}" placeholder="🔍 Cari..." value="${E(st.q)}" aria-label="Cari">${o.right||''}</div>${cats.length?`<div class="chips"><button data-act="kf" data-c="${coll}" data-v="" class="${st.c?'':'on'}">Semua</button>${cats.map(c=>`<button data-act="kf" data-c="${coll}" data-v="${E(c)}" class="${st.c===String(c)?'on':''}">${E(c)}</button>`).join('')}</div>`:''}${rs.length?(o.table?f.table(o.table,rs,o.act):`<div class="${o.cls||'grid'}">${rs.map(o.card).join('')}</div>`):f.empty('Tiada padanan.')}`};
/* kuiz ringkas: qs=[[soalan,[pilihan],indeksBetul,penerangan]] */
const quiz=(id,qs)=>{const q=Q[id]||(Q[id]={i:0,s:0,p:null});q.qs=qs;
 if(q.i>=qs.length)return`<div class="card" style="text-align:center"><div class="ic" style="font-size:48px">🏆</div><h2>Skor ${q.s}/${qs.length}</h2><p class="sub">${q.s===qs.length?'Sempurna!':q.s>=qs.length/2?'Bagus, teruskan.':'Cuba lagi untuk tingkatkan skor.'}</p><button class="btn" data-act="qr" data-id="${id}">Cuba lagi</button></div>`;
 const c=qs[q.i],d=q.p!=null;
 return`<div class="card"><div class="row sp mb"><b>Soalan ${q.i+1}/${qs.length}</b><span class="pill">Skor ${q.s}</span></div><div class="mb">${prog(q.i/qs.length*100)}</div><h3>${E(c[0])}</h3><div class="chips" style="flex-direction:column;align-items:stretch">${c[1].map((o,j)=>`<button data-act="qa" data-id="${id}" data-j="${j}" ${d?'disabled':''} class="${d?(j===c[2]?'on':j===q.p?'bad':''):''}">${E(o)}</button>`).join('')}</div>${d?`<p class="sub">${q.p===c[2]?'✅ Betul! ':'❌ Kurang tepat. '}${E(c[3]||'')}</p><button class="btn" data-act="qn" data-id="${id}">${q.i+1<qs.length?'Seterusnya':'Lihat skor'}</button>`:''}</div>`};
/* aliran langsung: berhenti sendiri bila elemen sel hilang */
let T=null;const live=(sel,fn,ms)=>{clearInterval(T);T=setInterval(()=>{if(!document.querySelector(sel)){clearInterval(T);return}fn()},ms)};
const stop=()=>clearInterval(T);
const SH=(()=>{const P=[];for(let n=2;P.length<64;n++)if(P.every(p=>n%p))P.push(n);const fr=x=>(x-Math.floor(x))*4294967296|0;return{k:P.map(p=>fr(Math.cbrt(p))),h:P.slice(0,8).map(p=>fr(Math.sqrt(p)))}})();
const sha=m=>{const r=(n,x)=>x>>>n|x<<32-n,k=SH.k;let h=SH.h.slice();
 const b=[...new TextEncoder().encode(m)],l=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
 for(let o=0;o<b.length;o+=64){const w=[];for(let i=0;i<16;i++)w[i]=b[o+4*i]<<24|b[o+4*i+1]<<16|b[o+4*i+2]<<8|b[o+4*i+3];
  for(let i=16;i<64;i++){const s0=r(7,w[i-15])^r(18,w[i-15])^w[i-15]>>>3,s1=r(17,w[i-2])^r(19,w[i-2])^w[i-2]>>>10;w[i]=w[i-16]+s0+w[i-7]+s1|0}
  let[a,c,d,e,f,g,hh,j]=h;
  for(let i=0;i<64;i++){const S1=r(6,f)^r(11,f)^r(25,f),ch=f&g^~f&hh,t1=j+S1+ch+k[i]+w[i]|0,S0=r(2,a)^r(13,a)^r(22,a),mj=a&c^a&d^c&d,t2=S0+mj|0;j=hh;hh=g;g=f;f=e+t1|0;e=d;d=c;c=a;a=t1+t2|0}
  h=[h[0]+a|0,h[1]+c|0,h[2]+d|0,h[3]+e|0,h[4]+f|0,h[5]+g|0,h[6]+hh|0,h[7]+j|0]}
 return h.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')};
const home=c=>{const f=F(),h=c.hero;return`<section class="hero"><div><h1>${h.h}</h1><p>${h.p}</p><div class="row">${h.cta.map((b,i)=>`<a class="btn ${i?'':'w'}"${i?' style="background:rgba(255,255,255,.18)"':''} href="#/${b[1]}">${b[0]}</a>`).join('')}</div></div><div class="em">${h.em}</div></section>${c.feats?`<div class="grid mb">${c.feats.map(x=>`<div class="card"><div class="ic" style="font-size:34px">${x[0]}</div><h3>${x[1]}</h3><p class="sub">${x[2]}</p></div>`).join('')}</div>`:''}${c.home?c.home(f):''}`};
const site=c=>{const routes={home:{t:'Utama',html:()=>home(c)}};
 c.pages.forEach(p=>{routes[p.id]={t:p.t||p.nav,auth:p.auth,html:(...a)=>p.html(F(),...a),init:p.init?(...a)=>p.init(F(),...a):undefined}});
 return window.APP={key:c.key,name:c.name,icon:c.icon,foot:c.foot,nav:[['','Utama'],...c.pages.filter(p=>p.nav).map(p=>[p.id,p.nav])],
  seed(){return JSON.parse(JSON.stringify(c.data(F())))},routes,admin:c.tabs.map(x=>{const t=tab(x);if(x[4])t.custom=x[4];return t}),chartTitle:c.chartTitle,
  stats(){const f=F();return c.stats(f.db,f)},chart(){const f=F();return c.chart(f.db,f)},mine:c.mine?u=>c.mine(u,F()):null,
  init(){const f=F();
   f.ACT.kf=el=>{S[el.dataset.c].c=el.dataset.v;f.render(true)};
   f.ACT.qa=el=>{const q=Q[el.dataset.id],j=+el.dataset.j;q.p=j;if(j===q.qs[q.i][2])q.s++;f.render(true)};
   f.ACT.qn=el=>{const q=Q[el.dataset.id];q.i++;q.p=null;f.render(true)};
   f.ACT.qr=el=>{delete Q[el.dataset.id];f.render(true)};
   f.ACT.print=()=>window.print();
   document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('[data-kq]');if(!i)return;const k=i.dataset.kq,p=i.selectionStart;(S[k]||(S[k]={q:'',c:''})).q=i.value;f.render(true);const n=document.querySelector(`[data-kq="${k}"]`);if(n){n.focus();try{n.setSelectionRange(p,p)}catch(x){}}});
   window.addEventListener('hashchange',stop);
   c.init&&c.init(f)}}};
return{site,rows,spec,out,days,avg,sd,pill,prog,gauge,donut,line,list,quiz,live,stop,sha,Q,S}})();
