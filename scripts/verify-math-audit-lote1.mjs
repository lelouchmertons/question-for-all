import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { questionBank } from '../dist/assets/questions.js';

// Regression checks plus independent computations for the edited questions.
// Infinite-domain claims also require the proofs recorded in the editorial report.
const baselineRef = '42f7969';
const target = [17,26,38,40,322,338,341,356,400,433,711,849,893];
const headFile = name => execFileSync('git', ['show', `${baselineRef}:dist/assets/${name}`], { encoding:'utf8', maxBuffer:16*1024*1024 });
const dataModule = source => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const baselineSource = headFile('questions.js').replace(/from\s+'\.\/(matematica-[^'?]+\.js)\?v=\d+'/g,
  (_, name) => `from '${dataModule(headFile(name))}'`);
const { questionBank: before } = await import(dataModule(baselineSource));
const previous = new Map(before.questions.map(q => [q.id,q]));
const changed = questionBank.questions.filter(q => JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
if (process.argv.includes('--allow-later-lots')) {
  assert.deepEqual(changed.filter(q=>q.subjectId==='matematica'&&target.includes(q.number)).map(q=>q.number).sort((a,b)=>a-b),target);
} else {
  assert.deepEqual(changed.map(q=>q.number).sort((a,b)=>a-b), target);
  assert(changed.every(q=>q.subjectId==='matematica'));
}
assert.equal(questionBank.questions.length,5250);
const math = questionBank.questions.filter(q=>q.subjectId==='matematica');
assert.equal(math.length,1000);
assert.deepEqual(math.map(q=>q.number),Array.from({length:1000},(_,i)=>i+1));
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
for (const q of questionBank.questions) {
  assert.equal(q.options.length,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE'],q.id);
  assert.equal(new Set(q.options.map(o=>o.text)).size,5,q.id);
  assert.equal(q.options.filter(o=>o.letter===q.answer).length,1,q.id);
  assert(q.stem && q.explanation && q.topic && q.area,q.id);
}
for(const subject of questionBank.subjects) {
  assert.equal(subject.count,questionBank.questions.filter(q=>q.subjectId===subject.id).length);
}
const get = n => math.find(q=>q.number===n);
const correct = n => get(n).options.find(o=>o.letter===get(n).answer).text;
const close = (a,b) => assert(Math.abs(a-b)<1e-9,`${a} ≠ ${b}`);

// Q17: evaluate the four rational alternatives and simplify the irrational one.
close(Math.sqrt(27)/Math.sqrt(3),3);
close(Math.sqrt(50)-5*Math.sqrt(2),0);
close(Math.sqrt(5)**2-3,2);
close(Math.sqrt(48)/Math.sqrt(3),4);
close(Math.sqrt(18)-Math.sqrt(8),Math.sqrt(2));
assert.equal(correct(17),'√18 − √8.');
assert(!get(17).explanation.includes('respectivamente'));

// Q26: sum each month's non-capitalized interest rather than copying the formula.
const principalByMonth = [...Array(4).fill(8000),...Array(6).fill(6000)];
const total = 6000 + principalByMonth.reduce((sum,p)=>sum+p*0.015,0);
assert.equal(total,7020);
assert.equal(correct(26),'R$ 7.020,00.');
assert.equal(new Set(get(26).options.map(o=>o.text)).size,5);

// Q38: enumerate every interpretation satisfying both premises.
const models=[];
for(const L of [false,true]) for(const A of [false,true]) if((!L||A)&&!A) models.push({L,A});
assert.deepEqual(models,[{L:false,A:false}]);
assert.equal(correct(38),'o lote não foi liberado.');

// Q40: test all five offered schedules against all three constraints.
const validSchedule = text => {
  const names = text.replace(/\.$/,'').split(', ');
  return names.indexOf('P')<names.indexOf('R') && names.indexOf('Q')===names.indexOf('S')+1 && names.at(-1)==='T';
};
assert.deepEqual(get(40).options.filter(o=>validSchedule(o.text)).map(o=>o.letter),[get(40).answer]);
assert(!/Em [A-E],/.test(get(40).explanation));

// Q322: finite-domain existential quantification; x stays free.
const D=[1,2,3];
assert.deepEqual(D.filter(x=>D.some(y=>2*x+y===7)),[2,3]);
assert.equal(correct(322),'É aberta em x, com conjunto-verdade {2,3}.');

// Q338: algebraically x+y≥x iff y≥0. Check boundary and both signs.
for(let y=-20;y<=20;y++) for(let x=-20;x<=20;x++) assert.equal(x+y>=x,y>=0);
assert.equal(correct(338),'É aberta em y e verdadeira exatamente quando y≥0.');

// Q341: a counterexample refutes I; y=0 and y=1 impose incompatible x in II.
assert.equal((1-0)/2,0.5);
assert(!Number.isInteger((1-0)/2));
assert.notEqual(1-2*0,1-2*1);
assert.equal(correct(341),'I e II são fechadas e ambas são falsas.');

// Q356: the product is nonpositive exactly between its roots; x=6 refutes II.
for(let x=-10;x<=10;x+=0.25) assert.equal((x-2)*(x-5)<=0,x>=2&&x<=5);
assert(6>=2 && (6-2)*(6-5)>0);
assert.equal(correct(356),'Ambas são fechadas; I é verdadeira e II é falsa.');

// Q400: evaluate all five candidate classification rules against all eight cases.
const divisors = n => Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
const prime = n => n>=2 && divisors(n).length===2;
const primeDivisors = n => divisors(n).filter(prime);
const accepted=[6,10,14,15],rejected=[4,8,9,12];
const rules=new Map([
  ['Ser produto de dois números primos distintos.',n=>primeDivisors(n).some(p=>prime(n/p)&&p!==n/p)],
  ['Possuir exatamente quatro divisores positivos.',n=>divisors(n).length===4],
  ['Possuir exatamente dois divisores primos distintos.',n=>primeDivisors(n).length===2],
  ['Ser composto e não ser um quadrado perfeito.',n=>!prime(n)&&!Number.isInteger(Math.sqrt(n))],
  ['Ter todos os divisores primos menores que sete.',n=>primeDivisors(n).every(p=>p<7)]
]);
const consistentRules=get(400).options.filter(o=>accepted.every(rules.get(o.text))&&rejected.every(n=>!rules.get(o.text)(n)));
assert.deepEqual(consistentRules.map(o=>o.letter),[get(400).answer]);

// Q433: perpendicular bisected diagonals give equal sides; unequal lengths exclude squares.
// General proof: the four squared sides all equal a²+b² for semidiagonals a,b>0.
for(const [a,b] of [[1,2],[3,5],[2,7]]) {
  const vertices=[[a,0],[0,b],[-a,0],[0,-b]];
  const sides=vertices.map(([x,y],i)=>{const [u,v]=vertices[(i+1)%4];return (x-u)**2+(y-v)**2;});
  assert(sides.every(s=>s===a*a+b*b));
  assert.notEqual(2*a,2*b);
}
assert.equal(correct(433),'Ser um losango que não é quadrado.');

// Q711: evaluate both criteria for every offered pair.
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fails=get(711).options.filter(o=>{
  const [a,b]=o.text.match(/\d+/g).map(Number);
  return !(gcd(a,b)===1&&Number.isInteger(Math.sqrt(a+b)));
});
assert.deepEqual(fails.map(o=>o.letter),[get(711).answer]);

// Q849: exact polynomial identities, not only samples of real inputs.
const multiply=(a,b)=>{const out=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>out[i+j]+=x*y));return out;};
const eqPoly=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)===(b[i]||0)).every(Boolean);
const rationalForms=new Map([
  ['(x²+4x+4)/(x+2)',[[4,4,1],[2,1]]],
  ['(x³+2x²)/x²',[[0,0,2,1],[0,0,1]]],
  ['(x³−4x)/(x²−2x)',[[0,-4,0,1],[0,-2,1]]],
  ['(x³+8)/(x²−2x+4)',[[8,0,0,1],[4,-2,1]]],
  ['(x³−8)/(x²−4)',[[-8,0,0,1],[-4,0,1]]]
]);
const nonEquivalent=get(849).options.filter(o=>{const [n,d]=rationalForms.get(o.text);return !eqPoly(n,multiply([2,1],d));});
assert.deepEqual(nonEquivalent.map(o=>o.letter),[get(849).answer]);

