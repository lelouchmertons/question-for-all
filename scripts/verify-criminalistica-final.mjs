import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank} from '../dist/assets/questions.js';
import {criminalisticaFinalAutoria,criminalisticaReformaFinal,criminalisticaFinalFontes} from '../dist/assets/criminalistica-reforma-final.js';
import {criminalisticaGruposFinais,organizarCriminalistica} from '../dist/assets/criminalistica-organizacao-final.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';

async function baseline(commit){
 const text=execFileSync('git',['show',`${commit}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:16*1024*1024});
 const source=text.replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
 return (await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)).questionBank;
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Criminalistica_2026-11-30.json','utf8'));
const [prior,initial]=await Promise.all([baseline('c6a06cb'),baseline('daf4c64')]);
const previous=new Map(prior.questions.map(q=>[q.id,q])),original=new Map(initial.questions.map(q=>[q.id,q]));
const qs=questionBank.questions.filter(q=>q.subjectId==='criminalistica'),byId=new Map(qs.map(q=>[q.id,q]));
const targets=plan.lots.slice(5).flatMap(l=>l.items),planned=plan.lots.flatMap(l=>l.items);
const content=q=>{const {number,area,...rest}=q;return rest;};
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const strip=s=>normalize(s.replace(/^(A providência indicada é|A orientação técnica consiste em|A conduta a adotar é|A interpretação defendida é a de|A medida sugerida é) /,''));
const optionSet=q=>q.options.map(o=>strip(o.text)).sort().join('|');
const changed=qs.filter(q=>JSON.stringify(content(q))!==JSON.stringify(content(previous.get(q.id))));
assert.deepEqual(changed.map(q=>q.id).sort(),targets.map(t=>t.id).sort(),'exact 58 content changes');
assert.equal(criminalisticaReformaFinal.length,58);assert.equal(criminalisticaFinalAutoria.length,58);
assert.equal(new Set(criminalisticaFinalAutoria.map(r=>r[1])).size,58);
assert.equal(questionBank.questions.length,5250);assert.equal(qs.length,500);
assert.equal(new Set(questionBank.questions.map(q=>q.id)).size,5250);
for(const subject of questionBank.subjects){
 const items=questionBank.questions.filter(q=>q.subjectId===subject.id);
 assert.equal(items.length,subject.count);assert(items.every((q,i)=>q.number===i+1),`continuous ${subject.id}`);
}
for(const q of questionBank.questions){
 assert(q.stem&&q.explanation&&q.topic&&q.area,q.id);assert.equal(q.options.length,5);
 assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);
 assert.equal(new Set(q.options.map(o=>normalize(o.text))).size,5,q.id);
 if(q.subjectId!=='criminalistica')assert.deepEqual(q,previous.get(q.id),'other 4750 question objects untouched');
}
const authored=new Map(criminalisticaFinalAutoria.map(r=>[`criminalistica-${String(r[0]).padStart(3,'0')}`,r]));
const correct=n=>{const q=byId.get(`criminalistica-${String(n).padStart(3,'0')}`);return q.options.find(o=>o.letter===q.answer).text;};
const longCorrect=[];
for(const q of changed){
 const r=authored.get(q.id),target=targets.find(t=>t.id===q.id);
 assert.equal(q.topic,r[1]);assert.equal(correct(r[0]),r[3]);assert.equal(r[4].length,4);assert(r[4].every(([text,reason])=>text&&reason));
 assert.notEqual(q.stem,previous.get(q.id).stem);assert.notEqual(optionSet(q),optionSet(previous.get(q.id)));
 assert(q.explanation.length>100&&q.reference);assert.equal(q.contentVersion,'criminalistica-reforma-20261130-final');
 assert.equal(q.area,target.theme==='Balística forense'?`Balística ${target.subtheme.toLowerCase()}`:target.theme);
 const right=q.options.find(o=>o.letter===q.answer).text.length;
 if(right>60&&right>1.65*Math.max(...q.options.filter(o=>o.letter!==q.answer).map(o=>o.text.length)))longCorrect.push(q.id);
}
assert.equal(longCorrect.length,0);
const allChanges=qs.filter(q=>JSON.stringify(content(q))!==JSON.stringify(content(original.get(q.id))));
assert.deepEqual(allChanges.map(q=>q.id).sort(),planned.map(t=>t.id).sort(),'all 308 planned interventions completed');
const replacements=planned.filter(t=>t.action==='replace_entire_exercise'),repairs=planned.filter(t=>t.action!=='replace_entire_exercise');
assert.equal(replacements.length,280);assert.equal(repairs.length,28);assert.equal(plan.preserve.length,192);
for(const t of plan.preserve)assert.deepEqual(content(byId.get(t.id)),content(original.get(t.id)),'192 preserved content records');
for(const t of plan.lots.slice(0,5).flatMap(l=>l.items))assert.deepEqual(content(byId.get(t.id)),content(previous.get(t.id)),'previous 250 content records');
for(const n of plan.confirmedPolarityNumbers){const id=`criminalistica-${String(n).padStart(3,'0')}`;assert.notEqual(byId.get(id).stem,original.get(id).stem);}
assert(byId.get('criminalistica-175').topic.includes('Esclarecimentos'));

function duplicateGroups(key){
 const groups=new Map();for(const q of qs){const k=key(q);groups.set(k,[...(groups.get(k)||[]),q.id]);}
 return [...groups.values()].filter(ids=>ids.length>1);
}
const duplicates={stems:duplicateGroups(q=>normalize(q.stem)),optionSets:duplicateGroups(optionSet)};
assert.deepEqual(duplicates,{stems:[],optionSets:[]});
for(const group of plan.repeatedFamilies){
 const representative=byId.get(`criminalistica-${String(group.representative).padStart(3,'0')}`);
 for(const n of group.numbers.filter(n=>n!==group.representative)){
  const q=byId.get(`criminalistica-${String(n).padStart(3,'0')}`);
  assert.notEqual(optionSet(q),optionSet(representative));
 }
}
const dependencyFlags=qs.filter(q=>/questão anterior|enunciado anterior|caso anterior|dados da questão anterior|texto da questão anterior/i.test(q.stem)).map(q=>q.id);
assert.deepEqual(dependencyFlags,[]);
const fullAnswerSequence=qs.map(q=>q.answer).join('');
const fullPeriodicity=[...fullAnswerSequence.slice(5)].filter((a,i)=>a===fullAnswerSequence[i]).length/(qs.length-5);
assert(fullPeriodicity<0.45,'whole subject must not have a five-letter cycle');
let run=1,maxRun=1;for(let i=1;i<fullAnswerSequence.length;i++){run=fullAnswerSequence[i]===fullAnswerSequence[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}
// Lexical screening supplements the recorded manual comparison of objectives.
// A low score cannot prove semantic independence or scientific correctness.
const stop=new Set('a o e da de do das dos em um uma para que por com na no as os ao ou se como sao foi qual mais entre pelo pela sob esse essa isso nao antes apos sobre'.split(' '));
const tokenSet=q=>new Set((q.stem+' '+q.options.find(o=>o.letter===q.answer).text).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g).filter(t=>t.length>3&&!stop.has(t)));
const tokens=new Map(qs.map(q=>[q.id,tokenSet(q)])),lexicalFlags=[];
for(const a of changed)for(const b of qs){
 if(a.id===b.id||authored.has(b.id)&&b.id<a.id)continue;
 const x=tokens.get(a.id),y=tokens.get(b.id),intersection=[...x].filter(t=>y.has(t)).length;
 const score=intersection/(x.size+y.size-intersection);
 if(score>0.33)lexicalFlags.push({ids:[a.id,b.id],score,objectives:[a.topic,b.topic]});
}
const answerSequence=criminalisticaReformaFinal.map(q=>q.answer).join('');
const periodic=[...answerSequence.slice(5)].filter((a,i)=>a===answerSequence[i]).length/(answerSequence.length-5);assert(periodic<0.45);
const numeric=s=>Number(s.match(/[\d.,]+/)[0].replaceAll('.','').replace(',','.'));
for(const n of [425,467,478,497]){
 const q=byId.get(`criminalistica-${n}`),values=q.options.map(o=>numeric(o.text));
 assert.deepEqual(values,[...values].sort((a,b)=>a-b),'useful numerical order');
}

// Independent solutions of the finite, fully stated models.
const correctedCoordinates=[20.8-0.8,25.8-0.8];assert.deepEqual(correctedCoordinates,[20,25]);assert.equal(correctedCoordinates[1]-correctedCoordinates[0],5);assert(correct(410).includes('5,0 mm'));
const sensitivity=35/40,specificity=54/60;assert.equal(sensitivity,0.875);assert.equal(specificity,0.9);assert.equal(correct(418),'Sensibilidade de 87,5% e especificidade de 90%.');
const weighted=(20*0.02+30*0.04+50*0.06)/(20+30+50);assert(Math.abs(weighted-0.046)<1e-12);assert.equal(correct(425),'4,6%.');
const slope=(1.4-1.2)/(4-2),intercept=1.2-slope*2;assert(Math.abs(intercept-1)<1e-12);assert(correct(453).startsWith('1,0 m'));
assert.equal(90-30,60);assert.equal(correct(458),'60° com a normal.');
const momentum=[0.008*400,0.016*200],energy=[0.008*400**2/2,0.016*200**2/2];assert.deepEqual(momentum,[3.2,3.2]);assert.deepEqual(energy,[640,320]);assert(correct(462).includes('mesma quantidade de movimento')&&correct(462).includes('dobro da energia'));
const soundDistance=340*0.30;assert.equal(soundDistance,102);assert.equal(correct(467),'102 m.');
const spreads=[5*0.02,20*0.02];assert.deepEqual(spreads,[0.1,0.4]);assert.equal(correct(472),'0,10 m e 0,40 m, respectivamente.');
const travel=120/300;assert.equal(travel,0.4);assert.equal(correct(475),'A velocidade média: o tempo é 0,40 s.');
const initialEnergy=0.008*250**2/2,fragmentEnergy=[0.002*200**2/2,0.006*100**2/2],loss=initialEnergy-fragmentEnergy.reduce((a,b)=>a+b,0);
assert.equal(initialEnergy,250);assert.deepEqual(fragmentEnergy,[40,30]);assert.equal(loss,180);assert.equal(correct(478),'180 J.');
const impulse=0.010*(50-200);assert.equal(impulse,-1.5);assert(correct(495).startsWith('−1,5 N·s'));
const length=20/0.5;assert.equal(length,40);assert.equal(correct(497),'40 mm.');
const vectorA=[1.520,2.50],vectorB=[1.520,2.40],vectorC=[1.530,2.50];assert.equal(new Set([vectorA,vectorB,vectorC].map(JSON.stringify)).size,3);assert(correct(407).includes('conjuntamente'));

// Editorial witness map: actual objectives, not keyword counts in generic prose.
const coverage=[
 ['Definição, histórico e doutrina',[101,103,105,106,109,104]],
 ['Requisição de perícia e delimitação do objeto',[259,188,252,361]],
 ['Principais perícias previstas no CPP',[138,140,143,147,172,173,178,183,185,262]],
 ['Conceito, classificação, isolamento e preservação de locais',[264,265,267,268,269,270,274,284]],
 ['Cadeia de custódia: conceito, etapas e fases',[299,300,295,298,303,304,319]],
 ['Prova: conceito, objeto, confissão, testemunho, documento e perícia',[154,120,123,125,127,159,149,134,139]],
 ['Perícia direta e indireta',[190,164,140,356]],
 ['Perícia: definição, requisição e prazos',[174,175,170,172,199,259]],
 ['Corpo de delito e exame',[129,134,139,170]],
 ['Finalidades dos levantamentos contra pessoa, patrimônio e dignidade sexual',[324,329,337,345,350,353,370,377,393]],
 ['Vestígios de interesse forense e classificações',[399,419,424,395,398,400,405,417]],
 ['Balística interna, externa e terminal',[427,432,435,440,452,453,462,472,477,480,483,487,497]]
].map(([requirement,numbers])=>({requirement,witnesses:numbers.map(n=>{
 const id=`criminalistica-${String(n).padStart(3,'0')}`,q=byId.get(id);assert(q,id);return {id,number:q.number,topic:q.topic};
})}));
assert.equal(coverage.length,12);
const newQuestionDistribution=plan.newQuestionTargets.map(target=>{
 const assigned=replacements.filter(t=>t.theme===target.theme);assert.equal(assigned.length,target.count);
 const subdivisions=target.subquotas?.map(sub=>{const items=assigned.filter(t=>t.subtheme===sub.theme);assert.equal(items.length,sub.count);return {subtheme:sub.theme,count:items.length};});
 return {theme:target.theme,count:assigned.length,...(subdivisions?{subdivisions}:{})};
});
const numberMapping=qs.map(q=>({id:q.id,previousNumber:previous.get(q.id).number,number:q.number,area:q.area}));
assert.deepEqual(organizarCriminalistica(questionBank.questions),questionBank.questions,'idempotent organization');
const finalRanges=criminalisticaGruposFinais.map(([area])=>{
 const group=qs.filter(q=>q.area===area);assert(group.length>0);assert.equal(group.at(-1).number-group[0].number+1,group.length);
 return {area,first:group[0].number,last:group.at(-1).number,count:group.length};
});
for(const q of qs){
 if(!authored.has(q.id))assert.equal(progressKey(q),progressKey(previous.get(q.id)),'renumbering must not change answer identity');
}
const sample=byId.get('criminalistica-405'),preserved=byId.get('criminalistica-001');
const records={[sample.id]:{status:'correct'},[progressKey(preserved)]:{status:'wrong'}};
assert.equal(progressRecord(records,sample),undefined);assert.equal(progressRecord(records,preserved).status,'wrong');
records[progressKey(sample)]={status:'wrong'};assert.equal(progressRecord(records,sample).status,'wrong');assert.equal(records[sample.id].status,'correct');
const active=new Set(questionBank.questions.map(progressKey));assert.equal(active.size,5250);assert.equal(Object.keys(records).filter(k=>active.has(k)).length,2);

const html=fs.readFileSync('dist/index.html','utf8'),sw=fs.readFileSync('dist/sw.js','utf8'),modules=new Set();
function walk(path){if(modules.has(path))return;modules.add(path);assert(sw.includes(`"${path}"`),`precache ${path}`);
 const source=fs.readFileSync('dist/'+path.split('?')[0],'utf8');for(const m of source.matchAll(/from\s+['"]\.\/([^'"]+)['"]/g))walk(path.slice(0,path.lastIndexOf('/')+1)+m[1]);}
walk(html.match(/src="(assets\/app\.js\?v=\d+)"/)[1]);
const result={date:'2026-11-30',status:'passed',combinedOriginalLots:[6,7],replaced:58,total:5250,criminalistica:500,
 accumulatedInterventions:308,accumulatedReplacements:280,accumulatedLocalizedRepairs:28,preservedContent:192,
 priorContentRecordsPreserved:442,otherSubjectsUnchanged:4750,remainingPlannedInterventions:0,remainingLots:0,
 knownHistoricalPolarityErrorsRemoved:70,formerRepeatedFamiliesResolved:70,duplicates,dependencyFlags,
 lexicalScreen:{scope:'58 replacements against all 500; stem and correct text; token Jaccard > 0.33',flags:lexicalFlags,limitation:'No flags does not establish absence of semantic overlap.'},
 wholeSubjectAnswers:{counts:Object.fromEntries([...'ABCDE'].map(l=>[l,[...fullAnswerSequence].filter(x=>x===l).length])),lag5:fullPeriodicity,maxRun},
 finalRanges,numberMapping,newQuestionDistribution,coverage,
 correctLetterCounts:Object.fromEntries([...'ABCDE'].map(l=>[l,[...answerSequence].filter(x=>x===l).length])),periodicMatch:periodic,longCorrect,
 orderedNumericOriginalNumbers:[425,467,478,497],
 independentModels:{correctedCoordinates,sensitivity,specificity,weighted,slope,intercept,momentum,energy,soundDistance,spreads,travel,initialEnergy,fragmentEnergy,loss,impulse,length},
 offlineModules:modules.size,sources:criminalisticaFinalFontes,
 editorialDecisions:criminalisticaFinalAutoria.map(r=>{const q=byId.get(`criminalistica-${String(r[0]).padStart(3,'0')}`);return {
  id:q.id,originalNumber:r[0],number:q.number,objective:q.topic,area:q.area,answer:q.answer,correctText:r[3],
  distractorReview:r[4].map(([text,reason])=>({text,reason})),reference:r[6]};}),
 limits:['Structural tests and absence of literal duplicates are not a guarantee of scientific validity or absence of conceptual overlap.',
 'Closure integrates per-batch reviews; it is not a new individual scientific/legal certification of all 192 preserved questions.',
 'Application functions are tested separately in an isolated DOM adapter; no interactive browser layout test.']};
fs.writeFileSync('relatorios/Execucao_Criminalistica_Final_2026-11-30.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,numberMapping:result.numberMapping.length,editorialDecisions:result.editorialDecisions.length,coverage:result.coverage.map(c=>({requirement:c.requirement,witnesses:c.witnesses.length}))},null,2));
