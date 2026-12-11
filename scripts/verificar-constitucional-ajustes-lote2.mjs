import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='dfb5bab',temp='dist/assets/.constitucional-l2-baseline.mjs';
assert(!fs.existsSync(temp));
fs.writeFileSync(temp,execFileSync('git',['show',`${baseline}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const previous=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Constitucional_Ajustes_2026-12-10.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Constitucional_Ajustes_Lote_2_2026-12-11.json'));
 const complementary=JSON.parse(fs.readFileSync('relatorios/Constitucional_Conferencia_Complementar_Lote_2_2026-12-11.json'));
 const remaining=JSON.parse(fs.readFileSync('relatorios/Constitucional_Pendencias_Dirigidas_2026-12-11.json'));
 const expected=new Set(plan.lots[1].items.map(x=>x.id)),extra=new Set(complementary.normativeCorrections.map(x=>x.question.id));
 assert.equal(expected.size,41);assert.equal(extra.size,5);
 const expectedAll=new Set([...expected,...extra]);assert.equal(expectedAll.size,46);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 const changed=now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
 assert.deepEqual(new Set(changed.map(q=>q.id)),expectedAll);
 for(const q of now.questions)if(!expectedAll.has(q.id))assert.deepEqual(q,previous.get(q.id));
 const subject=now.questions.filter(q=>q.subjectId==='direito-constitucional');assert.equal(subject.length,250);
 assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:250},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 assert.equal(author.items.length,41);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),expected);
 const lengthAlerts=[];let progressCases=0;
 for(const item of [...author.items,...complementary.normativeCorrections]){
  const q=now.questions.find(q=>q.id===item.question.id),before=previous.get(q.id);assert.deepEqual(q,item.question);assert.equal(q.number,before.number);assert.equal(q.subjectId,before.subjectId);assert(q.contentVersion.startsWith('constitucional-ajustes-20261211-'));if(expected.has(q.id))assert(q.stem.length>80);assert(q.explanation.length>100);assert(item.legalBasis.length>10);
  assert.equal(item.rationales.length,5);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>15));
  if(expected.has(q.id))assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  const c=q.options.find(o=>o.letter===q.answer),w=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...w.map(o=>o.text.length)))lengthAlerts.push(q.id);
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.equal(progressRecord(history,q),undefined);assert.notEqual(progressKey(before),progressKey(q));assert.equal(JSON.stringify(history),snapshot);progressCases++;}
 }
 assert.equal(lengthAlerts.length,0);assert.equal(progressCases,230);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(v=>v>=6&&v<=10));let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}assert(maxRun<=3);
 const oldApp=execFileSync('git',['show',`${baseline}:dist/assets/app.js`],{encoding:'utf8'});assert.equal(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=298','questions.js?v=297'),oldApp);
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=305'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v322','assets/constitucional-ajustes-lote2.js?v=1','assets/constitucional-correcao-normativa-l2.js?v=1','assets/questions.js?v=298','assets/app.js?v=305'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(complementary.items.length,79);assert.equal(new Set(complementary.items.map(x=>x.id)).size,79);
 assert.equal(remaining.remainingEditorialItems,134);assert.deepEqual(remaining.distribution,[50,50,34]);
 const pending=remaining.lots.flatMap(l=>l.items);assert.equal(new Set(pending.map(x=>x.id)).size,134);assert(!pending.some(x=>[97,248].includes(x.number)));
 for(const x of pending)assert(subject.some(q=>q.id===x.id&&q.number===x.number));
 const q180=subject.find(q=>q.number===180),q182=subject.find(q=>q.number===182),q97=subject.find(q=>q.number===97),q248=subject.find(q=>q.number===248);
 assert(q180.explanation.includes('Tema 899')&&q180.explanation.includes('Tema 897'));assert(q182.explanation.includes('não inclui Municípios'));assert(q97.explanation.includes('revogou'));assert(q248.explanation.includes('art. 4º'));
 const result={date:'2026-12-11',baseline,status:'passed',siteTotal:5350,constitutionalTotal:250,plannedRewrites:41,incidentalCorrections:5,changed:46,otherQuestionsUnchanged:5304,initialCandidatesRewrittenAcrossBothLots:91,preservationChecksReadThisLot:79,preservationChecksReadAcrossBothLots:159,remainingEditorialItems:134,remainingLotSizes:[50,50,34],distribution,maxEqualAnswerRun:maxRun,exactDuplicateCompleteItems:0,longCorrectComparedWithAllDistractors:lengthAlerts,progressCases,oldRecordsPreserved:true,newContentDoesNotInheritOldAnswers:true,appLogicUnchanged:true,bankVersion:298,appVersion:305,cacheVersion:322,editorial:{individualLegalBasis:true,individualRationales:230,noAutomaticOptionPadding:true,sourceCutoff:'2026-12-11',concreteScopeCorrections:[180,182],incidentalIds:[...extra]},limits:'Verificação estrutural, cotejo jurídico e revisão editorial do lote, sem certificação psicométrica. Os 134 achados remanescentes estão discriminados por ID, não são novas questões nem erros de chave presumidos. Matéria não encerrada.'};
 fs.writeFileSync('relatorios/Verificacao_Constitucional_Ajustes_Lote_2_2026-12-11.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}finally{fs.unlinkSync(temp);}
