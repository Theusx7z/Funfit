const db=supabase.createClient('https://sdzsqqnkdijwfwrgpepr.supabase.co','sb_publishable_KnXg6IOK6ekrVo6sf43B1w_xej1Nth6');
const VAPID='BCjSaktF0Ao1Gl9j3YtHPv4aZWUgAGTYB3_A8S7leDtx98aEYqBkHL-JQPa97D-ILaiHKH2KDYRXr_RZP_-fQGo',$=i=>document.getElementById(i),diz=t=>$('msg').textContent=t;
const dia=n=>new Date(Date.now()+n*864e5).toLocaleDateString('sv');
const el=(t,x)=>{const e=document.createElement(t);e.textContent=x;return e};
let eu;
const travar=(id,fn)=>$(id).onclick=async()=>{const b=$(id);if(b.disabled)return;b.disabled=true;try{await fn()}catch(e){diz('Falhou. Confira a internet e tente de novo.')}finally{b.disabled=false}};
// ===== PREENCHA AQUI =====
const WHATS='5518996377806'; // WhatsApp do professor: 55 + DDD + número, só dígitos
const HORARIOS='Seg a sex: (coloque os horários)\nSábado: (coloque o horário)';
const PIX=''; // chave Pix (opcional)
const FRASES=['Um treino de cada vez.','Constância vence intensidade.','Capriche na técnica antes da carga.','Hoje conta.','Descanso também faz parte do treino.'];
function zap(texto,msg){const a=el('a',texto);a.className='zap';a.target='_blank';a.rel='noopener';a.href='https://wa.me/'+WHATS+'?text='+encodeURIComponent(msg);return a}
function telaInicial(){
 $('frase').textContent=FRASES[new Date().getDate()%FRASES.length];
 $('academia').replaceChildren(el('h3','Horários do box'),el('pre',HORARIOS));
 const z=zap('','Olá, professor! Sou '+eu.nome+' e queria tirar uma dúvida.');z.classList.add('zapcard');z.id='zapcard';
 z.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><span><strong>Falar com o professor</strong><small>Tire dúvidas pelo WhatsApp</small></span><b>›</b>';
 $('zapcard')?.remove();document.querySelector('#alunoTreinos .capa').after(z);
 $('espera').replaceChildren();
 if(eu.status!=='ok')$('espera').append(el('p',eu.status==='bloq'?'Seu acesso está bloqueado. Fale com o professor para regularizar.':'Seu cadastro está aguardando liberação do professor.'),zap('Chamar no WhatsApp','Olá! Sou '+eu.nome+' e preciso liberar meu acesso no FunFit.'));
 const c=$('cobranca'),[t,v]=situacao(eu.pago_em);c.hidden=eu.admin||!v;c.replaceChildren();
 if(c.hidden)return;
 c.append(el('h3',t),el('p','Fale com o professor para fazer o pagamento e continuar treinando.'));
 if(PIX){const b=el('button','Copiar chave Pix');b.className='alt';b.onclick=async()=>{try{await navigator.clipboard.writeText(PIX);b.textContent='Chave copiada'}catch{b.textContent=PIX}};c.append(b)}
 c.append(zap('Pagar: chamar o professor','Olá, professor! Sou '+eu.nome+' e quero pagar minha mensalidade.'));
}
const nomeDia=d=>d===dia(0)?'Hoje':d===dia(1)?'Amanhã':new Date(d+'T12:00').toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'});
function escolher(d){$('data').value=d;
 $('dias').replaceChildren(...[0,1,2,3,4,5,6].map(n=>{const x=dia(n),j=new Date(x+'T12:00');
  const b=el('button','');b.append(el('div',j.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')),el('div',j.getDate()));
  if(x===d)b.className='on';b.onclick=()=>escolher(x);return b}));carregar()}
const abas=[...document.querySelectorAll('#admin nav button')];
const aba=n=>abas.forEach((b,i)=>{b.className=i===n?'on':'';$(['aluno','pub','gente'][i]).hidden=i!==n});
abas.forEach((b,i)=>b.onclick=()=>{diz('');aba(i);scrollTo(0,0);if(i===0)treinos();if(i===2)quemVai()});
const abasAluno=[...document.querySelectorAll('#navAluno button')];
function abaAluno(n){abasAluno.forEach((b,i)=>b.className=i===n?'on':'');$('alunoTreinos').hidden=n!==0;$('turma').hidden=n!==1;$('alunoRecordes').hidden=n!==2;$('perfil').hidden=n!==3;if(n===1)presencas();if(n===2)renderConquistas();if(n===3)renderPerfil();scrollTo(0,0)}
abasAluno.forEach((b,i)=>b.onclick=()=>{diz('');abaAluno(i)});
async function iniciar(){
 const {data:{session}}=await db.auth.getSession();
 $('login').hidden=!!session;$('sair').hidden=!session;$('app').hidden=!session;if(!session)return;
 const {data,error}=await db.from('perfis').select('*').eq('id',session.user.id).single();
 if(error)return diz(error.message);
 eu={...data,email:session.user.email};$('olaNome').textContent=(eu.nome||'atleta').split(' ')[0];const ok=eu.status==='ok';
 $('espera').hidden=ok;telaInicial();$('aluno').hidden=!ok;$('admin').hidden=!eu.admin;
 if(ok){treinos();conferirAviso();resultados();if(!eu.admin){meus();carregarMinhasPresencas();abaAluno(location.hash==='#turma'?1:0)}}if(ok&&!eu.admin){const [t,v]=situacao(eu.pago_em);$('venc').textContent=t;$('venc').className=v?'venc':''}if(eu.admin)aba(0);if(eu.admin){escolher(dia(1));alunos();quemVai()}
}
const CLASSICOS={
 Cindy:'O máximo de voltas em 20 min\n5 barras fixas\n10 flexões\n15 agachamentos',
 Fran:'21-15-9 no menor tempo\nThruster (43/30 kg)\nBarra fixa',
 Helen:'3 voltas no menor tempo\nCorrida 400 m\n21 kettlebell swings (24/16 kg)\n12 barras fixas',
 Annie:'50-40-30-20-10 no menor tempo\nPular corda (duplo)\nAbdominais',
 Karen:'No menor tempo\n150 wall balls (9/6 kg)',
 Grace:'No menor tempo\n30 clean and jerks (61/43 kg)',
 Isabel:'No menor tempo\n30 snatches (61/43 kg)',
 Chelsea:'A cada minuto, por 30 min\n5 barras fixas\n10 flexões\n15 agachamentos',
 Diane:'21-15-9 no menor tempo\nLevantamento terra (102/70 kg)\nFlexão em parada de mão',
 Jackie:'No menor tempo\nRemo 1000 m\n50 thrusters (20/15 kg)\n30 barras fixas',
 Nancy:'5 voltas no menor tempo\nCorrida 400 m\n15 agachamentos com barra acima da cabeça (43/30 kg)',
 DT:'5 voltas no menor tempo\n12 levantamentos terra (70/47 kg)\n9 hang power cleans\n6 push jerks',
 Murph:'No menor tempo\nCorrida 1,6 km\n100 barras fixas\n200 flexões\n300 agachamentos\nCorrida 1,6 km',
 Iniciante:'3 voltas sem pressa\n10 agachamentos\n8 flexões (pode apoiar os joelhos)\n15 abdominais\nCorrida 200 m',
 Pernas:'4 voltas\n15 agachamentos\n12 levantamentos terra (carga leve)\n10 box jumps',
 Cardio:'5 voltas\nCorrida 200 m\n10 burpees\n50 pulos de corda',
 Core:'4 voltas\n20 abdominais\n15 kettlebell swings\nPrancha 40 s'};
const EXERCICIOS=['Agachamento','Levantamento terra','Thruster','Wall ball','Clean and jerk','Snatch','Supino','Desenvolvimento','Remo','Barra fixa','Flexão','Kettlebell swing','Abdominal','Prancha','Burpee','Box jump','Pular corda','Corrida','Bike'];
// Pose: cabeça, ombro, quadril, joelho, pé, cotovelo, mão
const EM_PE='50,18 50,32 50,58 50,75 50,92';
const MOVS=[
 [/thruster|wall ?ball/i,'49,40 45,50 32,72 58,72 48,94 58,60 52,49','46,21 48,35 48,60 49,77 48,94 52,20 50,5'],
 [/agacha|squat/i,EM_PE+' 58,44 66,52','38,42 42,55 34,72 58,72 50,92 58,58 74,56'],
 [/flex[ãõ]|push.?up/i,'18,52 28,58 56,68 72,75 90,84 30,71 28,84','18,70 28,74 56,78 72,81 90,84 40,74 28,84'],
 [/barra|pull.?up/i,'42,28 49,34 50,60 52,76 44,89 50,20 50,6','41,1 47,16 49,42 60,54 52,67 62,19 50,6'],
 [/kettlebell|swing/i,'68,34 60,42 40,56 54,72 48,92 52,56 40,66',EM_PE+' 66,32 82,30'],
 [/terra|deadlift|clean|snatch/i,'72,42 62,48 38,58 58,70 48,92 62,64 62,80',EM_PE+' 52,46 52,60'],
 [/abdom|sit.?up/i,'14,82 26,82 52,84 68,62 82,86 32,72 22,70','40,48 44,58 52,84 68,62 82,86 56,62 64,58'],
 [/burpee/i,'18,70 28,74 56,78 72,81 90,84 40,74 28,84','50,8 50,22 50,48 50,65 50,82 56,10 52,0'],
 [/corda|jump|salto|box/i,EM_PE+' 58,46 70,56','50,6 50,20 50,46 56,60 50,76 58,34 70,42'],
 [/corrida|correr|run/i,'56,18 52,32 48,56 66,68 62,88 66,42 76,32','56,18 52,32 48,56 40,74 22,78 40,42 34,56']];
MOVS.unshift(
 [/parada de m[ãa]o|handstand/i,'50,74 50,60 50,36 50,22 50,6 58,76 52,94','44,82 46,70 48,46 50,30 50,14 62,74 52,94'],
 [/supino|bench/i,'18,68 30,72 58,72 74,62 80,92 40,82 34,64','18,68 30,72 58,72 74,62 80,92 31,58 32,44'],
 [/\bremo\b/i,'62,36 58,48 40,64 58,66 68,88 66,64 74,70','36,34 38,48 40,72 60,62 80,80 26,62 44,58'],
 [/desenvolvimento|push (press|jerk)/i,EM_PE+' 58,42 54,30',EM_PE+' 54,18 52,4'],
 [/prancha|plank/i,'18,64 28,70 56,75 72,80 90,86 28,86 16,86','18,62 28,68 56,72 72,79 90,86 28,86 16,86'],
 [/bike|bicicleta/i,'58,22 54,34 38,56 56,60 52,80 62,46 72,48','58,22 54,34 38,56 60,54 66,72 62,46 72,48']);
// Figura com corpo e músculo trabalhado destacado (SVG animado)
const MUSCULOS=[
 [/thruster|wall ?ball/i,'coxa gluteo ombro'],[/agacha|squat/i,'coxa gluteo'],[/flex[ãõ]|push.?up/i,'peito braco ombro'],
 [/parada de m|handstand/i,'ombro braco'],[/barra fixa|barras fixas|pull.?up/i,'costas braco'],[/kettlebell|swing/i,'gluteo coxa costas'],
 [/terra|deadlift|clean|snatch/i,'costas gluteo coxa'],[/supino|bench/i,'peito braco'],[/\bremo\b/i,'costas braco'],
 [/desenvolvimento|push (press|jerk)/i,'ombro braco'],[/prancha|plank|abdom|sit.?up/i,'abdomen'],[/burpee/i,'peito coxa abdomen'],
 [/corda|jump|salto|box/i,'panturrilha coxa'],[/corrida|correr|run|bike|bicicleta/i,'coxa panturrilha']];
function boneco(a,b,eq,musculos){
 const p=s=>s.split(' ').map(q=>q.split(',').map(Number)),A=p(a),B=p(b);
 // cada osso gira a partir da articulação anterior, para braços e pernas não encolherem no meio do movimento
 const ossos=eq=='fixa'?[[6,5],[5,1],[1,0],[1,2],[2,3],[3,4]]:[[4,3],[3,2],[2,1],[1,0],[1,5],[5,6]];
 const raiz=ossos[0][0];
 const pose=t=>{const P=[];P[raiz]=A[raiz].map((v,i)=>v+(B[raiz][i]-v)*t);
  for(const [de,para] of ossos){const m=Q=>[Math.hypot(Q[para][0]-Q[de][0],Q[para][1]-Q[de][1]),Math.atan2(Q[para][1]-Q[de][1],Q[para][0]-Q[de][0])];
   const [la,aa]=m(A),[lb,ab]=m(B);let giro=ab-aa;while(giro>Math.PI)giro-=2*Math.PI;while(giro<-Math.PI)giro+=2*Math.PI;
   const l=la+(lb-la)*t,g=aa+giro*t;P[para]=[P[de][0]+l*Math.cos(g),P[de][1]+l*Math.sin(g)]}
  return P};
 const N=10,ida=[...Array(N+1)].map((_,i)=>pose((1-Math.cos(Math.PI*i/N))/2));
 const quadros=[...ida,ida[N],...[...ida].reverse(),ida[0]];
 const tempos=[...ida.map((_,i)=>.4*i/N),.52,...ida.map((_,i)=>.53+.39*i/N),1].map(v=>v.toFixed(3)).join(';');
 const anim=(attr,v)=>`<animate attributeName="${attr}" values="${v.join(';')}" keyTimes="${tempos}" dur="2.6s" repeatCount="indefinite"/>`;
 const n=v=>v.toFixed(1);
 // membro com espessura variável (cápsula) entre dois pontos
 const forma=(p1,p2,r1,r2)=>{const dx=p2[0]-p1[0],dy=p2[1]-p1[1],l=Math.hypot(dx,dy)||1,x=-dy/l,y=dx/l;
  return `M${n(p1[0]+x*r1)} ${n(p1[1]+y*r1)}L${n(p2[0]+x*r2)} ${n(p2[1]+y*r2)}A${r2} ${r2} 0 0 0 ${n(p2[0]-x*r2)} ${n(p2[1]-y*r2)}L${n(p1[0]-x*r1)} ${n(p1[1]-y*r1)}A${r1} ${r1} 0 0 0 ${n(p1[0]+x*r1)} ${n(p1[1]+y*r1)}Z`};
 const entre=(P,i,k,f)=>[P[i][0]+(P[k][0]-P[i][0])*f,P[i][1]+(P[k][1]-P[i][1])*f];
 const membro=(i,k,r1,r2,cor,de=0,ate=1,dx=0)=>{const v=quadros.map(P=>{const m=q=>[q[0]+dx,q[1]-dx/2];return forma(m(entre(P,i,k,de)),m(entre(P,i,k,ate)),r1,r2)});
  return `<path d="${v[0]}" fill="${cor}" stroke="#5d6675" stroke-width=".5">${anim('d',v)}</path>`};
 const bola=(k,r,extra)=>`<circle r="${r}" cx="${n(quadros[0][k][0])}" cy="${n(quadros[0][k][1])}" ${extra}>${anim('cx',quadros.map(P=>n(P[k][0])))}${anim('cy',quadros.map(P=>n(P[k][1])))}</circle>`;
 const pele='url(#ffPele)',fundo='#9aa2b1',musc='#e8452c',tem=m=>(musculos||'').includes(m);
 const perna=(c,dx)=>membro(2,3,6,4.2,c,0,1,dx)+membro(3,4,4.2,2.4,c,0,1,dx);
 const braco=(c,dx)=>membro(1,5,3.8,2.8,c,0,1,dx)+membro(5,6,2.8,1.8,c,0,1,dx);
 const corpo=braco(fundo,5)+perna(fundo,5)+membro(1,2,7,5.2,pele)+perna(pele,0)+membro(1,0,3,2.6,pele,0,.6)+bola(0,6,`fill="${pele}" stroke="#5d6675" stroke-width=".5"`)
  +(tem('peito')?membro(1,2,5.4,3.8,musc,.06,.4):'')+(tem('costas')?membro(1,2,5,3.2,musc,.1,.68):'')+(tem('abdomen')?membro(1,2,4,3.8,musc,.45,.88):'')
  +(tem('gluteo')?bola(2,5,`fill="${musc}"`):'')+(tem('coxa')?membro(2,3,4.4,2.6,musc,.14,.86):'')+(tem('panturrilha')?membro(3,4,3.2,1.4,musc,.08,.62):'')
  +braco(pele,0)+(tem('ombro')?bola(1,4.2,`fill="${musc}"`):'')+(tem('braco')?membro(1,5,2.7,1.9,musc,.18,.85):'');
 const chao=eq=='fixa'?'':'<path d="M8 99H92" stroke="#c3c9d4" stroke-width="2" stroke-linecap="round"/>';
 const suporte=eq=='fixa'?'<path d="M22 3H86V99M74 99H96" fill="none" stroke="#3d4658" stroke-width="3.5" stroke-linecap="round"/>':'';
 const peso=eq=='peso'?bola(6,9,'fill="#2b3243" fill-opacity=".92" stroke="#11151f" stroke-width="1.5"')+bola(6,3,'fill="#c9ced8"'):'';
 return `<svg viewBox="0 -10 100 112" aria-hidden="true"><defs><linearGradient id="ffPele" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4e7ed"/><stop offset="1" stop-color="#a9b1c0"/></linearGradient></defs>${chao}${suporte}${corpo}${peso}</svg>`}
function figura(linha){
 const m=MOVS.find(m=>m[0].test(linha));if(!m)return;
 const eq=/thruster|terra|deadlift|clean|snatch|supino|desenvolvimento|push (press|jerk)/i.test(linha)?'peso':/barra fixa|barras fixas|pull.?up/i.test(linha)?'fixa':'';
 const c=el('div','');c.className='figura';c.innerHTML=boneco(m[1],m[2],eq,MUSCULOS.find(x=>x[0].test(linha))?.[1]);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)c.firstChild.pauseAnimations();return c}
function abrir(titulo,texto){
 $('titulo').textContent=titulo;
 $('movs').replaceChildren(...texto.split('\n').filter(x=>x.trim()).map(linha=>{
  const d=el('div','');d.className='mov';const f=figura(linha);if(f)d.append(f);
  d.append(el('span',linha));return d}));
 preparar(titulo,texto);$('treino').showModal();$('treino').scrollTop=0}
function cartao(titulo,texto,corpo){
 const c=el('div','');c.className='card';c.setAttribute('role','button');c.tabIndex=0;
 c.append(el('h3',titulo),corpo?el('pre',texto):'',el('small','Toque para abrir'));
 c.onclick=()=>abrir(titulo,texto);c.onkeydown=e=>{if(e.key==='Enter')c.onclick()};return c}
$('fechar').onclick=()=>$('treino').close();
$('classicos').replaceChildren(...Object.entries(CLASSICOS).map(([n,t])=>cartao(n,t)));
$('modelos').append(...Object.keys(CLASSICOS).map(n=>el('option',n)));
$('modelos').onchange=()=>{const n=$('modelos').value;if(!n)return;const c=caixas().find(c=>!c.value.trim())||caixa();c.value=n+'\n'+CLASSICOS[n];$('modelos').value=''};
$('ex').append(...EXERCICIOS.map(n=>el('option',n)));
$('por').onclick=()=>{const c=caixas().at(-1)||caixa(),linha=[$('ex').value,$('reps').value.trim(),$('carga').value.trim()].filter(Boolean).join(', ');
 c.value=(c.value.trim()?c.value.trim()+'\n':'')+linha;$('reps').value=$('carga').value='';diz('')};
$('quem').onchange=()=>carregar();
// Vencimento: 30 dias corridos após o último pagamento
function situacao(pago){
 if(!pago)return ['Sem pagamento registrado',true];
 const v=new Date(pago+'T12:00');v.setDate(v.getDate()+30);
 const n=Math.round((v-new Date(dia(0)+'T12:00'))/864e5),d=v.toLocaleDateString('pt-BR');
 return n<0?['Mensalidade vencida em '+d,true]:[n?`Vence em ${d} (${n} dia${n>1?'s':''})`:'Vence hoje',n===0]}
const caixas=()=>[...$('caixas').querySelectorAll('textarea')];
// Vários treinos no mesmo dia ficam no mesmo registro, separados por uma linha ---
const separar=t=>(t||'').split(/\n\s*---\s*(?:\n|$)/).filter(x=>x.trim());
function caixa(v=''){const c=el('textarea','');c.rows=8;c.placeholder='Aquecimento\nForça\nWOD';c.value=v;c.dataset.salvo=v;
 const w=deslizavel(c,async()=>{const salvo=c.dataset.salvo;
  if((c.value.trim()||salvo)&&!confirm('Apagar este treino? Não dá para desfazer.'))return;
  if(salvo&&!await apagarUm($('data').value,$('quem').value,salvo))return;
  w.remove();if(!$('caixas').children.length)caixa()});
 $('caixas').append(w);return c}
$('mais').onclick=()=>caixa().focus();
async function inscrever(){
 await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready;
 let v=await r.pushManager.getSubscription();
 // inscrição feita com a chave antiga: refaz
 if(v&&btoa(String.fromCharCode(...new Uint8Array(v.options.applicationServerKey))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')!==VAPID){await v.unsubscribe();v=null}
 const s=v||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:VAPID});
 const {error}=await db.from('inscricoes').upsert({endpoint:s.endpoint,user_id:eu.id,sub:s.toJSON()});
 if(error)throw error;$('pedir').hidden=true}
async function conferirAviso(){$('pedir').hidden=window.Notification?.permission==='granted';
 if(window.Notification?.permission==='granted')try{await inscrever()}catch(e){$('pedir').hidden=false;diz('Aviso não ativado: '+e.message)}}
async function treinos(){
 const {data,error}=await db.from('treinos').select('*').gte('data',dia(0)).order('data').limit(7);
 if(error)return diz(error.message);
 $('lista').replaceChildren(...data.flatMap(t=>separar(t.texto).map((x,i,todos)=>{const c=cartao(nomeDia(t.data)+(todos.length>1?`, treino ${i+1}`:''),x,true);
  return eu.admin?deslizavel(c,async()=>{if(confirm('Apagar este treino? Não dá para desfazer.')&&await apagarUm(t.data,'',x))carregar()}):c})));
 if(!data.length)$('lista').textContent='Nenhum treino da turma publicado ainda.';
}
// Presença salva no Supabase (tabela presencas), para o professor ver
let minhasPres=new Map();
async function carregarMinhasPresencas(){
 const {data,error}=await db.from('presencas').select('data,vai').eq('aluno_id',eu.id);
 if(error){diz('Não foi possível carregar as presenças: '+error.message);return false}
 minhasPres=new Map(data.map(p=>[p.data,p.vai]));
 $('statPresencas').textContent=data.filter(p=>p.vai&&p.data>=dia(0)).length;renderConquistas();return true}
async function salvarPresenca(data,vai){
 const {error}=await db.from('presencas').upsert({aluno_id:eu.id,data,vai,atualizado_em:new Date().toISOString()},{onConflict:'aluno_id,data'});
 if(error)return diz('Não foi possível enviar sua resposta: '+error.message);
 diz('');await presencas()}
let vezPres=0;
async function presencas(){
 const n=++vezPres,box=$('presencas');
 if(!await carregarMinhasPresencas()||n!==vezPres)return;
 const {data,error}=await db.from('treinos').select('data,texto').gte('data',dia(0)).order('data').limit(14);
 if(error){box.textContent='Não foi possível carregar os treinos: '+error.message;return}
 const pessoais=await db.from('treinos_aluno').select('data,texto').eq('aluno_id',eu.id).gte('data',dia(0)).order('data').limit(14);
 if(pessoais.error){box.textContent='Não foi possível carregar seus treinos: '+pessoais.error.message;return}
 if(n!==vezPres)return;box.replaceChildren();
 const mapa=new Map();
 for(const t of data||[]){const anterior=mapa.get(t.data)||[];mapa.set(t.data,[...anterior,...separar(t.texto).map(x=>({texto:x,pessoal:false}))])}
 for(const t of pessoais.data||[]){const anterior=mapa.get(t.data)||[];mapa.set(t.data,[...anterior,...separar(t.texto).map(x=>({texto:x,pessoal:true}))])}
 const dias=[...mapa.keys()].sort();
 if(!dias.length){box.append(el('div','Nenhum treino publicado para os próximos dias.'));box.firstChild.className='empty';return}
 for(const data of dias){const itens=mapa.get(data),card=el('div','');card.className='card';
  const head=el('div','');head.className='eyebrow';head.textContent=nomeDia(data).toUpperCase();card.append(head);
  card.append(el('h3',itens.length>1?`${itens.length} treinos programados`:'Treino programado'));
  itens.forEach((it,i)=>{const p=el('p',it.texto);p.style.whiteSpace='pre-line';p.style.margin='10px 0';card.append(p);if(i<itens.length-1)card.append(el('hr',''))});
  const resp=minhasPres.get(data),atual=resp===true?'sim':resp===false?'nao':null;
  const status=el('div',atual==='sim'?'Você confirmou presença.':atual==='nao'?'Você avisou que não vai comparecer.':'Você ainda não respondeu.');status.className='status-pill';card.append(status);
  const actions=el('div','');actions.className='presence-actions';
  const sim=el('button',atual==='sim'?'✓ Vou comparecer':'Vou comparecer');sim.className='yes'+(atual==='sim'?' selected':'');sim.onclick=()=>salvarPresenca(data,true);
  const nao=el('button',atual==='nao'?'✓ Não vou':'Não vou');nao.className='no'+(atual==='nao'?' selected':'');nao.onclick=()=>salvarPresenca(data,false);
  actions.append(sim,nao);card.append(actions);box.append(card);
 }
}
let pedido=0;
async function carregar(){const n=++pedido,quem=$('quem').value,d=$('data').value;$('salvar').disabled=true;$('caixas').replaceChildren();
 let q=db.from(quem?'treinos_aluno':'treinos').select('texto').eq('data',d);if(quem)q=q.eq('aluno_id',quem);
 const {data,error}=await q.maybeSingle();if(n!==pedido)return;if(error)return diz(error.message);
 publicados();const l=separar(data?.texto);$('caixas').replaceChildren();(l.length?l:['']).forEach(caixa);$('salvar').disabled=false}
async function meus(){
 const {data,error}=await db.from('treinos_aluno').select('*').eq('aluno_id',eu.id).gte('data',dia(0)).order('data').limit(7);
 if(error)return diz(error.message);
 $('meus').replaceChildren(...data.flatMap(t=>separar(t.texto).map(x=>cartao('Seu treino: '+nomeDia(t.data),x,true))))}
async function alunos(){
 const {data,error}=await db.from('perfis').select('*').eq('admin',false).order('status',{ascending:false}).order('nome');
 if(error)return diz(error.message);
 const atual=$('quem').value;$('quem').replaceChildren(new Option('Turma toda',''),...data.filter(a=>a.status==='ok').map(a=>new Option(a.nome,a.id)));$('quem').value=atual;if($('quem').selectedIndex<0){$('quem').value='';carregar()}
 $('alunos').replaceChildren(...data.map(a=>{
  const d=el('div','');d.className='card aluno';const t=el('div',a.nome);t.append(el('small',{pend:'Pendente',ok:'Liberado',bloq:'Bloqueado'}[a.status]));
  const b=el('button',a.status==='ok'?'Bloquear':'Liberar');if(a.status==='ok')b.className='alt';
  b.onclick=async()=>{const {error}=await db.from('perfis').update({status:a.status==='ok'?'bloq':'ok'}).eq('id',a.id);error?diz(error.message):(alunos(),quemVai())};
  const [st,v]=situacao(a.pago_em),info=el('small',st);if(v)info.className='venc';t.append(info);
  const pagar=async quando=>{const {data,error}=await db.from('perfis').update({pago_em:quando||null}).eq('id',a.id).select();
   if(error||!data.length)return diz(error?error.message:'Não foi possível salvar o pagamento.');diz('Pagamento salvo.');alunos()};
  const q=el('input','');q.type='date';q.value=a.pago_em||'';q.max=dia(0);q.setAttribute('aria-label','Data do último pagamento');q.onchange=()=>pagar(q.value);
  const h=el('button','Pagou hoje');h.onclick=()=>pagar(dia(0));
  const f=el('select','');f.setAttribute('aria-label','Dias que faltam para vencer');
  f.append(new Option('Dias que faltam…',''),...Array.from({length:30},(_,i)=>new Option((i+1)+(i?' dias':' dia'),i+1)));
  f.onchange=()=>f.value&&pagar(dia(Number(f.value)-30));
  const x=el('button','🎟️ Aula teste hoje (R$ 30)');x.className='alt';x.onclick=()=>{if(a.pago_em&&!situacao(a.pago_em)[0].startsWith('Mensalidade vencida'))return diz('Esse aluno já está em dia.');pagar(dia(-30))};
  d.append(t,b,q,h,f,x);return d}));
 resumo(data);
 if(!data.length)$('alunos').textContent='Nenhum aluno cadastrado ainda.';
}
travar('entrar',async()=>{const {error}=await db.auth.signInWithPassword({email:$('email').value,password:$('senha').value});error?diz(error.message==='Invalid login credentials'?'E-mail ou senha incorretos.':error.message):(diz(''),iniciar())});
travar('criar',async()=>{if(!$('nome').value.trim())return diz('Preencha o nome.');
 if($('senha').value.length<6)return diz('A senha precisa de pelo menos 6 caracteres.');
 const {data,error}=await db.auth.signUp({email:$('email').value,password:$('senha').value,options:{data:{nome:$('nome').value.trim()}}});
 if(error)return diz(error.message);data.session?iniciar():diz('Confirme no seu e-mail e depois entre.')});
$('sair').onclick=async()=>{const s=await (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();
 if(s){await db.from('inscricoes').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}
 await db.auth.signOut();location.reload()};
$('data').onchange=carregar;
travar('salvar',async()=>{const quem=$('quem').value,data=$('data').value,texto=caixas().map(c=>c.value.trim()).filter(Boolean).join('\n---\n');
 if(!data||(!texto&&!quem))return diz('Preencha o treino.');
 // nome do aviso: primeira linha dos treinos novos ou alterados
 const mudados=caixas().filter(c=>c.value.trim()&&c.value.trim()!==c.dataset.salvo.trim());
 const nome=(mudados.length?mudados:caixas().filter(c=>c.value.trim())).map(c=>c.value.trim().split('\n')[0]).join(' + ').slice(0,80);
 const t=db.from(quem?'treinos_aluno':'treinos');
 const {error}=!texto?await t.delete().eq('aluno_id',quem).eq('data',data):await t.upsert(quem?{aluno_id:quem,data,texto}:{data,texto},quem?{onConflict:'aluno_id,data'}:undefined);
 diz(error?error.message:texto?'Treino publicado.':'Treino do aluno removido.');if(!error){caixas().forEach(c=>c.dataset.salvo=c.value.trim());treinos();publicados();quemVai();
  if(texto){diz('Treino publicado. Avisando os alunos…');const r=await db.functions.invoke('avisar-treino',{body:{aluno_id:quem||null,nome}});
   diz(r.error?'Treino publicado, mas o aviso não foi enviado.':`Treino publicado. Aviso enviado para ${r.data.enviados} aparelho(s).`)}}});
$('avisar').onclick=async()=>{try{
 if(!('PushManager' in window))return diz('No iPhone: Compartilhar > Adicionar à Tela de Início e abra pelo ícone.');
 if(await Notification.requestPermission()!=='granted')return diz(Notification.permission==='denied'?'As notificações estão bloqueadas. Apague o ícone do FunFit, adicione de novo à Tela de Início e toque em Permitir.':'Toque no botão de novo e escolha Permitir.');
 await inscrever();diz('Aviso ativado.')}catch(e){diz(e.message)}};
// Cronômetro: regressivo quando o treino tem "em/por N min"
let limite=0,soma=0,inicio=0,tique,modoTimer='livre',cicloTimer=0;
const MODOS={livre:{seg:0,info:'Cronômetro livre para registrar seu tempo.'},amrap:{seg:720,info:'AMRAP: faça o máximo de voltas possível em 12 minutos.'},tabata:{seg:240,info:'TABATA: 8 ciclos de 20 segundos de esforço e 10 de descanso.'},emom:{seg:600,info:'EMOM: 10 minutos. Comece a tarefa no início de cada minuto.'}};
function selecionarModo(m){modoTimer=m;limite=MODOS[m].seg;soma=0;cicloTimer=0;parar();$('timerInfo').textContent=MODOS[m].info;$('relogio').textContent=mmss(limite);document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===m))}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>selecionarModo(b.dataset.mode));
const mmss=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
const passado=()=>Math.floor((soma+(inicio?Date.now()-inicio:0))/1000);
function mostrar(){const p=passado();$('relogio').textContent=mmss(limite?Math.max(limite-p,0):p);if(modoTimer==='tabata'&&inicio){const fase=p%30<20?'Esforço':'Descanso';$('timerInfo').textContent=`TABATA • ${fase} • Ciclo ${Math.min(8,Math.floor(p/30)+1)} de 8`}if(limite&&p>=limite&&inicio){parar();$('timerInfo').textContent='Tempo concluído! Bom trabalho. 💪';if(navigator.vibrate)navigator.vibrate([180,80,180])}}
function parar(){if(inicio)soma+=Date.now()-inicio;inicio=0;clearInterval(tique);$('play').textContent='Iniciar';mostrar()}
function zerar(){parar();soma=0;mostrar();if(modoTimer==='tabata')$('timerInfo').textContent=MODOS.tabata.info}
$('play').onclick=()=>{if(inicio){parar();if(!limite)$('rvalor').value=mmss(passado());return}if(limite&&passado()>=limite)soma=0;inicio=Date.now();$('play').textContent='Parar';tique=setInterval(mostrar,250)};
$('zerar').onclick=zerar;$('treino').onclose=parar;
// Resultados e recordes
let meusR=[];
const ver=r=>r.tipo==='tempo'?mmss(r.valor):String(r.valor);
const melhor=l=>l.reduce((a,b)=>(a.tipo==='tempo'?b.valor<a.valor:b.valor>a.valor)?b:a);
const grupo=n=>meusR.filter(r=>r.nome.toLowerCase()===n.trim().toLowerCase());
function historico(){const n=$('rnome').value,l=grupo(n);$('apagar').hidden=!l.length;
 $('hist').textContent=l.length?['tempo','numero'].map(t=>l.filter(r=>r.tipo===t)).filter(x=>x.length).map(x=>`Recorde: ${ver(melhor(x))}. Evolução: ${x.slice(-5).map(ver).join(' → ')}`).join(' '):''}
