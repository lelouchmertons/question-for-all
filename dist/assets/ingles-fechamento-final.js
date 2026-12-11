export const englishSkillGroups=[
 'Compreensão, interpretação e reescrita',
 'Vocabulário e semântica',
 'Classes, flexões, pronomes e complementação',
 'Verbos: tempos, modais, vozes e instruções',
 'Condicionais e verbos multifrasais',
 'Sintaxe, conectores e discurso'
];
const byArea=new Map([
 ...['Leitura e inferência','Semântica e reescrita','Coesão e organização textual','Pronomes e referência'].map(a=>[a,0]),
 ['Vocabulário contextual',1],
 ...['Classes e relações sintáticas','Classes e flexões','Pronomes e relações sintáticas','Pronomes e quantificação','Comparação e quantificação','Preposições e complementação','Artigos e referência','Quantificação e substantivos','Concordância e variação','Concordância e quantificação','Adjetivos e advérbios'].map(a=>[a,2]),
 ...['Tempos e modalidade','Tempos e aspecto','Modalidade e evidência','Voz e foco informacional','Instruções e escopo','Infinitivo e gerúndio'].map(a=>[a,3]),
 ...['Condicionais','Phrasal verbs'].map(a=>[a,4]),
 ...['Conectores e coesão','Conectores e relações sintáticas','Sintaxe e ordem','Discurso relatado','Question tags','Sintaxe e escopo','Sintaxe e reescrita','Orações relativas'].map(a=>[a,5])
]);
// Attend to é verbo preposicional; os demais são phrasal verbs em sentido estrito.
const multiwordIds=new Set([8,81,82,83,84,85,100,276,277,278,279,280].map(n=>'ingles-'+String(n).padStart(3,'0')));
export function applyEnglishClosing(bank){
 if(bank.review.inglesClosing20261210?.applied)return;
 const rows=bank.questions.filter(q=>q.subjectId==='ingles').map(q=>{
  const group=multiwordIds.has(q.id)?4:byArea.get(q.area);
  if(group===undefined)throw Error('Área de Inglês não classificada: '+q.area);
  return{q,group,sourceNumber:q.number,sourceArea:q.area};
 });
 if(rows.length!==300)throw Error('Fechamento espera 300 questões de Inglês.');
 rows.sort((a,b)=>a.group-b.group||a.sourceArea.localeCompare(b.sourceArea,'pt-BR')||a.sourceNumber-b.sourceNumber);
 const mapping=rows.map((r,i)=>({id:r.q.id,oldNumber:r.sourceNumber,number:i+1,oldArea:r.sourceArea,area:englishSkillGroups[r.group]}));
 const questions=rows.map((r,i)=>({...r.q,number:i+1,area:englishSkillGroups[r.group]}));
 let cursor=0;
 bank.questions=bank.questions.map(q=>q.subjectId==='ingles'?questions[cursor++]:q);
 bank.review.inglesClosing20261210={date:'2026-12-10',applied:true,contentRevisions:300,completedLots:6,remainingLots:0,layoutVersion:'ingles-layout-20261210',groupedDisplayNumbers:true,idsAndAnswerTextsPreserved:true,sourceNumberMapping:mapping};
}
