// Telas fixas, bloqueio por pendência e Pix
(()=>{
const FR=['Descansar também é treino 😴','Semana nova, recorde novo 🔥','O sofá chamou. Você não atendeu 😎','Metade da semana, força total 💪','Capricha na técnica que a carga vem','Treina hoje e sextou sem culpa 🎉','Sabadou no box 🏋️'];
const div=(c,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;return e};
let cfg={valor:100,pix:''},lido;
const reais=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const preso=()=>!!eu&&!eu.admin&&(eu.status==='bloq'||situacao(eu.pago_em)[0].startsWith('Mensalidade vencida'));
const hero=div('f','<h2></h2><span class="t"></span>'),grade=div('g'),aviso=div('pausa'),voltar=el('button','‹ Início');
const inicio=div('inicio'),prof=div('inicio');prof.id='inicioProf';inicio.id='inicioAluno';voltar.id='voltar';voltar.className='alt';
$('alunoTreinos').prepend(voltar,inicio);$('admin').prepend(prof);
function tile(c,i,t,s,fn){const b=el('button','');b.className='q '+c;b.innerHTML=`<i>${i}</i><span><strong>${t}</strong>${s}</span>`;b.onclick=fn;return b}
const lista=v=>{$('alunoTreinos').classList.toggle('lista',v);ajustar();scrollTo(0,0)};voltar.onclick=()=>lista(false);
const ir=(n,v)=>{if(v)pagina(v);abas[n].click();scrollTo(0,0)};
const TITULOS={alunos:['Sua turma','Quem treina com você 💪'],quem:['Quem vai','Presenças da turma ✅'],mens:['Mensalidade','Valor e Pix do box 💰']};
function pagina(v){$('gente').dataset.v=v;const [t,s]=TITULOS[v];banner.innerHTML=`<h2>${t}</h2><span class="t">${s}</span>`}
abas[0].textContent='Início';
abas[0].addEventListener('click',()=>setTimeout(ajustar));
function montar(){
 const nome=(eu.nome||'atleta').split(' ')[0];
 hero.querySelector('h2').textContent=`Bora, ${nome}!`;hero.querySelector('.t').textContent=FR[new Date().getDay()];
 const p=preso();
 aviso.innerHTML=`<h2>🔒 Box pausado</h2><p>Regularize sua pendência para voltar ao WOD.</p><strong>Mensalidade: ${reais(cfg.valor)}</strong>`;
 const r=el('button','Regularizar pendência');r.onclick=pix;aviso.append(r);
 grade.classList.toggle('travada',p);
 grade.replaceChildren(
  tile('o',p?'🔒':'🏋️','Treino de hoje','Toque para ver',()=>p||lista(true)),
  tile('y',p?'🔒':'⚡','Missão de hoje','Anote seu resultado',()=>p||abaAluno(2)),
  tile('',p?'🔒':'🏆','Resultados','Sua evolução',()=>p||abaAluno(2)),
  tile('v','💬','Professor','Chamar no WhatsApp',()=>open('https://wa.me/'+WHATS)));
 inicio.replaceChildren(...(p?[aviso]:[]),hero,grade);
 const h=div('f','<h2>Fala, Professor!</h2><span class="t">Bora fazer essa turma suar 🔥</span>'),g=div('g');
 g.append(tile('o','📝','Publicar treino','Monte o desafio',()=>ir(1)),tile('y','✅','Quem vai','Ver presenças',()=>ir(2,'quem')),
  tile('','👥','Alunos','Lista da turma',()=>ir(2,'alunos')),tile('v','💰','Mensalidade','Valor e Pix',()=>ir(2,'mens')));
 prof.replaceChildren(h,g)}
// Pix copia e cola (padrão do Banco Central)
function copiaCola(){
 const c=(i,v)=>i+String(v.length).padStart(2,'0')+v,limpo=(t,n)=>t.normalize('NFD').replace(/[^A-Za-z0-9 ]/g,'').slice(0,n).toUpperCase();
 const s=c('00','01')+c('26',c('00','br.gov.bcb.pix')+c('01',cfg.pix.trim()))+c('52','0000')+c('53','986')+c('54',Number(cfg.valor).toFixed(2))+c('58','BR')+c('59',limpo(cfg.recebedor||'FUNFIT',25))+c('60',limpo(cfg.cidade||'BRASIL',15))+c('62',c('05','***'))+'6304';
 let k=0xffff;for(const ch of s){k^=ch.charCodeAt(0)<<8;for(let i=0;i<8;i++)k=(k&0x8000?(k<<1)^0x1021:k<<1)&0xffff}
 return s+k.toString(16).toUpperCase().padStart(4,'0')}
const tela=el('dialog','');tela.id='pix';document.body.append(tela);
function pix(){
 const cod=cfg.pix?copiaCola():'';
 tela.innerHTML=`<h2>Regularizar</h2><div class="card"><p>Mensalidade</p><h2>${reais(cfg.valor)}</h2><div id="qr">Pix ainda não configurado</div></div>`;
 tela.showModal();
 if(cod&&window.qrcode){const q=qrcode(0,'M');q.addData(cod);q.make();$('qr').innerHTML=`<img alt="QR Code Pix" src="${q.createDataURL(5)}">`}else if(cod)$('qr').textContent='Use o copia e cola';
 if(cod){const t=el('textarea',cod);t.readOnly=true;t.rows=3;const b=el('button','Copiar código');b.onclick=async()=>{try{await navigator.clipboard.writeText(cod);b.textContent='Copiado ✓'}catch{t.select()}};tela.append(t,b)}
 const v=el('button','Voltar');v.className='alt';v.onclick=()=>tela.close();tela.append(el('p','Depois de pagar, o professor confirma e libera seu acesso.'),v)}
// Valor e chave Pix (professor)
const box=div('card','<h3>Mensalidade e Pix</h3>');box.id='valorBox';
const campo=(p,t='text')=>{const i=el('input','');i.placeholder=p;i.type=t;i.setAttribute('aria-label',p);box.append(el('label',p),i);return i};
const fv=campo('Valor (R$)','number'),fp=campo('Chave Pix'),fn=campo('Nome de quem recebe'),fc=campo('Cidade'),salvar=el('button','Salvar'),ver=el('button','📱 Ver como o aluno vê');ver.className='alt';ver.onclick=()=>pix();box.append(salvar,ver);
const banner=div('banner'),topo=div('valor');$('gente').prepend(banner,topo,box);
const mostrar=()=>topo.innerHTML=`<b>Valor por mês</b><strong>${reais(cfg.valor)}</strong>`;
// menu dos três risquinhos (professor)
const burger=el('button','');burger.id='burger';burger.setAttribute('aria-label','Abrir menu');burger.innerHTML='<i></i><i></i><i></i>';document.querySelector('header').append(burger);
const menu=el('dialog','');menu.id='menu';document.body.append(menu);
const capa=div('capa-menu','<h2>Fala, Professor!</h2><span class="t">Pra onde vamos? 🔥</span>'),x=el('button','✕'),itens=div('itens');x.className='x';x.setAttribute('aria-label','Fechar menu');x.onclick=()=>menu.close();const marca=div('marca','Fun<b>Fit</b>');capa.append(marca,x);menu.tabIndex=-1;menu.setAttribute('autofocus','');
const item=(c,i,t,s,fn)=>tile(c,i,t,s,()=>{menu.close();fn()});
const fora=el('button','Sair da conta');fora.className='fora';fora.onclick=()=>{menu.close();$('sair').click()};
itens.append(item('o larga','📝','Publicar treino','Monte o desafio',()=>ir(1)),item('','🏠','Início','Tela principal',()=>ir(0)),item('y','✅','Quem vai','Presenças',()=>ir(2,'quem')),item('','👥','Alunos','Sua turma',()=>ir(2,'alunos')),item('v','💰','Mensalidade','Valor e Pix',()=>ir(2,'mens')),fora);
menu.append(capa,itens);burger.onclick=()=>menu.showModal();pagina('alunos');
salvar.onclick=async()=>{const n={valor:Number(fv.value),pix:fp.value.trim(),recebedor:fn.value.trim(),cidade:fc.value.trim()};
 if(!(n.valor>0))return diz('Informe o valor.');
 const {data,error}=await db.from('config').update(n).eq('id',1).select();
 if(error||!data.length)return diz('Não salvou. Rode o 3-valor.sql no Supabase.');cfg=data[0];mostrar();diz('Salvo.')};
async function ler(){lido=true;const {data}=await db.from('config').select('*').eq('id',1).maybeSingle();if(data)cfg=data;fv.value=cfg.valor;fp.value=cfg.pix||'';fn.value=cfg.recebedor||'';fc.value=cfg.cidade||'';mostrar();montar();ajustar()}
// quem está com pendência entra, mas não navega
$('navAluno').addEventListener('click',e=>{if(preso()){e.stopPropagation();diz('Regularize sua pendência para acessar.')}},true);
const esconder=(e,v)=>{if(e.hidden!==v)e.hidden=v};
function ajustar(){
 const login=!$('login').hidden;let casa=false;
 if(eu&&!$('app').hidden){
  if(!lido){montar();ler()}
  if(eu.status==='bloq'&&!eu.admin){esconder($('espera'),true);esconder($('aluno'),false)}
  if(preso()){for(const i of ['turma','alunoRecordes','perfil'])esconder($(i),true);esconder($('alunoTreinos'),false);$('alunoTreinos').classList.remove('lista')}
  $('alunoTreinos').classList.toggle('admin',!!eu.admin);
  const emCasa=eu.admin?!$('aluno').hidden:!$('alunoTreinos').hidden&&!$('alunoTreinos').classList.contains('lista');
  esconder(prof,!(eu.admin&&emCasa));casa=!$('aluno').hidden&&emCasa||eu.admin&&emCasa}
 document.body.classList.toggle('fixo',login||casa);
 document.body.classList.toggle('prof',!!eu?.admin&&!$('app').hidden)}
// tela parada: sem puxar para cima e para baixo
document.addEventListener('touchmove',e=>{if(document.body.classList.contains('fixo')&&(e.target.closest('#menu')||!e.target.closest('dialog,textarea'))&&document.activeElement?.tagName!=='INPUT')e.preventDefault()},{passive:false});
new MutationObserver(ajustar).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});ajustar();
})();
