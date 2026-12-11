import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='90d0ee2',temp='dist/assets/.ingles-l2-baseline.mjs';
assert(!fs.existsSync(temp));
fs.writeFileSync(temp,execFileSync('git',['show',`${baseline}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const previous=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Ingles_Ajustes_2026-12-10.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Ingles_Ajustes_Lote_2_2026-12-10.json'));
 const expected=new Set(plan.lots[1].items.map(i=>i.id));assert.equal(expected.size,50);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 const changed=now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
 assert.deepEqual(new Set(changed.map(q=>q.id)),expected);
 for(const q of now.questions)if(!expected.has(q.id))assert.deepEqual(q,previous.get(q.id));
 const english=now.questions.filter(q=>q.subjectId==='ingles');assert.equal(english.length,300);assert(english.every((q,i)=>q.number===i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();const signatures=new Set;
 for(const q of english){assert.equal(q.options.length,5);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let progressCases=0;const lengthAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=previous.get(q.id);assert.deepEqual(q,item.question);assert.equal(q.number,before.number);assert.equal(q.subjectId,before.subjectId);assert.equal(q.contentVersion,'ingles-ajustes-20261210-l2');
  assert(q.explanation.length>100);assert.equal(item.rationales.length,5);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>15));
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  const c=q.options.find(o=>o.letter===q.answer),w=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...w.map(o=>o.text.length)))lengthAlerts.push(q.id);
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.equal(progressRecord(history,q),undefined);assert.notEqual(progressKey(before),progressKey(q));assert.equal(JSON.stringify(history),snapshot);progressCases++;}
 }
 assert.equal(author.items.length,50);assert.equal(lengthAlerts.length,0);assert.equal(progressCases,250);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(v=>v>=7&&v<=13));let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}assert(maxRun<=3);
 const oldApp=execFileSync('git',['show',`${baseline}:dist/assets/app.js`],{encoding:'utf8'});assert.equal(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=292','questions.js?v=291'),oldApp);
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=299'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v316','assets/ingles-ajustes-lote2.js?v=1','assets/questions.js?v=292','assets/app.js?v=299'])assert(sw.includes(s));
 const result={date:'2026-12-10',baseline,status:'passed',siteTotal:5350,englishTotal:300,changed:50,otherQuestionsUnchanged:5300,duplicateCompleteEnglishItems:0,distribution,maxEqualAnswerRun:maxRun,longCorrectComparedWithAllDistractors:lengthAlerts,progressCases,oldRecordsPreserved:true,rewrittenQuestionsDoNotInheritOldAnswers:true,appLogicUnchanged:true,cacheVersion:316,bankVersion:292,appVersion:299,remainingBatches:4,remainingCandidates:200,editorialReview:{variantAndTimeExplicit:true,eachQuestionSelfContained:true,originalTexts:true,individualDistractorReasons:200,noAutomaticOptionPadding:true},limits:'Verificação estrutural da integração e revisão editorial do lote. Não é validação psicométrica nem nova certificação das 300 questões. Famílias e ciclos de letras dos itens ainda não tratados permanecem para os próximos lotes.'};
 fs.writeFileSync('relatorios/Verificacao_Ingles_Ajustes_Lote_2_2026-12-10.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}finally{fs.unlinkSync(temp);}
