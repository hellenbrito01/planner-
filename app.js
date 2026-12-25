const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='hellenPlanner.v1';
const brl=n=>Number(n||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const isoToday=()=>new Date().toLocaleDateString('en-CA');
const safe=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const examDate='2027-04-18';
const syllabus=[
{title:'Conhecimentos básicos',topics:[
['Língua Portuguesa','Interpretação de textos; gêneros e tipologia textual; ortografia; coesão; tempos e modos verbais; classes de palavras; coordenação e subordinação; pontuação; concordância; regência; crase; colocação pronominal; reescrita; correspondência oficial.'],
['Ética pública e responsabilidade profissional','Decreto nº 1.171/1994; ética pública; interesse público; dignidade; justiça; responsabilidade; deveres da Lei nº 8.112/1990; conflitos de interesses; impedimento e suspeição (Lei nº 9.784/1999).'],
['Noções de regulação e agências reguladoras','Papel regulador do Estado; falhas de mercado e de governo; Lei nº 13.848/2019; governança regulatória; agenda regulatória; avaliação de resultado regulatório; regulação responsiva; LINDB (arts. 20 a 30); Lei nº 13.874/2019.'],
['Noções de Direito Administrativo','Princípios; atos administrativos; agentes públicos; Lei nº 8.112/1990; poderes administrativos; organização administrativa; controle; improbidade; processo administrativo (Lei nº 9.784/1999); competência; LAI; Lei nº 9.986/2000.'],
['Proteção de dados, crianças e plataformas digitais','Direitos fundamentais e privacidade; LGPD; bases legais; princípios; direitos dos titulares; agentes de tratamento; encarregado; Resolução ANPD nº 18/2024; incidentes; transferência internacional; fiscalização e sanções; proteção de crianças e adolescentes; Marco Civil; competências da ANPD; regulação de plataformas.']
]},
{title:'Conhecimentos específicos — Cargo 04 (TI)',topics:[
['Segurança da informação, riscos e privacidade','NBR ISO/IEC 27001:2022 e 27002:2022; CIS Controls; NIST CSF; autenticação, autorização e IAM; SSO, SAML, OAuth 2.0, OIDC; MFA; FIDO2/WebAuthn; biometria; desenvolvimento seguro (SDL, CLASP, OWASP Top 10); Docker, Kubernetes e runtime security; OSINT; esteganografia; evidências digitais e cadeia de custódia.'],
['Segurança de redes e defesa cibernética','Firewall; IDS/IPS; antivírus, EDR, XDR, SOAR, SIEM; NAT, proxy, VPN; IPsec, DNSSEC, DMARC, DKIM, SPF; redes sem fio, EAP, WEP, WPA/WPA2/WPA3, 802.1X; sniffers; traffic shaping; DoS/DDoS, botnets, phishing, zero-day, SQL injection, XSS, spoofing, DNS poisoning; MITRE ATT&CK; APTs; PNCiber, PNSI, E-Ciber e programa de privacidade e segurança da SGD/MGI.'],
['Criptografia e tecnologias de proteção de dados','Criptografia simétrica e assimétrica; RSA, AES, ECC, IDEA, Twofish, Blowfish, 3DES e RC4; modos de operação; Diffie-Hellman; Signal; certificação digital; hashes MD5, SHA-1, SHA-2 e SHA-3; colisões; força bruta; criptoanálise; canal lateral; MITM; blockchain e criptomoedas.'],
['Código malicioso e engenharia reversa','Vírus, keylogger, trojan, spyware, backdoor, worms, rootkit, adware, fileless, ransomware e malware polimórfico; análise estática e dinâmica; sandboxing; ofuscação; packers; engenharia reversa; descompiladores; debuggers e Assembly.'],
['Bancos de dados e engenharia de dados','Arquitetura; modelos lógicos e representação física; SGBDs relacionais e embarcados; SQLite; SQL; transações e logs; NoSQL; bancos multidimensionais.'],
['Inteligência artificial e aprendizado de máquina','Aprendizado supervisionado, não supervisionado, semi-supervisionado, por reforço e análise preditiva; redes neurais; deep learning; PLN; LLMs; IA generativa.'],
['Desenvolvimento web, APIs e linguagens','HTML, XML, JSON; APIs REST e GraphQL; C, Java, JavaScript e Python; orientação a objetos; classes, herança, polimorfismo e sobrecarga; programação procedural; tipos de dados; funções; fluxo de execução; montadores, compiladores, ligadores e interpretadores; SonarQube.'],
['Sistemas operacionais, auditoria e forense digital','Kernel; memória; arquivos; E/S; middleware; NTFS, FAT32, exFAT, EXT3, EXT4 e XFS; recuperação de dados e arquivos apagados em nuvem; Windows, Linux, Android e iOS; processos, permissões, sandboxing e criptografia.'],
['Redes de computadores e computação em nuvem','Topologias; comutação; gateways, hubs, repetidores, bridges, switches e roteadores; OSI e TCP/IP; cliente-servidor e P2P; Ethernet, Wi-Fi, Bluetooth e redes móveis; IP, TCP, UDP, SCTP, ARP, TLS/SSL, OSPF, BGP, DNS, DHCP, ICMP, FTP/SFTP, SSH, HTTP/HTTPS, SMTP, IMAP e POP3; TOR; cloud; modelos de serviço e implantação; armazenamento, servidores, bancos, redes e software em nuvem.'],
['Governança de TI e legislação aplicada','ITIL 4; Marco Civil da Internet (Lei nº 12.965/2014); responsabilidades de provedores; guarda e coleta de logs; Regulamento de Comunicação de Incidente de Segurança; Resolução CD/ANPD nº 15/2024.']
]}];
const studyRotation=[
{subject:'Segurança da informação, riscos e privacidade',topic:'ISO/IEC 27001:2022 e 27002:2022 — estrutura, controles, SGSI e diferenças entre as normas.',type:'Específica',method:'Teoria + mapa comparativo + 15 itens C/E.'},
{subject:'Língua Portuguesa',topic:'Interpretação, inferência, coesão e reescrita de períodos.',type:'Básica',method:'Leitura ativa + 15 itens C/E + caderno de erros.'},
{subject:'Segurança de redes e defesa cibernética',topic:'Firewall, IDS/IPS, EDR, XDR, SIEM, SOAR, NAT, proxy e VPN.',type:'Específica',method:'Quadro de comparação + 20 itens C/E.'},
{subject:'Proteção de dados e LGPD',topic:'Princípios, bases legais, direitos dos titulares, agentes de tratamento e encarregado.',type:'Básica',method:'Lei seca + questões C/E + revisão de artigos.'},
{subject:'Criptografia e tecnologias de proteção de dados',topic:'Criptografia simétrica e assimétrica, AES, RSA, ECC, hash e assinatura digital.',type:'Específica',method:'Tabela de algoritmos + exemplos + 15 itens C/E.'},
{subject:'Noções de Direito Administrativo',topic:'Princípios, atos administrativos, poderes e organização administrativa.',type:'Básica',method:'Lei seca + quadro de conceitos + 15 itens C/E.'},
{subject:'Bancos de dados e engenharia de dados',topic:'Modelo relacional, SQL, transações, logs, NoSQL e bancos multidimensionais.',type:'Específica',method:'Prática SQL + 20 itens C/E + revisão.'},
{subject:'Discursiva e revisão semanal',topic:'Redação de até 20 linhas e questão técnica de até 20 linhas; revisar erros da semana.',type:'Discursiva',method:'1 texto ou questão discursiva + correção por critérios + revisão espaçada.'},
{subject:'Código malicioso e engenharia reversa',topic:'Taxonomia de malware, análise estática/dinâmica, sandbox e engenharia reversa.',type:'Específica',method:'Mapa de diferenças + 15 itens C/E.'},
{subject:'Ética pública e regulação',topic:'Decreto 1.171/1994, conflitos de interesse, Lei 13.848/2019 e regulação responsiva.',type:'Básica',method:'Lei seca + questões + flashcards.'},
{subject:'Inteligência artificial e aprendizado de máquina',topic:'Aprendizado supervisionado/não supervisionado, redes neurais, deep learning, PLN e LLMs.',type:'Específica',method:'Quadro de algoritmos e conceitos + 15 itens C/E.'},
{subject:'Redes de computadores e computação em nuvem',topic:'OSI/TCP-IP, protocolos, equipamentos, Wi-Fi, serviços e modelos de cloud.',type:'Específica',method:'Desenho de camadas + tabela de portas/protocolos + questões.'},
{subject:'Desenvolvimento web, APIs e linguagens',topic:'HTML, XML, JSON, REST, GraphQL, Java, Python, C, JavaScript e POO.',type:'Específica',method:'Comparação de conceitos + pequenos trechos de código + questões.'},
{subject:'Sistemas operacionais, auditoria e forense',topic:'Kernel, processos, memória, sistemas de arquivos, permissões e recuperação de dados.',type:'Específica',method:'Quadro comparativo Windows/Linux + questões.'},
{subject:'Conhecimentos básicos integrados',topic:'Proteção de crianças e adolescentes no ambiente digital, Marco Civil e competências da ANPD.',type:'Básica',method:'Leitura da legislação + questões C/E + resumo de 1 página.'},
{subject:'Governança de TI e legislação aplicada',topic:'ITIL 4, Marco Civil, guarda de logs e Resolução CD/ANPD nº 15/2024.',type:'Específica',method:'Resumo normativo + questões + revisão dos erros.'}
];
const moveSeed={
docs:['Conferir contrato, memorial descritivo e documentos da entrega','Agendar e realizar vistoria detalhada do imóvel','Registrar fotos e vídeos de todos os ambientes','Listar pendências e solicitar correções formalmente','Conferir medidores, chaves, controles e manuais','Verificar regras de mudança e horários do condomínio'],
setup:['Definir prioridades da reforma e o que pode esperar','Medir cozinha, sala, quartos e varanda','Planejar integração da cozinha com a varanda, se autorizada','Solicitar orçamento de marcenaria e armários','Definir bancada, pedras e pontos hidráulicos/elétricos','Verificar tomadas, iluminação e chuveiros','Planejar pintura, limpeza pós-obra e instalação de internet'],
logistics:['Solicitar orçamento de frete/mudança','Separar itens para doação, venda e descarte','Comprar caixas, etiquetas e materiais de embalagem','Atualizar endereço em bancos, trabalho e serviços','Agendar instalação de internet e serviços essenciais','Organizar transporte de móveis e eletrodomésticos'],
home:['Comprar itens essenciais de limpeza e manutenção','Conferir fechaduras, janelas e segurança','Organizar cozinha e lavanderia','Organizar quartos e roupas de cama','Montar lista de compras dos primeiros 30 dias','Atualizar cadastro e contatos do condomínio']
};
let data=loadData();
let activeUser=null;
let cloudReady=false;
let cloudSaveTimer=null;
function loadData(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d)return {...defaults(),...d}}catch(e){}return defaults()}
function defaults(){return {
 goals:[{id:1,title:'Preparação para o concurso ANPD — Cargo 04',area:'Estudos',date:'2027-04-18',priority:'Alta',done:false},{id:2,title:'Organizar a mudança para o Quadra Parque',area:'Casa',date:'',priority:'Alta',done:false},{id:3,title:'Construir reserva financeira',area:'Finanças',date:'2027-12-31',priority:'Alta',done:false},{id:4,title:'Criar portfólio de inovação educacional',area:'Carreira',date:'2027-10-01',priority:'Média',done:false}],
 tx:[
 {id:1,date:'2025-11-01',type:'income',description:'Receita SEEDF — referência da planilha',category:'Salário',amount:4900,account:'SEEDF'},
 {id:2,date:'2025-11-01',type:'income',description:'Receita SENAC — referência da planilha',category:'Salário',amount:4900,account:'SENAC'},
 {id:3,date:'2025-11-01',type:'expense',description:'Aluguel',category:'Moradia',amount:1360,account:''},
 {id:4,date:'2025-11-01',type:'expense',description:'Casa',category:'Casa',amount:711,account:''},
 {id:5,date:'2025-11-01',type:'expense',description:'Carro',category:'Transporte',amount:1667,account:''},
 {id:6,date:'2025-11-01',type:'expense',description:'Fatura Nubank',category:'Cartão de crédito',amount:3500,account:'Nubank'},
 {id:7,date:'2025-11-01',type:'expense',description:'BRB',category:'Cartão de crédito',amount:890.73,account:'BRB'},
 {id:8,date:'2025-11-01',type:'expense',description:'Acordo Pernambucanas',category:'Acordos e dívidas',amount:230,account:''},
 {id:9,date:'2025-11-01',type:'expense',description:'Balé',category:'Educação e atividades',amount:100,account:''},
 {id:10,date:'2025-11-01',type:'expense',description:'Beats',category:'Assinaturas',amount:80,account:''},
 {id:11,date:'2025-11-01',type:'expense',description:'Claro',category:'Comunicação',amount:164.27,account:''},
 {id:12,date:'2025-11-01',type:'expense',description:'Luz',category:'Energia',amount:170,account:''},
 {id:13,date:'2025-11-01',type:'expense',description:'Água',category:'Água',amount:80,account:''},
 {id:14,date:'2025-11-01',type:'expense',description:'Condomínio / acordo',category:'Condomínio',amount:270,account:''}
 ],
 fixed:[{id:1,name:'Aluguel',amount:1360,due:5},{id:2,name:'Carro',amount:1667,due:10},{id:3,name:'Condomínio / acordo',amount:270,due:10},{id:4,name:'Claro',amount:164.27,due:15},{id:5,name:'Luz',amount:170,due:20},{id:6,name:'Água',amount:80,due:20},{id:7,name:'Beats',amount:80,due:10},{id:8,name:'Balé',amount:100,due:10}],
 cards:[{id:1,name:'Nubank',limit:0,due:10},{id:2,name:'BRB',limit:0,due:15}],
 studyChecks:{},studyLogs:[],syllabusChecks:{},moveChecks:{},moveCosts:[],keyDate:'',moveBudget:'',
 lessons:{senac:[],seedf:[]}
}}
function save(){
 localStorage.setItem(KEY,JSON.stringify(data));
 if(activeUser && cloudReady){
  const status=$('#cloudStatus');
  if(status)status.textContent='Salvando…';
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer=setTimeout(()=>saveCloudData(),700);
 }
}
async function saveCloudData(){
 if(!activeUser || !cloudReady || !window.supabaseClient)return;
 const {error}=await window.supabaseClient.from('planner_data').upsert({
  user_id:activeUser.id,
  data:data,
  updated_at:new Date().toISOString()
 });
 const status=$('#cloudStatus');
 if(status){status.textContent=error?'Erro ao sincronizar':'Sincronizado';status.title=error?error.message:'Dados salvos no Supabase';}
 if(error)console.error('Erro ao salvar no Supabase:',error);
}
function setAuthMessage(message,type=''){
 const el=$('#authMessage');if(!el)return;el.textContent=message;el.className='auth-message'+(type?' '+type:'');
}
function showAuthenticatedUI(user){
 activeUser=user;cloudReady=true;
 $('#authGate').classList.add('is-hidden');
 $('#plannerApp').classList.remove('auth-locked');
 $('#cloudStatus').textContent='Conectado';
}
async function loadUserData(user){
 const {data:record,error}=await window.supabaseClient.from('planner_data').select('data').eq('user_id',user.id).maybeSingle();
 if(error)throw error;
 if(record && record.data && typeof record.data==='object'){
  data={...defaults(),...record.data};
  localStorage.setItem(KEY,JSON.stringify(data));
 }else{
  // Migra os dados locais existentes somente quando ainda não há registro na nuvem.
  const local=localStorage.getItem(KEY);
  data=local?{...defaults(),...JSON.parse(local)}:defaults();
  localStorage.setItem(KEY,JSON.stringify(data));
  const {error:insertError}=await window.supabaseClient.from('planner_data').upsert({user_id:user.id,data,updated_at:new Date().toISOString()});
  if(insertError)throw insertError;
 }
 renderAll();
}
async function initializeSupabaseAuth(){
 const gate=$('#authGate'),app=$('#plannerApp');
 if(!window.supabaseClient){setAuthMessage('A configuração do Supabase está incompleta. Confira a Publishable key no arquivo supabase.js.','error');return;}
 app.classList.add('auth-locked');
 const {data:sessionData,error}=await window.supabaseClient.auth.getSession();
 if(error){setAuthMessage('Não foi possível verificar a sessão: '+error.message,'error');return;}
 if(sessionData.session?.user){
  try{await loadUserData(sessionData.session.user);showAuthenticatedUI(sessionData.session.user);}
  catch(err){console.error(err);setAuthMessage('Falha ao carregar dados: '+err.message,'error');}
 }
 $('#loginForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const button=$('#loginButton');button.disabled=true;button.textContent='Entrando…';
  setAuthMessage('Validando acesso…');
  const {data:loginData,error:loginError}=await window.supabaseClient.auth.signInWithPassword({email:$('#loginEmail').value.trim(),password:$('#loginPassword').value});
  if(loginError){setAuthMessage('Não foi possível entrar: '+loginError.message,'error');button.disabled=false;button.textContent='Entrar';return;}
  try{await loadUserData(loginData.user);showAuthenticatedUI(loginData.user);setAuthMessage('Acesso realizado.','success');}
  catch(err){console.error(err);await window.supabaseClient.auth.signOut();setAuthMessage('Login realizado, mas houve erro ao carregar/salvar os dados: '+err.message,'error');}
  button.disabled=false;button.textContent='Entrar';
 });
 $('#logoutButton').addEventListener('click',async()=>{
  await saveCloudData();
  const {error:signOutError}=await window.supabaseClient.auth.signOut();
  if(signOutError){toast('Não foi possível sair: '+signOutError.message);return;}
  activeUser=null;cloudReady=false;app.classList.add('auth-locked');gate.classList.remove('is-hidden');$('#loginPassword').value='';setAuthMessage('Você saiu da sua conta. Entre novamente para acessar seus dados.');
 });
}