async function resultados(){const {data,error}=await db.from('resultados').select('*').eq('user_id',eu.id).order('criado_em');
 if(error)return $('aviso').textContent=error.message;
 meusR=data||[];$('statResultados').textContent=meusR.length;$('statRecordes').textContent=new Set(meusR.map(r=>r.nome+'|'+r.tipo)).size;const nomes=[...new Set(meusR.map(r=>r.nome+'|'+r.tipo))];
 $('recordes').replaceChildren(...nomes.map(k=>{const [n,t]=k.split('|');const c=el('div',`${n}: ${ver(melhor(meusR.filter(r=>r.nome===n&&r.tipo===t)))}`);c.className='card';return c}));renderConquistas();historico()}
function renderConquistas(){
 const pres=[...minhasPres.values()].filter(Boolean).length;
 const defs=[['🌱','Primeiro passo','Salve seu primeiro resultado',meusR.length>=1],['🔥','Em movimento','Salve 5 resultados',meusR.length>=5],['💪','Consistência','Salve 10 resultados',meusR.length>=10],['🏅','Atleta dedicado','Salve 25 resultados',meusR.length>=25],['🙌','Presença confirmada','Confirme 1 treino',pres>=1],['⭐','Sempre presente','Confirme 5 treinos',pres>=5]];
 $('statMedalhas').textContent=defs.filter(x=>x[3]).length+'/6';$('medalhas').replaceChildren(...defs.map(x=>{const d=el('div','');d.className='medal'+(x[3]?'':' locked');const icon=el('div',x[0]);icon.className='emoji';d.append(icon,el('strong',x[1]),el('p',x[2]));return d}));
}
function renderPerfil(){const n=eu?.nome||'Atleta';$('perfilNome').textContent=n;$('avatar').textContent=n.trim().charAt(0).toUpperCase()||'A';$('perfilEmail').textContent=eu?.email||'Conta FunFit';$('perfilStatus').textContent=eu?.admin?'Professor':'Aluno liberado';$('perfilResumo').textContent=`${meusR.length} resultados salvos • ${new Set(meusR.map(r=>r.nome)).size} exercícios/WODs registrados.`}
function preparar(titulo,texto){selecionarModo('livre');zerar();const m=texto.match(/(?:em|por) (\d+) min/i);if(m){limite=m[1]*60;$('timerInfo').textContent='Tempo sugerido identificado no treino.'}mostrar();
 $('rnome').value=CLASSICOS[titulo]?titulo:'';$('rvalor').value=$('aviso').textContent='';
 $('nomes').replaceChildren(...[...Object.keys(CLASSICOS),...EXERCICIOS].map(n=>new Option(n)));resultados()}
