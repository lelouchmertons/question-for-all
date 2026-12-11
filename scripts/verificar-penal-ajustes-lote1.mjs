import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='fec7a59',temp='dist/assets/.penal-ajustes-l1-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const planPath='relatorios/Plano_Penal_Ajustes_2026-12-11.json',plan=JSON.parse(fs.readFileSync(planPath));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Penal_Ajustes_Lote_1_2026-12-11.json'));
 const lot=plan.lots.find(l=>l.lot===1),ids=new Set(lot.items.map(x=>x.id));assert.equal(ids.size,50);assert.equal(author.items.length,50);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 const subject=now.questions.filter(q=>q.subjectId==='direito-penal');assert.equal(subject.length,250);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:250},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],classificationChanges=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'penal-ajustes-20261211-l1');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
  if(item.classificationChanged){assert([50,52].includes(q.number));classificationChanges.push(q.number);}else for(const k of ['topic','area'])assert.equal(q[k],before[k]);
  assert.equal(item.rationales.length,5);assert.deepEqual(item.rationales.map(r=>r.letter),[...'ABCDE']);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>20));
  const c=q.options.find(o=>o.letter===q.answer),maxWrong=Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length));if(c.text.length>1.65*maxWrong)lengthAlerts.push(q.number);
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  assert(!/antiga versão|nova questão|lote anterior|questão anterior|como visto acima/i.test(q.stem+' '+q.explanation));
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.notEqual(progressKey(q),progressKey(before));assert.equal(progressRecord(history,q),undefined);assert.equal(JSON.stringify(history),snapshot);historyCases++;}
 }
 assert.deepEqual(classificationChanges.sort((a,b)=>a-b),[50,52]);assert.equal(lengthAlerts.length,0);assert.equal(historyCases,250);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(n=>n>=8&&n<=12));let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(run,maxRun);}assert(maxRun<=3);
 const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=302','questions.js?v=301'),oldApp);
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=309'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v326','assets/penal-ajustes-lote1.js?v=1','assets/questions.js?v=302','assets/app.js?v=309'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),150);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,150);
 const selected=new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id)));const provisional=old.questions.filter(q=>q.subjectId==='direito-penal'&&!selected.has(q.id));assert.equal(provisional.length,100);
 const result={date:'2026-12-11',baseline,status:'passed',changed:50,siteTotal:5350,penalTotal:250,otherQuestionsUnchanged:5300,allIdsNumbersPreserved:true,classificationChanges,distribution,maxEqualAnswerRun:maxRun,exactDuplicateCompleteItems:0,longCorrectComparedWithAllDistractors:lengthAlerts,historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:50,individualRationales:250,specificDistractorReasons:200,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,secondReadingRepairs:[55,56,58,69,120],coverageObjectives:[{number:50,objective:'Punibilidade: prescrição e distinção de abolitio, ilicitude e culpabilidade.'},{number:52,objective:'Feminicídio autônomo e hipóteses alternativas do § 1º.'}],normativeCorrection120:'O original descrevia defraudação de penhor do art. 171, § 2º, III. O substituto delimita fraude à execução do art. 179, preservando o assunto do filtro e comparando expressamente as figuras.',correspondence79:'Delimitação de correspondência postal e referência à legislação especial necessária para precisão do mesmo tema histórico; não criação de rubrica nova de crimes postais.'},appLogicUnchanged:true,bankVersion:302,appVersion:309,cacheVersion:326,remaining:{plannedCandidateLots:2,plannedCandidateQuestions:100,provisionalItemsNotYetRead:100},limits:'Verificações estruturais não substituem resolução editorial e jurídica. Não afirma leitura atual das outras 200 questões, equivalência psicométrica ou encerramento da matéria.'};
 fs.writeFileSync('relatorios/Verificacao_Penal_Ajustes_Lote_1_2026-12-11.json',JSON.stringify(result,null,2)+'\n');
 lot.status='implemented_verified_pending_publication';lot.result={rewritten:50,report:'Autoria_Penal_Ajustes_Lote_1_2026-12-11.json',verification:'Verificacao_Penal_Ajustes_Lote_1_2026-12-11.json'};
 plan.provisionalPreservationChecks=provisional.map(q=>({id:q.id,number:q.number,status:'not_yet_read_in_current_review'}));plan.remaining={candidateLots:2,candidateQuestions:100,provisionalItemsNotYetRead:100};fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
 console.log(JSON.stringify(result,null,2));
}finally{fs.unlinkSync(temp);}
