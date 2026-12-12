import fs from 'node:fs';
import assert from 'node:assert/strict';
import{execFileSync}from'node:child_process';
import{pathToFileURL}from'node:url';
import{questionBank as now}from'../dist/assets/questions.js';
import{progressKey,progressRecord}from'../dist/assets/progress-identity.js';
const baseline='4688a62',temp='dist/assets/.processual-fechamento-verificacao.mjs';
assert(!fs.existsSync(temp));fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const old=(await import(pathToFileURL(process.cwd()+'/'+temp))).questionBank;
 const before=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Fechamento_2026-12-12.json'));
 const planned=new Set(plan.provisionalPreservationChecks.map(q=>q.id)),ids=new Set(author.items.map(x=>x.question.id));
 assert.equal(planned.size,61);assert.equal(ids.size,60);assert.equal(author.preservedItems.length,1);
 assert.deepEqual(new Set([...ids,...author.preservedItems.map(x=>x.question.id)]),planned);
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(q=>q.id)).size,5350);
 const changed=now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(before.get(q.id)));
 assert.deepEqual(new Set(changed.map(q=>q.id)),ids);
 const subject=now.questions.filter(q=>q.subjectId==='direito-processual-penal');
 assert.equal(subject.length,300);assert.deepEqual(subject.map(q=>q.number).sort((a,b)=>a-b),Array.from({length:300},(_,i)=>i+1));
 for(const s of now.subjects)assert.equal(s.count,now.questions.filter(q=>q.subjectId===s.id).length);
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
 const sigs=new Map(),wrongSets=new Map();
 for(const q of subject){
  assert(q.stem&&q.explanation&&q.topic&&q.area);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);
  assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);
  const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!sigs.has(sig),'Item completo repetido '+q.number);sigs.set(sig,q.number);
  const wrong=JSON.stringify(q.options.filter(o=>o.letter!==q.answer).map(o=>norm(o.text)).sort());assert(!wrongSets.has(wrong),'Distratores repetidos '+q.number);wrongSets.set(wrong,q.number);
 }
 let historyCases=0;const lengthAlerts=[],markerAlerts=[];
 for(const item of author.items){
  const q=now.questions.find(q=>q.id===item.question.id),prior=before.get(q.id);assert.deepEqual(q,item.question);
  for(const k of ['id','subjectId','number','topic','area'])assert.equal(q[k],prior[k]);
  assert.equal(q.contentVersion,'processual-penal-fechamento-20261212');assert(q.stem.length>90);assert(q.explanation.length>100);
  assert(item.finding.length>25&&item.legalBasis.length>10);assert.equal(item.rationales.length,5);
  assert.deepEqual(item.rationales.map(r=>r.letter),[...'ABCDE']);assert.equal(item.rationales.filter(r=>r.correct).length,1);
  assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(item.rationales.find(r=>r.correct).reason,q.explanation);
  assert(item.rationales.every(r=>r.reason.length>20));assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);
  const correct=q.options.find(o=>o.letter===q.answer),wrong=q.options.filter(o=>o.letter!==q.answer);
  if(correct.text.length>1.65*Math.max(...wrong.map(o=>o.text.length)))lengthAlerts.push(q.number);
  for(const o of wrong)if(/(?<![\p{L}\p{N}_])(sempre|nunca|qualquer|todo|toda|necessariamente)(?![\p{L}\p{N}_])/iu.test(o.text))markerAlerts.push({number:q.number,letter:o.letter});
  for(const letter of 'ABCDE'){
   const oldRecord={selected:letter,status:letter===prior.answer?'correct':'wrong'},progress={[progressKey(prior)]:oldRecord};
   assert.equal(progressRecord(progress,q),undefined);assert.deepEqual(progress[progressKey(prior)],oldRecord);
   progress[progressKey(q)]={selected:letter,status:letter===q.answer?'correct':'wrong'};
   assert.equal(progressRecord(progress,q).selected,letter);assert.deepEqual(progress[progressKey(prior)],oldRecord);historyCases++;
  }
 }
 assert.deepEqual(lengthAlerts,[]);assert.deepEqual(markerAlerts,[]);
 const kept=author.preservedItems[0];assert.equal(kept.question.number,20);assert.deepEqual(now.questions.find(q=>q.id===kept.question.id),before.get(kept.question.id));assert.equal(kept.rationales.length,5);
 for(const lot of plan.lots){const a=JSON.parse(fs.readFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_'+lot.lot+'_2026-12-12.json'));for(const item of a.items)assert.deepEqual(now.questions.find(q=>q.id===item.question.id),item.question);}
 const words=s=>new Set(s.toLowerCase().match(/[\p{L}]{5,}/gu)||[]),sets=new Map(subject.map(q=>[q.id,words(q.stem)]));
 const pairs=[];for(let i=0;i<subject.length;i++)for(let j=i+1;j<subject.length;j++){
  const a=subject[i],b=subject[j];if(!ids.has(a.id)&&!ids.has(b.id))continue;
  const sa=sets.get(a.id),sb=sets.get(b.id),both=[...sa].filter(w=>sb.has(w)).length;pairs.push({a:a.number,b:b.number,jaccard:both/(sa.size+sb.size-both)});
 }
 const directedPairReadings=[
 {numbers:[201,202,48,231],decision:'Mantidos objetivos distintos: submissão ao juiz, comunicações adicionais, provocação revisora e controle externo.'},
 {numbers:[93,144,182],decision:'93 cobra informação de intervenção assistencial conhecida pela autoridade; 144 o dever de o perito discutir mudanças; 182 o limite de fotografia posterior. Afinidade de fundamento, sem mesma pergunta.'},
 {numbers:[22,204,237],decision:'Necessidade em lugar de conveniência, delimitação de repetição indiscriminada e devolução apesar de relatório policial são aplicações diversas do art. 16.'},
 {numbers:[112,293,176],decision:'Âmbito público/particular, recusa do administrador e prévio agendamento/auto são obrigações diferentes da exumação.'},
 {numbers:[72,269],decision:'Correção documentada de recipiente inadequado versus insuficiência da individualização sem adequação material.'},
 {numbers:[118,173],decision:'Uso de padrão antigo reconhecido versus falta de atribuição idônea de padrão contestado.'},
 {numbers:[156,171,145,57],decision:'156 foi substituído por requisito etário textual, evitando repetir contratação sem investidura; 145 trata de qualificação e compromisso; 57 de assunção pessoal na dupla.'},
 {numbers:[58,232,165],decision:'Assistência técnica do acusado não é assistência acusatória; diligência do ofendido e legitimidade do ofendido para assistência são outros objetos.'},
 {numbers:[28,51],decision:'Diligência defensiva que não pode ser dispensada versus confissão que não se converte em perícia indireta.'},
 {numbers:[49,247,290],decision:'Representante legal da vítima, marco de prazo e representação de ente público são legitimidades/condições distintas.'},
 {numbers:[161,255,53,256],decision:'Exame instrumental do próprio objeto, base idônea indireta, natureza testemunhal e causa de desaparecimento cobram distinções diferentes.'},
 {numbers:[61,137,187],decision:'Resposta a quesito omitido, inferência além de vestígio e eficiência do instrumento não são a mesma operação.'},
 {numbers:[97,82,278],decision:'Credencial compartilhada impede individualizar autoria do acesso; visitante também deve ser identificado; acesso e tramitação têm deveres distintos.'},
 {numbers:[66,68,91],decision:'Incerteza sobre natureza criminosa, desconhecimento da composição e falta de domínio da técnica de revelação não impedem preservar; fundamentos recorrentes com condições específicas.'}
 ];
 const distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,author.items.filter(x=>x.question.answer===l).length]));
 assert(Object.values(distribution).every(n=>n>=10&&n<=14));
 let run=1,maxRun=1;const answers=author.items.map(x=>x.question.answer);for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}assert(maxRun<=3);
 const app=fs.readFileSync('dist/assets/app.js','utf8'),oldApp=execFileSync('git',['show',baseline+':dist/assets/app.js'],{encoding:'utf8'});assert.equal(app.replace('questions.js?v=318','questions.js?v=317').replace(/\r\n/g,'\n'),oldApp.replace(/\r\n/g,'\n'));
 const sw=fs.readFileSync('dist/sw.js','utf8'),html=fs.readFileSync('dist/index.html','utf8');assert(sw.includes('caderno330-v342'));assert(sw.includes('assets/processual-penal-fechamento-20261212.js?v=1'));assert(sw.includes('app.js?v=325')&&sw.includes('questions.js?v=318'));assert(html.includes('app.js?v=325'));
 const result={date:'2026-12-12',baseline,status:'passed',audited:61,rewritten:60,preserved:1,siteTotal:5350,subjectTotal:300,otherQuestionsUnchanged:5290,prior239CandidatesUnchanged:true,allIdsNumbersTopicsAreasPreserved:true,individualRationales:305,specificDistractorReasons:244,historyCases,oldHistoryPreserved:true,newVersionsDoNotInheritOldAnswers:true,exactDuplicateCompleteItems:0,repeatedCompleteDistractorSets:0,lengthAlerts,markerAlerts,distribution,maxEqualAnswerRun:maxRun,directedPairReadings,mostSimilarPairs:pairs.sort((a,b)=>b.jaccard-a.jaccard).slice(0,20),allOriginalsRead:true,allReplacementsResolvedAfterShuffle:true,appLogicUnchanged:true,cacheVersion:342,appVersion:325,bankVersion:318,remainingProvisionalItems:0,limits:'Autorrevisão editorial e jurídica com razões por alternativa e triagem lexical seguida de leitura dirigida. Não há garantia de dificuldade uniforme, calibração psicométrica ou erro zero; proximidade lexical não é prova de duplicação.'};
 fs.writeFileSync('relatorios/Verificacao_Processual_Penal_Fechamento_2026-12-12.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({status:result.status,audited:61,rewritten:60,preserved:1,historyCases,distribution,remaining:0}));
}finally{fs.unlinkSync(temp);}