$('rnome').oninput=historico;
travar('gravar',async()=>{const n=$('rnome').value.trim(),v=$('rvalor').value.trim().replace(',','.'),t=v.match(/^(\d+):([0-5]\d)$/),valor=t?+t[1]*60+ +t[2]:Number(v);
 if(!n||!(valor>0))return $('aviso').textContent='Preencha o nome e um resultado como 5:32 ou 60.';
 const {error}=await db.from('resultados').insert({nome:grupo(n)[0]?.nome||n,valor,tipo:t?'tempo':'numero'});
 $('aviso').textContent=error?error.message:'Resultado salvo.';if(!error){$('rvalor').value='';resultados()}});
$('apagar').onclick=async()=>{const r=grupo($('rnome').value).at(-1);const {error}=await db.from('resultados').delete().eq('id',r.id);error?$('aviso').textContent=error.message:resultados()};
// Senha
$('esqueci').onclick=async()=>{if(!$('email').value)return diz('Digite seu e-mail.');
 const {error}=await db.auth.resetPasswordForEmail($('email').value,{redirectTo:location.origin+location.pathname});diz(error?error.message:'Enviamos um link para o seu e-mail.')};
db.auth.onAuthStateChange(ev=>{if(ev!=='PASSWORD_RECOVERY'||$('nova'))return;
 const i=el('input',''),b=el('button','Salvar nova senha');i.id='nova';i.type='password';i.placeholder='Nova senha (mín. 6)';$('msg').after(i,b);
 b.onclick=async()=>{const {error}=await db.auth.updateUser({password:i.value});if(error)return diz(error.message);i.remove();b.remove();diz('Senha alterada.')}});
