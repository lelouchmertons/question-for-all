import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { questionBank } from '../dist/assets/questions.js';
import { mathAnswerOrder, orderMathAlternatives } from '../dist/assets/matematica-ordem-alternativas.js';
import { loadBaseline, buildOrder, moduleSource, isOrderedNumeric } from './build-math-answer-order.mjs';

const baseline=await loadBaseline(),before=new Map(baseline.questions.map(q=>[q.id,q]));
const math=questionBank.questions.filter(q=>q.subjectId==='matematica');
const finalCorrections=process.argv.includes('--allow-final-corrections');
const finalReplacements=new Set(finalCorrections?[714,741,901]:[]);
assert.equal(math.length,1000);assert.equal(questionBank.questions.length,5250);
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
assert.deepEqual(math.map(q=>q.number),Array.from({length:1000},(_,i)=>i+1));
const metadata=new Map([
  [562,['Aritmética modular','Números inteiros e divisibilidade']],
  [596,['Conjuntos - inclusão e exclusão','Teoria de conjuntos']],
  [597,['Conjuntos - divisibilidade','Teoria de conjuntos']],
  [600,['Mínimo múltiplo comum','Números inteiros e divisibilidade']],
  [638,['Sistemas lineares','Matrizes e sistemas']],
  [654,['Semelhança de triângulos','Geometria plana']],
  [663,['Trigonometria - áreas e perímetros','Trigonometria e triângulos']],
  [668,['Relações trigonométricas','Trigonometria e triângulos']],
  [674,['Relações trigonométricas','Trigonometria e triângulos']],
  [692,['Trigonometria - cordas e circunferências','Trigonometria e triângulos']],
  [696,['Trigonometria - áreas e perímetros','Trigonometria e triângulos']],
  [830,['Divisibilidade e divisores','Números inteiros e divisibilidade']]
]);
if(finalCorrections)metadata.set(901,['Tipos de conjuntos e conjuntos numéricos','Teoria de conjuntos']);
const answerText=q=>q.options.find(o=>o.letter===q.answer).text;
let orderChanged=0,letterChanged=0,orderedPreserved=0;
const metadataChanged=[],explanationsChanged=[];
for(const q of questionBank.questions) {
  const old=before.get(q.id);assert(old,q.id);
  if(q.subjectId!=='matematica') {assert.deepEqual(q,old,q.id);continue;}
  if(!finalReplacements.has(q.number))assert.equal(q.stem,old.stem,q.id);
  assert.equal(q.options.length,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE'],q.id);
  assert.equal(new Set(q.options.map(o=>o.text)).size,5,q.id);
  if(!finalReplacements.has(q.number)) {
    assert.deepEqual(q.options.map(o=>o.text).sort(),old.options.map(o=>o.text).sort(),q.id);
    assert.equal(answerText(q),answerText(old),q.id);
  }
  if(q.explanation!==old.explanation)explanationsChanged.push(q.number);
  if(q.topic!==old.topic||q.area!==old.area) {
    metadataChanged.push(q.number);assert.deepEqual([q.topic,q.area],metadata.get(q.number),q.id);
  }
  if(mathAnswerOrder.slice((q.number-1)*5,q.number*5)!=='01234')orderChanged++;
  if(q.answer!==old.answer)letterChanged++;
  if(isOrderedNumeric(old)) {
    assert.deepEqual(q.options,old.options,q.id);
    assert.equal(q.answer,old.answer,q.id);orderedPreserved++;
  }
  const snapshot=structuredClone(old);
  if(!finalReplacements.has(q.number))assert.deepEqual(orderMathAlternatives(old).options,q.options,q.id);
  assert.deepEqual(old,snapshot,`${q.id} mutated the source`);
}
assert.deepEqual(metadataChanged,[...metadata.keys()]);
assert.deepEqual(explanationsChanged,finalCorrections?[714,741,849,870,901]:[870]);
const q870=math.find(q=>q.number===870);
assert.equal(q870.explanation,'Para cada elemento de A, o pertencimento ao conjunto C é excluído. A disjunção B∨C exige B. A conclusão permanece válida mesmo se A for vazio.');
assert.equal(answerText(q870),'Todo A é B.');
assert.equal(orderChanged,864);assert.equal(orderedPreserved,132);
for(const s of questionBank.subjects)assert.equal(s.count,questionBank.questions.filter(q=>q.subjectId===s.id).length);

// Static artifact must reproduce byte for byte from the recorded baseline/seed.
const generated=buildOrder(baseline);
assert.equal(mathAnswerOrder.length,5000);
assert.equal(mathAnswerOrder,generated.join(''));
assert.equal(fs.readFileSync('dist/assets/matematica-ordem-alternativas.js','utf8').replaceAll('\r\n','\n'),moduleSource(generated));
for(let n=0;n<1000;n++)assert.deepEqual([...mathAnswerOrder.slice(n*5,n*5+5)].sort(),[...'01234']);
assert(!/Math\.random|crypto\.|createHash/.test(fs.readFileSync('dist/assets/matematica-ordem-alternativas.js','utf8')));
const fresh=(await import('../dist/assets/questions.js?repeat-validation=1')).questionBank;
assert.deepEqual(fresh.questions,questionBank.questions);

const answers=math.map(q=>q.answer).join('');
const distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,[...answers].filter(x=>x===l).length]));
assert.deepEqual(distribution,{A:200,B:207,C:226,D:189,E:178});
// Broad statistical guardrails, not exact per-letter or per-block quotas.
assert(Object.values(distribution).every(n=>n>=160&&n<=240));
let run=1,maxRun=1;
for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}
assert(maxRun<=6);
const alignedBlocks=Array.from({length:20},(_,i)=>answers.slice(i*50,i*50+50));
assert.equal(new Set(alignedBlocks).size,20);
const slidingBlocks=Array.from({length:951},(_,i)=>answers.slice(i,i+50));
assert.equal(new Set(slidingBlocks).size,951);
const periodicMatches=Object.fromEntries([5,10,25,50,100,150].map(lag=>{
  const rate=[...answers.slice(lag)].filter((a,i)=>a===answers[i]).length/(answers.length-lag);
  assert(rate<0.35,`period ${lag}`);return [lag,Number(rate.toFixed(4))];
}));

