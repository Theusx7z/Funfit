// Etapa 2: quem vai, diário, reações, duelo, destaque e aula experimental. Carregar depois de mais.js.
(()=>{
const div=(c,t='')=>{const e=el('div',t);e.className=c;return e},botao=(t,fn,c='')=>{const b=el('button',t);b.type='button';b.className=c;b.onclick=fn;return b};
const bloco=(t,c='')=>{const d=div('card '+c),corpo=div('');d.append(el('h3',t),corpo);return [d,corpo]};
const campo=(dica,tipo='text')=>{const i=el('input','');i.type=tipo;i.placeholder=dica;i.setAttribute('aria-label',dica);return i};
const falhou=r=>r.error&&(diz(r.error.message),true);
const [aula,turma]=$('turma').querySelectorAll('.tpainel');
const [qC,quemBox]=bloco('Quem vai hoje'),[dC,diarioBox]=bloco('Diário do treino'),[uC,duelo]=bloco('Duelo');
aula.append(qC,dC);turma.append(uC);

async function lerQuem(){const {data,error}=await db.rpc('quem_vai');if(error)return quemBox.textContent=error.message;
 const h=[...new Set(data.map(x=>x.horario||'Sem horário'))].sort();
 quemBox.replaceChildren(...h.map(k=>el('p',`${k}: ${data.filter(x=>(x.horario||'Sem horário')===k).map(x=>x.nome).join(', ')}`)));
 if(!h.length)quemBox.append(el('p','Ninguém apareceu na lista ainda.'));
 quemBox.append(botao(eu.aparece?'Não mostrar meu nome':'Mostrar meu nome para a turma',async()=>{if(falhou(await db.rpc('set_aparece',{v:!eu.aparece})))return;eu.aparece=!eu.aparece;lerQuem()},'alt'))}

const nota=campo('Anotação (você e o professor veem)');nota.maxLength=300;
const niveis=div('chips'),bts=['Leve','Médio','Pesado'].map(v=>botao(v,()=>marcar(v)));niveis.append(...bts);let esforco='';
const marcar=v=>{esforco=v;bts.forEach(b=>b.classList.toggle('on',b.textContent===v))};
diarioBox.append(el('p','Como foi o treino de hoje?'),niveis,nota,botao('Salvar diário',async()=>{if(!esforco)return diz('Escolha leve, médio ou pesado.');
 if(!falhou(await db.from('diario').upsert({aluno_id:eu.id,data:dia(0),esforco,nota:nota.value.trim()})))diz('Diário salvo.')}));
async function lerDiario(){const {data}=await db.from('diario').select('*').eq('aluno_id',eu.id).eq('data',dia(0)).maybeSingle();if(data){marcar(data.esforco);nota.value=data.nota||''}}

// Reações: os parágrafos seguem a mesma ordem da consulta do mural
const conq=[...$('turma').querySelectorAll('.card')].find(c=>c.querySelector(':scope>h3')?.textContent==='Mural de conquistas').lastElementChild;
let vez=0;
async function reagir(){const n=++vez,{data:c}=await db.from('conquistas').select('id').order('id',{ascending:false}).limit(10);if(!c?.length)return;
 const {data:r,error}=await db.from('reacoes').select('*').in('conquista_id',c.map(x=>x.id));if(error||n!==vez)return;
 conq.querySelectorAll(':scope>p').forEach((p,i)=>{if(!c[i])return;p.querySelector('.reacoes')?.remove();const linha=div('reacoes');
  for(const emoji of ['🔥','👏','💪']){const l=r.filter(x=>x.conquista_id===c[i].id&&x.emoji===emoji),meu=l.some(x=>x.aluno_id===eu.id),chave={conquista_id:c[i].id,aluno_id:eu.id,emoji};
   linha.append(botao(`${emoji} ${l.length}`,async()=>{if(!falhou(meu?await db.from('reacoes').delete().match(chave):await db.from('reacoes').insert(chave)))reagir()},meu?'on':''))}
  p.append(linha)})}
new MutationObserver(()=>{if(eu&&!eu.admin)reagir()}).observe(conq,{childList:true});

// Duelo do dia: compara os tempos ou reps lançados no ranking
async function lerDuelo(){const [c,d,p]=await Promise.all([db.rpc('colegas'),db.from('duelos').select('*').eq('data',dia(0)),db.from('placar').select('*').eq('data',dia(0))]);
 if(c.error||d.error)return duelo.textContent=(c.error||d.error).message;
 const marca=id=>{const r=p.data?.find(x=>x.aluno_id===id);return r?(r.tipo==='tempo'?mmss(r.valor):r.valor+' reps'):'sem resultado'};
 const s=el('select','');s.setAttribute('aria-label','Colega');s.append(new Option('Escolha um colega',''),...c.data.map(x=>new Option(x.nome,x.id)));
 duelo.replaceChildren(...d.data.map(x=>{const l=div('duelo',`${x.de_nome}: ${marca(x.de)}  ×  ${x.para_nome}: ${marca(x.para)}`);l.append(botao('Encerrar',async()=>{if(!falhou(await db.from('duelos').delete().eq('id',x.id)))lerDuelo()},'alt'));return l}),
  s,botao('Desafiar',async()=>{if(s.value&&!falhou(await db.from('duelos').insert({para:s.value,data:dia(0)})))lerDuelo()}),el('p','Vale o resultado lançado no ranking de hoje. Só aparecem colegas que mostram o nome.'))}

// Atleta destaque
const topo=div('aviso-card');topo.hidden=true;
async function lerDestaque(){const {data}=await db.from('destaque').select('atleta,motivo').eq('id',1).maybeSingle();topo.hidden=!data?.atleta;
 if(data?.atleta)topo.replaceChildren(el('small','🏆 Atleta destaque'),el('b',data.atleta),el('small',data.motivo||''))}
const inicio=$('inicioAluno'),por=()=>{const g=inicio.querySelector('.g');if(g&&!inicio.contains(topo))inicio.append(topo)};
new MutationObserver(por).observe(inicio,{childList:true});

// Professor (tela Alunos)
const [tC,tBox]=bloco('Atleta destaque','so-alunos'),[eC,eBox]=bloco('Aulas experimentais','so-alunos'),[jC,jBox]=bloco('Diário da turma (7 dias)','so-alunos');
$('gente').append(tC,eC,jC);
const ta=campo('Nome do atleta'),tm=campo('Motivo');tBox.append(ta,tm,botao('Salvar destaque',async()=>{if(!falhou(await db.from('destaque').update({atleta:ta.value.trim(),motivo:tm.value.trim()}).eq('id',1)))diz('Destaque salvo.')}));
async function lerProf(){const [t,e,j]=await Promise.all([db.from('destaque').select('atleta,motivo').eq('id',1).maybeSingle(),db.from('experimental').select('*').gte('data',dia(0)).order('data'),db.from('diario').select('*,perfis(nome)').gte('data',dia(-7)).order('data',{ascending:false})]);
 ta.value=t.data?.atleta||'';tm.value=t.data?.motivo||'';
 eBox.replaceChildren(...(e.data||[]).map(x=>{const l=el('p',`${x.nome}: ${nomeDia(x.data)}, ${x.horario} `),a=el('a','Confirmar no WhatsApp');a.className='zap';a.target='_blank';a.rel='noopener';a.href=`https://wa.me/55${x.whats}?text=`+encodeURIComponent(`Oi, ${x.nome}! Sua aula experimental no FunFit: ${nomeDia(x.data)}, ${x.horario}.`);l.append(a,botao('Apagar',async()=>{if(!falhou(await db.from('experimental').delete().eq('id',x.id)))lerProf()},'alt'));return l}));
 if(!e.data?.length)eBox.textContent=e.error?.message||'Nenhum pedido.';
 jBox.replaceChildren(...(j.data||[]).map(x=>el('p',`${x.perfis?.nome} (${nomeDia(x.data)}): ${x.esforco}. ${x.nota||''}`)));if(!j.data?.length)jBox.textContent=j.error?.message||'Nada anotado.'}
const quem=quemVai;quemVai=async()=>{await quem();if(eu?.admin)lerProf()};

// Aula experimental, sem login
const folha=el('dialog',''),nome=campo('Seu nome'),zapn=campo('WhatsApp com DDD','tel'),data=campo('Dia','date'),hora=el('select','');
hora.setAttribute('aria-label','Horário');hora.append(...['06:00','18:00','19:00'].map(h=>new Option(h)));data.min=dia(0);data.max=dia(30);
const aviso=el('p','');aviso.setAttribute('role','status');
const agendar=botao('Agendar aula',async()=>{const w=zapn.value.replace(/\D/g,'');if(nome.value.trim().length<2||!/^\d{10,11}$/.test(w)||!data.value)return aviso.textContent='Preencha nome, WhatsApp com DDD e o dia.';
 agendar.disabled=true;const r=await db.from('experimental').insert({nome:nome.value.trim(),whats:w,data:data.value,horario:hora.value});agendar.disabled=false;
 aviso.textContent=r.error?'Não foi possível enviar. Tente de novo.':'Pedido enviado! O professor confirma pelo WhatsApp.';if(!r.error)nome.value=zapn.value=''});
folha.append(botao('Voltar',()=>folha.close(),'alt'),el('h2','Aula experimental'),nome,zapn,data,hora,el('p','Seu nome e WhatsApp são usados só para o professor confirmar a aula.'),agendar,aviso);document.body.append(folha);
$('login').append(botao('Agendar aula experimental',()=>folha.showModal(),'alt'));

const carregar=()=>{lerQuem();lerDiario();lerDuelo();lerDestaque()};
const pres=presencas;presencas=async()=>{await pres();lerQuem();lerDuelo();lerDiario()};
const espera=setInterval(()=>{if(!eu||$('app').hidden)return;clearInterval(espera);if(eu.admin)lerProf();else if(eu.status==='ok'){por();carregar()}},400);
})();
