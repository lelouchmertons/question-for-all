import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='4688a62',temp='dist/assets/.processual-fechamento-base.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');
fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let bank;try{bank=(await import(pathToFileURL(process.cwd()+'/'+temp))).questionBank;}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(7,'CPP, art. 5º, § 1º, b e c','Alternativas antigas exigiam sentença e confissão; distinguir indicação nominal de razões de vinculação e dados das testemunhas.',
'O ofendido apresenta requerimento de inquérito com descrição circunstanciada e nome do suspeito. Conhece o motivo pelo qual o relaciona ao fato e os nomes, profissões e residências das testemunhas, mas omite essas informações por considerá-las desnecessárias após identificar o suspeito. À luz dos requisitos legais, cabe:',[
'incluir as razões da vinculação e os dados disponíveis das testemunhas, pois nomear o suspeito não esgota o conteúdo previsto.',
'limitar a complementação à profissão do suspeito, pois a identificação nominal substitui as razões da atribuição.',
'reservar os nomes das testemunhas para a denúncia, pois o requerimento inicial deve conter apenas dados do suspeito.',
'informar as testemunhas sem indicar suas residências, pois esse dado só pode ser colhido em audiência judicial.',
'adiar a indicação dos motivos até o indiciamento, quando surge a primeira oportunidade legal de justificar a atribuição.'
],'O art. 5º, § 1º, prevê, sempre que possível, os sinais ou individualização do apontado autor e as razões de convicção ou presunção, além de nome, profissão e residência das testemunhas. No caso, os dados são conhecidos; a exigência não se confunde com prova conclusiva de culpa.',[
'A profissão do suspeito não substitui as razões que o vinculam ao fato.',
'A indicação disponível de testemunhas já integra o requerimento, não fica reservada à denúncia.',
'A residência consta da enumeração legal e é conhecida no caso.',
'O requerimento já deve trazer as razões disponíveis, antes do eventual indiciamento.'
]);
add(8,'CPP, art. 5º, § 2º','Repetia 234 com distratores de condenação automática; cobrar objeto e limite da decisão no recurso policial.',
'A vítima recorre ao chefe de Polícia contra o indeferimento da abertura de inquérito. Pede que a decisão superior examine a procedência do requerimento e, no mesmo ato, determine ao promotor o oferecimento da denúncia. Quanto ao alcance desse recurso:',[
'permite rever o indeferimento policial, mas não atribui à chefia de Polícia o poder de ordenar a denúncia ao Ministério Público.',
'transfere à chefia a formação da opinião acusatória, pois o recurso substitui o exame ministerial dos elementos.',
'exige remessa à instância revisora do Ministério Público, porque o indeferimento equivale a arquivamento ministerial.',
'limita a chefia a corrigir defeitos de assinatura, ficando vedado rever os fundamentos do indeferimento.',
'depende de prévia manifestação judicial favorável à denúncia para que o chefe possa apreciar o requerimento.'
],'O recurso do art. 5º, § 2º, tem por objeto o despacho policial de indeferimento. Não se confunde com a revisão de arquivamento do art. 28 e não transfere à chefia policial a atribuição acusatória do Ministério Público. Rever a abertura não significa determinar a propositura da ação.',[
'Rever ato policial não transfere a titularidade da ação penal pública.',
'O ato recorrido é policial, não uma manifestação ministerial de arquivamento.',
'O dispositivo não restringe a revisão a erros materiais ou de assinatura.',
'A lei não condiciona esse recurso a juízo prévio favorável à acusação.'
]);
add(9,'CPP, arts. 5º, § 4º, e 39','Retirar impossibilidades funcionais dos distratores; distinguir esclarecimento preliminar e instauração sem vontade de representar.',
'Em crime sujeito a representação, sem regra especial, a vítima pede apenas orientação sobre seus direitos e declara expressamente que ainda não deseja a persecução. A polícia propõe tratar essa conversa informativa como representação, porque o fato já está identificado. A proposta:',[
'não se sustenta: o conhecimento do fato não substitui a manifestação de vontade exigida para iniciar o inquérito nessa hipótese.',
'é suficiente, pois a identificação do fato na conversa converte o pedido de orientação em autorização de persecução.',
'pode ser adotada se duas testemunhas confirmarem o relato, substituindo a vontade da vítima por corroboração probatória.',
'fica regularizada pela posterior assinatura do delegado no termo, ainda que este registre a recusa de representar.',
'passa a ser válida se o suspeito for identificado, pois a representação condiciona apenas investigações de autoria desconhecida.'
],'A representação não exige fórmula sacramental, mas pressupõe manifestação compatível com o desejo de persecução. O caso expressamente a afasta. Nem a procedência da notícia, nem identificação ou corroboração dispensam a condição do art. 5º, § 4º, para a instauração.',[
'O conteúdo da conversa nega a vontade que a alternativa pretende presumir.',
'Testemunhas podem corroborar fatos, não substituir a manifestação do legitimado.',
'A assinatura policial não converte recusa expressa em representação.',
'A condição relaciona-se à natureza da ação, não ao conhecimento da autoria.'
]);
add(12,'CPP, art. 6º, II; arts. 118 e 120','Distratores antigos eram destruição e falta de identificação; distinguir liberação pericial para apreensão de restituição ao proprietário.',
'Peritos liberam um instrumento após os exames do local. Seu proprietário pede recebê-lo imediatamente, embora o objeto mantenha relação com o fato e interesse probatório. A expressão liberação pelos peritos, no art. 6º, II:',[
'autoriza a etapa de apreensão policial nas condições legais, sem significar por si decisão de restituição ao proprietário.',
'encerra o interesse processual do objeto, bastando a prova da propriedade para impedir sua apreensão.',
'equivale à decisão judicial de restituição, ficando a autoridade policial vinculada à entrega requerida.',
'permite apreender o instrumento apenas se a perícia já tiver identificado também o autor do crime.',
'condiciona a apreensão a novo exame de local, porque o término do primeiro retira o objeto da investigação.'
],'A liberação pericial mencionada no art. 6º, II, permite a apreensão do objeto relacionado ao fato depois da atuação técnica. Não é sinônimo de restituição. A permanência de interesse probatório deve ser considerada segundo o regime dos objetos apreendidos, sem atribuir aos peritos essa decisão jurídica.',[
'A propriedade, sozinha, não elimina interesse probatório ainda existente.',
'Liberação técnica não equivale a decisão judicial de restituição.',
'O vínculo do objeto com o fato não depende de autoria já determinada.',
'O encerramento do exame de local não exige sua repetição como condição da apreensão.'
]);
add(18,'CPP, art. 9º','Formalização antes oposta a memória pessoal; cobrar rubrica e unidade documental sem negar meios eletrônicos.',
'Em procedimento físico regido pela forma do art. 9º do CPP, as peças do inquérito foram datilografadas e reunidas em um só processado. A autoridade assina apenas o ofício de encaminhamento e dispensa rubricar as peças, por entender que o ofício supre essa exigência. A avaliação correta é:',[
'a reunião das peças não supre a rubrica da autoridade exigida para as peças datilografadas pelo dispositivo.',
'o ofício supre a rubrica porque autentica, por presunção, o conteúdo de cada peça datilografada do processado.',
'a rubrica compete ao Ministério Público ao receber os autos, sendo inadequada sua realização pela autoridade policial.',
'a datilografia exige autuar cada ato separadamente, pois a rubrica só pode ser dispensada em autos fragmentados.',
'a rubrica fica substituída pela assinatura do investigado no primeiro termo, desde que se mantenha a mesma numeração.'
],'No recorte expressamente físico, o art. 9º prevê peças reduzidas a escrito ou datilografadas, em um só processado, e rubrica da autoridade no segundo caso. A regra não é satisfeita apenas pela assinatura do ofício. O item não afasta regimes próprios de documentação eletrônica.',[
'O ofício de encaminhamento não substitui a formalidade prevista para as peças.',
'O dispositivo atribui a rubrica à autoridade, não ao destinatário ministerial.',
'A lei prevê um só processado, sem exigir fragmentação por ato.',
'A assinatura do investigado em um termo não autentica as demais peças pela regra citada.'
]);
add(23,'CPP, arts. 17 e 18','Redundância com 36 e 32; delimitar despacho policial de arquivamento sem eficácia como marco jurídico para exigir novas provas.',
'Delegado lançou despacho denominado arquivamento, sem remeter os autos ao órgão competente. Ao reconhecer o vício, pretende prosseguir nas diligências, mas sustenta que precisa demonstrar provas novas porque seu despacho teria produzido o efeito do arquivamento regular por insuficiência probatória. Essa premissa:',[
'é incorreta: o ato policial vedado não equivale ao arquivamento regular que fundamenta a discussão sobre novas provas.',
'é correta: a denominação usada no despacho vincula a investigação ao regime de reabertura do art. 18.',
'é correta se o investigado recebeu cópia, pois a comunicação convalida a competência para arquivar.',
'é incorreta porque o arquivamento policial produz coisa julgada material e impede retomar a investigação.',
'é correta quando não houve recurso da vítima, pois a inércia desloca ao delegado a competência ministerial.'
],'O art. 17 veda ao delegado mandar arquivar. Um despacho praticado sem essa competência não se equipara ao arquivamento regular por insuficiência de elementos para exigir, só por ele, o regime de novas provas. Isso não dispensa examinar a legalidade e a base das diligências que se pretendam realizar.',[
'O nome atribuído ao ato não cria a competência vedada pelo art. 17.',
'A ciência do investigado não sana incompetência para ordenar o arquivamento.',
'O despacho policial descrito não cria coisa julgada material.',
'A falta de recurso da vítima não transfere competência para arquivar.'
]);
add(24,'CPP, art. 18; STF, Súmula 524','Prova nova genérica repetia 203 e 229; cobrar corroboração nova apesar de conclusão semelhante.',
'Após arquivamento regular por insuficiência de provas, surge exame de gravação antes desconhecida que permite reconhecer detalhe relevante da execução. Sua conclusão é compatível com suspeita já narrada, mas acrescenta suporte probatório inexistente nos autos. A novidade deve ser aferida:',[
'pelo conteúdo probatório acrescentado, sem descartá-la apenas porque converge com hipótese anteriormente insuficiente.',
'pela divergência em relação à suspeita inicial, pois prova confirmatória não pode ser nova para fins de retomada.',
'pela data de elaboração do laudo, bastando que seja posterior mesmo sem acrescentar informação relevante.',
'pelo ineditismo do tipo de exame, ficando excluído resultado obtido por método já utilizado no inquérito.',
'pela substituição integral do objeto investigado, exigindo-se fato criminoso diferente para retomar as pesquisas.'
],'O relevante é a novidade substancial do suporte e sua pertinência. Uma prova pode corroborar hipótese anterior e ainda ser nova porque seu conteúdo não foi considerado no arquivamento. Não basta dar nova data à mesma informação; tampouco se exige conclusão divergente ou outro crime.',[
'Convergência da conclusão não elimina o acréscimo probatório antes inexistente.',
'A data posterior, isolada, não demonstra novidade substancial.',
'O método pode ser conhecido e o conteúdo probatório ser novo.',
'As novas pesquisas podem se referir ao mesmo fato arquivado por insuficiência.'
]);
add(26,'CPP, art. 20; Estatuto da OAB, art. 7º, XIV e §§ 10–11; SV 14','Trocar defesa impedida e ocultação ilícita por distinção entre sigilo público e acesso profissional.',
'Diligência em andamento depende de reserva perante o público. Ao mesmo tempo, o defensor constituído pede acesso a laudo já documentado pertinente à defesa, cuja exibição não revela a diligência reservada. O setor nega o pedido por aplicar ao defensor a mesma restrição imposta à imprensa. Essa equiparação:',[
'desconsidera regimes de acesso distintos; a reserva pública não justifica por si negar o elemento documentado nas condições descritas.',
'é adequada, pois o interesse investigativo transforma o defensor em terceiro sujeito ao mesmo regime da imprensa.',
'deve ser mantida até o relatório final, quando o primeiro elemento documentado passa a integrar o direito defensivo de acesso.',
'fica correta se o laudo tiver sido produzido por perito oficial, pois o caráter oficial torna seu conteúdo reservado ao órgão acusador.',
'é necessária até a apresentação da denúncia, porque o vínculo com a defesa só pode ser reconhecido na ação penal.'
],'O sigilo do art. 20 não tem o mesmo alcance para divulgação pública e para acesso profissional da defesa. A SV 14 protege acesso aos elementos já documentados pertinentes ao exercício defensivo, nos limites legais. O caso afasta risco à diligência em curso e pressupõe defensor constituído.',[
'A defesa não se equipara à imprensa quanto aos elementos pertinentes já documentados.',
'O direito de acesso não nasce apenas com o relatório final.',
'A autoria oficial do exame não reserva o laudo exclusivamente à acusação.',
'A atuação defensiva e a prerrogativa de acesso também existem na investigação.'
]);
add(31,'CPP, art. 11','Objeto acompanhando autos repetia 275; distinguir instrumento de infração e objeto de interesse probatório sem função executiva.',
'Um caderno apreendido não foi empregado para executar a infração, mas contém registros pertinentes à sua prova. A unidade pretende excluí-lo do acompanhamento documental do inquérito porque só instrumentos usados na execução seriam alcançados pelo art. 11. Essa leitura:',[
'restringe indevidamente o dispositivo, que também contempla objetos com interesse para a prova, além dos instrumentos do crime.',
'é correta, pois o objeto sem função executiva só pode integrar ação civil, ainda que esclareça o fato penal.',
'é correta quando os registros forem manuscritos, porque escritos particulares não podem acompanhar o inquérito.',
'é incorreta porque a apreensão torna o caderno instrumento do crime, dispensando demonstrar seu interesse probatório.',
'é correta até que haja denúncia, pois o interesse probatório de objeto sem função executiva surge nessa fase.'
],'O art. 11 abrange instrumentos do crime e objetos que interessem à prova. Não é preciso que o caderno tenha sido instrumento de execução para ser pertinente. O vínculo probatório continua sujeito a identificação, guarda e demais cautelas; a apreensão não altera por si a natureza do objeto.',[
'A pertinência à prova penal não depende de uso na execução do delito.',
'O caráter manuscrito não exclui escritos particulares do inquérito.',
'A apreensão não transforma todo objeto em instrumento nem dispensa demonstrar pertinência.',
'O interesse probatório pode existir durante a investigação, antes da denúncia.'
]);
add(36,'CPP, arts. 17 e 42','Mesmo objetivo de 23; manter indisponibilidade distinguindo decisão policial e atuação posterior do MP.',
'Ao concluir inquérito, o delegado dispõe de elementos que entende suficientes, mas anuncia que encerrará a apuração sem remessa porque considera inconveniente processar o investigado. Defende que a direção das diligências lhe confere disponibilidade sobre a persecução. A conclusão:',[
'confunde direção investigativa com poder de disposição, pois a autoridade policial não pode mandar arquivar os autos.',
'é adequada quando já não há diligências pendentes, porque concluir a coleta transfere à polícia a decisão de acusar.',
'é adequada se o ofendido concordar, pois seu consentimento delega ao investigador o poder de arquivar.',
'só seria inadequada se o delegado discordasse da suficiência das provas, sendo livre o arquivamento por conveniência.',
'fica regularizada com a renúncia policial à acusação, ato que substitui a manifestação do Ministério Público.'
],'A autonomia para organizar diligências não implica disponibilidade sobre o inquérito. O art. 17 impede o arquivamento pela polícia, inclusive por juízo próprio de conveniência. Concluir a investigação exige encaminhamento regular e não se confunde com exercer a atribuição acusatória.',[
'O fim das diligências não transfere a titularidade acusatória ou o arquivamento à polícia.',
'O acordo do ofendido não cria competência policial para arquivar.',
'A vedação não se limita ao arquivamento por insuficiência de prova.',
'A polícia não detém acusação de que possa renunciar para substituir o Ministério Público.'
]);
add(39,'CPP, arts. 4º e 6º, III','Justa causa tratada como fórmula; diferenciar investigação de fato determinado de procura aberta por crime.',
'Um procedimento é aberto para procurar eventual infração atribuível a uma pessoa, sem apontar acontecimento, circunstância verificável ou fonte concreta. A justificativa afirma que a investigação descobrirá depois qual crime deve ser seu objeto. Para controlar a legitimidade desse procedimento, é relevante que:',[
'a apuração se vincule a base fática minimamente delimitada, distinguindo esclarecimento de fato de procura especulativa por infração.',
'a indicação da pessoa substitua a descrição do fato, pois a identidade é o elemento que delimita o objeto criminal.',
'a ausência de fato seja compensada pela extensão temporal da pesquisa, tornando a apuração mais representativa.',
'a autorização administrativa superior dispense a delimitação, por conferir presunção de ocorrência do crime buscado.',
'o objeto possa ser definido pela primeira medida invasiva, cuja utilidade posterior justifica retroativamente sua instauração.'
],'Não se exige certeza de condenação para investigar, mas é necessário um suporte fático que legitime a atuação. O caso não descreve notícia concreta a esclarecer: pretende encontrar um crime para uma pessoa previamente escolhida. A amplitude ou utilidade posterior não substitui essa base inicial.',[
'Identificar a pessoa não equivale a descrever o acontecimento investigável.',
'Ampliar o tempo de devassa não corrige a falta de suporte fático.',
'A aprovação hierárquica não cria presunção suficiente de crime não delimitado.',
'O resultado de restrição não fornece, retroativamente, o fundamento que faltava para determiná-la.'
]);
add(41,'CPP, art. 4º; Lei 8.112/1990, arts. 125 e 126, no recorte federal expresso','A coexistência era óbvia entre alternativas absurdas; delimitar repercussão vinculante da absolvição por inexistência do fato.',
'Em regime federal da Lei 8.112/1990, servidor responde por fato idêntico nas esferas penal e administrativa. Sentença penal definitiva reconhece a inexistência do fato que também constituía a única base da imputação funcional. A autonomia das instâncias permite:',[
'a coexistência das apurações, mas não afasta a repercussão legal dessa absolvição sobre a responsabilidade administrativa pelo mesmo fato.',
'manter essa responsabilidade com base no mesmo fato declarado inexistente, pois a autonomia impede comunicação entre as esferas.',
'converter a inexistência do fato em insuficiência de provas administrativa, sem observar o fundamento da sentença penal.',
'considerar vinculante a sentença apenas se ela tivesse condenado, pois absolvições não produzem repercussão administrativa.',
'exigir concordância da autoridade policial com a sentença como condição para reconhecer a repercussão na esfera funcional.'
],'O caso fixa regime federal e identidade do fato, evitando generalização sobre estatutos locais. A Lei 8.112 admite cumulação de responsabilidades e afasta a administrativa quando a absolvição criminal nega a existência do fato ou sua autoria. Autonomia não significa impermeabilidade a essas repercussões.',[
'O art. 126 prevê precisamente a repercussão da negativa de existência ou autoria.',
'Não se pode substituir o fundamento definitivo de inexistência por mera dúvida probatória.',
'A lei atribui efeitos a determinados fundamentos absolutórios, não só à condenação.',
'A repercussão legal não depende de concordância policial com a sentença.'
]);
add(49,'CPP, art. 28, § 1º; STF, ADIs 6298 e conexas','Prazo repetia 247; aplicar legitimidade do representante legal sem confundir revisão com queixa subsidiária.',
'Vítima incapaz tem o arquivamento regularmente comunicado a seu representante legal. Dentro do prazo de trinta dias, este pede a revisão à instância competente do Ministério Público. O órgão recusa o pedido porque a vítima não o assinou pessoalmente. Nessa situação:',[
'o representante legal tem legitimidade expressa para provocar a revisão, não se exigindo a assinatura pessoal da vítima incapaz.',
'a recusa é adequada, porque a representação legal só opera no oferecimento da queixa, não na revisão ministerial.',
'o pedido deve ser convertido em ação penal subsidiária, pois a comunicação de arquivamento equivale a inércia ministerial.',
'a revisão só poderá ser provocada pelo juiz, ficando o representante limitado a requerer diligências policiais.',
'a assinatura da vítima será dispensável apenas depois de iniciado processo penal sobre o mesmo fato.'
],'O § 1º do art. 28 contempla vítima ou representante legal no prazo contado da comunicação. A manifestação ministerial de arquivamento não se confunde com inércia que autorize, por esse motivo, ação subsidiária. A possibilidade de provocação judicial nas condições fixadas pelo STF não exclui o legitimado descrito.',[
'O dispositivo contempla expressamente o representante também na revisão.',
'Arquivamento manifestado não equivale, por si, à inércia no oferecimento da ação.',
'A legitimação judicial reconhecida pelo STF não elimina a da vítima ou representante.',
'A revisão pode ocorrer antes de ação penal e não depende de processo já iniciado.'
]);
add(51,'CPP, art. 158','Indispensabilidade anteriormente oposta a sentença e vontade da vítima; diferenciar exame indireto de confissão detalhada.',
'Os vestígios de uma infração estão preservados e podem ser examinados. O acusado confessa e descreve detalhes compatíveis com fotografias do local. A acusação propõe usar a confissão como exame indireto de corpo de delito para dispensar a perícia disponível. A equiparação:',[
'não procede, pois a confissão não se transforma em exame pericial indireto nem supre o exame exigido na hipótese descrita.',
'é admissível quando a confissão contém detalhes, passando a ter natureza pericial por sua correspondência com fotografias.',
'é admissível se a defesa concordar, porque a exigência do exame integra apenas o interesse disponível das partes.',
'depende de o delegado rubricar a confissão, formalidade que lhe atribui o valor técnico de laudo indireto.',
'torna-se suficiente após o indiciamento, pois esse ato supre a necessidade de comprovação pericial da materialidade.'
],'O art. 158 admite exame direto ou indireto, mas exclui seu suprimento pela confissão. O caso mantém vestígios examináveis, não descrevendo desaparecimento que permita discutir o art. 167. Detalhamento narrativo e concordância das partes não convertem declaração do acusado em perícia.',[
'A riqueza da narrativa não altera a natureza da confissão para exame técnico.',
'A concordância das partes não derroga a exigência do art. 158 no caso.',
'A rubrica autentica o ato, sem transformar seu conteúdo em conclusão pericial.',
'O indiciamento não substitui prova pericial exigível da materialidade.'
]);
add(53,'CPP, arts. 158 e 167','Texto antigo confundia perícia indireta e prova testemunhal supletiva; distinguir a natureza das duas vias.',
'Em dois casos, o exame direto tornou-se impossível. No primeiro, peritos elaboram laudo a partir de registros técnicos idôneos. No segundo, sem base viável para exame, testemunhas relatam vestígios desaparecidos. A classificação tecnicamente adequada é:',[
'distinguir a perícia indireta do primeiro caso do suprimento testemunhal do segundo, sem denominar todo relato um laudo pericial.',
'atribuir natureza pericial aos dois resultados, porque a impossibilidade de exame direto transforma testemunhas em peritos.',
'classificar ambos como confissão indireta, porque a fonte utilizada não é mais o objeto material originário.',
'rejeitar o primeiro como prova testemunhal e aceitar o segundo como exame direto, em razão da percepção original das testemunhas.',
'tratar o segundo como laudo complementar do primeiro, mesmo que não exista relação entre as duas investigações.'
],'O exame pericial pode ser indireto e continua sendo perícia fundada em base tecnicamente examinável. O art. 167 admite prova testemunhal para suprir a falta quando vestígios desapareceram e o exame é impossível. O suprimento não transforma testemunho em laudo nem equivale à confissão.',[
'A impossibilidade de exame direto não investe testemunhas na função pericial.',
'As fontes descritas não são declarações confessionais do acusado.',
'Percepção de testemunha continua prova testemunhal, não exame direto por perito.',
'Casos independentes não se convertem em exame inicial e complementar de uma mesma perícia.'
]);
add(57,'CPP, art. 159, §§ 1º e 2º','Compromisso repetia 145 e 156; cobrar individualidade do compromisso na dupla supletiva.',
'Na falta de perito oficial, duas pessoas que satisfazem os requisitos legais são nomeadas para o exame. Apenas uma presta compromisso, e o termo registra que ela o assume em nome da dupla. A segunda assina o laudo, mas não assume o encargo formalmente. A providência adequada é:',[
'regularizar a assunção do compromisso por ambos, pois a declaração de um não representa o dever pessoal do outro.',
'considerar o compromisso cumprido pela dupla, pois a perícia conjunta cria representação recíproca entre os nomeados.',
'exigir compromisso apenas daquele que redigir o laudo, ficando o coautor responsável somente pela leitura final.',
'dispensar o segundo compromisso se os dois tiverem a mesma formação, pois essa coincidência unifica a investidura.',
'substituir a segunda assinatura pela do escrivão, que passa a assumir o encargo técnico em nome do nomeado.'
],'A perícia supletiva é realizada por duas pessoas habilitadas, e o § 2º exige compromisso dos peritos não oficiais. Trata-se de dever ligado à atuação pessoal de cada nomeado. A correção da formalização não autoriza afirmar, sem exame do caso, nulidade automática de toda prova já produzida.',[
'O encargo pessoal não cria procuração recíproca para prestar compromisso.',
'O dever não fica restrito ao redator quando ambos atuam como peritos.',
'Formação igual não elimina a individualidade da nomeação e do compromisso.',
'O escrivão não assume por assinatura a função técnica do segundo perito.'
]);
add(58,'CPP, art. 159, §§ 3º e 4º; art. 276','Quesitos antes contrapostos a impor resultados; distinguir assistente técnico de assistente de acusação.',
'Acusado indica especialista para assistência técnica pericial. A unidade recusa a indicação por entender que a expressão assistente se destina apenas ao ofendido habilitado como assistente de acusação. Quanto à distinção das funções:',[
'a assistência técnica pericial também pode ser indicada pelo acusado, observada a admissão e a disciplina legal de sua atuação.',
'a indicação deve ser indeferida, pois o especialista do acusado só pode atuar após habilitar-se como assistente de acusação.',
'o especialista indicado assume a posição do perito nomeado assim que o acusado apresenta seus dados profissionais.',
'a indicação fica reservada ao Ministério Público quando o exame for oficial, para preservar a natureza pública da prova.',
'o acusado pode formular quesitos, mas deve aguardar indicação de especialista pelo ofendido para ter assistência técnica.'
],'O assistente técnico pericial não se confunde com assistente de acusação. O § 3º admite indicação também pelo acusado, sem lhe transferir a nomeação do perito. A atuação do indicado deve observar o § 4º, inclusive admissão judicial e momento legal.',[
'As funções de assistência técnica e assistência de acusação têm regimes e legitimados distintos.',
'A indicação pela parte não equivale a nomeação para realizar a perícia oficial.',
'O exame oficial não elimina a faculdade defensiva expressa no § 3º.',
'A defesa não depende de escolha técnica feita pelo ofendido.'
]);
add(61,'CPP, arts. 160 e 181','Descrição do laudo tinha distratores de pena e culpa; cobrar quesito relevante omitido apesar de conclusão.',
'Laudo identifica o objeto, descreve o exame e apresenta conclusão geral, mas deixa sem resposta quesito pertinente capaz de alterar o alcance dessa conclusão. A unidade considera suficiente ter mencionado o tema na introdução. À luz do CPP, deve-se:',[
'enfrentar a omissão mediante o procedimento de esclarecimento ou complementação, pois menção introdutória não equivale à resposta ao quesito.',
'considerar o quesito respondido pela existência da conclusão geral, ainda que esta não trate da informação solicitada.',
'rejeitar o pedido de esclarecimento por estar o quesito formulado como pergunta, formato incompatível com laudo técnico.',
'transferir ao juiz a produção da resposta técnica faltante, em substituição à complementação pelos peritos.',
'desconsiderar o quesito porque sua relevância só poderia ser examinada antes de iniciada a perícia.'
],'O art. 160 exige descrição do examinado e respostas aos quesitos. Uma conclusão geral não sana necessariamente omissão relevante, e o art. 181 oferece meios de suprimento e esclarecimento. O caso afasta questão irrelevante ou informação já claramente respondida em outra passagem.',[
'A conclusão não cobre automaticamente uma pergunta técnica que deixou de enfrentar.',
'Quesitos são questões a responder; seu formato interrogativo não impede esclarecimento.',
'O juiz aprecia a prova, mas não deve fabricar conhecimento técnico que o laudo omitiu.',
'A relevância e as omissões do laudo podem ser controladas após sua elaboração.'
]);
add(62,'CPP, art. 180','Divergência genérica repetia 177; cobrar possibilidade de o terceiro aderir a um laudo.',
'Dois peritos apresentam conclusões divergentes, regularmente registradas. Nomeado terceiro, ele adere, com fundamentação, a uma das posições. A parte requer novo exame por outros peritos sob argumento de que o art. 180 impõe renovação mesmo quando o terceiro acompanha um dos primeiros. O pedido:',[
'não se apoia nessa leitura do dispositivo, que relaciona a possibilidade de novo exame ao terceiro divergir de ambos os anteriores.',
'deve ser acolhido porque a nomeação do terceiro impede que ele adira a posição já registrada.',
'deve ser acolhido porque a concordância do terceiro torna juridicamente inexistente o laudo divergente.',
'dispensa análise porque a conclusão do terceiro vincula a sentença, tornando irrelevante o pedido da parte.',
'é necessário porque o terceiro só pode revisar a forma dos laudos, sem examinar a questão técnica discutida.'
],'O art. 180 prevê o terceiro diante da divergência e permite novo exame por outros se ele divergir de ambos. A adesão fundamentada a uma das posições não configura, por si, a hipótese invocada. Isso não cria vinculação judicial nem impede providência adicional fundada em outra necessidade concreta.',[
'O terceiro pode acompanhar uma posição; a lei não exige uma terceira conclusão diferente.',
'A concordância não apaga o laudo que deve continuar registrado e apreciado.',
'O art. 182 afasta vinculação judicial ao resultado pericial.',
'O terceiro é chamado para a divergência técnica, não limitado à revisão gráfica ou formal.'
]);
add(66,'CPP, art. 158-A, § 2º','Reconhecimento repetia 91; cobrar preservação quando hipótese inicial de infração é incerta.',
'Agente público encontra marca compatível com possível adulteração de objeto relacionado a fato investigado. Ainda não sabe se a marca resultará de crime ou de desgaste. Propõe aguardar certeza da natureza criminosa antes de protegê-la. Na responsabilidade pela preservação:',[
'o potencial interesse pericial reconhecido já justifica preservar o elemento, sem exigir conclusão prévia de que a marca comprova crime.',
'a preservação fica condicionada a laudo preliminar que afaste a hipótese de desgaste natural.',
'a responsabilidade só nasce quando a marca é recolhida, pois antes não existe objeto sob custódia material.',
'o registro da dúvida substitui a proteção física, ainda que o objeto permaneça exposto a alteração.',
'a responsabilidade depende da confirmação de autoria, por não haver vínculo individual definido nessa etapa.'
],'O § 2º do art. 158-A se refere ao agente que reconhece elemento de potencial interesse para prova pericial. A preservação viabiliza esclarecer hipóteses, inclusive inocentes; não pressupõe certeza sobre crime ou autoria. Registrar a dúvida não substitui proteger o que pode ser examinado.',[
'A certeza pericial que se pretende obter não é condição prévia da preservação.',
'O dever pode anteceder a coleta do material reconhecido.',
'Documentar a dúvida não elimina o risco de alteração do elemento.',
'A preservação da possível evidência não depende de autoria já conhecida.'
]);
add(72,'CPP, art. 158-B, V','Acondicionamento genérico; cobrar reembalagem de preservação sem apagar percurso anterior.',
'Amostra individualizada chega em recipiente cuja condição ameaça alterar suas características. É tecnicamente possível transferi-la de forma controlada para embalagem adequada, registrando motivo, responsáveis, identificação e sequência dos lacres. A equipe deve avaliar:',[
'a transferência documentada para preservar o material, sem fazer a nova embalagem aparentar ser o acondicionamento originário.',
'a manutenção do recipiente inadequado, porque preservar a primeira embalagem prevalece sobre conservar as características da amostra.',
'a abertura de nova cadeia sem referência à anterior, pois o recipiente correto elimina a relevância da etapa inadequada.',
'o uso da etiqueta antiga como registro suficiente da transferência, dispensando documentar quem realizou a operação.',
'a atribuição retroativa da nova embalagem ao coletor inicial, desde que se conserve o mesmo número do inquérito.'
],'Conservar o vestígio e documentar seu percurso são deveres complementares. A condição inadequada deve ser registrada e sua repercussão examinada; a correção do recipiente não apaga a fase anterior. O enunciado pressupõe transferência tecnicamente controlável, não manipulação informal ou cura automática de eventual degradação.',[
'A identidade da embalagem não justifica manter risco evitável ao próprio material.',
'A mudança de recipiente não permite apagar a trajetória do vestígio.',
'A etiqueta identifica o objeto, mas não substitui o registro da nova intervenção.',
'Atribuir a operação a quem não a fez produz registro falso da cadeia.'
]);
add(73,'CPP, art. 158-B, V; art. 158-D','Embalagem individual abstrata repetida; separar logística comum de mistura das unidades individualizadas.',
'Vestígios de origens distintas foram individualmente acondicionados em recipientes adequados, identificados e lacrados. Esses recipientes são levados em uma caixa externa de transporte, mantidas as condições de preservação e os registros. A mera utilização da caixa externa:',[
'não equivale a mistura dos vestígios, se preservadas as unidades individualizadas e as demais condições legais de transporte.',
'viola a individualização mesmo sem contato entre materiais, porque a lei exige veículo exclusivo para cada recipiente.',
'substitui os registros das unidades, bastando identificar a caixa por um único número da remessa.',
'permite romper os lacres internos antes do transporte, pois o fechamento externo passa a cumprir sua função.',
'dispensa conferir as características de cada material, pois a caixa externa torna uniforme o acondicionamento necessário.'
],'Individualizar o vestígio não significa exigir um veículo ou trajeto exclusivo para cada recipiente. O caso distingue acondicionamento próprio e embalagem logística externa, mantendo lacres, identidade, documentação e condições adequadas. A caixa não supre falhas nas unidades nem autoriza sua mistura.',[
'A exigência de embalagem individual não cria, por si, veículo exclusivo por amostra.',
'O protocolo da remessa não elimina a identificação de cada vestígio.',
'O fechamento externo não autoriza romper lacres internos regularmente instalados.',
'As condições materiais continuam dependentes da natureza de cada vestígio.'
]);
add(77,'CPP, art. 158-B, VIII','Processamento antes oposto à condenação; cobrar documentação do método durante obtenção do resultado.',
'Em análise pericial, o operador escolhe parâmetros que alteram quais sinais são tratados como detectados. O laudo informa o resultado, mas omite parâmetros e metodologia, por entender que processamento é apenas a leitura final do equipamento. A definição legal:',[
'abrange o exame com manipulação segundo metodologia adequada e formalização em laudo, não se reduzindo ao resultado final isolado.',
'restringe o processamento ao número exibido, ficando os parâmetros excluídos por serem decisões internas do operador.',
'localiza os parâmetros na etapa de transporte, permitindo omiti-los do exame se a remessa estiver documentada.',
'substitui a formalização do exame por recibo de entrada, desde que o equipamento possua identificação patrimonial.',
'exige que o juiz selecione previamente os parâmetros analíticos, por constituírem exercício de valoração jurisdicional.'
],'O inciso VIII descreve processamento como exame pericial, manipulação do vestígio conforme metodologia adequada às suas características e formalização do resultado em laudo. Parâmetros relevantes para interpretar o resultado não se tornam irrelevantes só por serem escolhidos na rotina técnica.',[
'A definição não se limita ao valor apresentado pelo instrumento.',
'Parâmetros de análise integram o exame, não são registros logísticos de transporte.',
'O recebimento não substitui a formalização do resultado pericial.',
'O juiz controla e valora a prova, sem assumir por essa regra a execução técnica do método.'
]);
add(81,'CPP, art. 158-E, § 2º','Protocolo com alternativas improváveis; interpretar vinculação à ocorrência ou ao inquérito.',
'Na entrada do vestígio na central, ainda não há número de inquérito, mas o registro identifica de modo verificável a ocorrência correspondente. A unidade recusa protocolar a entrada porque o art. 158-E exigiria os dois números cumulativamente. A exigência:',[
'excede a previsão de vínculo à ocorrência ou ao inquérito, sem justificar deixar a entrada real sem protocolo.',
'é correta, devendo o objeto aguardar fora de registro até que se atribua número ao inquérito.',
'é correta se o exame for urgente, porque a urgência elimina a utilidade de vincular o material à ocorrência.',
'é insuficiente, pois a entrada só pode ser registrada depois de distribuída a ação penal correspondente.',
'é necessária apenas para vestígios sem lacre, podendo os lacrados ingressar sem vínculo documental ao caso.'
],'O § 2º prevê protocolo de entrada e saída com informações sobre a ocorrência ou o inquérito correspondente. No caso, existe vínculo verificável à ocorrência. A inexistência momentânea do segundo número não autoriza deixar sem documentação uma transferência efetivamente realizada.',[
'A lei não exige aguardar a instauração formal para registrar entrada vinculada à ocorrência.',
'Urgência do exame não elimina a identificação do caso.',
'O registro da custódia antecede e independe da existência de ação penal distribuída.',
'O lacre não substitui o vínculo documental entre vestígio e procedimento.'
]);
add(82,'CPP, art. 158-E, § 3º','Acesso antes limitado a exigir registro genérico; aplicar a profissional visitante autorizado.',
'Especialista externo, autorizado a examinar vestígio armazenado, entra acompanhado de perito oficial. O sistema registra o perito, mas omite a identificação do visitante porque ele não integra o quadro do órgão. No controle de acesso:',[
'o acompanhamento não dispensa identificar o visitante e registrar data e hora do seu acesso ao vestígio.',
'o vínculo funcional define quem deve ser identificado, bastando registrar o servidor que acompanhou a visita.',
'a identificação externa pode ser substituída pelo número de matrícula do acompanhante, que absorve os dois acessos.',
'o registro só será exigível se o visitante assinar o laudo oficial, pois antes atua fora da cadeia de custódia.',
'a autorização de entrada substitui o registro de acesso efetivo, ainda que não indique quando ele ocorreu.'
],'O § 3º alcança as pessoas que tiverem acesso ao vestígio armazenado, não apenas integrantes do quadro. Autorização e acompanhamento podem integrar o controle, mas não substituem identificar quem efetivamente acessou o material e registrar data e hora.',[
'A norma não restringe a identificação a quem possui cargo no órgão.',
'Identificar o acompanhante não identifica a segunda pessoa que acessou o material.',
'O dever de registrar acesso não depende de autoria do laudo.',
'Autorizar acesso possível não documenta a realização e o momento do acesso efetivo.'
]);
add(83,'CPP, art. 158-E, § 4º','Tramitação repetia lista normativa; cobrar registro de cada deslocamento e não apenas destino final.',
'Vestígio sai do armazenamento, passa por setor de imagem e depois segue ao laboratório. O sistema registra apenas a saída inicial e o destino final, embora os dois deslocamentos tenham responsáveis diferentes. A existência desses dois marcos:',[
'não dispensa documentar as ações intermediárias, com responsável, destinação, data e horário correspondentes.',
'é suficiente se o resultado de imagem for juntado, pois a autoria do exame identifica por presunção o transportador.',
'permite atribuir os deslocamentos ao responsável pelo destino final, que responde também pela etapa anterior.',
'dispensa o destino intermediário quando o material não permanecer durante a noite nesse setor.',
'fica regularizada pela repetição da hora de saída inicial em cada etapa, ainda que os momentos reais sejam conhecidos.'
],'O § 4º exige registros por ocasião da tramitação, e não só um trajeto resumido entre partida e destino final. A passagem intermediária com outro responsável é relevante para reconstruir a guarda. Horários e agentes devem corresponder às ações efetivamente realizadas.',[
'Autor do resultado técnico e responsável pelo transporte não são necessariamente a mesma pessoa.',
'O destinatário final não absorve retroativamente a responsabilidade por outras etapas.',
'A duração inferior a uma noite não elimina a ocorrência do deslocamento.',
'Repetir horário sabidamente diferente cria uma cronologia documental inexata.'
]);
add(87,'CPP, arts. 158-A e 158-B; STJ, HC 653.515/RJ, avaliação concreta da confiabilidade','Formulação vaga de caso concreto; cobrar insuficiência de identidade não resolvida, inversa de erro material sanável.',
'Duas amostras foram misturadas em recipientes sem identificação, e os registros disponíveis não permitem determinar qual originou o resultado atribuído ao acusado. A análise química do conteúdo atual é correta. O juiz valida o vínculo de origem apenas porque o ensaio funcionou. A fundamentação:',[
'não resolve a incerteza de identidade; é necessário enfrentar a impossibilidade de vincular o resultado à amostra atribuída ao caso.',
'é suficiente, pois a correção analítica demonstra também qual era o recipiente de origem antes da mistura.',
'pode ser completada pela notoriedade do laboratório, que substitui a identificação material das amostras.',
'é suficiente se o laudo foi assinado depois da mistura, porque a assinatura posterior restabelece o percurso anterior.',
'dispensa reexame da identidade quando o tipo de substância coincide com a suspeita inicial da investigação.'
],'A avaliação concreta não é fórmula para validar prova com identidade não demonstrada. Método analítico correto e atribuição da amostra são questões distintas. A decisão deve enfrentar a lacuna e suas consequências probatórias, sem presumir que precisão laboratorial reconstrua uma origem perdida.',[
'O desempenho do ensaio não recupera a identidade das unidades misturadas.',
'Prestígio institucional não identifica de qual amostra veio o resultado.',
'A assinatura posterior documenta o laudo, sem reconstruir a trajetória desconhecida.',
'Coincidência com a hipótese inicial não constitui demonstração de origem.'
]);
add(88,'CPP, arts. 158 e 158-A','Complementaridade abstrata; separar rastreabilidade de demonstração da materialidade no conteúdo do exame.',
'Objeto apreendido tem percurso documentado sem lacunas. O exame conclui, porém, que ele não apresenta a característica material cuja presença sustentaria a imputação. A acusação afirma que a cadeia regular basta para provar essa característica. A afirmação:',[
'confunde a demonstração da identidade e preservação do objeto com o conteúdo que a análise efetivamente encontrou nele.',
'é adequada porque a continuidade da guarda atribui ao objeto as características descritas na notícia inicial.',
'é adequada se a embalagem foi lacrada na coleta, pois o lacre transforma a hipótese investigada em achado pericial.',
'pode prevalecer quando o exame é direto, porque a inspeção direta não admite resultado incompatível com a apreensão.',
'torna o resultado negativo irrelevante, pois cadeia regular dispensa apreciar o conteúdo do laudo.'
],'A cadeia permite controlar de onde veio e como foi preservado o material. Não demonstra, independentemente do exame, que ele possua a característica imputada. A regularidade do percurso não autoriza atribuir ao laudo uma conclusão oposta à observada, nem substitui a análise da materialidade.',[
'A guarda não converte a descrição da notícia em propriedade comprovada do objeto.',
'O lacre protege a unidade, não confirma a hipótese sobre sua composição.',
'Exame direto pode produzir resultado que contrarie a suspeita inicial.',
'Integridade de custódia e conteúdo do exame precisam ser considerados em conjunto.'
]);
add(89,'CPP, art. 182','Valoração genérica repetida; avaliar divergência com laudo sem necessidade de contralaudo obrigatório.',
'A sentença rejeita conclusão pericial específica com base em erro de premissa demonstrado por documento autêntico dos autos e explica a relação entre o erro e a inferência. A parte alega nulidade porque só outro laudo poderia autorizar discordância. Pela regra de apreciação da prova pericial:',[
'a discordância fundamentada não depende, por exigência geral do art. 182, de contralaudo em cada caso.',
'o laudo deve prevalecer porque a falta de contralaudo impede o juiz de examinar a premissa usada pelo perito.',
'a rejeição exige voto de desempate de terceiro perito, mesmo sem divergência entre dois examinadores nomeados.',
'o documento deve ser excluído porque prova documental não pode revelar erro factual utilizado em raciocínio pericial.',
'a fundamentação deve ser substituída por referência à livre convicção, que impede comparar laudo e documento.'
],'O art. 182 permite aceitar ou rejeitar o laudo, no todo ou em parte, com motivação racional. Não impõe um contralaudo em cada hipótese. O caso delimita erro de premissa comprovado e fundamentação específica, sem autorizar opinião leiga a resolver questão técnica que exija esclarecimento especializado.',[
'A inexistência de contralaudo não torna intocável uma premissa fática demonstradamente errada.',
'O regime de divergência entre peritos não é requisito geral de toda discordância judicial.',
'Documentos podem esclarecer premissas factuais utilizadas no exame.',
'Livre apreciação não dispensa explicitar o confronto entre os elementos probatórios.'
]);
add(93,'CPP, art. 169, caput e parágrafo único','Preservação inicial genérica; cobrar registro de mudanças conhecidas antes da chegada e não encobri-las.',
'Antes da chegada dos peritos, equipe de socorro desloca um móvel para atender vítima. A autoridade conhece a alteração e cogita omiti-la para não reduzir o valor da perícia. No dever de preservar e documentar o local, é correto:',[
'informar a alteração e permitir aos peritos registrar suas consequências, distinguindo a posição encontrada da posição anterior conhecida.',
'reconstituir o móvel sem registro e apresentar a posição recomposta como se fosse a encontrada pela perícia.',
'considerar a alteração irrelevante por ter finalidade assistencial, dispensando informá-la aos examinadores.',
'atribuir à primeira fotografia posterior a condição de prova da posição original, independentemente da mudança.',
'aguardar que a defesa descubra a alteração, pois somente a impugnação torna obrigatório mencioná-la.'
],'Socorro legítimo não autoriza falsear o estado do local. O art. 169 exige preservação e prevê registro das alterações e discussão de seus efeitos na dinâmica dos fatos. A informação permite limitar inferências e não deve ser omitida por receio de enfraquecer uma hipótese.',[
'A recomposição não documentada produz aparência enganosa de estado original.',
'A razão assistencial explica a intervenção, mas não elimina seu efeito material.',
'Fotografia posterior mostra o estado posterior, não prova sozinha o anterior.',
'A documentação pertinente não depende de descoberta ou objeção da defesa.'
]);
add(94,'CPP, art. 158-A, caput','Síntese antiga misturava regras sem aplicação; cobrar documentação da posse mesmo em deslocamento sem exame.',
'Um vestígio é enviado a outra unidade apenas para guarda temporária, sem realização de exame. O setor afirma que essa viagem fica fora da cadeia porque não produziu informação técnica. Considerando a finalidade dos procedimentos de custódia:',[
'o deslocamento e a posse temporária também precisam integrar a trajetória documentada, embora nenhum exame tenha sido realizado nessa unidade.',
'a ausência de exame afasta a custódia nesse trecho, que só recomeça quando o próximo perito abrir o recipiente.',
'o documento de guarda temporária substitui os registros anteriores, iniciando uma trajetória independente para o mesmo vestígio.',
'o percurso só precisa ser incluído se o depositário detectar alteração visível do conteúdo armazenado.',
'a devolução à unidade de origem permite registrar como ininterrupta a permanência física no primeiro local.'
],'A cadeia abrange história cronológica, posse e manuseio do vestígio. Não se limita às etapas em que há produção de resultado analítico. Guarda externa temporária e retorno precisam ser documentados sem fabricar uma permanência contínua no local de origem.',[
'A análise técnica não é condição para que a posse seja relevante à cadeia.',
'Uma mudança de guarda não apaga o histórico anterior do mesmo material.',
'Rastreabilidade não depende de detectar alteração visível.',
'O retorno não torna verdadeira uma permanência física que foi interrompida.'
]);
add(96,'CPP, arts. 158-B, V, e 158-D','Caso de mistura tinha alternativas fora do tema; cobrar limite inferencial após acondicionamento conjunto.',
'Dois fragmentos de origens distintas ficam em contato no mesmo invólucro antes do exame. O laudo detecta substância em ambos e afirma que isso comprova sua presença nas duas origens antes da coleta, sem discutir transferência entre fragmentos. A crítica pertinente é:',[
'o contato anterior à análise exige considerar transferência e limita a atribuição do resultado a cada origem, que não fica demonstrada só pela detecção atual.',
'a detecção em ambos dispensa avaliar o acondicionamento, porque resultados concordantes afastam contaminação cruzada.',
'a origem pode ser individualizada pela ordem de análise, mesmo sem registro que permita relacioná-la à ordem de coleta.',
'o laudo pode atribuir o resultado às duas origens se um servidor reconhecer o invólucro, sem distinguir os fragmentos.',
'a abertura de nova embalagem elimina o contato anterior, restabelecendo as condições originais para a conclusão.'
],'A individualização protege também a interpretação dos resultados. Após contato entre materiais, a presença atual pode exigir avaliar transferência, método e registros para atribuir o achado a cada origem. A análise não autoriza afirmar, por si, que a mesma condição existia separadamente antes do acondicionamento.',[
'Concordância posterior pode ser compatível com transferência, não a exclui por si.',
'A ordem analítica não reconstrói uma origem sem base documental correspondente.',
'Reconhecer a embalagem comum não distingue o percurso de cada fragmento.',
'Reembalar não desfaz materialmente o contato que já ocorreu.'
]);
add(97,'CPP, art. 158-E, § 3º','Repetia quase literalmente 278; alterar para capacidade de individualizar acessos com credencial compartilhada.',
'A central registra data e hora dos acessos ao vestígio, mas três técnicos usam a mesma credencial genérica. Não há registro complementar que identifique qual deles acessou o material em cada ocasião. A existência do registro eletrônico:',[
'não demonstra o cumprimento integral do controle, pois horários associados à credencial comum não individualizam as pessoas que efetivamente acessaram.',
'é suficiente porque o nome do setor equivale à identificação de cada agente que integra a equipe.',
'permite presumir que os três estiveram presentes em cada acesso, ainda que essa informação não tenha sido colhida.',
'dispensa identificação pessoal quando o sistema impede alterar o horário registrado automaticamente.',
'torna irrelevante identificar o usuário efetivo se um dos três vier a assinar o laudo final.'
],'O § 3º exige identificação das pessoas e data e hora. Um horário confiável não resolve a ausência de individualização de quem acessou. O problema é de atribuição do registro: a credencial comum sem controle complementar não autoriza inventar participantes ou transferir o acesso ao futuro signatário.',[
'Identificação do setor não equivale à identificação da pessoa que acessou.',
'A credencial compartilhada não prova presença simultânea dos três agentes.',
'Integridade temporal do log não supre sua falta de autoria individualizada.',
'A assinatura do laudo não identifica retroativamente o autor de cada acesso.'
]);
add(101,'CPP, arts. 160 e 181','Laudo com conclusão mais longa e opções absurdas; cobrar identificabilidade do objeto quando há amostras semelhantes.',
'Um laudo descreve o método e responde aos quesitos, mas se refere ao objeto apenas como amostra recebida. Há três materiais semelhantes no procedimento, e nenhum código ou referência permite saber qual foi examinado. A precisão metodológica:',[
'não supre a falta de identificação do objeto do exame, que deve ser esclarecida para relacionar os resultados ao material pertinente.',
'permite atribuir o resultado às três amostras, desde que apresentem aparência externa semelhante.',
'dispensa a identificação se os quesitos forem iguais nos três exames, pois o objeto passa a ser definido pelas perguntas.',
'faz presumir examinada a primeira amostra protocolada, ainda que o laudo não indique ordem de análise.',
'supre a individualização pela identificação profissional do perito, cuja assinatura demonstra qual amostra foi usada.'
],'Descrever o que foi examinado exige tornar o objeto identificável no contexto do procedimento. Método correto e respostas não estabelecem, sozinhos, a qual material se referem. A deficiência deve ser esclarecida sem atribuir resultados a amostras não demonstradamente examinadas.',[
'Semelhança externa não autoriza estender o resultado às três unidades.',
'Quesitos iguais não tornam iguais os materiais submetidos ao exame.',
'A ordem de protocolo não prova a ordem efetiva de exame omitida.',
'Identificar o perito não substitui identificar a amostra que ele examinou.'
]);
add(102,'CPP, arts. 6º, VII, e 175','Finalidade técnica banal; distinguir capacidade do instrumento e demonstração de seu uso no evento.',
'Perícia de instrumento apreendido demonstra que ele possui natureza e eficiência compatíveis com o dano investigado. Não há marca individualizante ou dado técnico de que tenha sido usado naquele evento. O resultado permite:',[
'informar sua aptidão compatível com o dano, sem converter essa compatibilidade em identificação conclusiva de uso no fato.',
'identificar conclusivamente o instrumento empregado, pois aptidão compatível equivale a exclusividade de origem.',
'dispensar a análise de outros instrumentos semelhantes, pois a apreensão individualiza tecnicamente a ação executiva.',
'atribuir o dano à pessoa que detinha o instrumento, porque sua eficiência resolve também a autoria pessoal.',
'excluir a necessidade de explicar limitações, pois o quesito sobre eficiência exige resposta conclusiva quanto ao uso.'
],'O art. 175 prevê exame da natureza e eficiência de instrumentos. Aptidão não se confunde com prova individualizante de uso no evento ou autoria. O laudo deve separar o que o teste sustenta do que exigiria vínculo técnico ou probatório adicional.',[
'Compatibilidade pode ser compartilhada por outros instrumentos.',
'A apreensão não transforma característica comum em marca individualizante.',
'Eficiência do objeto e identificação de quem o utilizou são questões distintas.',
'Responder sobre aptidão não autoriza extrapolar para uso efetivo sem suporte.'
]);
add(109,'CPP, art. 181','Esclarecimento antes oposto a condenação; distinguir omissão documental de necessidade de repetir coleta.',
'Os peritos preservaram os registros necessários, mas o laudo omitiu a explicação de uma etapa. É possível esclarecer a questão pela documentação existente. A parte afirma que o art. 181 exige repetir a coleta antes de suprir a omissão. A afirmação:',[
'não procede: o suprimento ou esclarecimento da deficiência não depende de nova coleta quando o ponto pode ser enfrentado com a base disponível.',
'é correta, pois a complementação só pode utilizar material obtido depois da identificação da omissão.',
'é correta se o laudo já tiver sido juntado, momento em que os registros anteriores perdem utilidade para esclarecimentos.',
'é incorreta porque os peritos devem retirar o laudo anterior dos autos antes de explicar a etapa omitida.',
'é correta quando a omissão se refere ao método, pois a lei impede esclarecer procedimentos já executados.'
],'O art. 181 prevê suprir formalidades, complementar e esclarecer omissões, obscuridades e contradições. A providência deve corresponder à deficiência. Não existe exigência geral de repetir coleta para explicar operação já documentada; se a base for insuficiente, outra medida pode ser necessária.',[
'A complementação pode se apoiar em registros já existentes e pertinentes.',
'A juntada do laudo não inutiliza seus registros técnicos para controle posterior.',
'Esclarecer não exige retirar e apagar o documento que originou a dúvida.',
'O método empregado é precisamente um dos pontos que podem exigir esclarecimento.'
]);
add(111,'CPP, art. 162, caput','Finalidade necroscópica sem conteúdo legal específico; cobrar marco de contagem das seis horas.',
'A morte ocorreu às 8h e o corpo chegou ao instituto às 11h. Não há sinais evidentes que, na avaliação pericial, justifiquem antecipar o exame. A unidade fixa seis horas de espera a partir da entrada no instituto. Considerando o marco ordinário do CPP:',[
'o prazo é contado do óbito, de modo que o marco ordinário mínimo é às 14h, não às 17h pela chegada do corpo.',
'o prazo é contado do recebimento, de modo que o marco mínimo é às 17h, independentemente do horário conhecido do óbito.',
'o prazo é contado da nomeação dos peritos, ainda que a morte e o recebimento estejam precisamente registrados.',
'o prazo é contado da comunicação do fato à polícia, sendo o horário do óbito irrelevante para o art. 162.',
'o prazo é contado da chegada da autoridade ao instituto, pois a autópsia é ato cuja contagem depende dessa presença.'
],'A regra do art. 162 é a autópsia pelo menos seis horas depois do óbito. O caso afasta expressamente a antecipação fundada em sinais evidentes, não a transforma em proibição geral. Conhecido o óbito às 8h, o marco ordinário é 14h; o tempo não recomeça com a entrega do cadáver.',[
'O recebimento do corpo não é o marco legal indicado no caput.',
'A nomeação não substitui o óbito como início da contagem.',
'A comunicação policial não altera o marco expressamente previsto.',
'A presença da autoridade não define o início do intervalo mínimo.'
]);
add(112,'CPP, art. 163','Exumação genérica repetia 176; aplicar dever de indicar sepultura a cemitério particular.',
'Em exumação formalmente determinada, o administrador de cemitério particular recusa indicar a sepultura sob argumento de que o dever do art. 163 é reservado aos cemitérios públicos. Quanto ao âmbito do dever:',[
'a natureza particular não exclui a obrigação legal de indicar a sepultura, sem prejuízo das providências cabíveis diante da recusa.',
'o dever só existe em cemitério mantido por ente público, ficando a indicação privada dependente de contrato com a família.',
'a indicação é dispensável porque, sendo particular o local, o auto de exumação substitui a identificação da sepultura.',
'a obrigação só alcança o administrador que tenha assistido ao sepultamento, mesmo se o cadastro permite localizar a sepultura.',
'o caráter particular transfere ao perito a obrigação exclusiva de localizar a sepultura, sem colaboração do administrador.'
],'O art. 163 contempla expressamente administrador de cemitério público ou particular. O regime de propriedade não retira esse dever no exame cadavérico regularmente determinado. A questão distingue o âmbito subjetivo da obrigação das providências específicas quando há recusa ou falta de indicação.',[
'O texto legal inclui também o cemitério particular.',
'O auto documenta a diligência, sem substituir a localização correta da sepultura.',
'A obrigação não se restringe a testemunha presencial do sepultamento.',
'A atribuição técnica não elimina o dever legal de colaboração do administrador.'
]);
add(113,'CPP, art. 162, parágrafo único','Autópsia genérica; afastar afirmação de que morte violenta exige abertura em cada caso.',
'Em morte violenta cujas circunstâncias estão esclarecidas, os peritos concluem fundamentadamente não haver infração penal a apurar. Discute-se a suficiência do exame externo, e o parecer sustenta que a violência da morte impõe, sem exceção, exame interno pelo CPP. Esse fundamento:',[
'ignora a hipótese legal de suficiência do exame externo quando não houver infração penal a apurar, observadas as condições concretas.',
'é correto porque o parágrafo único se aplica apenas às mortes naturais, não alcançando morte violenta.',
'é correto se o exame externo tiver sido fotografado, pois a fotografia torna obrigatório complementar com abertura.',
'é incorreto porque a inexistência de infração dispensa documentar os achados externos que justificam a conclusão.',
'é correto quando o corpo estiver identificado, pois a identificação é o critério legal que impõe exame interno.'
],'O parágrafo único do art. 162 prevê hipóteses em que basta exame externo em morte violenta, incluindo não haver infração penal a apurar. Não cabe impor exame interno por essa classificação isolada. A suficiência deve ser tecnicamente sustentada e documentada, não presumida para encobrir questão relevante.',[
'O dispositivo menciona precisamente casos de morte violenta.',
'Fotografar não cria a obrigação automática de exame interno.',
'A conclusão de suficiência deve ser sustentada pelos achados e registros.',
'Identidade conhecida não é, por si, condição legal que imponha abertura.'
]);
add(117,'CPP, arts. 157 e 158-A; STJ, Informativo 891','Digital genérica repetia 136; distinguir integridade de conteúdo e licitude da obtenção.',
'Cópia de dados tem integridade documentada por hash e registros verificáveis. A defesa questiona, porém, a falta de base jurídica para o acesso originário. O órgão responde apenas que os bytes não mudaram. A resposta:',[
'enfrenta integridade, mas não resolve a licitude da obtenção, que exige exame próprio do fundamento e dos limites do acesso.',
'é suficiente porque a identidade dos bytes convalida a falta de fundamento jurídico para obter os dados.',
'dispensa examinar a origem se o hash tiver sido calculado por perito oficial, cuja função supre autorização de acesso.',
'resolve a discussão quando há cópia fiel, pois a proibição de prova ilícita se limita a conteúdo materialmente alterado.',
'transfere à defesa a obrigação de demonstrar adulteração para poder discutir violação de privacidade na obtenção.'
],'Integridade e licitude são controles distintos. O hash pode apoiar a verificação de igualdade do conteúdo a partir das referências registradas, mas não cria autorização jurídica de acesso. O art. 157 exige enfrentar a alegação de obtenção ilícita por seus fundamentos, sem condicioná-la a alteração material.',[
'A preservação de conteúdo não sana, por si, violação jurídica na aquisição.',
'A qualidade de perito não substitui a base legal exigível para acessar dados.',
'A ilicitude pode decorrer da obtenção mesmo quando o conteúdo é autêntico.',
'A defesa pode questionar a forma de obtenção sem alegar adulteração.'
]);
add(124,'CPP, art. 155; Constituição, art. 93, IX','Valoração genérica; cobrar prova judicial superveniente incompatível com informação policial inicial.',
'Na investigação, uma informação indica que o acusado estava no local. Em juízo, prova documental autêntica demonstra que essa indicação resultou de erro de identificação. A sentença repete a versão policial e não enfrenta o documento, por considerar suficiente a anterioridade da informação. A decisão:',[
'deve enfrentar a prova judicial e explicar a valoração, pois a anterioridade da informação policial não resolve a incompatibilidade demonstrada.',
'pode manter a versão inicial sem confronto, porque o primeiro registro probatório prevalece sobre os posteriores.',
'fica fundamentada pela remissão integral ao inquérito, mesmo que o documento judicial contradiga a premissa adotada.',
'deve desconsiderar o documento porque a correção de identidade somente poderia ocorrer durante a investigação.',
'pode considerar superada a incompatibilidade pela repetição da versão em dois relatórios baseados na mesma fonte inicial.'
],'A livre apreciação não dispensa fundamentação nem autoriza ignorar prova judicial contrária à premissa utilizada. O art. 155 distingue o regime dos elementos investigativos e da prova produzida em contraditório. Repetição da mesma fonte e ordem cronológica não resolvem a contradição factual.',[
'Não há regra de prevalência da primeira informação sobre prova posterior.',
'A remissão não enfrenta uma contradição relevante surgida na instrução.',
'Erros de identificação podem ser demonstrados e apreciados também em juízo.',
'Relatórios derivados da mesma fonte não constituem, por isso, corroboração independente.'
]);
add(126,'CPP, art. 157, caput; Constituição, art. 5º, LVI','Consequência da ilicitude antes vaga; cobrar autenticidade sem confundi-la com admissibilidade.',
'Está reconhecido que determinado registro foi obtido por violação de garantia constitucional, sem causa de justificação ou exceção aplicável ao caso. Seu conteúdo é verdadeiro e a acusação pede mantê-lo apenas por essa veracidade. A autenticidade:',[
'não afasta a inadmissibilidade decorrente da obtenção ilícita, devendo ser observado o regime de exclusão do elemento.',
'convalida a obtenção porque a proibição de prova ilícita se destina apenas a impedir informação falsa.',
'autoriza manutenção se a infração investigada tiver pena alta, independentemente de outro fundamento jurídico.',
'dispensa o exame da violação quando o conteúdo for desfavorável ao acusado, por coincidir com a hipótese acusatória.',
'converte o registro em fonte independente de si mesmo, afastando a aplicação do art. 157 ao elemento originário.'
],'O caso fixa o reconhecimento da ilicitude e afasta hipóteses justificadoras, sem exigir decidir exceções abstratas. Autenticidade não equivale a admissibilidade: informação verdadeira também pode ser obtida por meio proibido. Fonte independente diz respeito à origem autônoma de outro elemento, não à autovalidação do ilícito.',[
'A vedação alcança a obtenção ilícita, não apenas falsidade do conteúdo.',
'A gravidade abstrata não é causa autônoma de convalidação descrita na lei.',
'Favorecer a hipótese acusatória não resolve a legalidade da obtenção.',
'O próprio elemento ilícito não constitui sua fonte independente.'
]);
add(131,'CPP, arts. 160, 181 e 275; Lei 12.030/2009, art. 2º','Imparcialidade tinha distratores funcionais absurdos; testar revisão técnica contrária à hipótese antes sustentada.',
'Perito oficial identifica, ao revisar os dados preservados, erro próprio que enfraquece a conclusão inicial favorável à acusação. A chefia pede que mantenha o texto para evitar aparente incoerência institucional. A atuação técnica adequada é:',[
'explicitar a correção e sua repercussão, mantendo rastreável a revisão em vez de conservar conclusão que os dados já não sustentam.',
'manter o laudo inicial porque a independência técnica impede o próprio autor de corrigir conclusões depois da assinatura.',
'substituir o arquivo anterior sem registrar a alteração, pois a transparência exigida limita-se à última versão disponível.',
'aguardar concordância da parte beneficiada para revelar o erro, por ter sido o resultado utilizado em seu requerimento.',
'restringir a correção a eventual novo processo, já que o prestígio institucional prevalece sobre os dados do exame atual.'
],'A autonomia técnica, científica e funcional da perícia oficial não protege erro conhecido nem autoriza ocultar revisão relevante. A correção deve ser documentada e comunicada pelo meio processual adequado, com explicitação do alcance sobre o resultado. Não se deve apagar o histórico ou condicionar os dados à conveniência de uma parte.',[
'Independência não significa irrevisibilidade de conclusão tecnicamente equivocada.',
'A substituição silenciosa impede controlar o que mudou e por quê.',
'A parte beneficiada não dispõe sobre a revelação de erro técnico do laudo.',
'A finalidade institucional da perícia não autoriza manter resultado desamparado no caso atual.'
]);
add(132,'CPP, art. 182','Mesma proibição de decidir culpa em 164; aplicar separação de opinião jurídica e achados técnicos.',
'Laudo reúne achados materiais tecnicamente fundamentados e, ao final, recomenda a condenação do acusado, sem base para individualizar autoria. A defesa requer que essa recomendação seja tratada como sentença, e a acusação pede aceitá-la pela condição oficial do autor. A resposta adequada é:',[
'separar os achados de sua extrapolação jurídica, valorando os dados cabíveis sem atribuir ao perito poder de condenar.',
'aceitar a recomendação como decisão vinculante sobre autoria, porque a natureza oficial transforma conclusão jurídica em prova técnica.',
'considerar a recomendação uma sentença sujeita apenas a recurso, embora tenha sido emitida no laudo.',
'atribuir ao acusado o ônus de obter absolvição pericial, pois a recomendação já deslocou a decisão sobre responsabilidade.',
'dispensar a apreciação dos demais elementos se as partes reconhecerem que o perito possui experiência criminal.'
],'O conteúdo do laudo precisa ser discriminado: achados podem ser relevantes, mas uma recomendação de condenar não substitui apreciação judicial da responsabilidade. O art. 182 afasta vinculação ao laudo. Não se deve transformar a extrapolação em sentença nem usar o prestígio para preencher falta de vínculo de autoria.',[
'O caráter oficial não confere poder jurisdicional ao perito.',
'Laudo não é sentença e não se torna ato jurisdicional por emitir opinião jurídica.',
'A recomendação pericial não inverte o ônus de demonstrar a acusação.',
'Experiência profissional não dispensa apreciação das demais provas pertinentes.'
]);
add(138,'CPP, arts. 160 e 181','Crítica genérica repetia método e custódia; identificar falta de base para comparação quantitativa entre exames.',
'Dois laudos usam unidades de medida diferentes para expressar a concentração da mesma substância. A parte chama os resultados de contraditórios ao comparar diretamente os números, sem verificar conversão e condições de medição. Para controlar a conclusão, é necessário:',[
'colocar os valores em bases comparáveis e examinar as condições de medida antes de inferir contradição a partir dos números.',
'escolher o maior número, pois ele indica maior concentração independentemente da unidade utilizada.',
'considerar inconciliáveis os laudos pela diferença de notação, mesmo que a conversão resulte em valores equivalentes.',
'atribuir preferência ao laudo mais recente, dispensando esclarecer se ele expressa a mesma grandeza.',
'tomar a concordância quanto ao nome da substância como demonstração de que as concentrações numéricas são idênticas.'
],'Números só podem ser comparados com atenção a unidade, grandeza e condições do exame. A diferença de escrita não demonstra divergência material, assim como o nome comum da substância não demonstra concentrações iguais. O esclarecimento deve tornar verificável a comparação que sustenta a alegação.',[
'A magnitude numérica isolada não permite comparar unidades distintas.',
'Notações diferentes podem representar grandezas equivalentes após conversão.',
'A data do laudo não resolve o problema de comparabilidade.',
'Identidade da substância não implica igualdade de quantidade ou concentração.'
]);
add(152,'CPP, arts. 254, I, e 280','Amizade e suspeição óbvias; distinguir amizade íntima pessoal e contato profissional episódico.',
'Parte argui suspeição de perito apenas porque ele participou, anos antes, de seminário no qual o advogado da parte contrária também palestrou. Não aponta relação pessoal, interesse no caso ou outro fundamento. O argumento exige:',[
'demonstrar fatos que sustentem causa aplicável de suspeição, pois participação no mesmo evento profissional não prova amizade íntima.',
'acolhimento pela identidade da área profissional, que faz presumir amizade íntima entre todos os participantes.',
'acolhimento se o evento tiver certificado, pois a documentação da presença basta para comprovar vínculo pessoal íntimo.',
'deslocamento do exame ao advogado adverso para que ele decida se o perito pode permanecer no encargo.',
'reconhecimento de impedimento por depoimento anterior, porque palestrar equivale a testemunhar no processo.'
],'O art. 280 estende aos peritos as regras de suspeição no que couber. A amizade íntima exige suporte fático correspondente; mero contato profissional episódico não se confunde com essa relação. A rejeição da presunção não impede examinar outros fatos pertinentes que venham a ser demonstrados.',[
'Comunidade profissional não cria presunção geral de amizade íntima.',
'Certificado prova participação, não a natureza pessoal do vínculo.',
'A apreciação da causa de suspeição não cabe à escolha unilateral do advogado adverso.',
'Palestra fora do processo não equivale ao depoimento referido no art. 279.'
]);
add(153,'CPP, arts. 160 e 275; Lei 12.030/2009, art. 2º','Dever técnico abstrato; delimitar autonomia técnica e disciplina judiciária cumulativas.',
'Perito oficial recebe pedido regular de esclarecimento sobre cálculo do laudo. Recusa-se a responder por entender que sua autonomia científica o exclui da disciplina judiciária e do controle processual. A relação entre os institutos:',[
'permite independência na conclusão técnica, mas não afasta os deveres legais de esclarecimento e submissão à disciplina judiciária.',
'faz prevalecer a autonomia como imunidade a esclarecer o exame depois de juntado o laudo.',
'permite à autoridade determinar o resultado científico em troca de dispensar o perito de prestar esclarecimentos.',
'elimina a autonomia quando há requisição de resposta, tornando a autoridade responsável pelo conteúdo técnico.',
'restringe o dever de responder aos peritos não oficiais, pois a investidura oficial substitui o controle do laudo.'
],'A Lei 12.030 assegura autonomia técnica, científica e funcional à perícia oficial. Isso não revoga os deveres processuais nem a disciplina do art. 275 do CPP. Prestar esclarecimento regular não significa aceitar resultado imposto, e autoridade não assume a autoria científica por requisitar explicação.',[
'Autonomia não é imunidade ao controle processual da prova.',
'A autoridade não pode negociar dispensa de dever em troca de conclusão científica dirigida.',
'O pedido de esclarecimento não transfere ao requerente a autoria técnica da resposta.',
'A condição oficial não exclui o perito da disciplina aplicável.'
]);
add(154,'CPP, art. 277, parágrafo único, c','Escusa moral vaga; aplicar justa causa e dever de imediata comprovação ao atraso do laudo.',
'Perito regularmente nomeado deixa transcorrer o prazo do laudo e só apresenta explicação genérica após ser cobrado. Alega que a exigência de justa causa se refere apenas à recusa inicial, não à entrega do trabalho. Pelo art. 277:',[
'o regime também alcança a falta de laudo nos prazos estabelecidos, exigindo apreciação da justa causa e de sua comprovação nas condições legais.',
'a aceitação inicial afasta responsabilidade pelo prazo, pois o dever legal se esgota em concordar com a nomeação.',
'a falta de laudo só pode ser controlada depois da sentença, por não haver disciplina processual durante o exame.',
'a justificativa genérica substitui a comprovação, desde que o perito prometa concluir em momento futuro não definido.',
'o atraso transfere o encargo automaticamente a quem requereu o exame, sem decisão sobre a situação do nomeado.'
],'O parágrafo único do art. 277 inclui não dar o laudo ou concorrer para que a perícia não seja feita nos prazos estabelecidos, sem justa causa provada imediatamente. A situação exige exame concreto da justificativa; a lei não limita a disciplina à recusa de aceitar nem autoriza prazo indefinido por simples promessa.',[
'A aceitação não elimina os deveres de execução do encargo.',
'A disciplina pode incidir durante o procedimento, sem aguardar sentença.',
'Promessa futura não equivale à demonstração da justa causa invocada.',
'O atraso não transfere automaticamente a função técnica para o requerente.'
]);
add(156,'CPP, art. 159, §§ 1º a 4º; art. 276','Compromisso repetia 57; separar perito não oficial e especialista contratado pela parte.',
'Parte contrata especialista e pede que ele seja considerado perito não oficial simplesmente porque se dispõe a prestar compromisso. Não há nomeação nessa função; o exame já é realizado por oficial habilitado. A promessa do contratado:',[
'não substitui os pressupostos e a nomeação para perícia não oficial, devendo sua eventual atuação observar o regime próprio de assistência técnica.',
'converte sua indicação em nomeação, pois o compromisso constitui o único requisito para substituir o oficial.',
'exige que o perito oficial divida a autoria do laudo, independentemente de admissão ou momento de atuação do contratado.',
'torna dispensável a habilitação técnica do contratado, por ser o compromisso garantia suficiente de conhecimento.',
'obriga a autoridade a tratá-lo como segundo perito oficial, porque o pagamento pela parte não altera a investidura.'
],'O regime supletivo de não oficiais tem pressupostos e requisitos próprios. A disposição para assumir compromisso não cria investidura, não afasta o oficial disponível e não elimina qualificação técnica. A indicação pela parte se distingue da nomeação do examinador, podendo corresponder a assistência na forma legal.',[
'O compromisso não é o único requisito nem autoriza substituir oficial disponível.',
'A contratação não confere coautoria compulsória do laudo oficial.',
'Compromisso e habilitação são requisitos distintos.',
'O contratado não se torna oficial por promessa ou indicação da parte.'
]);
add(157,'CPP, arts. 193, 223 e 281','Finalidade do intérprete óbvia; cobrar insuficiência de leitura instrumental para compreensão oral do ato.',
'Pessoa a ser ouvida lê frases simples em português, mas demonstra não compreender perguntas orais complexas nem conseguir expressar respostas com segurança. A autoridade dispensa intérprete apenas com base na leitura de um aviso na parede. A decisão:',[
'não enfrenta a capacidade linguística necessária ao ato, que exige compreensão e expressão adequadas às perguntas e respostas efetivas.',
'é suficiente porque a leitura de uma frase demonstra domínio integral da língua para o depoimento.',
'fica correta se as perguntas forem lidas mais rapidamente, pois a velocidade permite testar a sinceridade da dificuldade.',
'deve ser mantida se o depoente possuir documento brasileiro, cuja nacionalidade supre a capacidade comunicativa.',
'passa a ser regular se o escrivão resumir respostas que não compreendeu, dispensando tradução fiel.'
],'O critério funcional é compreender e participar do ato na língua utilizada, não apenas decifrar texto elementar ou apresentar documento nacional. Deve-se assegurar tradução quando necessária, com fidelidade e possibilidade de controle. O item não pressupõe incapacidade geral nem exige intérprete por simples origem estrangeira.',[
'Leitura elementar não comprova compreensão de perguntas complexas no contexto da oitiva.',
'Acelerar perguntas não corrige dificuldade de compreensão.',
'Nacionalidade e conhecimento efetivo da língua são critérios diferentes.',
'Resumir conteúdo incompreendido não assegura fidelidade das respostas.'
]);
add(158,'CPP, arts. 236 e 281','Tradução como fidelidade genérica; exigir identificação de parte traduzida e controle de omissões relevantes.',
'Documento estrangeiro contém duas cláusulas relacionadas. A tradução juntada reproduz uma delas e omite, sem indicação, a ressalva da outra que limita seu alcance. A parte usa o texto como tradução integral. O controle processual exige:',[
'explicitar o recorte e suprir a tradução necessária da ressalva, permitindo examinar o sentido conjunto sem aparência enganosa de integralidade.',
'considerar a tradução integral porque a cláusula reproduzida está linguisticamente correta quando lida isoladamente.',
'atribuir ao tradutor poder de excluir a ressalva por discordar de seus efeitos no processo.',
'tratar a omissão como prova de falsidade material do original, sem verificar o que ele efetivamente contém.',
'dispensar o original após a tradução parcial, pois a substituição impede questionar o trecho omitido.'
],'Fidelidade não se resume a traduzir corretamente uma frase isolada: uma ressalva pode alterar o alcance do conteúdo invocado. A tradução deve possibilitar controle, com recorte identificável e compreensão do que é necessário à decisão. A omissão na versão não prova, por si, falsidade do documento original.',[
'A exatidão da frase reproduzida não torna integral a versão que omite ressalva relevante.',
'O tradutor não decide unilateralmente quais efeitos jurídicos devem prevalecer.',
'Problema de tradução e falsidade material do original são questões distintas.',
'A tradução não autoriza eliminar o controle sobre o original e seus trechos relevantes.'
]);
add(161,'CPP, arts. 158 e 159','Perícia direta definida contra opções sem relação; distinguir uso de instrumento e exame por fontes substitutivas.',
'Perito examina o próprio fragmento apreendido por microscopia, descrevendo suas características ampliadas. A defesa considera o exame indireto apenas porque o profissional usou instrumento óptico em vez de observação a olho nu. A classificação:',[
'não decorre do uso de ampliação: o exame recai sobre o próprio fragmento disponível, distinguindo-se de perícia fundada em fontes que o substituem.',
'é indireta porque o equipamento se interpõe entre a visão e o fragmento, tornando indireto o exame instrumental.',
'é testemunhal porque a imagem ampliada só pode ser descrita como percepção pessoal de quem operou o equipamento.',
'depende do número de peritos, sendo direta com dois e indireta quando realizada por um oficial habilitado.',
'passa a ser indireta quando as observações são formalizadas no laudo, ainda que o material tenha sido examinado pessoalmente.'
],'A distinção entre exame direto e indireto não corresponde à diferença entre olho nu e instrumento. No caso, o perito examina o próprio vestígio, com técnica adequada a suas características. Uso de microscópio e formalização em laudo não convertem o exame em relato testemunhal ou em análise de fonte substitutiva.',[
'O uso de equipamento de observação não retira o exame do próprio objeto.',
'A observação especializada formalizada continua prova pericial.',
'O número de examinadores não define a natureza direta ou indireta.',
'Redigir o resultado em laudo não altera a fonte material que foi examinada.'
]);
add(163,'CPP, arts. 160 e 182','Objeto delimitado moralmente; cobrar resposta condicionada a premissa não comprovada.',
'Quesito pede estimar a dinâmica de impacto supondo que uma peça se movia a determinada velocidade. Os autos ainda não comprovam essa velocidade, mas o cálculo pode ser realizado sob a hipótese expressa. Ao responder, o perito deve:',[
'explicitar a condição adotada e separar a estimativa técnica da comprovação da velocidade, que o cálculo não produz por si.',
'tratar a velocidade como demonstrada porque a sua inclusão no quesito equivale à fixação judicial desse fato.',
'utilizar o resultado do cálculo para provar a própria velocidade assumida, sem fonte independente dessa premissa.',
'considerar o quesito inadmissível por conter hipótese, mesmo que a resposta deixe claro seu caráter condicionado.',
'retirar a condição do laudo e apresentar a estimativa como reconstrução única, para tornar a conclusão mais objetiva.'
],'Quesito hipotético pode ser tecnicamente respondido com explicitação de suas premissas e limites. O resultado não comprova o fato que foi apenas assumido para o cálculo. Delimitar objeto e condições evita transformar exercício condicionado em demonstração da dinâmica efetiva.',[
'Formular quesito não torna comprovada a premissa fática que ele assume.',
'Usar o resultado para confirmar a condição de entrada cria raciocínio circular.',
'A presença de hipótese não impede resposta técnica claramente condicionada.',
'Omitir a condição atribui certeza factual que o cálculo não sustenta.'
]);
add(164,'CPP, arts. 173 e 182','Limite técnico repetia 132; evitar restrição excessiva que exclua avaliação de perigo expressamente prevista.',
'Em perícia de incêndio, pede-se avaliar se os achados demonstram perigo para a vida no local. O perito recusa o quesito por entender que falar em perigo equivale a condenar pelo crime correspondente. A distinção adequada é:',[
'a avaliação técnica do perigo integra o exame previsto no CPP e não se confunde com decidir a responsabilidade penal pelo crime.',
'a recusa é necessária porque o art. 173 permite examinar apenas a extensão econômica do dano material.',
'o perito pode responder somente se o acusado confessar, tornando incontroversa a consequência penal do incêndio.',
'a formulação do quesito transfere ao perito a competência para decidir se deve haver condenação.',
'o perigo deve ser presumido pelo tipo penal mencionado no pedido, dispensando investigar suas circunstâncias materiais.'
],'O art. 173 inclui o perigo resultante do incêndio para a vida ou patrimônio alheio, além de causas, local de início e dano. A função técnica pode tratar desses aspectos sem substituir a decisão jurídica sobre crime e responsabilidade. Limitar a perícia não significa retirar dela questões materiais expressamente previstas.',[
'O dispositivo abrange perigo para vida ou patrimônio, não apenas valor do dano.',
'A aptidão técnica para examinar o perigo não depende de confissão.',
'O quesito não delega jurisdição ou poder de condenar.',
'O rótulo penal não substitui a avaliação das circunstâncias que sustentam o perigo.'
]);
add(167,'CPP, arts. 160 e 181','Complementação repetia 114; cobrar relação identificável entre laudo original e revisão de resultado.',
'Laudo complementar corrige cálculo que altera a conclusão do exame anterior. A unidade propõe juntar apenas a nova conclusão, sem indicar o cálculo corrigido nem o vínculo com o primeiro laudo. A complementação deve:',[
'identificar a correção e seu efeito sobre a conclusão anterior, permitindo compreender a sequência dos documentos e controlar a mudança.',
'preservar a conclusão anterior como válida para todos os efeitos, mesmo que o cálculo corrigido a torne incompatível com os dados.',
'limitar-se à nova resposta, porque explicar a mudança compromete a neutralidade do profissional que errou.',
'apagar o documento anterior do histórico, pois o caráter complementar torna juridicamente inexistente o primeiro exame.',
'atribuir a mudança a consenso das partes, substituindo a demonstração do cálculo pelo acordo processual.'
],'Complementar ou retificar exige tornar compreensível o que foi corrigido e como isso afeta o resultado. A nova conclusão não deve aparecer sem conexão verificável com a anterior, nem eliminar o registro que motivou a revisão. Acordo ou prestígio não substituem a fundamentação técnica.',[
'Não se pode manter como simultaneamente válida conclusão incompatível com a correção demonstrada.',
'Explicar o erro e seus efeitos favorece controle, não compromete a neutralidade.',
'A complementação não exige apagar o histórico do exame inicial.',
'Consenso das partes não demonstra a operação técnica corrigida.'
]);
add(173,'CPP, art. 174, II; arts. 158-A e 160','Referência definida de forma fácil; aplicar autenticidade da amostra padrão anterior à comparação.',
'No confronto de escrita, o documento apresentado como padrão tem autoria contestada e não há elemento que a demonstre ou reconhecimento suficiente na hipótese. O examinador pretende considerá-lo referência certa apenas porque foi indicado pela acusação. A comparação exige:',[
'enfrentar a idoneidade da atribuição do padrão antes de usar sua semelhança como fundamento de autoria do escrito questionado.',
'presumir a autoria do padrão por ter sido juntado pela acusação, dispensando a análise da contestação.',
'utilizar a semelhança entre os documentos para provar a autoria dos dois simultaneamente, sem referência independente.',
'tomar a antiguidade do documento como demonstração suficiente de quem o escreveu.',
'considerar o escrito apresentado um padrão autêntico pela conservação do suporte físico, sem examinar a autoria contestada.'
],'O art. 174 trata de padrões cuja escrita seja reconhecida ou sobre a qual não haja dúvida, nas condições legais. Comparar dois escritos não estabelece por si que um deles pertence a pessoa determinada. A referência precisa ter sua atribuição enfrentada, para não produzir conclusão circular.',[
'A indicação pela parte não prova a autoria contestada do padrão.',
'Sem atribuição independente, semelhança pode relacionar escritos sem identificar seu autor.',
'Data antiga não demonstra autoria pessoal.',
'Existência física e autenticidade de autoria são propriedades distintas.'
]);
add(201,'CPP, art. 28, interpretado nas ADIs 6298 e conexas','Síntese antiga omitia submissão judicial e sugeria revisão automática; delimitar manifestação e comunicações na interpretação vigente.',
'Membro do Ministério Público conclui pelo arquivamento e comunica vítima, investigado e autoridade policial. Deixa de submeter a manifestação ao juiz competente porque entende que a estrutura acusatória elimina essa etapa. Segundo a interpretação do STF para o art. 28:',[
'a estrutura acusatória não exclui a submissão da manifestação ao juiz competente, sem lhe transferir a função de oferecer acusação.',
'as comunicações aos interessados substituem a submissão judicial, já que a participação do juiz foi integralmente afastada.',
'a manifestação deve ser submetida ao delegado para que ele determine o arquivamento em lugar do órgão ministerial.',
'o juiz deve redigir denúncia quando discordar dos fundamentos, porque a submissão lhe transfere a titularidade da ação.',
'a submissão só ocorre se o investigado a requerer, ficando a comunicação policial como ato suficiente nos demais casos.'
],'No julgamento das ADIs, o STF assentou a submissão da manifestação ao juiz competente e a comunicação aos interessados, com o regime cabível de revisão ministerial. Isso não transforma o juiz em acusador. A revisão por provocação diante de patente ilegalidade ou teratologia também não se confunde com revisão automática de cada caso.',[
'Comunicar os interessados e submeter ao juiz são providências distintas.',
'O art. 17 veda arquivamento por ato do delegado.',
'A submissão não autoriza o juiz a substituir o Ministério Público na acusação.',
'A etapa não ficou condicionada a pedido do investigado.'
]);
add(204,'CPP, art. 16','Devolução genérica repetia 22 e 237; cobrar delimitação de diligência imprescindível para fato específico.',
'O MP necessita esclarecer ponto de materialidade para decidir sobre denúncia e requer devolução do inquérito. Em vez de indicar o ponto e a diligência, pede refazer integralmente todas as oitivas já suficientes, por padrão da unidade. A imprescindibilidade:',[
'deve ser ligada ao que falta para o oferecimento, não justificando repetição indistinta de atos já suficientes sem necessidade demonstrada.',
'abrange refazer todos os atos quando há uma lacuna, pois a falta em um ponto invalida a utilidade dos demais elementos.',
'decorre da preferência administrativa da unidade, que substitui demonstrar a necessidade de cada providência requerida.',
'só pode ser analisada pelo delegado, ficando o MP impedido de especificar o ponto que necessita para formar sua opinião.',
'exige concluir antes pela culpa do investigado, pois somente depois a diligência pode ser classificada como imprescindível.'
],'O art. 16 condiciona a devolução a diligências imprescindíveis ao oferecimento. Uma lacuna concreta pode justificar providência delimitada, não repetição indiscriminada por rotina. A necessidade é instrumental à decisão acusatória e não pressupõe culpa já estabelecida.',[
'A lacuna em uma questão não inutiliza automaticamente todos os atos já suficientes.',
'Rotina administrativa não substitui a demonstração de imprescindibilidade.',
'O MP pode identificar e requerer o esclarecimento necessário à sua atuação.',
'Não é preciso antecipar culpa para determinar diligência essencial ao esclarecimento.'
]);
add(214,'CPP, arts. 4º e 6º; Constituição, art. 5º, XI; STF, Tema 280','Denúncia anônima repetia 295; distinguir corroboração posterior de fundamento prévio para ingresso domiciliar.',
'Notícia anônima não foi corroborada por dados objetivos antes de ingresso domiciliar sem mandado. A diligência encontra material que confirma a notícia, e o relatório usa apenas esse resultado posterior para justificar a entrada. Ausentes consentimento válido e outra base legítima, o raciocínio:',[
'não demonstra as fundadas razões anteriores exigíveis, pois o resultado da entrada não constitui, sozinho, sua justificação prévia.',
'é suficiente porque encontrar material converte retroativamente a informação anônima em fundamento objetivo anterior.',
'é suficiente se o relatório for escrito depois do ingresso, pois a exigência de justificação posterior dispensa base fática prévia.',
'fica regularizado pela identidade entre a notícia e o achado, independentemente de quais dados existiam antes da medida.',
'dispensa discutir a legalidade da entrada quando a infração possui natureza permanente, por presunção geral de flagrante domiciliar.'
],'A tese do Tema 280 exige fundadas razões, justificáveis a posteriori, de situação de flagrante no interior. Justificar depois significa demonstrar a base que existia, não fabricá-la com o resultado da busca. O caso afasta consentimento e outra causa legítima, sem proibir diligências preliminares lícitas a partir de notícia anônima.',[
'O achado não existia como fundamento conhecido antes da restrição.',
'Documentar a justificativa depois não elimina a exigência de razões anteriores.',
'A confirmação posterior não torna lícito, por si, o meio empregado.',
'Natureza permanente não cria licença genérica para ingressar sem fundadas razões.'
]);
add(221,'CPP, art. 25, em regime geral sem incidência de lei especial','Retratação antes oposta a confissão; distinguir oferecimento e recebimento na aplicação temporal.',
'Em crime sujeito à representação pelo regime geral do CPP, sem lei especial aplicável, a vítima tenta retratar-se depois do oferecimento da denúncia, mas antes de seu recebimento. Sustenta que a irretratabilidade só começa com a decisão de receber. O marco legal é:',[
'o oferecimento, de modo que a retratação descrita já é posterior ao momento de irretratabilidade previsto no art. 25.',
'o recebimento, sendo eficaz a retratação enquanto não houver decisão positiva de admissibilidade da denúncia.',
'a citação, porque a representação mantém caráter provisório até a formação da relação processual com o acusado.',
'o início da instrução, devendo o MP retirar a denúncia se a vítima se retratar antes da primeira testemunha.',
'a sentença, pois o art. 25 preserva a retratação até a decisão sobre o mérito da acusação.'
],'O art. 25 torna a representação irretratável depois de oferecida a denúncia. Oferecimento e recebimento são atos distintos. O enunciado afasta regimes especiais, evitando transportar para o CPP geral regras com outro marco ou procedimento de retratação.',[
'O dispositivo não toma o recebimento como marco de irretratabilidade.',
'A citação não altera o marco expresso do art. 25.',
'O início da instrução também é posterior ao momento definido na lei.',
'A sentença não é o marco legal e não preserva a retratação até o mérito.'
]);

