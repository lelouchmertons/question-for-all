import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const temp='dist/assets/.constitucional-conferencia-l2-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show','dfb5bab:dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;
try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const planPath='relatorios/Plano_Constitucional_Ajustes_2026-12-10.json';
const plan=JSON.parse(fs.readFileSync(planPath));
const notes=new Map([
[13,'Caso autossuficiente de ameaça à locomoção; cinco remédios reais. Pode permanecer como item de aplicação básica, sem confundir dificuldade básica com erro.'],
[15,'Conhecer e corrigir dados quase recita a finalidade; ADI e segurança coletivo necessariamente são distratores distantes.'],
[22,'Idade inferior a dezesseis e ausência de filiação/domicílio tornam as opções erradas excessivamente evidentes.'],
[24,'Moeda, guerra e diplomacia são distratores remotos para interesse local.'],
[28,'Quatro restrições ostensivas à expressão deixam a identificação excessivamente guiada.'],
[30,'Eliminação automática de registros, proibição de todo tratamento privado e sigilo absoluto facilitam descarte verbal.'],
[32,'Distingue nacionalidade originária por serviço ao Brasil das exigências de registro e opção; gabarito delimitado corretamente.'],
[34,'Lista de voto facultativo pertinente; alterar generalizações sobre militares e naturalizados para condições mais próximas.'],
[37,'A regra comum de saúde compete com guerra e emissão de moeda; exige pouca distinção de regimes próximos.'],
[39,'Atribuição legislativa do DF corretamente identificada, mas ausência de toda autonomia é distrator fraco.'],
[43,'Explicação desatualizada quanto à alínea b: desde a EC 138/2025 professor pode acumular com outro cargo de qualquer natureza. Corrigir texto e fundamento.'],
[45,'Alternativas usam vínculos reais de acesso; manter como reconhecimento de estabilidade efetiva, com aprofundamento já feito nos itens 187 e 189.'],
[48,'Dever facultativo e exclusividades infundadas tornam a única alternativa positiva destacada.'],
[51,'Duas opções com mistura de fundamento e princípio são pertinentes; retirar religião oficial e participação direta como única forma, distratores mais óbvios.'],
[57,'Criação de Municípios e reserva ao Judiciário são distratores remotos para o objetivo de não discriminação.'],
[61,'Regra de nascimento no Brasil e exceção de serviço ao país de origem expressamente delimitadas; manter como item de base.'],
[64,'Contravenção e infração administrativa são comparações fracas para a hipótese constitucional de extradição por tráfico.'],
[66,'Decisão administrativa e prazo arbitrário de vinte anos facilitam a regra de reserva constitucional das distinções.'],
[68,'Equiparação portuguesa é tema pertinente; imunidade diplomática e nacionalidade nata automática fragilizam a disputa.'],
[71,'Idades sem relação com regra de voto e exclusões ostensivas tornam a recordação simples demais.'],
[73,'Distingue hipóteses reais de voto facultativo e alistamento vedado; manter a identificação básica.'],
[75,'Profissão privada e filiação há mais de um ano são distratores fracos para inelegibilidade de analfabetos.'],
[77,'Milícias partidárias, autorização do STF e subordinação executiva criam descartes ostensivos.'],
[79,'Debate insuficiente e experiência prévia não concorrem seriamente com abuso, corrupção e fraude.'],
[82,'Competências apenas municipais e integração a Estado tornam a identificação da indivisibilidade do DF demasiadamente simples.'],
[85,'Atos individuais e leis orgânicas municipais são distantes da discussão de normas gerais federais.'],
[87,'Bens federais por domínio e curso de água interestadual estão corretamente delimitados; manter o reconhecimento patrimonial.'],
[91,'Finalidade de segurança concorre com disciplina partidária e equilíbrio fiscal; precisa aproximar funções públicas de segurança.'],
[93,'Cinco atribuições institucionais reais e exceção militar expressa; manter como item de identificação de competência.'],
[95,'A lacuna defesa civil concorre com migração e perícia financeira; reformular comparações de resposta a desastres e investigação.'],
[97,'A previsão constitucional autônoma da Polícia Ferroviária Federal foi revogada pela EC 142/2026; substituir a formulação atual incorreta.'],
[104,'Prisão automática e supressão de defesa não disputam com direito de resposta; explorar resposta e reparação sem restrições artificiais.'],
[107,'Uso de qualquer prova útil e prevalência de prova ilícita são erradas ostensivas; criar discussão de admissibilidade sem dilemas óbvios.'],
[111,'Caso de segurança coletiva válido, mas substituição do MP em toda ação penal é artificial; a redação sobre um ano merece precisão antes do retoque.'],
[119,'Adicional mínimo pertinente; pedido do empregador e exclusividade a servidores são descartes remotos.'],
[123,'Seguridade social concorre com punição trabalhista e atividade privada exclusiva; baixa plausibilidade.'],
[127,'Prazos concorrentes e distinção entre mínimo constitucional e programa ampliado são úteis; preservar.'],
[129,'Autorização patronal, renúncia e proibição de negociação tornam óbvia a resposta sobre lei.'],
[132,'Alternativa legal é a única obrigação compatível, enquanto crença minoritária e opinião escrita são desvios evidentes.'],
[134,'Qualificação em lei compete com preferência privada e autorização judicial; aplicar a reserva em situação concreta.'],
[136,'Distingue requisição com indenização posterior, desapropriação e autorização prévia; preservar como identificação de institutos.'],
[139,'Medidas compulsórias e trânsito em julgado estão corretamente diferenciados; manter.'],
[141,'Completar cominação legal compete com concordância da vítima e aprovação policial; substituir por conflito temporal/normativo concreto.'],
[144,'Regra de racismo testada por contraste entre crimes reais; manter como referência constitucional de base.'],
[147,'Marcos processuais efetivos comparados para presunção de inocência; regra e resposta corretas.'],
[150,'Multa substitutiva e confirmação automática da captura são distratores fracos; melhorar distinção de relaxamento e liberdade provisória.'],
[153,'Proteção ambiental comum compete com moeda e guerra; aproximar execução comum e legislação concorrente.'],
[155,'Transformar lei estadual em municipal e nova aprovação para validar lei federal são opções artificiais.'],
[159,'Anular diretamente ato e sancionar Prefeito por decisão privada tornam a garantia de exame de contas óbvia.'],
[161,'Pede apenas o número do artigo e oferece direitos individuais e segurança como alternativas; mudar a operação intelectual.'],
[164,'Vedação específica de medida provisória corretamente confrontada com prestação e concessão; preservar.'],
[166,'Supremacia privada, favorecimento e segredo criam pistas na lista de princípios; substituir a pura recitação por aplicação.'],
[168,'Vínculo de terceirizada e seleção simplificada não disputam com efetividade para função de confiança.'],
[171,'Mandato eletivo e terceirização são remotos para prioridade de aprovado em carreira.'],
[173,'STF é correto, mas Congresso tratado como tribunal e ministro de CNJ fragilizam alternativas institucionais.'],
[175,'Explicação atribui ao art. 37, XVI, b, redação substituída pela EC 138/2025; atualizar professor com cargo de qualquer natureza.'],
[177,'Pena de morte, prisão perpétua e perda da nacionalidade dispensam análise real de improbidade.'],
[179,'Substituição de concurso e exclusão de qualquer avaliação são alternativas artificiais para participação do usuário.'],
[183,'Regra de afastamento em mandato federal/estadual/distrital correta; transferência ao governador e exoneração definitiva fragilizam distratores.'],
[185,'Há erro de remissão: art. 38, III, não contém alínea a. Corrigir referência; os distratores precisam de posterior aproximação.'],
[190,'A lacuna essa finalidade compete com eleições e sanções penais; exige apenas completar a frase.'],
[193,'Regulamento secreto e decreto municipal obrigatório a todos os entes são distratores artificiais.'],
[195,'Metas de lucro obrigatório e eliminação de contas não competem com desempenho; exigir análise de autonomia e controle.'],
[197,'Nomeação política e substituição de todo quadro são distratores ostensivos para temporários.'],
[199,'Quatro práticas constitucionais opostas à única promoção pessoal tornam o comando negativo guiado.'],
[205,'Conveniência, desejo do gestor e autorização judicial não são opções próximas sobre temporariedade excepcional.'],
[209,'Diplomacia estadual versus federal é válida, mas as opções de delegação de soberania e autorização estadual são remotas.'],
[214,'DF como administração indireta ou ente sem autonomia são distratores artificiais.'],
[218,'Corporações inexistentes (Polícia Civil do Município, PM da União) tornam a identificação da PRF trivial; o campo rodoviário segue verdadeiro.'],
[226,'Completar à imagem compete com restrições artificiais; melhorar relação entre modalidades de dano e resposta.'],
[229,'Sigilo por conveniência e proteção de atos ilegais permitem descarte moral, sem analisar hipóteses jurídicas.'],
[231,'Coisa julgada é lacuna óbvia diante de conveniência ou decisão não formalizada; aplicar direito adquirido e expectativa em caso concreto.'],
[234,'Reclusão compete com sanções administrativas ou advertência sem processo; formular alternativas penais próximas.'],
[237,'Assistência sindical ou de empregador é remota; melhorar condições de comunicação, assistência e silêncio.'],
[239,'Filiação, capital federal e interesse eleitoral são critérios artificiais para insuficiência de recursos.'],
[241,'Núcleo federal correto, mas sem ressalvas atuais e com distratores vagos; melhorar limites de investigação sem generalizar exclusividade.'],
[243,'Contrasta crimes de competência estadual com exceção militar de maneira pertinente e sucinta; preservar.'],
[245,'Pagamento secreto e comissão sem limite são distratores muito fracos para subsídio.'],
[248,'O § 5º-A não enuncia a regra de ingresso por concurso. Corrigir a fonte e incluir a transformação de cargos prevista no art. 4º da EC 104/2019.']
]);
const preserve=new Set([13,32,45,61,73,87,93,127,136,139,144,147,164,243]);
const corrected=new Set([43,97,175,185,248]);
const fullyRepaired=new Set([97,248]);
const items=plan.lots[1].preservationChecks.map(x=>{if(!notes.has(x.number))throw Error('Falta leitura '+x.number);return{...x,decision:preserve.has(x.number)?'preserve':fullyRepaired.has(x.number)?'normative_and_editorial_repaired':corrected.has(x.number)?'normative_corrected_editorial_attention':'editorial_repair_needed',finding:notes.get(x.number)};});
if(items.length!==79||notes.size!==79)throw Error('Conferência deve conter 79 registros');
const before=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-constitucional').map(q=>[q.number,q]));
const corrections=[];
const correction=(n,basis,patch,reasons)=>{const q={...before.get(n),...patch,contentVersion:'constitucional-ajustes-20261211-n2'};corrections.push({question:q,legalBasis:basis,decision:'incidental_legal_correction',rationales:q.options.map(o=>({letter:o.letter,correct:o.letter===q.answer,reason:o.letter===q.answer?q.explanation:reasons[o.letter]}))});};
correction(43,'CF, art. 37, XVI; EC 138/2025',{
 options:before.get(43).options.map(o=>o.letter==='E'?{...o,text:'um cargo de professor com outro de qualquer natureza, ou dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas.'}:o),
 explanation:'O art. 37, XVI, admite dois cargos de professor; um de professor com outro de qualquer natureza, conforme a EC 138/2025; ou dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas. Exige compatibilidade de horários e observância do regime constitucional do teto. A alínea b já não se limita a outro cargo técnico ou científico.'
},{A:'Dois cargos técnicos ou científicos não formam, por essa condição, uma exceção geral de acumulação.',B:'Compatibilidade de horários não autoriza a acumulação geral de três cargos de professor.',C:'Renúncia remuneratória não corresponde à exceção de acumulação remunerada perguntada.',D:'Exercer dois cargos em comissão no mesmo ente não constitui essa hipótese constitucional de acumulação.'});
correction(175,'CF, art. 37, XVI, b; EC 138/2025',{
 options:before.get(175).options.map(o=>o.letter==='E'?{...o,text:'um cargo de professor com outro de qualquer natureza, observado também o regime constitucional do teto.'}:o),
 explanation:'Desde a EC 138/2025, o art. 37, XVI, b, permite um cargo de professor com outro de qualquer natureza, com compatibilidade de horários e observância do regime constitucional do teto. O outro cargo não precisa ser técnico ou científico. Essa ampliação não autoriza a acumulação geral das combinações apresentadas nas demais opções.'
},{A:'A regra não prevê essa acumulação geral de dois cargos de juiz.',B:'Dois cargos policiais não são autorizados indistintamente pela hipótese da alínea b.',C:'A exceção de saúde contempla dois cargos ou empregos privativos regulamentados, não três.',D:'Mandatos eletivos têm regras constitucionais próprias, não acumulação geral sem condições.'});
correction(185,'CF, art. 38, III',{
 explanation:'O art. 38, III, sem subdivisão em alínea a, permite ao servidor investido no mandato de Vereador, com compatibilidade de horários, perceber as vantagens de seu cargo, emprego ou função sem prejuízo da remuneração do mandato. Sem compatibilidade, aplica-se a norma do inciso II: afastamento, com opção remuneratória.'
},{A:'Com compatibilidade, o inciso III admite exercício concomitante, em vez do afastamento obrigatório proposto.',B:'A diplomação não provoca exoneração automática do cargo efetivo.',C:'A remuneração do mandato pode ser percebida juntamente com as vantagens do vínculo compatível.',D:'A perda geral de tempo de serviço proposta não decorre da hipótese constitucional.'});
correction(97,'CF, art. 144, § 2º; EC 142/2026, arts. 1º e 5º',{
 stem:'Um material atualizado em dezembro de 2026 mantém a Polícia Ferroviária Federal como órgão constitucional autônomo do art. 144 e atribui à PRF apenas rodovias federais. Considerando a EC 142/2026, qual correção é necessária?',
 options:[
 {letter:'A',text:'Manter o órgão ferroviário no inciso III, alterando a PRF para investigação de crimes federais em rodovias.'},
 {letter:'B',text:'Reconhecer a revogação do inciso III e do § 3º e a inclusão de ferrovias e hidrovias federais no campo ostensivo da PRF.'},
 {letter:'C',text:'Manter o § 3º e atribuir à Polícia Federal o policiamento ostensivo ordinário de todas as ferrovias federais.'},
 {letter:'D',text:'Revogar a referência à PRF e transferir rodovias e ferrovias federais às polícias civis de cada Estado.'},
 {letter:'E',text:'Manter o órgão ferroviário como corporação municipal, subordinada à PRF nas vias que cruzem mais de um Município.'}
 ],answer:'B',
 explanation:'A EC 142/2026 revogou o inciso III do caput e o § 3º do art. 144 e alterou o § 2º para incluir na PRF policiamento ostensivo de rodovias, ferrovias e hidrovias federais, na forma da lei e ressalvadas competências das Forças Armadas. O material não pode apresentar como vigente a antiga previsão constitucional autônoma.'
},{A:'O inciso III foi revogado e a função ordinária indicada para a PRF é ostensiva, não a investigação descrita.',C:'O § 3º foi revogado, sem a transferência geral dessa função à Polícia Federal.',D:'A PRF permanece prevista e não houve a transferência às polícias civis proposta.',E:'A emenda não transformou a antiga previsão ferroviária em corporação municipal.'});
correction(248,'CF, art. 37, II, e art. 144, § 5º-A; EC 104/2019, art. 4º',{
 stem:'Ao revisar a origem constitucional do quadro das polícias penais, um parecer afirma que o art. 144, § 5º-A, estabelece textualmente ingresso por concurso e omite a transformação de cargos. Considerando também o art. 4º da EC 104/2019, a correção é:',
 options:[
 {letter:'A',text:'Atribuir ao § 5º-A a regra do concurso e ao art. 4º da EC 104 apenas a vinculação das polícias ao administrador do sistema penal.'},
 {letter:'B',text:'Manter a referência ao § 5º-A como fonte exclusiva do concurso e afastar transformação de cargos por incompatibilidade com a emenda.'},
 {letter:'C',text:'Distinguir as atribuições do § 5º-A do preenchimento do quadro por concurso e transformação de cargos contemplados no art. 4º da EC 104.'},
 {letter:'D',text:'Relacionar o concurso ao art. 37, II, mas excluir a transformação de cargos por não estar prevista como forma de preenchimento na EC 104.'},
 {letter:'E',text:'Reconhecer a transformação prevista na EC 104 como autorização para preencher novas vagas por transposição de qualquer carreira pública.'}
 ],answer:'C',
 explanation:'O § 5º-A do art. 144 disciplina natureza, vinculação e atribuições na redação atual, não enuncia por si a regra de ingresso atribuída no material. O art. 4º da EC 104/2019 prevê preenchimento por concurso e transformação dos cargos nele indicados, de agentes penitenciários e equivalentes. A exigência geral de concurso também se relaciona ao art. 37, II.'
},{A:'Inverte as fontes: o § 5º-A não enuncia o concurso, e o art. 4º da EC 104 disciplina o preenchimento do quadro.',B:'A EC 104 prevê expressamente a transformação dos cargos indicados em seu art. 4º.',D:'O art. 4º da EC 104 contempla expressamente a transformação de cargos, além do concurso.',E:'A transformação constitucional é delimitada aos cargos indicados, não autorização geral para transposição de qualquer carreira.'});
fs.writeFileSync('dist/assets/constitucional-correcao-normativa-l2.js','// Cinco correções incidentais comprovadas na conferência dos preservados.\nexport const constitucionalCorrecaoNormativaL2 = '+JSON.stringify(corrections.map(x=>x.question),null,2)+';\n');
const needsEditorial=x=>['editorial_repair_needed','normative_corrected_editorial_attention'].includes(x.decision);
const editorial=items.filter(needsEditorial);
const report={date:'2026-12-11',baseline:'dfb5bab',read:79,retained:preserve.size,editorialAttention:editorial.length,incidentalCorrections:5,method:'Leitura integral dos 79 registros (enunciado, cinco alternativas, chave e explicação), cotejo constitucional e registro individual. Dificuldade básica ou cobrança literal não foi considerada defeito por si só. Priorizados distratores artificiais, pistas, repetições de operação e precisão normativa.',sources:['https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm','https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc138.htm','https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm','https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc104.htm'],items,normativeCorrections:corrections,limits:'A correção jurídica não substitui automaticamente o reparo editorial dos distratores preservados nesses itens. Não é encerramento da matéria.'};
fs.writeFileSync('relatorios/Constitucional_Conferencia_Complementar_Lote_2_2026-12-11.json',JSON.stringify(report,null,2)+'\n');
const first=JSON.parse(fs.readFileSync('relatorios/Constitucional_Conferencia_Complementar_Lote_1_2026-12-10.json'));
const pending=[...first.items,...items].filter(needsEditorial).sort((a,b)=>a.number-b.number);
const lots=[];for(let i=0;i<pending.length;i+=50)lots.push({lot:lots.length+3,status:'planned',count:Math.min(50,pending.length-i),items:pending.slice(i,i+50).map(x=>({id:x.id,number:x.number,finding:x.finding,scope:'Reparar distratores e operação conforme achado; manter núcleo e trechos válidos, sem preenchimento automático.'}))});
const complementary={date:'2026-12-11',subjectId:'direito-constitucional',auditedProvisional:159,initialCandidateRewrites:91,remainingEditorialItems:pending.length,method:'União por ID dos achados dos 159 provisórios lidos nos dois lotes. A seleção inicial de 91 não representava aprovação dos outros 159. Não são novos erros de gabarito nem reescrita total automática.',distribution:lots.map(l=>l.count),lots,closure:'Após os reparos, reler os itens alterados e cruzar cobertura do recorte do edital. Não adicionar lote por pontuação automatizada isolada.'};
if(new Set(pending.map(x=>x.id)).size!==pending.length)throw Error('Pendência duplicada');
fs.writeFileSync('relatorios/Constitucional_Pendencias_Dirigidas_2026-12-11.json',JSON.stringify(complementary,null,2)+'\n');
plan.lots[1].status='implemented_pending_verification';plan.lots[1].result={rewritten:41,incidentalCorrections:5,preservationChecksRead:79,editorialAttention:editorial.length,report:'Constitucional_Conferencia_Complementar_Lote_2_2026-12-11.json'};
plan.remaining={initialCandidateLotsRemaining:0,provisionalItemsNotYetRead:0,remainingEditorialItems:pending.length,complementaryDistribution:lots.map(l=>l.count),report:'Constitucional_Pendencias_Dirigidas_2026-12-11.json'};
fs.writeFileSync(planPath,JSON.stringify(plan,null,2)+'\n');
console.log(JSON.stringify({read:79,retained:preserve.size,corrected:5,editorialAttention:editorial.length,remainingEditorial:pending.length,lots:lots.map(l=>l.count)}));
