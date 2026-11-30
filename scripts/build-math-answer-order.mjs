import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

// Offline generation only. The browser receives a committed, fixed permutation.
export const baselineRef='c9a6374';
export const seed='QuestionForAll|auditoria-matematica|2026-11-30|v1';
const file=name=>execFileSync('git',['show',`${baselineRef}:dist/assets/${name}`],{encoding:'utf8',maxBuffer:16*1024*1024});
const data=source=>`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
export async function loadBaseline() {
  const source=file('questions.js').replace(/from\s+'\.\/(matematica-[^'?]+\.js)\?v=\d+'/g,(_,name)=>`from '${data(file(name))}'`);
  return (await import(data(source))).questionBank;
}
export function scalarOption(text) {
  const normalized=text.trim().replace(/\.$/,'').replaceAll('−','-');
  const match=normalized.match(/^(R\$\s*)?([+-]?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?)(?:\/(\d+))?\s*(.*)$/);
  if(!match)return null;
  const suffix=match[4];
  if(!['','%','m','m²','m³','cm','cm²','cm³','km','L','mL','min','h','dias','reais'].includes(suffix))return null;
  const value=Number(match[2].replaceAll('.','').replace(',','.'))/(match[3]?Number(match[3]):1);
  if(!Number.isFinite(value))return null;
  return {value,unit:(match[1]?'R$':'')+suffix};
}
export function isOrderedNumeric(q) {
  const values=q.options.map(o=>scalarOption(o.text));
  if(values.some(v=>v===null)||!values.every(v=>v.unit===values[0].unit))return false;
  return values.slice(1).every((v,i)=>v.value>values[i].value)||values.slice(1).every((v,i)=>v.value<values[i].value);
}
export function buildOrder(bank) {
  const math=bank.questions.filter(q=>q.subjectId==='matematica').sort((a,b)=>a.number-b.number);
  const fixed=math.filter(isOrderedNumeric);
  // Preserve readable numeric lists without carrying their concentration in C
  // into the whole bank. These are probabilities, not exact quotas or cycles.
  const weights=[...'ABCDE'].map(letter=>Math.max(1,math.length/5-fixed.filter(q=>q.answer===letter).length));
  const totalWeight=weights.reduce((sum,w)=>sum+w,0);
  const hash=text=>createHash('sha256').update(text).digest('hex');
  return math.map(q=>{
    if(isOrderedNumeric(q))return '01234';
    const correctIndex=q.options.findIndex(o=>o.letter===q.answer);
    const draw=parseInt(hash(`${seed}|${q.id}|position`).slice(0,13),16)/2**52*totalWeight;
    let cumulative=0;
    const position=weights.findIndex(weight=>{cumulative+=weight;return draw<cumulative;});
    const order=q.options.map((o,i)=>({i,key:hash(`${seed}|${q.id}|distractor|${i}|${o.text}`)}))
      .filter(o=>o.i!==correctIndex).sort((a,b)=>a.key.localeCompare(b.key)).map(o=>o.i);
    order.splice(position,0,correctIndex);
    return order.join('');
  });
}
export function moduleSource(orders) {
  const chunks=Array.from({length:Math.ceil(orders.length/10)},(_,i)=>`  '${orders.slice(i*10,i*10+10).join('')}'`);
  return `// Generated offline by scripts/build-math-answer-order.mjs from ${baselineRef}.\n// Each five-character group maps the original option indices to their fixed order.\n// Existing monotonic numeric lists are preserved; there is no runtime randomization.\nexport const mathAnswerOrder = [\n${chunks.join(',\n')}\n].join('');\n\nexport function orderMathAlternatives(question) {\n  if (question.subjectId !== 'matematica') return question;\n  const start = (question.number - 1) * 5;\n  const order = mathAnswerOrder.slice(start, start + 5).split('').map(Number);\n  if (order.length !== 5 || new Set(order).size !== 5) throw new Error('Missing mathematics option order: ' + question.id);\n  const correctText = question.options.find(option => option.letter === question.answer)?.text;\n  const options = order.map((index, position) => ({letter: 'ABCDE'[position], text: question.options[index].text}));\n  const correct = options.find(option => option.text === correctText);\n  if (!correct) throw new Error('Missing correct mathematics option: ' + question.id);\n  return {...question, options, answer: correct.letter};\n}\n`;
}
if(process.argv.includes('--module')) process.stdout.write(moduleSource(buildOrder(await loadBaseline())));
if(process.argv.includes('--summary')) {
  const bank=await loadBaseline(),math=bank.questions.filter(q=>q.subjectId==='matematica'),orders=buildOrder(bank);
  const answers=math.map((q,i)=>'ABCDE'[orders[i].indexOf(String('ABCDE'.indexOf(q.answer)))]);
  let run=1,maxRun=1;answers.slice(1).forEach((a,i)=>{run=a===answers[i]?run+1:1;maxRun=Math.max(maxRun,run);});
  const blocks=Array.from({length:20},(_,i)=>answers.slice(i*50,i*50+50).join(''));
  console.log(JSON.stringify({numericPreserved:math.filter(isOrderedNumeric).length,ordersChanged:orders.filter(o=>o!=='01234').length,distribution:Object.fromEntries([...'ABCDE'].map(a=>[a,answers.filter(x=>x===a).length])),maxRun,uniqueBlocks:new Set(blocks).size},null,2));
}
