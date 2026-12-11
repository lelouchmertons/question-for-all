import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Penal_Ajustes_2026-12-11.json'));
const qs=questionBank.questions.filter(q=>q.subjectId==='direito-penal'),byNumber=new Map(qs.map(q=>[q.number,q]));
assert.equal(qs.length,250);assert.equal(byNumber.size,250);
const rewritten=new Set(),reports=[];
for(let n=1;n<=5;n++){
 const path=`relatorios/Autoria_Penal_Ajustes_Lote_${n}_2026-12-11.json`,r=JSON.parse(fs.readFileSync(path));reports.push(path);
 assert.equal(r.items.length,n===5?26:50);
 for(const x of r.items){assert(!rewritten.has(x.question.id));rewritten.add(x.question.id);assert.deepEqual(byNumber.get(x.question.number),x.question);}
}
assert.equal(rewritten.size,226);
const preserved=plan.provisionalPreservationChecks.filter(q=>q.status==='preserve_as_foundational');assert.equal(preserved.length,24);
assert.deepEqual(new Set([...rewritten,...preserved.map(q=>q.id)]),new Set(qs.map(q=>q.id)));
assert.equal(plan.remaining.confirmedRepairQuestions,0);assert.equal(plan.remaining.provisionalItemsNotYetRead,0);
const coverage=[
 {heading:'Infração penal: elementos e espécies',examples:[1,8,9,10,15,16,26]},
 {heading:'Sujeitos ativo e passivo',examples:[190,191,193,195,211]},
 {heading:'Tipicidade',examples:[17,26,27,85,99,145,146]},
 {heading:'Ilicitude',examples:[20,21,22,28,29,30,31,32,33]},
 {heading:'Culpabilidade',examples:[19,23,24,25,34,35,36,37,38,39,40,41,42,43,44]},
 {heading:'Punibilidade',examples:[50,121,122,130,150,248,249,250]},
 {heading:'Crimes contra a pessoa',examples:[51,52,53,54,55,56,57,58,59,60,61,62,69,70,71,74,75,76,77,93,211]},
 {heading:'Crimes contra o patrimônio',examples:[82,84,87,88,89,90,91,92,97,101,103,104,106,107,108,111,113,126,127,128,129]},
 {heading:'Crimes contra a fé pública',examples:[131,133,134,135,136,137,138,139,140,142,143,144,151,152,226]},
 {heading:'Crimes contra a Administração Pública',examples:[156,157,158,159,160,161,162,163,164,165,166,167,168,169,171,173,174,177,178,180,181,182,183,186,188,189,191,193,196]}
].map(c=>({...c,items:c.examples.map(n=>{assert(byNumber.has(n));const q=byNumber.get(n);return{number:n,id:q.id,area:q.area};})}));
const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),stems=new Set,items=new Set;
for(const q of qs){assert(q.stem&&q.explanation);assert.equal(q.options.length,5);assert.equal(new Set(q.options.map(o=>norm(o.text))).size,5);assert(q.options.some(o=>o.letter===q.answer));assert(!stems.has(norm(q.stem)));stems.add(norm(q.stem));const sig=JSON.stringify([norm(q.stem),q.options.map(o=>norm(o.text)).sort()]);assert(!items.has(sig));items.add(sig);}
const tokens=q=>new Set(q.stem.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{4,}/g)),ts=qs.map(tokens),pairs=[];
for(let i=0;i<qs.length;i++)for(let j=i+1;j<qs.length;j++){const common=[...ts[i]].filter(t=>ts[j].has(t)).length;pairs.push({a:qs[i].number,b:qs[j].number,jaccard:common/(ts[i].size+ts[j].size-common)});}
const specificPairReadings=[
 {numbers:[168,245],decision:'Objetivos distintos após refinamento: 168 exige relação de subordinação; 245 trata da comunicação quando falta poder sancionador.'},
 {numbers:[190,242],decision:'190 aplica caput e equiparação positiva; 242 recusa equiparação por mero fornecimento comercial.'},
 {numbers:[176,237],decision:'176 é base conceitual; 237 aplica forma do § 1º pela frustração do ato.'},
 {numbers:[169,236],decision:'169 identifica a figura de base; 236 examina interesse legítimo e forma do parágrafo único.'},
 {numbers:[159,244],decision:'159 facilita inserção de dados falsos; 244 altera dados corretos, distinguindo programa e conteúdo.'},
 {numbers:[106,217],decision:'106 examina fonte do resgate distinta do sequestrado; 217 trata da consumação sem pagamento.'},
 {numbers:[193,231],decision:'193 distingue sujeitos passivos e bem jurídico; 231 examina natureza particular do objeto sob guarda funcional.'}
];
assert(byNumber.get(168).stem.includes('não lhe é subordinado'));assert(byNumber.get(193).area.includes('Sujeitos passivos'));
const oldFamilyClaims=qs.filter(q=>/arts?\.?\s*181|arts?\.?\s*182|escusas absolutórias|imunidades.*familia/i.test(q.stem+' '+q.explanation));
assert.deepEqual(oldFamilyClaims.map(q=>q.number).sort((a,b)=>a-b),[98,126]);assert(oldFamilyClaims.every(q=>q.explanation.includes('18/11/2026')));
assert(byNumber.get(127).explanation.includes('revogou o § 5º'));assert(byNumber.get(101).explanation.includes('aumento de metade'));
const publicationPath='relatorios/Publicacao_Penal_Ajustes_Lote_5_2026-12-11.json';const published=fs.existsSync(publicationPath)&&JSON.parse(fs.readFileSync(publicationPath,'utf8').replace(/^\uFEFF/,'')).verified&&plan.lots.every(l=>l.status==='published_verified');
const result={date:'2026-12-11',subject:'Direito Penal',status:published?'documented_review_closed_and_publication_verified':'verified_pending_publication',total:250,rewritten:226,preservedFoundational:24,remainingIdentifiedRepairs:0,composition:{initialCandidates:150,complementary:75,incidental:1},reports,coverage,topicCounts:qs.reduce((r,q)=>(r[q.topic]=(r[q.topic]||0)+1,r),{}),answerDistribution:qs.reduce((r,q)=>(r[q.answer]=(r[q.answer]||0)+1,r),{}),structuralChecks:{uniqueIdsAndNumbers:true,uniqueStems:true,exactDuplicateItems:0,fiveDistinctOptionsAndValidKeys:true,allAuthorshipReportsMatchRuntime:true,unreadProvisionalItems:0},overlapReview:{method:'Triagem por interseção/união de palavras de quatro ou mais letras, seguida de contraste dirigido. O índice não prova independência semântica.',mostSimilarPairs:pairs.sort((a,b)=>b.jaccard-a.jaccard).slice(0,10),specificPairReadings},currentNormativeRechecks:{cutoff:'2026-12-11',items:[98,101,126,127],stfSources:JSON.parse(fs.readFileSync('relatorios/Autoria_Penal_Ajustes_Lote_5_2026-12-11.json')).sources.filter(s=>s.includes('stf.')),note:'Questão 98 passou de preservada a corrigida incidentalmente; relatório inicial mantido como retrato histórico.'},contentSHA256:createHash('sha256').update(JSON.stringify(qs)).digest('hex'),publicationVerified:!!published,limits:['Cobertura conferida pelas rubricas de Noções de Direito Penal do edital de perícia fornecido: não é inventário de todo o Código Penal.','Preservados 24 itens de base; dificuldade varia e não houve calibração psicométrica.','Fechamento consolida leituras e reparos dos cinco lotes, com verificações estruturais transversais; não representa nova leitura normativa integral das 250 neste último comando.','Não certifica ausência absoluta de erros nem substitui atualização posterior de legislação e jurisprudência.']};
fs.writeFileSync('relatorios/Fechamento_Penal_Ajustes_2026-12-11.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({status:result.status,total:250,rewritten:226,preserved:24,remaining:0,coverage:coverage.map(x=>x.heading)}));