navigator.serviceWorker?.register('sw.js').catch(()=>{});
iniciar();

// Microinterações: entrada suave de cartões e feedback tátil opcional.
(()=>{
 const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(!reduce && 'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ff-visible');io.unobserve(e.target)}}),{threshold:.08});
  const watch=root=>root.querySelectorAll('.card,.hero,.stat,.medal,.notice').forEach(el=>{if(!el.dataset.ffMotion){el.dataset.ffMotion='1';io.observe(el)}});
  watch(document);new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches?.('.card,.hero,.stat,.medal,.notice'))watch(n.parentElement||document);else watch(n)}}))).observe(document.body,{childList:true,subtree:true});
 }
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(navigator.vibrate && /Vou comparecer|Não vou|Iniciar|Salvar resultado/.test(b.textContent))navigator.vibrate(12)});
})();

// ===== Área do professor =====
async function apagarTreino(data,quem){
 if(!confirm('Apagar o treino de '+nomeDia(data)+'? Não dá para desfazer.'))return;
 let q=db.from(quem?'treinos_aluno':'treinos').delete().eq('data',data);if(quem)q=q.eq('aluno_id',quem);
 const r=await q.select();
 if(r.error||!r.data.length)return diz(r.error?r.error.message:'Nada foi apagado. Confira a permissão no banco.');
 await carregar();treinos();quemVai();diz('Treino apagado.');
}
let vez=0;
async function publicados(){
 const n=++vez,quem=$('quem').value;
 let q=db.from(quem?'treinos_aluno':'treinos').select('data,texto').gte('data',dia(0)).order('data');if(quem)q=q.eq('aluno_id',quem);
 const {data,error}=await q;if(n!==vez)return;
 const box=$('publicados');box.replaceChildren(el('h2','Treinos publicados'));
 if(error)return box.append(el('p',error.message));
 if(!data.length)return box.append(el('p','Nenhum treino publicado. Escolha um dia e publique.'));
 box.append(...data.map(t=>{const c=el('div','');c.className='card pubcard';
  const ed=el('button','Editar'),ap=el('button','Apagar');ap.className='perigo';
  ed.onclick=()=>{escolher(t.data);scrollTo({top:0,behavior:'smooth'})};ap.onclick=()=>apagarTreino(t.data,quem);
  const l=el('div','');l.className='acoes';l.append(ed,ap);c.append(el('h3',nomeDia(t.data)),el('pre',t.texto),l);return deslizavel(c,()=>apagarTreino(t.data,quem))}));
}
function resumo(lista){
 const al=lista.filter(a=>!a.admin),n=[['Liberados',al.filter(a=>a.status==='ok').length],['Pendentes',al.filter(a=>a.status==='pend').length],['Vencidos',al.filter(a=>situacao(a.pago_em)[1]).length]];
 $('resumo').replaceChildren(...n.map(([t,v])=>{const d=el('div','');d.className='stat';d.append(el('small',t),el('strong',v));return d}));
}
const pub=$('pub'),lista=el('div','');lista.id='publicados';pub.append(lista);
const res=el('div','');res.id='resumo';
const busca=el('input','');busca.type='search';busca.placeholder='Buscar aluno pelo nome';
busca.oninput=()=>[...$('alunos').children].forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(busca.value.toLowerCase()));
$('alunos').before(res,busca);
// Biblioteca de exercícios: toque no card para montar o treino
const bib=el('div','');bib.className='biblioteca';
bib.append(...EXERCICIOS.map((nome,i)=>{const b=el('button','');b.type='button';b.className='ex';b.style.animationDelay=i*40+'ms';
 const f=figura(nome);if(f)b.append(f);b.append(el('span',nome));
 b.onclick=()=>{$('ex').value=nome;$('reps').scrollIntoView({behavior:'smooth',block:'center'});diz(nome+' escolhido. Coloque as repetições e adicione.')};return b}));
