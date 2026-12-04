import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';import {pathToFileURL} from 'node:url';
import {questionBank as now} from '../dist/assets/questions.js';import {progressKey,progressRecord} from '../dist/assets/progress-identity.js';
const baselinePath='dist/assets/.portugues-baseline.mjs';fs.writeFileSync(baselinePath,execFileSync('git',['show','0a5ccf5:dist/assets/questions.js'],{encoding:'utf8',maxBuffer:24*1024*1024}));
try{
 const {questionBank:before}=await import(pathToFileURL(process.cwd()+'/'+baselinePath).href);
 const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Retoques_Portugues_2026-12-04.json'));
 const expected=new Set(plan.lots[3].items.map(x=>x.id));const old=new Map(before.questions.map(x=>[x.id,x]));
 assert.equal(now.questions.length,5350);assert.equal(new Set(now.questions.map(x=>x.id)).size,5350);
 const changed=now.questions.filter(x=>JSON.stringify(x)!==JSON.stringify(old.get(x.id)));
 assert.equal(changed.length,50);assert.deepEqual(new Set(changed.map(x=>x.id)),expected);
 const pt=now.questions.filter(x=>x.subjectId==='portugues');assert.equal(pt.length,1000);assert(pt.every((x,i)=>x.number===i+1));
 const stems=new Set;const distribution={};
 const author=JSON.parse(fs.readFileSync('relatorios/Autoria_Portugues_Retoques_Lote_4_2026-12-04.json'));
 for(const q of changed){assert.equal(q.options.length,5);assert.equal(new Set(q.options.map(o=>o.text)).size,5);assert.equal(q.options.filter(o=>o.letter===q.answer).length,1);assert.equal(q.number,old.get(q.id).number);assert(q.stem.length>60);assert(q.explanation.length>120);assert(!stems.has(q.stem));stems.add(q.stem);assert(!before.questions.some(x=>x.id!==q.id&&x.stem===q.stem));distribution[q.answer]=(distribution[q.answer]||0)+1;const r=author.items.find(x=>x.question.id===q.id);assert.equal(r.rationales.filter(x=>x.correct).length,1);assert(r.rationales.find(x=>x.correct).letter===q.answer);assert(r.rationales.every(x=>x.reason.trim().length>0));const saved={[progressKey(old.get(q.id))]:{selected:old.get(q.id).answer}};assert.equal(progressRecord(saved,q),undefined);assert(saved[progressKey(old.get(q.id))]);}
 const sw=fs.readFileSync('dist/sw.js','utf8');assert(sw.includes('caderno330-v303'));assert(sw.includes('assets/portugues-retoques-lote4.js?v=1'));assert(fs.readFileSync('dist/assets/app.js','utf8').includes('questions.js?v=279'));assert(fs.readFileSync('dist/index.html','utf8').includes('app.js?v=286'));
 const result={date:'2026-12-04',status:'passed',total:now.questions.length,portugues:pt.length,changed:changed.length,unexpectedChanges:0,preservedIds:true,continuous:true,uniqueStems:true,fiveDistinctOptions:true,answerRationaleMappings:true,legacyProgressRetainedButNotReused:true,distribution,remainingLots:4,remainingItems:208};
 fs.writeFileSync('relatorios/Verificacao_Portugues_Retoques_Lote_4_2026-12-04.json',JSON.stringify(result,null,2)+'\n');console.log(result);
}finally{fs.unlinkSync(baselinePath);}

