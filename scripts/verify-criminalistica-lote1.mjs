import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank} from '../dist/assets/questions.js';
import {criminalisticaReformaLote1,criminalisticaLote1Autoria,criminalisticaLote1Fontes} from '../dist/assets/criminalistica-reforma-lote1.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Criminalistica_2026-11-30.json','utf8'));
const expected=new Map(plan.lots[0].items.map(x=>[x.id,x]));
const baselineSource=execFileSync('git',['show','daf4c64:dist/assets/questions.js'],{encoding:'utf8',maxBuffer:16*1024*1024})
  .replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
const baseline=(await import(`data:text/javascript;base64,${Buffer.from(baselineSource).toString('base64')}`)).questionBank;
const old=new Map(baseline.questions.map(q=>[q.id,q]));
const changed=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(old.get(q.id)));
assert.equal(questionBank.questions.length,5250);
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
assert.deepEqual(changed.map(q=>q.id).sort(),[...expected.keys()].sort());
assert.equal(criminalisticaReformaLote1.length,50);
assert.equal(criminalisticaLote1Autoria.length,50);
assert.equal(new Set(criminalisticaLote1Autoria.map(q=>q[1])).size,50,'distinct learning objectives');
const authored=new Map(criminalisticaLote1Autoria.map(row=>[row[0],row]));
const replacements=questionBank.questions.filter(q=>expected.has(q.id));
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const optionSet=q=>q.options.map(o=>normalize(o.text)).sort().join('|');
assert.equal(new Set(replacements.map(optionSet)).size,50);
for(const q of questionBank.questions){
  assert(q.stem&&q.explanation&&q.topic&&q.area,q.id);
  assert.equal(q.options.length,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE'],q.id);
  assert.equal(new Set(q.options.map(o=>normalize(o.text))).size,5,q.id);
  assert.equal(q.options.filter(o=>o.letter===q.answer).length,1,q.id);
}
for(const subject of questionBank.subjects){
  const qs=questionBank.questions.filter(q=>q.subjectId===subject.id);
  assert.equal(subject.count,qs.length);
  assert(qs.every((q,i)=>q.number===i+1),subject.id);
}
const longCorrect=[];
for(const q of replacements){
  const row=authored.get(q.number),prior=old.get(q.id),target=expected.get(q.id);
  assert.equal(q.number,prior.number);assert.equal(q.subjectId,prior.subjectId);
  assert.notEqual(q.stem,prior.stem);assert.notEqual(optionSet(q),optionSet(prior));
  assert.equal(q.options.find(o=>o.letter===q.answer).text,row[3],'correct text follows its letter');
  assert.equal(row[4].length,4);assert(row[4].every(([text,reason])=>text&&reason),'four rejection reasons');
  assert(q.reference);assert(row[6]);
  assert(!/questão anterior|item anterior|dados anteriores/i.test(q.stem),'self-contained reference');
  const expectedArea=target.subtheme==='Vida e pessoa'?'Locais contra a pessoa e a vida':target.subtheme==='Patrimônio'?'Locais contra o patrimônio':target.subtheme==='Dignidade sexual'?'Locais contra a dignidade sexual':target.theme;
  assert.equal(q.area,expectedArea,'planned syllabus area');
  const right=q.options.find(o=>o.letter===q.answer).text.length;
  if(right>60&&right>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length)))longCorrect.push(q.number);
  assert(q.contentVersion);
}
const answers=replacements.map(q=>q.answer).join('');
const periodicMatch=[...answers.slice(5)].filter((l,i)=>l===answers[i]).length/(answers.length-5);
assert(periodicMatch<0.45,'reject five-letter cycle');
assert.equal(longCorrect.length,0,'length triage: no disproportionately long correct option');

// Behavior, not merely markup: legacy answers do not transfer to new content;
// writing a new answer retains the old answer and all other subject records.
const revised=replacements[0],unchanged=questionBank.questions.find(q=>q.subjectId==='matematica');
const storage={[revised.id]:{status:'correct',selected:old.get(revised.id).answer},[unchanged.id]:{status:'wrong',selected:'A'}};
const legacy=JSON.stringify(storage[revised.id]);
assert.equal(progressRecord(storage,revised),undefined);
assert.equal(progressRecord(storage,unchanged).status,'wrong');
storage[progressKey(revised)]={status:'wrong',selected:revised.options.find(o=>o.letter!==revised.answer).letter};
assert.equal(progressRecord(storage,revised).status,'wrong');
assert.equal(JSON.stringify(storage[revised.id]),legacy,'retain historical entry');
assert.equal(progressRecord(storage,unchanged).status,'wrong');
const currentKeys=new Set(questionBank.questions.map(progressKey));
assert.equal(Object.entries(storage).filter(([key])=>currentKeys.has(key)).length,2,'do not double count old/new answers');
assert.equal([...currentKeys].filter(k=>k.startsWith('criminalistica-')).length,500);

// Browser imports and offline pre-cache must agree, including every local module.
const html=fs.readFileSync('dist/index.html','utf8'),sw=fs.readFileSync('dist/sw.js','utf8');
const imports=[];const visited=new Set();
function walk(path){
  const bare=path.split('?')[0];if(visited.has(bare))return;visited.add(bare);
  const text=fs.readFileSync('dist/'+bare,'utf8');
  for(const match of text.matchAll(/from\s+['"]\.\/([^'"]+)['"]/g)){
    const child=bare.slice(0,bare.lastIndexOf('/')+1)+match[1];imports.push(child);
    assert(sw.includes(`"${child}"`),`missing pre-cache: ${child}`);walk(child);
  }
}
const appPath=html.match(/src="(assets\/app\.js\?v=\d+)"/)[1];
assert(sw.includes(`"${appPath}"`));walk(appPath);
const remaining=plan.confirmedPolarityNumbers.filter(n=>!replacements.some(q=>q.number===n));
assert.equal(remaining.length,20);
const result={date:'2026-11-30',lot:1,status:'passed',total:5250,criminalistica:500,replaced:50,otherQuestionsUnchanged:5200,
  historicalPolarityErrorsRemoved:50,knownRemainingPolarityErrors:remaining,
  correctLetterCounts:Object.fromEntries([...'ABCDE'].map(l=>[l,[...answers].filter(x=>x===l).length])),periodicMatch,longCorrect,
  offlineModuleImports:imports.length,progressVersioning:'legacy retained; revised starts unanswered; other subjects unchanged',
  sources:criminalisticaLote1Fontes,
  editorialDecisions:replacements.map(q=>{const row=authored.get(q.number);return {id:q.id,number:q.number,action:'replaced',objective:row[1],area:q.area,
    answer:q.answer,correctText:row[3],distractorReview:row[4].map(([text,reason])=>({text,reason})),reference:row[6]};}),
  limits:['Structural tests do not independently establish scientific/legal validity.','Editorial reasoning and distractor rejection are documented per question.','No claim that other Criminalistica lots are closed.']};
fs.writeFileSync('relatorios/Execucao_Criminalistica_Lote_1_2026-11-30.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,editorialDecisions:result.editorialDecisions.length},null,2));