function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500)}
function datePt(d){if(!d)return 'Sem prazo';return new Date(d+'T12:00:00').toLocaleDateString('pt-BR')}
function showView(name){$$('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));$$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.view===name));const active=$(`[data-view="${name}"]`);$('#pageHeading').textContent=active?active.textContent.trim():'Painel inicial';$('#sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});renderAll()}
$$('.nav-link').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
$$('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showView(a.dataset.go)}));
$('#mobileMenu').onclick=()=>$('#sidebar').classList.toggle('open');
$('#todayLabel').textContent=new Date().toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'short',year:'numeric'});
function daysLeft(){return Math.max(0,Math.ceil((new Date(examDate+'T12:00:00')-new Date(isoToday()+'T12:00:00'))/86400000))}
function getPlan(date){const start=new Date('2026-12-26T12:00:00'),d=new Date(date+'T12:00:00');const diff=Math.max(0,Math.floor((d-start)/86400000));return studyRotation[diff%studyRotation.length]}
function renderDashboard(){
 const left=daysLeft();$('#daysToExam').textContent=left;$('#contestCountdown').textContent=left;
 const checked=Object.values(data.syllabusChecks).filter(Boolean).length,total=syllabus.reduce((a,g)=>a+g.topics.length,0),pct=Math.round(checked/total*100);$('#studyProgressBar').style.width=pct+'%';$('#studyProgressText').textContent=pct+'% do edital marcado';
 $('#goalCount').textContent=data.goals.filter(g=>!g.done).length;
 const currentMonth=isoToday().slice(0,7),latestMonth=data.tx.map(t=>t.date?.slice(0,7)).filter(Boolean).sort().at(-1),month=data.tx.some(t=>t.date?.slice(0,7)===currentMonth)?currentMonth:(latestMonth||currentMonth),tx=data.tx.filter(t=>t.date?.slice(0,7)===month),inc=tx.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0),exp=tx.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);$('#dashBalance').textContent=brl(inc-exp);
 const moveTotal=Object.values(data.moveChecks).filter(Boolean).length,moveAll=Object.values(moveSeed).flat().length,mPct=Math.round(moveTotal/moveAll*100);$('#moveProgress').textContent=mPct+'%';$('#moveProgressBar').style.width=mPct+'%';
 const p=getPlan(isoToday());$('#todayStudyCard').innerHTML=`<h3>${safe(p.subject)}</h3><p>${safe(p.topic)}</p><div class="study-blocks"><span>70 min · teoria</span><span>35 min · questões</span><span>15 min · revisão</span></div>`;
 const active=data.goals.filter(g=>!g.done).slice(0,4);$('#dashboardGoals').innerHTML=active.length?active.map(g=>`<div class="compact-item"><i class="dot"></i><div><strong>${safe(g.title)}</strong><small>${safe(g.area)} · ${safe(g.priority)}</small></div></div>`).join(''):'<div class="empty-state">Nenhuma meta pendente.</div>';
 const days=['SEG','TER','QUA','QUI','SEX','SÁB','DOM'];$('#weekSummary').innerHTML=days.map((day,i)=>{const dt=new Date();const monday=new Date(dt);monday.setDate(dt.getDate()-((dt.getDay()+6)%7)+i);const key=monday.toLocaleDateString('en-CA');const p=getPlan(key);return `<div class="day-chip"><span>${day}</span><strong>${monday.getDate()}</strong><small>${i===6?'Revisão leve':p.type==='Básica'?'Básica':p.type==='Discursiva'?'Discursiva':'Específica'}</small></div>`}).join('');
}
function renderGoals(){
 $('#goalCounter').textContent=data.goals.length+' metas';$('#goalsList').innerHTML=data.goals.length?data.goals.map(g=>`<article class="goal-card"><div class="goal-card-top"><span class="tag ${g.priority==='Alta'?'high':''}">${safe(g.priority)}</span><span class="tag ${g.done?'done':''}">${g.done?'Concluída':safe(g.area)}</span></div><h3>${safe(g.title)}</h3><p>Prazo: ${datePt(g.date)}</p><div class="card-actions"><button class="tiny-btn" data-goal-done="${g.id}">${g.done?'Reabrir':'Marcar concluída'}</button><button class="tiny-btn" data-goal-del="${g.id}">Excluir</button></div></article>`).join(''):'<div class="empty-state">Cadastre sua primeira meta.</div>';
 $$('[data-goal-done]').forEach(b=>b.onclick=()=>{const g=data.goals.find(x=>x.id==b.dataset.goalDone);g.done=!g.done;save();renderAll()});$$('[data-goal-del]').forEach(b=>b.onclick=()=>{data.goals=data.goals.filter(x=>x.id!=b.dataset.goalDel);save();renderAll()});
}
$('#goalForm').onsubmit=e=>{e.preventDefault();data.goals.unshift({id:Date.now(),title:$('#goalTitle').value,area:$('#goalArea').value,date:$('#goalDate').value,priority:$('#goalPriority').value,done:false});save();e.target.reset();renderAll();toast('Meta adicionada!')};
function renderStudy(){
 const date=$('#studyDate').value||isoToday(),p=getPlan(date),key=date;$('#dailyPlan').innerHTML=`
 <article class="plan-card"><span class="duration">70 MINUTOS · BLOCO 1</span><h3>${safe(p.subject)}</h3><p>${safe(p.topic)}</p><p><b>Como executar:</b> ${safe(p.method)}</p><label><input type="checkbox" data-study-check="${key}-1" ${data.studyChecks[key+'-1']?'checked':''}> Concluí o bloco de teoria</label></article>
 <article class="plan-card"><span class="duration">35 MINUTOS · BLOCO 2</span><h3>Questões CEBRASPE — Certo ou Errado</h3><p>Resolva questões do tema do dia. Registre o motivo de cada erro e diferencie desconhecimento, distração e interpretação.</p><label><input type="checkbox" data-study-check="${key}-2" ${data.studyChecks[key+'-2']?'checked':''}> Concluí as questões</label></article>
 <article class="plan-card"><span class="duration">15 MINUTOS · BLOCO 3</span><h3>Revisão ativa e caderno de erros</h3><p>Recupere o conteúdo sem consultar o material, revise flashcards e anote o que precisa voltar na próxima semana.</p><label><input type="checkbox" data-study-check="${key}-3" ${data.studyChecks[key+'-3']?'checked':''}> Fiz a revisão ativa</label></article>
 <article class="plan-card"><span class="duration">ORIENTAÇÃO DO DIA</span><h3>${safe(p.type)} · ${datePt(date)}</h3><p>O plano gira entre as disciplinas do edital. Aos domingos, priorize revisão, discursiva ou descanso, conforme sua carga acumulada. Ajuste a sequência quando houver necessidade.</p><p><b>Meta:</b> 2 horas de estudo ativo.</p></article>`;
 $$('[data-study-check]').forEach(c=>c.onchange=()=>{data.studyChecks[c.dataset.studyCheck]=c.checked;save();renderDashboard()});
 $('#performanceHistory').innerHTML=data.studyLogs.slice(-5).reverse().map(l=>`<div class="history-row"><b>${datePt(l.date)}</b> · ${l.done} questões · ${l.right} acertos ${l.notes?'· '+safe(l.notes):''}</div>`).join('');
}
$('#studyDate').value=isoToday();$('#studyDate').onchange=renderStudy;$('#todayStudyBtn').onclick=()=>{$('#studyDate').value=isoToday();renderStudy()};
$('#performanceForm').onsubmit=e=>{e.preventDefault();const done=+$('#questionsDone').value,right=+$('#questionsRight').value;if(right>done){toast('Acertos não podem superar questões feitas.');return}data.studyLogs.push({date:$('#studyDate').value,done,right,notes:$('#studyNotes').value});save();e.target.reset();$('#questionsDone').value=0;$('#questionsRight').value=0;renderStudy();toast('Desempenho registrado!')};
function renderSyllabus(){
 const all=syllabus.reduce((a,g)=>a+g.topics.length,0),done=Object.values(data.syllabusChecks).filter(Boolean).length,pct=Math.round(done/all*100);$('#syllabusPercent').textContent=pct+'%';$('#syllabusBar').style.width=pct+'%';
 $('#syllabusList').innerHTML=syllabus.map((g,gi)=>`<details class="syllabus-group" ${gi===0?'open':''}><summary>${safe(g.title)} <span>${g.topics.filter((t,ti)=>data.syllabusChecks[gi+'-'+ti]).length}/${g.topics.length} tópicos</span></summary><div class="syllabus-items">${g.topics.map((t,ti)=>`<label class="syllabus-item"><input type="checkbox" data-syllabus="${gi+'-'+ti}" ${data.syllabusChecks[gi+'-'+ti]?'checked':''}><span><b>${safe(t[0])}:</b> ${safe(t[1])}</span></label>`).join('')}</div></details>`).join('');
 $$('[data-syllabus]').forEach(c=>c.onchange=()=>{data.syllabusChecks[c.dataset.syllabus]=c.checked;save();renderSyllabus();renderDashboard()});
}
function financeMonth(){return $('#financeMonth').value||isoToday().slice(0,7)}
function renderFinance(){
 const month=financeMonth(),tx=data.tx.filter(t=>t.date?.slice(0,7)===month),inc=tx.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0),exp=tx.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
 $('#incomeTotal').textContent=brl(inc);$('#expenseTotal').textContent=brl(exp);$('#balanceTotal').textContent=brl(inc-exp);$('#balanceTotal').className=inc-exp>=0?'positive':'negative';$('#fixedTotal').textContent=brl(data.fixed.reduce((s,f)=>s+f.amount,0));
 $('#transactionsList').innerHTML=tx.length?`<table class="data-table"><thead><tr><th>Descrição</th><th>Tipo</th><th>Valor</th><th></th></tr></thead><tbody>${tx.map(t=>`<tr><td>${safe(t.description)}<br><small>${datePt(t.date)} · ${safe(t.category||'')}</small></td><td>${t.type==='income'?'Receita':'Despesa'}</td><td class="${t.type==='income'?'positive':'negative'}">${brl(t.amount)}</td><td><button class="tiny-btn" data-tx-del="${t.id}">Excluir</button></td></tr>`).join('')}</tbody></table>`:'<div class="empty-state">Nenhum lançamento neste mês.</div>';
 $$('[data-tx-del]').forEach(b=>b.onclick=()=>{data.tx=data.tx.filter(t=>t.id!=b.dataset.txDel);save();renderFinance();renderDashboard()});
 $('#fixedList').innerHTML=data.fixed.map(f=>`<div class="compact-item"><i class="dot"></i><div style="flex:1"><strong>${safe(f.name)}</strong><small>Dia ${f.due||'—'} · ${brl(f.amount)}</small></div><button class="tiny-btn" data-fixed-del="${f.id}">×</button></div>`).join('')||'<div class="empty-state">Nenhuma conta fixa.</div>';
 $$('[data-fixed-del]').forEach(b=>b.onclick=()=>{data.fixed=data.fixed.filter(f=>f.id!=b.dataset.fixedDel);save();renderFinance()});
 $('#cardsList').innerHTML=data.cards.map(c=>`<div class="card-mini"><div><strong>${safe(c.name)}</strong><small>Vencimento dia ${c.due||'—'} · Limite ${brl(c.limit)}</small></div><button class="tiny-btn" data-card-del="${c.id}">Excluir</button></div>`).join('')||'<div class="empty-state">Cadastre seus cartões.</div>';
 $$('[data-card-del]').forEach(b=>b.onclick=()=>{data.cards=data.cards.filter(c=>c.id!=b.dataset.cardDel);save();renderFinance()});
}
$('#financeMonth').value=data.tx.map(t=>t.date?.slice(0,7)).filter(Boolean).sort().at(-1)||isoToday().slice(0,7);$('#financeMonth').onchange=renderFinance;
$('#addTransactionBtn').onclick=()=>{$('#txDate').value=isoToday();$('#transactionDialog').showModal()};
$('#quickBackup').onclick=exportData;$('#exportBtn').onclick=exportData;
$('#saveTransaction').onclick=e=>{e.preventDefault();const amount=+$('#txAmount').value;if(amount<=0){toast('Informe um valor válido.');return}data.tx.push({id:Date.now(),date:$('#txDate').value,type:$('#txType').value,description:$('#txDescription').value,amount,category:$('#txCategory').value,account:$('#txAccount').value});save();$('#transactionDialog').close();$('#transactionForm').reset();renderFinance();renderDashboard();toast('Lançamento salvo!')};
$('#fixedForm').onsubmit=e=>{e.preventDefault();data.fixed.push({id:Date.now(),name:$('#fixedName').value,amount:+$('#fixedAmount').value,due:+$('#fixedDue').value});save();e.target.reset();renderFinance();toast('Conta fixa adicionada!')};
$('#cardForm').onsubmit=e=>{e.preventDefault();data.cards.push({id:Date.now(),name:$('#cardName').value,limit:+$('#cardLimit').value,due:+$('#cardDue').value});save();e.target.reset();renderFinance();toast('Cartão cadastrado!')};
function renderMove(){
 $('#keyDate').value=data.keyDate||'';$('#moveBudget').value=data.moveBudget||'';
 const groups=[['moveDocs','docs'],['moveSetup','setup'],['moveLogistics','logistics'],['moveHome','home']];
 groups.forEach(([id,key])=>{$('#'+id).innerHTML=moveSeed[key].map((item,i)=>{const k=key+'-'+i,done=!!data.moveChecks[k];return `<label class="check-row ${done?'done':''}"><input type="checkbox" data-move="${k}" ${done?'checked':''}><span>${safe(item)}</span></label>`}).join('')});
 $$('[data-move]').forEach(c=>c.onchange=()=>{data.moveChecks[c.dataset.move]=c.checked;save();renderMove();renderDashboard()});
 const total=Object.values(moveSeed).flat().length,done=Object.values(data.moveChecks).filter(Boolean).length,pct=Math.round(done/total*100);$('#movePercentBig').textContent=pct+'%';$('#moveBarBig').style.width=pct+'%';
 $('#moveCosts').innerHTML=data.moveCosts.length?`<table class="data-table"><thead><tr><th>Item</th><th>Categoria</th><th>Estimativa</th><th></th></tr></thead><tbody>${data.moveCosts.map(c=>`<tr><td>${safe(c.name)}</td><td>${safe(c.category)}</td><td>${brl(c.amount)}</td><td><button class="tiny-btn" data-cost-del="${c.id}">Excluir</button></td></tr>`).join('')}</tbody></table><p class="hint">Total estimado: <b>${brl(data.moveCosts.reduce((s,c)=>s+c.amount,0))}</b> · Orçamento definido: ${data.moveBudget?brl(+data.moveBudget):'não definido'}</p>`:'<div class="empty-state">Adicione custos estimados de frete, reforma, marcenaria, instalações e compras essenciais.</div>';
 $$('[data-cost-del]').forEach(b=>b.onclick=()=>{data.moveCosts=data.moveCosts.filter(c=>c.id!=b.dataset.costDel);save();renderMove()});
}
$('#keyDate').onchange=e=>{data.keyDate=e.target.value;save()};$('#moveBudget').onchange=e=>{data.moveBudget=e.target.value;save()};
$('#addMoveCost').onclick=()=>openSimple('Novo custo da mudança',[{id:'name',label:'Descrição',placeholder:'Ex.: Frete da mudança'},{id:'category',label:'Categoria',placeholder:'Ex.: Transporte, reforma, móveis'},{id:'amount',label:'Valor estimado (R$)',type:'number'}],vals=>{data.moveCosts.push({id:Date.now(),...vals,amount:+vals.amount});save();renderMove();toast('Custo adicionado!')});
function openSimple(title,fields,callback){$('#simpleTitle').textContent=title;$('#simpleFields').innerHTML=fields.map(f=>`<label>${safe(f.label)}<input id="simple-${f.id}" ${f.type==='number'?'type="number" step="0.01" min="0"':''} placeholder="${safe(f.placeholder||'')}" ${f.required===false?'':'required'}></label>`).join('');$('#simpleDialog').showModal();$('#simpleSave').onclick=e=>{e.preventDefault();const vals={};fields.forEach(f=>vals[f.id]=$('#simple-'+f.id).value);if(fields.some(f=>f.required!==false&&!vals[f.id]))return;callback(vals);$('#simpleDialog').close()}}
function lessonSubmit(kind){
 const prefix=kind==='senac'?'senac':'seedf',form=$('#'+prefix+'Form');form.onsubmit=e=>{e.preventDefault();const get=id=>$('#'+prefix+id).value;data.lessons[kind].unshift({id:Date.now(),unit:get('Unit'),date:get('Date'),duration:get('Duration'),topic:get('Topic'),objective:get('Objective'),activity:get('Activity'),assessment:get('Assessment')});save();form.reset();renderLessons(kind);toast('Planejamento salvo!')}
}
function renderLessons(kind){
 const target=kind==='senac'?'senacLessons':'seedfLessons',arr=data.lessons[kind];$('#'+target).innerHTML=arr.length?arr.map(l=>`<article class="lesson-card"><div class="lesson-card-top"><span class="tag">${kind.toUpperCase()}</span><span class="lesson-meta">${datePt(l.date)} · ${safe(l.duration)}</span></div><h3>${safe(l.unit)}</h3><p><b>Tema:</b> ${safe(l.topic)}</p>${l.objective?`<p><b>Objetivo:</b> ${safe(l.objective)}</p>`:''}<details><summary>Ver metodologia e avaliação</summary><p>${safe(l.activity||'Não informado')}</p><p><b>Recursos / avaliação:</b> ${safe(l.assessment||'Não informado')}</p></details><div class="card-actions"><button class="tiny-btn" data-lesson-del="${l.id}" data-kind="${kind}">Excluir</button></div></article>`).join(''):'<div class="empty-state">Seus planejamentos aparecerão aqui depois de salvos.</div>';
 $$('[data-lesson-del]').forEach(b=>b.onclick=()=>{data.lessons[b.dataset.kind]=data.lessons[b.dataset.kind].filter(l=>l.id!=b.dataset.lessonDel);save();renderLessons(b.dataset.kind)});
}
lessonSubmit('senac');lessonSubmit('seedf');
function exportData(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='hellen-planner-backup-'+isoToday()+'.json';a.click();URL.revokeObjectURL(url);toast('Backup exportado!')}
$('#importFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const parsed=JSON.parse(await f.text());if(!parsed||typeof parsed!=='object'||!Array.isArray(parsed.goals)||!Array.isArray(parsed.tx))throw Error('Formato inválido');if(!confirm('A importação substituirá os dados atuais. Deseja continuar?'))return;data={...defaults(),...parsed};save();renderAll();toast('Backup restaurado!')}catch(err){toast('Não foi possível importar este arquivo.')}e.target.value=''};
function renderAll(){renderDashboard();renderGoals();renderStudy();renderSyllabus();renderFinance();renderMove();renderLessons('senac');renderLessons('seedf')}
renderAll();

// Calendário Escolar Anual 2027 — Rede Pública do DF
const schoolEvents2027=[
 {date:'15 FEV',title:'Início do ano letivo',detail:'Acolhimento e início do 1º bimestre.'},
 {date:'15 FEV – 23 ABR',title:'1º bimestre',detail:'Período de desenvolvimento e avaliação das aprendizagens.'},
 {date:'26 ABR – 09 JUL',title:'2º bimestre',detail:'Encerramento do 1º semestre letivo em 9 de julho.'},
 {date:'12 – 26 JUL',title:'Recesso escolar de julho',detail:'Conferir calendário oficial e orientações da unidade escolar.'},
 {date:'27 JUL – 04 OUT',title:'3º bimestre',detail:'Retomada das atividades letivas do segundo semestre.'},
 {date:'05 OUT – 21 DEZ',title:'4º bimestre',detail:'Último período bimestral do ano letivo.'},
 {date:'22 DEZ',title:'Avaliação final / encerramento',detail:'A Agência Brasília informa 22/12 como encerramento do ano letivo.'}
];
function renderSchoolCalendar(){const el=document.querySelector('#schoolCalendarEvents');if(!el)return;el.innerHTML=schoolEvents2027.map(ev=>`<article class="calendar-event"><div class="event-date">${safe(ev.date)}</div><div><strong>${safe(ev.title)}</strong><small>${safe(ev.detail)}</small></div></article>`).join('')}
const oldRenderAll=renderAll;renderAll=function(){oldRenderAll();renderSchoolCalendar()};renderSchoolCalendar();

// Inicializa autenticação e sincronização com Supabase após carregar a interface.
document.addEventListener('DOMContentLoaded', initializeSupabaseAuth);
