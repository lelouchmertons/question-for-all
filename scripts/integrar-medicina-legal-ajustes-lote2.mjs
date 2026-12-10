import fs from 'node:fs';
import assert from 'node:assert/strict';
import {randomInt,createHash} from 'node:crypto';
import {rows} from './autoria-medicina-legal-ajustes-lote2.mjs';
import {questionBank as bank} from '../dist/assets/questions.js';

const modulePath='dist/assets/medicina-legal-ajustes-lote2.js';
if(fs.existsSync(modulePath))throw new Error('Lote 2 já integrado; não executar novamente.');
const sources={
  pop:'https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/analise-e-pesquisa/pop/pops-pericia-criminal-2024-medicina-legal-vol-7-pdf.pdf',
  radiation:'https://www.cdc.gov/radiation-health/about/non-ionizing-radiation.html',
  ultraviolet:'https://www.cdc.gov/radiation-health/data-research/facts-stats/ultraviolet-radiation.html',
  niosh:'https://stacks.cdc.gov/view/cdc/57844/cdc_57844_DS1.pdf',
  cyanide:'https://stacks.cdc.gov/view/cdc/6950/cdc_6950_DS1.pdf',
  iml:'https://goias.gov.br/policiacientifica/wp-content/uploads/sites/63/2017/06/Manual.pop_.iml_.pdf',
  necropsy:'https://www.cgp.sejusp.ms.gov.br/wp-content/uploads/2022/08/POP-ML-no-06-Necropsia-Medico-Legal.pdf',
  diving:'https://www.bombeiros.go.gov.br/wp-content/uploads/2018/03/Manual-Operacional-de-Bombeiros-Mergulho-Bombeiro-Militar.pdf',
  blast:'https://stacks.cdc.gov/view/cdc/21571/cdc_21571_DS1.pdf',
  blastReview:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3013437/',
  co:'https://www.gov.uk/government/publications/carbon-monoxide-properties-incident-management-and-toxicology/carbon-monoxide-toxicological-overview'
};
function refs(n){if([73,74,75].includes(n))return [sources.radiation,'https://www.iaea.org/resources/rpop/health-professionals/radiation-protection-in-medical-exposures'];if(n===76)return [sources.ultraviolet,sources.radiation];if(n===79||n===145)return [sources.co,sources.niosh];if([80,84,93].includes(n))return [sources.pop,sources.iml];if([82,87].includes(n))return [sources.diving];if([83,94,98].includes(n))return [sources.blast,sources.blastReview];if([85].includes(n))return [sources.pop,sources.necropsy];if([88,95,96,97].includes(n))return [sources.pop,sources.iml];if([102,104,106,108,109,110,111,112,113,114,115,116,117,118,119,122,123,126,128,129,130,131,133,135,136,137,142,143,147,148,149].includes(n))return [sources.iml,sources.necropsy];return [sources.pop,sources.iml];}

