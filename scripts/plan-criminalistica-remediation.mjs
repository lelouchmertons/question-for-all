import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

// Reproduce the agreed plan from its Git baseline even after batches are applied.
const baselineText=execFileSync('git',['show','daf4c64:dist/assets/questions.js'],{encoding:'utf8',maxBuffer:16*1024*1024});
const importable=baselineText.replace(/from (['"])\.\/([^'"]+)\1/g,(_,quote,path)=>`from '${new URL(path,pathToFileURL(process.cwd()+'/dist/assets/')).href}'`);
const {questionBank}=await import(`data:text/javascript;base64,${Buffer.from(importable).toString('base64')}`);

// Planning only: do not mutate or publish the question bank.
const questions=questionBank.questions.filter(q=>q.subjectId==='criminalistica');
const byNumber=new Map(questions.map(q=>[q.number,q]));
const strip=s=>s.replace(/^(A providência indicada é|A orientação técnica consiste em|A conduta a adotar é|A interpretação defendida é a de|A medida sugerida é) /,'').trim();
const families=new Map();
for(const q of questions){
  const key=JSON.stringify({correct:strip(q.options.find(o=>o.letter===q.answer).text),options:q.options.map(o=>strip(o.text)).sort()});
  families.set(key,[...(families.get(key)||[]),q.number]);
}
const repeated=[...families.values()].filter(ns=>ns.length>1);
if(questions.length!==500||repeated.length!==70||repeated.some(ns=>ns.length!==5))throw Error('Baseline changed: inspect before planning');
// Preserve one representative with a positive command in each repeated family.
// Six representatives need command repairs, explicitly inventoried below.
const earlyAnchors=[102,107,113,116,121,126,132,136,141,146];
const groups=repeated.map(numbers=>({numbers,representative:numbers[0]<151?earlyAnchors[(numbers[0]-101)/5]:numbers[0]}));
const replacementNumbers=groups.flatMap(g=>g.numbers.filter(n=>n!==g.representative)).sort((a,b)=>a-b);
const grammarNumbers=[51,54,55,57,59,60,64,65,66,67,68,73,74,76,77,79,80,85,86,88,89,93];
const representativeRepairs=[141,161,166,181,186,196];
const polarityNumbers=questions.filter(q=>[101,151,251,301,351,401,451].some(a=>q.number>=a&&q.number<a+50&&(q.number-a)%5===3)).map(q=>q.number);
const targets=[
  {theme:'Fundamentos, histórico e doutrina',count:15,skills:['Objeto e limites da Criminalística','Desenvolvimento histórico e princípios, com fontes identificadas','Distinção entre método científico, hipótese e conclusão']},
  {theme:'Prova e corpo de delito',count:40,skills:['Conceito e objeto da prova','Prova confessional, testemunhal, documental e pericial','Corpo de delito e exame de corpo de delito','Indispensabilidade, confissão e desaparecimento dos vestígios']},
  {theme:'Requisição, modalidades e prazos de perícia',count:35,skills:['Requisição e delimitação do objeto','Exame direto e indireto','Prazos legais e exceções aplicáveis','Quesitos, exames complementares e limites da resposta']},
  {theme:'Classificação, isolamento e exame de locais',count:25,skills:['Classificação de locais','Delimitação e ampliação do isolamento','Busca, fixação e alterações por socorro','Reconstrução apoiada em dados concretos']},
  {theme:'Cadeia de custódia',count:20,skills:['Etapas e distinções operacionais','Acondicionamento, lacres e transferências','Recebimento e central de custódia','Não conformidades e limites de inferência, sem nulidade automática genérica']},
  {theme:'Locais contra a pessoa, patrimônio e dignidade sexual',count:60,subquotas:[{theme:'Vida e pessoa',count:20},{theme:'Patrimônio',count:20},{theme:'Dignidade sexual',count:20}],skills:['Finalidade e prioridades dos levantamentos','Integração espacial e contextual dos vestígios','Hipóteses concorrentes e limites','Procedimentos de preservação adequados ao cenário']},
  {theme:'Vestígios de interesse forense e classificações',count:25,skills:['Classificações e significado contextual','Origem conhecida, transferência e contaminação','Seleção e sequência de exames','Vestígio, associação e limites de individualização']},
  {theme:'Balística forense',count:60,subquotas:[{theme:'Interna',count:20},{theme:'Externa',count:20},{theme:'Terminal',count:20}],skills:['Fenômenos e vestígios pertinentes a cada ramo','Confronto de projéteis e estojos, características e limites','Trajetória e distância com premissas explícitas','Efeitos no alvo e interpretação contextual, sem fórmulas universais']}
];
const assignments=new Map();let cursor=0;
for(const target of targets){
  const subdivisions=target.subquotas||[{theme:target.theme,count:target.count}];
  for(const sub of subdivisions)for(let i=0;i<sub.count;i++)assignments.set(replacementNumbers[cursor++],{theme:target.theme,subtheme:sub.theme});
}
const entries=new Map();
for(const n of replacementNumbers)entries.set(n,{id:byNumber.get(n).id,baselineNumber:n,action:'replace_entire_exercise',reason:'Mesmo conjunto de opções e mesma resposta do representante após remover apenas prefixos introdutórios; cobrar habilidade distinta.',confirmedPolarityError:polarityNumbers.includes(n),...assignments.get(n)});
for(const n of grammarNumbers)entries.set(n,{id:byNumber.get(n).id,baselineNumber:n,action:'repair_command_answer_fit',reason:'A resposta marcada não completa gramaticalmente o novo comando ou descreve fenômenos quando se pede o nome de um ramo; conferir as cinco opções juntas.'});
for(const n of representativeRepairs)entries.set(n,{id:byNumber.get(n).id,baselineNumber:n,action:'repair_representative_command',reason:'Preservar objetivo técnico, mas alinhar comando à resposta; o molde atual pergunta providência inicial/ação com foco diferente da interpretação oferecida.'});
const priority=[...polarityNumbers,175,...grammarNumbers,...representativeRepairs,...replacementNumbers];
const ordered=[...new Set(priority)].map(n=>entries.get(n));
if(ordered.some(x=>!x)||entries.size!==308||replacementNumbers.length!==280||cursor!==280||new Set(ordered.map(x=>x.id)).size!==308)throw Error('Invalid remediation inventory');
const lots=Array.from({length:Math.ceil(ordered.length/50)},(_,i)=>({lot:i+1,count:ordered.slice(i*50,i*50+50).length,items:ordered.slice(i*50,i*50+50)}));
const preserve=questions.filter(q=>!entries.has(q.number)).map(q=>({id:q.id,baselineNumber:q.number,action:'preserve_content_in_this_plan'}));
const firstTwo=lots.slice(0,2).flatMap(l=>l.items);
if(polarityNumbers.some(n=>!firstTwo.some(q=>q.baselineNumber===n))||!firstTwo.some(q=>q.baselineNumber===175)||preserve.length!==192||new Set([...ordered,...preserve].map(q=>q.id)).size!==500)throw Error('Invalid coverage or urgency ordering');
const result={date:'2026-11-30',baseline:'daf4c64',baselineFileSHA256:crypto.createHash('sha256').update(baselineText.replaceAll('\r\n','\n')).digest('hex'),status:'proposed_not_applied',subject:'criminalistica',totalQuestions:500,repeatedFamilies:groups,normalization:'Remove somente cinco prefixos; compara todas as opções sem letras e a resposta correta, sem alterar o conteúdo técnico.',confirmedPolarityNumbers:polarityNumbers,counts:{replace:280,localizedRepairs:28,preserve:192,lots:7},newQuestionTargets:targets,lots,preserve,finalAcceptanceInLot:7,limits:['Não é certificação normativa integral das 192 preservadas.','As quotas são das 280 substituições, não a distribuição final das 500.','O diagnóstico de repetição não afirma que todos os comandos de uma família sejam literalmente iguais.','Nenhum arquivo do site foi alterado por este script.']};
const output=process.argv[2]||'relatorios/Plano_Criminalistica_2026-11-30.json';
fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({counts:result.counts,lots:lots.map(l=>({lot:l.lot,count:l.count,replacements:l.items.filter(x=>x.action==='replace_entire_exercise').length,repairs:l.items.filter(x=>x.action!=='replace_entire_exercise').length,polarityErrors:l.items.filter(x=>x.confirmedPolarityError).length})),output},null,2));
