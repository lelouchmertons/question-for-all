import fs from 'node:fs';
import assert from 'node:assert/strict';
import {questionBank} from '../dist/assets/questions.js';
const planPath='relatorios/Plano_Penal_Ajustes_2026-12-11.json';
const plan=JSON.parse(fs.readFileSync(planPath));
const keep={
2:'Caso de nova incriminação retroativa; cinco princípios jurídicos distintos permitem reconhecer legalidade e anterioridade. Manter como base, não como caso de aprofundamento.',
21:'Caso completo de salvamento de terceiro com perigo atual e ausência de alternativa; distingue justificante de agressão e de erro. Manter como aplicação básica.',
33:'Atividade esportiva expressamente dentro das regras, com risco inerente; condição delimitada de exercício regular, sem generalizar lesões fora dos limites.',
34:'Organização conceitual dos três componentes da culpabilidade; útil como base estrutural, sem atribuir-lhe dificuldade elevada.',
38:'Regra do art. 28, I, com explicação que preserva relevâncias legais específicas da emoção. Manter como item curto de base.',
42:'Qualificador não manifestamente ilegal e origem hierárquica são identificáveis no comando; pergunta de base do art. 22, sem erro de chave identificado.',
86:'Compara elementos compartilhados e elemento distintivo entre dois tipos patrimoniais; alternativas paralelas e juridicamente relevantes.',
96:'Compara mecanismos patrimoniais de coação, entrega espontânea, subtração e posse inicial; manter como contraste básico da extorsão.',
98:'Distingue natureza pessoal da escusa de tipicidade, ilicitude e consequências civis; redação não afirma imunidade familiar ilimitada.',
112:'Hipótese própria de contribuição já descontada e não repassada, com prazo e consciência da conduta; manter a base do art. 168-A sem inferir causas extintivas genéricas.',
156:'Item literal de base do peculato, com posse funcional, bem público ou particular e apropriação ou desvio; alternativas são tipos funcionais reais.',
157:'A ausência de posse funcional e a facilidade do cargo distinguem peculato-furto; manter uma identificação básica dessa modalidade.',
162:'Definição de base da concussão e comparação com solicitação na explicação; alternativas pertencem ao núcleo funcional do edital.',
163:'Distingue modalidade específica de exação da concussão genérica e inclui tributo devido cobrado por meio ilegal; manter base do art. 316, § 1º.',
165:'Definição de base da corrupção ativa com finalidade relativa ao ato de ofício; alternativas funcionais comparáveis e sem erro de chave.',
169:'Base de advocacia administrativa com patrocínio e uso da qualidade funcional; contrapõe tipos reais sem exigir inscrição na OAB.',
172:'Contempla início antecipado e continuação após ciência oficial; diferencia de usurpação por particular. Mantido como base do art. 324.',
176:'Regra completa de resistência, incluindo auxiliar e ato legal; manter como base a ser complementada pelos casos de resultado do lote 3.',
179:'Único item básico específico de negociar influência do art. 332 neste recorte; alternativas reais de crimes funcionais e contra a Administração.',
184:'Base de inutilização de edital ou sinal oficial do art. 336; delimita origem pública e meios típicos sem referência normativa desatualizada identificada.',
185:'Base da subtração ou inutilização de documento sob custódia funcional, do art. 337; explicação preserva o vínculo com o serviço público.',
187:'Caso curto de omissão por finalidade pessoal, sem vantagem; alternativas próximas permitem distinguir prevaricação de concussão e corrupção.',
197:'Pergunta negativa sobre responsabilidade objetiva, preservando análise de elementos subjetivos; não exclui o peculato culposo legalmente previsto.',
198:'Uma síntese de associações entre verbos e tipos funcionais, sem ser mantida como substituta dos casos de aplicação já reformulados.',
199:'Uma síntese de distinções entre descaminho, contrabando, resistência, desobediência e desacato; todas as alternativas usam categorias do mesmo núcleo.'
};
const repair={
5:'Ultratividade repetida com três distratores artificiais; trocar por distinção entre expiração da lei e mudança real da valoração penal.',
9:'Duas exclusões absolutas e exigência fictícia de cartório; testar possibilidade efetiva de agir e fonte de garantia.',
11:'Efeito do art. 15 entre alternativas de consumação sem resultado e atipicidade mesmo de outro delito; reconstruir caso e consequências residuais.',
14:'Enunciado já declara a impossibilidade absoluta e a opção a repete; criar distinção entre ineficácia relativa e absoluta.',
15:'Quatro respostas elimináveis por ausência de dolo direto ou exclusões universais; exigir análise do assentimento ao resultado.',
18:'Erro inevitável contraposto a agravamento, contravenção e irrelevância; testar diferença entre ignorar a lei e erro inevitável sobre ilicitude.',
19:'Coação respondida com vítima ou ninguém como responsáveis; delimitar coação moral versus física e culpabilidade.',
22:'Vários quantificadores artificiais; confrontar agressão iminente, defesa de terceiro e excesso sem repetir a definição.',
27:'Correta curta entre referências a investigação e regulamento; delimitar ofensividade material sem confundir descriminalização.',
28:'Vingança e diversão como preenchimento de alternativas; explorar dever legal de enfrentar perigo e seus limites.',
29:'Completar seu ou de outrem não exige aplicação; distinguir agressão já encerrada de agressão atual ou iminente.',
30:'Enumeração de justificantes pode ser mais útil com confronto entre erro permissivo e justificante real.',
32:'Prisão legal identificada apenas pelo nome; comparar dever do agente público e exercício facultativo pelo particular.',
35:'Repete menoridade e contém isenção de qualquer consequência; testar aferição temporal sem duplicar a questão 24.',
36:'Conceito de inimputabilidade recitado com respostas de iter criminis; avaliar necessidade de vínculo entre doença e incapacidade no momento relevante.',
37:'Alternativa de pena de morte e conversão em contravenção inviabilizam distratores; reconstruir capacidade parcial e efeito legal.',
39:'Quatro exclusões incompatíveis com embriaguez comum; testar imputabilidade sem responsabilidade objetiva pelo resultado.',
41:'Coator entre vítima, policial e juiz é trivial; delimitar ordem hierárquica manifestamente ilegal em contraste com coação moral.',
43:'Repete questão 18; dar objetivo próprio ao erro evitável ou consciência potencial, com alternativas reais.',
44:'Frações entre extinção e aumento sem caso; aplicar redução do erro evitável com cálculo definido.',
45:'Distratores processuais e civis desconexos; usar erro determinado por terceiro, previsto no art. 20, § 2º.',
46:'O nome erro sobre a pessoa já aparece no enunciado; aplicar as qualidades da vítima visada em caso delimitado.',
47:'Completar culpabilidade entre condição econômica e preferência de pena é insuficiente; delimitar contribuição e vínculo subjetivo.',
48:'Perdão da vítima e metade obrigatória são distratores artificiais; distinguir participação acessória e papel de autoria.',
49:'A própria definição fornece o rótulo; aplicar participação em crime menos grave e previsibilidade do resultado.',
81:'O tipo é recitado entre crimes distantes; testar revelação profissional, justa causa e potencial de dano.',
82:'Identificação repetida de furto com opção em qualquer contexto; dar objetivo de consumação ou objeto alheio sem redundância.',
84:'Pergunta chama expressamente o meio de dado qualificante e pede seu nome; aplicar obstáculo versus a própria coisa.',
85:'Definição longa termina no nome roubo; testar redução de resistência por meio diverso da violência imediata.',
87:'Transcrição de extorsão pede seu nome; usar finalidade de vantagem devida e distinguir a figura indicada.',
88:'Apropriação recitada, repetindo casos de posse inicial; testar a exigência de intenção de assenhoramento e mero atraso.',
89:'Nome do estelionato após transcrição com necessariamente no distrator; testar posição do terceiro enganado e prejuízo.',
90:'Dano culposo sem tipo comum como alternativa e simples repetição; usar receptação imprópria por influir em terceiro de boa-fé.',
91:'Culpa oposta a dolo de matar e motivo torpe; testar os verbos da receptação culposa e limite de sua previsão.',
92:'Definição de dano entre nomes de outros tipos; testar inutilizar sem destruir e relevância do dolo.',
93:'Inclui mecanismo de segurança como exigência atual do art. 154-A, retirada da redação em 2021; também está indevidamente classificado como patrimônio.',
94:'Dois distratores fora da dinâmica e quantificador absoluto; aplicar fraude instrumental para subtração.',
97:'Mistura coisa recebida por erro do caput com coisa achada do parágrafo único, II, e não informa os quinze dias.',
99:'A pergunta negativa admite também A: prejuízo não cria ilícito penal em qualquer circunstância. Reconstruir para resposta única.',
101:'Majorante do repouso noturno foi alterada para metade pela Lei 15.397/2026; a chave antiga de um terço está desatualizada.',
103:'Energia equiparada repete a questão 83 recém-revisada; dar objetivo diferente no campo de subtração de bens.',
104:'Falta logo depois, necessário à modalidade imprópria; também duplica a questão 105.',
106:'O nome da extorsão mediante sequestro vem após sua definição; explorar condição de resgate e vítima diversa do pagador.',
107:'Transferência sob ameaça repete 125 e 217 antigos; aprofundar restrição de liberdade no art. 158, § 3º.',
108:'O fato é alteração de limites do art. 161, caput, mas a explicação cita § 1º, I, relativo a águas.',
111:'Depositário que se apropria repete quase o mesmo caso da 100; avaliar efeito de função ou profissão na modalidade comum.',
113:'Traz distrator que afirma toda fraude irrelevante; aplicar autonomia da disposição da vítima sem repetir a 124.',
121:'Propriedade imaterial não integra as rubricas expressas do edital apresentado; realocar a síntese periférica conforme prioridade do plano, sem apagar patrimônio.',
122:'Cita como vigente art. 185 revogado desde 2003 e cria falsa oposição geral ao art. 307; substituir o exercício, não só a referência.',
126:'Um distrator é sem exceção e outro consentimento válido torna a comparação mal delimitada; aplicar exceção por idade ou terceiro estranho.',
127:'Correto/incorreto genérico não testa regime específico; considerar redação de 2026 e delimitar data da regra para evitar confusão de representação.',
128:'Deslocamento e retirada da esfera de disponibilidade estão vagos e a pergunta é tautológica; aplicar inversão da posse em caso concreto.',
129:'Completar circunstâncias alheias à vontade não distingue tentativa de consumação; criar dinâmica patrimonial autossuficiente.',
158:'Pena de morte e transformação em crime de menor potencial ofensivo são opções artificiais; testar reparação e limite ao peculato culposo.',
159:'Não explicita funcionário autorizado, elementar do art. 313-A; reconstruir o caso com sujeitos e finalidade definidos.',
161:'Transcrição com quatro crimes distantes; comparar guarda em razão do cargo e alcance da figura de extravio.',
164:'Recita o tipo e usa em qualquer situação no distrator; delimitar recebimento indireto e nexo funcional.',
166:'Exigir versus solicitar já foi repetido; comparar exigência privada indevida com cobrança tributária específica.',
167:'Completar pessoal entre interesses legítimos e religiosos institucionais pouco testa; avaliar mero atraso e finalidade específica.',
168:'A identificação da indulgência repete 245 e contém necessariamente; aprofundar subordinação e autoria.',
171:'Nome do crime está no verbo e há necessariamente; distinguir abandono penal de ausência episódica sem dolo de abandonar.',
173:'Questão sem sujeito explícito, com segredo profissional como alternativa ampla e necessariamente; delimitar dever de segredo e nexo com o cargo.',
174:'Referência isolada ao art. 326 não delimita a hipótese atual de sigilo de proposta em processo licitatório do art. 337-J; atualizar caso e fonte sem afirmar revogação expressa inexistente.',
177:'Repete o nome após o mesmo verbo e mistura necessariamente; trabalhar ordem dirigida a destinatário e possibilidade de cumprimento.',
178:'Desacatar configura desacato é tautologia; delimitar nexo funcional fora do exercício com ofensa presencial.',
180:'Importar proibido configura contrabando repete 241; dar objetivo à exportação e à exigência de proibição jurídica.',
181:'Definição pura repete o núcleo; aplicar tributo parcialmente iludido e objeto permitido.',
182:'Dolo/culpa, bens públicos/privados e sinonímia criam descarte fácil; aplicar duas operações concretas.',
183:'Mistura concorrência e hasta sem delimitar o regime atual; substituir pergunta de bem jurídico por caso de processo licitatório do art. 337-I.',
186:'Troca nominal em conclusão já explicada, com delitos distantes; usar peculato mediante erro de outrem como objetivo próprio.',
188:'Repete resistência da 176; aplicar ameaça ao auxiliar do funcionário na execução legal.',
189:'Sigilo versus furto, moeda e crime impossível são alternativas distantes; distinguir informação pública de segredo funcional.',
191:'Nos termos da lei penal se responde sem conhecer equiparação; avaliar entidade paraestatal sem exigir vínculo estatutário.',
193:'Função administrativa entre religiosa e familiar não testa conhecimento; usar limites de tutela sem presumir crime por irregularidade.',
196:'O enunciado já declara violência autônoma não absorvida e a correta repete concurso; delimitar nexo funcional e meio de exigência.',
};
const byId=new Map(questionBank.questions.map(q=>[q.id,q]));
const items=plan.provisionalPreservationChecks.map(x=>{const q=byId.get(x.id);assert(q);assert(!!keep[q.number]!==!!repair[q.number],String(q.number));return{id:q.id,number:q.number,topic:q.topic,area:q.area,decision:keep[q.number]?'preserve_as_foundational':'repair_needed',finding:keep[q.number]||repair[q.number]};});
assert.equal(items.length,100);assert.equal(Object.keys(keep).length,25);assert.equal(items.filter(i=>i.decision==='repair_needed').length,75);
const priority=[93,97,101,108,121,122,159,174,183];
const repairs=items.filter(i=>i.decision==='repair_needed').sort((a,b)=>a.number-b.number);
const ordered=[...priority.map(n=>repairs.find(x=>x.number===n)),...repairs.filter(x=>!priority.includes(x.number))];
assert(ordered.every(Boolean));assert.equal(new Set(ordered.map(x=>x.id)).size,75);
const sourceReport='Conferencia_Penal_Preservados_2026-12-11.json';
fs.writeFileSync('relatorios/'+sourceReport,JSON.stringify({date:'2026-12-11',baseline:'fead1a6',read:100,preserved:25,repairsNeeded:75,method:'Leitura integral de enunciado, cinco alternativas, chave e explicação de cada um dos 100 itens. Decisão individual por precisão normativa, resposta única, escopo, repetição de operação e plausibilidade. Dificuldade básica, isoladamente, não foi tratada como erro.',sources:['https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm','https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15397.htm'],items,priorityNumbers:priority,complementaryLots:[{lot:4,count:50,items:ordered.slice(0,50)},{lot:5,count:25,items:ordered.slice(50)}],limits:'75 ajustes não significam 75 gabaritos errados. Há erros normativos, ambiguidade, deficiência de distratores e redundância, individualmente separados. Não declara encerramento da matéria nem acrescenta questões.'},null,2)+'\n');
plan.preservationReview={read:100,preserved:25,repairsNeeded:75,report:sourceReport};
for(const item of items){const target=plan.provisionalPreservationChecks.find(x=>x.id===item.id);target.status=item.decision;target.finding=item.finding;}
for(const [lot,list] of [[4,ordered.slice(0,50)],[5,ordered.slice(50)]])if(!plan.lots.some(l=>l.lot===lot))plan.lots.push({lot,count:list.length,status:'planned',source:sourceReport,items:list});
plan.remaining={initialCandidateLots:0,provisionalItemsNotYetRead:0,confirmedRepairLots:2,confirmedRepairQuestions:75};plan.status='preservation_review_completed_repairs_in_progress';
plan.nextAction='Aplicar lote complementar 4 de 50, incluindo as prioridades normativas, e depois lote 5 de 25. Os 25 mantidos não são uma reserva de novas reescritas.';
fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
console.log(JSON.stringify({read:100,preserved:25,repair:75,lots:plan.lots.filter(x=>x.lot>3).map(x=>({lot:x.lot,count:x.count,numbers:x.items.map(i=>i.number)}))},null,2));