const baseline='10eb7de',temporary='dist/assets/.baseline-medicina-legal-l2.mjs';
if(fs.existsSync(temporary))throw new Error('Arquivo temporário de baseline já existe.');
fs.writeFileSync(temporary,await import('node:child_process').then(({execFileSync})=>execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:24*1024*1024})));
try{
 const {questionBank:oldBank}=await import(new URL(`file://${process.cwd().replaceAll('\\','/')}/${temporary}`));
 const planPath='relatorios/Analise_Medicina_Legal_2026-12-05.json';
 const plan=JSON.parse(fs.readFileSync(planPath));
 const target=plan.lots[1];
 const before=bank.questions.filter(q=>q.subjectId==='medicina-legal');
 const prior=oldBank.questions.filter(q=>q.subjectId==='medicina-legal');
 assert.equal(before.length,350);assert.equal(prior.length,350);assert.equal(rows.length,50);
 assert.deepEqual(new Set(rows.map(r=>`medicina-legal-${String(r[0]).padStart(3,'0')}`)),new Set(target.ids));
 const currentByNumber=new Map(before.map(q=>[q.number,q]));
 const previousByNumber=new Map(prior.map(q=>[q.number,q]));
 const evidence=target.numbers.map(n=>previousByNumber.get(n));
 assert(evidence.every(Boolean));
 const snapshot=createHash('sha256').update(JSON.stringify(evidence)).digest('hex');
 let authored;
 for(let attempt=0;attempt<1000;attempt++){
  const candidate=rows.map(([number,stem,options,explanation,reasons])=>{
   const old=currentByNumber.get(number);assert(old);assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.equal(reasons.length,4);assert.equal(new Set(reasons).size,4);
   const mixed=options.map((text,i)=>({text,correct:i===0,reason:i===0?explanation:reasons[i-1]}));
   for(let i=4;i>0;i--){const j=randomInt(i+1);[mixed[i],mixed[j]]=[mixed[j],mixed[i]];}
   const question={...old,stem:stem||old.stem,options:mixed.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[mixed.findIndex(o=>o.correct)],explanation,contentVersion:'medicina-legal-ajustes-20261210-l2'};
   return {question,decision:'adjusted',changes:{stem:question.stem!==old.stem,options:true,explanation:question.explanation!==old.explanation},reason:plan.decisions.find(d=>d.id===old.id).reason,rationales:mixed.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason})),sources:refs(number)};
  });
  const answers=candidate.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);
  let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}
  if(counts.every(n=>n>=5&&n<=15)&&maxRun<=3){authored=candidate;break;}
 }
 assert(authored,'Não foi possível gerar distribuição equilibrada sem sequências extensas.');
 const sourceHash=createHash('sha256').update(JSON.stringify(before)).digest('hex');
 fs.writeFileSync(modulePath,'// Medicina Legal: segundo lote de ajustes; identidade e numeração preservadas.\nexport const medicinaLegalAjustesLote2 = '+JSON.stringify(authored.map(x=>x.question),null,2)+';\n');
 let source=fs.readFileSync('dist/assets/questions.js','utf8');
 source="import {medicinaLegalAjustesLote2} from './medicina-legal-ajustes-lote2.js?v=1';\n"+source;
 source+="\nconst medicinaLegalAjustesL2 = new Map(medicinaLegalAjustesLote2.map(q=>[q.id,q]));\nif(medicinaLegalAjustesL2.size!==50)throw new Error('Lote 2 de Medicina Legal deve conter 50 IDs.');\nquestionBank.questions=questionBank.questions.map(q=>medicinaLegalAjustesL2.get(q.id)||q);\nquestionBank.review.medicinaLegalAjustes20261210Lote2={date:'2026-12-10',count:50,ids:[...medicinaLegalAjustesL2.keys()],contentVersion:'medicina-legal-ajustes-20261210-l2'};\n";
 fs.writeFileSync('dist/assets/questions.js',source);
 for(const file of ['dist/assets/app.js','dist/index.html','dist/sw.js']){
  let s=fs.readFileSync(file,'utf8').replaceAll('questions.js?v=284','questions.js?v=285').replaceAll('app.js?v=291','app.js?v=292').replace('caderno330-v308','caderno330-v309');
  if(file==='dist/sw.js')s=s.replace('const ASSETS = [','const ASSETS = [\n  "assets/medicina-legal-ajustes-lote2.js?v=1",');
  fs.writeFileSync(file,s);
 }
 fs.writeFileSync('relatorios/Autoria_Medicina_Legal_Ajustes_Lote_2_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline,sourceHash,count:50,items:authored},null,2)+'\n');
 plan.lots[1].status='implemented_pending_verification';plan.lots[1].executionDate='2026-12-10';plan.status='lot2_implemented_pending_verification';plan.execution={completedLots:1,implementedLots:2,remainingLots:5,remainingInterventions:232,lastCompletedDate:'2026-12-10'};
 fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
 console.log({count:50,changedStems:authored.filter(x=>x.changes.stem).length,sourceHash});
}finally{fs.unlinkSync(temporary);}

