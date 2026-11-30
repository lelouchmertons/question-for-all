import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank} from '../dist/assets/questions.js';
import {criminalisticaReformaLote5,criminalisticaLote5Autoria,criminalisticaLote5Fontes} from '../dist/assets/criminalistica-reforma-lote5.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';

async function baseline(commit){
  const text=execFileSync('git',['show',`${commit}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:16*1024*1024});
  const source=text.replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
  return (await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)).questionBank;
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Criminalistica_2026-11-30.json','utf8'));
const targets=new Map(plan.lots[4].items.map(x=>[x.id,x]));
const prior=await baseline('36ad491'),initial=await baseline('daf4c64');
const previous=new Map(prior.questions.map(q=>[q.id,q])),old=new Map(initial.questions.map(q=>[q.id,q]));
const changed=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
assert.deepEqual(changed.map(q=>q.id).sort(),[...targets.keys()].sort(),'exact fifty planned IDs');
assert.equal(criminalisticaReformaLote5.length,50);assert.equal(criminalisticaLote5Autoria.length,50);
assert.equal(new Set(criminalisticaLote5Autoria.map(row=>row[1])).size,50,'distinct stated objectives');
const allChanges=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(old.get(q.id)));
assert.deepEqual(allChanges.map(q=>q.id).sort(),plan.lots.slice(0,5).flatMap(l=>l.items.map(x=>x.id)).sort(),'exact accumulated two hundred fifty IDs');
const authored=new Map(criminalisticaLote5Autoria.map(row=>[row[0],row]));
const lookup=new Map(questionBank.questions.filter(q=>q.subjectId==='criminalistica').map(q=>[q.number,q]));
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const optionSet=q=>q.options.map(o=>normalize(o.text)).sort().join('|');
const correct=n=>lookup.get(n).options.find(o=>o.letter===lookup.get(n).answer).text;
assert.equal(questionBank.questions.length,5250);assert.equal(lookup.size,500);
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
for(const q of questionBank.questions){
  assert(q.stem&&q.explanation&&q.area&&q.topic,q.id);assert.equal(q.options.length,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);
  assert.equal(new Set(q.options.map(o=>normalize(o.text))).size,5,q.id);
  assert.equal(q.options.filter(o=>o.letter===q.answer).length,1,q.id);
}
for(const subject of questionBank.subjects){
  const qs=questionBank.questions.filter(q=>q.subjectId===subject.id);
  assert.equal(qs.length,subject.count);assert(qs.every((q,i)=>q.number===i+1));
}
const longCorrect=[];
for(const q of changed){
  const row=authored.get(q.number),target=targets.get(q.id);
  assert.equal(q.number,previous.get(q.id).number);assert.equal(q.subjectId,'criminalistica');
  assert.notEqual(q.stem,previous.get(q.id).stem);assert.notEqual(optionSet(q),optionSet(previous.get(q.id)));
  assert.equal(q.area,target.subtheme==='Vida e pessoa'?'Locais contra a pessoa e a vida':target.subtheme==='Patrimônio'?'Locais contra o patrimônio':target.subtheme==='Dignidade sexual'?'Locais contra a dignidade sexual':target.theme);
  assert.equal(correct(q.number),row[3]);assert.equal(row[4].length,4);
  assert(row[4].every(([text,reason])=>text&&reason),'four editorial rejection reasons');
  assert(q.reference&&q.explanation.length>100);
  assert(!/questão anterior|item anterior|dados anteriores/i.test(q.stem));
  assert.equal(q.contentVersion,'criminalistica-reforma-20261130-l5');
  assert.equal(questionBank.questions.filter(x=>normalize(x.stem)===normalize(q.stem)).length,1,'unique stem');
  assert.equal(questionBank.questions.filter(x=>optionSet(x)===optionSet(q)).length,1,'unique option set');
  const right=correct(q.number).length;
  if(right>60&&right>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length)))longCorrect.push(q.number);
}
assert.equal(longCorrect.length,0);
const answers=changed.map(q=>q.answer).join('');
const periodic=[...answers.slice(5)].filter((letter,i)=>letter===answers[i]).length/(answers.length-5);
assert(periodic<0.45,'reject five-letter cycle');

// Independent calculations, based on data rather than option order.
const start=Math.max(8*60,9*60+20),end=Math.min(11*60,10*60+40);
assert.deepEqual([start,end],[560,640]);assert.equal(correct(322),'Entre 9h20 e 10h40.');
const horizontal=Math.hypot(0,4),spatial=Math.hypot(0,4,3);
assert.equal(horizontal,4);assert.equal(spatial,5);assert.equal(correct(332),'4 m e 5 m.');
const depreciation=8000-6000;assert.equal(depreciation,2000);assert.equal(correct(352),'R$ 2.000.');
const seconds=(66-42)/12,speed=6/seconds;assert.equal(seconds,2);assert.equal(speed,3);assert.equal(correct(362),'3 m/s.');
const distinct=new Set(['A','B','A']).size,valuation=distinct*2500;
assert.equal(distinct,2);assert.equal(valuation,5000);assert.equal(correct(367),'Dois bens e R$ 5.000.');
const recovery=0.5*0.2;assert.equal(recovery,0.1);assert.equal(correct(397),'0,10, ou 10%.');
const earlier='Y';assert(correct(347).startsWith(earlier+' se formou antes de X'));
const questioned=['cinza','branca','azul'],paintA=['cinza','branca','azul'],paintB=['branca','cinza','azul'];
assert.deepEqual(questioned,paintA);assert.notDeepEqual(questioned,paintB);assert(correct(348).includes('A como candidata'));

for(const item of plan.lots.slice(0,4).flatMap(l=>l.items))assert.deepEqual(questionBank.questions.find(q=>q.id===item.id),previous.get(item.id),'previous lots unchanged');
for(const n of plan.confirmedPolarityNumbers)assert.notEqual(lookup.get(n).stem,old.get(lookup.get(n).id).stem,'historical inversion remains replaced');
const sample=lookup.get(322),other=questionBank.questions.find(q=>q.subjectId==='matematica');
const storage={[sample.id]:{status:'correct'},[other.id]:{status:'wrong'}};
assert.equal(progressRecord(storage,sample),undefined);assert.equal(progressRecord(storage,other).status,'wrong');
storage[progressKey(sample)]={status:'wrong'};assert.equal(progressRecord(storage,sample).status,'wrong');
assert.equal(storage[sample.id].status,'correct');
const activeKeys=new Set(questionBank.questions.map(progressKey));assert.equal(activeKeys.size,5250);
assert.equal(Object.keys(storage).filter(k=>activeKeys.has(k)).length,2);

const sw=fs.readFileSync('dist/sw.js','utf8'),html=fs.readFileSync('dist/index.html','utf8'),modules=new Set();
function walk(path){
  if(modules.has(path))return;modules.add(path);assert(sw.includes(`"${path}"`),`pre-cache ${path}`);
  const text=fs.readFileSync('dist/'+path.split('?')[0],'utf8');
  for(const m of text.matchAll(/from\s+['"]\.\/([^'"]+)['"]/g))walk(path.slice(0,path.lastIndexOf('/')+1)+m[1]);
}
walk(html.match(/src="(assets\/app\.js\?v=\d+)"/)[1]);
const result={date:'2026-11-30',lot:5,status:'passed',total:5250,criminalistica:500,replaced:50,
  otherQuestionsUnchangedSinceLot4:5200,accumulatedInterventions:250,accumulatedReplacements:222,accumulatedRepairs:28,
  remainingPlannedInterventions:58,remainingLots:2,knownRemainingPolarityErrors:[],
  areas:Object.fromEntries([...new Set(changed.map(q=>q.area))].map(a=>[a,changed.filter(q=>q.area===a).length])),
  correctLetterCounts:Object.fromEntries([...'ABCDE'].map(l=>[l,[...answers].filter(x=>x===l).length])),periodicMatch:periodic,longCorrect,
  independentModels:[{number:322,start,end},{number:332,horizontal,spatial},{number:352,depreciation},{number:362,seconds,speed},{number:367,distinct,valuation},{number:397,recovery},{number:347,earlier},{number:348,questioned,paintA,paintB}],
  offlineModules:modules.size,sources:criminalisticaLote5Fontes,
  editorialDecisions:changed.map(q=>{const row=authored.get(q.number);return {id:q.id,number:q.number,action:'replace_entire_exercise',objective:row[1],area:q.area,
    answer:q.answer,correctText:row[3],distractorReview:row[4].map(([text,reason])=>({text,reason})),reference:row[6]};}),
  limits:['Structural checks do not independently certify scientific/legal validity; reasons and source references record the editorial review.','No interactive browser test in this execution.','Two planned batches remain; this is not closure of the whole subject.']};
fs.writeFileSync('relatorios/Execucao_Criminalistica_Lote_5_2026-11-30.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,editorialDecisions:result.editorialDecisions.length},null,2));
