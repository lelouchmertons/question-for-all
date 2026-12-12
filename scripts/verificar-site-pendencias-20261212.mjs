import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {migratePortugueseAnswerLayouts} from '../dist/assets/portugues-fechamento-final.js';
import {questionBank} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';

// Run the real application functions with an isolated, minimal DOM/storage adapter.
// This exercises business logic; it does not claim browser layout/painting coverage.
const retained=questionBank.questions.find(q=>q.id==='criminalistica-001');
const replaced=questionBank.questions.find(q=>q.id==='criminalistica-405');
const historical={id:'historical-simulation',completedAt:'2026-11-01T12:00:00Z',total:2,correct:1,wrong:1,percentage:50,elapsedSeconds:80,
 subjectStats:[{subjectId:'criminalistica',total:2,correct:1,wrong:1,percentage:50}],topicStats:[]};
const storage=new Map([
 ['caderno330-progress-v1',JSON.stringify({[progressKey(retained)]:{status:'wrong',selected:'B'},[replaced.id]:{status:'correct',selected:'A'}})],
 ['caderno330-simulations-v1',JSON.stringify([historical])]
]);
const elements=new Map();
function element(key){
 if(elements.has(key))return elements.get(key);
 const classes=new Set();
 const el={value:'',textContent:'',innerHTML:'',hidden:false,disabled:false,style:{},dataset:{},handlers:{},
  classList:{add(...ns){ns.forEach(n=>classes.add(n));},contains:n=>classes.has(n),toggle(n,on){if(on??!classes.has(n))classes.add(n);else classes.delete(n);}},
  setAttribute(){},scrollIntoView(){},addEventListener(type,fn){this.handlers[type]=fn;},
  querySelector(selector){return element(key+' '+selector);},querySelectorAll(){return [];}};
 elements.set(key,el);return el;
}
for(const key of ['subject-filter','topic-filter','progress-subject-filter'])element(key).value='all';
element('order-filter').value='sequential';element('estudo').hidden=true;
const context=vm.createContext({migratePortugueseAnswerLayouts,questionBank,progressKey,progressRecord,console,Date,Intl,Math,Set,Map,JSON,
 navigator:{},location:{hash:''},window:{scrollX:0,scrollY:0,scrollTo(){},confirm(){return true;}},
 requestAnimationFrame(fn){fn();},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},
 document:{body:element('body'),getElementById:element,querySelector:element,addEventListener(){}},
 crypto:{randomUUID:()=>`test-${Date.now()}`}});
const source=fs.readFileSync('dist/assets/app.js','utf8').replace(/^import .*;\r?\n/gm,'');
vm.runInContext(source+`\nglobalThis.api={areasForSubject,filteredQuestions,renderProgress,renderTopicOptions,renderSubjectOptions,
 buildSimulation,calculateResult,confirmSimulation,saveCurrentSimulation,reviewSimulationErrors,backFromStudy,
 startStudy,confirmPractice,openSimulator,moveSimulatorSubject,settings:simulatorSettings,
 get order(){return simulatorOrder},get sim(){return simulation},get session(){return session},get cursor(){return cursor},
 get progress(){return progress},get history(){return savedSimulations}};`,context,{timeout:10000});
const api=context.api,areas=[...api.areasForSubject('criminalistica')];
assert.equal(api.order.length,questionBank.subjects.length);
assert.deepEqual([...api.order].sort(),questionBank.subjects.map(s=>s.id).sort());
assert.equal(new Set(api.order).size,10);assert.equal(areas.length,17);
assert(element('sim-subjects').innerHTML.includes('data-sim-enabled="criminalistica"'));
for(const subject of questionBank.subjects)assert(element('subject-filter').innerHTML.includes(`${subject.label} (${subject.count})`));
assert.equal(element('total-count').textContent,'5350');
assert.equal(element('subject-count').textContent,'10');
assert.equal(JSON.stringify(api.history[0]),JSON.stringify(historical),'historical results not migrated or rewritten');

element('subject-filter').value='criminalistica';api.renderTopicOptions();
assert(element('topic-filter').innerHTML.includes('Todos os assuntos (17)'));
const ranges=[];
for(const area of areas){
 element('topic-filter').value=area;
 const actual=api.filteredQuestions(),expected=questionBank.questions.filter(q=>q.subjectId==='criminalistica'&&q.area===area);
 assert.deepEqual([...actual].map(q=>q.id),expected.map(q=>q.id));
 assert.equal(actual.at(-1).number-actual[0].number+1,actual.length);
 ranges.push({area,first:actual[0].number,last:actual.at(-1).number,count:actual.length});
}
element('topic-filter').value='all';element('order-filter').value='wrong';
assert.deepEqual([...api.filteredQuestions()].map(q=>q.id),[retained.id],'wrong filter retains ID after renumbering');
api.renderProgress();assert.equal(element('answered-count').textContent,1);assert.equal(element('wrong-count').textContent,1);
assert.equal(element('answered-total').textContent,'de 5350 questões');
element('progress-subject-filter').value='criminalistica';api.renderProgress();assert.equal(element('answered-total').textContent,'de 500 questões');

