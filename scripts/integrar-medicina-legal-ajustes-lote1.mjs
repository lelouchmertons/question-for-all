import fs from 'node:fs';
import assert from 'node:assert/strict';
import {randomInt,createHash} from 'node:crypto';
import {rows} from './autoria-medicina-legal-ajustes-lote1.mjs';
import {questionBank as bank} from '../dist/assets/questions.js';

const modulePath='dist/assets/medicina-legal-ajustes-lote1.js';
if(fs.existsSync(modulePath))throw new Error('Lote já integrado; não executar novamente.');
const planPath='relatorios/Analise_Medicina_Legal_2026-12-05.json';
const plan=JSON.parse(fs.readFileSync(planPath));
const before=bank.questions.filter(q=>q.subjectId==='medicina-legal');
assert.equal(createHash('sha256').update(JSON.stringify(before)).digest('hex'),plan.evidenceSnapshot);
assert.equal(rows.length,50);
assert.deepEqual(new Set(rows.map(r=>r[0])),new Set(plan.lots[0].numbers));
const originals=new Map(before.map(q=>[q.number,q]));
const sources={
  handbook:'https://portal.cfm.org.br/images/stories/biblioteca/periciamedica.pdf',
  iml:'https://goias.gov.br/policiacientifica/wp-content/uploads/sites/63/2017/06/Manual.pop_.iml_.pdf',
  glossary:'https://bibliotecadigital.mj.gov.br/bitstream/1/11127/1/1106503%20Gloss%C3%A1rio%20de%20ci%C3%AAncias%20forense%202016.pdf',
  figures:'https://pubmed.ncbi.nlm.nih.gov/17944174/',
  figuresCase:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7746318/',
  asphyxiants:'https://stacks.cdc.gov/view/cdc/57844/cdc_57844_DS1.pdf',
  cyanide:'https://stacks.cdc.gov/view/cdc/6950/cdc_6950_DS1.pdf',
  toxicology:'https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/analise-e-pesquisa/pop/pops-pericia-criminal-2024-toxicologia-forense-vol-10-pdf.pdf/@@download/file',
  death:'https://sistemas.cfm.org.br/normas/visualizar/resolucoes/BR/2017/2173',
  vitalityResearch:'https://pubmed.ncbi.nlm.nih.gov/34313846/',
  woundResearch:'https://pubmed.ncbi.nlm.nih.gov/10978634/',
  diving:'https://www.bombeiros.go.gov.br/wp-content/uploads/2018/03/Manual-Operacional-de-Bombeiros-Mergulho-Bombeiro-Militar.pdf',
  blast:'https://stacks.cdc.gov/view/cdc/21571/cdc_21571_DS1.pdf',
  blastProtocol:'https://fems.dc.gov/sites/default/files/dc/sites/fems/page_content/attachments/DC_Fire_%26_EMS_Protocols_August_2024.pdf',
  blastResearch:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3013437/'
};
function refs(n){if(n===15)return ['https://pubmed.ncbi.nlm.nih.gov/23025174/','https://pmc.ncbi.nlm.nih.gov/articles/PMC3464952/'];if([60,61,81,99].includes(n))return [sources.glossary,sources.figures,sources.figuresCase];if(n===125)return [sources.asphyxiants,sources.cyanide];if(n===155)return [sources.toxicology];if(n===304)return [sources.iml,sources.handbook];if(n===315)return [sources.death];if([28,29,49].includes(n))return [sources.vitalityResearch,sources.woundResearch];if([65,66,67].includes(n))return [sources.diving];if([68,70].includes(n))return [sources.blast];if(n===71)return [sources.blastProtocol];if(n===72)return [sources.blastResearch];return [sources.handbook,sources.iml];}
let authored;
for(let attempt=0;attempt<1000;attempt++){
  const candidate=rows.map(([number,override,options,explanation,reasons])=>{
    const old=originals.get(number);assert(old);assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.equal(reasons.length,4);assert.equal(new Set(reasons).size,4);
    const mixed=options.map((text,i)=>({text,correct:i===0,reason:i===0?explanation:reasons[i-1]}));
    for(let i=4;i>0;i--){const j=randomInt(i+1);[mixed[i],mixed[j]]=[mixed[j],mixed[i]];}
    const question={...old,stem:override||old.stem,options:mixed.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[mixed.findIndex(o=>o.correct)],explanation,contentVersion:'medicina-legal-ajustes-20261210-l1'};
    if(number===58)question.area='Toxicologia forense';if(number===81)question.topic='Sinal de Lichtenberg';
    return {question,decision:'adjusted',changes:{stem:question.stem!==old.stem,options:true,explanation:question.explanation!==old.explanation,area:question.area!==old.area},reason:plan.decisions.find(q=>q.id===old.id).reason,rationales:mixed.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason})),sources:refs(number)};
  });
  const answers=candidate.map(x=>x.question.answer);const counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);
  let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}
  if(counts.every(n=>n>=5&&n<=15)&&maxRun<=3){authored=candidate;break;}
}
assert(authored);
fs.writeFileSync(modulePath,'// Medicina Legal: primeiro lote de ajustes; identidade e numeração preservadas.\nexport const medicinaLegalAjustesLote1 = '+JSON.stringify(authored.map(x=>x.question),null,2)+';\n');
let source=fs.readFileSync('dist/assets/questions.js','utf8');
source="import {medicinaLegalAjustesLote1} from './medicina-legal-ajustes-lote1.js?v=1';\n"+source;
source+="\nconst medicinaLegalAjustesL1 = new Map(medicinaLegalAjustesLote1.map(q=>[q.id,q]));\nif(medicinaLegalAjustesL1.size!==50)throw new Error('Lote 1 de Medicina Legal deve conter 50 IDs.');\nquestionBank.questions=questionBank.questions.map(q=>medicinaLegalAjustesL1.get(q.id)||q);\nquestionBank.review.medicinaLegalAjustes20261210Lote1={date:'2026-12-10',count:50,ids:[...medicinaLegalAjustesL1.keys()],contentVersion:'medicina-legal-ajustes-20261210-l1'};\n";
fs.writeFileSync('dist/assets/questions.js',source);
for(const file of ['dist/assets/app.js','dist/index.html','dist/sw.js']){
  let s=fs.readFileSync(file,'utf8').replaceAll('questions.js?v=283','questions.js?v=284').replaceAll('app.js?v=290','app.js?v=291').replace('caderno330-v307','caderno330-v308');
  if(file==='dist/sw.js')s=s.replace('const ASSETS = [','const ASSETS = [\n  "assets/medicina-legal-ajustes-lote1.js?v=1",');
  fs.writeFileSync(file,s);
}
fs.writeFileSync('relatorios/Autoria_Medicina_Legal_Ajustes_Lote_1_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'6310e4d',count:50,items:authored},null,2)+'\n');
plan.lots[0].status='implemented_pending_verification';plan.lots[0].executionDate='2026-12-10';plan.status='lot1_implemented_pending_verification';plan.execution={completedLots:0,implementedLots:1,remainingLots:6,remainingInterventions:282};fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
console.log({count:50,stemPreserved:authored.filter(x=>!x.changes.stem).length,areaCorrection:authored.filter(x=>x.changes.area).map(x=>x.question.id)});
