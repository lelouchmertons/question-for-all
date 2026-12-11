import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='b109a23',temp='dist/assets/.constitucional-l1-baseline.mjs';
assert(!fs.existsSync(temp));
fs.writeFileSync(temp,execFileSync('git',['show',`${baseline}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:25*1024*1024}));
try {
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const previous=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Constitucional_Ajustes_2026-12-10.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Constitucional_Ajustes_Lote_1_2026-12-10.json'));
 const normative=JSON.parse(fs.readFileSync('relatorios/Constitucional_Conferencia_Complementar_Lote_1_2026-12-10.json'));
 const expected=new Set(plan.lots[0].items.map(x=>x.id));assert.equal(expected.size,50);
 const corrections=new Set(normative.normativeCorrections.map(x=>x.question.id));assert.equal(corrections.size,2);
 const allExpected=new Set([...expected,...corrections]);assert.equal(allExpected.size,52);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 const changed=now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
 assert.deepEqual(new Set(changed.map(q=>q.id)),allExpected);
 for(const q of now.questions)if(!allExpected.has(q.id))assert.deepEqual(q,previous.get(q.id));
 const subject=now.questions.filter(q=>q.subjectId==='direito-constitucional');assert.equal(subject.length,250);
 assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:250},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();const signatures=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let progressCases=0;const lengthAlerts=[];
 for(const item of [...author.items,...normative.normativeCorrections]){
  const q=now.questions.find(q=>q.id===item.question.id),before=previous.get(q.id);assert.deepEqual(q,item.question);assert.equal(q.number,before.number);assert.equal(q.subjectId,before.subjectId);assert(q.contentVersion.startsWith('constitucional-ajustes-20261210-'));
  assert(q.explanation.length>100);assert.equal(item.rationales.length,5);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>15));assert(item.legalBasis.length>10);
  if(expected.has(q.id))assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  const c=q.options.find(o=>o.letter===q.answer),w=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...w.map(o=>o.text.length)))lengthAlerts.push(q.id);
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.equal(progressRecord(history,q),undefined);assert.notEqual(progressKey(before),progressKey(q));assert.equal(JSON.stringify(history),snapshot);progressCases++;}
 }
 assert.equal(author.items.length,50);assert.equal(lengthAlerts.length,0);assert.equal(progressCases,260);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(v=>v>=7&&v<=13));let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}assert(maxRun<=3);
 const oldApp=execFileSync('git',['show',`${baseline}:dist/assets/app.js`],{encoding:'utf8'});assert.equal(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=297','questions.js?v=296'),oldApp);
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=304'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v321','assets/constitucional-ajustes-lote1.js?v=1','assets/constitucional-correcao-normativa-l1.js?v=1','assets/questions.js?v=297','assets/app.js?v=304'])assert(sw.includes(s));
 for(const match of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+match[1].split('?')[0]),match[1]);
 const result={date:'2026-12-10',baseline,status:'passed',siteTotal:5350,constitutionalTotal:250,plannedRewrites:50,additionalNormativeCorrections:2,changed:52,otherQuestionsUnchanged:5298,duplicateCompleteConstitutionalItems:0,distribution,maxEqualAnswerRun:maxRun,longCorrectComparedWithAllDistractors:lengthAlerts,progressCases,oldRecordsPreserved:true,rewrittenQuestionsDoNotInheritOldAnswers:true,appLogicUnchanged:true,cacheVersion:321,bankVersion:297,appVersion:304,nextPlannedLot:41,preservationChecksRead:80,additionalEditorialFindings:normative.items.filter(x=>x.decision.includes('editorial')).length,editorialReview:{selfContained:true,individualLegalBasis:true,individualDistractorReasons:208,noAutomaticOptionPadding:true,constitutionalCutoff:'2026-12-10'},limits:'Integração e revisão jurídica/editorial dos 52 itens alterados; leitura dos 80 itens de conferência do lote. Os achados editoriais fora das 50 substituições foram registrados, não corrigidos em silêncio nem aprovados. Restam o lote 2 e a conferência dos outros 79 preservados provisoriamente. Não é certificação psicométrica nem encerramento da matéria.'};
 fs.writeFileSync('relatorios/Verificacao_Constitucional_Ajustes_Lote_1_2026-12-10.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}finally{fs.unlinkSync(temp);}
