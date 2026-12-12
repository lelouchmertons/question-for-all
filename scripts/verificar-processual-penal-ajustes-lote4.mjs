import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='a7271a0',temp='dist/assets/.processual-l4-verificacao-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_4_2026-12-12.json'));
 const ids=new Set(plan.lots.find(l=>l.lot===4).items.map(x=>x.id));
 assert.equal(ids.size,50);assert.equal(author.items.length,50);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId===plan.subjectId);assert.equal(subject.length,300);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:300},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set,wrongSets=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],categoricalMarkerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId','topic','area'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'processual-penal-ajustes-20261212-l4');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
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
 const normalize=s=>s.replace(/\r\n/g,'\n');const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(normalize(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=315','questions.js?v=314')),normalize(oldApp));
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=322'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v339','assets/processual-penal-ajustes-lote4.js?v=1','assets/questions.js?v=315','assets/app.js?v=322'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),239);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,239);
 assert.equal(plan.provisionalPreservationChecks.length,61);assert.equal(new Set(plan.provisionalPreservationChecks.map(q=>q.id)).size,61);for(const x of plan.provisionalPreservationChecks){assert(!ids.has(x.id));assert.deepEqual(now.questions.find(q=>q.id===x.id),beforeById.get(x.id));}
 assert.deepEqual(new Set([...plan.lots.flatMap(l=>l.items.map(q=>q.id)),...plan.provisionalPreservationChecks.map(q=>q.id)]),new Set(subject.map(q=>q.id)));
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 // A comparação integral com o baseline também cobre os 300 itens de Administrativo e as outras matérias.
 assert.equal(now.questions.filter(q=>q.subjectId==='direito-administrativo').length,300);
 const tokens=q=>new Set(q.stem.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)),ts=subject.map(tokens),pairs=[];
 for(let i=0;i<subject.length;i++)for(let j=i+1;j<subject.length;j++)if(ids.has(subject[i].id)||ids.has(subject[j].id)){const common=[...ts[i]].filter(t=>ts[j].has(t)).length;pairs.push({a:subject[i].number,b:subject[j].number,jaccard:common/(ts[i].size+ts[j].size-common)});}
 for(const n of [1,2,3]){const prior=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_'+n+'_2026-12-12.json'));for(const x of prior.items){assert(!ids.has(x.question.id));assert.deepEqual(now.questions.find(q=>q.id===x.question.id),x.question);}}
 const directedPairReadings=[
 {numbers:[56,145,258],point:'Após comparação, 258 passou a testar a falta de oficial como pressuposto supletivo, distinto da habilitação técnica em 56 e do compromisso em 145. A explicação corrige a antiga preferência indevida da aptidão.'},
 {numbers:[231,291],point:'Competência para demissão administrativa direta versus alcance genérico do controle externo; 291 permanece candidato ao lote 5.'},
 {numbers:[52,256],point:'Confissão não equivale a suprimento testemunhal; o novo 256 cobra ausência de restrição do art. 167 à causa natural do desaparecimento.'},
 {numbers:[8,234,247],point:'Recurso ao chefe de Polícia por indeferimento de abertura versus revisão ministerial do arquivamento e prazo a partir da comunicação. O item 8 permanece provisório para avaliação de redundância.'},
 {numbers:[22,237],point:'Devolução por mera conveniência versus lacuna de materialidade e diligência concretamente imprescindível.'},
 {numbers:[11,223],point:'Preservação antes de liberação pericial versus tentativa de substituí-la por autorização patrimonial do gestor.'},
 {numbers:[27,260],point:'Exame de autos findos sem mandato no recorte público versus prazo para quesitos ao exame inicial; proximidade apenas lexical.'},
 {numbers:[55,257],point:'Número de examinadores no regime oficial versus diploma não substituível por experiência ou assinatura de terceiro.'},
 {numbers:[59,259],point:'Marcos de atuação do assistente versus intimação da decisão de admissão.'},
 {numbers:[202,247],point:'Destinatários das comunicações versus termo inicial e instância da revisão provocada pela vítima.'},
 {numbers:[35,216,237],point:'Dispensabilidade do inquérito formal, ausência de indiciamento e complementação necessária à formação da justa causa são condições distintas.'},
 {numbers:[232,244],point:'Requerimento de diligência por representante do ofendido versus destinação dos autos em ação privada.'},
 {numbers:[44,232],point:'Dados possíveis do requerimento de instauração versus legitimidade para pedir diligência sem prévia assistência de acusação.'},
 {numbers:[129,260],point:'Legitimidade para pedir complementação de lesões versus marco temporal de quesitos ao exame inicial.'}
 ];
 const result={date:'2026-12-12',baseline,status:'passed',changed:50,siteTotal:5350,processualPenalTotal:300,otherQuestionsUnchanged:5300,allIdsNumbersTopicsAreasPreserved:true,previousAdministrativeClosingUnchanged:true,previousProcessualLots1Through3Unchanged:true,distribution,maxEqualAnswerRun:maxRun(answers),exactDuplicateCompleteItems:0,repeatedCompleteDistractorSets:0,longCorrectComparedWithAllDistractors:lengthAlerts,categoricalMarkerAlerts,historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:50,individualRationales:250,specificDistractorReasons:200,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,sources:author.sources,method:'Resolução individual com fundamento da correta e motivo específico de descarte dos quatro distratores. Refinamento adicional de erros processuais concretos nos distratores; testes lexicais são triagem, não certificação de dificuldade.',scope:'Inquérito, acesso, obtenção e valoração de prova nas rubricas existentes. Casos autossuficientes; não exige ler questões anteriores.'},normativeChecks:[{numbers:[210,224,236,243],point:'Mandato para autos sigilosos, acesso documentado pertinente, limites de diligências em andamento, cópias e controle de fornecimento incompleto.'},{numbers:[220,238],point:'Requisição não substitui representação exigida; manifestação oral inequívoca tempestiva perante autoridade policial é admitida no art. 39.'},{numbers:[239],point:'Decisão judicial definitiva de atipicidade sobre os mesmos fatos não é mera insuficiência de prova; sem generalizar a excludentes ou fato diferente.'},{numbers:[229,246],point:'Novidade substancial não é nova data de cópia; fonte antes conhecida pode revelar conteúdo novo sujeito a verificação.'},{numbers:[242],point:'Enunciado fixa pessoa presa, e art. 6º, X, inclui idades, deficiência e contato de responsável indicado.'},{numbers:[247],point:'Prazo de trinta dias da comunicação e revisão ministerial; distinto de recurso de indeferimento de abertura.'},{numbers:[249],point:'Compulsão para criar padrões de próprio punho é distinta de exame de padrões preexistentes licitamente obtidos.'},{numbers:[258],point:'Correção de erro normativo da versão anterior: preferência é relativa à área do diploma, e aptidão relacionada é exigida. Novo objetivo principal é o pressuposto de falta de oficial.'},{numbers:[260],point:'Quesitos ao exame inicial no art. 176, sem confundir com prazo da oitiva em audiência.'}],overlapTriage:{method:'Jaccard para seleção de leitura dirigida; afinidade lexical não prova repetição semântica.',directedPairReadings,mostSimilarPairs:pairs.sort((a,b)=>b.jaccard-a.jaccard).slice(0,15)},appLogicUnchanged:true,bankVersion:315,appVersion:322,cacheVersion:339,remaining:{candidateLots:1,candidateQuestions:39,provisionalItemsNotYetRead:61},limits:'Conclui apenas o quarto lote. Os 100 itens restantes ainda exigem decisões próprias; ausência de duplicata exata não certifica ausência de redundância conceitual. Nível superior é avaliação editorial, sem calibração psicométrica ou garantia de erro zero.'};
 fs.writeFileSync('relatorios/Verificacao_Processual_Penal_Ajustes_Lote_4_2026-12-12.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:50,distribution,historyCases,similar:result.overlapTriage.mostSimilarPairs},null,2));
}finally{fs.unlinkSync(temp);}
