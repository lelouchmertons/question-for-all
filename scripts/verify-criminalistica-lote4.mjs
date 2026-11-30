import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank} from '../dist/assets/questions.js';
import {criminalisticaReformaLote4,criminalisticaLote4Autoria,criminalisticaLote4Fontes} from '../dist/assets/criminalistica-reforma-lote4.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';

async function baseline(commit){
  const text=execFileSync('git',['show',`${commit}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:16*1024*1024});
  const source=text.replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
  return (await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)).questionBank;
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Criminalistica_2026-11-30.json','utf8'));
const targets=new Map(plan.lots[3].items.map(x=>[x.id,x]));
const prior=await baseline('ff2c8bc'),initial=await baseline('daf4c64');
const previous=new Map(prior.questions.map(q=>[q.id,q])),old=new Map(initial.questions.map(q=>[q.id,q]));
const changed=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
assert.deepEqual(changed.map(q=>q.id).sort(),[...targets.keys()].sort(),'exact fifty planned IDs');
assert.equal(criminalisticaReformaLote4.length,50);assert.equal(criminalisticaLote4Autoria.length,50);
assert.equal(new Set(criminalisticaLote4Autoria.map(row=>row[1])).size,50,'distinct stated objectives');
const allChanges=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(old.get(q.id)));
assert.deepEqual(allChanges.map(q=>q.id).sort(),plan.lots.slice(0,4).flatMap(l=>l.items.map(x=>x.id)).sort(),'exact accumulated two hundred IDs');
const authored=new Map(criminalisticaLote4Autoria.map(row=>[row[0],row]));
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
  assert.equal(q.area,target.subtheme==='Vida e pessoa'?'Locais contra a pessoa e a vida':target.theme);
  assert.equal(correct(q.number),row[3]);assert.equal(row[4].length,4);
  assert(row[4].every(([text,reason])=>text&&reason),'four editorial rejection reasons');
  assert(q.reference&&q.explanation.length>100);
  assert(!/questão anterior|item anterior|dados anteriores/i.test(q.stem));
  assert.equal(q.contentVersion,'criminalistica-reforma-20261130-l4');
  assert.equal(questionBank.questions.filter(x=>normalize(x.stem)===normalize(q.stem)).length,1,'unique stem');
  assert.equal(questionBank.questions.filter(x=>optionSet(x)===optionSet(q)).length,1,'unique option set');
  const right=correct(q.number).length;
  if(right>60&&right>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length)))longCorrect.push(q.number);
}
assert.equal(longCorrect.length,0);
const answers=changed.map(q=>q.answer).join('');
const periodic=[...answers.slice(5)].filter((letter,i)=>letter===answers[i]).length/(answers.length-5);
assert(periodic<0.45,'reject five-letter cycle');

// Independent geometrical solutions, before matching them to the marked option.
const x=(3**2-5**2+4**2)/(2*4),y=Math.sqrt(3**2-x**2);
const intersections=[[x,y],[x,-y]];
assert.deepEqual(intersections,[[0,3],[0,-3]]);
for(const [a,b] of intersections){assert.equal(a*a+b*b,9);assert.equal((a-4)**2+b*b,25);}
assert(correct(273).includes('duas posições')&&correct(273).includes('(0,3) e (0,−3)'));
const scaled=[6*50/100,3*50/100];assert.deepEqual(scaled,[3,1.5]);
assert.equal(correct(278),'3 m e 1,5 m.');
const width=2*0.25;assert.equal(width,0.5);
const parseFirst=s=>{const m=s.match(/\d+(?:[.,]\d+)?/);return m?Number(m[0].replace(',','.')):NaN;};
const matching=lookup.get(280).options.filter(o=>Math.abs(parseFirst(o.text)-width)<1e-9);
assert.equal(matching.length,1);assert.equal(matching[0].letter,lookup.get(280).answer,'maximum gap-free spacing');
assert(0.25<width,'smaller spacing is not maximum');
const area=20*12,covered=area*3/4,percentage=100*covered/area;
assert.equal(area,240);assert.equal(covered,180);assert.equal(percentage,75);
assert(correct(282).includes(`${covered} m²`)&&correct(282).includes(`${percentage}%`));
const duration=20-12;assert.equal(duration,8);assert.equal(correct(297),`${duration} minutos.`);

for(const item of plan.lots.slice(0,3).flatMap(l=>l.items))assert.deepEqual(questionBank.questions.find(q=>q.id===item.id),previous.get(item.id),'previous lots unchanged');
for(const n of plan.confirmedPolarityNumbers)assert.notEqual(lookup.get(n).stem,old.get(lookup.get(n).id).stem,'historical inversion remains replaced');
const sample=lookup.get(188),other=questionBank.questions.find(q=>q.subjectId==='matematica');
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
const result={date:'2026-11-30',lot:4,status:'passed',total:5250,criminalistica:500,replaced:50,
  otherQuestionsUnchangedSinceLot3:5200,accumulatedInterventions:200,accumulatedReplacements:172,accumulatedRepairs:28,
  remainingPlannedInterventions:108,remainingLots:3,knownRemainingPolarityErrors:[],
  areas:Object.fromEntries([...new Set(changed.map(q=>q.area))].map(a=>[a,changed.filter(q=>q.area===a).length])),
  correctLetterCounts:Object.fromEntries([...'ABCDE'].map(l=>[l,[...answers].filter(x=>x===l).length])),periodicMatch:periodic,longCorrect,
  independentModels:[{number:273,intersections},{number:278,scaledMetres:scaled},{number:280,maxSpacingMetres:width},{number:282,area,covered,percentage},{number:297,minutesAboveLimit:duration}],
  offlineModules:modules.size,sources:criminalisticaLote4Fontes,
  editorialDecisions:changed.map(q=>{const row=authored.get(q.number);return {id:q.id,number:q.number,action:'replace_entire_exercise',objective:row[1],area:q.area,
    answer:q.answer,correctText:row[3],distractorReview:row[4].map(([text,reason])=>({text,reason})),reference:row[6]};}),
  limits:['Structural checks do not independently certify scientific/legal validity; reasons and source references record the editorial review.','No interactive browser test in this execution.','Three planned batches remain; this is not closure of the whole subject.']};
fs.writeFileSync('relatorios/Execucao_Criminalistica_Lote_4_2026-11-30.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,editorialDecisions:result.editorialDecisions.length},null,2));
