import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='bbc7fde',temp='dist/assets/.processual-l5-verificacao-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_5_2026-12-12.json'));
 const ids=new Set(plan.lots.find(l=>l.lot===5).items.map(x=>x.id));
 assert.equal(ids.size,39);assert.equal(author.items.length,39);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId===plan.subjectId);assert.equal(subject.length,300);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:300},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set,wrongSets=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],categoricalMarkerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId','topic','area'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'processual-penal-ajustes-20261212-l5');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
  assert.equal(item.rationales.length,5);assert.deepEqual(item.rationales.map(r=>r.letter),[...'ABCDE']);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(item.rationales.find(r=>r.correct).reason,q.explanation);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>20));
  const c=q.options.find(o=>o.letter===q.answer),wrongs=q.options.filter(o=>o.letter!==q.answer);if(c.text.length>1.65*Math.max(...wrongs.map(o=>o.text.length)))lengthAlerts.push(q.number);
  for(const option of wrongs)if(/(?<![\p{L}\p{N}_])(sempre|nunca|qualquer|todo|toda|necessariamente)(?![\p{L}\p{N}_])/iu.test(option.text))categoricalMarkerAlerts.push({number:q.number,letter:option.letter});
  assert(!old.questions.some(x=>x.id!==q.id&&norm(x.stem)===norm(q.stem)));
  assert(!/antiga versão|nova questão|lote anterior|questão anterior|como visto acima/i.test(q.stem+' '+q.explanation));
  const wrongSig=JSON.stringify(wrongs.map(o=>norm(o.text)).sort());assert(!wrongSets.has(wrongSig));wrongSets.add(wrongSig);
  for(const option of before.options){const history={[progressKey(before)]:{selected:option.letter,status:option.letter===before.answer?'correct':'wrong'}};const snapshot=JSON.stringify(history);assert.notEqual(progressKey(q),progressKey(before));assert.equal(progressRecord(history,q),undefined);assert.equal(JSON.stringify(history),snapshot);historyCases++;}
 }
 assert.equal(lengthAlerts.length,0,JSON.stringify(lengthAlerts));assert.equal(categoricalMarkerAlerts.length,0,JSON.stringify(categoricalMarkerAlerts));assert.equal(historyCases,195);
 const answers=author.items.map(x=>x.question.answer),distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,answers.filter(a=>a===l).length]));assert(Object.values(distribution).every(n=>n>=6&&n<=10));
 const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};assert(maxRun(answers)<=3);assert(maxRun([...author.items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3);
 const normalize=s=>s.replace(/\r\n/g,'\n');const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(normalize(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=316','questions.js?v=315')),normalize(oldApp));
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=323'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v340','assets/processual-penal-ajustes-lote5.js?v=1','assets/questions.js?v=316','assets/app.js?v=323'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),239);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,239);
 assert.equal(plan.provisionalPreservationChecks.length,61);assert.equal(new Set(plan.provisionalPreservationChecks.map(q=>q.id)).size,61);for(const x of plan.provisionalPreservationChecks){assert(!ids.has(x.id));assert.deepEqual(now.questions.find(q=>q.id===x.id),beforeById.get(x.id));}
 assert.deepEqual(new Set([...plan.lots.flatMap(l=>l.items.map(q=>q.id)),...plan.provisionalPreservationChecks.map(q=>q.id)]),new Set(subject.map(q=>q.id)));
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 // A comparação integral com o baseline também cobre os 300 itens de Administrativo e as outras matérias.
 assert.equal(now.questions.filter(q=>q.subjectId==='direito-administrativo').length,300);
 const tokens=q=>new Set(q.stem.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)),ts=subject.map(tokens),pairs=[];
 for(let i=0;i<subject.length;i++)for(let j=i+1;j<subject.length;j++)if(ids.has(subject[i].id)||ids.has(subject[j].id)){const common=[...ts[i]].filter(t=>ts[j].has(t)).length;pairs.push({a:subject[i].number,b:subject[j].number,jaccard:common/(ts[i].size+ts[j].size-common)});}
 for(const n of [1,2,3,4]){const prior=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_'+n+'_2026-12-12.json'));for(const x of prior.items){assert(!ids.has(x.question.id));assert.deepEqual(now.questions.find(q=>q.id===x.question.id),x.question);}}
 const directedPairReadings=[
 {numbers:[34,292],point:'Documento pertinente no inquérito versus assistência do advogado constituído presente ao cliente durante ato investigativo.'},
 {numbers:[98,273],point:'Admissibilidade de depósito diverso por insuficiência ambiental versus continuidade da custódia depois de autorizado o depósito externo.'},
 {numbers:[37,295],point:'Cadastro neutro não confirma prática; resultado preliminar lícito ligado à conduta é avaliado sem tornar automática a medida invasiva.'},
 {numbers:[66,266],point:'Responsabilidade de preservar versus diferença entre reconhecimento, isolamento e recolhimento; 66 continua provisório.'},
 {numbers:[176,293],point:'Dia, hora e auto da exumação versus providências diante da recusa de indicação da sepultura.'},
 {numbers:[84,268],point:'Devolução após perícia versus encaminhamento da coleta mesmo com necessidade de complementação.'},
 {numbers:[67,65,265],point:'Conceito de vestígio, detecção pericial sem portaria e início com preservação do local antes de protocolo individual são recortes distintos.'},
 {numbers:[233,282],point:'Testemunhas de leitura não são observadoras do crime; repetição de fonte comum não equivale a três percepções independentes.'},
 {numbers:[79,294],point:'Autorização judicial pertinente não é substituída por termo interno; descarte é liberação legal, não incineração obrigatória universal.'},
 {numbers:[97,278],point:'O novo 278 integra acesso e tramitação como registros diferentes. O antigo 97 continua candidato de conferência provisória por sobreposição direta e baixa exigência.'},
 {numbers:[151,286],point:'Depoimento anterior como testemunha versus parecer particular anterior sobre o mesmo objeto e posterior nomeação pericial.'},
 {numbers:[45,298],point:'Apreensão não autoriza devassa; preservação lícita sem exploração de conversas não depende da conclusão contrária de que o aparelho deva ser devolvido.'},
 {numbers:[63,263],point:'Esclarecer contradição versus possibilidade de novo exame sem declarar juridicamente inexistente o primeiro.'},
 {numbers:[149,274],point:'Documentar retificação auditável versus analisar efeito de erro isolado diante de registros contemporâneos convergentes.'},
 {numbers:[74,147,270,277],point:'Registros e finalidade de abertura, hipótese de pessoa autorizada e preservação de lacres ao longo de duas intervenções são objetivos especificados para evitar repetição de regra genérica.'}
 ];
 const result={date:'2026-12-12',baseline,status:'passed',changed:39,siteTotal:5350,processualPenalTotal:300,otherQuestionsUnchanged:5311,allIdsNumbersTopicsAreasPreserved:true,previousAdministrativeClosingUnchanged:true,previousProcessualLots1Through4Unchanged:true,distribution,maxEqualAnswerRun:maxRun(answers),exactDuplicateCompleteItems:0,repeatedCompleteDistractorSets:0,longCorrectComparedWithAllDistractors:lengthAlerts,categoricalMarkerAlerts,historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:39,individualRationales:195,specificDistractorReasons:156,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,sources:author.sources,method:'Resolução individual com fundamento da correta e motivo específico de descarte dos quatro distratores. Refinamento adicional de erros processuais concretos nos distratores; testes lexicais são triagem, não certificação de dificuldade.',scope:'Cadeia de custódia, prova técnica, peritos e intérpretes e integração processual nas rubricas existentes. Casos autossuficientes; não exige ler questões anteriores.'},normativeChecks:[{numbers:[262],point:'Suprimento testemunhal do complementar no art. 168, parágrafo 3, sem dispensar exame inicial possível ou garantir suficiência de cada relato.'},{numbers:[265,267,268,270],point:'Preservação como marco inicial, fixação também no corpo de delito, encaminhamento mesmo com complementação e abertura motivada por autorizado.'},{numbers:[274,279],point:'Falha de cadeia avaliada concretamente; diferença de hash em derivado transformado não demonstra por si alteração do original preservado.'},{numbers:[286],point:'Parecer particular prévio e posterior nomeação para mesmo objeto delimitam art. 279, II; não confundir com esclarecimentos do próprio laudo regular.'},{numbers:[287,290],point:'Auto circunstanciado após busca com testemunhas conforme art. 245, parágrafo 7; revisão ministerial provocada pela chefia de representação judicial nos termos do art. 28, parágrafo 2.'},{numbers:[291],point:'Tema 184 reconhece investigação própria do MP, sujeita a garantias e parâmetros; questão não pretende exaurir os requisitos atuais de condução.'},{numbers:[292,297],point:'Assistência jurídica ao cliente não excluída por inquisitoriedade; intérprete nomeado equiparado a perito, ressalvada escusa atendível.'},{numbers:[298],point:'Tema 977 distingue apreensão, acesso e preservação justificada; caso afasta exploração de conversas e não dá licença para devassa.'},{numbers:[299],point:'Precatória para pessoa ausente em lugar certo e palavras consignadas; enunciado fixa colaboração voluntária informada e não afasta não autoincriminação.'}],overlapTriage:{method:'Jaccard para seleção de leitura dirigida; afinidade lexical não prova repetição semântica.',directedPairReadings,mostSimilarPairs:pairs.sort((a,b)=>b.jaccard-a.jaccard).slice(0,15)},appLogicUnchanged:true,bankVersion:316,appVersion:323,cacheVersion:340,remaining:{candidateLots:0,candidateQuestions:0,provisionalItemsNotYetRead:61},limits:'Conclui os cinco lotes de candidatos. Os 61 itens provisórios ainda exigem decisões individuais antes de encerrar a matéria; ausência de duplicata exata não certifica ausência de redundância conceitual. Nível superior é avaliação editorial, sem calibração psicométrica ou garantia de erro zero.'};
 fs.writeFileSync('relatorios/Verificacao_Processual_Penal_Ajustes_Lote_5_2026-12-12.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:result.changed,distribution,historyCases,similar:result.overlapTriage.mostSimilarPairs},null,2));
}finally{fs.unlinkSync(temp);}
