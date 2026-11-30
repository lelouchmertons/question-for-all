import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank} from '../dist/assets/questions.js';
import {criminalisticaReformaLote2,criminalisticaLote2Autoria,criminalisticaLote2Fontes} from '../dist/assets/criminalistica-reforma-lote2.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';

async function baseline(commit){
  const source=execFileSync('git',['show',`${commit}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:16*1024*1024});
  const resolved=source.replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
  return (await import(`data:text/javascript;base64,${Buffer.from(resolved).toString('base64')}`)).questionBank;
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Criminalistica_2026-11-30.json','utf8'));
const targets=new Map(plan.lots[1].items.map(x=>[x.id,x]));
const prior=await baseline('953568c'),initial=await baseline('daf4c64');
const priorById=new Map(prior.questions.map(q=>[q.id,q]));
const initialById=new Map(initial.questions.map(q=>[q.id,q]));
const changed=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(priorById.get(q.id)));
assert.deepEqual(changed.map(q=>q.id).sort(),[...targets.keys()].sort(),'exact planned 50 interventions');
assert.equal(targets.size,50);assert.equal(criminalisticaReformaLote2.length,50);
assert.equal(criminalisticaLote2Autoria.length,50);
assert.equal(new Set(criminalisticaLote2Autoria.map(x=>x[1])).size,50,'distinct objectives');
const originalChanged=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(initialById.get(q.id)));
const firstTwoIds=plan.lots.slice(0,2).flatMap(l=>l.items.map(x=>x.id));
assert.deepEqual(originalChanged.map(q=>q.id).sort(),firstTwoIds.sort(),'exact accumulated 100 interventions');
const authored=new Map(criminalisticaLote2Autoria.map(row=>[row[0],row]));
const qs=questionBank.questions.filter(q=>q.subjectId==='criminalistica');
const lookup=new Map(qs.map(q=>[q.number,q]));
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const optionSet=q=>q.options.map(o=>normalize(o.text)).sort().join('|');
for(const q of questionBank.questions){
  assert(q.stem&&q.explanation&&q.topic&&q.area,q.id);
  assert.equal(q.options.length,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);
  assert.equal(new Set(q.options.map(o=>normalize(o.text))).size,5,q.id);
  assert.equal(q.options.filter(o=>o.letter===q.answer).length,1,q.id);
}
assert.equal(questionBank.questions.length,5250);
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
for(const subject of questionBank.subjects){
  const items=questionBank.questions.filter(q=>q.subjectId===subject.id);
  assert.equal(items.length,subject.count,subject.id);
  assert(items.every((q,i)=>q.number===i+1),subject.id);
}
const longCorrect=[];
for(const q of changed){
  const row=authored.get(q.number),old=priorById.get(q.id),target=targets.get(q.id);
  assert.equal(q.number,old.number);assert.equal(q.subjectId,old.subjectId);
  assert.notEqual(q.stem,old.stem);assert.notEqual(optionSet(q),optionSet(old));
  assert.equal(q.options.find(o=>o.letter===q.answer).text,row[3]);
  assert.equal(row[4].length,4);assert(row[4].every(([text,reason])=>text&&reason));
  assert(q.reference&&q.explanation.length>100);
  assert(!/questão anterior|item anterior|dados anteriores/i.test(q.stem));
  assert.equal(q.contentVersion,'criminalistica-reforma-20261130-l2');
  if(target.action!=='replace_entire_exercise')assert.equal(q.area,old.area,'repair retains existing area');
  else {
    const expectedArea=target.theme==='Balística forense'?`Balística ${target.subtheme.toLowerCase()}`:target.theme;
    assert.equal(q.area,expectedArea,'replacement follows assigned syllabus target');
  }
  const correctLength=q.options.find(o=>o.letter===q.answer).text.length;
  if(correctLength>60&&correctLength>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length)))longCorrect.push(q.number);
  assert.equal(questionBank.questions.filter(x=>normalize(x.stem)===normalize(q.stem)).length,1,'unique stem');
  assert.equal(questionBank.questions.filter(x=>optionSet(x)===optionSet(q)).length,1,'unique full option set');
}
assert.equal(longCorrect.length,0);
const answers=changed.map(q=>q.answer).join('');
const periodic=[...answers.slice(5)].filter((letter,i)=>letter===answers[i]).length/(answers.length-5);
assert(periodic<0.45,'no five-letter answer cycle');

// Independent model calculations: the expected quantities come from equations,
// not stored authoring keys. Verify both the marked answer and uniqueness.
const numeric=(number,expected)=>{
  const q=lookup.get(number);
  const matches=q.options.filter(o=>{
    const raw=o.text.match(/\d+(?:[.,]\d+)*/);
    if(!raw)return false;
    const token=/^\d{1,3}(?:\.\d{3})+$/.test(raw[0])?raw[0].replaceAll('.',''):raw[0].replace(',','.');
    return Math.abs(Number(token)-expected)<1e-8;
  });
  assert.equal(matches.length,1,`unique numerical solution ${number}`);
  assert.equal(matches[0].letter,q.answer,`numerical answer ${number}`);
  return {number,expected,answer:q.answer};
};
const calculations=[
  numeric(454,0.5*10*(25/100)**2),
  numeric(459,Math.asin(10/20)*180/Math.PI),
  numeric(469,0.5*(8/1000)*300**2),
  numeric(479,0.5*(10/1000)*(300**2-100**2))
];
const correctedMinute=18*60+7-2,cameraMinute=18*60+6;
assert.equal(cameraMinute-correctedMinute,1);
const timeQuestion=lookup.get(181),timeCorrect=timeQuestion.options.find(o=>o.letter===timeQuestion.answer).text;
assert(timeCorrect.includes(`${Math.floor(correctedMinute/60)}h${String(correctedMinute%60).padStart(2,'0')}`));
assert(timeCorrect.includes('um minuto antes'));
calculations.push({number:181,correctedMinute,cameraMinute,answer:timeQuestion.answer});

for(const number of plan.confirmedPolarityNumbers){
  const q=lookup.get(number),old=initialById.get(q.id);
  assert(q.contentVersion&&q.stem!==old.stem,`historical inversion removed ${number}`);
  assert.notEqual(optionSet(q),optionSet(old));
}
assert.notEqual(lookup.get(175).stem,initialById.get('criminalistica-175').stem);
const unchangedLot1=plan.lots[0].items.map(x=>x.id);
for(const id of unchangedLot1)assert.deepEqual(questionBank.questions.find(q=>q.id===id),priorById.get(id),'lot 1 regression');

// Progress: changes with the same ID start unanswered; all previous keys survive.
const sample=lookup.get(51),unchanged=questionBank.questions.find(q=>q.subjectId==='matematica');
const storage={[sample.id]:{status:'correct'},[unchanged.id]:{status:'wrong'}};
assert.equal(progressRecord(storage,sample),undefined);
assert.equal(progressRecord(storage,unchanged).status,'wrong');
storage[progressKey(sample)]={status:'wrong'};
assert.equal(progressRecord(storage,sample).status,'wrong');assert.equal(storage[sample.id].status,'correct');
const activeKeys=new Set(questionBank.questions.map(progressKey));
assert.equal(Object.keys(storage).filter(key=>activeKeys.has(key)).length,2);
assert.equal(activeKeys.size,5250);

const sw=fs.readFileSync('dist/sw.js','utf8'),html=fs.readFileSync('dist/index.html','utf8');
const modules=new Set();
function walk(path){
  if(modules.has(path))return;modules.add(path);
  assert(sw.includes(`"${path}"`),`offline cache ${path}`);
  const source=fs.readFileSync('dist/'+path.split('?')[0],'utf8');
  for(const match of source.matchAll(/from\s+['"]\.\/([^'"]+)['"]/g))walk(path.slice(0,path.lastIndexOf('/')+1)+match[1]);
}
walk(html.match(/src="(assets\/app\.js\?v=\d+)"/)[1]);
const result={date:'2026-11-30',lot:2,status:'passed',total:5250,criminalistica:500,
  replaced:22,localizedRepairs:28,changed:50,otherQuestionsUnchangedSinceLot1:5200,
  accumulatedChanged:100,accumulatedReplacements:72,accumulatedRepairs:28,
  historicalPolarityErrorsRemoved:70,knownRemainingPolarityErrors:[],remainingPlannedInterventions:208,remainingLots:5,
  correctLetterCounts:Object.fromEntries([...'ABCDE'].map(l=>[l,[...answers].filter(x=>x===l).length])),periodicMatch:periodic,longCorrect,
  independentCalculations:calculations,offlineModules:modules.size,
  progress:'Current versions only; old answers retained; other subjects unchanged',sources:criminalisticaLote2Fontes,
  editorialDecisions:changed.map(q=>{const row=authored.get(q.number);return {id:q.id,number:q.number,action:targets.get(q.id).action,
    objective:row[1],area:q.area,answer:q.answer,correctText:row[3],distractorReview:row[4].map(([text,reason])=>({text,reason})),reference:row[6]};}),
  limits:['Semantic/scientific correctness requires the documented editorial review; structural tests do not certify it alone.','No claim that Criminalistica is complete: five planned batches remain.','No interactive browser test in this execution.']};
fs.writeFileSync('relatorios/Execucao_Criminalistica_Lote_2_2026-11-30.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,editorialDecisions:result.editorialDecisions.length},null,2));