// Q893: test all five compound descriptions in the stated finite relation.
const relation=[[true,false],[false,true]];
const eachSome=relation.every(row=>row.some(Boolean));
const common=[0,1].some(s=>relation.every(row=>row[s]));
const personAll=relation.some(row=>row.every(Boolean));
const eachAll=relation.every(row=>row.every(Boolean));
const unserved=[0,1].some(s=>relation.every(row=>!row[s]));
assert.deepEqual([eachSome&&!common,eachSome&&common,personAll&&eachSome,eachAll&&eachSome,unserved&&eachSome],[true,false,false,false,false]);
assert.equal(correct(893),'Cada pessoa atende algum setor, e nenhum setor é atendido por ambas.');

// Explicit areas used by home and simulation filters, with the intended 4/2/2 split.
for(const [area,count] of [['Sentenças abertas e fechadas',4],['Formação de conceitos',2],['Discriminação de elementos',2]]) {
  assert.equal(math.filter(q=>q.area===area).length,count);
}
// Retain substantive coverage of each removed mathematical topic.
for(const area of ['Geometria analítica','Geometria plana','Geometria espacial e medidas','Números inteiros e divisibilidade']) {
  assert(math.filter(q=>q.area===area).length>=10,area);
}
const normalized = math.map(q=>q.stem.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim());
assert.equal(new Set(normalized).size,1000);

// Surviving embedded numerical checks and versioned offline module references.
let numericalChecks=0;
for(const file of fs.readdirSync('dist/assets').filter(f=>/^matematica-\d+-\d+\.js$/.test(f))) {
  const module=await import(`../dist/assets/${file}`);
  for(const rows of Object.values(module)) for(const row of rows) if(typeof row[4]==='function') {
    const result=row[4]();
    assert(Number.isFinite(result));
    close(result,row[5]); numericalChecks++;
  }
}
const sw=fs.readFileSync('dist/sw.js','utf8');
const source=fs.readFileSync('dist/assets/questions.js','utf8');
for(const [,url] of source.matchAll(/from '\.\/(matematica-[^']+)'/g)) {
  assert(fs.existsSync(`dist/assets/${url.split('?')[0]}`));
  assert(sw.includes(`"assets/${url}"`),url);
}
const app=fs.readFileSync('dist/assets/app.js','utf8');
const html=fs.readFileSync('dist/index.html','utf8');
const questionsUrl=app.match(/from "\.\/(questions\.js\?v=\d+)"/)[1];
const appUrl=html.match(/src="(assets\/app\.js\?v=\d+)"/)[1];
assert(sw.includes(`assets/${questionsUrl}`));
assert(sw.includes(appUrl));
console.log(JSON.stringify({status:'passed',targetVerified:target.length,changedSinceBaseline:changed.length,mathematics:math.length,total:questionBank.questions.length,numericalChecks,coverage:{sentences:4,concepts:2,discrimination:2}},null,2));
