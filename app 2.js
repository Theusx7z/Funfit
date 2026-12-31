const db=supabase.createClient('https://sdzsqqnkdijwfwrgpepr.supabase.co','sb_publishable_KnXg6IOK6ekrVo6sf43B1w_xej1Nth6');
const VAPID='BCjSaktF0Ao1Gl9j3YtHPv4aZWUgAGTYB3_A8S7leDtx98aEYqBkHL-JQPa97D-ILaiHKH2KDYRXr_RZP_-fQGo',$=i=>document.getElementById(i),diz=t=>$('msg').textContent=t;
const dia=n=>new Date(Date.now()+n*864e5).toLocaleDateString('sv');
const el=(t,x)=>{const e=document.createElement(t);e.textContent=x;return e};
let eu;
// ===== PREENCHA AQUI =====
const WHATS='5518996377806'; // WhatsApp do professor: 55 + DDD + número, só dígitos
const HORARIOS='Seg a sex: (coloque os horários)\nSábado: (coloque o horário)';
const PIX=''; // chave Pix (opcional)
const FRASES=['Um treino de cada vez.','Constância vence intensidade.','Capriche na técnica antes da carga.','Hoje conta.','Descanso também faz parte do treino.'];
function zap(texto,msg){const a=el('a',texto);a.className='zap';a.target='_blank';a.rel='noopener';a.href='https://wa.me/'+WHATS+'?text='+encodeURIComponent(msg);return a}
function telaInicial(){
 $('frase').textContent=FRASES[new Date().getDate()%FRASES.length];
 $('academia').replaceChildren(el('h3','Horários da academia'),el('pre',HORARIOS),zap('Falar com o professor','Olá, professor! Sou '+eu.nome+' e queria tirar uma dúvida.'));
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
abas.forEach((b,i)=>b.onclick=()=>{diz('');aba(i);scrollTo(0,0)});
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
 if(ok){treinos();conferirAviso();resultados();if(!eu.admin){meus();abaAluno(0)}}if(ok&&!eu.admin){const [t,v]=situacao(eu.pago_em);$('venc').textContent=t;$('venc').className=v?'venc':''}if(eu.admin)aba(0);if(eu.admin){escolher(dia(1));alunos()}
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
function boneco(a,b,eq){
 const p=s=>s.split(' ').map(q=>q.split(',')),A=p(a),B=p(b);
 const anim=(n,x,y)=>`<animate attributeName="${n}" values="${x};${y};${y};${x};${x}" keyTimes="0;.4;.55;.9;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1;.45 0 .55 1;0 0 1 1" dur="2.2s" repeatCount="indefinite"/>`;
 const l=i=>{const f=P=>i.map(k=>P[k].join(',')).join(' ');return `<polyline points="${f(A)}">${anim('points',f(A),f(B))}</polyline>`};
 const c=(k,r,extra)=>`<circle r="${r}" cx="${A[k][0]}" cy="${A[k][1]}" ${extra}>${anim('cx',A[k][0],B[k][0])}${anim('cy',A[k][1],B[k][1])}</circle>`;
 const chao=eq=='fixa'?'':'<path d="M14 97H86" style="stroke:#33415f;stroke-width:3"/>';
 const suporte=eq=='fixa'?'<path d="M50 6H86V97M74 97H96" style="stroke:#7d8bab;stroke-width:4"/><circle cx="50" cy="6" r="3.5" style="fill:#eef2ff;stroke:none"/>':'';
 const peso=eq=='peso'?c(6,10,'style="stroke:#eef2ff;stroke-width:3"')+c(6,2.5,'style="fill:#eef2ff;stroke:none"'):'';
 return `<svg viewBox="0 -10 100 110" aria-hidden="true">${chao}${suporte}${l([1,2,3,4])}${l([1,5,6])}${c(0,7,'')}${peso}</svg>`}
// Fotos dos exercícios (base free-exercise-db): duas posições que se alternam
const FOTOS=[
 [/thruster/i,'Kettlebell_Thruster'],
 [/agacha|squat/i,'Barbell_Full_Squat'],[/terra|deadlift/i,'Barbell_Deadlift'],[/supino|bench/i,'Barbell_Bench_Press_-_Medium_Grip'],
 [/barra fixa|barras fixas|pull.?up/i,'Pullups'],[/flex[ãõ]o|flex[õo]es|push.?up/i,'Pushups'],[/desenvolvimento/i,'Standing_Military_Press'],
 [/\bremo\b/i,'Bent_Over_Barbell_Row'],[/clean.*jerk/i,'Clean_and_Jerk'],[/snatch/i,'Snatch'],[/kettlebell|swing/i,'One-Arm_Kettlebell_Swings'],
 [/abdom|sit.?up/i,'Sit-Up'],[/prancha|plank/i,'Plank'],[/box/i,'Front_Box_Jump'],[/corda/i,'Rope_Jumping'],[/bike|bicicleta/i,'Bicycling_Stationary']];
function fotos(d,linha){
 const f=!/parada de m/i.test(linha)&&FOTOS.find(f=>f[0].test(linha));if(!f)return;
 const caixaFoto=(cls,imgs)=>{const c=el('div','');c.className=cls;c.append(...imgs);d.querySelector('svg')?.remove();d.querySelector('.fotos')?.remove();d.prepend(c)};
 const carrega=src=>new Promise((ok,erro)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=erro;i.alt='';i.src=src});
 const base='https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'+f[1]+'/';
 // 1º um GIF seu (gifs/Nome.gif); se não houver, duas fotos alternadas; senão fica o boneco
 carrega('gifs/'+f[1]+'.gif').then(g=>caixaFoto('fotos',[g])).catch(()=>Promise.all([0,1].map(n=>carrega(base+n+'.jpg'))).then(i=>caixaFoto('fotos',i)).catch(()=>{}));
}
function abrir(titulo,texto){
 $('titulo').textContent=titulo;
 $('movs').replaceChildren(...texto.split('\n').filter(x=>x.trim()).map(linha=>{
  const m=MOVS.find(m=>m[0].test(linha)),d=el('div','');d.className='mov';
  if(m){d.innerHTML=boneco(m[1],m[2],/thruster|terra|deadlift|clean|snatch|supino|desenvolvimento|push jerk/i.test(linha)?'peso':/barra fixa|barras fixas|pull.?up/i.test(linha)?'fixa':'');if(matchMedia('(prefers-reduced-motion:reduce)').matches)d.firstChild.pauseAnimations()}
  d.append(el('span',linha));fotos(d,linha);return d}));
 preparar(titulo,texto);$('treino').showModal();$('treino').scrollTop=0}
