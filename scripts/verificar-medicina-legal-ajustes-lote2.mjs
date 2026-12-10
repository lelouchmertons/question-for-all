import fs from 'node:fs';import assert from 'node:assert/strict';import{execFileSync}from'node:child_process';import{pathToFileURL}from'node:url';import{createHash}from'node:crypto';
import{questionBank as current}from'../dist/assets/questions.js';
import{progressKey,progressRecord}from'../dist/assets/progress-identity.js';
const baseline='10eb7de',temporary='dist/assets/.baseline-medicina-legal-l2-check.mjs';
if(fs.existsSync(temporary))throw new Error('Arquivo temporário de verificação já existe.');
fs.writeFileSync(temporary,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:24*1024*1024}));
try{
 const{questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temporary));
 const plan=JSON.parse(fs.readFileSync('relatorios/Analise_Medicina_Legal_2026-12-05.json'));
 const authored=JSON.parse(fs.readFileSync('relatorios/Autoria_Medicina_Legal_Ajustes_Lote_2_2026-12-10.json'));
 const expected=new Set(plan.lots[1].ids),previous=new Map(old.questions.map(q=>[q.id,q]));
 const changed=current.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
 assert.equal(current.questions.length,5350);assert.equal(new Set(current.questions.map(q=>q.id)).size,5350);assert.equal(expected.size,50);assert.equal(authored.items.length,50);assert.deepEqual(new Set(changed.map(q=>q.id)),expected);
 for(const q of current.questions)if(!expected.has(q.id))assert.deepEqual(q,previous.get(q.id));
 const medical=current.questions.filter(q=>q.subjectId==='medicina-legal');assert.equal(medical.length,350);assert(medical.every((q,i)=>q.number===i+1));
 const duplicates=[],signatures=new Set;let preservedStems=0,storageCases=0;
 for(const q of medical){assert.equal(q.options.length,5);assert.equal(new Set(q.options.map(o=>o.text)).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([q.stem,q.options.map(o=>o.text).sort()]);if(signatures.has(sig))duplicates.push(q.id);signatures.add(sig);}
 for(const item of authored.items){const q=current.questions.find(q=>q.id===item.question.id),prev=previous.get(q.id);assert.deepEqual(q,item.question);assert.equal(q.number,prev.number);assert.equal(q.subjectId,prev.subjectId);assert.equal(q.topic,prev.topic);assert.equal(q.contentVersion,'medicina-legal-ajustes-20261210-l2');if(q.stem===prev.stem)preservedStems++;assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert(item.rationales.every(r=>r.reason.trim().length>15));assert.equal(new Set(item.rationales.filter(r=>!r.correct).map(r=>r.reason)).size,4);assert(item.sources.length>0);assert(q.explanation.length>100);
  for(const option of prev.options){const saved={[progressKey(prev)]:{selected:option.letter,status:option.letter===prev.answer?'correct':'wrong',answeredAt:'2026-12-10T12:00:00Z'}};const snapshot=JSON.stringify(saved);assert.equal(progressRecord(saved,q),undefined);assert.notEqual(progressKey(q),progressKey(prev));assert.equal(JSON.stringify(saved),snapshot);storageCases++;}}
 assert.equal(storageCases,250);assert.equal(duplicates.length,0);
 const app=fs.readFileSync('dist/assets/app.js','utf8'),oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(app.replaceAll('questions.js?v=285','questions.js?v=284'),oldApp);
 const sw=fs.readFileSync('dist/sw.js','utf8');for(const p of ['assets/medicina-legal-ajustes-lote2.js?v=1','assets/questions.js?v=285','assets/app.js?v=292'])assert(sw.includes(p));assert(sw.includes('caderno330-v309'));assert(fs.readFileSync('dist/index.html','utf8').includes('assets/app.js?v=292'));
 const answers=authored.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}assert(maxRun<=3);
 const lengthAlerts=authored.items.filter(({question:q})=>{const c=q.options.find(o=>o.letter===q.answer).text.length;return c>60&&c>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length));}).map(x=>x.question.id);assert.equal(lengthAlerts.length,0);
 const result={date:'2026-12-10',baseline,status:'passed',siteTotal:5350,medicalTotal:350,reviewed:50,changed:50,stemPreserved:preservedStems,stemAdjusted:50-preservedStems,otherQuestionsUnchanged:5300,duplicateCompleteItems:duplicates,answerDistribution:distribution,maxEqualAnswerRun:maxRun,longCorrectAlertsInLot:lengthAlerts,progressCases:storageCases,oldRecordsPreserved:true,newVersionsDoNotInheritOldAnswers:true,appLogicUnchanged:true,cacheVersion:309,bankVersion:285,appVersion:292,remainingLots:5,remainingInterventions:232,limits:'Verificação estrutural e leitura editorial do lote; não mede dificuldade psicométrica nem certifica acerto clínico independente exaustivo.'};
 fs.writeFileSync('relatorios/Verificacao_Medicina_Legal_Ajustes_Lote_2_2026-12-10.json',JSON.stringify(result,null,2)+'\n');console.log(result);
}finally{fs.unlinkSync(temporary);}
