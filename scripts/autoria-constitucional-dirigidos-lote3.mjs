import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,basis,stem,options,explanation,reasons)=>rows.push({n,basis,stem,options,explanation,reasons});
add(14,'CF, art. 5º, LXIX e LXXI',
'Um servidor questiona ato de autoridade que lhe negou vantagem prevista em norma já regulamentada. Os fatos relevantes são incontroversos e demonstrados por documentos; não há questão de locomoção nem acesso a dados pessoais. Ao comparar mandado de segurança e de injunção, a análise adequada é:',[
'o mandado de segurança é, em tese, adequado; não se confunde aplicação ilegal de norma existente com omissão regulamentadora que inviabilize o direito.',
'o mandado de injunção é adequado porque toda negativa administrativa equivale a ausência de norma regulamentadora.',
'o mandado de segurança depende de prévia declaração judicial de omissão, mesmo quando os fatos estão provados documentalmente.',
'o mandado de injunção substitui o de segurança quando a autoridade interpreta a norma de forma desfavorável ao servidor.',
'os dois instrumentos são intercambiáveis nesse caso, pois a existência de documentos elimina a diferença entre seus objetos.'
], 'A controvérsia é aplicação de norma existente a fatos documentalmente demonstrados, campo em tese do mandado de segurança, observados seus requisitos. A injunção enfrenta falta de regulamentação que inviabiliza direito ou prerrogativa constitucional. Negativa ou interpretação ilegal não equivale, por si, a essa omissão.',[
'Negar administrativamente uma vantagem não significa faltar norma regulamentadora.',
'A omissão regulamentadora não é pressuposto do mandado de segurança.',
'Discordância interpretativa não transforma o objeto da segurança em injunção.',
'A prova documental não elimina a diferença constitucional entre os remédios.'
]);
add(15,'CF, art. 5º, LXXII; Lei 9.507/1997, arts. 7º e 8º',
'Após recusa administrativa documentada, uma pessoa quer conhecer as informações sobre si mantidas em banco governamental e retificar dado pessoal incorreto. Não pretende obter relatório genérico de gastos. Considerando o objeto da pretensão:',[
'o habeas data é vocacionado ao conhecimento e à retificação de dados do próprio impetrante, sem se confundir com acesso genérico à informação pública.',
'o habeas data só serve para retificação, devendo o conhecimento dos dados pessoais ser buscado por mandado de injunção.',
'o caráter governamental do banco desloca a pretensão para ação popular, ainda que não haja alegação de ato lesivo ao patrimônio público.',
'o habeas data destina-se ao relatório genérico de gastos, enquanto o conhecimento de dados pessoais fica fora de seu objeto.',
'o conhecimento dos dados é admitido por habeas data, mas a retificação exige ação popular por envolver alteração de registro estatal.'
], 'O art. 5º, LXXII, contempla conhecimento de informações relativas ao impetrante em registros governamentais ou de caráter público e retificação de dados. A Lei 9.507 disciplina o procedimento. A recusa documentada afasta a ausência de pretensão resistida; o objeto pessoal distingue o caso de pedido genérico de transparência.',[
'O conhecimento de informações pessoais é expressamente abrangido pelo habeas data.',
'Ser banco governamental não converte o pedido individual em ação popular.',
'Inverte o objeto pessoal do habeas data e o acesso genérico à informação pública.',
'A retificação também integra o objeto constitucional do habeas data.'
]);
add(16,'CF, art. 5º, LXXI; Lei 13.300/2016, art. 2º',
'Existe norma regulamentadora sobre uma prerrogativa de cidadania, mas sua disciplina é parcial e insuficiente para tornar viável o exercício da prerrogativa constitucional. Um parecer afasta a injunção pela mera existência formal de alguma regulamentação. À luz da Lei 13.300/2016:',[
'a existência formal não basta para afastá-la, pois a falta parcial de norma regulamentadora também pode fundamentar a injunção.',
'a existência de qualquer norma afasta a injunção, ficando a omissão parcial sujeita exclusivamente à revisão política do Legislativo.',
'a injunção depende de ausência integral de Constituição sobre a matéria, não de insuficiência de sua regulamentação.',
'a omissão parcial admite apenas injunção coletiva, ficando a modalidade individual restrita à falta total de regulamentação.',
'a injunção exige recusa expressa de regulamentar pela autoridade, não bastando a insuficiência material que inviabilize o exercício.'
], 'O art. 2º da Lei 13.300 admite falta total ou parcial de norma regulamentadora que inviabilize o exercício constitucionalmente protegido e considera parcial a regulamentação insuficiente. Portanto, norma formalmente existente não encerra a análise se a insuficiência ainda inviabiliza a prerrogativa indicada.',[
'A lei admite expressamente a falta parcial de regulamentação.',
'A injunção pressupõe direito ou prerrogativa constitucional cujo exercício esteja inviabilizado.',
'A lei não reserva a omissão parcial apenas à modalidade coletiva de injunção.',
'O art. 2º não exige recusa expressa: a insuficiência regulamentadora inviabilizante pode caracterizar a omissão.'
]);
add(22,'CF, art. 14, § 3º, VI, b e c',
'Uma brasileira de vinte e oito anos atende às demais condições constitucionais e legais de candidatura. Examina-se sua idade, já completada nas datas relevantes, para disputar os cargos de Deputada Federal e Governadora. Pelo critério etário constitucional:',[
'pode disputar Deputada Federal, cujo mínimo é vinte e um anos, mas ainda não Governadora, cujo mínimo é trinta anos.',
'pode disputar ambos, pois o mínimo de vinte e cinco anos se aplica aos dois cargos.',
'pode disputar Governadora, mas não Deputada Federal, cujo mínimo é trinta anos.',
'não pode disputar nenhum dos dois, pois ambos exigem trinta e cinco anos.',
'pode disputar ambos, pois o mínimo de dezoito anos para o alistamento obrigatório define a idade de qualquer candidatura.'
], 'O art. 14, § 3º, VI, distingue idades mínimas por cargo: vinte e um anos para Deputado Federal e trinta para Governador e Vice-Governador. Aos vinte e oito, e preenchidos os demais requisitos como informado, apenas o primeiro desses dois cargos supera o exame etário.',[
'O texto não estabelece mínimo comum de vinte e cinco anos para esses cargos.',
'Inverte a posição das candidaturas e atribui idade errada à Câmara.',
'Trinta e cinco anos é exigência de outros cargos, como Presidente e Senador.',
'Idade para obrigatoriedade eleitoral não substitui os mínimos de elegibilidade.'
]);
add(23,'CF, art. 18, caput e § 2º',
'Uma proposta afirma que Território Federal e Município são entes federativos autônomos da mesma categoria, porque ambos podem ter administração própria. Ao revisar a organização político-administrativa constitucional, o parecer deve distinguir que:',[
'Municípios integram o rol de entes autônomos do art. 18; Territórios Federais integram a União, sem receber essa condição pela existência de administração própria.',
'Territórios integram o rol de entes autônomos; Municípios integram administrativamente os Estados, sem autonomia política constitucional.',
'ambos são entes autônomos, e sua personalidade administrativa é suficiente para lhes atribuir soberania territorial.',
'ambos integram a União, pois apenas Estados e Distrito Federal possuem autonomia na organização federativa.',
'a autonomia de cada um depende de delegação anual de competências pela União, por serem unidades territoriais locais.'
], 'O art. 18 enumera União, Estados, Distrito Federal e Municípios como autônomos, nos termos constitucionais. Seu § 2º estabelece que Territórios Federais integram a União. Administração própria não basta para converter unidade territorial ou administrativa em ente federativo autônomo.',[
'Inverte a posição constitucional de Municípios e Territórios.',
'Personalidade administrativa não é título de soberania, e Territórios não entram no rol do caput.',
'Municípios são entes autônomos e não se confundem com unidades integrantes da União.',
'Autonomia federativa não decorre de delegação anual de competências.'
]);
add(24,'CF, art. 30, I e II',
'Lei municipal disciplina aspectos de serviço predominantemente local e complementa normas federais e estaduais aplicáveis, sem contrariá-las. Um parecer exige autorização legislativa federal individual para qualquer suplementação municipal. Considerando o art. 30:',[
'o interesse local e a suplementação no que couber decorrem da Constituição, sem a autorização individual generalizada proposta.',
'a suplementação municipal só existe após autorização por lei complementar federal, como ocorre com questões específicas do art. 22.',
'a existência de norma federal retira a competência municipal sobre qualquer aspecto local do serviço disciplinado.',
'a suplementação permite substituir a lei federal por opção municipal, mesmo sem particularidade local que fundamente a disciplina.',
'a competência municipal limita-se à execução administrativa, pois legislar suplementarmente é atribuição privativa dos Estados.'
], 'Os incisos I e II do art. 30 atribuem ao Município legislar sobre interesse local e suplementar legislação federal e estadual no que couber. A competência não deriva de autorização individual da União. A suplementação exige respeitar a repartição e as normas válidas, não autoriza substituição arbitrária.',[
'Confunde a competência municipal do art. 30 com a autorização aos Estados do art. 22.',
'Lei federal não elimina automaticamente todo espaço de disciplina local compatível.',
'Suplementar não significa afastar livremente a disciplina federal por preferência local.',
'O art. 30, II, contempla expressamente a atividade legislativa suplementar municipal.'
]);
add(27,'CF, art. 5º, LVII e LXI',
'Uma pessoa responde a processo penal sem condenação definitiva. O juiz decreta prisão cautelar mediante decisão fundamentada em requisitos legais concretos, sem apresentá-la como execução antecipada de pena. A garantia de presunção de inocência:',[
'exige distinguir cautela legalmente fundamentada de afirmação antecipada de culpa, não tornando toda prisão anterior ao trânsito em julgado inconstitucional.',
'impede qualquer prisão antes do trânsito em julgado, ainda que a medida tenha natureza cautelar e pressupostos legais demonstrados.',
'deixa de proteger a pessoa após o recebimento da denúncia, que substitui o trânsito em julgado como marco constitucional de culpa.',
'permite a prisão pelo simples oferecimento da acusação, dispensada fundamentação cautelar quando houver indícios de autoria.',
'autoriza converter a cautela em pena definitiva sem novo julgamento, desde que a decisão inicial tenha descrito os requisitos legais.'
], 'O art. 5º, LVII, impede considerar culpado antes do trânsito em julgado. Isso não exclui prisão cautelar constitucional e legalmente fundamentada, que não pode funcionar como pena antecipada. A distinção depende da finalidade e dos pressupostos concretos, não da mera existência de acusação.',[
'Generaliza a presunção de inocência para proibir medidas cautelares admissíveis.',
'Recebimento da denúncia não altera o marco expresso do inciso LVII.',
'A acusação não dispensa os pressupostos e a fundamentação da medida cautelar.',
'Prisão cautelar não substitui julgamento nem se converte assim em pena definitiva.'
]);
add(28,'CF, art. 5º, IV e V',
'Uma pessoa divulga manifestação identificada sobre assunto público. Em eventual conflito com a honra de terceiro, sustenta que ter assinado o texto afasta qualquer direito de resposta ou indenização. O regime constitucional permite concluir que:',[
'a identificação atende à vedação do anonimato, mas não elimina resposta proporcional nem reparação por dano efetivamente caracterizado.',
'a identificação transfere ao terceiro o dever de obter licença administrativa antes de formular pedido de resposta.',
'a manifestação assinada afasta indenização, preservando apenas a possibilidade de resposta sem proporção com o agravo.',
'a vedação do anonimato exige aprovação prévia do conteúdo pelo ofendido, tornando a identificação insuficiente sem consentimento.',
'a assinatura afasta reparação quando a publicação não for feita por imprensa profissional, ainda que a ofensa e o dano sejam demonstrados.'
], 'A livre manifestação do pensamento convive com a vedação do anonimato, no inciso IV, e com resposta proporcional e indenização pelos danos previstos no inciso V. Identificação permite atribuição de responsabilidade; não é imunidade material nem autorização para censura prévia.',[
'O direito de resposta não depende de licença administrativa prévia do terceiro.',
'Não há exclusão de reparação por dano apenas porque a manifestação foi assinada.',
'Vedação ao anonimato não exige consentimento prévio do ofendido.',
'A proteção constitucional do inciso V não é restrita a ofensas da imprensa profissional.'
]);
add(29,'CF, art. 5º, VI e VII',
'Uma pessoa internada em estabelecimento civil coletivo solicita assistência religiosa. A direção recusa examinar o pedido por entender que a Constituição protege apenas o culto fora das instituições e que a internação elimina a garantia. Considerando os incisos VI e VII:',[
'a internação não afasta a assistência religiosa constitucionalmente assegurada, nos termos da lei, além da proteção à liberdade de consciência e crença.',
'a assistência é assegurada somente em estabelecimentos militares, enquanto nas instituições civis depende de criação de direito por emenda.',
'a assistência substitui a liberdade de crença durante a internação, permitindo à direção definir qual religião será oferecida ao internado.',
'a proteção se limita ao local de culto externo, pois a expressão internação coletiva exclui acesso de assistência religiosa ao estabelecimento.',
'a assistência é garantia da instituição, permitindo à direção substituir a crença do internado pela orientação religiosa institucional.'
], 'O inciso VI protege consciência, crença, culto, locais e liturgias; o VII assegura, nos termos da lei, assistência religiosa nas entidades civis e militares de internação coletiva. A lei disciplina a prestação, mas a direção não pode negar a existência da garantia por ser estabelecimento civil ou haver internação.',[
'O inciso VII menciona expressamente entidades civis, além das militares.',
'Assistência não autoriza a direção a impor religião e suprimir liberdade de consciência.',
'Internação coletiva é precisamente o contexto protegido pelo inciso VII.',
'A garantia não é autorização para substituir a liberdade de consciência do internado por crença institucional.'
]);
add(30,'CF, art. 5º, X, XXXIII e LXXIX',
'Um órgão afirma que a inclusão do direito à proteção de dados pessoais tornou sigiloso todo documento que contenha nome de pessoa física, inclusive informação funcional de interesse público. Ao compatibilizar as garantias constitucionais, o parecer deve:',[
'afastar a equivalência automática entre dado pessoal e sigilo integral, examinando finalidade, proteção pertinente e acesso à informação pública.',
'aplicar sigilo integral a qualquer documento com nome, porque a proteção de dados revogou o acesso à informação de interesse coletivo.',
'permitir divulgação de qualquer dado mantido pelo Estado, porque o acesso à informação retira a proteção dos arquivos governamentais.',
'restringir o exame à existência de consentimento, pois o direito constitucional elimina todas as demais hipóteses legais de tratamento.',
'considerar sigilosos apenas documentos digitais, dispensando proteção de dados pessoais quando o arquivo tiver suporte físico.'
], 'O direito do inciso LXXIX é assegurado nos termos da lei e convive com intimidade e acesso à informação. Não transforma qualquer referência nominal em sigilo integral nem libera todo arquivo público. A solução exige delimitar conteúdo, finalidade e proteção aplicável, inclusive a dados não digitais.',[
'Proteção de dados não revoga a garantia constitucional de acesso à informação.',
'Guardar dados no Estado não elimina proteção de intimidade e dados pessoais.',
'O texto constitucional não reduz todo tratamento legítimo ao consentimento.',
'A inclusão de meios digitais não exclui os suportes físicos da proteção.'
]);
add(31,'CF, art. 6º, caput',
'Uma comissão organiza três conjuntos para um plano de direitos sociais: I — moradia, transporte e lazer; II — saúde, trabalho e alimentação; III — previdência social, proteção à maternidade e à infância e assistência aos desamparados. Pelo rol do art. 6º:',[
'os três conjuntos integram o rol constitucional, sem que a inclusão de um deles exclua a dos demais.',
'apenas I e II integram o rol, pois o conjunto III é reservado constitucionalmente aos direitos individuais.',
'apenas II e III integram o rol, pois transporte e lazer dependem de previsão em lei ordinária para se tornarem direitos sociais constitucionais.',
'apenas I e III integram o rol, pois alimentação e trabalho são classificados exclusivamente como princípios da ordem econômica.',
'apenas II integra o rol, pois o art. 6º não inclui moradia nem proteção à infância.'
], 'Todos os conjuntos contêm direitos expressos no art. 6º. A proteção constitucional abrange dimensões de vida material, trabalho, mobilidade e proteção social. A classificação no rol não dispensa o exame do regime de realização de cada direito e não deve ser reduzida à lista mais lembrada de saúde e educação.',[
'Previdência, maternidade, infância e assistência aos desamparados constam do art. 6º.',
'Transporte e lazer estão expressamente incluídos no rol constitucional.',
'Alimentação e trabalho integram o art. 6º, sem exclusividade na categoria proposta.',
'Moradia e proteção à infância também estão expressas no dispositivo.'
]);
add(34,'CF, art. 14, § 1º',
'Duas brasileiras alfabetizadas têm, nas datas relevantes, dezessete e sessenta e nove anos. Não incide outra hipótese constitucional especial. Para alistamento eleitoral e voto, a situação de cada uma é, respectivamente:',[
'facultativa e obrigatória, pois o limite etário de voto facultativo para idosos é superior a setenta anos.',
'obrigatória e facultativa, pois dezesseis anos inicia a obrigatoriedade e sessenta e cinco encerra essa condição.',
'facultativa e facultativa, pois menores de dezoito e maiores de sessenta e cinco têm o mesmo regime constitucional.',
'vedada e obrigatória, pois o alistamento só se inicia aos dezoito anos, embora o voto possa ser antecipado.',
'obrigatória e obrigatória, pois a faculdade antes dos dezoito depende de a eleitora também ser analfabeta.'
], 'O art. 14, § 1º, torna facultativos alistamento e voto para maiores de dezesseis e menores de dezoito, analfabetos e maiores de setenta anos. Aos sessenta e nove anos, alfabetizada e sem outra hipótese especial, incide a obrigatoriedade. As categorias facultativas não precisam ser cumuladas.',[
'Dezesseis anos não inicia obrigatoriedade e sessenta e cinco não é o limite constitucional indicado.',
'O texto usa maiores de setenta anos, não maiores de sessenta e cinco.',
'É admitido alistamento aos dezesseis e dezessete anos, em regime facultativo.',
'A faculdade etária dos dezessete anos independe de analfabetismo.'
]);
add(35,'CF, art. 17, I a IV',
'Um partido sustenta que sua autonomia estatutária lhe permite definir caráter exclusivamente regional e substituir a prestação de contas à Justiça Eleitoral por auditoria privada. Ao confrontar a autonomia com os preceitos do art. 17, deve-se reconhecer que:',[
'autonomia não afasta o caráter nacional nem a prestação de contas à Justiça Eleitoral, que a auditoria privada não substitui.',
'a autonomia afasta o caráter nacional, mas mantém prestação de contas apenas quando o partido disputa eleição presidencial.',
'o caráter nacional pode ser dispensado por estatuto, desde que a auditoria privada seja aprovada pelo diretório regional.',
'a prestação de contas à Justiça Eleitoral é substituível por auditoria privada quando o partido não integrar o governo.',
'o caráter nacional dispensa prestação de contas, porque a exigência constitucional incide somente sobre associações locais.'
], 'O art. 17 assegura liberdade partidária com preceitos que incluem caráter nacional e prestação de contas à Justiça Eleitoral. Autonomia estatutária não derroga esses requisitos. Auditoria privada pode ter utilidade própria, mas não substitui a prestação constitucionalmente exigida.',[
'Os preceitos não se limitam ao partido que disputa eleição presidencial.',
'Estatuto e aprovação regional não dispensam o caráter nacional exigido.',
'Participar ou não do governo não elimina a prestação de contas eleitoral.',
'O caráter nacional e a prestação de contas são requisitos cumulativos, não alternativos.'
]);
add(37,'CF, arts. 23, II, e 24, XIV',
'Na política de proteção a pessoas com deficiência, um Município executa ações de garantia e proteção, enquanto o Estado edita legislação sobre proteção e integração social. Um parecer trata ambas as medidas como legislação concorrente e exclui a atuação municipal. O erro é:',[
'confundir execução material comum com repartição legislativa; a proteção e garantia também integram competência comum dos Municípios.',
'admitir execução municipal, pois proteção a pessoas com deficiência é atribuição material exclusiva dos Estados.',
'admitir legislação estadual, pois a matéria constitui competência legislativa privativa da União, sem espaço concorrente.',
'separar execução e legislação, pois a competência comum exige que todos os entes editem conjuntamente uma única lei.',
'atribuir execução ao Município antes de autorização individual da União por lei complementar para questões específicas.'
], 'O art. 23, II, atribui competência comum para proteção e garantia das pessoas com deficiência, inclusive aos Municípios. O art. 24, XIV, trata de legislação concorrente sobre proteção e integração social. Os regimes convivem e não permitem excluir a ação municipal confundindo execução com legislação.',[
'A proteção material não é exclusiva estadual: integra o rol comum.',
'O art. 24, XIV, contempla a matéria na competência legislativa concorrente.',
'Competência material comum não exige uma única lei conjunta de todos os entes.',
'A ação municipal comum decorre diretamente da Constituição, sem a autorização específica do art. 22.'
]);
add(39,'CF, art. 32, caput e § 1º',
'Na revisão de normas locais, um parecer recomenda que o Distrito Federal solicite à União delegação para legislar sobre temas municipais, porque já exerce competências estaduais. Examinando diretamente o art. 32:',[
'a solicitação não é necessária por esse fundamento, pois o DF recebe constitucionalmente competências legislativas reservadas a Estados e Municípios.',
'a solicitação é necessária, pois o DF só recebe competências estaduais e deve delegar seus temas locais aos Estados vizinhos.',
'a solicitação deve ser dirigida à Câmara Municipal do Distrito Federal, órgão constitucionalmente incumbido de sua legislação local.',
'o DF deve primeiro dividir-se em Municípios, para que as respectivas câmaras assumam os temas de interesse local.',
'as competências municipais são exercidas pelo Congresso em nome do DF, enquanto a Câmara Legislativa exerce apenas controle administrativo.'
], 'O art. 32, § 1º, atribui ao Distrito Federal competências legislativas reservadas aos Estados e aos Municípios. O caput veda sua divisão em Municípios e prevê lei orgânica. Essa combinação não exige delegação federal geral para a dimensão municipal de sua legislação.',[
'A dimensão municipal também é atribuída ao DF, e não depende de Estados vizinhos.',
'O órgão legislativo distrital é a Câmara Legislativa, não uma Câmara Municipal do DF.',
'A Constituição veda a divisão do DF em Municípios.',
'A Câmara Legislativa possui função legislativa; não se restringe ao controle administrativo.'
]);
add(41,'CF, art. 30, V',
'Um Município delega por concessão a operação do transporte coletivo de interesse local. A empresa afirma que a delegação retira do Município a responsabilidade de organizar o serviço, enquanto a oposição sustenta que o caráter essencial impede qualquer concessão. O art. 30, V, indica que:',[
'a prestação pode ocorrer por concessão, mas delegar a execução não retira a competência municipal de organização do serviço.',
'o caráter essencial exige prestação direta, tornando a concessão inconstitucional mesmo com observância da legislação.',
'a concessão transfere à empresa a competência federativa, ficando a organização do serviço fora da esfera municipal.',
'a delegação torna o serviço estadual, porque o Município conserva apenas competência sobre transporte prestado diretamente.',
'a essencialidade exige transferir a organização à União, permanecendo o Município responsável apenas pelas tarifas locais.'
], 'O art. 30, V, prevê organização e prestação municipal de serviços de interesse local, diretamente ou por concessão ou permissão, incluindo o transporte coletivo essencial. Delegação da operação não significa transferência da competência federativa nem a essencialidade proíbe as formas indiretas admitidas.',[
'O dispositivo admite concessão e permissão para o serviço que qualifica como essencial.',
'A execução concedida não converte a empresa em titular de competência federativa.',
'A forma indireta não torna o serviço estadual por si só.',
'O art. 30 não desloca à União a organização do transporte local por sua essencialidade.'
]);
add(43,'CF, art. 37, XVI, b; EC 138/2025',
'Professora ocupante de cargo público pretende acumular um segundo cargo administrativo não técnico nem científico. Há compatibilidade de horários, e o caso não apresenta impedimento além da natureza do segundo cargo. Considerando a alínea b vigente após a EC 138/2025:',[
'a ausência de natureza técnica ou científica não impede por si a acumulação, pois a norma passou a admitir professor com outro cargo de qualquer natureza.',
'a acumulação permanece vedada, pois a emenda ampliou a regra apenas para professor que também possua profissão de saúde regulamentada.',
'a acumulação depende de transformar o segundo cargo em técnico ou científico, pois a emenda alterou apenas os limites de jornada.',
'a acumulação é admitida somente se os dois cargos pertencerem ao mesmo ente federativo, requisito novo da emenda.',
'a acumulação depende de renúncia integral à remuneração do segundo cargo, pois qualquer natureza se refere apenas a exercício gratuito.'
], 'A EC 138/2025 modificou o art. 37, XVI, b, para admitir um cargo de professor com outro de qualquer natureza, mantendo compatibilidade de horários e o regime constitucional do teto. O impedimento baseado apenas em o segundo cargo não ser técnico ou científico deixou de corresponder à redação vigente.',[
'A ampliação não se restringe à associação com profissão de saúde.',
'A mudança alcançou a natureza do segundo cargo, não apenas jornada.',
'O texto não cria exigência de que ambos os vínculos sejam do mesmo ente.',
'A exceção trata de acumulação remunerada, sem a renúncia geral descrita.'
]);
add(46,'CF, art. 41, § 1º, II',
'Servidor estável responde a processo administrativo regular, com imputação definida, produção de prova e ampla defesa. A autoridade conclui, motivadamente, pela aplicação legal de demissão. A defesa sustenta que a estabilidade exige, em qualquer caso, condenação judicial definitiva prévia. Pelo art. 41:',[
'o processo administrativo com ampla defesa é hipótese constitucional própria de perda do cargo, sem a condenação judicial prévia geral alegada.',
'a estabilidade converte a decisão administrativa em simples recomendação, sendo sempre necessária sentença penal condenatória para demitir.',
'a perda administrativa só pode ocorrer antes de adquirida a estabilidade, ainda que a infração seja apurada depois em processo regular.',
'a sentença judicial é dispensada se a chefia substituir o processo por avaliação informal, pois a estabilidade protege apenas a remuneração.',
'o processo deve produzir proposta de extinção do cargo, porque a Constituição não admite demissão individual de servidor estável.'
], 'O art. 41, § 1º, diferencia hipóteses de perda: sentença judicial transitada em julgado, processo administrativo com ampla defesa e avaliação periódica nas condições constitucionais. O caso apresenta a via administrativa, cuja regularidade não depende genericamente de condenação judicial prévia.',[
'O inciso II prevê via administrativa própria, não recomendação subordinada a sentença penal.',
'A via do § 1º aplica-se justamente ao servidor estável.',
'Estabilidade não autoriza substituir ampla defesa por avaliação informal da chefia.',
'A Constituição admite perda individual por processo; não exige extinguir o cargo.'
]);
add(48,'CF, art. 144, caput e § 7º; EC 142/2026',
'Um plano de segurança pública concentra-se em ordem pública e proteção de pessoas e patrimônio. Outro parecer sustenta que a expressão responsabilidade de todos permite ao Estado abandonar a prestação e transferir sua obrigação constitucional à participação social. A leitura adequada é:',[
'a participação social convive com o dever estatal de segurança e não o substitui, observada a atuação dos órgãos constitucionalmente previstos.',
'a responsabilidade social transforma segurança em dever apenas privado quando a população organiza cooperação comunitária.',
'a proteção do patrimônio permite afastar a incolumidade das pessoas como finalidade do plano, desde que haja metas de eficiência.',
'o dever do Estado é afastado em Municípios com guarda própria, que passam a responder pela totalidade das funções de segurança.',
'a participação social dispensa a organização legal dos órgãos policiais, pois o caput substitui a exigência de competências definidas.'
], 'O caput do art. 144 define segurança como dever do Estado, direito e responsabilidade de todos e mantém suas finalidades de ordem pública e incolumidade de pessoas e patrimônio. Cooperação social não desonera o Estado nem substitui o regime constitucional e legal de organização dos órgãos.',[
'A responsabilidade de todos não elimina o dever estatal expresso.',
'As finalidades de proteção de pessoas e patrimônio convivem; eficiência não autoriza excluir a primeira.',
'Guarda municipal não absorve todas as funções constitucionalmente distribuídas.',
'Participação social não suprime a organização legal prevista no § 7º.'
]);
add(49,'CF, art. 144, § 1º, I, b; EC 142/2026',
'Uma organização criminosa pratica infrações de repercussão interestadual que exigem repressão uniforme. O parecer reconhece atuação da Polícia Federal, mas conclui que ela elimina as atribuições das polícias estaduais e do Ministério Público. Pela redação constitucional de 2026:',[
'o enquadramento pode justificar a apuração federal, mas o texto a prevê sem prejuízo das atribuições estaduais e do Ministério Público.',
'a repercussão interestadual transfere à PF toda atividade de persecução e afasta constitucionalmente o Ministério Público.',
'a atuação da PF depende de extinguir a investigação estadual, pois a Constituição proíbe qualquer convivência de atribuições nesse campo.',
'a Constituição atribui o caso à PRF, porque interestadual é sinônimo de infração cometida em rodovia federal.',
'a atuação federal é afastada pela ausência de dano patrimonial à União, mesmo preenchida a hipótese de repressão uniforme da alínea b.'
], 'O art. 144, § 1º, I, b, na redação da EC 142/2026, prevê apuração de infrações de repercussão interestadual ou internacional que exijam repressão uniforme, como as de organizações criminosas e milícias, sem prejuízo das atribuições das polícias estaduais e do MP. Essa hipótese não se reduz à existência de dano a bem federal.',[
'O dispositivo ressalva as atribuições do MP, em vez de afastá-las.',
'O texto não exige a eliminação da atuação estadual como condição da atribuição federal.',
'Repercussão interestadual não equivale a ocorrência em rodovia nem desloca a função à PRF.',
'A hipótese da alínea b não exige o dano patrimonial da alínea a.'
]);
add(51,'CF, arts. 1º, 3º e 4º',
'Uma lista de estudo deve conter apenas fundamentos expressos da República no art. 1º, sem misturá-los com objetivos ou princípios internacionais. Qual conjunto respeita essa classificação?',[
'Cidadania, dignidade da pessoa humana e pluralismo político.',
'Cidadania, desenvolvimento nacional e pluralismo político.',
'Dignidade da pessoa humana, defesa da paz e soberania.',
'Livre iniciativa, redução das desigualdades regionais e cidadania.',
'Pluralismo político, autodeterminação dos povos e valores sociais do trabalho.'
], 'Cidadania, dignidade e pluralismo constam do art. 1º. Desenvolvimento e redução de desigualdades são objetivos do art. 3º; defesa da paz e autodeterminação integram o art. 4º. Os distratores usam categorias constitucionais reais, mas misturam sua classificação.',[
'Desenvolvimento nacional é objetivo do art. 3º, não fundamento do art. 1º.',
'Defesa da paz é princípio de relações internacionais do art. 4º.',
'Redução de desigualdades regionais é objetivo do art. 3º.',
'Autodeterminação dos povos integra os princípios internacionais do art. 4º.'
]);
add(52,'CF, arts. 1º, parágrafo único, e 14; Lei 9.709/1998, art. 2º',
'Uma consulta popular é realizada antes da criação de ato legislativo relevante; em outro procedimento, a população é chamada depois da edição para ratificá-lo ou rejeitá-lo. Na distinção entre formas de participação direta, são, respectivamente:',[
'plebiscito e referendo, diferenciados pelo momento da consulta em relação ao ato.',
'referendo e plebiscito, pois o primeiro antecede a edição e o segundo a ratifica.',
'iniciativa popular e referendo, pois qualquer consulta prévia equivale à apresentação popular de projeto.',
'plebiscito e iniciativa popular, pois a rejeição posterior de ato substitui a apresentação de projeto.',
'referendo e iniciativa popular, pois ambos prescindem de consulta sobre a matéria do ato.'
], 'A soberania popular tem instrumentos diretos que não se confundem. O art. 2º da Lei 9.709/1998 diferencia plebiscito anterior ao ato e referendo posterior para ratificar ou rejeitar. Iniciativa popular é apresentação de projeto nos requisitos aplicáveis, não sinônimo de qualquer consulta.',[
'Inverte os momentos caracterizadores de plebiscito e referendo.',
'Consulta prévia não equivale à iniciativa de projeto de lei.',
'A manifestação posterior ratificadora ou rejeitadora é referendo, não iniciativa popular.',
'Os procedimentos descritos são consultas populares, não o par proposto.'
]);
add(57,'CF, art. 3º, IV',
'Um programa de atendimento exclui grupo de usuários em razão da origem, sem justificativa constitucional pertinente. O órgão sustenta que promover o bem de todos é objetivo apenas para políticas nacionais e não orienta a prestação local. À luz do art. 3º, IV:',[
'o objetivo de promoção do bem de todos sem preconceito de origem não se limita à escala nacional e deve orientar a atuação local.',
'o objetivo incide apenas sobre a União, cabendo ao Município escolher se adota a não discriminação como finalidade de seus serviços.',
'a vedação alcança apenas raça e sexo, pois a origem depende de inclusão em lei municipal para integrar o objetivo constitucional.',
'a exclusão torna-se compatível se constar de ato escrito, porque a formalização substitui a exigência de justificativa constitucional.',
'o objetivo se limita ao acesso a cargos eletivos, não alcançando serviços administrativos de atendimento ao público.'
], 'O art. 3º, IV, prevê promover o bem de todos sem preconceitos de origem e outras formas de discriminação. A condição de objetivo fundamental da República não o restringe a programas federais: a atuação local também deve observá-lo, sem que a mera forma escrita convalide a exclusão injustificada.',[
'A autonomia municipal não autoriza afastar o objetivo constitucional de não discriminação.',
'Origem é fator expressamente mencionado no inciso IV.',
'Formalização não substitui a validade constitucional do critério de exclusão.',
'O dispositivo não se limita à elegibilidade nem exclui serviços públicos de seu alcance.'
]);
add(59,'CF, art. 3º, III',
'Um estudo compara redução de desigualdade entre regiões e enfrentamento de pobreza dentro de cada região. O parecer afirma que cumprir a primeira finalidade dispensa examinar a segunda, pois o art. 3º só trata de desigualdades territoriais. A leitura correta é:',[
'o dispositivo abrange erradicação da pobreza e marginalização e redução de desigualdades sociais e regionais, sem restringir-se à comparação territorial.',
'o dispositivo limita-se à desigualdade regional, deixando a pobreza interna sem referência entre os objetivos fundamentais.',
'a desigualdade social só integra o objetivo quando todos os Municípios da região apresentam idêntico nível de renda.',
'a erradicação da pobreza substitui a redução das desigualdades regionais, que deixa de ser finalidade constitucional quando há política social.',
'a redução de desigualdades é fundamento do art. 1º e depende de opção do legislador para tornar-se objetivo do art. 3º.'
], 'O art. 3º, III, reúne erradicação da pobreza e marginalização e redução de desigualdades sociais e regionais. A dimensão territorial não esgota a social, e uma política não pode tratar a primeira como substituta constitucional automática da segunda. Trata-se de objetivo expresso, não dependente de mudança de classificação legislativa.',[
'Exclui pobreza e desigualdade social, ambas expressamente contempladas.',
'Não há exigência de renda municipal idêntica para incidência do objetivo.',
'As finalidades convivem no dispositivo, sem substituição automática.',
'A redução já consta do art. 3º, não depende dessa opção classificatória.'
]);
add(62,'CF, art. 12, I, b e c',
'Uma criança nasce no exterior, filha de pai brasileiro naturalizado que ali está a serviço da República Federativa do Brasil e de mãe estrangeira. Ao aplicar a hipótese da alínea b do art. 12, I, deve-se reconhecer que:',[
'a criança é brasileira nata, pois o serviço ao Brasil por qualquer dos pais brasileiros satisfaz a hipótese, sem exigir que o pai seja nato.',
'a criança é naturalizada, pois a nacionalidade originária do filho depende de ambos os pais serem brasileiros natos.',
'a criança só poderá ser nata após residir no Brasil e optar depois da maioridade, ainda que o pai esteja a serviço da República.',
'a criança depende de registro consular como requisito cumulativo do serviço ao Brasil previsto na alínea b.',
'a criança é estrangeira até a mãe adquirir nacionalidade brasileira, porque o serviço do pai naturalizado não produz efeito constitucional.'
], 'O art. 12, I, b, considera nato o nascido no exterior de pai brasileiro ou mãe brasileira, desde que qualquer deles esteja a serviço do Brasil. Não exige que o genitor seja brasileiro nato. Registro e opção pertencem à disciplina alternativa da alínea c e não são cumulativos nessa hipótese de serviço.',[
'A nacionalidade do filho nessa hipótese é originária e não exige dois genitores natos.',
'Importa exigências da alínea c para a hipótese autônoma da alínea b.',
'O registro não é requisito cumulativo do serviço ao Brasil na alínea b.',
'O serviço do pai brasileiro satisfaz a condição, sem exigir nacionalidade brasileira da mãe.'
]);
add(64,'CF, art. 5º, LI',
'O pedido de extradição de brasileiro naturalizado funda-se em comprovado envolvimento em tráfico ilícito de entorpecentes ocorrido depois da naturalização. A defesa invoca a exigência de anterioridade do crime comum. Ao examinar apenas a distinção constitucional entre as hipóteses:',[
'a exigência de crime comum anterior não é transportada para a hipótese específica de tráfico, que deve ser examinada nos termos da lei.',
'a anterioridade é requisito comum das duas hipóteses, impedindo exame de tráfico ocorrido após a naturalização.',
'o tráfico posterior só pode fundamentar o pedido se o naturalizado também perder previamente a nacionalidade por decisão administrativa.',
'a hipótese de tráfico exige condenação brasileira anterior à naturalização, independentemente da prova de envolvimento no exterior.',
'a naturalização torna inaplicável a exceção de tráfico, que a Constituição prevê somente para brasileiros natos.'
], 'O inciso LI distingue crime comum praticado antes da naturalização e comprovado envolvimento em tráfico ilícito, na forma da lei. A limitação temporal expressa da primeira hipótese não é repetida para a segunda. Isso não significa extradição automática: os demais pressupostos devem ser examinados no procedimento competente.',[
'Aplica ao tráfico uma exigência temporal que a Constituição formula para crime comum.',
'A exceção para naturalizado não exige a perda prévia de nacionalidade proposta.',
'O inciso não exige essa condenação brasileira anterior como condição da hipótese de tráfico.',
'A exceção está prevista para naturalizado e não permite extraditar o nato enquanto brasileiro.'
]);
add(65,'CF, arts. 5º, LI, e 12, § 4º; EC 131/2023',
'Uma brasileira nata adquire outra nacionalidade sem formular pedido de perda da brasileira nem incidir em outra hipótese constitucional de perda. Estado estrangeiro pede sua extradição por crime comum. Ao relacionar nacionalidade e extradição:',[
'a aquisição da outra nacionalidade não produz, por si, perda da brasileira; mantida a condição de nata, incide a vedação de extradição.',
'a aquisição da outra nacionalidade torna a brasileira naturalizada, submetendo-a à exceção de crime comum anterior à segunda nacionalidade.',
'a aquisição da outra nacionalidade extingue automaticamente a brasileira, dispensado examinar as hipóteses atuais do art. 12, § 4º.',
'a dupla nacionalidade afasta a vedação de extradição quando o Estado requerente também reconhecer a pessoa como sua nacional.',
'o crime comum permite extraditar brasileira nata se o pedido for acompanhado de compromisso de devolução após o julgamento.'
], 'Após a EC 131/2023, adquirir outra nacionalidade não é, por si só, causa constitucional de perda da brasileira. O caso afasta pedido ou outra hipótese de perda. Mantida a condição de brasileira nata, o art. 5º, LI, veda extradição; as exceções ali previstas dizem respeito ao naturalizado.',[
'Adquirir outra nacionalidade não converte nacionalidade brasileira originária em naturalização.',
'A perda automática pela mera aquisição não corresponde à redação atual do § 4º.',
'A dupla nacionalidade não cria essa exceção à vedação do inciso LI.',
'Compromisso de devolução não substitui a proteção constitucional da brasileira nata.'
]);
add(66,'CF, art. 12, §§ 2º e 3º',
'Lei ordinária reserva a brasileiros natos uma categoria de empregos públicos que não está abrangida por reserva constitucional. Justifica a distinção apenas pela conveniência de favorecer nacionalidade originária. Pelo art. 12, § 2º:',[
'a lei não pode criar essa distinção entre natos e naturalizados fora dos casos previstos na Constituição.',
'a lei pode fazê-lo se o emprego for federal, porque a igualdade entre natos e naturalizados se limita às esferas estadual e municipal.',
'a lei pode fazê-lo se aprovada por maioria absoluta, quórum suficiente para ampliar o rol constitucional de reservas a natos.',
'a distinção pode decorrer de ato administrativo posterior, ainda que a lei não possa fazê-la diretamente.',
'a distinção pode ser ampliada por lei ordinária quando o emprego envolver interesse público, independentemente de reserva constitucional específica.'
], 'O art. 12, § 2º, veda distinções legais entre natos e naturalizados salvo as previstas na própria Constituição. Não há autorização geral para ampliar por lei ordinária o rol de reservas, nem para contornar a vedação por ato administrativo, quórum ou critérios pessoais sem base constitucional.',[
'A vedação constitucional não se limita às esferas estadual e municipal.',
'Maioria absoluta não autoriza lei ordinária a ampliar reservas constitucionais.',
'Ato administrativo não pode realizar a distinção vedada à lei nesse caso.',
'A invocação genérica de interesse público não autoriza ampliar por lei a reserva constitucional a natos.'
]);
add(68,'CF, art. 12, § 1º',
'Uma portuguesa com residência permanente no Brasil invoca a regra constitucional de igualdade de direitos. O parecer afirma que a reciprocidade é irrelevante e que o reconhecimento da igualdade converte sua nacionalidade em brasileira nata. Qual leitura corrige o parecer?',[
'a Constituição exige reciprocidade em favor de brasileiros e ressalva seus próprios casos excepcionais; igualdade de direitos não equivale à aquisição de nacionalidade nata.',
'a residência permanente substitui a reciprocidade e produz nacionalidade brasileira nata após o reconhecimento da igualdade.',
'a reciprocidade é exigida para nacionalidade, mas não para os direitos da regra de igualdade prevista no § 1º.',
'a igualdade abrange cargos privativos de nato, porque as ressalvas constitucionais se limitam a direitos patrimoniais.',
'a igualdade transforma a portuguesa em naturalizada, sendo a reciprocidade dispensada quando houver residência permanente.'
], 'O art. 12, § 1º, condiciona a atribuição de direitos inerentes ao brasileiro à residência permanente e à reciprocidade em favor de brasileiros, ressalvados os casos constitucionais. Trata-se de igualdade de direitos nas condições aplicáveis, não conversão automática em brasileira nata ou naturalizada.',[
'Residência permanente não substitui a reciprocidade nem produz nacionalidade originária.',
'A reciprocidade é condição expressa dessa regra de direitos do § 1º.',
'As ressalvas não se limitam a patrimônio e não liberam cargos privativos de nato.',
'O estatuto de igualdade não se confunde com naturalização automática.'
]);
add(69,'CF, art. 12, § 3º, III e IV',
'Um brasileiro naturalizado pode, preenchidos os demais requisitos, exercer mandato de Senador. O partido pretende elegê-lo Presidente do Senado e argumenta que ter acesso ao mandato basta para qualquer função interna. Quanto à reserva de nacionalidade:',[
'o acesso ao mandato não elimina a reserva de brasileiro nato para Presidente do Senado, expressamente prevista na Constituição.',
'o acesso ao mandato afasta a reserva, porque a exigência de nato incide sobre a primeira eleição parlamentar e não sobre funções internas.',
'a Presidência do Senado admite naturalizado, enquanto a Constituição reserva a nato apenas a Presidência da Câmara entre as duas Casas.',
'a reserva pode ser afastada se o eleito renunciar antecipadamente a substituir o Presidente da República.',
'o Senado pode afastar a reserva por maioria absoluta, por se tratar de requisito disponível de sua autonomia regimental.'
], 'O art. 12, § 3º, reserva a brasileiros natos as Presidências da Câmara e do Senado, além dos demais cargos enumerados. Não há reserva geral a natos para o mandato de Senador; a aptidão para o mandato não remove a exigência específica de sua Presidência.',[
'A reserva incide sobre o cargo de Presidente do Senado, não é afastada pelo ingresso no mandato.',
'As Presidências de ambas as Casas estão no rol de cargos privativos de nato.',
'A exigência de nato para a Presidência do Senado não é dispensada pela renúncia a outra função constitucional.',
'Autonomia regimental não autoriza dispensar requisito constitucional expresso.'
]);
add(71,'CF, art. 14, § 1º',
'Duas pessoas brasileiras alfabetizadas, sem outra condição especial, têm vinte e cinco e setenta e um anos. A segunda exerce atividade profissional remunerada e a primeira está desempregada. Na definição constitucional de alistamento e voto:',[
'a primeira está no regime obrigatório e a segunda no facultativo; renda e atividade profissional não invertem essas categorias etárias.',
'a primeira está no regime facultativo e a segunda no obrigatório, porque a renda define a obrigação de participar.',
'ambas estão no regime obrigatório, pois exercer ou poder exercer atividade profissional mantém a obrigação após setenta anos.',
'ambas estão no regime facultativo, porque o desemprego dispensa a primeira e a idade dispensa a segunda.',
'a primeira não pode alistar-se enquanto desempregada, mas a segunda deve votar por exercer atividade remunerada.'
], 'O art. 14, § 1º, impõe obrigatoriedade aos maiores de dezoito, ressalvadas as hipóteses facultativas, entre elas maiores de setenta. Desemprego e exercício profissional não são os critérios constitucionais que alteram as categorias do caso. Assim, vinte e cinco implica obrigação e setenta e um permite faculdade.',[
'Renda não substitui os critérios constitucionais de obrigatoriedade e faculdade.',
'Trabalho remunerado não retira a faculdade constitucional de quem tem mais de setenta anos.',
'Desemprego não consta como hipótese de voto facultativo no dispositivo.',
'Não há requisito de emprego para alistamento nem obrigação por renda nessa idade.'
]);
add(72,'CF, art. 14, §§ 1º e 2º',
'Um conscrito de dezenove anos cumpre serviço militar obrigatório. Uma brasileira alfabetizada tem setenta e dois anos e não se enquadra em outra restrição. O parecer classifica ambos como eleitores de voto facultativo. A correção é:',[
'o conscrito não pode alistar-se durante o serviço obrigatório; a pessoa maior de setenta tem alistamento e voto facultativos.',
'o conscrito vota facultativamente e a pessoa maior de setenta não pode alistar-se, por ter ultrapassado a idade eleitoral.',
'ambos podem alistar-se facultativamente, sendo a vedação militar restrita aos oficiais de carreira.',
'ambos têm voto obrigatório se já possuírem cadastro eleitoral, porque a faculdade vale apenas para o primeiro alistamento.',
'o conscrito pode alistar-se se tiver dezoito anos, enquanto a faculdade por idade exige comprovar aposentadoria.'
], 'O art. 14, § 2º, veda alistamento dos conscritos durante o serviço militar obrigatório. Já o § 1º, II, prevê faculdade para maiores de setenta anos. Idade facultativa não é proibição de alistamento, e a vedação temporária do conscrito não é simples voto facultativo.',[
'Inverte faculdade e vedação; ultrapassar setenta não proíbe alistar-se.',
'A vedação descrita recai sobre conscritos no serviço obrigatório, não sobre oficiais como categoria genérica.',
'O cadastro prévio não elimina as categorias constitucionais aplicáveis.',
'A maioridade não afasta a condição de conscrito, e aposentadoria não é requisito da faculdade etária.'
]);
add(74,'CF, art. 14, § 3º',
'Uma pessoa atende à nacionalidade, ao alistamento e ao domicílio eleitoral exigidos, mas não tem filiação partidária nem se enquadra em situação especial. Sustenta que possuir título de eleitor basta para satisfazer todas as condições de elegibilidade. Pelo art. 14, § 3º:',[
'alistamento e filiação são condições distintas; o título não substitui a filiação partidária constitucionalmente exigida, na forma da lei.',
'alistamento produz filiação automática a partido, bastando a pessoa indicar legenda depois de eleita.',
'domicílio eleitoral substitui a filiação quando a candidatura se destina ao Município em que a pessoa vota.',
'a filiação é condição de alistamento, mas deixa de ser exigida depois da obtenção regular do título eleitoral.',
'o título elimina a exigência de idade mínima por cargo, tornando desnecessário examinar outras condições constitucionais.'
], 'O § 3º enumera separadamente nacionalidade, direitos políticos, alistamento, domicílio eleitoral, filiação e idade mínima. Título de eleitor não comprova automaticamente todos esses requisitos nem substitui filiação partidária. A questão afasta situações especiais e cobra a distinção constitucional entre condições.',[
'Alistamento não filia automaticamente a pessoa a uma legenda.',
'Domicílio e filiação são condições próprias, sem substituição por coincidência territorial.',
'A filiação não é requisito geral para alistar-se e não desaparece como condição de elegibilidade.',
'Alistamento não afasta mínimos etários constitucionais de candidatura.'
]);
add(75,'CF, art. 14, §§ 1º, II, a, e 4º',
'Um brasileiro analfabeto, regularmente alistado e com vinte e cinco anos, pretende candidatar-se a vereador. Alega que o exercício facultativo do voto já demonstra elegibilidade. Considerando apenas os dados apresentados:',[
'o alistamento é compatível com analfabetismo, mas não afasta a inelegibilidade constitucional dos analfabetos.',
'o alistamento torna elegível o candidato, porque a idade supera o mínimo exigido para vereador.',
'o voto facultativo exclui a inelegibilidade, pois quem pode escolher votar também pode escolher concorrer.',
'a inelegibilidade decorre da idade de vinte e cinco anos, pois vereador deve ter pelo menos trinta anos.',
'o analfabetismo impede o alistamento, de modo que o problema é a inexistência constitucional de qualquer voto facultativo nessa condição.'
], 'O art. 14 admite alistamento e voto facultativos dos analfabetos, mas o § 4º os torna inelegíveis. Portanto, capacidade eleitoral ativa e passiva não se confundem. A idade de vinte e cinco anos não é o impedimento à candidatura de vereador no caso.',[
'Superar a idade mínima não elimina outro impedimento constitucional de elegibilidade.',
'A faculdade de votar não implica ausência de inelegibilidade.',
'O mínimo de vereador é dezoito anos, não trinta.',
'A Constituição admite alistamento e voto do analfabeto em regime facultativo.'
]);
add(77,'CF, art. 17, II',
'Um partido aceita recursos financeiros de entidade estrangeira privada e se subordina a orientação política de governo estrangeiro. Afirma que a proibição do art. 17, II, trata apenas de dinheiro proveniente diretamente de governo estrangeiro. Qual análise corresponde ao texto?',[
'a leitura é restritiva indevidamente: o inciso veda recursos de entidade ou governo estrangeiros e subordinação a estes.',
'a leitura é correta quanto à entidade privada, ficando a subordinação permitida quando não houver dinheiro de governo estrangeiro.',
'a leitura é correta se os recursos forem publicados, porque transparência substitui a proibição de sua origem.',
'a leitura é incorreta apenas porque os recursos precisam de aprovação do Executivo brasileiro, que pode autorizar a subordinação.',
'a leitura é correta quando o estatuto partidário prever cooperação estrangeira, pois a autonomia afasta os preceitos do inciso II.'
], 'O art. 17, II, proíbe recebimento de recursos financeiros de entidade ou governo estrangeiros e subordinação a estes. A vedação não se limita a transferência direta de governo e não é afastada por publicidade, previsão estatutária ou licença administrativa.',[
'A origem privada estrangeira não é liberada pelo texto, nem a subordinação depende desse pagamento governamental.',
'Publicar o recebimento não torna lícita a origem constitucionalmente vedada.',
'O Executivo não recebe poder de dispensar a proibição do inciso.',
'Autonomia estatutária deve observar os preceitos constitucionais, não afastá-los.'
]);
add(78,'CF, arts. 14, III, e 61, § 2º',
'Uma proposta de iniciativa popular federal pretende usar assinaturas de um por cento do eleitorado nacional, mas concentradas em um só Estado. A comissão afirma que o percentual nacional basta. Examinando os requisitos constitucionais desse instrumento:',[
'falta observar a distribuição por pelo menos cinco Estados, com não menos de três décimos por cento dos eleitores de cada um deles.',
'o percentual nacional é suficiente, porque distribuição territorial é requisito apenas para criação de partido político.',
'a proposta deve distribuir as assinaturas por três Estados, com três décimos por cento dos eleitores de cada um deles.',
'a proposta deve distribuir as assinaturas por cinco Estados, com no mínimo um por cento dos eleitores de cada um deles.',
'a proposta deve distribuir as assinaturas por cinco Estados, com no mínimo um décimo por cento dos eleitores de cada um deles.'
], 'O art. 61, § 2º, exige para projeto de iniciativa popular federal pelo menos um por cento do eleitorado nacional, distribuído por pelo menos cinco Estados, com não menos de 0,3% dos eleitores de cada um. Percentual global e distribuição territorial são requisitos cumulativos; iniciativa não se confunde com referendo.',[
'A distribuição territorial também é requisito expresso dessa iniciativa popular.',
'O mínimo de distribuição é cinco Estados, não três.',
'O percentual por Estado é de 0,3%, não de 1%, que é o patamar nacional.',
'O percentual mínimo por Estado é de 0,3%, e não 0,1%.'
]);
add(79,'CF, art. 14, §§ 10 e 11',
'Após a diplomação, prepara-se ação de impugnação de mandato eletivo instruída com provas de corrupção. A minuta toma a posse como marco inicial do prazo e prevê divulgação pública irrestrita do processo. A revisão constitucional deve indicar:',[
'prazo de quinze dias a partir da diplomação e tramitação em segredo de justiça, com responsabilidade do autor se houver temeridade ou manifesta má-fé.',
'prazo de quinze dias a partir da posse e publicidade irrestrita, pois corrupção afasta o segredo constitucional.',
'prazo de trinta dias a partir da eleição e segredo de justiça apenas se o eleito concordar com a restrição.',
'prazo de quinze dias a partir da publicação do resultado e imunidade do autor por qualquer acusação, em razão do interesse público.',
'prazo de trinta dias a partir da diplomação e responsabilidade do autor pela simples improcedência, independentemente de temeridade.'
], 'O art. 14, § 10, prevê quinze dias contados da diplomação e fundamentos como abuso do poder econômico, corrupção ou fraude. O § 11 determina segredo de justiça e responsabilização do autor por ação temerária ou de manifesta má-fé. O interesse público não elimina esses parâmetros.',[
'Troca o marco inicial e afasta indevidamente o segredo de justiça.',
'Altera prazo e marco, além de condicionar sigilo à vontade do eleito.',
'O marco é diplomação, e o autor não possui imunidade por temeridade ou má-fé.',
'O prazo é quinze dias, e simples improcedência não equivale à temeridade ou manifesta má-fé.'
]);
add(81,'CF, arts. 1º, caput, e 18, caput',
'Um relatório atribui soberania a cada ente da organização político-administrativa e identifica autonomia como mera delegação hierárquica da União. Ao corrigir as duas noções, o parecer deve reconhecer que:',[
'União, Estados, DF e Municípios são autônomos nos termos da Constituição, enquanto a soberania é da República Federativa do Brasil.',
'a autonomia decorre de descentralização administrativa federal, podendo a União recolher as competências dos entes por lei ordinária.',
'Estados são soberanos, mas Municípios e DF têm apenas competências administrativas delegadas pelo Executivo federal.',
'a soberania é repartida entre União e Estados, enquanto a autonomia municipal é delegação estadual sem condição constitucional própria.',
'a autonomia existe apenas no Legislativo, ficando os Executivos estaduais e municipais subordinados administrativamente ao Presidente.'
], 'Autonomia constitucional de entes não é soberania nem delegação hierárquica anual. Os arts. 1º e 18 estruturam uma República soberana e entes autônomos nos limites da Constituição. Há repartição de competências e controles, sem a subordinação administrativa geral entre chefes de Executivo proposta.',[
'As competências constitucionais dos entes não são delegação administrativa recolhível por lei federal ordinária.',
'Estados não são soberanos e DF e Municípios também possuem autonomia federativa.',
'A soberania pertence à República e a autonomia municipal tem fundamento constitucional próprio.',
'A autonomia não se limita ao Legislativo e não cria a hierarquia executiva proposta.'
]);
add(82,'CF, art. 32, caput',
'Uma proposta distrital pretende transformar regiões administrativas do DF em Municípios autônomos mediante lei distrital aprovada por dois terços da Câmara Legislativa e plebiscito. Alega que quórum elevado e consulta tornam suficiente o procedimento. O obstáculo constitucional é:',[
'a vedação de dividir o DF em Municípios, que não é afastada pelos requisitos procedimentais propostos.',
'a falta de maioria simples, pois a Constituição exige esse quórum específico para criar Municípios no DF.',
'a ausência de lei complementar federal que, por si só, poderia afastar a vedação de divisão ao disciplinar a consulta.',
'a escolha de plebiscito, pois basta substituir a consulta por referendo para atender à criação municipal distrital.',
'a espécie normativa, pois decreto do governador, em vez de lei distrital, é o instrumento de criação municipal previsto.'
], 'O caput do art. 32 veda a divisão do Distrito Federal em Municípios. Não se trata de insuficiência de quórum ou de espécie de consulta que possa ser corrigida por rearranjo procedimental local. As regiões administrativas não se tornam Municípios por esse mecanismo.',[
'Não existe autorização constitucional que se complete com maioria simples para essa criação.',
'Lei complementar federal não pode, por si, afastar a vedação constitucional de divisão do DF.',
'Mudar de plebiscito para referendo não supera a vedação material.',
'Decreto não é alternativa para contornar a proibição de divisão do DF.'
]);
add(83,'CF, arts. 22, I, e 24, XI',
'Uma comissão compara normas sobre direito processual e sobre procedimentos em matéria processual. Ao classificar diretamente os incisos pertinentes dos arts. 22 e 24, deve reconhecer que:',[
'direito processual integra a competência legislativa privativa da União; procedimentos em matéria processual constam da competência concorrente.',
'ambos integram competência concorrente, cabendo aos Municípios editar normas gerais na ausência de lei estadual.',
'direito processual é concorrente, enquanto procedimentos em matéria processual são privativos da União.',
'ambos integram competência material comum, que dispensa distinguir normas gerais de atuação administrativa.',
'direito processual é residual estadual, enquanto procedimentos dependem de delegação administrativa de cada tribunal.'
], 'O art. 22, I, inclui direito processual na competência legislativa privativa da União. O art. 24, XI, enumera procedimentos em matéria processual na competência concorrente. A classificação textual não torna simples toda delimitação concreta, mas impede tratar as expressões como a mesma categoria constitucional.',[
'Direito processual está no art. 22, e Municípios não recebem esse papel de normas gerais do art. 24.',
'Inverte os regimes legislativos enunciados nos dispositivos.',
'Ambos os casos examinados são competências legislativas, não execução material comum.',
'A competência não é residual nem deriva de delegação administrativa judicial.'
]);
add(85,'CF, art. 24, §§ 1º e 2º',
'Em matéria legislativa concorrente, a União edita normas gerais. Um Estado quer elaborar disciplina suplementar compatível com elas, mas um parecer entende que a atuação federal esgotou automaticamente todo o espaço legislativo estadual. A Constituição estabelece que:',[
'a competência da União para normas gerais não exclui a competência suplementar dos Estados.',
'a lei federal de normas gerais extingue a competência estadual sobre toda questão da matéria.',
'a suplementação estadual depende de autorização por lei complementar federal para cada aspecto específico.',
'a competência estadual passa a ser meramente executiva depois da primeira lei federal sobre a matéria.',
'a suplementação só existe na ausência de norma geral federal, cessando mesmo para disposições estaduais compatíveis.'
], 'Os §§ 1º e 2º do art. 24 limitam a União às normas gerais e preservam a competência suplementar dos Estados. Suplementação compatível não é eliminada pela mera existência da lei federal. Não se confunde esse regime com autorização do art. 22 nem com a competência plena por ausência de normas gerais.',[
'Normas gerais não extinguem automaticamente a competência suplementar.',
'Importa a técnica autorizativa do art. 22 para hipótese própria do art. 24.',
'A existência da lei federal não converte toda competência estadual em mera execução.',
'A competência suplementar também opera quando há norma geral federal, observada compatibilidade.'
]);
add(86,'CF, art. 30, I e II; STF, Tema 145',
'Lei municipal ambiental atende interesse local e é harmônica com a disciplina dos demais entes. Contesta-se sua validade apenas porque já existem leis federal e estadual sobre o tema. Considerando a competência municipal e o Tema 145 do STF:',[
'a existência dessas leis não basta para invalidá-la: o Município pode legislar ambientalmente no limite do interesse local e em harmonia com a disciplina dos demais entes.',
'a existência de lei federal afasta toda competência municipal ambiental, mesmo quando o objeto possui peculiaridade local.',
'a competência municipal permite afastar a disciplina federal sempre que o gestor considerar a solução local mais conveniente.',
'a competência legislativa ambiental cabe ao Município apenas após convênio administrativo que transfira a titularidade estadual.',
'a competência municipal limita-se à fiscalização, pois a presença de interesse local não pode fundamentar legislação ambiental.'
], 'O Tema 145 reconhece competência municipal ambiental com União e Estado, no limite do interesse local e em harmonia com a disciplina dos demais entes, em conexão com o art. 30. A questão informa esses requisitos; a mera existência de leis superiores não determina invalidade, assim como autonomia não autoriza afastá-las livremente.',[
'A lei federal não exclui automaticamente o espaço local compatível reconhecido no precedente.',
'Conveniência local não autoriza contrariar livremente a disciplina dos demais entes.',
'A competência constitucional não depende da transferência de titularidade por convênio.',
'O precedente admite atividade legislativa local, e não apenas fiscalização administrativa.'
]);
add(89,'CF, art. 25, § 1º',
'Um Estado pretende exercer competência não enumerada expressamente em seu favor. O parecer rejeita a proposta apenas pela ausência de enumeração e não examina se a matéria foi atribuída a outro ente ou vedada ao Estado. No modelo constitucional:',[
'deve-se examinar a competência remanescente estadual e as vedações constitucionais, pois a ausência de enumeração favorável não resolve o caso por si.',
'a ausência de enumeração impede qualquer competência estadual, porque a Constituição utiliza lista fechada de tarefas dos Estados.',
'a ausência de enumeração permite exercer a competência mesmo quando ela foi expressamente reservada à União.',
'a competência remanescente limita-se a executar normas federais, sem abranger produção normativa estadual.',
'a competência remanescente pertence à União, cabendo ao Estado apenas delegação revogável por ato administrativo federal.'
], 'O art. 25, § 1º, reserva aos Estados competências que não lhes sejam vedadas pela Constituição. É preciso verificar a repartição e as vedações, não exigir enumeração favorável de toda atuação nem presumir que o silêncio permite invadir competência alheia. Trata-se de competência remanescente, não delegação administrativa.',[
'A regra estadual não é a lista fechada proposta: há competências remanescentes.',
'A competência reservada a outro ente limita a atuação estadual.',
'A competência remanescente não se reduz a execução administrativa de normas federais.',
'O § 1º atribui a competência remanescente aos Estados, sem a delegação federal descrita.'
]);
add(91,'CF, art. 144-A, II a IV; EC 142/2026',
'Na implantação do Sistema Único de Segurança Pública, dois órgãos recusam toda interoperabilidade e intercâmbio de informações legalmente compartilháveis, por entenderem que autonomia exige isolamento. A orientação constitucional vigente deve considerar:',[
'interoperabilidade, compartilhamento e atuação cooperativa como diretrizes, observados os termos legais e as competências de cada órgão.',
'a autonomia como dever de isolamento informacional, mesmo quando o compartilhamento é legalmente permitido.',
'a integração como transferência automática de todo banco de dados para acesso público irrestrito, sem análise de finalidade.',
'a interoperabilidade como renúncia à autonomia estadual e submissão hierárquica dos órgãos locais à autoridade federal.',
'o intercâmbio como autorização para afastar, por acordo entre órgãos, as reservas judiciais eventualmente exigidas para obtenção de provas.'
], 'O art. 144-A, incluído pela EC 142/2026, prevê interoperabilidade, compartilhamento e atuação articulada no intercâmbio de provas e informações, nos termos da lei. A diretriz não exige isolamento nem elimina proteção de dados, competência ou reserva judicial. O caso delimita informações cujo compartilhamento é legalmente permitido.',[
'A autonomia institucional não é definida como proibição de interoperabilidade.',
'Compartilhamento entre órgãos não equivale a publicidade irrestrita de todos os dados.',
'Interoperabilidade não implica renúncia à autonomia ou criação de hierarquia federativa geral.',
'Acordo administrativo não afasta reserva judicial aplicável à obtenção de prova.'
]);
add(92,'CF, art. 144, § 1º, IV',
'Um parecer equipara a exclusividade da Polícia Federal na polícia judiciária da União a exclusividade sobre toda investigação criminal realizada no Brasil. Para delimitar o alcance do art. 144, § 1º, IV, é necessário reconhecer que:',[
'a exclusividade textual refere-se à polícia judiciária da União e não extingue as funções constitucionalmente atribuídas a outros órgãos.',
'a expressão da União abrange toda infração praticada no território nacional, independentemente da repartição constitucional de atribuições.',
'a exclusividade impede as polícias civis de exercer polícia judiciária quando a infração for de competência estadual.',
'a exclusividade permite à PF substituir a função acusatória do Ministério Público em todas as investigações federais.',
'a regra torna a PRF subordinada à PF e transfere a esta o policiamento ostensivo ordinário de todas as vias federais.'
], 'O § 1º, IV, atribui à PF, com exclusividade, as funções de polícia judiciária da União. A expressão delimita a atribuição e não constitui monopólio geral sobre investigação, acusação ou policiamento ostensivo. Permanecem as competências dos demais órgãos previstas na Constituição e na disciplina aplicável.',[
'Território nacional não é critério que converta toda infração em atribuição judiciária federal.',
'O § 4º mantém funções de polícia judiciária estadual das polícias civis.',
'Função de polícia judiciária não se confunde com função acusatória do MP.',
'O dispositivo não cria essa subordinação nem transfere o campo ostensivo da PRF.'
]);
add(94,'CF, art. 144, §§ 2º, 5º e 8º-A; EC 142/2026',
'Um relatório identifica corretamente polícia ostensiva e preservação da ordem pública como atribuições da PM, mas conclui que a Constituição proíbe qualquer atividade ostensiva de outros órgãos. À vista da redação vigente em dezembro de 2026:',[
'a atribuição da PM não sustenta essa conclusão geral, pois há campos ostensivos constitucionalmente previstos para outros órgãos, como PRF e polícias municipais.',
'a conclusão é correta, porque policiamento da PRF se restringe à investigação posterior de acidentes e delitos de trânsito.',
'a conclusão é correta se houver PM no Estado, pois a existência da corporação extingue as atribuições dos órgãos federais no território.',
'a atribuição da PM passou integralmente às polícias municipais, que a substituem em todo o território estadual.',
'a atribuição ostensiva da PM foi convertida em polícia judiciária estadual, passando a investigação a constituir seu campo ordinário.'
], 'O § 5º mantém a polícia ostensiva e a preservação da ordem pública da PM. Isso não significa vedação geral de atuação ostensiva a outros órgãos: o § 2º disciplina a PRF e o § 8º-A, incluído em 2026, prevê ações ostensivas e comunitárias das polícias municipais nas condições próprias. Os campos devem ser delimitados, não apagados.',[
'A função ordinária da PRF no § 2º é ostensiva, não a investigação restrita descrita.',
'Existência da PM não extingue competências federais no território do Estado.',
'A nova previsão municipal não transfere integralmente a atribuição estadual.',
'A Constituição mantém a distinção entre o campo ostensivo da PM e polícia judiciária estadual.'
]);
add(95,'CF, art. 144, § 5º',
'Um plano de resposta a desastre atribui aos corpos de bombeiros militares a execução de atividades de defesa civil. O parecer afirma que essa menção constitucional esgota todas as funções possíveis da corporação e impede outras atribuições em lei. A leitura correta é:',[
'a defesa civil é atribuição expressa, mas o texto admite também outras atribuições dos bombeiros militares definidas em lei.',
'a defesa civil é a única atribuição possível, porque a Constituição usa enumeração exaustiva sem referência à lei.',
'a defesa civil só pode ser executada após aprovação judicial, e não diretamente pela corporação no exercício de suas funções.',
'as demais atribuições dependem apenas de decreto operacional, pois a referência à lei no § 5º trata exclusivamente da carreira e não das funções.',
'a lei pode afastar a defesa civil e substituí-la integralmente por polícia judiciária comum, porque a referência constitucional é facultativa.'
], 'O art. 144, § 5º, dispõe que aos corpos de bombeiros militares, além das atribuições definidas em lei, incumbe a execução de atividades de defesa civil. A referência legal é expressa e não autoriza eliminar a atribuição constitucional; tampouco cria reserva judicial para o exercício ordinário descrito.',[
'O texto contém a expressão além das atribuições definidas em lei.',
'O dispositivo não impõe autorização judicial geral para executar defesa civil.',
'A expressão atribuições definidas em lei refere-se às funções, não apenas à disciplina da carreira.',
'A disciplina legal não permite eliminar a atribuição constitucional por simples substituição.'
]);
add(98,'CF, art. 144, § 8º; STF, Tema 656',
'Um Município organiza guarda e sustenta que sua proteção de bens, serviços e instalações permite assumir funções de polícia judiciária estadual. Outro parecer nega até mesmo ações de segurança urbana à guarda. Conforme o Tema 656 do STF:',[
'admitem-se ações municipais de segurança urbana, inclusive ostensivas e comunitárias, respeitadas as demais atribuições e excluída atividade de polícia judiciária.',
'a proteção patrimonial permite à guarda assumir a investigação judiciária de qualquer crime estadual ocorrido em via pública municipal.',
'ações de segurança urbana são vedadas, ficando a guarda limitada a vigilância estática dentro de prédios públicos.',
'a atividade judiciária é permitida se houver controle do MP, que substitui o limite de competência da guarda municipal.',
'o policiamento comunitário exige transferir à guarda as atribuições da polícia civil, para que segurança e investigação sejam exercidas pelo mesmo órgão.'
], 'O Tema 656 admite, no âmbito municipal, segurança urbana por guardas, inclusive policiamento ostensivo e comunitário, respeitadas as atribuições dos demais órgãos e excluída atividade de polícia judiciária. Há controle externo pelo MP. Isso supera a falsa escolha entre vigilância estática e assunção geral da investigação judiciária.',[
'Ocorrência em via municipal não transfere à guarda a polícia judiciária estadual.',
'O precedente não restringe a guarda a vigilância estática de prédio público.',
'Controle externo não substitui nem elimina o limite de competência judiciária.',
'Policiamento comunitário não exige absorção da atribuição da polícia civil.'
]);
add(104,'CF, art. 5º, V',
'Após ofensa divulgada por veículo de comunicação, a pessoa atingida pede resposta proporcional e reparação de dano demonstrado. A defesa afirma que conceder resposta impede qualquer indenização pelo mesmo episódio. Considerando diretamente o art. 5º, V:',[
'a resposta proporcional é assegurada além da indenização por dano material, moral ou à imagem, não havendo a exclusão automática proposta.',
'a resposta substitui a reparação de dano moral, mas pode coexistir com dano material se a vítima renunciar à proteção da imagem.',
'a indenização substitui a resposta, que só pode ser requerida quando o dano não admitir avaliação econômica.',
'a cumulação depende de condenação criminal anterior, pois a Constituição vincula a resposta à comprovação de crime contra a honra.',
'a resposta exige provar prejuízo patrimonial, ficando a ofensa apenas moral sujeita exclusivamente à indenização.'
], 'O art. 5º, V, assegura resposta proporcional ao agravo, além de indenização por dano material, moral ou à imagem. A redação não institui substituição automática entre os mecanismos nem subordina a garantia a condenação criminal ou a prejuízo patrimonial em todo caso.',[
'A Constituição não faz essa substituição nem exige renúncia à imagem.',
'A reparação econômica não elimina automaticamente a garantia de resposta.',
'O inciso não impõe condenação criminal prévia como condição geral.',
'Resposta ao agravo não depende, em todos os casos, de dano patrimonial.'
]);
add(105,'CF, art. 5º, XXXV',
'Uma lei estabelece que, encerrado processo administrativo sobre determinada categoria de direitos, a decisão será imune à apreciação judicial, mesmo havendo alegação de lesão ou ameaça a direito. A defesa da lei invoca a existência de recurso interno já julgado. O problema constitucional é:',[
'a exclusão definitiva do exame judicial, que não se legitima pelo simples fato de ter havido processo e recurso administrativos.',
'a falta de confirmação administrativa colegiada, pois a decisão do órgão recursal colegiado produziria coisa julgada judicial contra a revisão.',
'a possibilidade de controle apenas de forma, uma vez que a decisão administrativa final impede examinar lesão material a direito.',
'a ausência de renúncia expressa, pois escolher a via administrativa por si representa renúncia tácita ao exame judicial posterior.',
'a existência de recurso interno, pois todo procedimento administrativo com revisão é incompatível com o acesso ao Judiciário.'
], 'O art. 5º, XXXV, impede a lei de excluir da apreciação judicial lesão ou ameaça a direito. A existência de instância e recurso administrativos não cria imunidade jurisdicional definitiva para a categoria descrita. A garantia convive com procedimentos administrativos, sem tornar toda decisão administrativa irrecorrível judicialmente.',[
'Decisão administrativa colegiada não adquire por isso a condição de coisa julgada judicial impeditiva do controle.',
'A definitividade administrativa não impede o Judiciário de apreciar alegação de lesão material a direito.',
'A opção pela via administrativa não configura, por si, renúncia à garantia jurisdicional.',
'Recurso administrativo é compatível com jurisdição; o vício é pretender excluir definitivamente o exame judicial.'
]);

const plan=JSON.parse(fs.readFileSync('relatorios/Constitucional_Pendencias_Dirigidas_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===3).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Manifesto diferente dos 50 IDs previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-constitucional').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);if(!old)throw Error('ID ausente '+r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'constitucional-dirigidos-20261211-l3'},decision:'targeted_editorial_repair',originalFinding:expected.find(x=>x.number===r.n).finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=7&&n<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc138.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc131.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9507.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13300.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9709.htm',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&numeroProcesso=586224&numeroTema=145',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=3832832&numeroProcesso=608588&numeroTema=656'
];
fs.writeFileSync('dist/assets/constitucional-dirigidos-lote3.js','// Cinquenta reparos editoriais dirigidos: IDs, números e assuntos preservados.\nexport const constitucionalDirigidosLote3 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Constitucional_Dirigidos_Lote_3_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline:'3e59165',count:50,method:'Cada achado do manifesto foi enfrentado individualmente. Núcleo temático, ID, número, assunto e área preservados; formulação e alternativas ajustadas para exigir aplicação e distinção de institutos. Cinco opções resolvidas por item e quatro razões específicas de erro, sem alongamento automático. Referências consultadas e diferenças perante os itens já revisados consideradas.',normativeCutoff:'2026-12-11',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
