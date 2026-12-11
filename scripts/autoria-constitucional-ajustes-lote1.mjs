import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,basis,stem,options,explanation,reasons)=>rows.push({n,basis,stem,options,explanation,reasons});
// A correta é a primeira na autoria; o embaralhamento preserva texto e fundamento juntos.
add(151,'CF, arts. 21, I, e 22, parágrafo único',
'Uma comissão compara a atuação internacional do Estado brasileiro com a produção de leis internas. Considerando a natureza das competências constitucionais, manter relações com Estados estrangeiros e participar de organizações internacionais constitui:',[
'competência material da União, distinta da competência privativa para legislar sobre matérias enumeradas no art. 22.',
'competência legislativa privativa da União, passível de autorização aos Estados por lei complementar sobre questões específicas.',
'competência material comum aos entes federativos, exercida pela União quando houver interesse de alcance nacional.',
'competência legislativa concorrente, cabendo à União as normas gerais e aos Estados a disciplina suplementar.',
'competência material dos Estados, exercida pela União mediante delegação dos entes interessados na relação externa.'
], 'O art. 21, I, atribui essa atuação à União no plano material. A autorização por lei complementar do art. 22, parágrafo único, refere-se a questões específicas de matérias legislativas ali relacionadas; não transfere a condução das relações exteriores.',[
'Aplica a delegação legislativa do art. 22 a uma atribuição material do art. 21.',
'A condução das relações exteriores não integra a competência comum do art. 23.',
'O caso não trata da elaboração de normas gerais no regime do art. 24.',
'Os Estados possuem autonomia, mas não titularizam a competência descrita no art. 21, I.'
]);
add(187,'CF, art. 41, §§ 1º e 4º; art. 169, § 4º',
'Uma servidora efetiva já estável será submetida à avaliação periódica de desempenho. A comissão propõe usar o procedimento de avaliação especial exigido para aquisição da estabilidade e dispensar a disciplina por lei complementar. À luz do art. 41 da Constituição, essa proposta:',[
'confunde avaliações de finalidades distintas: a perda do cargo por desempenho periódico depende de lei complementar e de ampla defesa.',
'pode ser adotada se a avaliação especial for realizada por comissão, requisito suficiente também para a perda do cargo por desempenho.',
'exige sentença judicial transitada em julgado, pois a avaliação periódica somente pode fundamentar a perda do cargo após condenação judicial.',
'depende de lei ordinária do ente, sendo a lei complementar reservada à avaliação especial que antecede a aquisição da estabilidade.',
'permite a perda do cargo mediante parecer da comissão, ficando a ampla defesa para eventual processo judicial de revisão da avaliação.'
], 'A avaliação especial por comissão é condição para adquirir estabilidade, conforme o § 4º. A avaliação periódica que pode levar à perda do cargo está no § 1º, III, exige lei complementar e ampla defesa. Essa análise do art. 41 não exclui outras hipóteses constitucionais, como a do art. 169, § 4º.',[
'A presença de comissão não substitui lei complementar nem ampla defesa na avaliação periódica.',
'O § 1º, III, admite perda por avaliação periódica sem condicioná-la à hipótese judicial do inciso I.',
'Inverte as exigências: a lei complementar é expressamente prevista para a avaliação periódica.',
'A ampla defesa deve ser assegurada no procedimento que pode produzir a perda, não adiada para ação judicial.'
]);
add(188,'CF, art. 41, § 2º',
'Uma demissão de servidor estável é invalidada por sentença judicial. Sua antiga vaga foi ocupada por outra servidora, também estável, cujo cargo de origem permanece disponível. No regime constitucional de reintegração, a solução é:',[
'reintegrar o demitido e reconduzir a ocupante estável ao cargo de origem, sem direito a indenização em razão dessa recondução.',
'reintegrar o demitido e manter a ocupante na mesma vaga, criando para ela cargo equivalente por determinação administrativa.',
'manter a ocupante na vaga e aproveitar o demitido em outro cargo, pois a estabilidade de ambos impede a desocupação.',
'reintegrar o demitido e exonerar a ocupante, com indenização proporcional ao tempo transcorrido desde sua nomeação.',
'colocar o demitido em disponibilidade remunerada e preservar a ocupante, até a abertura de vaga na mesma carreira.'
], 'O art. 41, § 2º, assegura a reintegração do servidor estável cuja demissão foi invalidada. O eventual ocupante, se estável, será reconduzido ao cargo de origem, sem indenização, aproveitado em outro cargo ou posto em disponibilidade. O enunciado informa que o cargo de origem está disponível, tornando aplicável a recondução.',[
'A Constituição prevê destinos para a ocupante estável, e não criação administrativa de cargo para permanência na mesma vaga.',
'A proteção da ocupante não afasta o direito de reintegração de quem teve a demissão invalidada.',
'A consequência prevista para a ocupante estável é recondução, aproveitamento ou disponibilidade, sem a indenização proposta.',
'A disponibilidade é uma das soluções para o eventual ocupante estável; não substitui a reintegração devida ao demitido.'
]);
add(1,'CF, art. 1º, parágrafo único',
'Em debate sobre participação política, afirma-se que a legitimidade de uma decisão estatal exige sempre deliberação de representantes eleitos, mesmo quando a Constituição prevê manifestação direta da população. A avaliação constitucional dessa tese é:',[
'inadequada, pois a origem popular do poder admite exercício por representantes eleitos e diretamente, nas formas constitucionais.',
'adequada, pois a soberania popular se converte em competência dos representantes durante todo o período dos mandatos.',
'adequada, desde que a decisão seja nacional, pois o exercício direto do poder popular se restringe à esfera municipal.',
'inadequada, pois a escolha por eleições transfere ao eleitor competência para rever diretamente qualquer ato estatal.',
'adequada, se houver lei autorizadora, pois as formas diretas de participação dependem de delegação do Legislativo ao povo.'
], 'O art. 1º, parágrafo único, prevê exercício do poder pelo povo por meio de representantes eleitos ou diretamente, nos termos da Constituição. A participação direta não se limita aos Municípios e tampouco corresponde a poder irrestrito de revisão de atos pelos eleitores.',[
'O mandato não elimina as formas constitucionais de exercício direto do poder.',
'A Constituição contempla instrumentos nacionais de participação direta, não apenas municipais.',
'A manifestação direta deve observar as formas constitucionais; não cria revisão popular de qualquer ato.',
'O povo é titular originário do poder, não destinatário de delegação de soberania pelo Legislativo.'
]);
add(3,'CF, arts. 1º, 3º e 4º',
'Um plano nacional pretende reduzir a pobreza e as desigualdades sociais e regionais. Seu parecer de fundamentação deve classificar essa finalidade na estrutura dos princípios fundamentais. A classificação adequada é:',[
'objetivo fundamental da República, que orienta a atuação estatal e não se confunde com a lista de fundamentos do art. 1º.',
'fundamento da República, que integra o mesmo rol constitucional da soberania e dos valores sociais do trabalho.',
'princípio das relações internacionais, integrante do mesmo rol da autodeterminação dos povos e da cooperação entre eles.',
'direito de nacionalidade, cuja proteção constitucional depende da condição de brasileiro nato ou naturalizado.',
'princípio de organização dos Poderes, cujo conteúdo é definido pela independência e harmonia entre funções estatais.'
], 'Erradicar a pobreza e reduzir as desigualdades sociais e regionais é objetivo fundamental do art. 3º, III. A distinção é entre finalidade constitucional, fundamentos do art. 1º e princípios internacionais do art. 4º; não entre relevância maior ou menor dessas normas.',[
'A finalidade consta do art. 3º, e não do rol de fundamentos do art. 1º.',
'A autodeterminação e a cooperação estão no art. 4º, mas a finalidade descrita está no art. 3º.',
'A redução das desigualdades não é definida como direito de nacionalidade.',
'Independência e harmonia entre Poderes integram o art. 2º e não classificam a finalidade do plano.'
]);
add(4,'CF, arts. 2º e 5º, XXXV',
'Um decreto é questionado judicialmente por alegada violação de direito individual. A defesa sustenta que seu exame pelo Judiciário, por recair sobre ato do Executivo, ofenderia a independência entre Poderes. Considerando o fundamento apresentado, é correto concluir que:',[
'a independência entre Poderes convive com controle jurisdicional de lesão ou ameaça a direito, sem hierarquia geral entre eles.',
'o controle judicial depende de autorização legislativa específica para cada decreto, em respeito à autonomia do Executivo.',
'a harmonia constitucional recomenda que o próprio Executivo dê decisão final sobre a juridicidade de seus decretos.',
'o controle de juridicidade permite ao juiz assumir a competência administrativa e editar o decreto que reputar mais conveniente.',
'a revisão de ato executivo configura subordinação entre Poderes, salvo quando o ato decorrer de delegação do Legislativo.'
], 'A separação de Poderes não significa imunidade ao controle de juridicidade. O art. 5º, XXXV, assegura a apreciação judicial de lesão ou ameaça a direito. Isso não atribui ao juiz competência geral para substituir opções administrativas lícitas por suas preferências.',[
'A inafastabilidade da jurisdição não depende de autorização legislativa individualizada para cada ato.',
'A decisão administrativa não exclui o acesso ao Judiciário para proteção de direito.',
'Controle de juridicidade não equivale à assunção geral da competência administrativa de editar o decreto.',
'O controle previsto na Constituição não cria relação de subordinação hierárquica entre Poderes.'
]);
add(5,'CF, art. 4º, III, IV, VI e VII',
'Diante de tensão entre dois países, o Brasil propõe mediação aceita pelas partes e recusa impor unilateralmente o governante de um deles. A posição descrita concilia quais diretrizes constitucionais das relações internacionais?',[
'Solução pacífica dos conflitos e não intervenção, sem transformar a atuação diplomática consensual em interferência compulsória.',
'Autodeterminação dos povos e intervenção preventiva, legitimando a escolha externa do governo quando houver impasse político.',
'Defesa da paz e isolamento diplomático, exigindo a retirada do Brasil de negociações envolvendo governos estrangeiros.',
'Independência nacional e supremacia regional, atribuindo ao Brasil poder de conduzir a organização política dos países vizinhos.',
'Igualdade entre Estados e tutela internacional, permitindo substituir a vontade das partes por decisão unilateral do mediador.'
], 'A solução pacífica de conflitos e a não intervenção estão no art. 4º. A mediação consensual é compatível com essas diretrizes: não equivale à imposição unilateral de um governante nem exige abstenção de toda atividade diplomática.',[
'A autodeterminação não fundamenta a imposição externa de governante por impasse interno.',
'A defesa da paz é compatível com negociação e mediação, sem impor isolamento diplomático.',
'A independência nacional não constitui título de supremacia sobre os demais Estados.',
'A igualdade entre Estados e o consentimento das partes não autorizam a substituição unilateral descrita.'
]);
add(6,'CF, art. 5º, II',
'Uma circular administrativa, sem apontar lei que a sustente, cria para particulares o dever de entregar mensalmente dados patrimoniais, sob pena de multa também instituída na circular. Não se trata de detalhar obrigação já prevista em lei. A objeção constitucional central é:',[
'a criação autônoma da obrigação e da sanção infringe a legalidade, pois o dever imposto aos particulares precisa decorrer de lei.',
'a obrigação será válida se a circular for publicada, pois a publicidade supre a ausência de fundamento legal para o dever.',
'a circular pode criar o dever, mas a multa precisará apenas de homologação posterior pela autoridade administrativa superior.',
'o dever será válido após consulta pública, que substitui a necessidade de previsão legal ao assegurar participação dos interessados.',
'a obrigação pode resultar da competência fiscalizadora genérica, desde que o particular disponha de recurso administrativo contra a multa.'
], 'O art. 5º, II, vincula a imposição de fazer ou deixar de fazer à lei. O caso afasta expressamente o simples detalhamento regulamentar de obrigação legal: a circular pretende criar autonomamente dever e sanção, vício que publicidade, consulta ou recurso não corrigem.',[
'Publicação é requisito de publicidade, não fonte substitutiva da obrigação legal.',
'Homologação hierárquica não fornece a base legal que falta à obrigação e à multa.',
'Participação em consulta pública não substitui a exigência constitucional de legalidade.',
'Competência fiscalizadora e recurso não autorizam criar, sem base legal, o dever e a sanção descritos.'
]);
add(7,'CF, art. 5º, IV, V e IX',
'Um articulista publica crítica identificada à política de uma autoridade. O texto não contém ameaça nem incitação a crime, mas a autoridade requer licença prévia para novas publicações e sustenta que eventual ofensa à honra justificaria essa exigência. O regime constitucional permite:',[
'afastar a licença prévia, preservando a possibilidade de direito de resposta e reparação por ofensa efetivamente caracterizada.',
'condicionar publicações futuras à licença, se a autoridade se comprometer a decidir o pedido em prazo razoável.',
'dispensar a licença e impedir posterior reparação, porque a identificação do autor torna a manifestação imune à responsabilidade.',
'submeter a crítica a autorização judicial prévia, substituindo a licença administrativa sem restringir a liberdade de expressão.',
'admitir a publicação após concordância da pessoa criticada, resguardada a contestação judicial se houver recusa de consentimento.'
], 'A manifestação identificada e a atividade intelectual são protegidas pelos incisos IV e IX. A proteção não implica irresponsabilidade: o inciso V assegura resposta proporcional e indenização por dano. Esses mecanismos posteriores não se confundem com licença ou censura prévia.',[
'Prazo razoável não legitima a licença prévia para a publicação da crítica descrita.',
'A vedação do anonimato não elimina responsabilidade por dano efetivamente configurado.',
'Trocar a autoridade licenciadora por um juiz mantém a exigência prévia incompatível com o caso.',
'A pessoa criticada não dispõe de poder geral de consentimento prévio sobre a manifestação.'
]);
add(8,'CF, art. 5º, XI',
'Às 23h, agentes chegam a uma residência para cumprir mandado judicial de busca. O morador recusa o ingresso. Não há flagrante delito, desastre nem necessidade de prestar socorro. Considerando a proteção constitucional do domicílio, o mandado:',[
'não basta para autorizar o ingresso naquela circunstância, pois a entrada por determinação judicial se admite durante o dia.',
'autoriza o ingresso naquele horário, pois a reserva judicial substitui as limitações de horário aplicáveis à busca sem mandado.',
'autoriza o ingresso após comunicação ao morador, pois a ciência prévia equivale ao consentimento para a execução da busca.',
'permite a entrada se houver testemunhas da diligência, que suprem a falta de consentimento para a busca judicial noturna.',
'autoriza o ingresso mediante decisão do chefe da equipe, desde que a execução preserve a integridade física dos residentes.'
], 'O art. 5º, XI, admite entrada sem consentimento em flagrante, desastre ou para socorro, ou, durante o dia, por determinação judicial. Como as exceções emergenciais foram afastadas, o mandado não autoriza a busca noturna descrita. Ciência não equivale a consentimento.',[
'O mandado não elimina a condição constitucional de execução diurna dessa modalidade de ingresso.',
'A comunicação da diligência não transforma a recusa expressa em consentimento.',
'Testemunhas não substituem uma hipótese constitucional que autorize o ingresso.',
'A chefia da equipe não pode afastar a limitação constitucional pela avaliação operacional proposta.'
]);
add(9,'CF, art. 5º, XVI; STF, Tema 855',
'Uma manifestação pacífica e sem armas em praça pública foi amplamente divulgada com local e horário. A informação permitiu ao poder público organizar a segurança, e não havia reunião anterior convocada para o mesmo local. A Prefeitura exige autorização porque não recebeu aviso protocolado. À luz da Constituição e do Tema 855 do STF:',[
'o direito independe de autorização, e o prévio aviso pode ser satisfeito por informação que permita ao poder público assegurar a reunião.',
'a ausência de protocolo torna a reunião irregular, embora a divulgação tenha permitido à autoridade adotar as providências necessárias.',
'a reunião depende de autorização municipal, mas o silêncio administrativo após a divulgação equivale ao deferimento da licença.',
'a divulgação supre a autorização enquanto durar a reunião, cabendo ao Município revogá-la por discordância com a pauta apresentada.',
'o prévio aviso é dispensado em praça pública, pois a exigência constitucional se aplica às reuniões realizadas em recintos fechados.'
], 'O art. 5º, XVI, distingue prévio aviso de autorização. No Tema 855, o STF admite informação que permita ao poder público zelar pela realização pacífica e pela compatibilidade com outra reunião. Não se exige necessariamente protocolo formal, e a praça pública está abrangida pela regra.',[
'O Tema 855 afasta a exigência necessária de comunicação formal protocolada nessa situação.',
'O direito não depende de licença; não se trata de autorização por silêncio administrativo.',
'A pauta não submete a reunião a um poder municipal de autorização ou revogação ideológica.',
'O inciso XVI se refere a reunião em locais abertos ao público e mantém a exigência de prévio aviso.'
]);
add(10,'CF, art. 5º, XIX',
'Uma associação é alvo de duas medidas: suspensão temporária das atividades e dissolução compulsória. O parecer precisa indicar a reserva de jurisdição e a necessidade de trânsito em julgado. A distinção constitucional correta é:',[
'ambas dependem de decisão judicial; o trânsito em julgado é exigido para a dissolução compulsória.',
'ambas dependem de decisão judicial; o trânsito em julgado é exigido para a suspensão temporária.',
'a suspensão admite decisão administrativa motivada; a dissolução depende de decisão judicial definitiva.',
'a suspensão depende de decisão judicial definitiva; a dissolução admite decisão administrativa sujeita a recurso.',
'ambas admitem decisão administrativa inicial; a reserva judicial incide na confirmação definitiva das medidas.'
], 'O art. 5º, XIX, exige decisão judicial tanto para suspensão das atividades quanto para dissolução compulsória. A ressalva final do dispositivo exige trânsito em julgado para a dissolução, e não para a suspensão. A distinção não autoriza dissolução ou suspensão administrativa.',[
'Troca a medida para a qual o inciso exige trânsito em julgado.',
'Também a suspensão de atividades está sujeita à decisão judicial.',
'A dissolução não pode resultar da decisão administrativa descrita.',
'A reserva de jurisdição não se limita à confirmação posterior de uma ordem administrativa.'
]);
add(11,'CF, art. 5º, X e XXXIII',
'Um cidadão requer relatório sobre aplicação de recursos públicos. O documento contém, em anexo, dados íntimos de beneficiários sem relação necessária com a fiscalização do gasto. Para conciliar acesso à informação e privacidade, a decisão deve:',[
'fundamentar o tratamento dos dados protegidos e viabilizar o acesso à informação pública, sem usar o anexo como razão automática para negar todo o relatório.',
'liberar o documento integral, pois a presença em arquivo público converte dados íntimos dos beneficiários em informação de divulgação irrestrita.',
'negar o documento integral, pois a existência de dados íntimos em um anexo retira o caráter público das informações sobre despesas.',
'exigir que o requerente demonstre interesse pessoal patrimonial, pois o controle de gastos não constitui interesse geral para fins de acesso.',
'remeter o requerente à via judicial, pois a conciliação entre publicidade e privacidade impede a Administração de decidir pedidos de acesso.'
], 'A informação de interesse coletivo ou geral é protegida pelo inciso XXXIII, enquanto o inciso X resguarda intimidade e vida privada. É preciso tratar motivadamente os dados pessoais e preservar o acesso ao conteúdo público separável, em vez de impor divulgação íntima ou sigilo integral automáticos.',[
'O armazenamento pelo Estado não elimina a proteção constitucional da intimidade.',
'A presença de anexo protegido não converte todas as informações de gasto em conteúdo privado.',
'O inciso XXXIII abrange também informação de interesse coletivo ou geral.',
'A Administração deve apreciar o pedido e fundamentar a solução; não há remessa judicial obrigatória.'
]);
add(12,'CF, art. 5º, XXXIV',
'Uma pessoa requer certidão em repartição pública para esclarecer situação de seu interesse pessoal e defender um direito. A repartição exige taxa e prova de inscrição eleitoral, sob o argumento de que a gratuidade é reservada ao cidadão eleitor. Considerando a garantia constitucional:',[
'a certidão para essa finalidade é assegurada a todos independentemente de taxas; a garantia não depende da condição de eleitor.',
'a taxa é dispensada se houver inscrição eleitoral, pois a gratuidade da certidão tem a mesma titularidade da ação popular.',
'a taxa pode ser cobrada pela emissão, ficando a gratuidade limitada ao protocolo do pedido de certidão.',
'a gratuidade exige prova de insuficiência econômica, embora o esclarecimento de interesse pessoal seja finalidade constitucional.',
'a taxa é afastada se o interesse for coletivo, mas permanece quando a certidão se destina à defesa de direito pessoal.'
], 'O art. 5º, XXXIV, b, assegura a todos, sem pagamento de taxas, certidões em repartições públicas para defesa de direitos e esclarecimento de situações de interesse pessoal. A condição de cidadão eleitor é pertinente à ação popular, não a essa garantia.',[
'Transfere para a certidão a restrição de legitimidade da ação popular.',
'A garantia alcança a obtenção da certidão, não apenas o protocolo do requerimento.',
'O inciso XXXIV não condiciona a gratuidade à demonstração de pobreza.',
'A finalidade de interesse pessoal é expressamente contemplada no dispositivo.'
]);
add(17,'CF, art. 5º, LXXIII',
'Uma eleitora pretende anular ato lesivo ao meio ambiente praticado pelo poder público, sem alegar direito individual próprio. Contrata advogada e propõe ação popular de boa-fé. Qual consequência decorre do regime constitucional desse instrumento?',[
'a tutela ambiental está abrangida, e a autora é isenta de custas e do ônus da sucumbência, salvo comprovada má-fé.',
'a tutela ambiental deve ser excluída, pois a ação popular se destina à lesão patrimonial apurável em valores monetários.',
'a falta de direito individual próprio afasta a legitimidade, ainda que a autora demonstre sua condição de eleitora.',
'a isenção das custas depende do resultado favorável, permanecendo a sucumbência se o pedido de boa-fé for julgado improcedente.',
'a contratação de advogada retira a isenção constitucional, pois a gratuidade é vinculada à assistência pela Defensoria Pública.'
], 'A ação popular do art. 5º, LXXIII, protege, entre outros bens, o meio ambiente. A legitimidade do cidadão não exige lesão individual própria. O dispositivo isenta o autor de custas e sucumbência, salvo comprovada má-fé, sem condicionar isso à vitória ou à atuação da Defensoria.',[
'O meio ambiente é objeto expresso de proteção, mesmo sem dano patrimonial monetizado.',
'O instrumento tutela os bens constitucionais indicados, e não exige direito individual próprio do autor.',
'A exceção constitucional é a má-fé comprovada, não a simples improcedência.',
'A representação por advogada particular não elimina a isenção assegurada no inciso.'
]);
add(18,'CF, art. 5º, LXXIX',
'Um parecer sustenta que dados pessoais coletados em fichas exclusivamente de papel não recebem a proteção expressa do art. 5º, LXXIX, por não estarem em ambiente digital. Qual leitura corrige o parecer?',[
'a proteção de dados pessoais é assegurada nos termos da lei, inclusive nos meios digitais, que não esgotam seu alcance.',
'a proteção expressa se limita aos meios digitais, cabendo à legislação ordinária criar eventual direito sobre fichas de papel.',
'a proteção depende da conexão do arquivo à internet, pois a inclusão constitucional trata da circulação eletrônica dos dados.',
'a proteção incide após a digitalização do arquivo, quando o dado passa a assumir a condição constitucional de dado pessoal.',
'a proteção alcança o suporte físico se o titular comprovar primeiro uma violação autônoma ao sigilo das comunicações.'
], 'O inciso LXXIX assegura, nos termos da lei, o direito à proteção dos dados pessoais, inclusive nos meios digitais. O termo inclusive agrega a dimensão digital, sem excluir suportes físicos. A proteção não depende de conexão à internet, digitalização ou prévia violação do sigilo de comunicação.',[
'Interpreta a inclusão de meios digitais como restrição exclusiva a esses meios.',
'Conexão à internet não é requisito constitucional para a proteção dos dados pessoais.',
'O caráter pessoal do dado não nasce de sua conversão para suporte eletrônico.',
'A proteção de dados é direito expresso e não depende dessa prévia violação autônoma.'
]);
add(19,'CF, art. 12, I, c',
'Lia nasceu no exterior, filha de brasileira que não estava a serviço do Brasil. Foi registrada em repartição brasileira competente e permanece residindo fora do país. Ao completar dezoito anos, requer documento brasileiro. Quanto à nacionalidade:',[
'Lia é brasileira nata pelo registro, sem depender da alternativa de residência no Brasil e opção após a maioridade.',
'Lia deverá residir no Brasil e optar após a maioridade, pois o registro apenas documenta a filiação brasileira.',
'Lia é brasileira naturalizada pelo registro, podendo adquirir a condição de nata depois de estabelecer residência no Brasil.',
'Lia precisará demonstrar que sua mãe estava a serviço do Brasil, requisito comum às duas hipóteses de nascimento no exterior.',
'Lia deverá confirmar a opção em repartição consular após a maioridade, sob pena de perder a nacionalidade decorrente do registro.'
], 'O art. 12, I, c, prevê hipóteses alternativas: registro em repartição brasileira competente ou residência no Brasil e opção após a maioridade. O registro informado basta para a nacionalidade originária. O serviço ao Brasil integra outra hipótese, a da alínea b.',[
'Transforma em cumulativos requisitos que a alínea c formula alternativamente.',
'O registro nessa hipótese produz nacionalidade originária, não naturalização.',
'A condição de serviço ao Brasil pertence à alínea b, e não é requisito do registro da alínea c.',
'Não há a confirmação consular após a maioridade proposta para quem já foi registrado nessa hipótese.'
]);
add(20,'CF, art. 5º, LI',
'Um brasileiro naturalizado é acusado, por Estado estrangeiro, de crime comum praticado depois da naturalização, sem relação com tráfico ilícito de entorpecentes ou drogas afins. O pedido de extradição funda-se apenas nesse fato. A exceção constitucional à não extradição de brasileiro:',[
'não abrange esse fundamento, pois o crime comum deve ser anterior à naturalização; a hipótese específica de tráfico foi afastada no caso.',
'abrange esse fundamento, pois a proteção do naturalizado limita-se a crimes comuns praticados no território brasileiro.',
'abrange esse fundamento se houver tratado, pois a previsão convencional afasta a limitação temporal relativa ao crime comum.',
'não abrange esse fundamento porque o naturalizado recebe proteção idêntica à do nato também nas hipóteses de tráfico.',
'abrange esse fundamento após decisão judicial estrangeira definitiva, requisito que substitui a anterioridade à naturalização.'
], 'O art. 5º, LI, admite extradição de naturalizado por crime comum anterior à naturalização ou por comprovado envolvimento em tráfico, na forma da lei. Para o crime comum posterior e sem relação com tráfico descrito, falta o fundamento constitucional invocado; tratado ou trânsito estrangeiro não substituem a anterioridade.',[
'O inciso LI distingue temporalmente o crime comum, não estabelece a exceção territorial proposta.',
'Tratado não pode afastar a garantia constitucional e criar a exceção descrita.',
'Há distinção constitucional entre nato e naturalizado na hipótese de tráfico.',
'A definitividade da decisão estrangeira não transforma crime posterior em anterior à naturalização.'
]);
add(21,'CF, art. 14, §§ 1º, II, a e c, e 4º',
'Uma brasileira de dezessete anos, não alfabetizada, pretende alistar-se, votar e candidatar-se a vereadora na eleição em que ainda terá essa idade. Considerando os critérios constitucionais de alistamento, voto e elegibilidade:',[
'o alistamento e o voto são facultativos; a condição de analfabeta impede a elegibilidade, além de não atender à idade mínima para vereadora.',
'o alistamento é vedado pela ausência de alfabetização; a idade permitiria o voto se ela já estivesse regularmente inscrita.',
'o alistamento é obrigatório por ser brasileira; o voto será facultativo enquanto não completar dezoito anos.',
'o alistamento e o voto são facultativos; a faculdade de votar afasta a inelegibilidade e permite a candidatura aos dezessete anos.',
'o alistamento é facultativo; uma vez efetivado, torna obrigatório o voto e permite a candidatura se houver filiação partidária.'
], 'O art. 14 prevê alistamento e voto facultativos para analfabetos e para maiores de dezesseis e menores de dezoito anos. O § 4º torna os analfabetos inelegíveis; a idade mínima para vereador é dezoito anos. Poder votar não se confunde com poder ser candidato.',[
'Analfabetismo não impede alistamento e voto; a restrição é de elegibilidade.',
'A nacionalidade não elimina as hipóteses expressas de alistamento facultativo.',
'A faculdade de votar não supera a inelegibilidade nem a idade mínima de candidatura.',
'O alistamento facultativo não torna obrigatório o voto e não remove os requisitos de elegibilidade.'
]);
add(25,'CF, art. 5º, LIV e LV',
'Uma autarquia aplica sanção administrativa a uma empresa após investigação interna, sem lhe dar acesso às imputações ou oportunidade de produzir defesa. A decisão menciona relatório técnico detalhado e prevê recurso. Considerando o devido processo:',[
'o detalhamento do relatório e a previsão de recurso não suprem a falta de contraditório e ampla defesa antes da sanção descrita.',
'a natureza técnica do relatório dispensa contraditório, pois a defesa se limita aos fatos cuja análise dependa de avaliação jurídica.',
'a garantia de ampla defesa se satisfaz com a motivação da decisão, mesmo sem possibilidade de impugnar os fatos atribuídos à empresa.',
'a exigência de contraditório se aplica ao processo judicial, bastando recurso hierárquico para legitimar a sanção administrativa inicial.',
'a autarquia pode escolher entre motivação e defesa prévia, desde que documente por que o interesse público recomenda a solução adotada.'
], 'Os incisos LIV e LV protegem o devido processo e o contraditório e ampla defesa também no processo administrativo sancionador. Relatório técnico e motivação são relevantes, mas não substituem a possibilidade de conhecer e enfrentar a imputação. O caso não apresenta medida cautelar urgente que justifique contraditório diferido.',[
'A natureza técnica da prova não a torna imune ao contraditório.',
'Motivação e ampla defesa são garantias distintas, e uma não substitui a outra.',
'O inciso LV menciona expressamente processo administrativo, não apenas judicial.',
'Não há opção administrativa de excluir a defesa apenas mediante invocação do interesse público.'
]);
add(26,'CF, art. 5º, LV; STF, Súmula Vinculante 5',
'Em processo administrativo disciplinar, servidor recebe as imputações, acompanha a prova, apresenta defesa e usa os recursos cabíveis. Sem indicar outro prejuízo ou exigência legal especial, sustenta nulidade constitucional pela ausência de advogado. Segundo a Súmula Vinculante 5:',[
'a falta de defesa técnica por advogado, por si só, não ofende a Constituição nesse processo administrativo disciplinar.',
'a nulidade decorre da ausência de advogado, ainda que o servidor tenha participado e apresentado defesa sobre as imputações.',
'a presença de advogado é dispensada na instrução, mas constitui requisito constitucional para o recurso administrativo.',
'a defesa pessoal é admitida em caso de advertência, mas se torna constitucionalmente insuficiente diante de possível suspensão.',
'a validade da defesa pessoal depende de homologação judicial, sem a qual a decisão administrativa não pode produzir efeitos.'
], 'A Súmula Vinculante 5 estabelece que a falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição. Isso não dispensa contraditório e ampla defesa: o enunciado informa seu exercício e afasta exigência especial. A conclusão não deve ser generalizada a processos de natureza diversa.',[
'Contraria o teor da Súmula Vinculante 5 ao tratar a ausência de advogado como nulidade constitucional automática.',
'A súmula não cria essa exigência constitucional específica para a fase recursal.',
'A distinção entre advertência e suspensão não consta da regra constitucional invocada.',
'Não há homologação judicial necessária para validar a defesa pessoal no PAD descrito.'
]);
add(36,'CF, art. 22, I e parágrafo único',
'O Congresso pretende autorizar um Estado a legislar sobre uma questão específica de direito do trabalho, matéria da competência privativa da União. Para atender ao mecanismo do art. 22, parágrafo único, deve utilizar:',[
'lei complementar federal que autorize os Estados a legislar sobre questões específicas da matéria.',
'lei ordinária federal que transfira ao Estado a competência para disciplinar integralmente a matéria.',
'resolução do Senado que reconheça a competência estadual a partir da demonstração de interesse regional.',
'convênio entre os Executivos federal e estadual que autorize legislação enquanto durar o ajuste.',
'emenda à Constituição estadual que aceite a delegação oferecida por decreto do Presidente da República.'
], 'O art. 22, parágrafo único, permite que lei complementar autorize os Estados a legislar sobre questões específicas das matérias de competência privativa da União. O mecanismo não transfere todo o ramo jurídico e não é exercido por convênio, decreto ou resolução do Senado.',[
'Erra a espécie normativa e substitui a autorização específica por transferência integral.',
'O instrumento previsto é lei complementar, não resolução do Senado baseada em interesse regional.',
'Convênio administrativo não autoriza o exercício da competência legislativa descrita.',
'Decreto federal e emenda estadual não substituem a lei complementar exigida pela Constituição.'
]);
add(40,'CF, arts. 34, VI, e 36, II',
'Um Estado deixa de executar ordem judicial. Para o caso específico de intervenção federal motivada por desobediência a ordem ou decisão judiciária, a Constituição condiciona a decretação à:',[
'requisição do Supremo Tribunal Federal, do Superior Tribunal de Justiça ou do Tribunal Superior Eleitoral, conforme o caso.',
'solicitação da Assembleia Legislativa estadual, que substitui a manifestação do tribunal responsável pela ordem descumprida.',
'representação do Procurador-Geral da República provida pelo STF, procedimento aplicável a toda forma de inexecução judicial.',
'solicitação do governador, seguida de autorização da Assembleia Legislativa para suspensão temporária da autonomia estadual.',
'aprovação prévia do Congresso Nacional, que assume a apreciação jurisdicional sobre a exigibilidade da decisão descumprida.'
], 'O art. 36, II, prevê requisição do STF, STJ ou TSE no caso de desobediência a ordem ou decisão judiciária. A representação do PGR do inciso III tem campo próprio, como os princípios sensíveis e a recusa à execução de lei federal. Não se confundem os procedimentos constitucionais de intervenção.',[
'A solicitação de Poder coacto ou impedido não substitui a requisição judicial dessa hipótese específica.',
'Generaliza o procedimento da representação do PGR para a hipótese regida pelo inciso II.',
'O art. 36, II, não exige o consentimento do governador ou da Assembleia para essa intervenção.',
'A hipótese não depende dessa aprovação prévia nem transfere ao Congresso a função jurisdicional indicada.'
]);
add(42,'CF, art. 37, caput',
'Uma empresa pública estadual sustenta que os princípios expressos do art. 37, caput, vinculam apenas órgãos do Executivo que não possuam personalidade jurídica própria. Um órgão administrativo do Judiciário estadual adota a mesma tese. A análise constitucional correta é:',[
'os princípios alcançam ambos, pois abrangem a administração direta e indireta de qualquer dos Poderes e entes indicados no dispositivo.',
'os princípios alcançam o órgão do Judiciário, mas não a empresa pública, cuja personalidade de direito privado afasta o art. 37.',
'os princípios alcançam a empresa pública, mas não o órgão do Judiciário, sujeito apenas às garantias institucionais da magistratura.',
'os princípios dependem de incorporação em lei estadual, porque o caput disciplina diretamente a administração federal.',
'os princípios dependem da origem do recurso utilizado, incidindo nesses casos quando houver transferências da União.'
], 'O caput do art. 37 abrange a administração direta e indireta de qualquer dos Poderes da União, Estados, Distrito Federal e Municípios. Personalidade própria, natureza privada da empresa estatal, função administrativa do Judiciário ou origem estadual dos recursos não afastam essa incidência.',[
'A empresa pública integra a administração indireta e não está excluída por sua personalidade privada.',
'O órgão administrativo do Judiciário também se sujeita ao caput do art. 37.',
'O dispositivo vincula diretamente os entes expressamente mencionados, sem exigir incorporação estadual.',
'A incidência não depende de transferência federal nem da origem do recurso de uma atuação específica.'
]);
add(47,'CF, art. 37, II e IX; STF, Tema 612',
'Um Estado pretende contratar pessoal por tempo determinado para enfrentar demanda excepcional, transitória e devidamente demonstrada em serviço que existe de forma permanente. O parecer deve distinguir a permanência do serviço da temporariedade da necessidade. Segundo os parâmetros constitucionais:',[
'a natureza permanente do serviço não decide o caso isoladamente; é preciso verificar previsão legal, prazo determinado e necessidade temporária de excepcional interesse público.',
'a existência permanente do serviço impede a contratação temporária, mesmo quando a necessidade adicional seja transitória e excepcionalmente demonstrada.',
'a demonstração de necessidade temporária permite contratação mediante decreto, ficando a previsão legal dispensada diante do interesse público indicado.',
'a previsão de contrato por prazo determinado é suficiente, ainda que a demanda corresponda à rotina normal de pessoal e pudesse ser atendida por concurso.',
'a previsão legal autoriza contratações temporárias para qualquer carência de pessoal, desde que a remuneração não supere a dos servidores efetivos.'
], 'O art. 37, IX, refere-se à necessidade temporária de excepcional interesse público, e não simplesmente à existência temporária do serviço. O Tema 612 exige requisitos como casos previstos em lei, prazo determinado, necessidade temporária, interesse excepcional e indispensabilidade, vedado usar a exceção para contingências normais da Administração.',[
'Confunde permanência da atividade com temporariedade da necessidade excepcional de pessoal.',
'A hipótese de contratação temporária deve ter previsão em lei; o decreto não a substitui.',
'Prazo contratual não transforma demanda ordinária e permanente de pessoal em necessidade excepcional.',
'Previsão legal e limite remuneratório não bastam para legitimar carência rotineira sob regime temporário.'
]);
add(50,'CF, art. 144, §§ 8º-A e 8º-B; EC 142/2026, arts. 1º e 6º',
'Considerando o texto constitucional vigente após a EC 142/2026, um Município estuda constituir polícia municipal de natureza civil, organizada em carreira. Além das condições de criação previstas no art. 144, § 8º-A, a proposta deve observar que:',[
'a polícia municipal se destina ao policiamento ostensivo e comunitário e está sujeita ao controle externo pelo Ministério Público.',
'a polícia municipal assume a apuração geral de infrações penais estaduais e se subordina administrativamente à polícia civil.',
'a polícia municipal se destina à gestão de unidades socioeducativas e integra a estrutura estadual de execução penal.',
'a polícia municipal pode coexistir com outro órgão municipal de atribuições sobrepostas, desde que ambos tenham corregedorias próprias.',
'a polícia municipal é força auxiliar e reserva do Exército, sujeita ao mesmo regime constitucional das polícias militares estaduais.'
], 'A EC 142, publicada em 3 de dezembro de 2026 e vigente desde a publicação, acrescentou o art. 144, § 8º-A: polícias municipais civis, em carreira, para policiamento ostensivo e comunitário, observadas as condições ali previstas. O § 8º-B prevê controle externo pelo Ministério Público, e o § 8º-A, III, veda a sobreposição indicada.',[
'A nova previsão não atribui apuração geral dos crimes estaduais nem subordinação administrativa à polícia civil.',
'A gestão de unidades socioeducativas é atribuída aos respectivos órgãos estaduais e distrital, não à polícia municipal.',
'O § 8º-A, III, veda coexistência de órgãos municipais com atribuições sobrepostas.',
'A natureza civil da polícia municipal não se confunde com a posição constitucional da polícia militar.'
]);
add(53,'CF, art. 3º, II e IV',
'Um programa federal de desenvolvimento amplia infraestrutura e adota medidas para reduzir discriminações no acesso aos serviços. Um parecer afirma que a promoção do bem de todos só se torna objetivo constitucional se também demonstrar retorno econômico imediato. Qual avaliação é adequada?',[
'desenvolvimento nacional e promoção do bem de todos são objetivos constitucionais; esta última finalidade não depende do retorno econômico imediato proposto.',
'o desenvolvimento nacional é objetivo constitucional, enquanto a promoção do bem de todos é critério de gestão condicionado à rentabilidade do programa.',
'a promoção do bem de todos é objetivo constitucional, mas o desenvolvimento nacional se restringe ao rol de princípios das relações internacionais.',
'ambas as finalidades dependem de aprovação como emenda constitucional para adquirir a condição de objetivos fundamentais da República.',
'ambas as finalidades integram o rol de fundamentos do art. 1º, cuja aplicação depende de opção expressa do programa por uma política econômica.'
], 'O art. 3º, II e IV, prevê garantir o desenvolvimento nacional e promover o bem de todos, sem os preconceitos e discriminações indicados. A Constituição não reduz a segunda finalidade à rentabilidade imediata. A questão distingue objetivos já previstos de condicionamentos não contidos no dispositivo.',[
'Transforma um objetivo constitucional expresso em critério dependente de rentabilidade.',
'O desenvolvimento nacional é objetivo fundamental do art. 3º, II.',
'Os objetivos já integram o texto constitucional e não precisam dessa aprovação individual.',
'Confunde os objetivos do art. 3º com os fundamentos enumerados no art. 1º.'
]);
add(54,'CF, art. 4º, II e IX',
'Em cooperação internacional, o Brasil propõe apoio técnico a outro país e inclui salvaguardas para evitar violações de direitos humanos na execução do acordo. Um negociador sustenta que essas salvaguardas seriam estranhas aos princípios internacionais brasileiros. O argumento:',[
'desconsidera a prevalência dos direitos humanos e a cooperação entre os povos para o progresso da humanidade, diretrizes compatíveis no caso.',
'procede, porque a prevalência dos direitos humanos integra apenas os objetivos de política interna e não o art. 4º da Constituição.',
'procede, porque a cooperação internacional exige neutralidade constitucional quanto às condições de proteção das pessoas alcançadas pelo acordo.',
'desconsidera a soberania popular, que atribui aos eleitores brasileiros competência para editar diretamente a legislação do país parceiro.',
'procede, se o acordo tiver conteúdo técnico, pois os princípios internacionais se aplicam aos compromissos políticos e não aos de cooperação.'
], 'O art. 4º contempla tanto a prevalência dos direitos humanos quanto a cooperação entre os povos para o progresso da humanidade. A cooperação técnica não é uma área imune aos princípios constitucionais de atuação externa. A proteção de pessoas no acordo não corresponde a editar unilateralmente a lei estrangeira.',[
'A prevalência dos direitos humanos consta expressamente do art. 4º, II.',
'A cooperação não afasta a diretriz constitucional de proteção de direitos humanos.',
'Soberania popular brasileira não cria competência legislativa direta sobre outro Estado.',
'O caráter técnico do acordo não retira sua inserção nas relações internacionais do Brasil.'
]);
add(55,'CF, arts. 2º e 49, X',
'O Congresso fiscaliza ato do Executivo federal e requer informações no exercício de competência constitucional de controle. A defesa do ato afirma que a harmonia entre Poderes proíbe essa fiscalização enquanto o Executivo estiver em mandato regular. A alegação:',[
'não procede, porque a independência e a harmonia convivem com a fiscalização constitucional do Executivo pelo Congresso.',
'procede, pois a fiscalização política depende da vacância da chefia do Executivo ou do término do mandato correspondente.',
'procede, salvo se o próprio Executivo delegar ao Congresso a apreciação do ato, mediante instrumento de cooperação institucional.',
'não procede, porque a fiscalização torna o Executivo subordinado ao Congresso na direção ordinária de toda a atividade administrativa.',
'procede, se o ato for administrativo, ficando o controle parlamentar limitado a normas com força equivalente à de lei.'
], 'O art. 49, X, atribui ao Congresso fiscalização e controle dos atos do Executivo, inclusive da administração indireta. É um mecanismo de freios e contrapesos compatível com o art. 2º. O controle não exige fim do mandato nem implica hierarquia administrativa geral entre Poderes.',[
'O controle constitucional pode ocorrer durante o mandato regular.',
'A competência de fiscalização provém da Constituição e não de delegação do fiscalizado.',
'A competência de controle não cria subordinação administrativa geral do Executivo.',
'O objeto do art. 49, X, não se restringe a normas com força de lei.'
]);
add(56,'CF, arts. 1º, caput, e 18, caput',
'Uma assembleia estadual pretende convocar consulta para decidir se o Estado poderá retirar-se unilateralmente da Federação. Sustenta que a autonomia estadual equivale à soberania e basta para legitimar a separação. A Constituição permite concluir que:',[
'a autonomia estadual se exerce dentro da Federação indissolúvel e não atribui poder de secessão unilateral ao Estado.',
'a soberania pertence a cada Estado-membro, podendo a retirada ocorrer após consulta aprovada pela população estadual.',
'a autonomia permite a secessão se a Assembleia aprovar lei complementar estadual precedida de consulta à população.',
'a retirada é possível com aprovação do governador e comunicação ao Senado, pois a indissolubilidade vincula apenas os Municípios.',
'a autonomia afasta a soberania da República nas matérias regionais, tornando a separação questão de competência residual do Estado.'
], 'A República Federativa é formada pela união indissolúvel indicada no art. 1º. A autonomia dos entes, reconhecida pelo art. 18, opera dentro desse arranjo e não equivale à soberania de um Estado independente. Consulta ou lei estadual não criam direito de secessão.',[
'Confunde a autonomia dos Estados-membros com soberania e direito de retirada.',
'Lei complementar estadual não afasta a indissolubilidade da Federação.',
'A indissolubilidade não se limita aos Municípios, e a comunicação ao Senado não legitima a retirada.',
'Competência residual interna não inclui decidir unilateralmente sobre a própria Federação.'
]);
add(58,'CF, art. 4º, parágrafo único',
'Um grupo de trabalho brasileiro propõe iniciativa de integração latino-americana com ações econômicas, políticas, sociais e culturais. Um parecer quer limitar a iniciativa aos países de língua portuguesa e ao comércio. Para adequar o parecer ao art. 4º, parágrafo único, deve-se reconhecer que:',[
'a integração prevista envolve os povos da América Latina e as quatro dimensões propostas, visando à formação de comunidade latino-americana de nações.',
'a integração prevista envolve os países lusófonos e as quatro dimensões propostas, sendo a referência latino-americana uma delimitação apenas cultural.',
'a integração prevista envolve os povos da América Latina, mas seu conteúdo constitucional se restringe à dimensão econômica e comercial.',
'a integração prevista envolve os países sul-americanos, ficando os demais povos latino-americanos dependentes de nova autorização constitucional.',
'a integração prevista se limita a mecanismos sociais e culturais, porque a cooperação política e econômica depende de abandono da independência nacional.'
], 'O parágrafo único do art. 4º prevê integração econômica, política, social e cultural dos povos da América Latina, visando à comunidade latino-americana de nações. Não limita o universo a países lusófonos ou sul-americanos nem reduz a integração ao comércio.',[
'A referência é aos povos da América Latina, não aos países de língua portuguesa.',
'O texto também inclui as dimensões política, social e cultural.',
'América Latina não é sinônimo de América do Sul no dispositivo.',
'A Constituição inclui dimensões política e econômica sem exigir abandono da independência nacional.'
]);
add(60,'CF, arts. 1º, III, e 4º, VIII e X',
'Um relatório distingue a classificação constitucional de três referências: dignidade da pessoa humana, repúdio ao terrorismo e ao racismo, e concessão de asilo político. Para manter a classificação correta, deve apresentá-las, respectivamente, como:',[
'fundamento da República; princípio das relações internacionais; princípio das relações internacionais.',
'objetivo fundamental; fundamento da República; princípio das relações internacionais.',
'princípio das relações internacionais; objetivo fundamental; fundamento da República.',
'fundamento da República; objetivo fundamental; objetivo fundamental.',
'objetivo fundamental; princípio das relações internacionais; fundamento da República.'
], 'A dignidade da pessoa humana é fundamento do art. 1º, III. O repúdio ao terrorismo e ao racismo e a concessão de asilo político são princípios das relações internacionais, no art. 4º, VIII e X. As três referências têm relevância constitucional, mas pertencem a classificações textuais distintas.',[
'Desloca a dignidade para os objetivos e o repúdio ao terrorismo e racismo para os fundamentos.',
'A dignidade é fundamento; repúdio e asilo estão no art. 4º, e não nas classificações propostas.',
'Repúdio e asilo não integram o rol de objetivos do art. 3º.',
'A dignidade não é classificada no art. 3º, e o asilo não está no rol do art. 1º.'
]);
add(63,'CF, art. 12, §§ 2º e 3º',
'Um brasileiro naturalizado atende aos demais requisitos de investidura e é cogitado para os cargos de Ministro da Educação e Ministro da Defesa. Examinando apenas a reserva constitucional ligada à nacionalidade, a conclusão é:',[
'a reserva de brasileiro nato incide sobre o Ministério da Defesa, mas não é prevista para o Ministério da Educação.',
'a reserva de brasileiro nato incide sobre ambos, por integrarem o primeiro escalão do Poder Executivo federal.',
'a reserva de brasileiro nato incide sobre Educação, por tratar da formação nacional, mas não sobre Defesa, que admite especialista civil.',
'a reserva de brasileiro nato deixa de incidir sobre Defesa se o naturalizado houver cumprido quinze anos de residência no Brasil.',
'a reserva de brasileiro nato é afastada nos dois cargos quando a naturalização precede a eleição do Presidente que fará a nomeação.'
], 'O art. 12, § 3º, VII, reserva o cargo de Ministro de Estado da Defesa ao brasileiro nato. Não existe reserva constitucional geral para todo Ministro de Estado, nem reserva específica para Educação. Tempo de residência ou momento da naturalização não eliminam a restrição expressa.',[
'A Constituição não reserva indistintamente todos os ministérios a brasileiros natos.',
'Inverte a reserva constitucional e acrescenta a Educação ao rol sem previsão.',
'Tempo de residência não transforma naturalizado em nato nem afasta a reserva de Defesa.',
'A data da naturalização em relação à eleição presidencial não remove a exigência constitucional.'
]);
add(70,'CF, art. 12, II, b',
'Uma estrangeira de qualquer nacionalidade reside no Brasil há dezesseis anos ininterruptos, não tem condenação penal e requer a nacionalidade brasileira. O parecer enquadra seu pedido na hipótese constitucional de naturalização extraordinária. Quais dados justificam esse enquadramento?',[
'residência por mais de quinze anos ininterruptos, ausência de condenação penal e requerimento da interessada.',
'residência por pelo menos dez anos, exercício de profissão regulamentada e declaração de intenção de permanecer no país.',
'residência por mais de quinze anos, filiação a partido político brasileiro e autorização judicial para aquisição da nacionalidade.',
'residência por quinze anos, ainda que interrompidos, e aquisição automática da nacionalidade pelo decurso do tempo.',
'residência por mais de cinco anos ininterruptos, origem em país de língua portuguesa e renúncia prévia à nacionalidade originária.'
], 'O art. 12, II, b, contempla estrangeiros de qualquer nacionalidade residentes no Brasil há mais de quinze anos ininterruptos e sem condenação penal, desde que requeiram a nacionalidade. A hipótese não é aquisição automática pelo tempo e não exige filiação partidária, origem lusófona ou renúncia prévia nos termos das opções.',[
'Prazo de dez anos e exercício profissional não correspondem aos requisitos dessa alínea.',
'Filiação partidária e autorização judicial não são requisitos constitucionais da hipótese.',
'O dispositivo exige mais de quinze anos ininterruptos e requerimento, não aquisição automática.',
'Mistura requisitos de hipóteses distintas e introduz renúncia prévia não prevista nessa alínea.'
]);
add(80,'CF, art. 15, III e III-A; EC 142/2026',
'Uma pessoa foi condenada criminalmente por decisão transitada em julgado, cujos efeitos ainda perduram. Em análise restrita à hipótese do art. 15, III, da Constituição, o fato produz:',[
'suspensão dos direitos políticos enquanto durarem os efeitos da condenação, e não cassação definitiva desses direitos.',
'cassação dos direitos políticos, com impedimento definitivo que permanece mesmo depois de cessarem os efeitos da condenação.',
'suspensão dos direitos políticos após decisão eleitoral constitutiva, sendo o trânsito em julgado penal insuficiente como causa constitucional.',
'perda da nacionalidade brasileira, da qual resulta o afastamento dos direitos políticos durante a execução da condenação.',
'restrição apenas à elegibilidade, preservado o exercício do voto durante todos os efeitos da condenação definitiva.'
], 'O art. 15 veda cassação e, no inciso III, prevê suspensão dos direitos políticos por condenação criminal transitada em julgado enquanto durarem seus efeitos. A questão delimita essa hipótese: não afirma que ela esgote as causas constitucionais, especialmente após a inclusão do inciso III-A pela EC 142/2026.',[
'Confunde suspensão durante os efeitos com cassação permanente, vedada pelo caput.',
'O inciso III prevê a condenação definitiva como causa; não exige a decisão constitutiva adicional proposta.',
'Condenação criminal não é, por esse fundamento, causa de perda da nacionalidade.',
'A suspensão dos direitos políticos não se reduz à restrição de candidatura descrita.'
]);
add(84,'CF, arts. 23, II, e 24, XII',
'Um Estado afirma que, por existir competência legislativa concorrente sobre proteção e defesa da saúde, o Município não pode executar ações locais de cuidado da saúde. O parecer confunde planos distintos. A correção consiste em reconhecer que:',[
'cuidar da saúde integra competência material comum, enquanto legislar sobre proteção e defesa da saúde segue a repartição legislativa própria.',
'cuidar da saúde constitui atribuição material privativa da União, que pode delegá-la ao Município por lei complementar federal.',
'a competência concorrente atribui aos Estados execução exclusiva das ações de saúde, reservando à União a atividade normativa.',
'o Município só pode executar ações de saúde após receber do Estado a titularidade da competência por convênio de descentralização política.',
'a competência comum permite a cada ente afastar normas nacionais de saúde sempre que preferir executar política própria.'
], 'O art. 23, II, prevê competência comum da União, Estados, Distrito Federal e Municípios para cuidar da saúde. Já o art. 24, XII, trata de legislação concorrente. Competência de execução e repartição da competência legislativa não se confundem, e a atuação comum não autoriza descumprir normas válidas.',[
'A execução de cuidados de saúde é competência comum, não material privativa da União sujeita à delegação descrita.',
'A concorrência legislativa não produz exclusividade estadual de execução.',
'O Município recebe a competência comum da Constituição, não de transferência política pelo Estado.',
'A atuação material comum não elimina a vinculação às normas validamente editadas.'
]);
add(88,'CF, art. 18, § 4º',
'Uma proposta de criação de Município prevê lei estadual e consulta apenas à população da área que pretende emancipar-se. Examina-se o procedimento diretamente exigido pelo art. 18, § 4º, sem discutir aqui a legislação federal de implementação. Qual ajuste é necessário?',[
'consultar previamente, por plebiscito, as populações dos Municípios envolvidos, após divulgação dos estudos de viabilidade municipal, e observar o período definido em lei complementar federal.',
'consultar previamente, por referendo, a população da área emancipada, após aprovação da lei estadual, e observar o período definido em lei ordinária estadual.',
'substituir a lei estadual por lei complementar federal de criação, mantendo a consulta restrita aos eleitores da área que pretende emancipar-se.',
'consultar as Câmaras Municipais envolvidas, em substituição às populações, e divulgar os estudos depois da lei estadual para controle posterior.',
'aprovar decreto legislativo estadual e realizar consulta facultativa às populações, tornando obrigatórios os estudos de viabilidade apenas na fase de instalação.'
], 'O art. 18, § 4º, exige lei estadual, dentro do período determinado por lei complementar federal, consulta prévia por plebiscito às populações dos Municípios envolvidos e divulgação prévia dos estudos de viabilidade. Não basta ouvir somente a área interessada na emancipação. A questão não presume inexistência de lei federal de implementação.',[
'Troca plebiscito prévio por referendo posterior e altera a fonte constitucional de definição do período.',
'A criação se dá por lei estadual; a lei complementar federal define o período, não substitui a lei de criação.',
'A consulta é às populações dos Municípios envolvidos, com divulgação prévia dos estudos.',
'Decreto legislativo, consulta facultativa e estudo posterior não atendem aos requisitos do dispositivo.'
]);
add(90,'CF, art. 18, §§ 2º e 3º',
'Um parecer sobre organização territorial sustenta que os Territórios Federais são entes autônomos da Federação e que sua transformação em Estado se faz por lei ordinária federal. A leitura constitucional adequada é:',[
'os Territórios Federais integram a União; sua criação, transformação em Estado ou reintegração ao Estado de origem será regulada por lei complementar.',
'os Territórios Federais integram a União; sua transformação em Estado depende de lei ordinária estadual, por decorrer de interesse regional.',
'os Territórios Federais possuem a autonomia dos Estados; sua criação pode decorrer de decreto federal sujeito a referendo posterior.',
'os Territórios Federais possuem a autonomia dos Municípios; sua transformação em Estado depende de emenda à Constituição estadual de origem.',
'os Territórios Federais integram o Distrito Federal; a transformação em Estado depende de lei complementar distrital e aprovação do Senado.'
], 'O art. 18, § 2º, estabelece que os Territórios Federais integram a União e prevê lei complementar para regular sua criação, transformação em Estado ou reintegração ao Estado de origem. Eles não figuram como entes autônomos no caput. O § 3º disciplina as hipóteses de reorganização dos Estados com requisitos próprios.',[
'A Constituição não atribui essa regulação a lei ordinária estadual.',
'Territórios não possuem autonomia federativa de Estado nem são criados pelo decreto descrito.',
'Não se equiparam a Municípios e a emenda estadual não é o instrumento constitucional indicado.',
'Territórios integram a União, e não o Distrito Federal.'
]);
add(99,'CF, arts. 39, § 4º, e 144, § 9º',
'Uma proposta de lei remuneratória para servidores policiais pretende fracionar a contraprestação ordinária em subsídio básico, gratificação pelo exercício habitual do cargo e adicional de representação. Sem tratar de verbas indenizatórias ou direitos constitucionais específicos, a proposta deve observar que:',[
'o art. 144, § 9º, remete ao subsídio em parcela única do art. 39, § 4º, vedado o acréscimo das gratificações e adicionais remuneratórios propostos.',
'o subsídio em parcela única é reservado aos agentes políticos, de modo que a lei policial pode combinar vencimento básico e representação.',
'o art. 144, § 9º, permite fracionar o subsídio se a soma das parcelas não ultrapassar o teto remuneratório constitucional.',
'a gratificação de exercício habitual pode integrar parcela separada quando criada por lei, pois a vedação constitucional se restringe a decreto.',
'a representação pode ser paga fora da parcela única se aprovada no orçamento, pois a autorização da despesa afasta a vedação remuneratória.'
], 'O art. 144, § 9º, determina a forma de remuneração dos servidores policiais nos termos do art. 39, § 4º. O subsídio em parcela única veda acréscimos como gratificação, adicional, abono, prêmio e representação. O caso limita-se ao fracionamento remuneratório ordinário e não resolve, de modo genérico, todas as verbas indenizatórias ou direitos específicos.',[
'A remissão expressa do art. 144, § 9º, alcança os servidores policiais.',
'Respeitar o teto não autoriza desconsiderar o regime constitucional de parcela única.',
'A lei também deve observar a vedação; não se trata apenas de limite a decretos.',
'Previsão orçamentária não afasta a exigência constitucional sobre a forma remuneratória.'
]);
add(100,'CF, arts. 144, § 5º-A, e 144-B; EC 142/2026',
'Após a EC 142/2026, um Estado revisa as atribuições de sua polícia penal. A minuta a caracteriza como órgão civil de carreira, vinculado ao administrador do sistema penal da unidade federativa. Qual função está de acordo com a previsão constitucional atual?',[
'Exercer custódia, ordem, disciplina e segurança dos estabelecimentos penais, observadas as funções do sistema de políticas penais.',
'Exercer investigação geral dos crimes comuns estaduais, absorvendo as atribuições de polícia judiciária da polícia civil.',
'Exercer policiamento ostensivo geral das cidades, com substituição das competências estaduais de polícia militar.',
'Exercer a função jurisdicional de execução penal, definindo por ato próprio a duração da pena imposta ao condenado.',
'Exercer o controle externo das polícias municipais, deslocando para a administração penal a atribuição do Ministério Público.'
], 'O art. 144, § 5º-A, na redação da EC 142/2026, explicita custódia, ordem, disciplina e segurança dos estabelecimentos penais por polícias penais civis de carreira. O art. 144-B trata do sistema de políticas penais. Essas atribuições não transferem à polícia penal função jurisdicional, investigação geral estadual ou controle externo do Ministério Público.',[
'A previsão não absorve as competências de polícia judiciária da polícia civil.',
'A polícia penal não substitui a polícia militar no policiamento ostensivo geral.',
'Atribuições administrativas de execução não equivalem à função jurisdicional de fixação da pena.',
'O controle externo previsto para guardas e polícias municipais cabe ao Ministério Público.'
]);
add(101,'CF, arts. 3º, III e IV, e 5º, caput',
'Uma política pública adota critérios diferenciados para enfrentar desigualdade demonstrada entre grupos. Na análise de igualdade constitucional, um parecer rejeita a medida pelo simples fato de tratar pessoas de modo diferente. Qual orientação deve substituir esse raciocínio?',[
'examinar a finalidade, a pertinência dos critérios e sua justificação constitucional, pois diferenciação não se confunde, por si só, com discriminação ilegítima.',
'validar a diferenciação se beneficiar o grupo numericamente maior, pois a igualdade material se mede pelo número de destinatários.',
'rejeitar a diferenciação mesmo quando ligada à desigualdade demonstrada, pois o caput do art. 5º exige uniformidade de tratamento em qualquer política.',
'validar a diferenciação sempre que constar de lei, porque o exame constitucional da igualdade se encerra com a aprovação legislativa.',
'rejeitar a diferenciação enquanto todos os grupos não consentirem, pois a concordância dos destinatários é requisito constitucional geral de validade.'
], 'A igualdade admite distinções constitucionalmente justificadas, especialmente diante dos objetivos de reduzir desigualdades e promover o bem de todos. Isso não valida qualquer distinção: é preciso apreciar finalidade, relação dos critérios com a situação e adequação constitucional, sem confundir igualdade com uniformidade absoluta.',[
'Quantidade de beneficiários não é critério suficiente de constitucionalidade da distinção.',
'A igualdade constitucional não impõe uniformidade abstrata que ignore desigualdades relevantes.',
'A existência de lei não imuniza o critério de diferenciação ao controle constitucional.',
'Não há exigência geral de consentimento unânime dos grupos para essa análise de igualdade.'
]);
add(102,'CF, art. 5º, VIII',
'Uma pessoa invoca convicção filosófica para não cumprir obrigação legal imposta a todos e aceita a prestação alternativa fixada em lei. A Administração pretende privá-la de direitos apenas por ter invocado a convicção. Pelo art. 5º, VIII:',[
'a privação não se justifica nessa hipótese, pois a ressalva constitucional exige também recusa à prestação alternativa fixada em lei.',
'a privação se justifica pela recusa à obrigação geral, independentemente da aceitação da alternativa estabelecida em lei.',
'a privação não se justifica porque convicção filosófica dispensa tanto a obrigação geral quanto qualquer prestação alternativa legal.',
'a privação se justifica se a convicção não tiver natureza religiosa, já que o inciso não protege posições filosóficas.',
'a privação depende de a autoridade criar alternativa individual por ato administrativo, mesmo havendo prestação alternativa prevista em lei.'
], 'A ressalva do inciso VIII reúne invocação de crença ou convicção para eximir-se de obrigação legal geral e recusa de prestação alternativa fixada em lei. A pessoa aceitou essa alternativa, faltando a segunda condição. O dispositivo protege também convicção filosófica e política, sem dispensar a alternativa legal.',[
'Desconsidera a segunda condição expressa da ressalva constitucional.',
'A proteção da convicção não afasta a prestação alternativa legalmente fixada.',
'O inciso menciona convicção filosófica, além de crença religiosa e convicção política.',
'A alternativa relevante é fixada em lei; não depende da criação individual descrita.'
]);
add(103,'CF, art. 5º, XII',
'Uma autoridade administrativa deseja interceptar, em tempo real e por terceiro, conversas telefônicas de servidor para instruir exclusivamente processo disciplinar, sem investigação criminal nem instrução processual penal. Alega que a motivação administrativa bastaria. A Constituição:',[
'não autoriza a interceptação nessas condições: a exceção para comunicações telefônicas depende de ordem judicial e das finalidades criminais constitucionalmente previstas.',
'autoriza a interceptação mediante ordem da autoridade disciplinar, desde que limitada ao horário de trabalho do servidor.',
'autoriza a interceptação após comunicação ao juiz, pois a reserva judicial exige ciência e não decisão prévia fundamentada.',
'autoriza a interceptação por decisão judicial para qualquer processo, bastando a relevância administrativa da informação.',
'autoriza a interceptação com aprovação da corregedoria, porque o vínculo funcional reduz o sigilo das comunicações sobre o trabalho.'
], 'O art. 5º, XII, condiciona a exceção relativa a comunicações telefônicas à ordem judicial, nas hipóteses e forma legais, para investigação criminal ou instrução processual penal. O caso trata de interceptação por terceiro em tempo real exclusivamente disciplinar; não se confunde com gravação por interlocutor nem com compartilhamento de prova criminal licitamente obtida.',[
'Ordem disciplinar e horário de trabalho não substituem a reserva judicial e a finalidade constitucional.',
'Ciência ao juiz não equivale à ordem judicial exigida.',
'A finalidade criminal expressamente prevista não é substituída por relevância administrativa genérica.',
'O vínculo funcional não afasta os requisitos constitucionais da interceptação descrita.'
]);
add(106,'CF, art. 5º, XXXVII e LIII',
'Após um fato de grande repercussão, propõe-se instituir órgão julgador destinado especificamente a processar os envolvidos naquele episódio, fora das regras gerais de competência. O parecer distingue a proposta da existência de varas especializadas organizadas por critérios gerais. Essa distinção é correta porque:',[
'a criação de tribunal de exceção para o episódio afronta a garantia constitucional, ao passo que especialização por regras gerais não configura, por si, tribunal de exceção.',
'a especialização por matéria também constitui tribunal de exceção, pois a Constituição exige competência idêntica para todos os órgãos jurisdicionais.',
'o órgão destinado ao episódio se legitima se oferecer recurso, pois a possibilidade recursal substitui a garantia de autoridade competente.',
'a repercussão social permite afastar as regras gerais, desde que a composição do órgão seja definida depois de conhecidos os acusados.',
'a criação de órgão para o episódio depende de aprovação popular, que converte sua competência excepcional em competência constitucional ordinária.'
], 'Os incisos XXXVII e LIII vedam tribunal de exceção e asseguram processamento e julgamento pela autoridade competente. O problema é o órgão casuístico para pessoas ou episódio determinados, fora das regras gerais. Especialização institucional por critérios gerais não equivale, por si, a essa criação ad hoc.',[
'A Constituição não proíbe especialização jurisdicional por critérios gerais.',
'Recurso não supre a violação da garantia de juiz natural e da vedação ao tribunal de exceção.',
'Repercussão social e conhecimento prévio dos acusados não legitimam a criação casuística.',
'Aprovação popular não afasta as garantias constitucionais que limitam a organização do julgamento.'
]);
add(109,'CF, art. 5º, LXI e LXV',
'Uma pessoa é presa fora de flagrante, sem ordem judicial escrita e fundamentada e sem se tratar de transgressão militar ou crime propriamente militar definidos em lei. Reconhecida a ilegalidade da prisão, a providência constitucional correspondente é:',[
'seu relaxamento imediato pela autoridade judiciária, por se tratar de prisão ilegal.',
'a concessão de liberdade provisória mediante fiança, como condição para sanar o vício de origem da prisão.',
'a conversão automática em prisão preventiva, para permitir apuração posterior da regularidade da captura.',
'a manutenção por prazo administrativo até a audiência, porque a ilegalidade inicial não admite correção judicial imediata.',
'a homologação da prisão mediante compromisso de comparecimento, que substitui a ordem judicial ausente no momento da captura.'
], 'A prisão descrita não se enquadra nas hipóteses do inciso LXI. Reconhecida sua ilegalidade, o inciso LXV determina relaxamento imediato pela autoridade judiciária. Isso não se confunde com liberdade provisória em prisão legal nem com conversão automática que pretendesse sanar a captura ilegal.',[
'Fiança e liberdade provisória não são condição para fazer cessar uma prisão reconhecidamente ilegal.',
'Não existe conversão automática apta a convalidar a ilegalidade descrita.',
'A Constituição determina relaxamento imediato, sem o prazo de retenção administrativa proposto.',
'Compromisso posterior não substitui o fundamento constitucional que faltou à captura.'
]);
add(110,'CF, art. 5º, LXII e LXIII',
'Uma pessoa presa indica amiga como destinatária da comunicação da prisão e pede assistência de advogado. A autoridade afirma que só pode comunicar a família e que o silêncio será permitido depois do primeiro depoimento. A orientação constitucional é:',[
'comunicar imediatamente a prisão e seu local ao juiz e à família ou pessoa indicada, informando os direitos, entre eles permanecer calado, e assegurando assistência de advogado.',
'comunicar imediatamente a prisão ao juiz, mas aguardar autorização familiar para informar a amiga indicada e para admitir assistência de advogado.',
'comunicar a pessoa indicada após o depoimento, pois o dever imediato se limita ao juiz e o silêncio depende de advertência feita em juízo.',
'comunicar a família mesmo contra a indicação apresentada, pois a Constituição não contempla destinatário diverso escolhido pela pessoa presa.',
'assegurar assistência de advogado após o primeiro depoimento e comunicar o local da prisão quando a autoridade concluir a identificação civil.'
], 'O inciso LXII assegura comunicação imediata ao juiz e à família ou pessoa indicada. O inciso LXIII exige informação sobre direitos, entre eles permanecer calado, assegurando assistência da família e de advogado. O direito ao silêncio e a assistência não ficam adiados para depois do primeiro depoimento.',[
'A indicação de pessoa e a assistência de advogado não dependem da autorização familiar proposta.',
'A comunicação ao destinatário e o direito ao silêncio não são postergados para depois do depoimento.',
'O inciso LXII prevê expressamente a pessoa indicada como alternativa à família.',
'O primeiro depoimento e a conclusão da identificação não autorizam adiar essas garantias.'
]);
add(112,'CF, art. 5º, LXXIII',
'Um brasileiro naturalizado, regularmente inscrito como eleitor, pretende ajuizar ação popular contra ato lesivo à moralidade administrativa. O ato não lhe causa dano patrimonial pessoal. A análise de legitimidade deve reconhecer que:',[
'a condição de cidadão eleitor permite a ação, sem reserva a brasileiros natos nem exigência de dano patrimonial pessoal.',
'a naturalização impede a ação, pois a fiscalização popular da moralidade é função constitucional reservada ao brasileiro nato.',
'o alistamento eleitoral é insuficiente, porque a legitimidade depende de demonstrar lesão patrimonial individual produzida pelo ato.',
'a legitimidade cabe à pessoa jurídica à qual o eleitor se vincule, pois a moralidade é interesse coletivo e não pode ser tutelada por autor individual.',
'a legitimidade depende de mandato parlamentar, pois o ajuizamento por cidadão sem função eletiva só é admitido para tutela ambiental.'
], 'O art. 5º, LXXIII, legitima qualquer cidadão para ação popular destinada a anular ato lesivo, entre outros bens, à moralidade administrativa. Não reserva o instrumento ao nato nem exige dano pessoal. Aqui o foco é a titularidade: não se confunde cidadão eleitor com pessoa jurídica ou parlamentar.',[
'A Constituição não estabelece reserva de nacionalidade originária para a ação popular.',
'O dano patrimonial pessoal não é requisito de legitimidade para essa tutela.',
'A ação popular tem legitimidade do cidadão, não da pessoa jurídica em seu lugar.',
'Mandato parlamentar não é condição constitucional para o cidadão ajuizar a ação.'
]);
add(114,'CF, art. 5º, § 3º',
'Um tratado sobre direitos humanos é submetido ao Congresso pelo rito que lhe pode conferir equivalência às emendas constitucionais. Qual procedimento de aprovação parlamentar corresponde ao art. 5º, § 3º?',[
'Dois turnos em cada Casa do Congresso, com três quintos dos votos dos respectivos membros em cada votação.',
'Dois turnos em sessão conjunta do Congresso, com três quintos dos parlamentares presentes em cada votação.',
'Um turno em cada Casa do Congresso, com dois terços dos votos dos respectivos membros em cada votação.',
'Dois turnos na Câmara e um no Senado, com maioria absoluta dos respectivos membros em cada votação.',
'Um turno em sessão conjunta do Congresso, com maioria absoluta dos membros da Câmara e do Senado.'
], 'O art. 5º, § 3º, exige aprovação, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros. As dimensões Casa, turnos e base do quórum são cumulativas: sessão conjunta ou percentual dos presentes não reproduzem o rito.',[
'Troca a aprovação em cada Casa por sessão conjunta e a base dos membros pela dos presentes.',
'Altera tanto o número de turnos quanto o quórum previsto.',
'O Senado também deve deliberar em dois turnos, e o quórum é de três quintos.',
'Sessão conjunta, turno único e maioria absoluta não atendem ao § 3º.'
]);
add(115,'CF, art. 6º, caput, e art. 5º',
'Na organização de um material de estudo, quatro direitos são distribuídos entre o rol expresso de direitos sociais do art. 6º e garantias individuais do art. 5º. Qual par contém dois direitos expressamente enumerados no caput do art. 6º?',[
'Alimentação e transporte.',
'Proteção de dados pessoais e moradia.',
'Direito de resposta e educação.',
'Sigilo das comunicações e saúde.',
'Acesso à informação e trabalho.'
], 'Alimentação e transporte figuram expressamente no caput do art. 6º, entre os direitos sociais. As demais opções combinam um direito desse rol com garantias do art. 5º. A classificação textual não nega as relações práticas entre direitos individuais e políticas sociais.',[
'Moradia consta do art. 6º, mas proteção de dados pessoais está no art. 5º, LXXIX.',
'Educação consta do art. 6º, mas direito de resposta está no art. 5º, V.',
'Saúde consta do art. 6º, mas sigilo das comunicações está no art. 5º, XII.',
'Trabalho consta do art. 6º, mas acesso à informação é tratado no art. 5º, XXXIII.'
]);
add(116,'CF, art. 7º, I, II e III',
'Uma nota técnica confunde a proteção da relação de emprego contra despedida arbitrária ou sem justa causa com seguro-desemprego e FGTS. Quanto à redação do art. 7º, I, a proteção contra a despedida é prevista:',[
'nos termos de lei complementar, que preverá indenização compensatória, entre outros direitos, sem se confundir com os incisos sobre seguro-desemprego e FGTS.',
'nos termos de lei ordinária, que substituirá o FGTS por estabilidade definitiva após três anos de vínculo com o empregador.',
'por concessão automática de seguro-desemprego em qualquer desligamento, inclusive pedido voluntário de demissão pelo empregado.',
'por decisão individual do empregador, que pode escolher entre respeitar a proteção ou recolher o FGTS durante o contrato.',
'por estabilidade idêntica à do servidor efetivo, adquirida por avaliação especial após três anos de exercício no emprego privado.'
], 'O art. 7º, I, protege a relação de emprego contra despedida arbitrária ou sem justa causa nos termos de lei complementar, que preverá indenização compensatória, dentre outros direitos. Seguro-desemprego e FGTS figuram nos incisos II e III. A norma não institui estabilidade geral no emprego privado igual à do art. 41.',[
'Troca a espécie normativa e cria estabilidade definitiva não estabelecida no inciso I.',
'O seguro-desemprego tem hipótese constitucional própria de desemprego involuntário e não define a proteção do inciso I.',
'O recolhimento de FGTS não autoriza o empregador a escolher afastar a proteção constitucional.',
'Transfere para o emprego privado o regime de estabilidade de servidor efetivo do art. 41.'
]);

