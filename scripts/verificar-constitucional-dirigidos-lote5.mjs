import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='6b4786d',temp='dist/assets/.constitucional-dirigidos-l5-baseline.mjs';
assert(!fs.existsSync(temp));
fs.writeFileSync(temp,execFileSync('git',['show',`${baseline}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const previous=new Map(old.questions.map(q=>[q.id,q]));
 const planPath='relatorios/Constitucional_Pendencias_Dirigidas_2026-12-11.json',plan=JSON.parse(fs.readFileSync(planPath));
 const lot=plan.lots.find(l=>l.lot===5),expected=new Set(lot.items.map(x=>x.id));assert.equal(expected.size,34);
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Constitucional_Dirigidos_Lote_5_2026-12-11.json'));
 const extra=JSON.parse(fs.readFileSync('relatorios/Constitucional_Fechamento_Pontual_2026-12-11.json'));
 assert.equal(extra.items.length,1);assert.equal(extra.items[0].question.number,173);
 const expectedAll=new Set([...expected,...extra.items.map(x=>x.question.id)]);assert.equal(expectedAll.size,35);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 const changed=now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
 assert.deepEqual(new Set(changed.map(q=>q.id)),expectedAll);
 for(const q of now.questions)if(!expectedAll.has(q.id))assert.deepEqual(q,previous.get(q.id));
 const subject=now.questions.filter(q=>q.subjectId==='direito-constitucional');assert.equal(subject.length,250);
 assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:250},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 assert.equal(author.items.length,34);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),expected);
 const lengthAlerts=[];let progressCases=0;
 for(const item of [...author.items,...extra.items]){
  const q=now.questions.find(q=>q.id===item.question.id),before=previous.get(q.id);assert.deepEqual(q,item.question);for(const key of ['id','number','subjectId','topic','area'])assert.equal(q[key],before[key]);assert.equal(q.contentVersion,expected.has(q.id)?'constitucional-dirigidos-20261211-l5':'constitucional-fechamento-20261211');assert(q.stem.length>80);assert(q.explanation.length>100);assert(item.legalBasis.length>10);if(expected.has(q.id))assert.equal(item.originalFinding,lot.items.find(x=>x.id===q.id).finding);
  assert.equal(item.rationales.length,5);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>15));
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  const c=q.options.find(o=>o.letter===q.answer),w=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...w.map(o=>o.text.length)))lengthAlerts.push(q.id);
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.equal(progressRecord(history,q),undefined);assert.notEqual(progressKey(before),progressKey(q));assert.equal(JSON.stringify(history),snapshot);progressCases++;}
 }
 assert.equal(lengthAlerts.length,0);assert.equal(progressCases,175);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(v=>v>=5&&v<=9));let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}assert(maxRun<=3);
 const oldApp=execFileSync('git',['show',`${baseline}:dist/assets/app.js`],{encoding:'utf8'});assert.equal(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=301','questions.js?v=300'),oldApp);
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=308'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v325','assets/constitucional-dirigidos-lote5.js?v=1','assets/questions.js?v=301','assets/app.js?v=308'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),134);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,134);
 assert(plan.lots.filter(l=>l.lot<5).every(l=>l.status==='published_verified'));
 const result={date:'2026-12-11',baseline,status:'passed',siteTotal:5350,constitutionalTotal:250,plannedChanged:34,closureRefinements:1,changed:35,otherQuestionsUnchanged:5315,originalIdsNumbersTopicsAndAreasPreserved:true,distribution,maxEqualAnswerRun:maxRun,exactDuplicateCompleteItems:0,longCorrectComparedWithAllDistractors:lengthAlerts,progressCases,oldRecordsPreserved:true,newContentDoesNotInheritOldAnswers:true,appLogicUnchanged:true,bankVersion:301,appVersion:308,cacheVersion:325,remainingEditorialItems:0,remainingLotSizes:[],editorial:{individualLegalBasis:true,individualRationales:175,specificDistractorRationales:140,noAutomaticOptionPadding:true,secondReadingImprovedDistractors:[195,197,209,212,214,217,218,229,230,231,236,238,239,240,241,242,244],sourceCutoff:'2026-12-11',specificPrecision:['teto por vínculo na acumulação constitucional','atuação adicional da PRF','ressalvas atuais da apuração federal','regime de parcela única versus valor uniforme de subsídio']},limits:'Integração e revisão jurídica/editorial dos 34 itens e do refinamento pontual 173. Duplicação semântica e nível não são comprovados apenas por igualdade textual nem certificados psicometricamente. Fechamento transversal separado em Fechamento_Constitucional_2026-12-11.json.'};
 fs.writeFileSync('relatorios/Verificacao_Constitucional_Dirigidos_Lote_5_2026-12-11.json',JSON.stringify(result,null,2)+'\n');
 lot.status='implemented_verified_pending_publication';lot.result={count:34,verification:'Verificacao_Constitucional_Dirigidos_Lote_5_2026-12-11.json'};
 plan.remainingEditorialItems=0;plan.remainingDistribution=[];plan.completedEditorialItems=134;plan.originalEditorialItems=134;plan.status='editorial_items_completed_pending_live_verification';
 fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
 const mainPath='relatorios/Plano_Constitucional_Ajustes_2026-12-10.json',main=JSON.parse(fs.readFileSync(mainPath));main.remaining={initialCandidateLotsRemaining:0,provisionalItemsNotYetRead:0,remainingEditorialItems:0,complementaryDistribution:[],completedDirectedLot:5,report:'Constitucional_Pendencias_Dirigidas_2026-12-11.json'};fs.writeFileSync(mainPath,JSON.stringify(main,null,2)+'\n');
 console.log(JSON.stringify(result,null,2));
}finally{fs.unlinkSync(temp);}
