import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='fead1a6',temp='dist/assets/.penal-ajustes-l4-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try {
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const planPath='relatorios/Plano_Penal_Ajustes_2026-12-11.json',plan=JSON.parse(fs.readFileSync(planPath));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Penal_Ajustes_Lote_4_2026-12-11.json'));
 const review=JSON.parse(fs.readFileSync('relatorios/Conferencia_Penal_Preservados_2026-12-11.json'));
 const lot=plan.lots.find(l=>l.lot===4),ids=new Set(lot.items.map(x=>x.id));
 assert.equal(ids.size,50);assert.equal(author.items.length,50);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId==='direito-penal');assert.equal(subject.length,250);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:250},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],classificationChanges=[],categoricalMarkerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'penal-ajustes-20261211-l4');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
  assert.deepEqual(item.previousClassification,{topic:before.topic,area:before.area});
  if(item.classificationChanged)classificationChanges.push(q.number);else for(const k of ['topic','area'])assert.equal(q[k],before[k]);
  assert.equal(item.rationales.length,5);assert.deepEqual(item.rationales.map(r=>r.letter),[...'ABCDE']);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>20));
  const c=q.options.find(o=>o.letter===q.answer),wrongs=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...wrongs.map(o=>o.text.length)))lengthAlerts.push(q.number);
  for(const option of wrongs)if(/\b(sempre|nunca|qualquer|todo|toda|necessariamente)\b/i.test(option.text))categoricalMarkerAlerts.push({number:q.number,letter:option.letter});
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  assert(!/antiga versão|nova questão|lote anterior|questão anterior|como visto acima/i.test(q.stem+' '+q.explanation));
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.notEqual(progressKey(q),progressKey(before));assert.equal(progressRecord(history,q),undefined);assert.equal(JSON.stringify(history),snapshot);historyCases++;}
 }
 assert.deepEqual(classificationChanges.sort((a,b)=>a-b),[93,103,107,121,122,174,183]);assert.equal(lengthAlerts.length,0);assert.equal(categoricalMarkerAlerts.length,0);assert.equal(historyCases,250);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(n=>n>=8&&n<=12));
 const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};assert(maxRun(answers)<=3);const sortedRun=maxRun([...author.items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer));assert(sortedRun<=3);
 const normalize=s=>s.replace(/\r\n/g,'\n');const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(normalize(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=305','questions.js?v=304')),normalize(oldApp));
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=312'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v329','assets/penal-ajustes-lote4.js?v=1','assets/questions.js?v=305','assets/app.js?v=312'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),225);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,225);
 for(const n of [1,2,3]){assert.equal(plan.lots.find(l=>l.lot===n).status,'published_verified');const prior=JSON.parse(fs.readFileSync(`relatorios/Autoria_Penal_Ajustes_Lote_${n}_2026-12-11.json`));for(const item of prior.items)assert.deepEqual(now.questions.find(q=>q.id===item.question.id),item.question);}
 assert.equal(review.items.length,100);const preserved=review.items.filter(q=>q.decision==='preserve_as_foundational'),repairs=review.items.filter(q=>q.decision==='repair_needed');assert.equal(preserved.length,25);assert.equal(repairs.length,75);
 const pending=plan.lots.find(l=>l.lot===5);assert.equal(pending.items.length,25);assert.deepEqual(new Set(repairs.map(q=>q.id)),new Set([...lot.items,...pending.items].map(q=>q.id)));assert.deepEqual(new Set(plan.provisionalPreservationChecks.map(q=>q.id)),new Set(review.items.map(q=>q.id)));
 for(const item of [...preserved,...pending.items])assert.deepEqual(now.questions.find(q=>q.id===item.id),beforeById.get(item.id));
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 const remaining={initialCandidateLots:0,provisionalItemsNotYetRead:0,confirmedRepairLots:1,confirmedRepairQuestions:25};
 const result={date:'2026-12-11',baseline,status:'passed',changed:50,siteTotal:5350,penalTotal:250,otherQuestionsUnchanged:5300,allIdsNumbersPreserved:true,classificationChanges,previousThreeLotsUnchangedAndMatchAuthorReports:true,distribution,maxEqualAnswerRun:maxRun(answers),maxEqualAnswerRunByQuestionNumber:sortedRun,exactDuplicateCompleteItems:0,longCorrectComparedWithAllDistractors:lengthAlerts,categoricalMarkerAlerts,historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:50,individualRationales:250,specificDistractorReasons:200,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,sources:author.sources,priorityCorrections:[93,97,101,108,121,122,159,174,183],precision:['Art. 154-A sem requisito antigo de violação de segurança.','Art. 155, § 1º: metade para fatos posteriores à Lei 15.397/2026.','Coisa achada com prazo de quinze dias e distinta de recebimento por erro.','Art. 185 revogado retirado; realocação para punibilidade.','Licitação nos arts. 337-I e 337-J, delimitando as condutas.','Questão 99 reescrita para eliminar duas respostas defensáveis.','Art. 29, § 2º: aumento previsto, e não facultatividade inventada.']},preservationReview:{read:100,preserved:25,repairsConfirmed:75,repairedInThisLot:50,pending:25,preservedAndPendingUnchanged:true},appLogicUnchanged:true,bankVersion:305,appVersion:312,cacheVersion:329,remaining,limits:'Conferência editorial e normativa documentada; não é calibração psicométrica nem certificação de uniformidade de dificuldade. Restam 25 reparos identificados antes de encerrar Direito Penal.'};
 fs.writeFileSync('relatorios/Verificacao_Penal_Ajustes_Lote_4_2026-12-11.json',JSON.stringify(result,null,2)+'\n');
 lot.status='implemented_verified_pending_publication';lot.result={rewritten:50,report:'Autoria_Penal_Ajustes_Lote_4_2026-12-11.json',verification:'Verificacao_Penal_Ajustes_Lote_4_2026-12-11.json'};
 for(const q of plan.provisionalPreservationChecks)if(ids.has(q.id))q.status='repaired_pending_publication';
 plan.remaining=remaining;plan.completedComplementaryQuestions=50;plan.status='complementary_repairs_in_progress';plan.notes='Os 150 candidatos iniciais foram publicados. A leitura dos 100 provisórios está concluída: 25 mantidos como base e 75 reparos confirmados, dos quais 50 implementados neste lote e 25 pendentes no lote 5.';plan.nextAction='Publicar e verificar lote 4; no próximo comando aplicar os 25 reparos já identificados no lote 5.';fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:50,distribution,classificationChanges,historyCases,remaining},null,2));
} finally {fs.unlinkSync(temp);}