const originalPlan=fs.existsSync('relatorios/Plano_Constitucional_Ajustes_2026-12-10.json')
 ?JSON.parse(fs.readFileSync('relatorios/Plano_Constitucional_Ajustes_2026-12-10.json'))
 :JSON.parse(fs.readFileSync('relatorios/Plano_Retoques_Restantes_2026-12-04.json')).subjects.find(s=>s.subjectId==='direito-constitucional');
const expected=originalPlan.lots[0].items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Manifesto diferente das 50 questões previstas');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-constitucional').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const before=previous.get(r.n);if(!before)throw Error('Número ausente '+r.n);return{question:{...before,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'constitucional-ajustes-20261210-l1'},decision:'replace',legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=7&&n<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Não foi possível balancear o gabarito');
const sources=[
 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm',
 'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4555912&numeroProcesso=806339&numeroTema=855',
 'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4144344&numeroTema=612',
 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1184'
];
fs.writeFileSync('dist/assets/constitucional-ajustes-lote1.js','// Direito Constitucional: 50 questões revisadas; IDs e números preservados.\nexport const constitucionalAjustesLote1 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Constitucional_Ajustes_Lote_1_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'b109a23',count:50,scope:'Primeiro lote dos dois previstos: 50 substituições completas. Não é encerramento dos 250 itens.',method:'Resolução jurídica individual, condições constitucionais explícitas, confronto das cinco alternativas e quatro razões específicas de erro por questão. Mistura de casos e distinções textuais do edital; alternativas sem preenchimento automático. Revisão de redação e pistas de extensão após autoria.',sources,normativeCutoff:'2026-12-10',updatedForEC142:[50,80,100],items},null,2)+'\n');
const planPath='relatorios/Plano_Constitucional_Ajustes_2026-12-10.json';
if(!fs.existsSync(planPath))fs.writeFileSync(planPath,JSON.stringify({date:'2026-12-10',baseline:'b109a23',sourcePlan:'Plano_Retoques_Restantes_2026-12-04.json',subjectId:originalPlan.subjectId,total:250,selected:91,preserveProvisionally:159,lots:originalPlan.lots,notes:'Triagem é seleção para leitura, não diagnóstico automático de erro. A auditoria dos itens provisoriamente preservados deve ser documentada separadamente. Alterações normativas detectadas fora dos lotes devem ser registradas por ID.'},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