// Local statistics/history records are not reset or reinterpreted by this release.
const app=fs.readFileSync('dist/assets/app.js','utf8');
const priorApp=execFileSync('git',['show','c9a6374:dist/assets/app.js'],{encoding:'utf8'});
const stripBankVersion=s=>s.replace(/questions\.js\?v=\d+/g,'questions.js?v=VERSION').replaceAll('\r\n','\n');
assert.equal(stripBankVersion(app),stripBankVersion(priorApp));

const source=fs.readFileSync('dist/assets/questions.js','utf8'),sw=fs.readFileSync('dist/sw.js','utf8');
for(const [,url]of source.matchAll(/from '\.\/(matematica-[^']+)'/g)) {
  assert(fs.existsSync(`dist/assets/${url.split('?')[0]}`));assert(sw.includes(`"assets/${url}"`),url);
}
const questionsUrl=app.match(/from "\.\/(questions\.js\?v=\d+)"/)[1];
const appUrl=fs.readFileSync('dist/index.html','utf8').match(/src="(assets\/app\.js\?v=\d+)"/)[1];
assert(sw.includes(`assets/${questionsUrl}`));assert(sw.includes(appUrl));
assert(sw.includes('assets/matematica-ordem-alternativas.js?v=1'));
assert(sw.includes('assets/matematica-851-900.js?v=3'));
console.log(JSON.stringify({status:'passed',mathematics:math.length,otherSubjectsPreserved:4250,orderChanged,letterChanged,orderedPreserved,metadataChanged,explanationsChanged,distribution,maxRun,uniqueAlignedBlocks:new Set(alignedBlocks).size,periodicMatches},null,2));