function configure(subjectId,count,topics){
 for(const setting of Object.values(api.settings)){setting.enabled=false;setting.count=0;setting.topics=[];}
 Object.assign(api.settings[subjectId],{enabled:true,count,topics});element('sim-total').value=String(count);
}
const checks=[];
// Repeatedly exercise the actual random selection logic, not a reimplementation.
for(const count of [5,17,25]){
 for(let trial=0;trial<40;trial++){
  configure('criminalistica',count,areas);api.buildSimulation();const chosen=api.sim.questions;
  assert.equal(chosen.length,count);assert.equal(new Set(chosen.map(q=>q.id)).size,count);
  assert(chosen.every(q=>q.subjectId==='criminalistica'&&areas.includes(q.area)));
  assert.equal(new Set(chosen.map(q=>q.area)).size,Math.min(count,areas.length));
 }
 checks.push({count,selectedTopics:17,trials:40,distinctTopics:Math.min(count,17)});
}
const restricted=areas.filter(a=>a==='Balística interna'||a==='Balística terminal');
configure('criminalistica',12,restricted);api.openSimulator();api.buildSimulation();
assert(api.sim.questions.every(q=>restricted.includes(q.area)));assert.equal(new Set(api.sim.questions.map(q=>q.area)).size,2);
configure('criminalistica',3,areas);
Object.assign(api.settings.ingles,{enabled:true,count:2,topics:[...api.areasForSubject('ingles')]});
Object.assign(api.settings.matematica,{enabled:true,count:2,topics:[...api.areasForSubject('matematica')]});element('sim-total').value='7';
api.buildSimulation();assert.equal(api.sim.questions.length,7);
assert.deepEqual([...api.sim.subjectOrder],['ingles','matematica','criminalistica']);

// Complete a simulation through the real change/confirm handlers.
configure('criminalistica',5,areas);api.openSimulator();api.buildSimulation();api.sim.startedAt=new Date(Date.now()-123000).toISOString();
const wrongIds=[];
for(let i=0;i<5;i++){
 const q=api.session[api.cursor],answer=i===0?q.options.find(o=>o.letter!==q.answer).letter:q.answer;
 if(i===0)wrongIds.push(q.id);
 element('alternatives').handlers.change({target:{value:answer}});
 assert.equal(api.sim.pending[q.id],answer);assert(element('question-strip').innerHTML.includes('pending'));
 assert.equal(element('feedback').hidden,true,'no immediate correctness in simulation');
 api.confirmSimulation();if(i<4)assert.equal(api.sim.finished,false);
}
assert.equal(api.sim.finished,true);assert.equal(element('simulator-config').hidden,true);
assert.equal(api.sim.result.total,5);assert.equal(api.sim.result.correct,4);assert.equal(api.sim.result.wrong,1);
assert(api.sim.result.elapsedSeconds>=123&&api.sim.result.elapsedSeconds<=125);
assert.equal(api.sim.result.subjectStats.length,1);assert.equal(api.sim.result.topicStats.length,5);
assert.equal(api.sim.result.topicStats.reduce((n,s)=>n+s.correct,0),4);
api.saveCurrentSimulation();api.saveCurrentSimulation();assert.equal(api.history.length,2,'no duplicate save');
assert.equal(JSON.stringify(api.history[1]),JSON.stringify(historical));
assert.equal(JSON.parse(storage.get('caderno330-simulations-v1')).length,2);
api.reviewSimulationErrors();assert.deepEqual([...api.session].map(q=>q.id),wrongIds);
assert.equal(element('feedback').hidden,false);assert.equal(element('simulator-config').hidden,true);
const wrong=questionBank.questions.find(q=>q.id===wrongIds[0]);assert.equal(element('feedback-explanation').textContent,wrong.explanation);
api.backFromStudy();assert.equal(element('simulator-config').hidden,true,'return goes to result, not new configuration');

// Practice navigation by new number and recording by stable versioned identity.
element('subject-filter').value='criminalistica';element('topic-filter').value='all';element('order-filter').value='sequential';
element('question-number').value=String(replaced.number);api.startStudy();assert.equal(api.session[api.cursor].id,replaced.id);
element('alternatives').handlers.change({target:{value:replaced.answer}});api.confirmPractice();
assert.equal(api.progress[progressKey(replaced)].status,'correct');assert.equal(api.progress[replaced.id].status,'correct','legacy entry retained');
assert.equal(api.progress[progressKey(retained)].status,'wrong');
api.renderProgress();assert.equal(element('answered-count').textContent,2);assert.equal(element('correct-count').textContent,1);assert.equal(element('wrong-count').textContent,1);

const allSubjectSelection=[];
for(const subject of questionBank.subjects){
 const topics=[...api.areasForSubject(subject.id)];
 for(const count of [Math.min(3,topics.length),topics.length,topics.length+2]){
  for(let i=0;i<5;i++){configure(subject.id,count,topics);api.buildSimulation();assert.equal(api.sim.questions.length,count);assert.equal(new Set(api.sim.questions.map(q=>q.area)).size,Math.min(count,topics.length));assert.equal(new Set(api.sim.questions.map(q=>q.id)).size,count);}
 }
 allSubjectSelection.push({subject:subject.id,topics:topics.length,trials:15});
}
const report={date:'2026-12-12',status:'passed',adapter:'Node VM com DOM e armazenamento isolados; não é teste visual em navegador',total:questionBank.questions.length,subjects:questionBank.subjects.length,allSubjectSelection,checks:['contadores e filtros','diversidade de assuntos no simulado','ordem e seleção por matéria','gabarito oculto e pendências','encerramento automático e estatísticas','salvamento local sem duplicar','preservação de histórico','revisão de erros sem abrir configurações','progresso por versão e matéria'],limits:'Não verifica layout, pintura, scroll real, teclado nativo, instalação do service worker nem funcionamento offline em navegador.'};
fs.writeFileSync('relatorios/Verificacao_Tecnica_Site_2026-12-12.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));

const repaired=questionBank.questions.find(q=>q.id==='portugues-734');assert(repaired.stem.includes('pretérito perfeito'));assert.equal(repaired.answer,'C');assert.equal(repaired.contentVersion,'portugues-correcao-734-20261212');assert.notEqual(progressKey(repaired),repaired.id);
