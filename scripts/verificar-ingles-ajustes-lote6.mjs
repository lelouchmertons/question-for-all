import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as current} from '../dist/assets/questions.js';
import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
import {applyEnglishClosing,englishSkillGroups} from '../dist/assets/ingles-fechamento-final.js';
const baseline='61ab171',temp='dist/assets/.ingles-l6-baseline.mjs';
assert(!fs.existsSync(temp));
fs.writeFileSync(temp,execFileSync('git',['show',`${baseline}:dist/assets/questions.js`],{encoding:'utf8',maxBuffer:25*1024*1024}));
const withoutLayout=q=>{const{number,area,...content}=q;return content;};
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const previous=new Map(old.questions.map(q=>[q.id,q]));
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Ingles_Ajustes_2026-12-10.json'));
 const expected=new Set(plan.lots[5].items.map(i=>i.id));assert.equal(expected.size,50);
 const allAuthors=Array.from({length:6},(_,i)=>JSON.parse(fs.readFileSync(`relatorios/Autoria_Ingles_Ajustes_Lote_${i+1}_2026-12-10.json`)));
 const author=allAuthors[5];assert.equal(author.items.length,50);
 assert.equal(current.questions.length,5350);assert.equal(new Set(current.questions.map(q=>q.id)).size,5350);
 const changed=current.questions.filter(q=>JSON.stringify(withoutLayout(q))!==JSON.stringify(withoutLayout(previous.get(q.id))));
 assert.deepEqual(new Set(changed.map(q=>q.id)),expected);
 const nonEnglish=current.questions.filter(q=>q.subjectId!=='ingles');assert.equal(nonEnglish.length,5050);
 for(const q of nonEnglish)assert.deepEqual(q,previous.get(q.id));
 const english=current.questions.filter(q=>q.subjectId==='ingles'),byId=new Map(english.map(q=>[q.id,q]));assert.equal(english.length,300);assert(english.every((q,i)=>q.number===i+1));
 assert(english.every(q=>/^ingles-ajustes-20261210-l[1-6]$/.test(q.contentVersion)));
 const allAuthored=allAuthors.flatMap(a=>a.items);assert.equal(allAuthored.length,300);assert.deepEqual(new Set(allAuthored.map(i=>i.question.id)),new Set(byId.keys()));
 const stems=new Set(),signatures=new Set();let preservedProgressCases=0,replacedProgressCases=0;const lengthAlerts=[];const optionSetGroups=new Map();
 for(const item of allAuthored){
  const q=byId.get(item.question.id),before=previous.get(q.id);assert.deepEqual(withoutLayout(q),withoutLayout(item.question));
  assert.equal(q.options.length,5);assert.deepEqual(q.options.map(o=>o.letter),[...'ABCDE']);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);
  assert(q.explanation.length>100);assert.equal(item.rationales.length,5);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,q.answer);assert.equal(new Set(item.rationales.map(r=>r.reason)).size,5);assert(item.rationales.every(r=>r.reason.length>15));
  const stem=norm(q.stem);assert(!stems.has(stem),`Enunciado duplicado: ${q.id}`);stems.add(stem);
  const sig=JSON.stringify([stem,q.options.map(o=>norm(o.text)).sort()]);assert(!signatures.has(sig));signatures.add(sig);
  const wrongSet=JSON.stringify(q.options.filter(o=>o.letter!==q.answer).map(o=>norm(o.text)).sort());const group=optionSetGroups.get(wrongSet)||[];group.push(q.id);optionSetGroups.set(wrongSet,group);
  const correct=q.options.find(o=>o.letter===q.answer),wrong=q.options.filter(o=>o.letter!==q.answer);if(correct.text.length>1.65*Math.max(...wrong.map(o=>o.text.length)))lengthAlerts.push(q.id);
  for(const option of before.options){
   const record={selected:option.letter,status:option.letter===before.answer?'correct':'wrong'},saved={[progressKey(before)]:record};const snapshot=JSON.stringify(saved);
   if(expected.has(q.id)){assert.equal(progressRecord(saved,q),undefined);assert.notEqual(progressKey(q),progressKey(before));replacedProgressCases++;}
   else{assert.equal(progressKey(q),progressKey(before));assert.deepEqual(progressRecord(saved,q),record);preservedProgressCases++;}
   assert.equal(JSON.stringify(saved),snapshot);
  }
 }
 assert.equal(lengthAlerts.length,0);assert.equal(preservedProgressCases,1250);assert.equal(replacedProgressCases,250);
 const distributions=allAuthors.map(a=>Object.fromEntries([...'ABCDE'].map(l=>[l,a.items.filter(x=>x.question.answer===l).length])));assert(distributions.every(d=>Object.values(d).every(n=>n>=7&&n<=13)));
 const distribution=Object.fromEntries([...'ABCDE'].map(l=>[l,english.filter(q=>q.answer===l).length]));assert(Object.values(distribution).every(n=>n>=45&&n<=75));
 const answerSequence=english.map(q=>q.answer);let run=1,maxRun=1;for(let i=1;i<answerSequence.length;i++){run=answerSequence[i]===answerSequence[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}
 const periodicAgreement=Object.fromEntries([5,10,25,50].map(n=>[n,answerSequence.slice(n).filter((a,i)=>a===answerSequence[i]).length/(300-n)]));assert(Object.values(periodicAgreement).every(v=>v<0.45));
 const ranges=englishSkillGroups.map(area=>{const qs=english.filter(q=>q.area===area);assert(qs.length>0);assert.equal(qs.at(-1).number-qs[0].number+1,qs.length);return{area,count:qs.length,first:qs[0].number,last:qs.at(-1).number};});
 const simulated=structuredClone(old),updates=new Map(author.items.map(i=>[i.question.id,i.question]));simulated.questions=simulated.questions.map(q=>updates.get(q.id)||q);applyEnglishClosing(simulated);assert.deepEqual(simulated.questions,current.questions);
 const snapshot=JSON.stringify(simulated);applyEnglishClosing(simulated);assert.equal(JSON.stringify(simulated),snapshot);
 const oldApp=execFileSync('git',['show',`${baseline}:dist/assets/app.js`],{encoding:'utf8'});assert.equal(fs.readFileSync('dist/assets/app.js','utf8').replaceAll('questions.js?v=296','questions.js?v=295'),oldApp);
 assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=303'));const sw=fs.readFileSync('dist/sw.js','utf8');for(const s of ['caderno330-v320','assets/ingles-ajustes-lote6.js?v=1','assets/ingles-fechamento-final.js?v=1','assets/questions.js?v=296','assets/app.js?v=303'])assert(sw.includes(s));
 assert.equal(plan.completedBatches,6);assert.equal(plan.remainingBatches,0);assert(plan.lots.every(l=>l.status==='completed'));

 // Testemunhas escolhidas pela operação efetivamente cobrada, e não por busca de palavras.
 const coverageRows=[
  ['Compreensão e interpretação',[101,105,252,256,297,300],'Comparar informações, inferir dentro do alcance e sintetizar a passagem.'],
  ['Vocabulário geral, formal, técnico e científico',[2,10,147,169,246,249],'Interpretar significado e limites de termos nos contextos fornecidos.'],
  ['Classes de palavras',[21,22,23,228],'Distinguir função de substantivo, adjetivo, advérbio e auxiliar.'],
  ['Flexões nominais',[203,271],'Não contável e plurais analyses/criteria em construção formal.'],
  ['Flexões verbais',[222,272,271],'Concordar o verbo com o núcleo do sujeito, não com termo interveniente.'],
  ['Pronomes pessoais',[26,273],'Forma objetiva e identificação do destinatário na coordenação.'],
  ['Pronomes e determinantes possessivos',[27,29],'Resolver propriedade e uso de their com referência explicitada.'],
  ['Demonstrativos',[254,274],'Distinguir retomada nominal e resumo de proposição.'],
  ['Indefinidos e quantificação',[30,224,260],'Interpretar neither, each e negação parcial.'],
  ['Pronomes relativos',[28,212,215],'Restrição, preposição com whom e posse com whose.'],
  ['Adjetivos e advérbios',[22,226,227,228,229,230],'Classe, posição e escopo; hard/hardly e late/lately.'],
  ['Comparativos',[31,33,34,35,275],'Comparação, quantidades e limites da inferência comparativa.'],
  ['Superlativos',[32],'Preservar o universo de comparação de most accurate.'],
  ['Preposições',[36,37,38,39,212,213],'Regência, prazo, temperatura, local e relativo preposicionado.'],
  ['Conjunções coordenativas',[80,258],'Requisitos cumulativos com and e negativa coordenada neither/nor.'],
  ['Conjunções subordinativas',[25,42,77,160,231],'Causa, concessão e condição sem inversão de sentido.'],
  ['Presente simples',[51,261,272],'Rotina e concordância no presente.'],
  ['Passado simples',[53,239],'Eventos em período passado fechado e alteração apenas de voz.'],
  ['Futuro simples',[24,99,262],'Consequência futura e evento futuro posterior a uma atividade.'],
  ['Presente contínuo',[51,52,237],'Atividade em curso e situação temporária.'],
  ['Passado contínuo',[58,263],'Atividade em andamento, simultaneidade e marco interruptor.'],
  ['Futuro contínuo',[59,262],'Atividade em curso num marco futuro, sem inferir conclusão.'],
  ['Present perfect',[54,264],'Período aberto e estado que alcança o presente.'],
  ['Past perfect',[55,94,264],'Anterioridade e duração até um marco passado.'],
  ['Modal can',[266],'Capacidade atual, contrastada com capacidade geral passada.'],
  ['Modal could',[242,266],'Capacidade hipotética e capacidade geral passada.'],
  ['Modal may',[64,267],'Possibilidade epistêmica e seu contraste com permissão.'],
  ['Modal might',[191],'Explicação possível e parcial, sem causalidade integral demonstrada.'],
  ['Modal must',[61,269],'Obrigação versus dedução, inclusive sobre passado.'],
  ['Modal shall',[91,268],'Sugestão inclusiva e força normativa explicitada.'],
  ['Modal should',[62,236],'Recomendação e avaliação de prática passada não cumprida.'],
  ['Modal will',[24,99,262],'Referência futura e consequência em condição aberta.'],
  ['Modal would',[60,270,282],'Futuro do passado, hábito passado e consequência contrafactual.'],
  ['Voz ativa e passiva',[66,98,237,238,239,240,265],'Preservar paciente, agente disponível, modalidade e cronologia.'],
  ['Imperativo',[71,72,73,74,75],'Interpretar instrução, ordem, negação, prazo e exceção.'],
  ['Zero conditional',[76,244],'Regra habitual aplicada a condição descrita.'],
  ['First conditional',[77,241],'Condição futura aberta e requisitos adicionais.'],
  ['Second conditional',[78,242],'Hipótese remota no presente, sem declarar impossibilidade.'],
  ['Third conditional',[79,97,243],'Alternativa passada contrafactual.'],
  ['Condicionais mistas',[245,282],'Distinguir condição passada/efeito presente e traço presente/ato passado.'],
  ['Phrasal verbs frequentes',[81,82,83,84,85,100,276,277,278,279,280],'Distinguir sentidos contextuais, polissemia e combinações de partículas.'],
  ['Formação de sentenças',[23,49,93,293],'Nominalização, inversão, finitude e agente de oração participial.'],
  ['Ordem das palavras',[49,86,212,292,293],'Inversão da principal, ordem indireta e relativo com preposição.'],
  ['Conectores lógico-textuais',[41,42,44,160,231,232,233,234,235,294],'Causa, contraste, premissa, adição e ligação entre argumentos.'],
  ['Discurso direto e indireto',[60,86,87,291,292],'Declaração, pergunta, ordem negativa, negação atribuída e backshift.'],
  ['Question tags',[88,89,90,91,92],'Auxiliar, pronome, polaridade negativa e sugestão com let’s.'],
  ['Sinonímia contextual',[147,169,289],'Reformular significado sem acrescentar certeza ou preferência.'],
  ['Antonímia contextual',[16,288],'Distinguir aumento de queda e tentative de definitive.'],
  ['Cognatos',[286],'Preservar pertinência no cognato relevant/relevante.'],
  ['Falsos cognatos',[6,7,10,287,290],'Distinguir eventually, actually, comprehensive, sensible e pretend.'],
  ['Dedução de significado pelo contexto',[9,10,276,287,289],'Selecionar acepção pelo complemento e relações da passagem.'],
  ['Coesão textual',[103,118,148,254,274,295],'Resolver referentes, former/latter, demonstrativos e elipse com so.'],
  ['Coerência textual',[105,252,255,256,294,300],'Reconstruir argumento, escolher título, relacionar falas e sintetizar.']
 ];
 const matrix=coverageRows.map(([topic,ns,operation])=>({topic,operation,witnesses:ns.map(n=>{const id='ingles-'+String(n).padStart(3,'0'),q=byId.get(id);assert(q,topic+' '+id);return{id,sourceNumber:n,displayNumber:q.number,area:q.area,questionTopic:q.topic};})}));assert.equal(matrix.length,53);
 const distributionComparison=ranges.map((r,i)=>({...r,initialTarget:plan.targets[i][1],difference:r.count-plan.targets[i][1]}));
 fs.writeFileSync('relatorios/Matriz_Cobertura_Ingles_Fechamento_2026-12-10.json',JSON.stringify({date:'2026-12-10',scope:'Recorte de Língua Inglesa de Perito fornecido pelo usuário; desdobramento em 53 habilidades.',status:'witnesses_present',rows:matrix,primaryDistribution:distributionComparison,limits:'As testemunhas foram selecionadas por leitura do exercício; não são todas as questões de cada habilidade. Grupos primários não excluem habilidades secundárias. As metas iniciais eram editoriais; os desvios finais estão explicitados, sem pretensão de frequência empírica de banca.'},null,2)+'\n');
 fs.writeFileSync('relatorios/Organizacao_Ingles_Fechamento_2026-12-10.json',JSON.stringify({date:'2026-12-10',ranges,mapping:current.review.inglesClosing20261210.sourceNumberMapping,idsStable:true,answerOrderUnchangedByLayout:true,progressIdentityUnchangedByLayout:true},null,2)+'\n');
 const result={date:'2026-12-10',baseline,status:'passed',siteTotal:5350,englishTotal:300,contentChangedThisLot:50,previousEnglishContentsPreserved:250,otherSubjectRecordsUnchanged:5050,contentVersionsApplied:300,authorshipRecordsVerified:300,individualDistractorReasons:1200,duplicateEnglishStems:0,duplicateCompleteEnglishItems:0,repeatedWrongOptionSets:[...optionSetGroups.values()].filter(a=>a.length>1),distribution,lotDistributions:distributions,maxEqualAnswerRunAfterGrouping:maxRun,periodicAgreement,longCorrectComparedWithAllDistractors:lengthAlerts,preservedProgressCases,replacedProgressCases,oldRecordsPreserved:true,newContentDoesNotInheritOldAnswers:true,layoutIdempotent:true,groupedDisplayNumbers:true,coverageRows:matrix.length,appLogicUnchanged:true,cacheVersion:320,bankVersion:296,appVersion:303,completedLots:6,remainingLots:0,primaryDistribution:distributionComparison,limits:'Checagem estrutural integral e confronto dos 300 conteúdos com as autorias dos seis lotes. Revisão editorial de sentido e distratores em cada lote e matriz de cobertura por testemunhas. Não é aplicação psicométrica, resolução cega por segunda pessoa nem garantia de dificuldade uniforme ou ausência absoluta de erro.'};
 fs.writeFileSync('relatorios/Verificacao_Ingles_Ajustes_Lote_6_2026-12-10.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
}finally{fs.unlinkSync(temp);}
