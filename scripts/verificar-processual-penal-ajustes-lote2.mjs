import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='0dbb064',temp='dist/assets/.processual-l2-verificacao-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_2_2026-12-12.json'));
 const ids=new Set(plan.lots.find(l=>l.lot===2).items.map(x=>x.id));
 assert.equal(ids.size,50);assert.equal(author.items.length,50);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId===plan.subjectId);assert.equal(subject.length,300);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:300},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set,wrongSets=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],categoricalMarkerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId','topic','area'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'processual-penal-ajustes-20261212-l2');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
  assert.equal(item.rationales.length,5);assert.deepEqual(item.rationales.map(r=>r.letter),[...'ABCDE']);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(item.rationales.find(r=>r.correct).reason,q.explanation);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>20));
  const c=q.options.find(o=>o.letter===q.answer),wrongs=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...wrongs.map(o=>o.text.length)))lengthAlerts.push(q.number);
  for(const option of wrongs)if(/(?<![\p{L}\p{N}_])(sempre|nunca|qualquer|todo|toda|necessariamente)(?![\p{L}\p{N}_])/iu.test(option.text))categoricalMarkerAlerts.push({number:q.number,letter:option.letter});
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  assert(!/antiga versão|nova questão|lote anterior|questão anterior|como visto acima/i.test(q.stem+' '+q.explanation));
  const wrongSig=JSON.stringify(wrongs.map(o=>norm(o.text)).sort());assert(!wrongSets.has(wrongSig));wrongSets.add(wrongSig);
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.notEqual(progressKey(q),progressKey(before));assert.equal(progressRecord(history,q),undefined);assert.equal(JSON.stringify(history),snapshot);historyCases++;}
 }
 assert.equal(lengthAlerts.length,0,JSON.stringify(lengthAlerts));assert.equal(categoricalMarkerAlerts.length,0,JSON.stringify(categoricalMarkerAlerts));assert.equal(historyCases,250);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(n=>n>=8&&n<=12));
 const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};assert(maxRun(answers)<=3);assert(maxRun([...author.items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3);
 const normalize=s=>s.replace(/\r\n/g,'\n');const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(normalize(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=313','questions.js?v=312')),normalize(oldApp));
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=320'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v337','assets/processual-penal-ajustes-lote2.js?v=1','assets/questions.js?v=313','assets/app.js?v=320'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),239);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,239);
 assert.equal(plan.provisionalPreservationChecks.length,61);assert.equal(new Set(plan.provisionalPreservationChecks.map(q=>q.id)).size,61);for(const x of plan.provisionalPreservationChecks){assert(!ids.has(x.id));assert.deepEqual(now.questions.find(q=>q.id===x.id),beforeById.get(x.id));}
 assert.deepEqual(new Set([...plan.lots.flatMap(l=>l.items.map(q=>q.id)),...plan.provisionalPreservationChecks.map(q=>q.id)]),new Set(subject.map(q=>q.id)));
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 // A comparação integral com o baseline também cobre os 300 itens de Administrativo e as outras matérias.
 assert.equal(now.questions.filter(q=>q.subjectId==='direito-administrativo').length,300);
 const tokens=q=>new Set(q.stem.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)),ts=subject.map(tokens),pairs=[];
 for(let i=0;i<subject.length;i++)for(let j=i+1;j<subject.length;j++)if(ids.has(subject[i].id)||ids.has(subject[j].id)){const common=[...ts[i]].filter(t=>ts[j].has(t)).length;pairs.push({a:subject[i].number,b:subject[j].number,jaccard:common/(ts[i].size+ts[j].size-common)});}
 const prior=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_1_2026-12-12.json'));for(const x of prior.items){assert(!ids.has(x.question.id));assert.deepEqual(now.questions.find(q=>q.id===x.question.id),x.question);}
 const directedPairReadings=[
 {numbers:[56,145,57],point:'Aptidão técnica na seleção versus compromisso dos não oficiais. O item básico 57 será conferido na reserva provisória antes do fechamento.'},
 {numbers:[66,91,67],point:'Regra de responsabilidade, aplicação ao agente que não domina revelação e conceito de latência. A sobreposição residual do item 66 precisa de decisão no fechamento dos provisórios.'},
 {numbers:[16,110],point:'Pedido de oitiva no inquérito e indeferimento judicial de repetição de perícia desnecessária fora da ressalva do corpo de delito.'},
 {numbers:[51,107,139],point:'Indispensabilidade quando existem vestígios, inexistência originária de vestígio e horário permitido do exame.'},
 {numbers:[85,98,273],point:'Competências no depósito diverso e hipótese ambiental com espaço físico disponível. O item 273 permanece no roteiro para decisão própria.'},
 {numbers:[78,97,272],point:'O item 78 foi refeito novamente nesta autoria: ambiente da central, em lugar de repetir a regra de acesso de 97 e 272. Estes dois exigem comparação no fechamento e no lote correspondente.'},
 {numbers:[84,133,273],point:'Devolução ordinária após exame, reserva laboratorial viável e exceção de depósito diverso.'},
 {numbers:[125,259],point:'Forma oral da manifestação do assistente versus função geral da assistência técnica.'},
 {numbers:[114,262],point:'Uso do auto inicial para suprir ou retificar versus cabimento geral do exame complementar.'},
 {numbers:[104,166],point:'Ambiente, guarda e presença de oficial no exame pelo assistente versus condições gerais de acesso.'},
 {numbers:[84,168],point:'Retorno após perícia versus recebimento inicial para exame.'}
 ];
 const result={date:'2026-12-12',baseline,status:'passed',changed:50,siteTotal:5350,processualPenalTotal:300,otherQuestionsUnchanged:5300,allIdsNumbersTopicsAreasPreserved:true,previousAdministrativeClosingUnchanged:true,previousProcessualLot1Unchanged:true,distribution,maxEqualAnswerRun:maxRun(answers),exactDuplicateCompleteItems:0,repeatedCompleteDistractorSets:0,longCorrectComparedWithAllDistractors:lengthAlerts,categoricalMarkerAlerts,historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:50,individualRationales:250,specificDistractorReasons:200,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,sources:author.sources,method:'Resolução individual com fundamento da correta e motivo específico de descarte dos quatro distratores. Refinamento adicional de erros processuais concretos nos distratores; testes lexicais são triagem, não certificação de dificuldade.',scope:'Cadeia de custódia e prova técnica nas rubricas existentes. Casos autossuficientes; não exige ler questões anteriores.'},normativeChecks:[{numbers:[74],point:'Abertura motivada por pessoa autorizada é admitida; registrar rompimento e acondicionar lacre anterior conforme parágrafos 3 a 5.'},{numbers:[92],point:'Trinta dias contados do crime na finalidade específica do art. 168, parágrafo 2.'},{numbers:[118],point:'Padrões de escrita no inciso II do art. 174, sem exigir compulsoriamente novo escrito pelo acusado.'},{numbers:[119],point:'Prova emprestada sem identidade absoluta de partes, assegurado contraditório adequado, conforme STJ.'},{numbers:[122],point:'Súmula 455 limitada à antecipação na hipótese do art. 366; não baseada só no decurso do tempo.'},{numbers:[95,136],point:'Falha de custódia exige apreciação concreta; hash posterior não autentica retroativamente percurso desconhecido.'},{numbers:[120,139],point:'Horário livre para exame não suprime garantia domiciliar ou reserva de autorização de medida invasiva.'}],overlapTriage:{method:'Jaccard para seleção de leitura dirigida; afinidade lexical não prova repetição semântica.',directedPairReadings,mostSimilarPairs:pairs.sort((a,b)=>b.jaccard-a.jaccard).slice(0,15)},appLogicUnchanged:true,bankVersion:313,appVersion:320,cacheVersion:337,remaining:{candidateLots:3,candidateQuestions:139,provisionalItemsNotYetRead:61},limits:'Conclui apenas o segundo lote. Os 200 itens restantes ainda exigem decisões próprias; ausência de duplicata exata não certifica ausência de redundância conceitual. Nível superior é avaliação editorial, sem calibração psicométrica ou garantia de erro zero.'};
 fs.writeFileSync('relatorios/Verificacao_Processual_Penal_Ajustes_Lote_2_2026-12-12.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:50,distribution,historyCases,similar:result.overlapTriage.mostSimilarPairs},null,2));
}finally{fs.unlinkSync(temp);}
