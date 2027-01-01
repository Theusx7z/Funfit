(()=>{
const bloco=(titulo,classe='')=>{const c=el('div','');c.className='card '+classe;const corpo=el('div','');c.append(el('h3',titulo),corpo);return [c,corpo]};
const botao=(t,fn)=>{const b=el('button',t);b.onclick=fn;return b};
const campo=dica=>{const i=el('input','');i.placeholder=dica;return i};
const ok=(r,depois)=>r.error?diz(r.error.message):depois();
const [dA,dica]=bloco('Dica do dia e música'),[pA,pesq]=bloco('Pesquisa rápida'),[cA,conq]=bloco('Mural de conquistas'),[rA,retro]=bloco('Seu mês');
$('presencas').before(dA);$('turma').append(pA,cA,rA);
const [dP,dicaP]=bloco('Dica e música','so-quem'),[pP,pesqP]=bloco('Pesquisa rápida','so-quem'),[cP,conqP]=bloco('Mural de conquistas','so-quem');
$('gente').append(dP,pP,cP);

const fd=campo('Dica do dia'),fm=campo('Link da música (https://...)');
dicaP.before(fd,fm,botao('Salvar',async()=>{const m=fm.value.trim();if(m&&!m.startsWith('https://'))return diz('O link precisa começar com https://');ok(await db.from('destaque').update({dica:fd.value.trim(),musica:m}).eq('id',1),()=>{diz('Salvo.');lerDica()})}));
async function lerDica(){const {data}=await db.from('destaque').select('*').eq('id',1).maybeSingle();
 for(const box of [dica,dicaP]){box.replaceChildren(el('p',data?.dica||'Sem dica hoje.'));if(data?.musica?.startsWith('https://')){const a=el('a','🎵 Ouvir a música do treino');a.href=data.musica;a.target='_blank';a.rel='noopener';box.append(a)}}
 if(eu.admin){fd.value=data?.dica||'';fm.value=data?.musica||''}}

const fq=campo('Pergunta'),fo=campo('Opções separadas por vírgula');
pesqP.before(fq,fo,botao('Criar pesquisa',async()=>{const opcoes=fo.value.split(',').map(x=>x.trim()).filter(Boolean);if(!fq.value.trim()||opcoes.length<2)return diz('Escreva a pergunta e 2 opções.');ok(await db.from('pesquisas').insert({pergunta:fq.value.trim(),opcoes}),()=>{fq.value=fo.value='';lerPesquisa()})}));
async function lerPesquisa(){const box=eu.admin?pesqP:pesq;
 const {data}=await db.from('pesquisas').select('*').order('id',{ascending:false}).limit(1);const p=data?.[0];
 if(!p)return box.textContent='Nenhuma pesquisa.';
 const v=(await db.from('votos').select('*').eq('pesquisa_id',p.id)).data||[];
 box.replaceChildren(el('p',p.pergunta),...p.opcoes.map((o,n)=>{if(eu.admin)return el('p',`${o}: ${v.filter(x=>x.opcao===n).length}`);
  return botao((v.some(x=>x.opcao===n)?'✅ ':'')+o,async()=>ok(await db.from('votos').upsert({pesquisa_id:p.id,aluno_id:eu.id,opcao:n}),lerPesquisa))}))}

const fc=campo('Ex.: primeira barra sozinho!');
conq.before(fc,botao('Compartilhar',async()=>{const texto=fc.value.trim();if(texto)ok(await db.from('conquistas').insert({texto}),()=>{fc.value='';lerConq()})}));
async function lerConq(){const {data}=await db.from('conquistas').select('*').order('id',{ascending:false}).limit(10);
 for(const box of [conq,conqP]){box.replaceChildren(...(data||[]).map(c=>{const p=el('p',`🏆 ${c.nome}: ${c.texto} `);if(eu.admin||c.aluno_id===eu.id)p.append(botao('Apagar',async()=>ok(await db.from('conquistas').delete().eq('id',c.id),lerConq)));return p}));if(!data?.length)box.textContent='Nenhuma conquista ainda.'}}

async function lerMes(){const ini=dia(0).slice(0,8)+'01';
 const [p,r,c]=await Promise.all([db.from('presencas').select('data').eq('aluno_id',eu.id).eq('vai',true).gte('data',ini).lte('data',dia(0)),db.from('placar').select('data').eq('aluno_id',eu.id).gte('data',ini),db.from('conquistas').select('id').eq('aluno_id',eu.id).gte('criado_em',ini)]);
 retro.textContent=p.error||r.error||c.error?'Não foi possível carregar.':`${p.data.length} presenças confirmadas, ${r.data.length} resultados no ranking e ${c.data.length} conquistas.`}

const [aA,agua]=bloco('Lembrete de água');$('turma').append(aA);
async function lerAgua(){const {data,error}=await db.from('agua').select('aluno_id').eq('aluno_id',eu.id);if(error)return agua.textContent=error.message;const ligado=data.length>0;
 agua.replaceChildren(el('p',ligado?'Ligado: a cada 2 horas, das 8h às 20h.':'Desligado.'),botao(ligado?'Desligar':'Ligar',async()=>ok(ligado?await db.from('agua').delete().eq('aluno_id',eu.id):await db.from('agua').insert({aluno_id:eu.id}),lerAgua)))}
const [sA,som]=bloco('Playlist da turma'),[sP,somP]=bloco('Playlist da turma','so-quem');$('turma').prepend(sA);$('gente').append(sP);
for(const box of [som,somP]){const t=campo('O que você está ouvindo?'),l=campo('Cole o link do Spotify');box.before(t,l,botao('Adicionar',async()=>{const titulo=t.value.trim(),link=l.value.match(/https:\/\/(open\.spotify\.com|spotify\.link)\/\S+/)?.[0];if(!titulo||!link)return diz('Escreva o nome e cole um link do Spotify.');ok(await db.from('musicas').insert({titulo,link}),()=>{t.value=l.value='';lerSom()})}))}
async function lerSom(){const {data,error}=await db.from('musicas').select('*').order('id',{ascending:false}).limit(20);
 for(const box of [som,somP]){box.replaceChildren(...(data||[]).map(m=>{const p=el('div',''),a=el('a','▶'),n=el('div','');p.style.cssText='display:flex;align-items:center;gap:12px;margin-top:14px';
 a.href=m.link;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Abrir no Spotify: '+m.titulo);a.style.cssText='flex:none;width:44px;height:44px;border-radius:50%;background:#1ed760;color:#0b1020;display:grid;place-items:center;text-decoration:none;font-size:18px';
 const t=el('b',m.titulo),q=el('div',m.nome||'');q.style.cssText='font-size:13px;opacity:.65';n.style.cssText='flex:1;min-width:0;overflow-wrap:anywhere';n.append(t,q);const im=el('img','');im.alt='';im.style.cssText='width:90px;height:auto;display:block';im.onload=()=>{a.style.cssText='flex:none;padding:10px 0';a.replaceChildren(im)};im.src='spotify.png';
 p.append(a,n);
 if(eu.admin||m.aluno_id===eu.id){const x=botao('✕',async()=>ok(await db.from('musicas').delete().eq('id',m.id),lerSom));x.setAttribute('aria-label','Apagar');x.style.cssText='flex:none;width:40px;margin:0;padding:8px;background:transparent;color:inherit';p.append(x)}
 return p}));if(error||!data.length)box.textContent=error?error.message:'Ninguém adicionou ainda.'}}
const pres=presencas;presencas=async()=>{await pres();lerDica();lerPesquisa();lerConq();lerMes();lerAgua();lerSom()};
const quem=quemVai;quemVai=async()=>{await quem();if(eu?.admin){lerDica();lerPesquisa();lerConq();lerSom()}};
})();