function cartao(titulo,texto,corpo){
 const c=el('div','');c.className='card';c.setAttribute('role','button');c.tabIndex=0;
 c.append(el('h3',titulo),corpo?el('pre',texto):'',el('small','Toque para abrir'));
 c.onclick=()=>abrir(titulo,texto);c.onkeydown=e=>{if(e.key==='Enter')c.onclick()};return c}
$('fechar').onclick=()=>$('treino').close();
$('classicos').replaceChildren(...Object.entries(CLASSICOS).map(([n,t])=>cartao(n,t)));
$('modelos').append(...Object.keys(CLASSICOS).map(n=>el('option',n)));
$('modelos').onchange=()=>{const n=$('modelos').value;if(!n)return;const c=[...$('caixas').children].find(c=>!c.value.trim())||caixa();c.value=n+'\n'+CLASSICOS[n];$('modelos').value=''};
$('ex').append(...EXERCICIOS.map(n=>el('option',n)));
$('por').onclick=()=>{const c=$('caixas').lastElementChild||caixa(),linha=[$('ex').value,$('reps').value.trim(),$('carga').value.trim()].filter(Boolean).join(', ');
 c.value=(c.value.trim()?c.value.trim()+'\n':'')+linha;$('reps').value=$('carga').value='';diz('')};
