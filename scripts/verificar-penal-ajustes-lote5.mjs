import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='aa927e1',temp='dist/assets/.penal-ajustes-l5-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try {
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const planPath='relatorios/Plano_Penal_Ajustes_2026-12-11.json',plan=JSON.parse(fs.readFileSync(planPath));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Penal_Ajustes_Lote_5_2026-12-11.json'));
 const review=JSON.parse(fs.readFileSync('relatorios/Conferencia_Penal_Preservados_2026-12-11.json'));
 const lot=plan.lots.find(l=>l.lot===5),ids=new Set([...lot.items.map(x=>x.id),'direito-penal-098']);
 assert.equal(ids.size,26);assert.equal(author.items.length,26);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId==='direito-penal');assert.equal(subject.length,250);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:250},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],classificationChanges=[],categoricalMarkerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'penal-ajustes-20261211-l5');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
  assert.deepEqual(item.previousClassification,{topic:before.topic,area:before.area});
  if(item.classificationChanged)classificationChanges.push(q.number);else for(const k of ['topic','area'])assert.equal(q[k],before[k]);
  assert.equal(item.rationales.length,5);assert.deepEqual(item.rationales.map(r=>r.letter),[...'ABCDE']);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>20));
  const c=q.options.find(o=>o.letter===q.answer),wrongs=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...wrongs.map(o=>o.text.length)))lengthAlerts.push(q.number);
  for(const option of wrongs)if(/\b(sempre|nunca|qualquer|todo|toda|necessariamente)\b/i.test(option.text))categoricalMarkerAlerts.push({number:q.number,letter:option.letter});
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  assert(!/antiga versão|nova questão|lote anterior|questão anterior|como visto acima/i.test(q.stem+' '+q.explanation));
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.notEqual(progressKey(q),progressKey(before));assert.equal(progressRecord(history,q),undefined);assert.equal(JSON.stringify(history),snapshot);historyCases++;}
 }
 assert.deepEqual(classificationChanges.sort((a,b)=>a-b),[98,161,166,186,193,196]);assert.equal(lengthAlerts.length,0);assert.equal(categoricalMarkerAlerts.length,0);assert.equal(historyCases,130);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(n=>n>=4&&n<=6));
 const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};assert(maxRun(answers)<=3);const sortedRun=maxRun([...author.items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer));assert(sortedRun<=3);
 const normalize=s=>s.replace(/\r\n/g,'\n');const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(normalize(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=306','questions.js?v=305')),normalize(oldApp));
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=313'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v330','assets/penal-ajustes-lote5.js?v=1','assets/questions.js?v=306','assets/app.js?v=313'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),225);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,225);
 const allRewritten=new Set(author.items.map(x=>x.question.id));
 for(const n of [1,2,3,4]){assert.equal(plan.lots.find(l=>l.lot===n).status,'published_verified');const prior=JSON.parse(fs.readFileSync(`relatorios/Autoria_Penal_Ajustes_Lote_${n}_2026-12-11.json`));for(const item of prior.items){assert.deepEqual(now.questions.find(q=>q.id===item.question.id),item.question);assert(!allRewritten.has(item.question.id));allRewritten.add(item.question.id);}}
 assert.equal(allRewritten.size,226);
 assert.equal(review.items.length,100);const originalPreserved=review.items.filter(q=>q.decision==='preserve_as_foundational'),repairs=review.items.filter(q=>q.decision==='repair_needed');assert.equal(originalPreserved.length,25);assert.equal(repairs.length,75);
 const retained=originalPreserved.filter(q=>q.number!==98);assert.equal(retained.length,24);for(const q of retained)assert.deepEqual(now.questions.find(x=>x.id===q.id),beforeById.get(q.id));for(const q of repairs)assert(allRewritten.has(q.id));
 assert.deepEqual(new Set([...allRewritten,...retained.map(q=>q.id)]),new Set(subject.map(q=>q.id)));
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 const remaining={initialCandidateLots:0,provisionalItemsNotYetRead:0,confirmedRepairLots:0,confirmedRepairQuestions:0};
 const result={date:'2026-12-11',baseline,status:'passed',changed:26,planned:25,incidental:1,siteTotal:5350,penalTotal:250,otherQuestionsUnchanged:5324,allIdsNumbersPreserved:true,classificationChanges,previousFourLotsUnchangedAndMatchAuthorReports:true,distribution,maxEqualAnswerRun:maxRun(answers),maxEqualAnswerRunByQuestionNumber:sortedRun,exactDuplicateCompleteItems:0,longCorrectComparedWithAllDistractors:lengthAlerts,categoricalMarkerAlerts,historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:26,individualRationales:130,specificDistractorReasons:104,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,sources:author.sources,precision:['Art. 168, § 1º, III: aumento por recebimento profissional, sem presumir fraude inicial.','Arts. 181 e 182: decisão final do STF de novembro, não mera proposta inicial do relator.','Art. 171: fato posterior à Lei 15.397/2026, sem retroatividade presumida.','Súmula 582: inversão da posse versus recuperação imediata.','Art. 312, § 3º: reparação com benefício específico para forma culposa.','Art. 325, § 1º, I: fornecimento de senha para acesso indevido.','Art. 334-A, § 1º, II: mercadoria sujeita a autorização e importação clandestina.','Art. 316: qualidade de servidor não substitui nexo da exigência com a função.']},preservationReview:{originalRead:100,originallyPreserved:25,retainedAfterCurrentSTFCheck:24,confirmedRepairsCompleted:75,incidentalRepairCompleted:1,pending:0},appLogicUnchanged:true,bankVersion:306,appVersion:313,cacheVersion:330,remaining,limits:'Fecha a execução das decisões documentadas: 226 revisadas/substituídas e 24 mantidas. Não equivale a calibração psicométrica, cobertura de toda a legislação penal ou garantia absoluta de ausência de erros.'};
 fs.writeFileSync('relatorios/Verificacao_Penal_Ajustes_Lote_5_2026-12-11.json',JSON.stringify(result,null,2)+'\n');
 lot.status='implemented_verified_pending_publication';lot.result={rewritten:26,planned:25,incidental:1,report:'Autoria_Penal_Ajustes_Lote_5_2026-12-11.json',verification:'Verificacao_Penal_Ajustes_Lote_5_2026-12-11.json'};
 for(const q of plan.provisionalPreservationChecks)if(ids.has(q.id))q.status='repaired_pending_publication';
 plan.incidentalCorrections=[{id:'direito-penal-098',number:98,lot:5,reason:author.incidentalCorrection.cause,status:'implemented_verified_pending_publication'}];
 plan.remaining=remaining;plan.completedComplementaryQuestions=75;plan.completedIncidentalQuestions=1;plan.finallyPreserved=24;plan.totalRewritten=226;plan.status='all_identified_repairs_implemented_pending_publication';plan.notes='150 candidatos iniciais e 75 reparos complementares concluídos. A consulta atual ao STF exigiu corrigir também o item 98: o retrato inicial de 25 preservados passa a 24 preservados e 1 correção incidental, documentada sem apagar a decisão anterior.';plan.nextAction='Publicar e verificar lote 5 e relatório de fechamento.';fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:26,distribution,classificationChanges,historyCases,remaining},null,2));
} finally {fs.unlinkSync(temp);}