$('salvar').after(el('h2','Exercícios'),bib);

// ===== Quem vai e quem não vai (professor) =====
let vezQuem=0;
async function quemVai(){
 const n=++vezQuem,box=$('quemvai');
 const [al,pr,tr,pe]=await Promise.all([
  db.from('perfis').select('id,nome').eq('admin',false).eq('status','ok').order('nome'),
  db.from('presencas').select('aluno_id,data,vai').gte('data',dia(0)),
  db.from('treinos').select('data').gte('data',dia(0)),
  db.from('treinos_aluno').select('data').gte('data',dia(0))]);
 if(n!==vezQuem)return;
 const erro=al.error||pr.error||tr.error||pe.error;
 const titulo=el('div','');titulo.className='section-title';
 const at=el('button','Atualizar');at.className='alt mini';at.onclick=quemVai;titulo.append(el('h2','Quem vai'),at);
 box.replaceChildren(titulo);
 if(erro)return box.append(el('p',erro.message));
 const dias=[...new Set([...tr.data,...pe.data,...pr.data].map(x=>x.data))].sort();
 if(!dias.length){const v=el('div','Nenhum treino publicado para os próximos dias.');v.className='empty';return box.append(v)}
 box.append(...dias.map(d=>{
  const c=el('div','');c.className='card';c.append(el('h3',nomeDia(d)));
  const resp=new Map(pr.data.filter(p=>p.data===d).map(p=>[p.aluno_id,p.vai]));
  for(const [rotulo,valor,cls] of [['✅ Vão',true,'vao'],['❌ Não vão',false,'naovao'],['⏳ Sem resposta',undefined,'sem']]){
   const nomes=al.data.filter(a=>resp.get(a.id)===valor).map(a=>a.nome);
   const g=el('div','');g.className='grupo '+cls;g.append(el('strong',`${rotulo} (${nomes.length})`),el('p',nomes.join(', ')||'—'));c.append(g)}
  return c}));
}
const qv=el('div','');qv.id='quemvai';$('gente').prepend(qv);

