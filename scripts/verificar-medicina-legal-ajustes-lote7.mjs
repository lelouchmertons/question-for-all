import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
import {questionBank as current} from '../dist/assets/questions.js';

const baseline='dbb2054',temp='dist/assets/.baseline-medicina-legal-l7-check.mjs';
if(fs.existsSync(temp))throw Error('Arquivo temporário de verificação já existe.');
fs.writeFileSync(temp,execFileSync('git',['show',`${baseline}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:24*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(`${process.cwd()}/${temp}`));
 const plan=JSON.parse(fs.readFileSync('relatorios/Analise_Medicina_Legal_2026-12-05.json','utf8'));
 const authored=JSON.parse(fs.readFileSync('relatorios/Autoria_Medicina_Legal_Ajustes_Lote_7_2026-12-10.json','utf8'));
 const expected=new Set(plan.lots[6].ids),previous=new Map(old.questions.map(q=>[q.id,q]));
 const changed=current.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
 assert.equal(expected.size,49);assert.equal(authored.items.length,49);assert.equal(current.questions.length,5350);assert.equal(new Set(current.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(changed.map(q=>q.id)),expected);
 for(const q of current.questions)if(!expected.has(q.id))assert.deepEqual(q,previous.get(q.id));
 const subject=current.questions.filter(q=>q.subjectId==='medicina-legal');assert.equal(subject.length,350);assert(subject.every((q,i)=>q.number===i+1));
 const signatures=new Set();for(const q of subject){assert.equal(q.options.length,5);assert.equal(new Set(q.options.map(o=>o.text)).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([q.stem,q.options.map(o=>o.text).sort()]);assert(!signatures.has(sig),`Duplicata integral: ${q.id}`);signatures.add(sig);}
 let progressCases=0;
 for(const item of authored.items){
  const q=current.questions.find(x=>x.id===item.question.id),oldQ=previous.get(q.id);
  assert.deepEqual(q,item.question);assert.equal(q.number,oldQ.number);assert.equal(q.subjectId,oldQ.subjectId);assert.equal(q.contentVersion,'medicina-legal-ajustes-20261210-l7');
  assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.trim().length>20));
  assert(q.explanation.length>80);assert(item.sources.length>0);
  for(const o of oldQ.options){const saved={[progressKey(oldQ)]:{selected:o.letter,status:o.letter===oldQ.answer?'correct':'wrong',answeredAt:'2026-12-10T12:00:00Z'}};const snapshot=JSON.stringify(saved);assert.equal(progressRecord(saved,q),undefined);assert.notEqual(progressKey(q),progressKey(oldQ));assert.equal(JSON.stringify(saved),snapshot);progressCases++;}
 }
 assert.equal(progressCases,245);
 const answers=authored.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(n=>n>=6&&n<=12));
 let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}assert(maxRun<=3);
 const areas=Object.fromEntries([...new Set(authored.items.map(x=>x.question.area))].map(area=>[area,authored.items.filter(x=>x.question.area===area).length]));
 assert.deepEqual(areas,{'Tanatologia Forense':4,'Identificação médico-legal':7,'Agentes físicos não mecânicos':2,'Traumatologia Forense':23,'Fundamentos médico-legais':4,'Asfixiologia Forense':9});
 const ratios=authored.items.map(({question:q})=>Math.max(...q.options.map(o=>o.text.length))/Math.min(...q.options.map(o=>o.text.length)));
 assert(Math.max(...ratios)<=2.1,`Extensão extrema entre opções: ${Math.max(...ratios)}`);
 const app=fs.readFileSync('dist/assets/app.js','utf8'),oldApp=execFileSync('git',['show',`${baseline}:dist/assets/app.js`],{encoding:'utf8'});assert.equal(app.replaceAll('questions.js?v=290','questions.js?v=289'),oldApp);
 assert(fs.readFileSync('dist/index.html','utf8').includes('assets/app.js?v=297'));
 const sw=fs.readFileSync('dist/sw.js','utf8');for(const asset of ['assets/medicina-legal-ajustes-lote7.js?v=1','assets/questions.js?v=290','assets/app.js?v=297','caderno330-v314'])assert(sw.includes(asset));
 assert.equal(plan.execution.completedLots,7);assert.equal(plan.execution.implementedLots,7);assert.equal(plan.execution.remainingLots,0);assert.equal(plan.execution.remainingInterventions,0);
 const result={date:'2026-12-10',baseline,status:'passed',siteTotal:5350,medicalLegalTotal:350,reviewed:49,changed:49,otherQuestionsUnchanged:5301,duplicateCompleteItems:0,answerDistribution:distribution,maxEqualAnswerRun:maxRun,optionLengthRatioMax:Number(Math.max(...ratios).toFixed(3)),optionsAbove1_55:ratios.filter(x=>x>1.55).length,progressCases,oldRecordsPreserved:true,newVersionsDoNotInheritOldAnswers:true,appLogicUnchanged:true,cacheVersion:314,bankVersion:290,appVersion:297,areaDistribution:areas,allSevenLotsCompleted:true,remainingLots:0,limits:'Verificação estrutural e editorial da integração e dos itens do lote, com distribuição do gabarito, extensão das alternativas, duplicatas, racionalização dos distratores e preservação do progresso. Não mede dificuldade psicométrica nem substitui validação médico-legal independente exaustiva.'};
 fs.writeFileSync('relatorios/Verificacao_Medicina_Legal_Ajustes_Lote_7_2026-12-10.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}finally{fs.unlinkSync(temp);}
