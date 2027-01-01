// Minha turma em abas: Aula, Turma e Meu mês. Carregar depois de turma.js.
(()=>{
const tela=$('turma'),div=(c,t='')=>{const e=el('div',t);e.className=c;return e};
const cartao=t=>[...tela.querySelectorAll('.card')].find(c=>c.querySelector(':scope>h3')?.textContent===t);
const [mural,dica,rank,pesq,conq,mes,agua,som]=['Mural do professor','Dica do dia e música','Ranking de hoje','Pesquisa rápida','Mural de conquistas','Seu mês','Lembrete de água','Playlist da turma'].map(cartao);
const capa=div('tcapa'),kicker=el('b',''),titulo=el('h2',''),barra=div('tabas');capa.append(kicker,titulo);
const presencasBox=$('presencas'),nota=tela.querySelector('.presence-note');
const paineis=[[presencasBox,nota,rank,dica],[mural,som,conq,pesq],[mes,agua]].map(l=>{const p=div('tpainel');p.append(...l);return p});
let atual=0,topo=['Minha turma','Sua próxima aula'];
function trocar(n){atual=n;paineis.forEach((p,i)=>p.hidden=i!==n);[...barra.children].forEach((b,i)=>{b.className=i===n?'on':'';b.setAttribute('aria-selected',i===n)});
 capa.dataset.aba=n;[kicker.textContent,titulo.textContent]=n===0?topo:['Minha turma',n===1?'Sua equipe':'Seu mês']}
barra.setAttribute('role','tablist');
['Aula','Turma','Meu mês'].forEach((t,i)=>{const b=el('button',t);b.type='button';b.setAttribute('role','tab');b.onclick=()=>{trocar(i);scrollTo(0,0)};barra.append(b)});
tela.replaceChildren(capa,barra,...paineis);

// Playlist: lista primeiro, campos só ao tocar em "Adicionar música"
const mais=el('button','+ Adicionar música');mais.className='alt mais';mais.onclick=()=>{som.classList.add('aberto');som.querySelector('input').focus()};
som.querySelector('h3').after(som.lastElementChild,mais);

const observar=(alvo,fn)=>{new MutationObserver(fn).observe(alvo,{childList:true,subtree:true});fn()};
// Treino em linhas (quantidade grande) e horários em botões
function linha(t){const r=div('ex-linha');let m;
 if(m=t.match(/^(\d+x\d+|\d+(?:[,.]\d+)?(?:\s?(?:km|m|s|min)\b)?)\s+(.+)$/))r.append(el('b',m[1]),el('span',m[2]));
 else if(m=t.match(/^(.+?)\s+(\d+(?:[,.]\d+)?\s?(?:km|m))$/))r.append(el('b',m[2]),el('span',m[1]));
 else r.append(el('span',t));return r}
observar(presencasBox,()=>{
 presencasBox.querySelectorAll('.card>p:not([data-ok])').forEach((p,i)=>{
  const l=p.textContent.split('\n').map(x=>x.trim()).filter(Boolean);p.dataset.ok=1;p.replaceChildren(...l.map(linha));
  if(p.parentElement===presencasBox.firstElementChild&&!i&&l.length){const parte=/^(aquecimento|força|wod)$/i.test(l[0]);
   topo=[p.parentElement.querySelector('.eyebrow').textContent,parte?'Treino':l[0]];if(atual===0)trocar(0)}});
 presencasBox.querySelectorAll('select:not([data-ok])').forEach(s=>{s.dataset.ok=1;s.hidden=true;const chips=div('chips');
  const pintar=()=>[...chips.children].forEach(b=>b.classList.toggle('on',b.textContent===s.value));
  chips.append(...[...s.options].slice(1).map(o=>{const b=el('button',o.value);b.type='button';b.onclick=async()=>{s.value=o.value;pintar();await s.onchange()};return b}));
  pintar();s.after(el('strong','Que horas você vai?'),chips)});
});
// Seu mês: número grande
const corpoMes=mes.lastElementChild;
observar(corpoMes,()=>{if(!/confirmadas, /.test(corpoMes.textContent)||corpoMes.querySelector('.grande'))return;
 const [p,r,c]=corpoMes.textContent.match(/\d+/g),dois=div('dois');
 for(const [n,t] of [[r,'no ranking'],[c,c==='1'?'conquista':'conquistas']]){const d=div('');d.append(el('b',n),el('span',t));dois.append(d)}
 corpoMes.replaceChildren(div('grande',p),el('p',(p==='1'?'presença confirmada em ':'presenças confirmadas em ')+new Date().toLocaleDateString('pt-BR',{month:'long'})),dois)});
// Água: botão liga/desliga
const corpoAgua=agua.lastElementChild;
observar(corpoAgua,()=>{const b=corpoAgua.querySelector('button:not([role])');if(!b)return;b.setAttribute('role','switch');b.setAttribute('aria-checked',b.textContent==='Desligar');b.setAttribute('aria-label','Lembrete de água')});
trocar(0);
})();
