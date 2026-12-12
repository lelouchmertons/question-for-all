import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baseline='811d888',temp='dist/assets/.processual-l1-verificacao-baseline.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const beforeById=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_1_2026-12-12.json'));
 const ids=new Set(plan.lots.find(l=>l.lot===1).items.map(x=>x.id));
 assert.equal(ids.size,50);assert.equal(author.items.length,50);assert.deepEqual(new Set(author.items.map(x=>x.question.id)),ids);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 assert.deepEqual(new Set(now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(beforeById.get(q.id))).map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId===plan.subjectId);assert.equal(subject.length,300);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:300},(_,i)=>i+1));
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),signatures=new Set,wrongSets=new Set;
 for(const q of subject){assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);}
 let historyCases=0;const lengthAlerts=[],categoricalMarkerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),before=beforeById.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','number','subjectId','topic','area'])assert.equal(q[k],before[k]);assert.equal(q.contentVersion,'processual-penal-ajustes-20261212-l1');assert(item.finding.length>30);assert(item.legalBasis.length>10);assert(q.stem.length>80);assert(q.explanation.length>100);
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
 const normalize=s=>s.replace(/\r\n/g,'\n');const oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(normalize(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=312','questions.js?v=311')),normalize(oldApp));
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=319'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v336','assets/processual-penal-ajustes-lote1.js?v=1','assets/questions.js?v=312','assets/app.js?v=319'])assert(sw.includes(s));
 for(const m of fs.readFileSync('dist/assets/questions.js','utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))assert(fs.existsSync('dist/assets/'+m[1].split('?')[0]),m[1]);
 assert.equal(plan.lots.reduce((s,l)=>s+l.items.length,0),239);assert.equal(new Set(plan.lots.flatMap(l=>l.items.map(x=>x.id))).size,239);
 assert.equal(plan.provisionalPreservationChecks.length,61);assert.equal(new Set(plan.provisionalPreservationChecks.map(q=>q.id)).size,61);for(const x of plan.provisionalPreservationChecks){assert(!ids.has(x.id));assert.deepEqual(now.questions.find(q=>q.id===x.id),beforeById.get(x.id));}
 assert.deepEqual(new Set([...plan.lots.flatMap(l=>l.items.map(q=>q.id)),...plan.provisionalPreservationChecks.map(q=>q.id)]),new Set(subject.map(q=>q.id)));
 for(const q of now.questions)if(!ids.has(q.id))assert.deepEqual(q,beforeById.get(q.id));
 // A comparação integral com o baseline também cobre os 300 itens de Administrativo e as outras matérias.
 assert.equal(now.questions.filter(q=>q.subjectId==='direito-administrativo').length,300);
 const tokens=q=>new Set(q.stem.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)),ts=subject.map(tokens),pairs=[];
 for(let i=0;i<subject.length;i++)for(let j=i+1;j<subject.length;j++)if(ids.has(subject[i].id)||ids.has(subject[j].id)){const common=[...ts[i]].filter(t=>ts[j].has(t)).length;pairs.push({a:subject[i].number,b:subject[j].number,jaccard:common/(ts[i].size+ts[j].size-common)});}
 const directedPairReadings=[
 {numbers:[48,49,202],point:'Provocação judicial por ilegalidade qualificada, revisão requerida pela vítima e destinatários das comunicações são objetivos distintos.'},
 {numbers:[63,263],point:'Novo item cobra procedimento de esclarecimento, admissibilidade de novo exame e limites das exigências das partes; 263 ainda é candidato a revisão posterior.'},
 {numbers:[56,145,57],point:'Aptidão técnica relacionada apesar do diploma, finalidade abstrata da qualificação e compromisso formal são recortes distintos; 145 permanece candidato.'},
 {numbers:[28,51,52],point:'Limite ao indeferimento de perícia requerida, regra geral de indispensabilidade e desaparecimento de vestígios têm pressupostos diferentes.'},
 {numbers:[6,220],point:'Cumulação indevida com requerimento da vítima versus natureza da requisição; o segundo está no roteiro posterior de candidatos.'},
 {numbers:[22,216],point:'Imprescindibilidade para devolver autos versus ausência de indiciamento como obstáculo à denúncia.'},
 {numbers:[5,6,9],point:'Vontade da vítima em ação incondicionada, requisição ministerial e condição legal de representação não são intercambiáveis.'},
 {numbers:[55,257],point:'Um perito oficial versus dupla de não oficiais; 257 cobra qualificação geral e ainda receberá decisão própria.'},
 {numbers:[42,237],point:'Autonomia da conclusão ministerial frente ao relatório versus necessidade de diligência por lacuna essencial de materialidade.'},
 {numbers:[52,256],point:'Limite específico da confissão frente à via testemunhal supletiva; 256 tem objetivo geral próximo e será revisto em seu lote, sem certificação antecipada de independência de toda a matéria.'},
 {numbers:[65,265],point:'Detecção em procedimento pericial antes de portaria e sem local delimitado versus preservação inicial no local de crime.'},
 {numbers:[4,44],point:'Comunicação oral por terceiro versus dados exigíveis sempre que possível no requerimento do ofendido.'}
 ];
 const result={date:'2026-12-12',baseline,status:'passed',changed:50,siteTotal:5350,processualPenalTotal:300,otherQuestionsUnchanged:5300,allIdsNumbersTopicsAreasPreserved:true,previousAdministrativeClosingUnchanged:true,distribution,maxEqualAnswerRun:maxRun(answers),exactDuplicateCompleteItems:0,repeatedCompleteDistractorSets:0,longCorrectComparedWithAllDistractors:lengthAlerts,categoricalMarkerAlerts,historyCases,oldHistoryPreserved:true,newContentDoesNotInheritOldAnswers:true,individualLegalReferences:50,individualRationales:250,specificDistractorReasons:200,editorial:{allOriginalsRead:true,allReplacementsRead:true,noAutomaticOptionPadding:true,sources:author.sources,method:'Resolução individual com fundamento da correta e motivo específico de descarte dos quatro distratores. Refinamento adicional de erros processuais concretos nos distratores; testes lexicais são triagem, não certificação de dificuldade.',scope:'Inquérito, garantias e prova pericial nas rubricas existentes. Casos autossuficientes; não exige ler questões anteriores.'},normativeChecks:[{numbers:[48,202],point:'Art. 28 com interpretação conforme do STF, sem afirmar homologação interna automática geral.'},{numbers:[47],point:'Termo final no oferecimento, não no recebimento, pressupondo incidência do juiz das garantias.'},{numbers:[45],point:'Tema 977: hipótese afasta consentimento, autorização e exceção aplicável, sem proibição genérica para todo acesso a telefone.'},{numbers:[19],point:'Prazo inicial ordinário e execução da preventiva; sem conclusão automática sobre prorrogação ou soltura.'},{numbers:[56],point:'Distingue preferência da área do diploma e exigência de habilitação relacionada à natureza do exame.'}],overlapTriage:{method:'Jaccard para seleção de leitura dirigida; afinidade lexical não prova repetição semântica.',directedPairReadings,mostSimilarPairs:pairs.sort((a,b)=>b.jaccard-a.jaccard).slice(0,15)},appLogicUnchanged:true,bankVersion:312,appVersion:319,cacheVersion:336,remaining:{candidateLots:4,candidateQuestions:189,provisionalItemsNotYetRead:61},limits:'Conclui apenas o primeiro lote. Os 250 itens restantes ainda exigem decisões próprias; ausência de duplicata exata não certifica ausência de redundância conceitual. Nível superior é avaliação editorial, sem calibração psicométrica ou garantia de erro zero.'};
 fs.writeFileSync('relatorios/Verificacao_Processual_Penal_Ajustes_Lote_1_2026-12-12.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:50,distribution,historyCases,similar:result.overlapTriage.mostSimilarPairs},null,2));
}finally{fs.unlinkSync(temp);}