// ===== Puxar para a esquerda para apagar (professor) =====
function deslizavel(conteudo,aoApagar){
 const w=el('div',''),x=el('button','🗑 Apagar');w.className='swipe';x.type='button';x.className='swipe-del';x.onclick=()=>{fechar();aoApagar()};
 w.append(x,conteudo);
 const L=96;let x0,y0,base=0,pos=0,estado=null,ignorar=false;
 const por=v=>{pos=v;conteudo.style.transform=v?`translateX(${v}px)`:'';w.classList.toggle('puxado',v<0)};
 const fechar=()=>{base=0;por(0)};
 conteudo.addEventListener('pointerdown',e=>{ignorar=false;if(document.activeElement===conteudo&&conteudo.tagName==='TEXTAREA')return;x0=e.clientX;y0=e.clientY;estado='espera'});
 conteudo.addEventListener('pointermove',e=>{if(!estado)return;const dx=e.clientX-x0,dy=e.clientY-y0;
  if(estado==='espera'){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx))return estado=null;if(Math.abs(dx)<10)return;estado='puxando';w.classList.add('arrastando');conteudo.setPointerCapture?.(e.pointerId)}
  por(Math.max(-L,Math.min(0,base+dx)))});
 const soltar=()=>{if(estado==='puxando'){ignorar=true;w.classList.remove('arrastando');base=pos<-L/2?-L:0;por(base)}estado=null};
 conteudo.addEventListener('pointerup',soltar);conteudo.addEventListener('pointercancel',soltar);
 // um puxão não abre o treino; um toque com o quadro aberto só fecha
 conteudo.addEventListener('click',e=>{if(ignorar||base){e.stopImmediatePropagation();e.preventDefault();if(!ignorar)fechar();ignorar=false}},true);
 return w}