$('quem').onchange=()=>carregar();
// Vencimento: 30 dias corridos após o último pagamento
function situacao(pago){
 if(!pago)return ['Sem pagamento registrado',false];
 const v=new Date(pago+'T12:00');v.setDate(v.getDate()+30);
 const n=Math.round((v-new Date(dia(0)+'T12:00'))/864e5),d=v.toLocaleDateString('pt-BR');
 return n<0?['Mensalidade vencida em '+d,true]:[n?`Vence em ${d} (${n} dia${n>1?'s':''})`:'Vence hoje',n===0]}
// Vários treinos no mesmo dia ficam no mesmo registro, separados por uma linha ---
const separar=t=>(t||'').split(/\n\s*---\s*(?:\n|$)/).filter(x=>x.trim());
function caixa(v=''){const c=el('textarea','');c.rows=8;c.placeholder='Aquecimento\nForça\nWOD';c.value=v;$('caixas').append(c);return c}
$('mais').onclick=()=>caixa().focus();
async function inscrever(){
 await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready;
 let v=await r.pushManager.getSubscription();
 // inscrição feita com a chave antiga: refaz
 if(v&&btoa(String.fromCharCode(...new Uint8Array(v.options.applicationServerKey))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')!==VAPID){await v.unsubscribe();v=null}
 const s=v||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:VAPID});
 const {error}=await db.from('inscricoes').upsert({endpoint:s.endpoint,user_id:eu.id,sub:s.toJSON()});
 if(error)throw error;$('pedir').hidden=true}
async function conferirAviso(){$('pedir').hidden=false;
 if(window.Notification?.permission==='granted')try{await inscrever()}catch(e){diz('Aviso não ativado: '+e.message)}}
