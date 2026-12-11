import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const temp='dist/assets/.constitucional-conferencia-baseline.mjs';
if(fs.existsSync(temp))throw Error('Arquivo temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show','b109a23:dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;
try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Constitucional_Ajustes_2026-12-10.json'));
const notes=new Map([
[2,'Classificação textual válida: quatro alternativas permitem comparar fundamento, objetivo e princípio internacional; manter como item de base.'],
[14,'O próprio enunciado praticamente recita o mandado de segurança; ação popular obrigatória e reclamação como único meio são descartes artificiais.'],
[16,'A descrição recita a injunção; a opção de segurança sem direito líquido e certo enfraquece a comparação entre remédios.'],
[23,'Partidos, autarquias, Ministério Público e Judiciário são usados como entes federativos, tornando a seleção trivial.'],
[27,'Eliminação de todas as garantias e exigência de prova documental completa para investigar são erros excessivamente ostensivos.'],
[29,'Religião oficial e alcance limitado a religiões de representação nacional reduzem a plausibilidade dos distratores.'],
[31,'A correta concentra seis direitos; extradição como direito social e as qualificações exclusivo/único facilitam descarte.'],
[33,'Reserva de nato corretamente delimitada; alternativas usam cargos reais e confundem ministro em geral com STF. Preservar o item de identificação.'],
[35,'Filiação mínima de dez anos e organização paramilitar concorrem com uma correta composta; aproximar as condições partidárias comparadas.'],
[38,'Distinções entre norma geral, suplementação e efeito da lei superveniente estão presentes; manter, sem alegar dificuldade uniforme.'],
[41,'Moeda municipal, estado de sítio municipal e representação internacional tornam a identificação do serviço local excessivamente fácil.'],
[44,'Teto geral expressamente distinguido de subtetos; cinco referências remuneratórias institucionais, sem erro jurídico identificado.'],
[46,'Avaliação informal, decreto independente de processo e discordância da chefia são distratores fracos; a expressão entre outras evita falsa exaustividade.'],
[49,'Contrastes entre corporações são superficiais; explicitar ressalvas da apuração federal e evitar impressão de exclusividade geral do policiamento ostensivo.'],
[52,'Somente exercício direto e delegação permanente são descartes ostensivos; há proximidade excessiva com a questão 1.'],
[59,'Forças Armadas e competência de Estados/Municípios são distratores remotos para finalidade constitucional; comparar categorias próximas.'],
[62,'Nacionalidade portuguesa equiparada e residência de quinze anos tornam o contraste de nacionalidade originária muito simples.'],
[65,'Uma resposta muito curta sintetiza a regra; exceção apenas para países sul-americanos é distrator artificial.'],
[67,'Mantém distinção relevante entre naturalização lusófona e extraordinária; requisito constitucional e gabarito corretos.'],
[69,'Reserva de nato é pertinente, mas repete reconhecimento de um cargo sem explorar condições como faz o novo item 63.'],
[72,'A correta é regra relevante; cargo comissionado e ausência de renda pouco disputam com as hipóteses constitucionais próximas.'],
[74,'Ausência de domicílio e exercício prévio de mandato são distratores fracos; converter em comparação de requisitos de candidatura.'],
[76,'Item numérico de base: todas as idades são próximas de mínimos constitucionais reais; regra e gabarito adequados.'],
[78,'Veto popular automático e consulta a conselho em toda lei são construções artificiais; comparar efeitos de instrumentos reais.'],
[81,'Autarquias com personalidade internacional e subordinação ao DF tornam reconhecimento da lista pouco discriminante.'],
[83,'Quatro distratores repetem regime exclusivo em matérias concorrentes; isso cria pista verbal, apesar do gabarito correto.'],
[86,'Município legislar sobre segurança nacional ou relações internacionais torna o reconhecimento de interesse local trivial.'],
[89,'Autorização anual da União e política monetária não são dúvidas plausíveis sobre competência residual.'],
[92,'A identificação da polícia judiciária federal usa quatro órgãos muito distantes; aproximar atribuições de investigação e execução.'],
[94,'Perícia médico-legal e polícia federal como alternativas à PM simplificam a seleção; comparar funções com condições.'],
[96,'A destinação e a explicação ainda traziam só rodovias; atualizar para policiamento ostensivo de rodovias, ferrovias e hidrovias federais, ressalvadas competências das Forças Armadas (EC 142/2026).'],
[98,'A literalidade do § 8º continua válida; fronteiras, unidades militares e instalações diplomáticas tornam a alternativa óbvia.'],
[105,'Quatro negações amplas ao acesso à Justiça dispensam análise real; a base normativa está correta.'],
[108,'Pena sem processo e culpa de todo investigado são exclusões óbvias; conservar cautela sobre requisitos legais e jurisprudenciais.'],
[113,'Habeas data está corretamente identificado, mas ação popular necessariamente e reclamação sem Judiciário são distratores artificiais.'],
[120,'Quatro negativas improváveis de proteção à gestante contrastam com resposta muito mais completa; precisa reconstruir alternativas.'],
[126,'Adicional de férias é pertinente; opções de valor sobre salário mínimo e livre fixação pelo empregador são fracas.'],
[128,'Obrigatoriedade de participação sindical para contratação e dissolução administrativa facilitam o descarte; aproximar situações de liberdade sindical.'],
[131,'Completar a frase com nos termos da Constituição exige pouca operação intelectual e tem quatro restrições artificiais.'],
[133,'Distinção pertinente entre censura/licença e responsabilidade posterior, em alternativas que enfrentam direitos próximos. Preservar como item de base.'],
[135,'Função social é cobrada por lacuna, com lucro obrigatório e autorização anual como distratores artificiais.'],
[137,'Diretoria reservada a natos e proibição de finalidade lícita não são disputas plausíveis sobre liberdade associativa.'],
[140,'Todos os filiados comparecerem e associação ter natureza sindical tornam fácil completar a expressão judicial/extrajudicial.'],
[142,'Retroatividade benéfica é pertinente, mas os erros se limitam a agravar pena e repercussão social; exigir aplicação temporal concreta.'],
[146,'Renda do condenado e profissão da vítima são critérios remotos; reformular a comparação das condições de execução.'],
[149,'As quatro opções restringem ostensivamente direitos do preso, sem disputa real com a correta.'],
[152,'Competência municipal de declarar guerra e atribuição do Judiciário são distratores remotos.'],
[154,'Revogar a Constituição e delegação municipal tornam trivial a competência legislativa plena estadual.'],
[157,'Ministério Público municipal integrante da Câmara e Presidente delegado criam alternativas artificiais de controle.'],
[160,'Divergência política e conveniência arrecadatória tornam a única hipótese legítima excessivamente destacada.'],
[162,'Quórum do Congresso para lei orgânica e maioria da população não competem com quóruns reais da Câmara.'],
[165,'Moeda estadual, guerra e subordinação dos Municípios são distratores remotos para competência residual.'],
[167,'Parentes em cargo efetivo e contratação verbal tornam demasiado fácil a identificação de cargo em comissão.'],
[169,'Jurisdição e policiamento ostensivo são alternativas muito distantes de funções de confiança; melhorar a proximidade entre atribuições.'],
[172,'Acordo individual e resolução sem publicação fragilizam a seleção de lei específica; explorar iniciativa e revisão/remuneração.'],
[174,'Gabarito sobre dois professores permanece correto, mas a explicação precisa refletir professor com outro de qualquer natureza (EC 138/2025); os distratores ainda merecem aproximação editorial.'],
[176,'Condenação penal prévia e afastamento total de responsabilidade facilitam a seleção do regresso por dolo ou culpa.'],
[178,'Boa distinção entre promoção pessoal e informação institucional, custo, finalidade e prestação de contas; preservar.'],
[181,'Pede decorar o número do artigo e concorre com artigos remotos; substituir a operação por análise do conselho, não mera numeração.'],
[184,'Transferência automática para outro Município e exoneração definitiva tornam a opção constitucional destacada.'],
[186,'Vínculos de terceirização, mandato e comissão simplificam a identificação do efetivo; falta explorar avaliação especial na aplicação da estabilidade.'],
[191,'Livre escolha do valor e equiparação a plano privado são distratores remotos para equilíbrio atuarial.'],
[194,'Mandato bienal e empresa privada sem fiscalização tornam a identificação da carreira específica trivial.'],
[196,'A lacuna admissão compete com exoneração automática e substituição por terceirizados, sem análise de acesso e reserva.'],
[198,'Dispensa de processo e extinção automática de responsabilidade são distratores fracos para independência das instâncias.'],
[203,'Regra de prazo relevante, mas prorrogação indefinida e fixação exclusiva pelo Judiciário facilitam a escolha.'],
[206,'Autorização verbal e mesmo ente não concorrem bem com compatibilidade; precisar que teto se aplica conforme regime constitucional/jurisprudencial de cada vínculo.'],
[212,'Judiciário substituir o Legislativo e Município como único suplementador são distratores artificiais.'],
[217,'O fato aponta diretamente à PF, concorrendo com bombeiros e polícia penal; distinguir competência e ressalvas em situação menos guiada.'],
[224,'Todas as erradas propõem violações flagrantes em oposição à eficiência; reconstruir escolhas de gestão igualmente defensáveis à primeira leitura.'],
[227,'Completar com violação compete com proteção regular e utilização lícita; baixo poder discriminante por contraste verbal.'],
[230,'Completar com direito é trivial; alternativas de ato legislativo sem controle e interesse exclusivo criam pistas.'],
[232,'Identificação do juiz natural válida, mas sigilo absoluto e convencimento sem fundamentação são distratores fracos.'],
[236,'Estágio probatório e investigação sem prisão são remotos para amamentação; exigir aplicação de garantia com condições.'],
[238,'Custódia por suspeita e execução sem devido processo facilitam completar a regra de liberdade provisória.'],
[240,'A alternativa sentença é a única fonte jurisdicional entre denúncia, portaria, investigação e ato administrativo.'],
[242,'Todos os distratores restringem ou substituem ostensivamente a PF; melhorar convivência de atribuições sem exclusões artificiais.'],
[244,'Substituição por empresas e suspensão de direitos ordinária não disputam seriamente com eficiência.'],
[247,'A única negativa sobre polícia judiciária se destaca entre quatro permissões genéricas; reformular o comando e a simetria.'],
[249,'Tortura é a única conduta ilícita entre quatro atribuições regulares; não exige domínio do desenho de segurança pública.']
]);
const retained=new Set([2,33,38,44,67,76,133,178]);
const items=plan.lots[0].preservationChecks.map(x=>{if(!notes.has(x.number))throw Error('Falta leitura '+x.number);return{...x,decision:retained.has(x.number)?'preserve':x.number===96?'normative_corrected':x.number===174?'normative_corrected_editorial_attention':'editorial_repair_needed',finding:notes.get(x.number)};});
if(items.length!==80||notes.size!==80)throw Error('Conferência deve conter exatamente 80 registros');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-constitucional').map(q=>[q.number,q]));
const q96={...previous.get(96),stem:'Na redação constitucional vigente após a EC 142/2026, a Polícia Rodoviária Federal continua sendo órgão permanente da União, estruturado em carreira. Quanto à sua destinação ordinária, o art. 144, § 2º, prevê:',options:[
 {letter:'A',text:'policiamento ostensivo das rodovias, ferrovias e hidrovias federais, na forma da lei, ressalvadas as competências das Forças Armadas.'},
 {letter:'B',text:'policiamento ostensivo das rodovias federais, com atribuição ferroviária mantida em órgão federal policial constitucionalmente distinto.'},
 {letter:'C',text:'policiamento ostensivo das vias municipais e estaduais de circulação regional, mediante assunção automática da competência local.'},
 {letter:'D',text:'apuração das infrações federais com exclusividade, substituindo a função de polícia judiciária da União exercida pela Polícia Federal.'},
 {letter:'E',text:'policiamento das rodovias e ferrovias federais, com exclusão das hidrovias e transferência de sua fiscalização aos Estados.'}
],answer:'A',explanation:'A EC 142/2026 alterou o art. 144, § 2º: a PRF exerce policiamento ostensivo das rodovias, ferrovias e hidrovias federais, na forma da lei e ressalvadas competências das Forças Armadas. A emenda revogou a referência autônoma à polícia ferroviária federal no inciso III e no § 3º. Não lhe transferiu a exclusividade de polícia judiciária da União.',contentVersion:'constitucional-ajustes-20261210-n1'};
const q174={...previous.get(174),explanation:'O art. 37, XVI, a, permite dois cargos de professor, com compatibilidade de horários e observância do regime constitucional do teto. Desde a EC 138/2025, a alínea b também permite um cargo de professor com outro de qualquer natureza, não apenas técnico ou científico. A alínea c contempla dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas.',contentVersion:'constitucional-ajustes-20261210-n1'};
const normativeCorrections=[{question:q96,decision:'normative_replace',legalBasis:'CF, art. 144, § 2º; EC 142/2026, arts. 1º, 5º e 6º',rationales:[
 {letter:'A',correct:true,reason:q96.explanation},
 {letter:'B',correct:false,reason:'Ignora a ampliação da PRF e a revogação da previsão autônoma de polícia ferroviária federal.'},
 {letter:'C',correct:false,reason:'O § 2º não transfere automaticamente vias estaduais e municipais à competência ordinária da PRF.'},
 {letter:'D',correct:false,reason:'A função exclusiva de polícia judiciária da União permanece da Polícia Federal, não da PRF.'},
 {letter:'E',correct:false,reason:'O texto atual também inclui as hidrovias federais no policiamento ostensivo da PRF.'}
]},{question:q174,decision:'normative_explanation_correction',legalBasis:'CF, art. 37, XVI; EC 138/2025',rationales:q174.options.map(o=>({letter:o.letter,correct:o.letter===q174.answer,reason:({A:'A exceção constitucional não admite a acumulação geral de três cargos técnicos ou científicos.',B:'A combinação de magistrado e delegado não se enquadra nas exceções de acumulação propostas.',C:'A Constituição não admite exercício simultâneo dos mandatos de prefeito e governador.',D:q174.explanation,E:'Dois cargos privativos de advogado público não constituem a exceção constitucional de dois professores.'})[o.letter]}))}];
fs.writeFileSync('dist/assets/constitucional-correcao-normativa-l1.js','// Correções incidentais comprovadas fora do manifesto de 50 reescritas.\nexport const constitucionalCorrecaoNormativaL1 = '+JSON.stringify(normativeCorrections.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Constitucional_Conferencia_Complementar_Lote_1_2026-12-10.json',JSON.stringify({date:'2026-12-10',read:80,scope:'Leitura integral dos 80 registros previstos para conferência neste lote; não é auditoria dos outros 79.',retained:retained.size,normativeCorrected:2,editorialAttention:items.filter(x=>x.decision.includes('editorial')).length,conclusion:'A seleção inicial de 91 não pode ser tratada como total definitivo de retoques. Os itens de preservação provisória contêm alternativas frágeis. Os achados abaixo não são 70 novos erros de gabarito nem exigência automática de reescrita integral: precisam de reparo proporcional ao achado. Dimensionar a etapa complementar após a leitura dos 79 restantes, sem alterar silenciosamente o tamanho dos lotes.',sources:['https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm','https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc138.htm','https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm'],items,normativeCorrections},null,2)+'\n');
plan.lots[0].status='implemented_verified_pending_publication';plan.lots[0].result={rewritten:50,normativeCorrectionsOutsideManifest:2,preservationChecksRead:80,editorialAttention:items.filter(x=>x.decision.includes('editorial')).length,report:'Constitucional_Conferencia_Complementar_Lote_1_2026-12-10.json'};
plan.remaining={nextPlannedLot:41,provisionalItemsNotYetRead:79,editorialFindingsFromFirst80:items.filter(x=>x.decision.includes('editorial')).length,finalAdditionalLotCount:'not_determined_before_reading_remaining_79'};
fs.writeFileSync('relatorios/Plano_Constitucional_Ajustes_2026-12-10.json',JSON.stringify(plan,null,2)+'\n');
console.log(JSON.stringify({read:80,retained:retained.size,normativeCorrections:2,editorialAttention:items.filter(x=>x.decision.includes('editorial')).length}));