// Refinamento após resolução das alternativas embaralhadas: tornar erros concorrentes mais plausíveis.
{
const r=rows.find(r=>r.n===53);
r.options[3]='reconhecer perícia indireta somente no segundo, porque a percepção pessoal das testemunhas dispensa a atuação de examinadores.';
r.reasons[2]='Percepção testemunhal não se transforma em exame pericial pela falta de examinadores.';
r.options[4]='classificar o primeiro como prova documental sem perícia e o segundo como testemunho, pois registros técnicos não podem fundamentar exame indireto.';
r.reasons[3]='Registros idôneos podem servir de base a exame pericial indireto, que não se reduz ao documento-fonte.';
}
{
const r=rows.find(r=>r.n===57);
r.options[4]='considerar dispensado o compromisso do segundo por ter assinado o laudo, equiparando a assinatura técnica à formalidade do encargo.';
r.reasons[3]='Assinar o laudo e assumir formalmente o compromisso são atos com funções distintas.';
}
{
const r=rows.find(r=>r.n===61);
r.options[2]='rejeitar o esclarecimento porque a juntada do laudo teria encerrado o controle das respostas aos quesitos.';
r.reasons[1]='A juntada não impede o esclarecimento de omissão relevante nas respostas.';
}
{
const r=rows.find(r=>r.n===73);
r.options[1]='viola a individualização, pois cada recipiente precisaria também de caixa externa exclusiva, embora a proteção interna esteja adequada.';
r.reasons[0]='A individualização adequada do material não cria por si exigência de caixa logística exclusiva para cada recipiente.';
}
{
const r=rows.find(r=>r.n===77);
r.options[3]='admite substituir a descrição do exame por declaração de que o procedimento é usual no órgão, sem identificar operações relevantes ao resultado.';
r.reasons[2]='Referência genérica à rotina não torna identificáveis as operações necessárias ao controle do exame.';
}
{
const r=rows.find(r=>r.n===113);
r.options[2]='é correto porque a suficiência do exame externo exigiria que as lesões externas esgotassem a causa da morte, mesmo quando não há infração penal a apurar.';
r.reasons[1]='O dispositivo também prevê a hipótese autônoma de não haver infração penal a apurar; não se pode eliminá-la pela leitura proposta.';
r.options[3]='é correto se houver antecipação justificada em relação às seis horas, porque a antecipação tornaria obrigatório o exame interno.';
r.reasons[2]='A regra temporal e a suficiência do exame externo tratam de questões distintas; antecipar não impõe por si abertura.';
}
{
const r=rows.find(r=>r.n===126);
r.options[4]='permite manter o registro se o órgão afirmar que poderia obtê-lo por via lícita, mesmo sem demonstrar fonte autônoma ou exceção aplicável.';
r.reasons[3]='Uma possibilidade hipotética afirmada sem demonstração não comprova exceção nem convalida o registro reconhecido ilícito.';
}
{
const r=rows.find(r=>r.n===132);
r.stem='Laudo reúne achados materiais tecnicamente fundamentados e, ao final, recomenda condenação, sem base para individualizar autoria. A acusação pede seguir essa recomendação pela condição oficial do autor; a defesa pede excluir também os achados, só por coexistirem com a opinião jurídica. A avaliação adequada é:';
r.options[1]='seguir a recomendação como critério de autoria, porque a investidura oficial estende a força técnica do exame à conclusão jurídica.';
r.reasons[0]='A investidura oficial não transforma opinião jurídica sem suporte de autoria em achado técnico vinculante.';
r.options[2]='excluir os achados pelo único fato de coexistirem com recomendação jurídica, sem examinar se os dados e a inferência são separáveis.';
r.reasons[1]='A extrapolação jurídica deve ser delimitada; a mera coexistência não dispensa apreciar o conteúdo técnico separável.';
r.options[3]='condicionar o exame judicial dos dados a novo laudo que declare a absolvição, pois a primeira recomendação impede valoração autônoma.';
r.reasons[2]='A opinião pericial não vincula nem exige outro laudo com resultado jurídico oposto para que o juiz aprecie os dados.';
r.options[4]='restringir a fundamentação judicial à experiência profissional do perito, dispensando enfrentar a falta de vínculo técnico de autoria.';
r.reasons[3]='Prestígio profissional não substitui o enfrentamento da base e dos limites da conclusão.';
}
{
const r=rows.find(r=>r.n===152);
r.options[4]='acolhimento por impedimento do art. 279, II, equiparando a participação no seminário a parecer anteriormente emitido sobre este objeto.';
r.reasons[3]='Participar de seminário não prova ter opinado anteriormente sobre o objeto desta perícia.';
}
{
const r=rows.find(r=>r.n===157);
r.options[2]='fica correta pela repetição das perguntas em português, pois a repetição por si substituiria a tradução necessária à compreensão do ato.';
r.reasons[1]='Repetir na mesma língua não demonstra, por si, que a dificuldade efetiva de compreensão foi superada.';
}
{
const r=rows.find(r=>r.n===161);
r.options[4]='é indireta porque os resultados exigem interpretação técnica, enquanto o exame direto pressupõe conclusão perceptível sem inferência especializada.';
r.reasons[3]='Exame direto também pode exigir interpretação especializada; o critério não é ausência de inferência técnica.';
}
{
const r=rows.find(r=>r.n===164);
r.options[2]='a recusa é correta se o quesito vier da defesa, porque a avaliação do perigo dependeria de iniciativa acusatória.';
r.reasons[1]='A defesa também pode formular quesitos pertinentes; a natureza técnica da pergunta não depende de autoria acusatória.';
}
{
const r=rows.find(r=>r.n===204);
r.options[4]='fica demonstrada pela pendência do prazo ordinário, que autorizaria refazer oitivas sem vincular cada uma à lacuna identificada.';
r.reasons[3]='Prazo ainda disponível não comprova a imprescindibilidade de repetição indistinta de atos já suficientes.';
}


