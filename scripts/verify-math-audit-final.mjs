import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { questionBank } from '../dist/assets/questions.js';
import { scalarOption } from './build-math-answer-order.mjs';

const file=name=>execFileSync('git',['show',`5ea5ffb:dist/assets/${name}`],{encoding:'utf8',maxBuffer:16*1024*1024});
const data=s=>`data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const baselineSource=file('questions.js').replace(/from\s+'\.\/(matematica-[^'?]+\.js)\?v=\d+'/g,(_,name)=>`from '${data(file(name))}'`);
const previous=(await import(data(baselineSource))).questionBank;
const old=new Map(previous.questions.map(q=>[q.id,q]));
const changed=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(old.get(q.id)));
assert.deepEqual(changed.map(q=>q.number),[714,741,849,901]);
const math=questionBank.questions.filter(q=>q.subjectId==='matematica'),lookup=new Map(math.map(q=>[q.number,q]));
assert.equal(math.length,1000);assert.equal(questionBank.questions.length,5250);
const correct=n=>lookup.get(n).options.find(o=>o.letter===lookup.get(n).answer).text;
const eq=(a,b)=>Math.abs(a-b)<1e-7;
for(const q of changed) {
  const prior=old.get(q.id);assert.equal(q.id,prior.id);assert.equal(q.subjectId,prior.subjectId);
  if(q.number===849) {
    assert.deepEqual({...q,explanation:prior.explanation},prior);
    assert(!q.explanation.includes('respectivamente'));
  }else {
    assert.notEqual(q.stem,prior.stem);
    if(q.number!==901)assert.deepEqual([q.topic,q.area],[prior.topic,prior.area]);
  }
}
for(const q of questionBank.questions) {
  assert(q.stem&&q.explanation&&q.topic&&q.area,q.id);
  assert.equal(q.options.length,5,q.id);assert.equal(new Set(q.options.map(o=>o.text)).size,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE'],q.id);
  assert.equal(q.options.filter(o=>o.letter===q.answer).length,1,q.id);
  if(q.subjectId!=='matematica')assert.deepEqual(q,old.get(q.id));
}
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
assert.deepEqual(math.map(q=>q.number),Array.from({length:1000},(_,i)=>i+1));
assert.equal(new Set(math.map(q=>q.stem.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim())).size,1000);
assert.deepEqual(math.filter(q=>/(questão|item|exercício) anterior|dados anteriores|texto anterior/.test(q.stem)).map(q=>q.number),[]);
for(const s of questionBank.subjects)assert.equal(s.count,questionBank.questions.filter(q=>q.subjectId===s.id).length);

// A small truth-table interpreter, independent of answer letters and stored explanations.
function evaluate(text,model) {
  const tokens=text.replace(/\s|\.$/g,'').split('');let i=0;
  function atom(){if(tokens[i]==='¬'){i++;return !atom();}if(tokens[i]==='('){i++;const v=iff();assert.equal(tokens[i++],')',text);return v;}const name=tokens[i++];assert(name in model,text);return model[name];}
  function and(){let v=atom();while(tokens[i]==='∧'){i++;const r=atom();v=v&&r;}return v;}
  function or(){let v=and();while(tokens[i]==='∨'){i++;const r=and();v=v||r;}return v;}
  function imp(){const v=or();if(tokens[i]==='→'){i++;const r=imp();return !v||r;}return v;}
  function iff(){let v=imp();while(tokens[i]==='↔'){i++;const r=imp();v=v===r;}return v;}
  const value=iff();assert.equal(i,tokens.length,text);return Boolean(value);
}
const models=Array.from({length:32},(_,bits)=>Object.fromEntries([...'pqrst'].map((v,i)=>[v,Boolean(bits&(1<<i))])));
const select=(n,valid)=>assert.deepEqual(lookup.get(n).options.filter(o=>valid(o.text)).map(o=>o.letter),[lookup.get(n).answer],`Q${n}`);
const sameFormula=(a,b)=>models.every(m=>evaluate(a,m)===evaluate(b,m));
const equivalences=new Map([[715,'¬(p→q)'],[716,'(p→q)∧(p→r)'],[717,'(p∨q)→r'],[727,'(p∧q)∨(p∧¬q)'],[728,'(p∨q)∧(p∨¬q)'],[733,'(p→q)∧(q→p)']]);
for(const [n,formula]of equivalences)select(n,text=>sameFormula(text,formula));
const consequences=new Map([[714,'(p↔(q∨r))∧(q→s)∧(r→t)∧¬s∧¬t'],[720,'(p↔q)∧(q↔r)'],[725,'(p∨q)∧(¬p∨r)'],[736,'(p→q)∧(r→¬q)'],[740,'(p∨q)∧¬(p∧q)']]);
for(const [n,premises]of consequences) {
  const possible=models.filter(m=>evaluate(premises,m));assert(possible.length>0);
  select(n,text=>possible.every(m=>evaluate(text,m)));
}
for(const [n,formula]of [[718,'(p∧q)→p'],[719,'(p∨q)∧¬p∧¬q']]) {
  select(n,text=>text==='Tautologia.'?models.every(m=>evaluate(formula,m)):text==='Contradição.'?models.every(m=>!evaluate(formula,m)):sameFormula(formula,text.replace(/^Equivalente a /,'').replace(/\.$/,'')));
}
for(const [n,formula,variables,want]of [[712,'p↔q',4,false],[729,'(p∧q)∨r',3,false],[730,'p→(q∨r)',3,false],[739,'(p↔q)∧¬r',3,true]]) {
  const unique=models.slice(0,2**variables);const count=unique.filter(m=>evaluate(formula,m)===want).length;
  select(n,text=>Number(text)===count);
}
select(713,text=>Number(text)===models.slice(0,8).filter(m=>[m.p,m.q,m.r].filter(Boolean).length===2).length);

// New Q741: compare each formal negation on all 64 two-by-two predicate models.
const vectors=new Map(lookup.get(741).options.map(o=>[o.text,[]])),expected=[];
for(let bits=0;bits<64;bits++) {
  const P=[Boolean(bits&1),Boolean(bits&2)];
  const R=[[Boolean(bits&4),Boolean(bits&8)],[Boolean(bits&16),Boolean(bits&32)]];
  expected.push(!P.every((p,x)=>!p||R[x].some(Boolean)));
  const values=new Map([
    ['∃x[P(x)∧∀y¬R(x,y)]',P.some((p,x)=>p&&R[x].every(r=>!r))],
    ['∀x[P(x)∧∀y¬R(x,y)]',P.every((p,x)=>p&&R[x].every(r=>!r))],
    ['∃x[¬P(x)∧∀yR(x,y)]',P.some((p,x)=>!p&&R[x].every(Boolean))],
    ['∃x[P(x)∧∃y¬R(x,y)]',P.some((p,x)=>p&&R[x].some(r=>!r))],
    ['∀x[P(x)→∀y¬R(x,y)]',P.every((p,x)=>!p||R[x].every(r=>!r))]
  ]);
  for(const [text,v]of values)vectors.get(text).push(v);
}
select(741,text=>vectors.get(text).every((v,i)=>v===expected[i]));

// New Q901: two real roots, no rational root (irrationality of sqrt(2)), one
// nonnegative root, and an injective infinite family 1/n in (0,1)∩Q.
assert(eq(Math.sqrt(2)**2,2)&&eq((-Math.sqrt(2))**2,2));
const fractions=Array.from({length:99},(_,i)=>1/(i+2));
assert(fractions.every(x=>x>0&&x<1));assert.equal(new Set(fractions).size,99);
assert.equal(correct(901),'A tem dois elementos, B é vazio, C é unitário e D é infinito.');
assert.deepEqual([lookup.get(901).topic,lookup.get(901).area],['Tipos de conjuntos e conjuntos numéricos','Teoria de conjuntos']);

// Finite-universe predicate calculations: independent counts of the four regions.
const predicateCounts=new Map([[881,140-(80+65-30)],[882,40-15],[883,10+40],[884,120-70+25],[885,60-18],[886,80-(90-25)],[887,70-12-8],[888,(60-35)+(50-35)],[889,85-50],[890,80-30-20]]);
for(const [n,value]of predicateCounts)select(n,text=>Number(text)===value);

// All 900 module rows are tied to the actual loaded stem and correct option.
// Some scalar checks compute an intermediate quantity; those are reviewed below.
const intermediate=new Set([221,239,253,291,552,556,568,579,632]);
let rowsBound=0,embedded=0,directAnswerBindings=0;const additionalReview=[];
for(const filename of fs.readdirSync('dist/assets').filter(f=>/^matematica-\d+-\d+\.js$/.test(f))) {
  const start=Number(filename.match(/\d+/)[0]),module=await import(`../dist/assets/${filename}`);
  for(const rows of Object.values(module))for(const [index,row]of rows.entries()) {
    const number=start+index,q=lookup.get(number);assert.equal(q.stem,row[0],`stem ${number}`);assert.equal(correct(number),row[1],`answer ${number}`);rowsBound++;
    if(typeof row[4]!=='function')continue;
    embedded++;assert(eq(row[4](),row[5]),`embedded ${number}`);
    const scalar=scalarOption(row[1]);
    if(scalar&&!intermediate.has(number)) {
      assert(eq(scalar.value,row[5])||(scalar.unit==='%'&&eq(scalar.value/100,row[5])),`answer binding ${number}`);directAnswerBindings++;
    }else additionalReview.push(number);
  }
}
assert.equal(rowsBound,900);assert.equal(embedded,617);
// Explicit checks of the nine scalar intermediates, instead of confusing them
// with the final answer. Other compound/time/formula answers remain reported.
const intermediateAnswers=new Map([
  [221,Array.from({length:10},(_,i)=>24+3*i).reduce((a,b)=>a+b,0)===375?10:NaN],
  [239,3*3-3-6===0?3:NaN],
  [253,(4+2)**2-36===0&&(4+2)/2>0?4:NaN],
  [291,2*(12-4)*(12+4-4)===192?12:NaN],
  [552,9*(2*9+5)>200&&8*(2*8+5)<=200?9:NaN],
  [556,Array.from({length:15},(_,i)=>120+20*i).reduce((a,b)=>a+b,0)===3900?15:NaN],
  [568,3*(2**9-1)>1000&&3*(2**8-1)<=1000?9:NaN],
  [579,Array.from({length:4}).reduce(v=>2*v+3,1)===61?5:NaN],
  [632,2*2+2-6===0?2:NaN]
]);
for(const [n,value]of intermediateAnswers){const parsed=scalarOption(correct(n));assert(parsed&&eq(parsed.value,value),`intermediate ${n}`);}

const coverage=JSON.parse(fs.readFileSync('relatorios/Matriz_Cobertura_Matematica_Auditoria_Final_2026-11-30.json','utf8'));
for(const row of coverage.coverage){assert(row.examples.length>=2,row.topic);for(const n of row.examples)assert(lookup.has(n),`${row.topic}: ${n}`);}
const areaCounts=Object.fromEntries([...new Set(math.map(q=>q.area))].sort().map(area=>[area,math.filter(q=>q.area===area).length]));
assert.equal(Object.values(areaCounts).reduce((a,b)=>a+b,0),1000);
const sw=fs.readFileSync('dist/sw.js','utf8'),source=fs.readFileSync('dist/assets/questions.js','utf8');
for(const [,url]of source.matchAll(/from '\.\/(matematica-[^']+)'/g)){assert(fs.existsSync(`dist/assets/${url.split('?')[0]}`));assert(sw.includes(`"assets/${url}"`));}
assert(sw.includes('caderno330-v281')&&sw.includes('assets/questions.js?v=257')&&sw.includes('assets/app.js?v=266'));
console.log(JSON.stringify({status:'passed',scopeChanges:changed.map(q=>q.number),mathematics:1000,total:5250,moduleRowsBound:rowsBound,embeddedChecks:embedded,directAnswerBindings,intermediateAnswersReviewed:intermediateAnswers.size,compoundOrIntermediateChecks:additionalReview,coverageRows:coverage.coverage.length,peritoRows:coverage.coverage.filter(r=>r.source==='perito').length,areaCounts},null,2));