async function treinos(){
 const {data,error}=await db.from('treinos').select('*').gte('data',dia(0)).order('data').limit(7);
 if(error)return diz(error.message);
 $('lista').replaceChildren(...data.flatMap(t=>separar(t.texto).map((x,i,todos)=>cartao(nomeDia(t.data)+(todos.length>1?`, treino ${i+1}`:''),x,true))));
 if(!data.length)$('lista').textContent='Nenhum treino publicado ainda.';
}
// Confirmação local de presença: não grava nem altera nada no Supabase.
function chavePresenca(data){return `funfit-presenca:${eu?.id||'visitante'}:${data}`}
function salvarPresenca(data,valor){try{localStorage.setItem(chavePresenca(data),valor)}catch(e){diz('Não foi possível salvar neste aparelho.')}}
async function presencas(){
 const box=$('presencas');box.replaceChildren();
 const {data,error}=await db.from('treinos').select('data,texto').gte('data',dia(0)).order('data').limit(14);
 if(error){box.textContent='Não foi possível carregar os treinos: '+error.message;return}
 const pessoais=await db.from('treinos_aluno').select('data,texto').eq('aluno_id',eu.id).gte('data',dia(0)).order('data').limit(14);
 if(pessoais.error){box.textContent='Não foi possível carregar seus treinos: '+pessoais.error.message;return}
 const mapa=new Map();
 for(const t of data||[]){const anterior=mapa.get(t.data)||[];mapa.set(t.data,[...anterior,...separar(t.texto).map(x=>({texto:x,pessoal:false}))])}
 for(const t of pessoais.data||[]){const anterior=mapa.get(t.data)||[];mapa.set(t.data,[...anterior,...separar(t.texto).map(x=>({texto:x,pessoal:true}))])}
 const dias=[...mapa.keys()].sort();
 try{$('statPresencas').textContent=dias.filter(d=>localStorage.getItem(chavePresenca(d))==='sim').length}catch(e){}
 if(!dias.length){box.append(el('div','Nenhum treino publicado para os próximos dias.'));box.firstChild.className='empty';return}
 for(const data of dias){const itens=mapa.get(data),card=el('div','');card.className='card';
  const head=el('div','');head.className='eyebrow';head.textContent=nomeDia(data).toUpperCase();card.append(head);
  card.append(el('h3',itens.length>1?`${itens.length} treinos programados`:'Treino programado'));
  itens.forEach((it,i)=>{const p=el('p',it.texto);p.style.whiteSpace='pre-line';p.style.margin='10px 0';card.append(p);if(i<itens.length-1)card.append(el('hr',''))});
  const atual=(()=>{try{return localStorage.getItem(chavePresenca(data))}catch(e){return null}})();
  const status=el('div',atual==='sim'?'Você confirmou presença.':atual==='nao'?'Você avisou que não vai comparecer.':'Você ainda não respondeu.');status.className='status-pill';card.append(status);
  const actions=el('div','');actions.className='presence-actions';
  const sim=el('button',atual==='sim'?'✓ Vou comparecer':'Vou comparecer');sim.className='yes'+(atual==='sim'?' selected':'');sim.onclick=()=>{salvarPresenca(data,'sim');presencas()};
  const nao=el('button',atual==='nao'?'✓ Não vou':'Não vou');nao.className='no'+(atual==='nao'?' selected':'');nao.onclick=()=>{salvarPresenca(data,'nao');presencas()};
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
  b.onclick=async()=>{const {error}=await db.from('perfis').update({status:a.status==='ok'?'bloq':'ok'}).eq('id',a.id);error?diz(error.message):alunos()};
  const [st,v]=situacao(a.pago_em),info=el('small',st);if(v)info.className='venc';t.append(info);
  const pagar=async quando=>{const {data,error}=await db.from('perfis').update({pago_em:quando||null}).eq('id',a.id).select();
   if(error||!data.length)return diz(error?error.message:'Não foi possível salvar o pagamento.');diz('Pagamento salvo.');alunos()};
  const q=el('input','');q.type='date';q.value=a.pago_em||'';q.max=dia(0);q.setAttribute('aria-label','Data do último pagamento');q.onchange=()=>pagar(q.value);
  const h=el('button','Pagou hoje');h.onclick=()=>pagar(dia(0));
  d.append(t,b,q,h);return d}));
 resumo(data);
 if(!data.length)$('alunos').textContent='Nenhum aluno cadastrado ainda.';
}
$('entrar').onclick=async()=>{const {error}=await db.auth.signInWithPassword({email:$('email').value,password:$('senha').value});error?diz(error.message):(diz(''),iniciar())};
$('criar').onclick=async()=>{if(!$('nome').value.trim())return diz('Preencha o nome.');
 const {data,error}=await db.auth.signUp({email:$('email').value,password:$('senha').value,options:{data:{nome:$('nome').value.trim()}}});
 if(error)return diz(error.message);data.session?iniciar():diz('Confirme no seu e-mail e depois entre.')};
