import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {questionBank as bank} from '../dist/assets/questions.js';
import {farmaciaReformaLote8 as lot,farmaciaLote8Calculos as author,farmaciaLote8Reparos as repairs} from '../dist/assets/farmacia-reforma-lote8.js';
const planPath='relatorios/Plano_Farmacia_2026-11-30.json';
const plan=JSON.parse(fs.readFileSync(planPath));
const number=t=>Number(t.match(/^[\d.,]+/)[0].replaceAll('.','').replace(',','.'));
// Recomputação separada da resolução exibida: massas, unidades, intervalos e apresentações.
const recomputed=new Map([
 [604,Math.min(24*30,900)/3/(200/5)], [605,Math.min(72*12,800)/2/200],
 [619,Math.ceil(150/(100*2))*3*4], [620,Math.ceil(((120+80)*7/40)/20)*20],
 [644,Math.floor((9600-600)/(120*(1000/500+500/500)))],
 [645,(50*2+30*3)*(30+5)-4750], [649,60*18*(1-0.25)/3/90],
 [650,(600+300*3)/150], [614,(2400/120*15)/60], [615,(0.4*1000/100)*250/80],
 [624,(100*10/50)*5/40], [625,(10*120-5*120)/(20-5)],
 [654,20-350/(1000/10)], [655,625/25-625/(1500/12)],
 [659,450/0.9*3/(3+2)], [660,(500/2000)/(1/100)],
 [629,(210-(35/20)*40)/(35/20)], [630,(300-60)/(2*60)*60],
 [634,(4*80/1000*60)/(400/250)], [635,(250/50)*18*1000/(60*75)],
 [664,(0.08*75)/(50/50)], [665,(4*90/60+2*150/60)*(50/50)],
 [674,2+0.5+(500-75*2)/140], [675,450/6+300/3],
 [609,(80/1000*60)*5], [610,(0.6*70)*(8*1000/1000)/0.8],
 [639,(200*0.02)/0.8], [640,(500*0.015)/0.01-500],
 [669,16*2**(-(20-8)/4)], [670,10*3*8/0.75],
 [679,(120*25/1000)/0.96/0.1], [680,40*200/1000-(40*7.5/1000)/(1/(1+9))]
]);
assert.equal(recomputed.size,32);
const calculations=author.map(([id,stem,options,correct,explanation,reasons,group])=>{
 const calculated=recomputed.get(id),answer=number(options[correct]);
 assert(Math.abs(calculated-answer)<1e-8,`Conta ${id}: ${calculated} / ${answer}`);
 const values=options.map(number);assert(values.every((v,i)=>i===0||v>values[i-1]),`Ordem ${id}`);
 assert.equal(reasons.split(';').length,4,`Quatro erros ${id}`);
 return {id:`farmacia-${id}`,number:id-96,result:calculated,correctOption:options[correct],group,distractorRationale:reasons};
});
assert.equal(repairs.length,7);assert(repairs.every(r=>r[5].length===4));
const planned=plan.batches.find(b=>b.lot===8).items;
assert.deepEqual(lot.map(q=>q.id).sort(),planned.map(q=>q.id).sort());
const pharmacy=bank.questions.filter(q=>q.subjectId==='farmacia');
assert.equal(bank.questions.length,5250);assert.equal(pharmacy.length,1000);
assert.equal(new Set(bank.questions.map(q=>q.id)).size,5250);
const errors=[];for(const q of pharmacy){
 if(!q.stem||!q.explanation||q.options.length!==5||new Set(q.options.map(o=>o.text.trim().toLocaleLowerCase('pt-BR'))).size!==5||!q.options.some(o=>o.letter===q.answer))errors.push(q.id);
}assert.deepEqual(errors,[]);
const duplicate=pharmacy.filter((q,i,a)=>a.findIndex(x=>x.stem.trim().toLowerCase()===q.stem.trim().toLowerCase())!==i).map(q=>q.id);assert.deepEqual(duplicate,[]);
const tmp='dist/assets/_baseline_lote8.mjs';let previous;
try{
 fs.writeFileSync(tmp,execFileSync('git',['show','6e06615:dist/assets/questions.js'],{maxBuffer:30*1024*1024}));
 previous=(await import('../'+tmp+'?check='+Date.now())).questionBank;
}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}
const previousById=new Map(previous.questions.map(q=>[q.id,q]));
const changed=bank.questions.filter(q=>JSON.stringify(q)!==JSON.stringify(previousById.get(q.id)));
assert.deepEqual(changed.map(q=>q.id).sort(),lot.map(q=>q.id).sort());
for(const item of planned){const q=lot.find(q=>q.id===item.id);assert.equal(q.topic,item.currentTopic);assert.equal(q.number,item.baselineDisplayNumber);assert.equal(q.area,item.area);}
const distribution=lot.reduce((a,q)=>(a[q.answer]=(a[q.answer]||0)+1,a),{});
const checks={date:'2026-11-30',lot:8,status:'local_verified_pending_publication',plannedReplacements:32,localizedRepairs:7,changedCount:changed.length,ids:lot.map(q=>q.id),questionBankCount:bank.questions.length,pharmacyCount:pharmacy.length,unexpectedChanges:[],missingChanges:[],invalidRecords:errors,duplicatePharmacyStems:duplicate,answerDistribution:distribution,numericOptionsOrdered:true,calculations,allDistractorsHaveRationale:true,semanticOptionLengths:repairs.map(r=>({id:`farmacia-${r[0]}`,lengths:r[2].map(t=>t.length)})),editorialReview:['Dados suficientes e unidades explícitas em cada exercício de cálculo.','Modelos farmacocinéticos e protocolos hipotéticos definidos no enunciado, sem atribuição a diretrizes reais.','Oito exercícios por grupo: dose/apresentações; diluições/reconstituição; infusões; modelos/formulações.','Sete reparos preservam o núcleo conceitual e eliminam exclusões fáceis ou desalinhamento entre comando e resposta.','IDs, números, assuntos e áreas preservados.'],limits:['Verificação editorial e matemática não equivale a calibração psicométrica.','Esta execução não inclui o complemento dedicado F1–F4 documentado na auditoria normativa.']};
fs.writeFileSync('relatorios/Execucao_Farmacia_Lote_8_2026-11-30.json',JSON.stringify(checks,null,2)+'\n');
fs.writeFileSync('relatorios/Execucao_Farmacia_Lote_8_2026-11-30.txt','LOTE 8 — CÁLCULOS E REPAROS PONTUAIS\nStatus: '+checks.status+'\n32 substituições de cálculos, 7 reparos pontuais; 39 registros alterados e nenhum fora do escopo.\n32 resultados recalculados independentemente, opções numéricas crescentes e quatro razões de descarte registradas por questão.\nBanco: 5.250; Farmácia: 1.000. IDs, numeração, assunto e área mantidos.\nReferências: PNAF, Decreto 7.508, Lei 8.142, NICE NG5; cálculos autorais com premissas explícitas.\nPENDÊNCIA DISTINTA: complemento F1–F4, não incluído neste lote.\n');
const plannedUnion=new Set(plan.batches.flatMap(b=>b.items.map(i=>i.id)));
const missing=[];for(const b of plan.batches)for(const item of b.items){const q=pharmacy.find(q=>q.id===item.id);if(!q||!q.contentVersion?.startsWith(`farmacia-reforma-20261130-l${b.lot}`))missing.push(item.id);}
assert.equal(plannedUnion.size,389);assert.deepEqual(missing,[]);
const extras=['farmacia-164','farmacia-166','farmacia-169','farmacia-280'].filter(id=>!plannedUnion.has(id));
const closure={date:'2026-11-30',status:'local_verified_pending_publication',originalScope:{batches:8,plannedUniqueIds:plannedUnion.size,wholeReplacements:382,localizedRepairs:7,missing,allPlannedVersionsApplied:true},additionalConcreteRepairs:extras,totalUniqueIntervenedIds:new Set([...plannedUnion,...extras]).size,bank:{total:5250,pharmacy:1000,invalidRecords:errors,exactDuplicateStems:duplicate},coverageGap:{topic:'Portaria 344: cobertura dedicada F1–F4 e exemplos de atualizações de 2026',resolved:false,report:'Auditoria_Listas_Portaria_344_2026-11-30.json',includedInOriginalEightBatches:false},verificationLimits:['Fechamento dos IDs, versões e estruturas dos oito lotes; resolução independente das 32 contas deste lote.','Não constitui nova leitura clínica integral das 1.000 questões nem comprovação psicométrica de dificuldade.','Não declara cobertura literal integral de edital de farmacêutico não disponível no repositório.']};
fs.writeFileSync('relatorios/Fechamento_Reforma_Farmacia_2026-11-30.json',JSON.stringify(closure,null,2)+'\n');
fs.writeFileSync('relatorios/Fechamento_Reforma_Farmacia_2026-11-30.txt','FECHAMENTO DOS OITO LOTES ORIGINAIS\n389 IDs planejados contemplados: 382 substituições e 7 reparos. Três IDs adicionais reparados fora do conjunto planejado; 392 IDs ao todo.\nAs oito versões esperadas estão aplicadas; Farmácia permanece com 1.000 questões. Banco completo: 5.250.\nChecagem estrutural dos 1.000 registros: sem alternativa duplicada interna, gabarito inválido ou enunciado exatamente repetido. Isso não mede dificuldade psicométrica ou similaridade semântica.\n\nPENDÊNCIA DE COBERTURA FORA DO ESCOPO ORIGINAL\nF1–F4 e exemplos nominais das atualizações de 2026 ainda exigem complemento dirigido. Não declarar cobertura concluída dessa frente.\n\nLIMITES DA VERIFICAÇÃO\nA conferência transversal verifica execução, versões e estrutura; não é uma nova resolução clínica integral dos 1.000 registros. As 32 contas do lote 8 foram recalculadas.\nStatus: local_verified_pending_publication\n');
plan.execution=plan.execution.filter(e=>e.lot!==8);plan.execution.push({lot:8,date:'2026-11-30',status:checks.status,ids:lot.map(q=>q.id),checks});plan.status='original_scope_complete_pending_publication_with_coverage_gap';
fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
console.log(JSON.stringify({count:changed.length,numerical:calculations.length,distribution,planned:plannedUnion.size,extra:extras,closure:closure.status}));
