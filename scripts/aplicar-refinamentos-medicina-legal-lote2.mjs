import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {rows} from './autoria-medicina-legal-ajustes-lote2.mjs';

const reportPath='relatorios/Autoria_Medicina_Legal_Ajustes_Lote_2_2026-12-10.json';
const report=JSON.parse(fs.readFileSync(reportPath));
for(const number of [96,98,112,135,145]){
 const row=rows.find(r=>r[0]===number),item=report.items.find(x=>x.question.number===number);
 if(!row||!item)throw new Error(`Questão ${number} ausente do lote.`);
 const [,stem,options,explanation,reasons]=row,q=item.question,key=q.answer;
 const otherLetters=[...'ABCDE'].filter(letter=>letter!==key),wrong=options.slice(1).map((text,i)=>({text,reason:reasons[i]}));
 for(let i=wrong.length-1;i>0;i--){const j=randomInt(i+1);[wrong[i],wrong[j]]=[wrong[j],wrong[i]];}
 const mapped=new Map([[key,{text:options[0],reason:explanation,correct:true}]]);
 otherLetters.forEach((letter,i)=>mapped.set(letter,{...wrong[i],correct:false}));
 q.stem=stem;q.explanation=explanation;q.options=[...'ABCDE'].map(letter=>({letter,text:mapped.get(letter).text}));
 item.changes.stem=true;item.changes.options=true;item.changes.explanation=true;
 item.rationales=[...'ABCDE'].map(letter=>({letter,correct:mapped.get(letter).correct,reason:mapped.get(letter).reason}));
}
// Nestas quatro questões, o enunciado original já estava adequado; o lote atua nas alternativas e justificativas.
const preservedStems=new Map([[108,'No soterramento, a asfixia pode ocorrer principalmente por:'],[109,'A asfixia por confinamento relaciona-se a:'],[114,'No enforcamento típico, o sulco tende a ser:'],[115,'No estrangulamento por laço, o sulco pode tender a:']]);
for(const [number,stem] of preservedStems){
 const row=rows.find(r=>r[0]===number),item=report.items.find(x=>x.question.number===number);
 if(!row||!item)throw new Error(`Questão ${number} ausente do lote.`);
 row[1]=null;item.question.stem=stem;item.changes.stem=false;
}
fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
fs.writeFileSync('dist/assets/medicina-legal-ajustes-lote2.js','// Medicina Legal: segundo lote de ajustes; identidade e numeração preservadas.\nexport const medicinaLegalAjustesLote2 = '+JSON.stringify(report.items.map(x=>x.question),null,2)+';\n');
console.log({refined:[96,98,112,135,145],preservedStems:[...preservedStems.keys()]});
