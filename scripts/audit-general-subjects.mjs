import {questionBank} from '../dist/assets/questions.js';
import fs from 'node:fs';

const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
function groups(items,key) {
  const map=new Map();for(const item of items){const k=key(item);const values=map.get(k)||[];values.push(item.number);map.set(k,values);}
  return [...map].filter(([,ns])=>ns.length>1).map(([text,numbers])=>({text,numbers})).sort((a,b)=>b.numbers.length-a.numbers.length);
}
function audit(subject) {
  const qs=questionBank.questions.filter(q=>q.subjectId===subject.id),answers=qs.map(q=>q.answer).join('');
  const issues=[];for(const q of qs){
    if(!q.stem||!q.explanation||!q.topic||!q.area)issues.push({number:q.number,issue:'missing field'});
    if(q.options.length!==5||new Set(q.options.map(o=>o.letter)).size!==5||q.options.filter(o=>o.letter===q.answer).length!==1)issues.push({number:q.number,issue:'options/answer'});
    if(new Set(q.options.map(o=>normalize(o.text))).size!==5)issues.push({number:q.number,issue:'repeated option text'});
  }
  const firstParagraphs=new Map();for(const q of qs){const p=q.stem.split(/\n\s*\n/)[0];firstParagraphs.set(p,(firstParagraphs.get(p)||0)+1);}
  const core=q=>{
    const paragraphs=q.stem.split(/\n\s*\n/);
    if(subject.id==='ingles'&&paragraphs.length>1&&!/^Read|^Text/i.test(paragraphs[0])&&firstParagraphs.get(paragraphs[0])>=3)return normalize(paragraphs.slice(1).join('\n\n'));
    return normalize(q.stem);
  };
  const longCorrect=[],veryShortExplanation=[];
  for(const q of qs) {
    const correct=q.options.find(o=>o.letter===q.answer),wrong=q.options.filter(o=>o.letter!==q.answer);
    if(correct.text.length>60&&correct.text.length>1.65*Math.max(...wrong.map(o=>o.text.length)))longCorrect.push(q.number);
    if(q.explanation.split(/\s+/).length<10)veryShortExplanation.push(q.number);
  }
  let run=1,maxRun=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;maxRun=Math.max(maxRun,run);}
  const periodic=Object.fromEntries([5,10,25,50].filter(l=>l<qs.length).map(l=>[l,Number([...answers.slice(l)].filter((a,i)=>a===answers[i]).length/(answers.length-l))]));
  const blocks=Array.from({length:Math.floor(qs.length/50)},(_,i)=>({number:i*50+1,sequence:answers.slice(i*50,i*50+50)}));
  return {
    id:subject.id,label:subject.label,count:qs.length,declaredCount:subject.count,
    continuous:qs.every((q,i)=>q.number===i+1),structuralIssues:issues,
    answerDistribution:Object.fromEntries([...'ABCDE'].map(l=>[l,[...answers].filter(a=>a===l).length])),
    maxRun,periodicMatches:periodic,repeatedAnswerBlocks:groups(blocks,x=>x.sequence),
    exactStemDuplicates:groups(qs,q=>normalize(q.stem)),coreStemDuplicates:groups(qs,core),
    sameOptionAndAnswerGroups:groups(qs,q=>JSON.stringify({options:q.options.map(o=>normalize(o.text)).sort(),answer:normalize(q.options.find(o=>o.letter===q.answer).text)})),
    repeatedExplanations:groups(qs,q=>normalize(q.explanation)),
    repeatedFirstParagraphs:[...firstParagraphs].filter(([,n])=>n>=5).sort((a,b)=>b[1]-a[1]).map(([text,count])=>({text,count})),
    longCorrect,veryShortExplanation,
    dependencyCandidates:qs.filter(q=>/(questão|item|exercício) anterior|dados anteriores|texto anterior/.test(q.stem)).map(q=>q.number),
    optionLetterReferences:qs.filter(q=>/(?:alternativa|opção|letra) [A-E]\b/.test(q.explanation)).map(q=>q.number),
    topics:Object.fromEntries([...new Set(qs.map(q=>q.topic))].map(t=>[t,qs.filter(q=>q.topic===t).map(q=>q.number)])),
    areas:Object.fromEntries([...new Set(qs.map(q=>q.area))].map(t=>[t,qs.filter(q=>q.area===t).map(q=>q.number)]))
  };
}
const result={date:'2026-11-30',baseline:'daf4c64',total:questionBank.questions.length,uniqueIds:new Set(questionBank.questions.map(q=>q.id)).size,subjects:questionBank.subjects.filter(s=>s.id!=='matematica').map(audit)};
const inventoryIndex=process.argv.indexOf('--inventory');
if(inventoryIndex>=0){
  const path=process.argv[inventoryIndex+1];if(!path)throw new Error('Missing inventory path');
  const intervals=[101,151,251,301,351,401,451];
  const inverted=questionBank.questions.filter(q=>q.subjectId==='criminalistica'&&intervals.some(a=>q.number>=a&&q.number<a+50&&(q.number-a)%5===3));
  if(inverted.length!==70||inverted.some(q=>!/(erro|falha|inadequada|fragiliza)/i.test(q.stem)))throw new Error('Polarity inventory no longer matches audited baseline');
  const cases=inverted.map(q=>({status:'confirmed_command_answer_conflict',reason:'O comando pede erro/falha/conduta inadequada, mas a resposta marcada descreve prática adequada; leitura dirigida dos 70 pares.',question:q}));
  const add=(subjectId,numbers,status,reason)=>{for(const number of numbers){const question=questionBank.questions.find(q=>q.subjectId===subjectId&&q.number===number);if(!question)throw new Error('Missing question');cases.push({status,reason,question});}};
  add('criminalistica',[175],'confirmed_command_options_mismatch','Pergunta característica da redação conclusiva; opções descrevem manipulação/cópia de disco.');
  add('ingles',[221,222,223,225],'confirmed_multiple_defensible_answers','Concordância plural de committee admitida no inglês britânico; comando não delimita variante americana.');
  add('direito-constitucional',[188],'confirmed_missing_legal_condition','A consequência para o eventual ocupante depende de estabilidade (CF 41 §2º), omitida na opção.');
  add('direito-constitucional',[187],'scope_clarification','Delimitar art. 41 §1º, distinguindo a hipótese excepcional do art. 169 §4º.');
  add('direito-processual-penal',[48,202],'jurisprudential_complement_required','Distinguir literalidade do art. 28 e interpretação conforme nas ADIs 6298/6299/6300/6305.');
  add('portugues',[714,971],'confirmed_redundant_exercise','Mesmo exercício de plural de cidadão; substituir uma das duas, preservando a outra.');
  add('farmacia',[163,168],'confirmed_question_answer_grammar_mismatch','Sintaxe da resposta não completa a pergunta reformulada.');
  fs.writeFileSync(path,JSON.stringify({date:result.date,baseline:result.baseline,scope:'Inventário de achados dirigidos; não equivale à totalidade das pendências editoriais. Números são de exibição; preservar IDs.',criminalPolarityCount:inverted.length,cases},null,2)+'\n');
}
const outputIndex=process.argv.indexOf('--output');
if(outputIndex>=0){if(!process.argv[outputIndex+1])throw new Error('Missing output path');fs.writeFileSync(process.argv[outputIndex+1],JSON.stringify(result,null,2)+'\n');}
if(process.argv.includes('--summary'))console.log(JSON.stringify(result.subjects.map(s=>({id:s.id,count:s.count,structuralIssues:s.structuralIssues.length,exactDuplicateGroups:s.exactStemDuplicates.length,exactDuplicateItems:s.exactStemDuplicates.reduce((n,g)=>n+g.numbers.length-1,0),coreDuplicateGroups:s.coreStemDuplicates.length,sameOptionAndAnswerGroups:s.sameOptionAndAnswerGroups.length,topRepeatedExplanation:s.repeatedExplanations[0]?.numbers.length||0,longCorrect:s.longCorrect.length,veryShortExplanation:s.veryShortExplanation.length,answerDistribution:s.answerDistribution,periodic:s.periodicMatches,topics:Object.keys(s.topics).length})),null,2));
else console.log(JSON.stringify(result,null,2));
