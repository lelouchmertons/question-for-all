import fs from 'node:fs';
import assert from 'node:assert/strict';
import {randomInt} from 'node:crypto';
import {rows} from './autoria-portugues-retoques-lote1.mjs';
import {questionBank as bank} from '../dist/assets/questions.js';
if(fs.existsSync('dist/assets/portugues-retoques-lote1.js'))throw new Error('Lote já integrado; não executar novamente.');
const p='relatorios/Plano_Retoques_Portugues_2026-12-04';
const plan=JSON.parse(fs.readFileSync(p+'.json'));
const manifest=plan.lots.flatMap(x=>x.items);
assert.equal(manifest.length,408);
plan.lots=[];for(let i=0;i<7;i++)plan.lots.push({lot:i+1,count:50,items:manifest.slice(i*50,(i+1)*50)});
plan.lots.push({lot:8,count:58,items:manifest.slice(350)});plan.batchCount=8;plan.executionRule='Sete lotes de 50 e último de 58; um lote completo por comando.';
const selected=plan.lots[0].items;
assert.deepEqual(new Set(rows.map(x=>x[0])),new Set(selected.map(x=>x.number)));
const old=new Map(bank.questions.filter(x=>x.subjectId==='portugues').map(x=>[x.number,x]));
const authored=rows.map(([n,command,options,explanation,reasons])=>{
 const before=old.get(n); assert.equal(options.length,5);assert.equal(reasons.length,4);assert.equal(new Set(reasons).size,4);
 const stem=command.startsWith('@')?before.stem.split('\n\n').slice(0,-1).join('\n\n')+'\n\n'+command.slice(1):command;
 assert(!stem.startsWith('No texto')||stem.includes('\n\n'));
 let ordered=options.map((text,i)=>({text,correct:i===0,rationale:i===0?explanation:reasons[i-1]}));
 for(let i=4;i>0;i--){let k=randomInt(i+1);[ordered[i],ordered[k]]=[ordered[k],ordered[i]];}
 const answer='ABCDE'[ordered.findIndex(x=>x.correct)];
 return {question:{...before,stem,options:ordered.map((x,i)=>({letter:'ABCDE'[i],text:x.text})),answer,explanation,contentVersion:'portugues-retoques-20261204-l1'},rationales:ordered.map((x,i)=>({letter:'ABCDE'[i],correct:x.correct,reason:x.rationale}))};
});
const output='// Lote 1: 50 intervenções editoriais; IDs preservados e versão própria de progresso.\nexport const portuguesRetoquesLote1 = '+JSON.stringify(authored.map(x=>x.question),null,2)+';\n';
fs.writeFileSync('dist/assets/portugues-retoques-lote1.js',output);
let source=fs.readFileSync('dist/assets/questions.js','utf8');source="import {portuguesRetoquesLote1} from './portugues-retoques-lote1.js?v=1';\n"+source;
source+="\nconst portuguesRetoquesL1 = new Map(portuguesRetoquesLote1.map(q=>[q.id,q]));\nif(portuguesRetoquesL1.size!==50)throw new Error('Lote 1 de Português deve conter 50 IDs únicos.');\nquestionBank.questions=questionBank.questions.map(q=>portuguesRetoquesL1.get(q.id)||q);\nquestionBank.review.portuguesRetoques20261204Lote1={date:'2026-12-04',count:50,ids:[...portuguesRetoquesL1.keys()],contentVersion:'portugues-retoques-20261204-l1'};\n";
fs.writeFileSync('dist/assets/questions.js',source);
for(const f of ['dist/assets/app.js','dist/index.html','dist/sw.js']){let s=fs.readFileSync(f,'utf8').replaceAll('questions.js?v=275','questions.js?v=276').replaceAll('app.js?v=282','app.js?v=283').replace('caderno330-v299','caderno330-v300');if(f==='dist/sw.js')s=s.replace('const ASSETS = [','const ASSETS = [\n  "assets/portugues-retoques-lote1.js?v=1",');fs.writeFileSync(f,s);}
plan.lots[0].status='implemented_pending_verification';plan.status='lot1_in_progress';
fs.writeFileSync(p+'.json',JSON.stringify(plan,null,2)+'\n');
let t=fs.readFileSync(p+'.txt','utf8');t=t.replace('Nove lotes: oito de 50 questões sinalizadas e um de 8','Oito lotes: sete de 50 questões sinalizadas e um de 58');t=t.replace('O lote 9 inclui','O lote 8 inclui');
const start=t.indexOf('Lote 1:');const end=t.indexOf('O primeiro lote prioriza',start);t=t.slice(0,start)+plan.lots.map(x=>`Lote ${x.lot}: ${x.count} itens; números ${x.items.map(y=>y.number).join(', ')}.`).join('\n')+'\n'+t.slice(end);t=t.replace('Nenhum lote foi executado nem publicado nesta rodada.','Lote 1 implementado em 04/12/2026; execução e publicação documentadas em relatório próprio.');fs.writeFileSync(p+'.txt',t);
fs.writeFileSync('relatorios/Autoria_Portugues_Retoques_Lote_1_2026-12-04.json',JSON.stringify({date:'2026-12-04',count:50,items:authored},null,2)+'\n');
console.log({implemented:authored.length,lots:plan.lots.map(x=>x.count)});
