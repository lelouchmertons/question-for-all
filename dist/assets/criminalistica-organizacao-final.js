// Display taxonomy only. Stable IDs and content versions preserve answer identity.
// Original numbers below refer to the agreed 2026-11-30 manifest, never display order.
export const criminalisticaGruposFinais=[
 ['Fundamentos, histórico e doutrina',[1,34,38,50]],
 ['Prova e corpo de delito',[351]],
 ['Requisição, modalidades e prazos de perícia',[356,361,366]],
 ['Classificação, isolamento e exame de locais',[3,4,5,21,22,23,25,26,39,42,176,201,202,203,204,205,206,211,212,226,227,228,229,230,231,232,242,244,245,246,250]],
 ['Cadeia de custódia',[6,7,8,9,10,11,12,14,28,29,41,95,221,222,223,301,306,311,456,461,476,481]],
 ['Método, documentação e laudo pericial',[13,19,20,30,31,33,36,40,48,49,51,52,53,54,82,84,85,86,91,94,96,97,98,99,100,146,207,208,209,210,219,220,235,236,237,238,239,240,241,247,248,249,296,316,321,326,331,336,341,346,371,396,401,411,416,421,431,436,441,446,451,471,486,491,496]],
 ['Locais contra a pessoa e a vida',[376]],
 ['Locais contra o patrimônio',[381]],
 ['Locais contra a dignidade sexual',[386]],
 ['Vestígios de interesse forense e classificações',[2,15,16,18,24,27,32,35,37,43,47,55,56,57,58,59,60,61,76,80,81,87,88,89,90,93,213,214,215,216,224,225,243,271,276,281,286,291,391,406,426]],
 ['Papiloscopia e genética forense',[17,44,102,107,113,116,121,136,141]],
 ['Documentoscopia',[46,62,63,77,126,132,251,256,261,266]],
 ['Vestígios digitais e informática forense',[151,156,161,166,171,181,186,191,196,233,234,466]],
 ['Balística: fundamentos, resíduos e confronto',[45,64,68,69,72,73,74,75,78,79,83,92]],
 ['Balística interna',[65]],
 ['Balística externa',[66,71,217,218]],
 ['Balística terminal',[67,70]]
];

export function organizarCriminalistica(questions){
 const assigned=new Map();
 for(const [area,numbers] of criminalisticaGruposFinais)for(const n of numbers){
  const id=`criminalistica-${String(n).padStart(3,'0')}`;
  if(assigned.has(id))throw new Error(`Duplicate taxonomy ID: ${id}`);
  assigned.set(id,area);
 }
 const rank=new Map(criminalisticaGruposFinais.map(([area],i)=>[area,i]));
 const criminalistica=questions.filter(q=>q.subjectId==='criminalistica').map(q=>{
  const area=assigned.get(q.id)||q.area;
  if(!rank.has(area))throw new Error(`Unclassified Criminalistica question: ${q.id} (${area})`);
  return {...q,area};
 }).sort((a,b)=>rank.get(a.area)-rank.get(b.area)||a.id.localeCompare(b.id));
 const byId=new Map(criminalistica.map((q,i)=>[q.id,{...q,number:i+1}]));
 return questions.map(q=>byId.get(q.id)||q);
}