$('sair').onclick=async()=>{const s=await (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();
 if(s){await db.from('inscricoes').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}
 await db.auth.signOut();location.reload()};
$('data').onchange=carregar;
$('salvar').onclick=async()=>{const quem=$('quem').value,data=$('data').value,texto=[...$('caixas').children].map(c=>c.value.trim()).filter(Boolean).join('\n---\n');
 if(!data||(!texto&&!quem))return diz('Preencha o treino.');
 const t=db.from(quem?'treinos_aluno':'treinos');
 const {error}=!texto?await t.delete().eq('aluno_id',quem).eq('data',data):await t.upsert(quem?{aluno_id:quem,data,texto}:{data,texto},quem?{onConflict:'aluno_id,data'}:undefined);
 diz(error?error.message:texto?'Treino publicado.':'Treino do aluno removido.');if(!error){treinos();publicados()}};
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
function mostrar(){const p=passado();$('relogio').textContent=mmss(limite?Math.max(limite-p,0):p);if(modoTimer==='tabata'&&inicio){const fase=Math.floor(p/30)%2?'Descanso':'Esforço';$('timerInfo').textContent=`TABATA • ${fase} • Ciclo ${Math.min(8,Math.floor(p/30)+1)} de 8`}if(limite&&p>=limite&&inicio){parar();$('timerInfo').textContent='Tempo concluído! Bom trabalho. 💪';if(navigator.vibrate)navigator.vibrate([180,80,180])}}
function parar(){if(inicio)soma+=Date.now()-inicio;inicio=0;clearInterval(tique);$('play').textContent='Iniciar';mostrar()}
function zerar(){parar();soma=0;mostrar();if(modoTimer==='tabata')$('timerInfo').textContent=MODOS.tabata.info}
$('play').onclick=()=>{if(inicio){parar();if(!limite)$('rvalor').value=mmss(passado());return}inicio=Date.now();$('play').textContent='Parar';tique=setInterval(mostrar,250)};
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
 const pres=(()=>{let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(`funfit-presenca:${eu?.id||'visitante'}:`)&&localStorage.getItem(k)==='sim')n++}}catch(e){}return n})();
 const defs=[['🌱','Primeiro passo','Salve seu primeiro resultado',meusR.length>=1],['🔥','Em movimento','Salve 5 resultados',meusR.length>=5],['💪','Consistência','Salve 10 resultados',meusR.length>=10],['🏅','Atleta dedicado','Salve 25 resultados',meusR.length>=25],['🙌','Presença confirmada','Confirme 1 treino',pres>=1],['⭐','Sempre presente','Confirme 5 treinos',pres>=5]];
 $('statMedalhas').textContent=defs.filter(x=>x[3]).length+'/6';$('medalhas').replaceChildren(...defs.map(x=>{const d=el('div','');d.className='medal'+(x[3]?'':' locked');const icon=el('div',x[0]);icon.className='emoji';d.append(icon,el('strong',x[1]),el('p',x[2]));return d}));
}
function renderPerfil(){const n=eu?.nome||'Atleta';$('perfilNome').textContent=n;$('avatar').textContent=n.trim().charAt(0).toUpperCase()||'A';$('perfilEmail').textContent=eu?.email||'Conta FunFit';$('perfilStatus').textContent=eu?.admin?'Professor':'Aluno liberado';$('perfilResumo').textContent=`${meusR.length} resultados salvos • ${new Set(meusR.map(r=>r.nome)).size} exercícios/WODs registrados.`}
$('limparLocal').onclick=()=>{if(!confirm('Apagar confirmações de presença e preferências salvas neste aparelho?'))return;const prefix=`funfit-presenca:${eu?.id||'visitante'}:`;try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k?.startsWith(prefix))localStorage.removeItem(k)}}catch(e){}diz('Dados locais removidos.');renderPerfil();presencas()};
function preparar(titulo,texto){selecionarModo('livre');zerar();const m=texto.match(/(?:em|por) (\d+) min/i);if(m){limite=m[1]*60;$('timerInfo').textContent='Tempo sugerido identificado no treino.'}mostrar();
 $('rnome').value=CLASSICOS[titulo]?titulo:'';$('rvalor').value=$('aviso').textContent='';
 $('nomes').replaceChildren(...[...Object.keys(CLASSICOS),...EXERCICIOS].map(n=>new Option(n)));resultados()}
$('rnome').oninput=historico;
$('gravar').onclick=async()=>{const n=$('rnome').value.trim(),v=$('rvalor').value.trim().replace(',','.'),t=v.match(/^(\d+):([0-5]\d)$/),valor=t?+t[1]*60+ +t[2]:Number(v);
 if(!n||!(valor>0))return $('aviso').textContent='Preencha o nome e um resultado como 5:32 ou 60.';
 const {error}=await db.from('resultados').insert({nome:grupo(n)[0]?.nome||n,valor,tipo:t?'tempo':'numero'});
 $('aviso').textContent=error?error.message:'Resultado salvo.';if(!error){$('rvalor').value='';resultados()}};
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
 await carregar();treinos();diz('Treino apagado.');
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
  const l=el('div','');l.className='acoes';l.append(ed,ap);c.append(el('h3',nomeDia(t.data)),el('pre',t.texto),l);return c}));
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
 b.append(el('span',nome));fotos(b,nome);
 b.onclick=()=>{$('ex').value=nome;$('reps').scrollIntoView({behavior:'smooth',block:'center'});diz(nome+' escolhido. Coloque as repetições e adicione.')};return b}));
$('salvar').after(el('h2','Exercícios'),bib);
