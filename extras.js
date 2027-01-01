(()=>{
const AULAS=['06:00','18:00','19:00']; // troque pelos horários confirmados
const bloco=(classe,titulo)=>{const c=el('div','');c.className='card '+classe;const corpo=el('div','');c.append(el('h3',titulo),corpo);return [c,corpo]};
const botao=(t,fn)=>{const b=el('button',t);b.onclick=fn;return b};
const css=el('style','#gente:not([data-v=quem]) .so-quem,#gente:not([data-v=alunos]) .so-alunos{display:none}#gente#gente[data-v=quem]>.so-quem{display:block!important}');document.head.append(css);
const [mA,mural]=bloco('','Mural do professor'),[rA,rank]=bloco('','Ranking de hoje'),[mP,muralP]=bloco('so-quem','Mural'),[rP,rankP]=bloco('so-quem','Ranking de hoje'),[sP,sumidos]=bloco('so-alunos','Sem confirmar há 7 dias');
$('presencas').before(mA);$('presencas').after(rA);$('gente').append(mP,rP,sP);

const txt=el('textarea','');txt.placeholder='Ex.: Sábado tem aulão às 9h';
muralP.before(txt,botao('Publicar recado',async()=>{const t=txt.value.trim();if(!t)return;const {error}=await db.from('mural').insert({texto:t});if(error)return diz(error.message);txt.value='';lerMural();const r=await db.functions.invoke('avisar-treino',{body:{recado:t}});diz(r.error?'Recado salvo, mas o aviso não saiu.':'Recado enviado.')}));
async function lerMural(){const {data,error}=await db.from('mural').select('*').order('criado_em',{ascending:false}).limit(3);
 for(const box of [mural,muralP]){box.replaceChildren(...(data||[]).map(m=>{const p=el('p',m.texto);if(eu.admin)p.append(' ',botao('Apagar',async()=>{await db.from('mural').delete().eq('id',m.id);lerMural()}));return p}));
  if(error||!data.length)box.textContent=error?error.message:'Nenhum recado.'}}

const marca=el('input','');marca.placeholder='Seu tempo (5:32) ou reps (60)';
rank.before(marca,botao('Entrar no ranking',async()=>{const v=marca.value.trim().replace(',','.'),t=v.match(/^(\d+):([0-5]\d)$/),valor=t?+t[1]*60+ +t[2]:Number(v);if(!(valor>0))return diz('Use 5:32 ou 60.');
 const {error}=await db.from('placar').upsert({aluno_id:eu.id,data:dia(0),valor,tipo:t?'tempo':'numero'});if(error)return diz(error.message);marca.value='';lerRank()}),botao('Sair do ranking',async()=>{await db.from('placar').delete().eq('aluno_id',eu.id).eq('data',dia(0));lerRank()}));
async function lerRank(){const {data,error}=await db.from('placar').select('*').eq('data',dia(0));
 const l=(data||[]).sort((a,b)=>a.tipo!==b.tipo?(a.tipo==='tempo'?-1:1):a.tipo==='tempo'?a.valor-b.valor:b.valor-a.valor);
 for(const box of [rank,rankP]){box.replaceChildren(...l.map((r,i)=>el('p',`${i+1}º ${r.nome}: ${r.tipo==='tempo'?mmss(r.valor):r.valor+' reps'}`)));if(error||!l.length)box.textContent=error?error.message:'Ninguém lançou ainda.'}}

const cartaoDe=(box,sel,nome)=>[...box.querySelectorAll('.card')].find(c=>c.querySelector(sel)?.textContent===nome);
const presOriginal=presencas;
presencas=async()=>{await presOriginal();lerMural();lerRank();
 const {data}=await db.from('presencas').select('data,horario').eq('aluno_id',eu.id).eq('vai',true).gte('data',dia(0));
 for(const p of data||[]){const c=cartaoDe($('presencas'),'.eyebrow',nomeDia(p.data).toUpperCase());if(!c||c.querySelector('select'))continue;
  const s=el('select','');s.setAttribute('aria-label','Horário da aula');s.append(new Option('Qual horário você vai?',''),...AULAS.map(h=>new Option(h)));s.value=p.horario||'';
  s.onchange=async()=>{const {error}=await db.from('presencas').update({horario:s.value||null}).eq('aluno_id',eu.id).eq('data',p.data);diz(error?error.message:'Horário salvo.')};c.append(s)}};

const quemOriginal=quemVai;
quemVai=async()=>{await quemOriginal();if(!eu?.admin)return;lerMural();lerRank();lerSumidos();
 const [p,a]=await Promise.all([db.from('presencas').select('aluno_id,data,horario').eq('vai',true).gte('data',dia(0)),db.from('perfis').select('id,nome')]);
 for(const d of new Set((p.data||[]).map(x=>x.data))){const c=cartaoDe($('quemvai'),'h3',nomeDia(d));if(!c||c.querySelector('.turmas'))continue;
  const box=el('div','');box.className='turmas';for(const h of AULAS){const n=p.data.filter(x=>x.data===d&&x.horario===h).map(x=>a.data?.find(y=>y.id===x.aluno_id)?.nome);if(n.length)box.append(el('p',`${h} (${n.length}): ${n.join(', ')}`))}c.append(box)}};

async function lerSumidos(){const desde=new Date(Date.now()-7*864e5).toISOString();
 const [a,p]=await Promise.all([db.from('perfis').select('id,nome').eq('admin',false).eq('status','ok'),db.from('presencas').select('aluno_id').eq('vai',true).gte('atualizado_em',desde)]);
 if(a.error||p.error)return sumidos.textContent='Não foi possível carregar.';
 const l=a.data.filter(x=>!p.data.some(y=>y.aluno_id===x.id));
 sumidos.replaceChildren(...l.map(x=>{const d=el('p',x.nome+' ');const z=el('a','Chamar no WhatsApp');z.className='zap';z.target='_blank';z.rel='noopener';z.href='https://wa.me/?text='+encodeURIComponent(`Oi, ${x.nome}! Sentimos sua falta no box. Bora treinar essa semana?`);d.append(z);return d}));
 if(!l.length)sumidos.textContent='Ninguém sumido.'}

const espera=setInterval(()=>{if(!eu||$('app').hidden)return;clearInterval(espera);eu.admin?quemVai():eu.status==='ok'&&presencas()},400);
})();
