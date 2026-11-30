import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank} from '../dist/assets/questions.js';

// Planning/inventory only: never writes dist or changes the live question bank.
async function loadBaseline(commit){
 const text=execFileSync('git',['show',`${commit}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:16*1024*1024});
 const source=text.replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
 return (await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)).questionBank;
}
const baseline='a974d4f';
const [mathClosed,criminalClosed]=await Promise.all([loadBaseline('daf4c64'),loadBaseline('a974d4f')]);
const subset=(bank,id)=>bank.questions.filter(q=>q.subjectId===id);
assert.deepEqual(subset(questionBank,'matematica'),subset(mathClosed,'matematica'),'1000 math records unchanged since accepted closure');
assert.deepEqual(subset(questionBank,'criminalistica'),subset(criminalClosed,'criminalistica'),'500 criminal records unchanged since accepted closure');
const qs=subset(questionBank,'farmacia'),byNumber=new Map(qs.map(q=>[q.number,q]));
assert.deepEqual(qs,subset(criminalClosed,'farmacia'),'planning baseline must not silently move after execution begins');
assert.equal(qs.length,1000);assert.deepEqual(qs.map(q=>q.number),Array.from({length:1000},(_,i)=>i+1));
assert.equal(new Set(qs.map(q=>q.id)).size,1000);
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const structural=[];
for(const q of qs){
 if(!q.stem||!q.explanation||!q.topic||!q.area||q.options.length!==5||new Set(q.options.map(o=>normalize(o.text))).size!==5||q.options.filter(o=>o.letter===q.answer).length!==1)structural.push(q.id);
}
function duplicateGroups(key){const groups=new Map();for(const q of qs){const k=key(q);groups.set(k,[...(groups.get(k)||[]),q.id]);}return [...groups.values()].filter(ids=>ids.length>1);}
const short=qs.filter(q=>q.explanation.split(/\s+/).length<10),echo=qs.filter(q=>q.explanation.startsWith('A alternativa correta é:'));
const longCorrect=qs.filter(q=>{const right=q.options.find(o=>o.letter===q.answer).text.length;return right>60&&right>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length));});
const shortRange=(a,b)=>short.filter(q=>q.number>=a&&q.number<=b).length;
const letters=qs.map(q=>q.answer).join('');
const periodic=Object.fromEntries([5,10,25,50].map(lag=>[lag,[...letters.slice(lag)].filter((x,i)=>x===letters[i]).length/(letters.length-lag)]));
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const entry=(n,action,reason)=>{const q=byNumber.get(n);assert(q,n);return {id:q.id,baselineDisplayNumber:n,currentTopic:q.topic,area:q.area,action,reason};};
const batches=[
 {lot:1,title:'Portaria 344: aplicação por lista e documento',numbers:range(85,134),action:'replace_entire_exercise',reason:'Substituir reiterações de consultar a norma/conferir cadastro por aplicação de requisitos sanitários específicos, mantendo a cobertura temática.',
  blueprint:[['Listas A: validade, quantidade, formas e hipóteses pertinentes',10],['B1/B2: distinções documentais e limites aplicáveis',10],['C1/C5: receita, quantidades, associações e conferências',10],['C2/C3: exigências específicas, termos e situações delimitadas',10],['SNCR: operação atual, distinção de papel/eletrônico e transição',10]]},
 {lot:2,title:'Portaria 344: exceções, rastreabilidade e atualização de 2026',numbers:range(135,184),action:'replace_entire_exercise',reason:'Retirar sínteses genéricas repetidas, corrigir os comandos de 163/168 e cobrar exceções e decisões operacionais específicas.',
  blueprint:[['C4 e demais grupos: estrutura, insumos, proibições e escopo',10],['Adendos e exceções de controle: casos sustentados na lista vigente',10],['Retenção, escrituração, inventário e divergências documentadas',10],['SNCR: emissão, consulta, utilização e transição de RCE/RET',10],['Texto histórico de 1998 versus regra atual explicitamente datada',5],['Integração de lista, documento, prazo e quantidade',5]]},
 {lot:3,title:'Farmacotécnica e qualidade I',numbers:range(655,704),action:'replace_entire_exercise',reason:'Converter séries predominantemente definicionais e distratores de negação evidente em problemas de formulação e decisão técnica.',
  blueprint:[['Pós/granulados e uniformidade de mistura',5],['Liberação modificada',5],['Embalagem e compatibilidade',5],['Técnica asséptica e fluxo',5],['Controle microbiológico',5],['Validação e qualificação',5],['Água farmacêutica',5],['Reologia e tixotropia',5],['Compatibilidade físico-química',5],['Armazenamento, transporte e excursões',5]]},
 {lot:4,title:'Farmacotécnica e qualidade II',numbers:range(705,754),action:'replace_entire_exercise',reason:'Cobrar mecanismos, parâmetros e interpretação de não conformidades, em lugar de definições com correta destacada por quatro afirmações frágeis.',
  blueprint:[['Solubilidade e sistemas de solubilização',5],['Tampões e pH',5],['Conservantes e eficácia',5],['Tonicidade',5],['Filtração e integridade',5],['Liofilização',5],['Blísteres e barreiras',5],['Validação de limpeza',5],['Desvios e impacto',5],['CAPA e verificação de eficácia',5]]},
 {lot:5,title:'Farmacotécnica e qualidade III',numbers:range(755,804),action:'replace_entire_exercise',reason:'Reformular as séries de definições e explicações-eco em interpretação de dados de controle de qualidade e decisões justificadas.',
  blueprint:[['Desintegração',5],['Dissolução e perfis',5],['Uniformidade de doses',5],['Identificação e seletividade',5],['Amostragem',5],['Metrologia e calibração',5],['Reclamações técnicas',5],['Recolhimento',5],['Gerenciamento de risco',5],['Garantia da qualidade e auditoria',5]]},
 {lot:6,title:'Clínica e farmacologia aplicada I',numbers:range(805,854),action:'replace_entire_exercise',reason:'Substituir respostas de reconhecimento muito genérico por casos que exijam conhecimento farmacológico e análise dos dados do paciente.',
  blueprint:[['Eventos adversos e causalidade',5],['Interações farmacológicas',5],['Função renal e decisões de cuidado',5],['Função hepática',5],['Adesão e problemas de utilização',5],['Antimicrobianos',5],['Analgésicos e riscos',5],['Insulinoterapia e medicamentos de alerta elevado',5],['Dispositivos inalatórios',5],['Conciliação medicamentosa',5]]},
 {lot:7,title:'Clínica e farmacologia aplicada II',numbers:range(855,904),action:'replace_entire_exercise',reason:'Eliminar o bloco de 50 explicações que apenas repetem o gabarito e tornar os casos discriminantes por mecanismo, contraindicação e monitoramento pertinentes.',
  blueprint:[['Anticoagulantes',5],['Anti-hipertensivos',5],['Antidiabéticos',5],['Corticosteroides',5],['Asma',5],['Pediatria',5],['Pessoa idosa',5],['Gestação/lactação',5],['Vacinas e rede de frio',5],['Uso racional e decisões integradas',5]]}
].map(batch=>{
 assert.equal(batch.blueprint.reduce((n,[,count])=>n+count,0),batch.numbers.length);
 const {numbers,action,reason,...rest}=batch;
 return {...rest,count:numbers.length,items:numbers.map(n=>entry(n,action,reason))};
});
const calculationNumbers=Array.from({length:16},(_,i)=>[505+i*5+3,505+i*5+4]).flat();
const localizedNumbers=[311,317,322,323,334,348,440];
batches.push({lot:8,title:'Cálculos selecionados, reparos pontuais e fechamento',count:39,
 items:[...calculationNumbers.map(n=>entry(n,'replace_entire_exercise','Substituir duas das cinco aplicações muito próximas de cada família numérica; preservar três fundamentos e ampliar integração/unidades/etapas.')),
 ...localizedNumbers.map(n=>entry(n,n===440?'repair_command_answer_fit':'repair_distractors_and_explanation',n===440?'Pergunta pede construção da lista, mas a correta descreve comparação com nova prescrição; alinhar comando, opções e explicação.':'Distratores pouco competitivos e pista de extensão; preservar o núcleo correto e revisar o exercício como conjunto.'))],
 blueprint:[['Dose diária versus dose por administração e apresentações',8],['Diluições, reconstituição e múltiplas etapas',8],['Velocidade/tempo de infusão e conversões',8],['Integração farmacocinética com premissas dadas e cálculos de formulação',8]],
 closingTasks:['Ordenação definitiva das alternativas preservadas, sem ciclo e sem desfazer listas numéricas úteis.',
 'Proteger/migrar identidade da alternativa selecionada quando só a ordem mudar; manter status do mesmo exercício.',
 'Versionar substitutas para não herdar acertos/erros antigos; preservar registros históricos.',
 'Agrupar assuntos e conciliar filtros/prática/simulado/estatísticas/contagens/cache, preservando IDs.',
 'Conferir cobertura por objetivo/ID, todas as decisões dos lotes, lacunas normativas concretas e publicação final.']});
const allItems=batches.flatMap(b=>b.items),targets=new Set(allItems.map(i=>i.id));
assert.equal(allItems.length,389);assert.equal(targets.size,389);assert(batches.every(b=>b.count<=50));
assert.equal(allItems.filter(i=>i.action==='replace_entire_exercise').length,382);
const preserve=qs.filter(q=>!targets.has(q.id)).map(q=>({id:q.id,baselineDisplayNumber:q.number,action:'preserve_content_unless_concrete_error_is_documented'}));
assert.equal(preserve.length,611);
const snapshot=q=>({id:q.id,number:q.number,topic:q.topic,stem:q.stem,options:q.options,answer:q.answer,explanation:q.explanation});
const sources={
 SNCR_TRANSITION_1046:'https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=9428&cod_modulo=310&link=S&numeroAto=00001046&orgao=RDC%2FDC%2FANVISA%2FMS&seqAto=000&tipo=RDC&valorAno=2026',
 ELECTRONIC:'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/sncr/receituario-eletronico',
 PAPER:'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/sncr/receituario-fisico',
 LISTS:'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/lista-substancias',
 SNCR_STAGE:'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/inicio-de-nova-etapa-do-sncr-o-que-muda-a-partir-de-30-de-setembro'
};
const result={date:'2026-11-30',baseline,status:'proposed_not_applied',subject:'farmacia',questionCount:1000,
 closedSubjects:{matematica:{count:1000,unchangedSince:'daf4c64',record:'Auditoria_Final_Matematica_2026-11-30.txt'},criminalistica:{count:500,unchangedSince:'a974d4f',record:'Execucao_Criminalistica_Final_2026-11-30.txt'}},
 diagnostic:{structuralIssues:structural,exactDuplicateStems:duplicateGroups(q=>normalize(q.stem)),sameOptionSets:duplicateGroups(q=>q.options.map(o=>normalize(o.text)).sort().join('|')),
  sharedOptionSetJudgement:[{ids:['farmacia-056','farmacia-172'],disposition:'preserve',reason:'Distinct questions about colour of A and B notifications, with different correct texts; same five colour options do not establish a repeated exercise.'}],
  periodicMatches:periodic,explanationsUnderTenWords:short.length,shortExplanationBreakdown:{calculations505to584:shortRange(505,584),formulation585to654:shortRange(585,654),formulation655to804:shortRange(655,804),clinical805to904:shortRange(805,904)},
  explanationEchoIds:echo.map(q=>q.id),longCorrectCandidates:longCorrect.map(q=>({id:q.id,number:q.number})),individualReferenceFieldsPresent:qs.filter(q=>q.reference).length,
  warning:'Indicators are queues for editorial judgement, not proof of wrong answer or a mandate to rewrite every short item.'},
 counts:{batches:8,totalContentInterventions:389,wholeExerciseReplacements:382,localizedRepairs:7,preserveContentInThisPlan:611},
 batches,preserve,
 normativeReview:{referenceDate:'2026-11-30',coreControlIds:qs.filter(q=>q.number>=65&&q.number<=184).map(q=>q.id),
  claimsToCheck:['Separate the original 1998 historical text from the current consolidated rules and current annex.',
   'Distinguish old annex paper forms (printing until 2026-02-12), version 1 (2026-02-13 through 2026-05-17), and version 2 (new printing from 2026-05-18); lawful stock usage is a separate question.',
   'RDC 1046/2026 changes the RCE/RET electronic transition to 2027-03-03; mandatory SNCR numbering from 2027-03-04 in that scope, not every document indiscriminately.',
   'Check current list/addendum, formulation, prescription type, quantity, validity, territorial scope, exceptions and records before authoring each rule-dependent item.',
   'Current operational availability, paper transition and electronic numbering are different assertions; dates must be anchored in each scenario.'],
  sources,notCertified:'This plan is not an individual regulatory/clinical validation of all 1000 existing questions.'},
 inspectedExamples:[56,65,76,80,83,84,85,100,106,114,121,122,125,138,145,155,163,168,174,180,311,317,322,323,334,348,440,506,520,575,585,620,629,642,648,654,655,664,700,750,782,805,830,837,853,855,858,900].map(n=>snapshot(byNumber.get(n))),
 acceptance:['Publish only complete reviewed batches; one unique ID per planned intervention.',
  'Author all options together; record why each distractor fails the exact command and review grammar and scope.',
  'Majority application/analysis appropriate to university-level public exams; preserve useful fundamentals; no cosmetic context or difficulty-by-length rule.',
  'State all data; no dependency on neighbouring items, absolute wording as the sole clue or systematic longer correct answer.',
  'Independently solve calculations, including rounding, units, daily/per-dose distinction and all distractors.',
  'Record primary source, article/section, date and scope for normative/clinical claims; recheck sensitive rules at execution.',
  'Use bulary, PCDT and primary technical sources appropriate to the named medicine and conditions; avoid inventing clinical cutoffs.',
  'New content versions for replacements; stable IDs, historical records and answer meaning for order-only changes.',
  'Structural, duplicate and semantic screening, legitimate numerical order, no repeating five-letter cycle, runtime counts and cache.',
  'Final closure integrates per-batch reviews; no second blanket rewrite series. Correct confirmed concrete errors when found, documenting any added ID, evidence and scope in that batch; no automatic expansion based on generic indicators.'],
 limits:['The complete original pharmacist syllabus was not located in repository; the plan uses the current bank and recorded scope, not a new literal certification of that missing original.',
  'All 1000 records were structurally screened; all stems of the 350 large-block targets and the 80 calculation explanations were read in this diagnosis, with directed option review. This is not a fresh independent solution of all 1000 questions.',
  '389 is the proposed editorial scope, not a claim of 389 scientifically wrong answers. 611 preserve decisions do not certify absence of errors.',
  'No website question, UI, asset or cache changed while generating this plan.']};
fs.writeFileSync('relatorios/Plano_Farmacia_2026-11-30.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({status:result.status,closedSubjects:result.closedSubjects,diagnostic:{...result.diagnostic,explanationEchoIds:result.diagnostic.explanationEchoIds.length},counts:result.counts,batches:batches.map(b=>({lot:b.lot,title:b.title,count:b.count}))},null,2));