{
const r=rows.find(r=>r.n===156);
r.basis='CPP, arts. 159, § 2º, e 279, III: requisito etário na redação expressa do dispositivo';
r.finding='Compromisso genérico repetia 57 e 145; substituir pela distinção entre compromisso, capacidade civil e impedimento etário expresso no CPP.';
r.stem='Na falta de perito oficial, uma das pessoas propostas para compor a dupla tem diploma superior, habilitação pertinente, idoneidade e vinte anos. Ela invoca sua capacidade civil e oferece compromisso para superar o requisito etário. Considerando especificamente a redação expressa do art. 279, III, do CPP:';
r.options=[
'o limite ali previsto é de vinte e um anos, não sendo o compromisso substituto do requisito etário enunciado no dispositivo.',
'a idade civil de dezoito anos substitui o limite escrito no dispositivo, tornando desnecessário examinar seu requisito específico.',
'o limite etário é aplicado apenas a peritos oficiais, ficando os não oficiais dispensados pela prestação de compromisso.',
'a conclusão do curso superior reduz o limite expresso para vinte anos, desde que o outro integrante da dupla seja mais velho.',
'o compromisso permite superar o limite expresso se a autoridade assinar o laudo junto dos dois nomeados.'
];
r.explanation='O inciso III do art. 279 conserva a previsão de que não poderão ser peritos os analfabetos e os menores de vinte e um anos. A questão delimita a leitura dessa redação expressa: compromisso, diploma e capacidade civil são institutos distintos, não substitutos do requisito etário ali enunciado. Não se está afirmando nulidade automática de laudo ou resolvendo controvérsia fora desse recorte textual.';
r.reasons=[
'O marco civil geral não altera o conteúdo literal específico que o enunciado pede identificar.',
'O inciso não restringe sua redação a peritos oficiais, e o compromisso não é dispensa de requisito.',
'O dispositivo não prevê redução por diploma ou compensação pela idade do outro perito.',
'A assinatura da autoridade não funciona como dispensa do impedimento previsto no texto.'
];
}

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
const expected=plan.provisionalPreservationChecks;
if(expected.length!==61||rows.length!==60||new Set(rows.map(r=>r.n)).size!==60||expected.some(x=>x.number!==20&&!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(bank.questions.filter(q=>q.subjectId==='direito-processual-penal').map(q=>[q.number,q]));
const maxRun=as=>{let run=1,max=1;for(let i=1;i<as.length;i++){run=as[i]===as[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{question:{...previous.get(r.n),stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'processual-penal-fechamento-20261212'},decision:'rewritten_after_individual_reading',finding:r.finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=10&&n<=14)&&maxRun(items.map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Distribuição não atingida');
const preserved={question:previous.get(20),decision:'preserved_after_individual_reading',legalBasis:'CPP, art. 10, caput',finding:'Questão de fundamento com prazo ordinário de 30 dias para investigado solto, ressalvando lei especial. Cinco valores temporais comparáveis, uma resposta e sem pista de extensão. Preservada como item de base, sem exigir que cada questão tenha operação complexa.',rationales:previous.get(20).options.map(o=>({letter:o.letter,correct:o.letter===previous.get(20).answer,reason:o.letter===previous.get(20).answer?'Trinta dias é o prazo ordinário do art. 10 para o indiciado solto no regime fixado.':o.text==='10 dias.'?'Dez dias corresponde ao prazo ordinário do preso, não ao regime do solto descrito.':'O valor '+o.text+' não corresponde ao prazo ordinário de trinta dias aplicável ao caso.'}))};
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8906.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12030.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=512814',
'https://portal.stf.jus.br/processos/listarProcessos.asp?classe=RE&numeroProcesso=603616',
'https://jurisprudencia.stf.jus.br/pages/search/seq-sumula762/false',
'https://sistemas.web.stj.jus.br/api/portal-jurisprudencia/informativos/0891/download?extensao=PDF',
'https://stj.jus.br/websecstj/cgi/revista/REJ.cgi/ITA?dt=20220201&formato=HTML&nreg=202100831087&salvar=false&seq=2073941&tipo=0',
'https://www.stf.jus.br/arquivo/informativo/documento/informativo1106.htm'
];
fs.writeFileSync('dist/assets/processual-penal-fechamento-20261212.js','// Fechamento: 61 itens conferidos, 60 reformulados e um preservado.\nexport const processualPenalFechamento20261212 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Processual_Penal_Fechamento_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,audited:61,rewritten:60,preserved:1,method:'Leitura integral de cada original; decisão individual; casos com quatro erros processuais concretos e resolução explícita das cinco alternativas. Consulta a fontes primárias e comparação dirigida com os 239 itens reformulados. Não há preenchimento automático para igualar extensão.',scope:'Encerramento dos 61 provisórios. IDs, números, temas e áreas preservados; nenhum novo assunto ou questão adicionado.',sources,items,preservedItems:[preserved],limits:'Nível superior é julgamento editorial de conteúdo, plausibilidade e aplicação; não houve calibração psicométrica nem garantia de erro zero. Os fundamentos podem reaparecer em questões que cobram condições ou consequências distintas.'},null,2)+'\n');
console.log(JSON.stringify({audited:61,rewritten:60,preserved:1,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
