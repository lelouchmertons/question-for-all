import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank} from '../dist/assets/questions.js';
import {criminalisticaReformaLote3,criminalisticaLote3Autoria,criminalisticaLote3Fontes} from '../dist/assets/criminalistica-reforma-lote3.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';

async function baseline(commit){
  const source=execFileSync('git',['show',`${commit}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:16*1024*1024});
  const resolved=source.replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
  return (await import(`data:text/javascript;base64,${Buffer.from(resolved).toString('base64')}`)).questionBank;
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Criminalistica_2026-11-30.json','utf8'));
const targets=new Map(plan.lots[2].items.map(x=>[x.id,x]));
const prior=await baseline('783b868'),initial=await baseline('daf4c64');
const previous=new Map(prior.questions.map(q=>[q.id,q])),old=new Map(initial.questions.map(q=>[q.id,q]));
const changed=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
assert.deepEqual(changed.map(q=>q.id).sort(),[...targets.keys()].sort(),'exact lot 3 IDs');
assert.equal(criminalisticaReformaLote3.length,50);assert.equal(criminalisticaLote3Autoria.length,50);
assert.equal(new Set(criminalisticaLote3Autoria.map(row=>row[1])).size,50,'distinct stated objectives');
const allChanged=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(old.get(q.id)));
assert.deepEqual(allChanged.map(q=>q.id).sort(),plan.lots.slice(0,3).flatMap(l=>l.items.map(x=>x.id)).sort());
const authored=new Map(criminalisticaLote3Autoria.map(row=>[row[0],row]));
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const optionSet=q=>q.options.map(o=>normalize(o.text)).sort().join('|');
const lookup=new Map(questionBank.questions.filter(q=>q.subjectId==='criminalistica').map(q=>[q.number,q]));
const correct=n=>lookup.get(n).options.find(o=>o.letter===lookup.get(n).answer).text;
assert.equal(questionBank.questions.length,5250);
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
for(const q of questionBank.questions){
  assert(q.stem&&q.topic&&q.area&&q.explanation,q.id);assert.equal(q.options.length,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);
  assert.equal(new Set(q.options.map(o=>normalize(o.text))).size,5,q.id);
  assert.equal(q.options.filter(o=>o.letter===q.answer).length,1,q.id);
}
for(const subject of questionBank.subjects){
  const qs=questionBank.questions.filter(q=>q.subjectId===subject.id);
  assert.equal(qs.length,subject.count);assert(qs.every((q,i)=>q.number===i+1),subject.id);
}
const longCorrect=[];
for(const q of changed){
  const row=authored.get(q.number),priorQ=previous.get(q.id);
  assert.equal(q.number,priorQ.number);assert.equal(q.subjectId,priorQ.subjectId);
  assert.notEqual(q.stem,priorQ.stem);assert.notEqual(optionSet(q),optionSet(priorQ));
  assert.equal(q.area,targets.get(q.id).theme);
  assert.equal(correct(q.number),row[3],'correct text/letter binding');
  assert.equal(row[4].length,4);assert(row[4].every(([text,reason])=>text&&reason),'four reasons');
  assert(q.reference&&q.explanation.length>100);assert(!/questão anterior|item anterior|dados anteriores/i.test(q.stem));
  assert.equal(q.contentVersion,'criminalistica-reforma-20261130-l3');
  assert.equal(questionBank.questions.filter(x=>normalize(x.stem)===normalize(q.stem)).length,1,'unique stem');
  assert.equal(questionBank.questions.filter(x=>optionSet(x)===optionSet(q)).length,1,'unique option set');
  const right=correct(q.number).length;
  if(right>60&&right>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length)))longCorrect.push(q.number);
}
assert.equal(longCorrect.length,0);
const answers=changed.map(q=>q.answer).join('');
const periodic=[...answers.slice(5)].filter((l,i)=>l===answers[i]).length/(answers.length-5);
assert(periodic<0.45,'no five-letter cycle');

// Independent solutions for the model quantities. The interpretation of an LR
// still requires editorial review: two options can cite 30 but mean different things.
const lr=0.60/0.02;assert.equal(lr,30);
assert(correct(155).startsWith(`LR = ${lr}: o resultado E`));
assert(correct(155).includes('sem equivaler à probabilidade de H1'));
const joint=0.12/0.03;assert.equal(joint,4);assert.equal(correct(157),'4.');
assert.notEqual(joint,10*20,'do not multiply marginal LRs without independence');
const selectedFraction=100*1/10;assert.equal(correct(158),`${selectedFraction}%.`);
const intersection=[Math.max(10.0-0.2,10.3-0.2),Math.min(10.0+0.2,10.3+0.2)];
assert(intersection[0]<=intersection[1]);
const fmt=n=>n.toFixed(1).replace('.',',');
assert(correct(160).includes(`de ${fmt(intersection[0])} a ${fmt(intersection[1])} mm`));
const allocations=[{a:2,b:3,reserve:3},{a:4,b:4,reserve:0},{a:2,b:5,reserve:1},{a:2,b:0,reserve:6}];
const feasible=allocations.filter(p=>p.a>=2&&p.b>=3&&p.reserve>=2&&p.a+p.b+p.reserve<=8);
assert.deepEqual(feasible,[{a:2,b:3,reserve:3}]);
assert(correct(165).includes('2 mg para A, 3 mg para B')&&correct(165).includes('3 mg restantes'));
assert(8-2-3>=2);
// Deliberate negative command: the key must mark the overreach, not good practice.
assert(lookup.get(133).stem.includes('deve ser evitada'));
assert(correct(133).startsWith('Tomar a autoria da assinatura como demonstração suficiente'));

for(const item of plan.lots.slice(0,2).flatMap(l=>l.items))assert.deepEqual(questionBank.questions.find(q=>q.id===item.id),previous.get(item.id),'prior lots unchanged');
for(const n of plan.confirmedPolarityNumbers)assert.notEqual(lookup.get(n).stem,old.get(lookup.get(n).id).stem,'historical inversion stays removed');
const sample=lookup.get(103),unchanged=questionBank.questions.find(q=>q.subjectId==='matematica');
const progress={[sample.id]:{status:'correct'},[unchanged.id]:{status:'wrong'}};
assert.equal(progressRecord(progress,sample),undefined);
progress[progressKey(sample)]={status:'wrong'};
assert.equal(progressRecord(progress,sample).status,'wrong');assert.equal(progress[sample.id].status,'correct');
assert.equal(progressRecord(progress,unchanged).status,'wrong');
const activeKeys=new Set(questionBank.questions.map(progressKey));assert.equal(activeKeys.size,5250);
assert.equal(Object.keys(progress).filter(k=>activeKeys.has(k)).length,2);

const sw=fs.readFileSync('dist/sw.js','utf8'),html=fs.readFileSync('dist/index.html','utf8'),modules=new Set();
function walk(path){
  if(modules.has(path))return;modules.add(path);assert(sw.includes(`"${path}"`),`pre-cache ${path}`);
  const text=fs.readFileSync('dist/'+path.split('?')[0],'utf8');
  for(const m of text.matchAll(/from\s+['"]\.\/([^'"]+)['"]/g))walk(path.slice(0,path.lastIndexOf('/')+1)+m[1]);
}
walk(html.match(/src="(assets\/app\.js\?v=\d+)"/)[1]);
const result={date:'2026-11-30',lot:3,status:'passed',total:5250,criminalistica:500,replaced:50,
  otherQuestionsUnchangedSinceLot2:5200,accumulatedInterventions:150,accumulatedReplacements:122,accumulatedRepairs:28,
  remainingPlannedInterventions:158,remainingLots:4,knownRemainingPolarityErrors:[],
  areas:Object.fromEntries([...new Set(changed.map(q=>q.area))].map(a=>[a,changed.filter(q=>q.area===a).length])),
  correctLetterCounts:Object.fromEntries([...'ABCDE'].map(l=>[l,[...answers].filter(x=>x===l).length])),periodicMatch:periodic,longCorrect,
  independentModels:[{number:155,lr,scope:'quantity and distinction from posterior probability'},{number:157,jointLR:joint},{number:158,percentage:selectedFraction},{number:160,intersection},{number:165,feasibleListedAllocations:feasible}],
  offlineModules:modules.size,sources:criminalisticaLote3Fontes,
  editorialDecisions:changed.map(q=>{const row=authored.get(q.number);return {id:q.id,number:q.number,action:'replace_entire_exercise',objective:row[1],area:q.area,
    answer:q.answer,correctText:row[3],distractorReview:row[4].map(([text,reason])=>({text,reason})),reference:row[6]};}),
  limits:['Automated checks do not independently certify scientific/legal content; per-item editorial reasons are recorded.','No interactive browser test in this execution.','Four planned batches remain; the whole subject is not declared complete.']};
fs.writeFileSync('relatorios/Execucao_Criminalistica_Lote_3_2026-11-30.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,editorialDecisions:result.editorialDecisions.length},null,2));
