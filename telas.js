// Telas fixas, bloqueio por pendência e Pix
(()=>{
const FR=['Descansar também é treino 😴','Semana nova, recorde novo 🔥','O sofá chamou. Você não atendeu 😎','Metade da semana, força total 💪','Capricha na técnica que a carga vem','Treina hoje e sextou sem culpa 🎉','Sabadou no box 🏋️'];
const div=(c,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;return e};
let cfg={valor:100,pix:''},lido;
const reais=v=>Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const preso=()=>!!eu&&!eu.admin&&(eu.status==='bloq'||!eu.pago_em||situacao(eu.pago_em)[0].startsWith('Mensalidade vencida'));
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
// publicar treino em partes + painel de exercícios
const PARTES=['Aquecimento','Força','WOD'];let parte='';
const folha=el('dialog','');folha.id='folha';document.body.append(folha);
const tit=el('h2',''),fechar=el('button','✕'),procura=el('input',''),painel=div('painel'),sel=el('b','');
fechar.className='alt x';fechar.onclick=()=>folha.close();procura.type='search';procura.placeholder='Buscar exercício';
const botoes=[...document.querySelectorAll('.biblioteca .ex')],nomeDe=b=>EXERCICIOS[botoes.indexOf(b)];
const grupos=[['Barra',[0,1,2,4,5,6,7]],['Peso do corpo',[9,10,12,13,14]],['Equipamentos',[3,11,15]],['Cardio',[8,16,17,18]]].map(([t,l])=>{const g=div('grupo-ex',`<h3>${t}</h3><div></div>`);g.lastChild.append(...l.map(n=>botoes[n]));return g});
const escolher=b=>{botoes.forEach(o=>o.classList.toggle('sel',o===b));$('ex').value=nomeDe(b);sel.textContent=nomeDe(b);painel.hidden=!parte};
botoes.forEach(b=>b.onclick=()=>escolher(b));
procura.oninput=()=>grupos.forEach(g=>{let n=0;for(const b of g.lastChild.children){b.hidden=!b.textContent.toLowerCase().includes(procura.value.toLowerCase());n+=!b.hidden}g.hidden=!n});
document.querySelector('.biblioteca').previousElementSibling.remove();document.querySelector('.biblioteca').remove();
$('ex').closest('.card').hidden=true;painel.append(sel,$('reps'),$('carga'),$('por'));
folha.append(fechar,tit,procura,...grupos,painel);
function abrir(p){parte=p;tit.textContent=p?'Adicionar em '+p:'Exercícios';procura.value='';procura.oninput();botoes.forEach(b=>b.classList.remove('sel'));painel.hidden=true;folha.showModal();folha.scrollTop=0}
const partes=div('partes'),livre=el('button','✍️ Escrever o treino à mão');livre.className='alt';
const cartoes=PARTES.map((p,i)=>{const b=el('button','');b.className='parte';b.type='button';b.onclick=()=>abrir(p);partes.append(b);return b});
const linhas=(t,p)=>{const l=t.split('\n'),i=l.indexOf(p);if(i<0)return 0;let n=0;for(let k=i+1;k<l.length&&!PARTES.includes(l[k]);k++)if(l[k].trim())n++;return n};
function atualizar(){const t=caixas().at(-1)?.value||'';cartoes.forEach((b,i)=>{const n=linhas(t,PARTES[i]);b.innerHTML=`<i>${['🔥','🏋️','⚡'][i]}</i><span><strong>${PARTES[i]}</strong>${n?n+' na lista':'Toque para montar'}</span><b>+</b>`});
 $('pub').classList.toggle('tem',caixas().some(c=>c.value.trim()))}
$('por').onclick=()=>{const c=caixas().at(-1)||caixa(),l=c.value.split('\n'),nova=[$('ex').value,$('reps').value.trim(),$('carga').value.trim()].filter(Boolean).join(', ');
 let i=l.indexOf(parte);if(i<0){if(c.value.trim())l.push('',parte);else l.splice(0,l.length,parte);l.push(nova)}else{let k=i+1;while(k<l.length&&!PARTES.includes(l[k]))k++;while(k-1>i&&!l[k-1].trim())k--;l.splice(k,0,nova)}
 c.value=l.join('\n');c.dispatchEvent(new Event('input',{bubbles:true}));$('reps').value=$('carga').value='';folha.close();atualizar();diz(nova+' adicionado.')};
livre.onclick=()=>{$('pub').classList.add('tem');(caixas().at(-1)||caixa()).focus()};
const capaPub=div('banner pubcapa','<h2>Publicar treino</h2><span class="t">Monte o desafio 🔥</span>');
$('pub').querySelector('h2').remove();$('pub').prepend(capaPub);$('caixas').before(partes);$('caixas').after(livre);
$('caixas').addEventListener('input',()=>cartoes.length&&atualizar());$('modelos').addEventListener('change',atualizar);
new MutationObserver(atualizar).observe($('caixas'),{childList:true});atualizar();
function montar(){
 const nome=(eu.nome||'atleta').split(' ')[0];
 hero.querySelector('h2').textContent=`Bora, ${nome}!`;hero.querySelector('.t').textContent=FR[new Date().getDay()];
 const p=preso();
 aviso.innerHTML=`<h2>🔒 Box pausado</h2><p>Regularize sua pendência para voltar ao WOD.</p><strong>Mensalidade: ${reais(cfg.valor)}</strong>`;
 const r=el('button','Pagar mensalidade');r.onclick=()=>pix();
 const at=el('button','🎟️ Aula teste (1 dia): '+reais(30));at.className='alt';at.onclick=()=>pix(30,'Aula teste');aviso.append(r,at);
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
function copiaCola(valor){
 const c=(i,v)=>i+String(v.length).padStart(2,'0')+v,limpo=(t,n)=>t.normalize('NFD').replace(/[^A-Za-z0-9 ]/g,'').slice(0,n).toUpperCase();
 const s=c('00','01')+c('26',c('00','br.gov.bcb.pix')+c('01',cfg.pix.trim()))+c('52','0000')+c('53','986')+c('54',Number(valor).toFixed(2))+c('58','BR')+c('59',limpo(cfg.recebedor||'FUNFIT',25))+c('60',limpo(cfg.cidade||'BRASIL',15))+c('62',c('05','***'))+'6304';
 let k=0xffff;for(const ch of s){k^=ch.charCodeAt(0)<<8;for(let i=0;i<8;i++)k=(k&0x8000?(k<<1)^0x1021:k<<1)&0xffff}
 return s+k.toString(16).toUpperCase().padStart(4,'0')}
const tela=el('dialog','');tela.id='pix';document.body.append(tela);
function pix(valor=cfg.valor,nome='Mensalidade'){
 const cod=cfg.pix?copiaCola(valor):'';
 tela.innerHTML=`<h2>Regularizar</h2><div class="card"><p>${nome}</p><h2>${reais(valor)}</h2><div id="qr">Pix ainda não configurado</div></div>`;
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
itens.append(item('o','📝','Publicar treino','Monte o desafio',()=>ir(1)),item('','🏠','Início','Tela principal',()=>ir(0)),item('y','✅','Quem vai','Presenças',()=>ir(2,'quem')),item('','👥','Alunos','Sua turma',()=>ir(2,'alunos')),item('v','💰','Mensalidade','Valor e Pix',()=>ir(2,'mens')),item('','🏋️','Exercícios','Ver todos',()=>abrir('')),fora);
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
