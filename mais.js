// Etapa 1: saudação, contagem, vencimento, recorde, card, níveis e financeiro. Carregar depois de abas.js.
(()=>{
const div=(c,t='')=>{const e=el('div',t);e.className=c;return e},botao=(t,fn,c='')=>{const b=el('button',t);b.type='button';b.className=c;b.onclick=fn;return b};
const nome=()=>(eu?.nome||'atleta').split(' ')[0];

// Início: saudação, contagem para a aula e aviso 5 dias antes
const inicio=$('inicioAluno'),conta=div('aviso-card'),vence=div('aviso-card alerta');conta.hidden=vence.hidden=true;
function arrumar(){if(!eu)return;const h=inicio.querySelector('.f h2'),hora=new Date().getHours(),s=`${hora<12?'Bom dia':hora<18?'Boa tarde':'Boa noite'}, ${nome()}`;
 if(h&&h.textContent!==s)h.textContent=s;
 const t=inicio.querySelector('.q.o strong');if(t&&t.textContent!=='Ver aulas')t.textContent='Ver aulas';
 const g=inicio.querySelector('.g');if(g&&conta.previousSibling!==g)g.after(conta,vence)}
new MutationObserver(arrumar).observe(inicio,{childList:true});
async function contar(){if(!eu||eu.admin)return;
 const {data}=await db.from('presencas').select('data,horario').eq('aluno_id',eu.id).eq('vai',true).gte('data',dia(0)).order('data');
 const p=(data||[]).filter(x=>x.horario).map(x=>({...x,q:new Date(`${x.data}T${x.horario}`)})).filter(x=>x.q>Date.now()).sort((a,b)=>a.q-b.q)[0];
 conta.hidden=!p;if(p){const m=Math.ceil((p.q-Date.now())/6e4);conta.replaceChildren(el('small','Sua aula começa em'),el('strong',m<60?m+' min':`${Math.floor(m/60)}h ${m%60}min`),el('small',`${nomeDia(p.data)}, ${p.horario}`))}
 vence.hidden=true;if(eu.pago_em){const v=new Date(eu.pago_em+'T12:00');v.setDate(v.getDate()+30);const n=Math.round((v-new Date(dia(0)+'T12:00'))/864e5);
  if(n>=0&&n<=5){vence.hidden=false;vence.replaceChildren(el('b',n?`Sua mensalidade vence em ${n} dia${n>1?'s':''}`:'Sua mensalidade vence hoje'),zap('Falar com o professor',`Olá! Sou ${eu.nome} e quero pagar minha mensalidade.`))}}}

// Card para compartilhar
const folha=el('dialog','');folha.id='card';document.body.append(folha);
const tela=el('canvas','');tela.width=1080;tela.height=1920;
const OPCOES=['Corrida','Barra fixa','Flexão','Agachamento','Carga','Burpee','Remo','Bike','Rounds','Tempo','Recorde','Intensidade'];
const itens=new Map();let foto=new Image(),arquivo=null,vez=0;
function desenhar(){const x=tela.getContext('2d'),n=++vez;arquivo=null;x.fillStyle='#0b1020';x.fillRect(0,0,1080,1920);
 if(foto.naturalWidth){const e=Math.max(1080/foto.naturalWidth,1920/foto.naturalHeight),w=foto.naturalWidth*e,h=foto.naturalHeight*e;x.drawImage(foto,(1080-w)/2,(1920-h)/2,w,h)}
 const g=x.createLinearGradient(0,500,0,1600);g.addColorStop(0,'#0b102000');g.addColorStop(1,'#0b1020f2');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 const txt=(t,px,y,tam,cor='#fff',al='left',max=920)=>{x.font=`italic 900 ${tam}px system-ui`;x.fillStyle=cor;x.textAlign=al;x.fillText(t,px,y,max)};
 txt('Fun',70,140,90);txt('Fit',70+x.measureText('Fun').width,140,90,'#ff7a1a');
 const l=[...itens].filter(i=>i[1].trim());let y=1800-l.length*88;
 txt('Meu treino',70,y-140,100);txt(`${nome()} · ${new Date().toLocaleDateString('pt-BR')}`,70,y-70,44,'#c2cce2');
 for(const [k,v] of l){txt(k,70,y+20,48,'#fff','left',420);txt(v,1010,y+20,60,'#ff7a1a','right',480);y+=88}
 tela.toBlob(b=>{if(n===vez&&b)arquivo=new File([b],'funfit.jpg',{type:'image/jpeg'})},'image/jpeg',.9)}
const fundo=src=>{foto=new Image();foto.onload=desenhar;foto.src=src};
const chips=div('opcoes'),campos=div(''),escolher=el('input','');escolher.type='file';escolher.accept='image/*';escolher.setAttribute('aria-label','Minha foto');
escolher.onchange=()=>escolher.files[0]&&fundo(URL.createObjectURL(escolher.files[0]));
function alternar(k,b,v=''){if(itens.has(k)){itens.delete(k);campos.querySelector(`[data-k="${k}"]`).remove()}else{if(itens.size>=8)return;itens.set(k,v);
  const i=el('input','');i.dataset.k=k;i.value=v;i.maxLength=24;i.placeholder=k+(k==='Corrida'?' (ex.: 3,2 km)':k==='Tempo'?' (ex.: 42:10)':'');i.setAttribute('aria-label',k);i.oninput=()=>{itens.set(k,i.value);desenhar()};campos.append(i)}
 b.classList.toggle('on',itens.has(k));desenhar()}
const bts=OPCOES.map(k=>{const b=botao(k,()=>alternar(k,b),'alt');return b});chips.append(...bts);
async function enviar(){if(!arquivo)return;if(navigator.canShare?.({files:[arquivo]}))try{await navigator.share({files:[arquivo]})}catch{}
 else{const a=el('a','');a.href=URL.createObjectURL(arquivo);a.download=arquivo.name;a.click()}}
folha.append(botao('Voltar',()=>folha.close(),'alt'),el('h2','O que você fez hoje?'),chips,campos,el('label','Sua foto de fundo'),escolher,botao('Foto do box',()=>fundo('foto-publicar.jpg'),'alt'),botao('Só cor',()=>{foto=new Image();desenhar()},'alt'),tela,botao('Compartilhar ou salvar',enviar));
function abrirCard(k,v){if(k&&!itens.has(k))alternar(k,bts[OPCOES.indexOf(k)],v);if(!foto.src)fundo('foto-publicar.jpg');else desenhar();folha.showModal()}
const compartilhar=()=>abrirCard();
$('marcar').append(botao('📸 Compartilhar meu treino',compartilhar,'alt'));

// Comemoração de recorde
const festa=el('dialog','');festa.id='festa';document.body.append(festa);
const salvar=$('gravar').onclick;
$('gravar').onclick=async()=>{const n=$('rnome').value.trim(),v=$('rvalor').value.trim().replace(',','.'),t=v.match(/^(\d+):([0-5]\d)$/),valor=t?+t[1]*60+ +t[2]:Number(v),tipo=t?'tempo':'numero';
 const antes=grupo(n).filter(r=>r.tipo===tipo);await salvar();
 if($('aviso').textContent!=='Resultado salvo.'||!antes.length)return;const m=melhor(antes).valor;if(t?valor>=m:valor<=m)return;
 const confete=div('confete');for(let i=0;i<40;i++){const p=el('i','');p.style.cssText=`left:${Math.random()*100}%;animation-delay:${Math.random()*.6}s;background:${['#ff7a1a','#ffc400','#b8f36a','#fff'][i%4]}`;confete.append(p)}
 festa.replaceChildren(confete,el('h2','Novo recorde! 🎉'),el('p',`${n}: ${v}`),botao('Compartilhar',()=>{festa.close();abrirCard(t?'Tempo':'Carga',v);alternar('Recorde',bts[OPCOES.indexOf('Recorde')],n)}),botao('Fechar',()=>festa.close(),'alt'));festa.showModal()};

// Níveis (presenças confirmadas + resultados salvos)
const nivel=div('aviso-card');$('alunoRecordes').querySelector('.hero').after(nivel,botao('📸 Compartilhar meu treino',compartilhar));
async function nivelar(){if(!eu||eu.admin)return;const {data}=await db.from('presencas').select('data').eq('aluno_id',eu.id).eq('vai',true).lte('data',dia(0));
 const n=(data?.length||0)+meusR.length,[t,alvo,prox]=n<20?['Iniciante',20,'Intermediário']:n<60?['Intermediário',60,'Avançado']:['Avançado',0];
 const b=el('progress','');b.max=alvo||1;b.value=alvo?n:1;nivel.replaceChildren(el('small','Seu nível'),el('strong',t),b,el('small',alvo?`Faltam ${alvo-n} pontos para ${prox}`:'Nível máximo. Continue firme!'))}
new MutationObserver(nivelar).observe($('statResultados'),{childList:true});

// Financeiro (professor)
const fin=div('');fin.id='finance';$('gente').append(fin);
async function financeiro(){const [a,c]=await Promise.all([db.from('perfis').select('nome,pago_em,status').eq('admin',false),db.from('config').select('valor').eq('id',1).maybeSingle()]);
 if(a.error)return fin.textContent='Não foi possível carregar.';
 const valor=Number(c.data?.valor)||100,reais=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),al=a.data.filter(x=>x.status!=='pend');
 const pagos=al.filter(x=>x.pago_em?.startsWith(dia(0).slice(0,7))),atras=al.filter(x=>!x.pago_em||situacao(x.pago_em)[0].startsWith('Mensalidade vencida'));
 const resumo=div('aviso-card');resumo.append(el('small','Recebido neste mês (estimado)'),el('strong',reais(pagos.length*valor)),el('small',`${pagos.length} de ${al.length} alunos · ${atras.length} em atraso (${reais(atras.length*valor)})`));
 fin.replaceChildren(resumo,...atras.map(x=>{const d=div('card',x.nome);const z=el('a','Cobrar no WhatsApp');z.className='zap';z.target='_blank';z.rel='noopener';z.href='https://wa.me/?text='+encodeURIComponent(`Oi, ${x.nome}! Sua mensalidade do FunFit está em aberto.`);d.append(z);return d}))}
const quem=quemVai;quemVai=async()=>{await quem();if(eu?.admin)financeiro()};

const espera=setInterval(()=>{if(!eu||$('app').hidden)return;clearInterval(espera);arrumar();contar();nivelar();eu.admin&&financeiro();
 setInterval(()=>{if(!document.hidden&&!inicio.closest('[hidden]'))contar()},60000)},400);
$('voltar').addEventListener('click',contar);abasAluno[0].addEventListener('click',contar);
})();
