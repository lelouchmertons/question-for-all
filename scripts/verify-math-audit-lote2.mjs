import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { questionBank } from '../dist/assets/questions.js';

const target=[35,44,46,50,313,323,328,334,350,518,565,609,636,638,646,754,764,767,772,785,827,830,846,908,909,923,928,946,950,954];
const headFile=name=>execFileSync('git',['show',`120deb8:dist/assets/${name}`],{encoding:'utf8',maxBuffer:16*1024*1024});
const dataModule=source=>`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const baselineSource=headFile('questions.js').replace(/from\s+'\.\/(matematica-[^'?]+\.js)\?v=\d+'/g,(_,name)=>`from '${dataModule(headFile(name))}'`);
const {questionBank:before}=await import(dataModule(baselineSource));
const previous=new Map(before.questions.map(q=>[q.id,q]));
const changed=questionBank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
if(process.argv.includes('--allow-later-lots')) {
  for(const n of target) {
    const q=questionBank.questions.find(q=>q.subjectId==='matematica'&&q.number===n);
    assert.notEqual(q.stem,previous.get(q.id).stem,q.id);
  }
} else {
  assert.deepEqual(changed.map(q=>q.number).sort((a,b)=>a-b),target);
  assert(changed.every(q=>q.subjectId==='matematica'));
  for(const q of changed) {
    const old=previous.get(q.id);
    assert.equal(q.topic,old.topic,q.id);
    assert.equal(q.area,old.area,q.id);
  }
}
assert.equal(questionBank.questions.length,5250);
const math=questionBank.questions.filter(q=>q.subjectId==='matematica');
assert.equal(math.length,1000);
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
assert.deepEqual(math.map(q=>q.number),Array.from({length:1000},(_,i)=>i+1));
for(const q of questionBank.questions) {
  assert.equal(q.options.length,5,q.id);
  assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE'],q.id);
  assert.equal(new Set(q.options.map(o=>o.text)).size,5,q.id);
  assert.equal(q.options.filter(o=>o.letter===q.answer).length,1,q.id);
  assert(q.stem&&q.topic&&q.area&&q.explanation,q.id);
}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
assert.equal(new Set(math.map(q=>norm(q.stem))).size,1000);
for(const s of questionBank.subjects)assert.equal(s.count,questionBank.questions.filter(q=>q.subjectId===s.id).length);

const get=n=>math.find(q=>q.number===n);
const eq=(a,b)=>Math.abs(a-b)<1e-8;
const scalar=s=>{const [a,b]=s.replaceAll('−','-').split('/').map(Number);return b===undefined?a:a/b;};
const number=s=>Number(s.replace(/\.$/,'').replaceAll('.','').replace(',','.').replace('−','-'));
const pair=s=>s.replace(/\.$/,'').slice(1,-1).split(',').map(scalar);
const set=s=>s==='∅'?[]:s.slice(1,-1).split(',').map(scalar).sort((a,b)=>a-b);
const sameSet=(a,b)=>a.length===b.length&&a.every((x,i)=>eq(x,b[i]));
const verified=[];
function one(n,predicate) {
  const matches=get(n).options.filter(o=>predicate(o.text));
  assert.deepEqual(matches.map(o=>o.letter),[get(n).answer],`Q${n}: exactly one mathematically valid alternative`);
  verified.push(n);
}
const roots=(a,b,c)=>{const d=b*b-4*a*c;return d<0?[]:d===0?[-b/(2*a)]:[(-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a)];};
function solve(matrix,rhs) {
  const a=matrix.map((row,i)=>[...row,rhs[i]]),n=matrix.length;
  for(let c=0;c<n;c++) {
    const p=a.findIndex((row,i)=>i>=c&&Math.abs(row[c])>1e-10);
    if(p<0)return null;
    [a[c],a[p]]=[a[p],a[c]];
    const pivot=a[c][c];a[c]=a[c].map(x=>x/pivot);
    for(let r=0;r<n;r++)if(r!==c){const f=a[r][c];a[r]=a[r].map((x,j)=>x-f*a[c][j]);}
  }
  return a.map(row=>row[n]);
}
function rank(matrix) {
  const a=matrix.map(row=>[...row]);let r=0;
  for(let c=0;c<a[0].length&&r<a.length;c++) {
    const p=a.findIndex((row,i)=>i>=r&&Math.abs(row[c])>1e-9);
    if(p<0)continue;
    [a[r],a[p]]=[a[p],a[r]];
    const pivot=a[r][c];a[r]=a[r].map(x=>x/pivot);
    for(let i=r+1;i<a.length;i++){const f=a[i][c];a[i]=a[i].map((x,j)=>x-f*a[r][j]);}
    r++;
  }
  return r;
}
const determinant=a=>a.length===1?a[0][0]:a[0].reduce((sum,x,c)=>sum+(-1)**c*x*determinant(a.slice(1).map(row=>row.filter((_,j)=>j!==c))),0);
const mul=(a,b)=>a.map(row=>b[0].map((_,c)=>row.reduce((s,x,i)=>s+x*b[i][c],0)));
const matrixEq=(a,b)=>a.length===b.length&&a[0].length===b[0].length&&a.every((row,i)=>row.every((x,j)=>eq(x,b[i][j])));

// 35: enumerate all 3-member subsets of the seven people.
let commissions=0;
for(let a=0;a<7;a++)for(let b=a+1;b<7;b++)for(let c=b+1;c<7;c++) {
  const members=[a,b,c];
  if(members.filter(x=>x<3).length===1&&!(members.includes(0)&&members.includes(3)))commissions++;
}
assert.equal(commissions,15);one(35,s=>number(s)===commissions);

// 44: compute area by coordinates/shoelace, independent of the trapezoid formula.
const polygon=[[0,0],[22,0],[19,4],[3,4]];
const area=Math.abs(polygon.reduce((s,[x,y],i)=>{const [u,v]=polygon[(i+1)%polygon.length];return s+x*v-y*u;},0))/2;
assert(eq(Math.hypot(6,8),10)&&area===76);
one(44,s=>number(s.replace(' m².',''))===area);

// 46: reconstruct the final level from every proposed quantity of added water.
one(46,s=>{
  const m=s.match(/^\(?([\d.]+)π(?: ([−+]) ([\d.]+))?\)? L\.$/);
  assert(m,s);
  const liters=Number(m[1].replaceAll('.',''))*Math.PI+(m[3]?Number(m[3].replaceAll('.',''))*(m[2]==='−'?-1:1):0);
  return eq((12*Math.PI+liters/1000+1)/(4*Math.PI),4.5);
});

// 50: undo the translation and reflection to test membership in the original line.
one(50,s=>{const [x,y]=pair(s);return eq(y,x-1)&&eq(y-3,2*(-x)+2);});

// 313: subtraction of the two quadratics leaves -3x+6=0; base restrictions reject it.
const candidates=[-6/(-3)];
const admissible=candidates.filter(x=>x-1>0&&x-1!==1&&x*x-5*x+7>0&&eq(Math.log(x*x-5*x+7)/Math.log(x-1),2));
assert.deepEqual(candidates,[2]);assert.deepEqual(admissible,[]);
assert.equal(7-25/4,3/4); // global minimum of the quadratic argument is positive
one(313,s=>sameSet(set(s),admissible));

// 323: check the exact derivation in the report, and numerically distinguish all options.
const a=Math.log2(3),logValue=Math.log(12)/Math.log(6);
const formulas=new Map([['(a+2)/(a+1)',(a+2)/(a+1)],['(a+1)/(a+2)',(a+1)/(a+2)],['2a/(a+1)',2*a/(a+1)],['(a+2)/a',(a+2)/a],['a/(a+2)',a/(a+2)]]);
one(323,s=>eq(formulas.get(s),logValue));

// 328: solve for sqrt(x), keeping both admissible positive values of x.
const xValues=roots(1,-3,1).map(t=>t*t);
assert(xValues.every(x=>x>0&&eq(Math.sqrt(x)+1/Math.sqrt(x),3)));
const powerValues=xValues.map(x=>x*x+1/(x*x));
assert(powerValues.every(v=>eq(v,47)));one(328,s=>powerValues.every(v=>eq(number(s),v)));

// 334 and 350: evaluate every coordinate/parameter alternative in the constraints.
one(334,s=>{
  const m=s.match(/^k=([^ ]+) e intercepto (\([^)]*\))\.$/);assert(m,s);
  const k=scalar(m[1]),[x,y]=pair(m[2]);
  return eq(3*(-(k-1)/2),-1)&&eq((k-1)*x+2*y,6)&&y===0;
});
one(350,s=>{const [x,y]=pair(s);return eq(y,x-1)&&eq((x+2)**2+(y-1)**2,(x-4)**2+(y-5)**2);});

// 518: enumerate feasible triple-intersection counts and reconstruct all seven regions.
const venn=[];
for(let t=0;t<=30;t++) {
  const regions=[100-50-40+t,90-50-30+t,80-40-30+t,50-t,40-t,30-t,t];
  if(regions.every(n=>n>=0)&&regions.reduce((a,b)=>a+b,0)===170)venn.push(regions);
}
assert.equal(venn.length,1);
const exactlyTwo=venn[0].slice(3,6).reduce((a,b)=>a+b,0);
one(518,s=>number(s)===exactlyTwo);

// 565: solve the defining linear equations, then accumulate the actual terms.
const [first,diff]=solve([[2,12],[10,45]],[80,340]);
assert(eq(first,16)&&eq(diff,4));
let sum=0,n=0;while(sum<=1000){sum+=first+n*diff;n++;}
assert(n===20&&sum===1080&&sum-(first+(n-1)*diff)===988);
one(565,s=>number(s)===n);

// 609: enumerate numbers instead of using the authored counting formula.
let count=0;
for(let n=3001;n<=9999;n++) {
  const digits=String(n).split('');
  if(n%5===0&&new Set(digits).size===4&&digits.every(d=>'012345'.includes(d)))count++;
}
assert.equal(count,60);one(609,s=>number(s)===count);

// 636: concrete non-diagonal matrices exercise inverse, transpose and row operations.
// The general determinant proof is reviewed separately in the report.
const A=[[1,2,0],[0,1,0],[0,0,-2]],inverse=[[1,-2,0],[0,1,0],[0,0,-0.5]],B=[[3,1,0],[0,1,0],[0,0,1]];
assert.equal(determinant(A),-2);assert.equal(determinant(B),3);
assert(matrixEq(mul(A,inverse),[[1,0,0],[0,1,0],[0,0,1]]));
const transpose=B[0].map((_,i)=>B.map(row=>row[i]));
const D=mul(inverse,transpose).map(row=>row.map(x=>2*x));
[D[0],D[1]]=[D[1],D[0]];D[2]=D[2].map(x=>-3*x);
const detD=determinant(D);assert.equal(detD,-36);one(636,s=>number(s)===detD);

// 638: t=0 and t=1 suffice to verify a linear family identity for all real t.
one(638,s=>{
  const m=s.match(/^k=(−?\d+); \(x,y\)=\((\d+)([+−])(\d*)t,t\), t∈ℝ\.$/);assert(m,s);
  const k=scalar(m[1]),constant=Number(m[2]),coefficient=(m[3]==='−'?-1:1)*Number(m[4]||1);
  return eq(3-k,0)&&[0,1].every(t=>{const x=constant+coefficient*t;return eq(x+k*t,4)&&eq(2*x+(k+3)*t,k+5);});
});

// 646: finite counterexample rejects every other offered claim; associativity/nullspace
// prove necessity of the surviving claim for arbitrary A,B satisfying AB=I2.
const rectA=[[1,0,1],[0,1,1]],rectB=[[1,0],[0,1],[0,0]],BA=mul(rectB,rectA);
assert(matrixEq(mul(rectA,rectB),[[1,0],[0,1]]));
assert(matrixEq(mul(BA,BA),BA));assert.equal(determinant(BA),0);
const matrixClaims=new Map([
  ['BA é de ordem 3, (BA)²=BA e det(BA)=0.',matrixEq(mul(BA,BA),BA)&&BA.length===3&&determinant(BA)===0],
  ['BA é de ordem 2, (BA)²=BA e det(BA)=1.',BA.length===2&&determinant(BA)===1],
  ['BA é de ordem 3, BA=I₃ e det(BA)=1.',matrixEq(BA,[[1,0,0],[0,1,0],[0,0,1]])&&determinant(BA)===1],
  ['BA é de ordem 3, (BA)²=I₃ e det(BA)=−1.',matrixEq(mul(BA,BA),[[1,0,0],[0,1,0],[0,0,1]])&&determinant(BA)===-1],
  ['BA é de ordem 2, BA=I₂ e det(BA)=0.',BA.length===2&&matrixEq(BA,[[1,0],[0,1]])]
]);
one(646,s=>matrixClaims.get(s)===true);

// 754: intersect input ranges before applying the increasing calibration.
const accepted=[Math.max(18-4,(35-5)/2),Math.min(18+4,(35+5)/2)];
const displayed=accepted.map(x=>3*x-7);
one(754,s=>sameSet(s.slice(1,-1).split(',').map(Number),displayed));

// 764: solve both polynomial branches and filter by branch conditions and original equation.
const solutions=[...roots(1,-3,3).filter(x=>x>=1.5),...roots(1,1,-3).filter(x=>x<1.5)].filter(x=>eq(Math.abs(2*x-3),x*x-x));
assert.equal(solutions.length,2);one(764,s=>eq(number(s),solutions.reduce((a,b)=>a+b,0)));

// Interval and parameter checks include every relevant boundary and intervening cells.
const intervalMember=(s,x)=>s.split('∪').some(part=>{
  const m=part.match(/^([\[(])(−?\d+),(−?\d+)([\])])$/);assert(m,part);
  const lo=scalar(m[2]),hi=scalar(m[3]);return (m[1]==='['?x>=lo:x>lo)&&(m[4]===']'?x<=hi:x<hi);
});
const points=[...Array.from({length:81},(_,i)=>(i-40)/4),...[-4,-3,-2,-1,1,3,4,6].flatMap(x=>[x-1e-6,x,x+1e-6])];
one(767,s=>points.every(x=>intervalMember(s,x)===(Math.abs(x-4)+Math.abs(x+2)<=10&&Math.abs(x-1)>=2)));

const rangeCondition=(s,k)=>{
  const m=s.match(/^(−?\d+)(<|≤)k(<|≤)(−?\d+)$/);assert(m,s);
  const lo=scalar(m[1]),hi=scalar(m[4]);return (m[2]==='<'?lo<k:lo<=k)&&(m[3]==='<'?k<hi:k<=hi);
};
const ks=[-1,0,2,3,3.001,3.5,3.999,4,5,7,7.5,8,8.001,10,13.999,14,14.001,18,20,21];
one(772,s=>ks.every(k=>{const r=roots(1,-9,k);const valid=r.length===2&&r[0]>1&&r[0]<2&&r[1]>7&&r[1]<8;return rangeCondition(s,k)===valid;}));
const compare=(value,op,rhs)=>({'<':value<rhs,'>':value>rhs,'≤':value<=rhs,'≥':value>=rhs,'≠':value!==rhs})[op];
const kCondition=(s,k)=>{
  if(!s.startsWith('k'))return rangeCondition(s,k);
  const matches=[...s.matchAll(/k([<>≤≥≠])(−?\d+)/g)];assert(matches.length,s);
  return matches.every(m=>compare(k,m[1],scalar(m[2])));
};
one(785,s=>ks.every(k=>kCondition(s,k)===(Math.min(k,k-3)>0&&16-4*k>0)));

// 827, 830, 846: exhaustive finite searches, including minimality/extremal claims.
const residues=Array.from({length:65},(_,i)=>i).filter(n=>n%13===9&&n%5===2);
assert.deepEqual(residues,[22]);
const t=Array.from({length:65},(_,i)=>i).find(t=>residues.every(r=>(r+t)%65===0));
one(827,s=>number(s)===t);
const digitNumbers=[];
for(let n=1000;n<=9999;n++)if(/^4\d2\d$/.test(String(n))&&n%36===0)digitNumbers.push(n);
assert.deepEqual(digitNumbers,[4320,4428,4824]);
one(830,s=>number(s)===digitNumbers.at(-1)-digitNumbers[0]);
let least=1000;while(least%18!==0||least%24!==6)least++;
one(846,s=>number(s)===least);

// Generic complex arithmetic for 908 and 954.
const add=(z,w)=>[z[0]+w[0],z[1]+w[1]];
const times=(z,w)=>[z[0]*w[0]-z[1]*w[1],z[0]*w[1]+z[1]*w[0]];
const conjugate=z=>[z[0],-z[1]];
const scale=(z,k)=>z.map(a=>a*k);
const image=z=>add(times([1,-1],z),scale(conjugate(z),2));
const e1=image([1,0]),e2=image([0,1]);
const z=solve([[e1[0],e2[0]],[e1[1],e2[1]]],[5,1]);
assert.deepEqual(z,[3,-4]);
one(908,s=>number(s)===times(z,z)[0]);

// 909: perpendicular bisector a=4, then both circle intersections, including sign.
const real=4;
const imaginary=[1-Math.sqrt(25-real*real),1+Math.sqrt(25-real*real)].filter(b=>b<0);
assert.deepEqual(imaginary,[-2]);
assert(eq(Math.hypot(real-1,imaginary[0]-1),Math.hypot(real-7,imaginary[0]-1)));
assert(eq(Math.hypot(real,imaginary[0]-1),5));
one(909,s=>number(s)===real*real+imaginary[0]**2);

// 923: solve the price system; discount only the variable charge.
const [fixed,unit]=solve([[1,8],[1,13]],[184,274]);
const price=fixed+18*unit*0.9;
one(923,s=>eq(number(s.replace('R$ ','')),price));

// 928: check positivity and uniqueness independently at singularities and both sides.
one(928,s=>[-3,-1,0,0.001,1,1.999,2,2.001,3,5].every(k=>{
  const answer=solve([[k-1,1],[1,k-1]],[2,2]);
  return kCondition(s,k)===(answer!==null&&answer.every(v=>v>0));
}));

// 946: compare coefficient and augmented ranks at all possible determinant zeros.
const impossible=[];
for(const k of [-3,-2,-1,0,1,2,3]) {
  const matrix=[[k,1,0],[1,k,0],[0,0,k-2]],rhs=[1,1,0];
  if(rank(matrix)<rank(matrix.map((row,i)=>[...row,rhs[i]])))impossible.push(k);
}
assert.deepEqual(impossible,[-1]);one(946,s=>sameSet(set(s),impossible));

// 950: solve the full matrix system by elimination, not back-substitution from the text.
const k=12/(2*(-3)),triangular=[[2,1,0],[0,k,1],[0,0,-3]];
assert.equal(determinant(triangular),12);
const xyz=solve(triangular,[7,4,-6]);
assert.deepEqual(xyz,[4,-1,2]);one(950,s=>number(s)===xyz.reduce((a,b)=>a+b,0));

// 954: repeated multiplication and division rather than memorized cycle results.
const power=(z,n)=>Array.from({length:n}).reduce(acc=>times(acc,z),[1,0]);
const quotient=(z,w)=>scale(times(z,conjugate(w)),1/(w[0]**2+w[1]**2));
const w=quotient(power([1,1],10),power([1,-1],6));
assert.deepEqual(w,[4,0]);
one(954,s=>s.endsWith('i')?eq(w[0],0)&&eq(scalar(s.slice(0,-1)),w[1]):eq(scalar(s),w[0])&&eq(w[1],0));

assert.deepEqual(verified.sort((a,b)=>a-b),target);
let numericalChecks=0;
for(const file of fs.readdirSync('dist/assets').filter(f=>/^matematica-\d+-\d+\.js$/.test(f))) {
  const m=await import(`../dist/assets/${file}`);
  for(const rows of Object.values(m))for(const row of rows)if(typeof row[4]==='function') {
    assert(eq(row[4](),row[5]),file+': '+row[0]);numericalChecks++;
  }
}
const source=fs.readFileSync('dist/assets/questions.js','utf8'),sw=fs.readFileSync('dist/sw.js','utf8');
for(const [,url]of source.matchAll(/from '\.\/(matematica-[^']+)'/g)) {
  assert(fs.existsSync(`dist/assets/${url.split('?')[0]}`));assert(sw.includes(`"assets/${url}"`),url);
}
const app=fs.readFileSync('dist/assets/app.js','utf8'),html=fs.readFileSync('dist/index.html','utf8');
const questionsUrl=app.match(/from "\.\/(questions\.js\?v=\d+)"/)[1];
const appUrl=html.match(/src="(assets\/app\.js\?v=\d+)"/)[1];
assert(sw.includes(`assets/${questionsUrl}`));assert(sw.includes(appUrl));
console.log(JSON.stringify({status:'passed',changedSinceBaseline:changed.length,verified:verified.length,mathematics:math.length,total:questionBank.questions.length,numericalChecks},null,2));