// Apaga só um treino do dia; os outros treinos do mesmo dia continuam
async function apagarUm(data,quem,texto){
 const tabela=quem?'treinos_aluno':'treinos',filtra=q=>quem?q.eq('data',data).eq('aluno_id',quem):q.eq('data',data);
 const atual=await filtra(db.from(tabela).select('texto')).maybeSingle();
 if(atual.error)return diz(atual.error.message),false;
 const l=separar(atual.data?.texto),i=l.findIndex(t=>t.trim()===texto.trim());
 if(i<0)return diz('Esse treino mudou. Atualize a tela e tente de novo.'),false;
 l.splice(i,1);
 const r=await filtra(l.length?db.from(tabela).update({texto:l.join('\n---\n')}):db.from(tabela).delete()).select();
 if(r.error||!r.data.length)return diz(r.error?r.error.message:'Nada foi apagado. Confira a permissão no banco.'),false;
 treinos();publicados();quemVai();diz('Treino apagado.');return true}

// Enter entra na conta; tocar no aviso abre "Minha turma"
['email','senha'].forEach(i=>$(i).addEventListener('keydown',e=>{if(e.key==='Enter')$($('criar').hidden?'entrar':'criar').click()}));
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data==='#turma'&&eu&&!eu.admin&&eu.status==='ok'){$('treino').close();abaAluno(1)}});
let someMsg;new MutationObserver(()=>{clearTimeout(someMsg);someMsg=setTimeout(()=>diz(''),6000)}).observe($('msg'),{childList:true});

// Alterna entre a tela de entrar e a de cadastro
$('trocar').onclick=()=>{const novo=$('criar').hidden;diz('');
 $('nome').hidden=$('criar').hidden=!novo;$('entrar').hidden=$('esqueci').hidden=novo;
 $('tituloLogin').textContent=novo?'Criar conta':'Bora treinar';
 $('senha').placeholder=novo?'Crie uma senha (mín. 6)':'Senha';$('senha').autocomplete=novo?'new-password':'current-password';
 $('trocar').textContent=novo?'Já tenho login':'Não tem login? Clique aqui'};
