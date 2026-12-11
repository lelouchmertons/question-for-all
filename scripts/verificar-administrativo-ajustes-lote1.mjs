import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='d0043df',temp='dist/assets/.administrativo-ajustes-l1-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try {
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const planPath='relatorios/Plano_Administrativo_Ajustes_2026-12-11.json',plan=JSON.parse(fs.readFileSync(planPath));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Administrativo_Ajustes_Lote_1_2026-12-11.json'));
 const lot=plan.lots.find(l=>l.lot===1),ids=new Set(lot.items.map(x=>x.id));
 assert.equal(ids.size,50);assert.equal(author.items.length,50);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId==='direito-administrativo');assert.equal(subject.length,300);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:300},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],classificationChanges=[],categoricalMarkerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'administrativo-ajustes-20261211-l1');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
  assert.deepEqual(item.previousClassification,{topic:before.topic,area:before.area});
  if(item.classificationChanged)classificationChanges.push(q.number);else for(const k of ['topic','area'])assert.equal(q[k],before[k]);
  assert.equal(item.rationales.length,5);assert.deepEqual(item.rationales.map(r=>r.letter),[...'ABCDE']);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>20));
  const c=q.options.find(o=>o.letter===q.answer),wrongs=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...wrongs.map(o=>o.text.length)))lengthAlerts.push(q.number);
  for(const option of wrongs)if(/(?<![\p{L}\p{N}_])(sempre|nunca|qualquer|todo|toda|necessariamente)(?![\p{L}\p{N}_])/iu.test(option.text))categoricalMarkerAlerts.push({number:q.number,letter:option.letter});
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  assert(!/antiga versão|nova questão|lote anterior|questão anterior|como visto acima/i.test(q.stem+' '+q.explanation));
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.notEqual(progressKey(q),progressKey(before));assert.equal(progressRecord(history,q),undefined);assert.equal(JSON.stringify(history),snapshot);historyCases++;}
 }
 assert.deepEqual(classificationChanges,[]);assert.equal(lengthAlerts.length,0);assert.equal(categoricalMarkerAlerts.length,0);assert.equal(historyCases,250);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(n=>n>=8&&n<=12));
 const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};assert(maxRun(answers)<=3);const sortedRun=maxRun([...author.items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer));assert(sortedRun<=3);
 const normalize=s=>s.replace(/\r\n/g,'\n');const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(normalize(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=307','questions.js?v=306')),normalize(oldApp));
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=314'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v331','assets/administrativo-ajustes-lote1.js?v=1','assets/questions.js?v=307','assets/app.js?v=314'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),200);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,200);
 assert.equal(plan.provisionalPreservationChecks.length,100);assert.equal(new Set(plan.provisionalPreservationChecks.map(q=>q.id)).size,100);for(const x of plan.provisionalPreservationChecks){assert(!ids.has(x.id));assert.deepEqual(now.questions.find(q=>q.id===x.id),beforeById.get(x.id));}
 assert.deepEqual(new Set([...plan.lots.flatMap(l=>l.items.map(q=>q.id)),...plan.provisionalPreservationChecks.map(q=>q.id)]),new Set(subject.map(q=>q.id)));
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 const tokens=q=>new Set(q.stem.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)),ts=subject.map(tokens),pairs=[];
 for(let i=0;i<subject.length;i++)for(let j=i+1;j<subject.length;j++)if(ids.has(subject[i].id)||ids.has(subject[j].id)){const common=[...ts[i]].filter(t=>ts[j].has(t)).length;pairs.push({a:subject[i].number,b:subject[j].number,jaccard:common/(ts[i].size+ts[j].size-common)});}
 const remaining={candidateLots:3,candidateQuestions:150,provisionalItemsNotYetRead:100};
 const result={date:'2026-12-11',baseline,status:'passed',changed:50,siteTotal:5350,administrativoTotal:300,otherQuestionsUnchanged:5300,allIdsNumbersTopicsAreasPreserved:true,classificationChanges,distribution,maxEqualAnswerRun:maxRun(answers),maxEqualAnswerRunByQuestionNumber:sortedRun,exactDuplicateCompleteItems:0,longCorrectComparedWithAllDistractors:lengthAlerts,categoricalMarkerAlerts,markerCheck:'Unicode-aware boundaries avoid treating método as todo.',historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:50,individualRationales:250,specificDistractorReasons:200,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,sources:author.sources,confirmedAmbiguityRepairs:[1,120,190],precision:['Administração como sujeitos versus atividade, explicitamente separados.','Lei 9.784/1999 delimitada ao âmbito federal e à função administrativa dos outros Poderes.','Decisão: trinta dias após instrução e prorrogação motivada por igual prazo.','Acesso parcial e divulgação ativa distintos.','Competência: delegação sem hierarquia, proibição de delegar recurso e avocação temporária em questões próprias.','Greve: desconto e compensação por acordo, afastada a exceção de conduta ilícita estatal.','Cargos administrativos e ajuste recíproco de nepotismo, afastada controvérsia dos cargos políticos.','Presunção, imperatividade, exigibilidade e execução direta não equiparadas.','Regresso exige dolo ou culpa, distinto da responsabilidade objetiva perante a vítima.']},overlapTriage:{method:'Jaccard de palavras com quatro ou mais letras: indício de proximidade, não prova de independência semântica.',mostSimilarPairs:pairs.sort((a,b)=>b.jaccard-a.jaccard).slice(0,10)},appLogicUnchanged:true,bankVersion:307,appVersion:314,cacheVersion:331,remaining,limits:'Primeiro lote apenas: 150 candidatos ainda pendentes de leitura individual e 100 itens preservados provisoriamente sem conferência de fechamento atual. As contagens da triagem não são número definitivo de erros. Não certifica dificuldade psicométrica uniforme ou erro zero.'};
 fs.writeFileSync('relatorios/Verificacao_Administrativo_Ajustes_Lote_1_2026-12-11.json',JSON.stringify(result,null,2)+'\n');
 lot.status='implemented_verified_pending_publication';lot.result={rewritten:50,report:'Autoria_Administrativo_Ajustes_Lote_1_2026-12-11.json',verification:'Verificacao_Administrativo_Ajustes_Lote_1_2026-12-11.json'};plan.remaining=remaining;plan.completedCandidateQuestions=50;plan.status='lot_1_implemented_pending_publication';plan.nextAction='Publicar e verificar lote 1; depois conferir os 50 candidatos do lote 2.';fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
 const statusPath='relatorios/Status_Rodada_Direitos_2026-12-11.json',status=JSON.parse(fs.readFileSync(statusPath));const adm=status.remaining.find(s=>s.subject==='Direito Administrativo');adm.completedCandidateLots=1;adm.completedQuestions=50;adm.candidateLots=[50,50,50];adm.candidateQuestions=150;adm.activeLot=1;adm.nextLot=2;adm.currentPublication='pending';fs.writeFileSync(statusPath,JSON.stringify(status,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:50,distribution,historyCases,remaining,similar:result.overlapTriage.mostSimilarPairs},null,2));
} finally {fs.unlinkSync(temp);}
