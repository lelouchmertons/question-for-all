import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';
const read=n=>JSON.parse(fs.readFileSync('relatorios/'+n));
const baseline='b109a23',temp='dist/assets/.constitucional-fechamento-geral-baseline.mjs';
assert(!fs.existsSync(temp));
fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
try{
 const {questionBank:old}=await import(pathToFileURL(process.cwd()+'/'+temp));
 const previous=new Map(old.questions.map(q=>[q.id,q]));
 const subject=now.questions.filter(q=>q.subjectId==='direito-constitucional'),byNumber=new Map(subject.map(q=>[q.number,q]));
 const c1=read('Constitucional_Conferencia_Complementar_Lote_1_2026-12-10.json'),c2=read('Constitucional_Conferencia_Complementar_Lote_2_2026-12-11.json');
 const authorNames=['Autoria_Constitucional_Ajustes_Lote_1_2026-12-10.json','Autoria_Constitucional_Ajustes_Lote_2_2026-12-11.json','Autoria_Constitucional_Dirigidos_Lote_3_2026-12-11.json','Autoria_Constitucional_Dirigidos_Lote_4_2026-12-11.json','Autoria_Constitucional_Dirigidos_Lote_5_2026-12-11.json'];
 const authors=authorNames.map(read),extra=read('Constitucional_Fechamento_Pontual_2026-12-11.json');
 const chronological=[...authors[0].items,...c1.normativeCorrections,...authors[1].items,...c2.normativeCorrections,...authors[2].items,...authors[3].items,...authors[4].items,...extra.items];
 const registry=new Map(chronological.map(item=>[item.question.id,item]));assert.equal(registry.size,228);
 const preserved=[...c1.items,...c2.items].filter(item=>item.decision==='preserve');assert.equal(preserved.length,22);
 assert.equal(subject.length,250);assert.equal(now.questions.length,5350);assert.equal(old.questions.length,5350);
 const changed=now.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previous.get(q.id)));
 assert.deepEqual(new Set(changed.map(q=>q.id)),new Set(registry.keys()));
 for(const q of now.questions){const before=previous.get(q.id);assert(before);for(const key of ['id','number','subjectId','topic','area'])assert.equal(q[key],before[key]);if(q.subjectId!=='direito-constitucional')assert.deepEqual(q,before);}
 for(const [id,item] of registry){assert.deepEqual(subject.find(q=>q.id===id),item.question);assert(item.legalBasis);assert.equal(item.rationales.length,5);assert.equal(item.rationales.filter(r=>r.correct).length,1);assert.equal(item.rationales.find(r=>r.correct).letter,item.question.answer);}
 for(const item of preserved)assert.deepEqual(subject.find(q=>q.id===item.id),previous.get(item.id));
 assert.equal(new Set([...registry.keys(),...preserved.map(x=>x.id)]).size,250);
 const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
 const groups=[
  ['Princípios fundamentais',25,[...range(1,5),...range(51,60)]],
  ['Direitos e garantias fundamentais, sociais e políticos',80,[...range(6,18),21,22,...range(25,31),34,35,...range(71,80),...range(101,150),...range(226,240)]],
  ['Nacionalidade',25,[19,20,32,33,...range(61,70)]],
  ['Organização do Estado e competências federativas',55,[23,24,...range(36,41),...range(81,90),...range(151,165),...range(209,215)]],
  ['Administração Pública e servidores',45,[...range(42,47),...range(166,208),223,224,225]],
  ['Segurança Pública',20,[48,49,50,...range(91,100),...range(216,222),...range(241,250)]]
 ];
 const assigned=groups.flatMap(g=>g[2]);assert.equal(assigned.length,250);assert.equal(new Set(assigned).size,250);assert.deepEqual([...assigned].sort((a,b)=>a-b),range(1,250));
 const distribution=groups.map(([name,indicativeTarget,numbers])=>({name,count:numbers.length,percentage:numbers.length/2.5,indicativeTarget,targetDifference:numbers.length-indicativeTarget,numbers}));
 const anchors=[
 ['Fundamentos, objetivos, soberania popular, Poderes e relações internacionais',[1,2,3,4,5,51,52,53,54,55,57,58,59,60]],
 ['Igualdade e legalidade',[6,101,131]],
 ['Consciência, religião, expressão e resposta',[7,28,29,102,104,132,133,226]],
 ['Inviolabilidade domiciliar, reunião e associação',[8,9,10,137,138,139,140]],
 ['Propriedade, intimidade, informação e dados pessoais',[11,18,30,135,136,227,229]],
 ['Petição e remédios constitucionais',[12,13,14,15,16,17,111,112,113]],
 ['Acesso à Justiça, juiz natural, defesa, prova e presunção de inocência',[25,26,27,105,106,107,108,147,230,232]],
 ['Garantias penais, prisão, liberdade e assistência jurídica',[109,110,141,142,143,144,145,146,148,149,150,233,234,235,236,237,238,239,240,249]],
 ['Tratados de direitos humanos',[114]],
 ['Direitos sociais',[115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130]],
 ['Direitos políticos, elegibilidade e partidos',[21,22,34,35,71,72,73,74,75,76,77,78,79,80]],
 ['Nacionalidade originária e naturalização',[19,32,61,62,67,70]],
 ['Cargos privativos, portugueses, extradição e perda de nacionalidade',[20,33,63,64,65,66,68,69]],
 ['Entes federativos, Distrito Federal e territórios',[23,39,81,82,90,214]],
 ['Competências materiais da União, comuns e legislativas privativas',[36,37,83,84,151,152,153,209,210,211]],
 ['Competência concorrente e suplementação',[38,85,154,155,212]],
 ['Municípios, competência local, criação, controle e organização',[24,41,86,88,156,157,158,159,162,213]],
 ['Estados, gás canalizado e regiões metropolitanas',[89,163,164,165]],
 ['Intervenção',[40,160,161,215]],
 ['Princípios administrativos e publicidade',[42,166,199,200,201,224]],
 ['Acesso a cargos, reserva de vagas e concurso',[167,168,169,170,171,196,202,203,204,225]],
 ['Contratação temporária',[47,197,205]],
 ['Remuneração, teto, subteto e acumulação',[43,44,172,173,174,175,206]],
 ['Responsabilidade, improbidade e prescrição',[176,177,180,198,207,208]],
 ['Usuários de serviços, informações e participação',[178,179,223]],
 ['Política remuneratória, escolas e mandato eletivo',[181,182,183,184,185]],
 ['Estabilidade, perda do cargo e previdência',[45,186,187,188,189,190,191,192]],
 ['Administração fazendária e autonomia por contrato',[193,194,195]],
 ['Finalidades e cooperação em Segurança Pública',[48,91,216]],
 ['Polícia Federal e ressalvas de competência',[49,92,217,241,242]],
 ['PRF, organização policial e cooperação autorizada',[96,97,218,244]],
 ['Polícias civis, militares e bombeiros',[93,94,95,219,220,243]],
 ['Guardas e polícias municipais',[50,98,221,247]],
 ['Polícias penais, trânsito e subsídio',[99,100,222,245,246,248]]
 ];
 const coverage=anchors.map(([topic,numbers])=>({topic,status:'present',anchors:numbers.map(n=>{const q=byNumber.get(n);assert(q);return {number:n,id:q.id,topic:q.topic,area:q.area};})}));
 const plan=read('Constitucional_Pendencias_Dirigidas_2026-12-11.json');assert.equal(plan.remainingEditorialItems,0);
 const result={date:'2026-12-11',baseline,status:'completed_pending_live_verification',scope:'Fechamento dos cinco lotes constitucionais e dos achados complementares efetivamente registrados; não é certificação psicométrica.',siteTotal:5350,constitutionalTotal:250,uniqueQuestionsChanged:228,questionsPreserved:22,otherSubjectQuestionsUnchanged:5100,initialSelected:91,directedEditorialItems:134,additionalNormativeOnlyNumbers:[96,97,248],closureRefinementNumber:173,closureRefinementOverlapsDirectedSelection:true,countsNotAddedTwice:true,newQuestions:0,renumberedQuestions:0,allIdsNumbersTopicsAreasPreserved:true,unresolvedMappedFindings:0,pendingLots:[],finalRecords:[...registry].map(([id,item])=>({id,number:item.question.number,version:item.question.contentVersion,legalBasis:item.legalBasis})),preservedItems:preserved,distribution,distributionAssessment:'As cotas iniciais eram indicativas e não foram atingidas. A distribuição real acima foi mantida nesta revisão editorial; não representa frequência empírica de uma banca. Há presença dos seis macroblocos do edital informado. Não foi feita redistribuição silenciosa nem prometida cobertura exaustiva de todo artigo.',coverage,verification:'Verificacao_Constitucional_Dirigidos_Lote_5_2026-12-11.json',sources:['https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm','https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm','https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=3874667&numeroProcesso=612975&numeroTema=377','https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4144344&numeroTema=612'],limits:['Presença temática é demonstrada por questões identificadas; não prova domínio de todo subdispositivo ou de edital futuro.','A leitura editorial e jurídica não permite garantir dificuldade uniforme ou desempenho em ampla concorrência.','Os 22 itens preservados foram relidos e mantidos como questões de base, sem erro jurídico identificado nesta conferência.','Conclui apenas o planejamento constitucional desta revisão; não declara encerradas revisões pendentes de outras matérias.']};
 fs.writeFileSync('relatorios/Fechamento_Constitucional_2026-12-11.json',JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({status:result.status,changed:registry.size,preserved:preserved.length,coverageRows:coverage.length,distribution:distribution.map(({name,count})=>({name,count})),pendingLots:[]},null,2));
}finally{fs.unlinkSync(temp);}
