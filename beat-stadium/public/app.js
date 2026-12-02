const V=location.pathname.startsWith('/bloxterarena')?'arena':'stadium',P=V=='arena'?'/bloxterarena':'/beatstadium',S=sessionStorage,M=['Dezembro de 2026','Janeiro de 2027'],pad=n=>String(n).padStart(2,'0');
function ok(m,d,w,booked,iso){const t=new Date();t.setHours(0,0,0,0);
 if(new Date(m?2027:2026,m?0:11,d)<=t||booked.includes(iso))return false;
 if(m==0){if(d<7||[24,25,30,31].includes(d))return false;return w==5||(w==6&&d>=11)}
 return d>=8&&d<24&&(w==5||w==6)}
async function cal(){if(S.venue!=V){delete S.date;delete S.info;S.venue=V}let b=[];try{b=await(await fetch('/api/booked?venue='+V)).json()}catch{}let m=0,sel=S.date||'';
 const draw=()=>{mt.textContent=M[m];pv.disabled=!m;nx.disabled=m;g.innerHTML='dom seg ter qua qui sex sáb'.split(' ').map(x=>`<span>${x}</span>`).join('');
  const y=m?2027:2026,mo=m?0:11,f=new Date(y,mo,1).getDay();g.innerHTML+='<i class=e></i>'.repeat(f);
  for(let d=1;d<=31;d++){const iso=`${y}-${pad(mo+1)}-${pad(d)}`,a=ok(m,d,new Date(y,mo,d).getDay(),b,iso);
   g.innerHTML+=`<button class="d${iso==sel?' sel':''}" ${a?'':'disabled'} data-i=${iso}>${d}</button>`}
  go.disabled=!sel;g.querySelectorAll('.d:not(:disabled)').forEach(x=>x.onclick=()=>{sel=x.dataset.i;S.date=sel;draw()})};
 pv.onclick=()=>{m=0;draw()};nx.onclick=()=>{m=1;draw()};go.onclick=()=>location=P+'/informacoes';draw()}
async function shrink(f,max,q){const b=await createImageBitmap(f),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/webp',q))}
async function up(f,max){const b=await shrink(f,max,.85),x=await fetch('/api/upload',{method:'POST',headers:{'Content-Type':b.type},body:b});if(!x.ok)throw 0;return(await x.json()).url}
function info(){if(!S.date)location=P;dt.textContent='Data escolhida: '+S.date.split('-').reverse().join('/');
 const o0=S.info?JSON.parse(S.info):{},U={logo:o0.logo||'',banner:o0.banner||'',telas:o0.telas||[]};
 const upd=()=>{const c=U.telas.length,x=Math.max(0,c-3)*.5;pr.textContent=c>3?`Total: R$ ${x.toFixed(2).replace('.',',')}`:'';tel.hidden=c<=3;
  ['logo','banner'].forEach(k=>{const d=document.querySelector(`[data-k=${k}]`);d.classList.toggle('has',!!U[k]);d.querySelector('img').src=U[k]||''});
  tl.innerHTML=U.telas.map((u,i)=>`<div class=th style="animation-delay:${i*40}ms"><img src="${u}"><button type=button data-i=${i}>×</button></div>`).join('');
  tl.querySelectorAll('button').forEach(b=>b.onclick=()=>{U.telas.splice(+b.dataset.i,1);upd()})};
 const bind=(el,fn)=>{const inp=el.querySelector('input');inp.onchange=async()=>{el.classList.add('ld');try{for(const f of inp.files)await fn(f)}catch{er.textContent='Falha ao enviar a imagem.'}el.classList.remove('ld');inp.value='';upd()}};
 document.querySelectorAll('[data-k]').forEach(d=>bind(d,async f=>{U[d.dataset.k]=await up(f,d.dataset.k=='logo'?700:1800)}));
 bind(document.getElementById('tz'),async f=>{if(U.telas.length<30)U.telas.push(await up(f,1600))});
 for(const k in o0)if(f[k]&&!['logo','banner','telas'].includes(k))f[k].value=o0[k];upd();
 f.onsubmit=e=>{e.preventDefault();er.textContent='';if(!U.logo||!U.banner){er.textContent='Anexe o logotipo e o banner do evento.';return}
  const o=Object.fromEntries(new FormData(f));delete o.files;Object.assign(o,U);const c=U.telas.length;
  if(c>3){const d=(o.telefone||'').replace(/\D/g,'');if(d.length<10||d.length>13||new Set(d).size<4){er.textContent='Informe um telefone válido (sem números repetidos).';return}}
  o.valor=Math.max(0,c-3)*.5;S.info=JSON.stringify(o);location=P+'/logarbloxter'}}
async function revise(){if(!S.info)location=P;const o=JSON.parse(S.info),r=await fetch('/api/me');if(!r.ok){location=P+'/logarbloxter';return}
 const me=await r.json();u.textContent='Conta Bloxter: @'+(me.username||me.name||'');
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),img=a=>`<div class=ims>${[].concat(a).map(x=>`<img src="${x}">`).join('')}</div>`;
 const L=[['Data',S.date.split('-').reverse().join('/')],['Anfitrião',esc(o.nomeAnfitriao)],['Roblox',esc(o.robloxAnfitriao)],['E-mail',esc(o.email)],['Instagram',esc(o.instaAnfitriao)],['Discord',esc(o.discord)],['Evento',esc(o.nomeEvento)],['Descrição',esc(o.descricao)],['Lineup',esc(o.lineup)],['Logotipo',img(o.logo)],['Banner',img(o.banner)],['Instagram do evento',esc(o.instaEvento||'—')],['Telões ('+o.telas.length+')',o.telas.length?img(o.telas):'—'],['Valor','R$ '+o.valor.toFixed(2).replace('.',',')]];
 l.innerHTML=L.map(([a,b],i)=>`<div class=row style="animation-delay:${i*45}ms"><small>${a}</small>${b}</div>`).join('');
 s.onclick=async()=>{s.disabled=true;s.classList.add('ld');const x=await fetch('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...o,date:S.date,venue:V})});
  if(x.ok)location=P+'/congrulations';else{er.textContent=(await x.json()).erro||'Erro.';s.disabled=false;s.classList.remove('ld')}}}
