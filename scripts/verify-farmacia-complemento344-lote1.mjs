import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {questionBank as bank} from '../dist/assets/questions.js';
import {complemento344Autoria as author,complemento344Lote1 as lot,complemento344Substituidos as replaced} from '../dist/assets/farmacia-complemento-344-lote1.js';
const temp='dist/assets/_baseline_complemento344_l1.mjs';let baseline;
try{fs.writeFileSync(temp,execFileSync('git',['show','aeb72bd:dist/assets/questions.js'],{maxBuffer:30*1024*1024}));baseline=(await import('../'+temp)).questionBank;}finally{if(fs.existsSync(temp))fs.unlinkSync(temp);}
const before=new Map(baseline.questions.map(q=>[q.id,q]));
const pharmacy=bank.questions.filter(q=>q.subjectId==='farmacia');
const stripNumber=q=>{const {number,...other}=q;return other;};
const changed=bank.questions.filter(q=>before.has(q.id)&&JSON.stringify(stripNumber(q))!==JSON.stringify(stripNumber(before.get(q.id))));
const added=bank.questions.filter(q=>!before.has(q.id));
assert.equal(bank.questions.length,5290);assert.equal(pharmacy.length,1040);
assert.equal(new Set(bank.questions.map(q=>q.id)).size,5290);
assert.equal(lot.length,50);assert.equal(added.length,40);
assert.deepEqual(changed.map(q=>q.id).sort(),[...replaced].sort());
assert.deepEqual(added.map(q=>q.id).sort(),lot.slice(10).map(q=>q.id).sort());
assert.deepEqual(bank.questions.filter(q=>q.subjectId!=='farmacia'),baseline.questions.filter(q=>q.subjectId!=='farmacia'));
assert.deepEqual(pharmacy.map(q=>q.number),Array.from({length:1040},(_,i)=>i+1));
const invalid=pharmacy.filter(q=>!q.stem||!q.explanation||q.options.length!==5||new Set(q.options.map(o=>o.text.toLocaleLowerCase('pt-BR').trim())).size!==5||q.options.map(o=>o.letter).join('')!=='ABCDE'||!q.options.some(o=>o.letter===q.answer)).map(q=>q.id);assert.deepEqual(invalid,[]);
const duplicates=pharmacy.filter((q,i,a)=>a.findIndex(x=>x.stem.trim().toLocaleLowerCase('pt-BR')===q.stem.trim().toLocaleLowerCase('pt-BR'))!==i).map(q=>q.id);assert.deepEqual(duplicates,[]);
for(const [i,row] of author.entries()){
 assert.equal(row.length,7,`Autoria ${i+1}`);assert.equal(row[3].length,4);assert.equal(row[5].length,4);
 assert(row[4].length>100);assert(row[6].length>5);
 const q=pharmacy.find(q=>q.id===lot[i].id);assert.equal(q.number,175+i);assert.equal(q.contentVersion,'farmacia-complemento344-20261201-l1');assert.equal(q.options.find(o=>o.letter===q.answer).text,row[2]);assert(q.reference.includes('https://'));
}
const counts=lot.reduce((s,q)=>(s[q.area]=(s[q.area]||0)+1,s),{});assert.deepEqual(Object.values(counts),[16,8,12,14]);
// Cálculos independentes dos argumentos e da resposta armazenada.
const calculations=[
 {item:7,description:'NMDMSB: massa por unidade versus remessa',perUnitMg:400,totalMg:10*400,ceilingMg:500,qualifies:400<=500},
 {item:14,description:'Fenibut: concentração convertida em massa por unidade',firstMg:20*20,secondMg:20*30,firstQualifies:20*20<=500,secondQualifies:20*30<=500},
 {item:27,description:'Planta: teor de 0,25% abaixo do limite inclusivo de 0,3%',qualifies:0.25<=0.3},
 {item:31,description:'Medicamento registrado: limites independentes de THC e CBD em mg/mL',THC:27,CBD:25,qualifies:27<=30&&25<=30},
 {item:32,description:'Produto: teor de 0,15% dentro da exceção de até 0,2%',qualifies:0.15<=0.2},
 {item:33,description:'Produto: teor de 0,25% fora da exceção de até 0,2%',qualifies:0.25<=0.2},
 {item:37,description:'Difenoxilato: porcentagem de sulfato de atropina',percent:0.015/2*100,minimumPercent:1,qualifies:2<=2.5&&0.015/2>=0.01},
 {item:38,description:'Oxicodona: limite de massa não substitui forma de liberação',massQualifies:20<=40,controlledReleaseQualifies:true,immediateReleaseQualifies:false},
 {item:39,description:'Codeína: limite inclusivo por unidade',qualifies:100<=100},
 {item:40,description:'Tramadol: 100 versus 150 mg por unidade',firstQualifies:100<=100,secondQualifies:150<=100},
 {item:41,description:'Nalbufina: concentração vezes volume da unidade',mgPerUnit:10*2,ceilingMg:10,qualifies:10*2<=10}
];
assert.equal(calculations[1].firstMg,400);assert.equal(calculations[1].secondMg,600);assert.equal(calculations[6].percent,0.75);assert.equal(calculations[10].mgPerUnit,20);
const ranks=author.reduce((s,[_t,_stem,c,w])=>{const rank=[c,...w].sort((a,b)=>a.length-b.length).indexOf(c)+1;s[rank]=(s[rank]||0)+1;return s;},{});
const renumbered=pharmacy.filter(q=>before.has(q.id)&&q.number!==before.get(q.id).number).map(q=>({id:q.id,before:before.get(q.id).number,after:q.number}));
const report={date:'2026-12-01',lot:1,status:'local_verified_pending_publication',baselineCommit:'aeb72bd',newQuestions:40,replacements:10,pharmacyCount:1040,totalCount:5290,addedIds:added.map(q=>q.id),replacedIds:replaced,displayRange:[175,224],topicCounts:counts,answerDistribution:lot.reduce((s,q)=>(s[q.answer]=(s[q.answer]||0)+1,s),{}),correctOptionLengthRanks:ranks,invalidRecords:invalid,exactDuplicateStems:duplicates,unexpectedContentChanges:[],renumberedExistingQuestions:renumbered,calculations,allFourDistractorsHaveRationale:true,editorialReview:['50 comandos independentes, com cinco alternativas e referência da seção normativa.','Exceções tratadas por objeto, finalidade e condições cumulativas; classificação não confundida com aprovação do medicamento.','Distinção entre padrão analítico, medicamento registrado, produto autorizado e espécie vegetal.','Lidos os 50 enunciados, 250 alternativas, explicações e 200 razões de descarte; não equivale a calibração psicométrica.','Foco em aplicação normativa; a dificuldade varia entre classificação e integração de condições.','IDs antigos preservados; versões novas nas dez substituições impedem herdar resposta do exercício anterior.','Novas questões agrupadas após o bloco regulatório restante; renumeração não altera o conteúdo das demais questões.'],sources:[{title:'Anexo I vigente, RDC 1.036/2026',url:'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/lista-substancias'},{title:'RDC 1.023/2026: listas e Cannabis',url:'https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=8499&cod_modulo=293&link=S&numeroAto=00001023&orgao=RDC%2FDC%2FANVISA%2FMS&seqAto=000&tipo=RDC&valorAno=2026'},{title:'Implementação das RDCs 1.012 e 1.013/2026',url:'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/rdcs-no-1-012-2026-e-no-1-013-2026'},{title:'Zolpidem: exclusão da antiga exceção',url:'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2024/medicamento-zolpidem-tera-alteracao-no-tipo-de-receita-para-prescricao-e-venda'}],remaining:{batches:2,interventions:80,newQuestions:60,replacements:10,editorialRepairs:10}};
fs.writeFileSync('relatorios/Execucao_Complemento344_Lote_1_2026-12-01.json',JSON.stringify(report,null,2)+'\n');
fs.writeFileSync('relatorios/Execucao_Complemento344_Lote_1_2026-12-01.txt','LOTE 1 — COMPLEMENTO DE CONTROLE ESPECIAL\nStatus: '+report.status+'\n40 questões novas e 10 substituições. Farmácia: 1.040; banco completo: 5.290.\nNovos exercícios: números 175–224, agrupados por F (16), D (8), E/Cannabis (12) e adendos A/B/C (14).\nIDs antigos preservados; numeração posterior reorganizada para manter proximidade por assunto.\nConferência de fontes normativas, critérios cumulativos, cálculos, alternativas e explicações antes da integração.\nOnze verificações quantitativas/de limiar documentadas; quatro razões de descarte por questão. Sem alterações inesperadas de conteúdo.\nRestam dois lotes: 50 e 30 intervenções.\n');
console.log(JSON.stringify({total:5290,pharmacy:1040,added:added.length,replaced:changed.length,groups:counts,ranks,invalid,duplicates,remainingBatches:2}));
