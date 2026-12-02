const S=sessionStorage,M=['Dezembro de 2026','Janeiro de 2027'],pad=n=>String(n).padStart(2,'0');
function ok(m,d,w,booked,iso){const t=new Date();t.setHours(0,0,0,0);
 if(new Date(m?2027:2026,m?0:11,d)<=t||booked.includes(iso))return false;
 if(m==0){if(d<7||[24,25,30,31].includes(d))return false;return w==5||(w==6&&d>=11)}
 return d>=8&&d<24&&(w==5||w==6)}
async function cal(){let b=[];try{b=await(await fetch('/api/booked')).json()}catch{}let m=0,sel=S.date||'';
 const draw=()=>{mt.textContent=M[m];pv.disabled=!m;nx.disabled=m;g.innerHTML='dom seg ter qua qui sex sáb'.split(' ').map(x=>`<span>${x}</span>`).join('');
  const y=m?2027:2026,mo=m?0:11,f=new Date(y,mo,1).getDay();g.innerHTML+='<i class=e></i>'.repeat(f);
  for(let d=1;d<=31;d++){const iso=`${y}-${pad(mo+1)}-${pad(d)}`,a=ok(m,d,new Date(y,mo,d).getDay(),b,iso);
   g.innerHTML+=`<button class="d${iso==sel?' sel':''}" ${a?'':'disabled'} data-i=${iso}>${d}</button>`}
  go.disabled=!sel;g.querySelectorAll('.d:not(:disabled)').forEach(x=>x.onclick=()=>{sel=x.dataset.i;S.date=sel;draw()})};
 pv.onclick=()=>{m=0;draw()};nx.onclick=()=>{m=1;draw()};go.onclick=()=>location='/beatstadium/informacoes';draw()}
function info(){if(!S.date)location='/beatstadium';dt.textContent='Data escolhida: '+S.date.split('-').reverse().join('/');
 const n=()=>f.telas.value.split('\n').map(x=>x.trim()).filter(Boolean),upd=()=>{const c=n().length,x=Math.max(0,c-3)*.5;
  pr.textContent=c>3?`Total: R$ ${x.toFixed(2).replace('.',',')}`:'';tel.hidden=c<=3};
 f.telas.oninput=upd;if(S.info){const o=JSON.parse(S.info);for(const k in o)if(f[k]&&k!='telas')f[k].value=o[k];f.telas.value=(o.telas||[]).join('\n');upd()}
 f.onsubmit=e=>{e.preventDefault();const o=Object.fromEntries(new FormData(f));o.telas=n();const c=o.telas.length;
  if(c>3){const d=(o.telefone||'').replace(/\D/g,'');if(d.length<10||d.length>13||new Set(d).size<4){er.textContent='Informe um telefone válido (sem números repetidos).';return}}
  o.valor=Math.max(0,c-3)*.5;S.info=JSON.stringify(o);location='/beatstadium/logarbloxter'}}
async function revise(){if(!S.info)location='/beatstadium';const o=JSON.parse(S.info),r=await fetch('/api/me');if(!r.ok){location='/beatstadium/logarbloxter';return}
 const me=await r.json();u.textContent='Conta Bloxter: @'+(me.username||me.name||'');
 const L=[['Data',S.date.split('-').reverse().join('/')],['Anfitrião',o.nomeAnfitriao],['Roblox',o.robloxAnfitriao],['E-mail',o.email],['Instagram',o.instaAnfitriao],['Discord',o.discord],['Evento',o.nomeEvento],['Descrição',o.descricao],['Lineup',o.lineup],['Logotipo',o.logo],['Banner',o.banner],['Instagram do evento',o.instaEvento||'—'],['Telões',o.telas.length+' imagem(ns)'],['Valor','R$ '+o.valor.toFixed(2).replace('.',',')]];
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));l.innerHTML=L.map(([a,b])=>`<div class=row><small>${a}</small>${esc(b)}</div>`).join('');
 s.onclick=async()=>{s.disabled=true;const x=await fetch('/api/events',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...o,date:S.date})});
  if(x.ok)location='/beatstadium/congrulations';else{er.textContent=(await x.json()).erro||'Erro.';s.disabled=false}}}
