import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,basis,stem,options,explanation,reasons)=>rows.push({n,basis,stem,options,explanation,reasons});
add(117,'CF, art. 7º, IV',
'Uma proposta substitui o salário mínimo nacional por valores mínimos municipais e determina que toda obrigação contratual privada seja automaticamente reajustada por esses valores. Considerando diretamente o art. 7º, IV, o parecer deve apontar que:',[
'o salário mínimo é fixado em lei e nacionalmente unificado, sendo vedada sua vinculação para qualquer fim na regra constitucional.',
'a unificação nacional alcança a periodicidade dos reajustes, permitindo que cada Município fixe o valor nominal do salário mínimo.',
'a lei municipal pode fixar salário mínimo próprio, desde que a vinculação contratual seja autorizada pelo empregador e pelo empregado.',
'a unificação nacional é exigida para os contratos públicos, admitindo-se mínimos municipais distintos nos contratos privados.',
'a vinculação geral é permitida se os reajustes ocorrerem anualmente, pois a vedação constitucional atinge apenas alterações mensais.'
], 'O art. 7º, IV, prevê salário mínimo fixado em lei e nacionalmente unificado, com reajustes que preservem o poder aquisitivo, e veda a vinculação para qualquer fim. A questão trata desse salário mínimo, não de pisos profissionais ou de hipóteses específicas que exigiriam exame próprio.',[
'A unificação refere-se ao salário mínimo, não apenas à data de revisão.',
'Consentimento contratual não transforma o salário mínimo nacional em municipal.',
'A Constituição não estabelece essa divisão entre mínimos de contratos públicos e privados.',
'A periodicidade anual não torna constitucional a vinculação geral proposta.'
]);
add(118,'CF, art. 7º, XIII',
'Uma empresa propõe jornada normal de nove horas diárias de segunda a sexta-feira, sem regime de compensação, norma coletiva ou hipótese legal especial. O parecer deve comparar a proposta aos limites constitucionais da duração normal do trabalho. A conclusão é:',[
'a proposta supera tanto o limite diário de oito horas quanto o semanal de quarenta e quatro horas, sem a compensação afastada no enunciado.',
'a proposta respeita o limite semanal, pois o descanso de sábado autoriza quarenta e cinco horas ordinárias distribuídas em cinco dias.',
'a proposta supera o limite diário, mas respeita o semanal constitucional de quarenta e oito horas na ausência de compensação.',
'a proposta respeita o limite diário, pois a Constituição fixa dez horas ordinárias quando a semana tem cinco dias úteis.',
'a proposta pode ser considerada regular pelo total mensal, que substitui os limites diário e semanal se constar do contrato individual.'
], 'Nove horas em cinco dias somam quarenta e cinco horas. O art. 7º, XIII, fixa duração normal não superior a oito horas diárias e quarenta e quatro semanais, facultadas compensação e redução nos termos constitucionais. Como o caso afasta regimes diferenciados, a proposta excede ambos os parâmetros.',[
'O descanso aos sábados não altera por si o teto semanal para quarenta e cinco horas.',
'O teto semanal ordinário do inciso XIII é quarenta e quatro, não quarenta e oito horas.',
'A organização em cinco dias não cria teto constitucional diário ordinário de dez horas.',
'Aferição mensal não substitui automaticamente os dois limites constitucionais.'
]);
add(121,'CF, art. 8º, I e II',
'Um órgão estatal afirma que o registro sindical lhe permite aprovar previamente o programa de atuação da entidade e escolher seus dirigentes. A entidade, por sua vez, sustenta que liberdade sindical elimina a ressalva constitucional de registro. Qual análise distingue corretamente as duas questões?',[
'o registro no órgão competente é ressalvado, mas não equivale a autorização estatal nem legitima interferência na organização sindical.',
'o registro equivale a autorização estatal, legitimando a aprovação do programa, mas não a escolha dos dirigentes pelo órgão público.',
'a liberdade sindical dispensa registro, ficando o órgão público autorizado a escolher dirigentes quando houver conflito de representação.',
'o registro pode ser exigido para sindicatos patronais, mas é incompatível com a liberdade de organização dos sindicatos de trabalhadores.',
'a aprovação do programa substitui o registro e permite ao órgão público verificar a conveniência das posições defendidas pela entidade.'
], 'O art. 8º, I, afasta autorização estatal para fundar sindicato, ressalva o registro no órgão competente e veda interferência e intervenção do Poder Público. O registro não autoriza ingerência no programa ou na direção da entidade; sua ressalva também não desaparece por invocação genérica da liberdade sindical.',[
'Confunde o registro ressalvado com licença para controlar o programa sindical.',
'Afasta indevidamente o registro e admite intervenção estatal na direção da entidade.',
'A distinção entre sindicatos patronais e de trabalhadores não consta dessa garantia.',
'Controle de conveniência sobre posições sindicais não é finalidade que legitime a ingerência descrita.'
]);
add(122,'CF, art. 9º, caput e §§ 1º e 2º',
'Empregados de empresa privada de serviço essencial deliberam realizar greve. O empregador afirma que a essencialidade torna a greve constitucionalmente proibida; os trabalhadores defendem que a decisão coletiva afasta o atendimento das necessidades inadiáveis. A solução constitucional exige reconhecer que:',[
'o direito de greve convive com a disciplina legal dos serviços essenciais e das necessidades inadiáveis, sem imunidade pelos abusos cometidos.',
'a essencialidade transfere ao empregador a decisão sobre a oportunidade da greve e sobre os interesses que os trabalhadores podem defender.',
'a deliberação dos empregados substitui a disciplina legal de continuidade, desde que a greve tenha reivindicação salarial.',
'a Constituição admite greve em serviço essencial após autorização judicial que dispense a satisfação das necessidades da comunidade.',
'a greve de empregados privados em atividade essencial depende de autorização do Executivo, em lugar da decisão coletiva dos trabalhadores.'
], 'O art. 9º assegura aos trabalhadores a decisão sobre a oportunidade e os interesses da greve. Seu § 1º remete à lei os serviços essenciais e o atendimento das necessidades inadiáveis; o § 2º prevê consequências para abusos. Nenhuma das duas posições extremas do caso traduz esse conjunto.',[
'A essencialidade não atribui ao empregador a titularidade da decisão assegurada aos trabalhadores.',
'A pauta salarial não afasta a proteção legal às necessidades inadiáveis.',
'O dispositivo não prevê autorização judicial para dispensar esse atendimento.',
'O art. 9º não condiciona a decisão coletiva à autorização do Executivo proposta.'
]);
add(124,'CF, art. 196',
'Uma unidade pública de saúde recusa atendimento a pessoa sem contribuições previdenciárias. A justificativa equipara o acesso à saúde ao benefício de seguro social contributivo. Segundo o art. 196, o erro dessa justificativa está em:',[
'condicionar à contribuição previdenciária um direito de todos, cujo acesso às ações e serviços deve ser universal e igualitário.',
'atribuir à União a gestão do acesso, pois o direito à saúde é condicionado à contribuição feita ao Município responsável pela unidade.',
'dispensar a análise da renda, pois o acesso universal significa atendimento público reservado às pessoas sem recursos comprovados.',
'considerar apenas contribuições anteriores, pois o acesso igualitário exige que todos contribuam no próprio momento do atendimento.',
'equiparar saúde e previdência sem observar que o atendimento de quem não contribui depende de autorização individual do Legislativo.'
], 'O art. 196 define saúde como direito de todos e dever do Estado e assegura acesso universal e igualitário, por políticas sociais e econômicas. A falta de contribuição previdenciária não é o requisito constitucional de exclusão apresentado. Universalidade também não significa reserva do serviço público apenas a quem comprove pobreza.',[
'A Constituição não condiciona o acesso à contribuição municipal sugerida.',
'A universalidade não se reduz à assistência exclusiva a pessoas sem recursos.',
'Contribuição no momento do atendimento não constitui a condição constitucional proposta.',
'O direito de todos não depende de autorização legislativa individual para cada não contribuinte.'
]);
add(125,'CF, art. 206, I e II',
'Uma rede de ensino afirma cumprir a igualdade por oferecer vagas, mas ignora barreiras à permanência dos alunos. Também restringe a liberdade de pesquisar e divulgar o saber sob o argumento de que a Constituição protege apenas aprender e ensinar. A leitura do art. 206 permite concluir que:',[
'ambas as restrições de leitura são inadequadas: os princípios abrangem acesso e permanência, bem como pesquisar e divulgar pensamento, arte e saber.',
'a primeira leitura é adequada, mas a segunda é incompleta, porque a igualdade constitucional se esgota no ingresso do aluno na escola.',
'a primeira leitura é incompleta, mas a segunda é adequada, pois pesquisa e divulgação dependem de inclusão por emenda constitucional.',
'ambas as leituras são adequadas quando adotadas por rede pública, porque esses princípios disciplinam apenas instituições privadas.',
'ambas as leituras são adequadas se aprovadas no plano educacional, que pode substituir os princípios constitucionais por metas administrativas.'
], 'Os incisos I e II do art. 206 incluem igualdade de condições de acesso e permanência e liberdade de aprender, ensinar, pesquisar e divulgar pensamento, arte e saber. Oferecer vaga não esgota a primeira garantia, assim como retirar pesquisa e divulgação mutila a segunda.',[
'Desconsidera a permanência, que é expressamente incluída no inciso I.',
'Pesquisa e divulgação já estão previstas no inciso II, sem exigir nova emenda.',
'Os princípios não são restritos às instituições privadas.',
'Plano administrativo não pode substituir ou reduzir o conteúdo constitucional desses princípios.'
]);
add(130,'CF, art. 10',
'Órgão público cria colegiado deliberativo sobre interesses profissionais e previdenciários de trabalhadores e empregadores. O regulamento admite a manifestação desses grupos por correspondência, mas os exclui da participação no colegiado. À luz do art. 10:',[
'o envio de sugestões não substitui a participação assegurada a trabalhadores e empregadores no colegiado em que esses interesses são discutidos e deliberados.',
'a participação pode ser substituída por correspondência, pois o art. 10 assegura consulta aos grupos, mas não sua participação em colegiados.',
'a participação deve ser admitida para trabalhadores, ficando a presença de empregadores condicionada a autorização judicial prévia.',
'a participação é reservada aos representantes do Estado, porque interesses previdenciários tornam o colegiado incompatível com representação social.',
'a participação é constitucionalmente assegurada apenas em colegiado consultivo, sem alcançar órgãos com competência deliberativa.'
], 'O art. 10 assegura a participação de trabalhadores e empregadores nos colegiados dos órgãos públicos em que seus interesses profissionais ou previdenciários sejam discutidos e deliberados. Receber correspondência não equivale a assegurar a participação nesse espaço, que não se limita a órgão consultivo.',[
'Reduz a garantia de participação a uma consulta externa por correspondência.',
'O dispositivo abrange também os empregadores, sem a autorização judicial proposta.',
'A matéria previdenciária é expressamente incluída na garantia de participação social.',
'O dispositivo menciona discussão e deliberação, e não só consulta.'
]);
add(138,'CF, art. 5º, XVI',
'Dois grupos convocam reuniões pacíficas e sem armas para o mesmo local e horário. A primeira já estava convocada quando a segunda foi anunciada. O segundo grupo sustenta que a maior quantidade de participantes lhe dá prioridade constitucional. Considerando o art. 5º, XVI:',[
'a quantidade de participantes não afasta a condição de não frustrar outra reunião anteriormente convocada para o mesmo local.',
'a quantidade de participantes define a prioridade, pois o sufrágio universal aplica-se à distribuição do espaço de reunião.',
'a reunião posterior prevalece se sua convocação for mais divulgada, porque a publicidade substitui o critério de anterioridade.',
'a reunião anterior depende de renovação de autorização pública após a convocação de grupo de maior representatividade.',
'a reunião posterior prevalece se a pauta for de interesse coletivo, ficando a proteção da anterioridade limitada a reuniões privadas.'
], 'A liberdade de reunião independe de autorização, mas o inciso XVI exige, entre outras condições, não frustrar reunião anteriormente convocada para o mesmo local. Não institui prioridade por tamanho, pauta ou alcance de divulgação. Isso não impede buscar solução compatível que preserve o exercício dos direitos de ambos.',[
'Sufrágio não é o critério constitucional para resolver a sobreposição de reuniões.',
'Maior divulgação não substitui a proteção à reunião anteriormente convocada.',
'O exercício do direito não depende da renovação de autorização proposta.',
'Interesse coletivo da pauta não elimina a anterioridade constitucionalmente resguardada.'
]);
add(143,'CF, art. 5º, XLII a XLIV',
'Uma tabela de garantias penais atribui imprescritibilidade e vedação de graça ou anistia indistintamente ao racismo, à tortura, ao tráfico e ao terrorismo. Para corrigir a tabela conforme os incisos XLII a XLIV, deve-se observar que:',[
'tortura, tráfico, terrorismo e crimes hediondos são inafiançáveis e insuscetíveis de graça ou anistia; o inciso XLIII não os declara imprescritíveis.',
'tortura, tráfico e terrorismo são imprescritíveis, enquanto o racismo é prescritível e pode receber anistia pelo inciso XLII.',
'a inafiançabilidade da tortura depende de a lei classificá-la como hedionda, pois o inciso XLIII não a menciona autonomamente.',
'a vedação de graça ou anistia do inciso XLIII limita-se ao tráfico, ficando tortura e terrorismo sujeitos apenas à inafiançabilidade.',
'a imprescritibilidade do racismo decorre de sua equiparação legal ao tráfico, e não de previsão constitucional expressa.'
], 'O inciso XLII prevê racismo inafiançável e imprescritível; o XLIII trata de inafiançabilidade e vedação de graça ou anistia para tortura, tráfico, terrorismo e hediondos, sem qualificá-los ali como imprescritíveis. O XLIV prevê imprescritibilidade para a ação de grupos armados contra a ordem constitucional e o Estado Democrático.',[
'Inverte a proteção expressa ao racismo e atribui ao inciso XLIII imprescritibilidade que ele não enuncia.',
'A tortura está expressamente indicada no inciso XLIII, sem depender dessa equiparação.',
'A vedação do inciso XLIII alcança todas as categorias nele indicadas.',
'O racismo tem disciplina constitucional expressa no inciso XLII, sem depender da comparação com tráfico.'
]);
add(145,'CF, art. 5º, XLV',
'Um condenado deixa patrimônio de R$ 20 mil a sucessor que não participou do ilícito. Pretende-se estender ao sucessor obrigação de reparar dano de R$ 80 mil, cobrando a diferença de seu patrimônio anterior à herança. Examinando o limite constitucional dessa extensão:',[
'a obrigação pode alcançar o sucessor nos termos da lei, mas fica limitada ao valor do patrimônio transferido, sem transmitir a pena pessoal.',
'a obrigação pode alcançar os R$ 80 mil, pois receber qualquer herança transfere ao sucessor a responsabilidade patrimonial integral do condenado.',
'a obrigação fica limitada a metade da herança, pois a Constituição reserva ao sucessor a outra metade independentemente do dano.',
'a obrigação não pode alcançar o sucessor sem participação no ilícito, porque a pessoalidade da pena impede também qualquer reparação patrimonial.',
'a obrigação pode ultrapassar a herança se o sucessor aceitar expressamente o inventário, ato que transmite a ele a condição pessoal de condenado.'
], 'O art. 5º, XLV, impede que a pena passe da pessoa do condenado, mas admite estender a obrigação de reparar o dano e o perdimento de bens aos sucessores, nos termos da lei e até o valor do patrimônio transferido. A extensão constitucional indicada não alcança os R$ 60 mil excedentes ao patrimônio herdado.',[
'O recebimento da herança não afasta o limite expresso do patrimônio transferido.',
'O dispositivo não estabelece limite de metade do patrimônio transferido.',
'Confunde pena pessoal com a extensão patrimonial expressamente admitida.',
'Aceitar a herança não transmite a condição de condenado nem amplia esse limite constitucional.'
]);
add(148,'CF, art. 5º, LXII',
'Após uma prisão, a autoridade comunica o fato ao juiz, mas se recusa a informar o local à pessoa indicada pelo preso, por ela não ser parente. Não há impedimento concreto de comunicação. A providência constitucionalmente adequada é:',[
'comunicar imediatamente também a pessoa indicada, pois a Constituição admite esse destinatário em alternativa à família e abrange o local da prisão.',
'aguardar a apresentação a juiz, porque a indicação de pessoa que não seja parente só produz efeitos depois de homologação judicial.',
'comunicar apenas a família, pois a escolha de terceiro não altera a reserva constitucional da informação aos parentes próximos.',
'comunicar a pessoa indicada ao término do inquérito, porque a imediatidade da informação se refere exclusivamente ao juiz competente.',
'informar a pessoa indicada sobre a ocorrência, preservando o local em sigilo até que haja autorização da autoridade investigadora.'
], 'O art. 5º, LXII, exige comunicação imediata da prisão e de seu local ao juiz competente e à família do preso ou à pessoa por ele indicada. Não exige parentesco nem homologação judicial da indicação, e a exigência imediata alcança ambos os destinatários previstos.',[
'O inciso não condiciona a indicação à homologação judicial.',
'A pessoa indicada é alternativa expressa à família, sem exigência de parentesco.',
'O dever de comunicação imediata não é exclusivo da comunicação ao juiz.',
'O local da prisão integra expressamente o conteúdo da comunicação constitucional.'
]);
add(156,'CF, art. 30, V',
'Um Município pretende prestar transporte coletivo de interesse local por concessão. Um parecer sustenta que o caráter essencial do serviço exige que ele seja prestado diretamente pelo Estado-membro. Quanto à repartição constitucional e à forma de prestação:',[
'a organização e a prestação cabem ao Município, admitidas prestação direta, concessão ou permissão, incluído o transporte coletivo essencial.',
'a essencialidade transfere o serviço ao Estado-membro, admitindo concessão municipal apenas mediante autorização da Assembleia Legislativa.',
'a competência é municipal para fiscalizar, mas a organização do transporte coletivo essencial compete privativamente à União.',
'o Município pode prestar diretamente, mas a essencialidade do transporte coletivo impede concessão ou permissão desse serviço.',
'a concessão transfere a titularidade do serviço à empresa, deixando de existir competência municipal sobre sua organização.'
], 'O art. 30, V, atribui aos Municípios organizar e prestar serviços públicos de interesse local, diretamente ou sob concessão ou permissão, incluído transporte coletivo de caráter essencial. A essencialidade não altera por si a titularidade local, e delegar a prestação não transfere à empresa a competência constitucional municipal.',[
'O caráter essencial não produz a transferência constitucional de titularidade proposta.',
'O art. 30, V, atribui ao Município também a organização e a prestação.',
'O próprio dispositivo admite concessão e permissão, inclusive no serviço mencionado.',
'Concessão da execução não elimina a titularidade e as responsabilidades públicas municipais.'
]);
add(158,'CF, art. 31, §§ 1º e 2º',
'A Câmara Municipal examina as contas anuais do Prefeito e pretende afastar o parecer prévio do órgão competente de contas por maioria simples. Considerando diretamente o art. 31, § 2º, o parecer:',[
'só deixará de prevalecer por decisão de dois terços dos membros da Câmara Municipal, não bastando a maioria simples proposta.',
'deixará de prevalecer por maioria dos presentes, se houver quórum de instalação equivalente à maioria absoluta dos vereadores.',
'deixará de prevalecer por decisão do Prefeito, desde que a defesa escrita tenha sido encaminhada previamente à Câmara Municipal.',
'só deixará de prevalecer por unanimidade dos presentes, porque o controle externo transfere à Corte de Contas a deliberação final.',
'deixará de prevalecer por decisão da mesa diretora, sujeita a recurso ao plenário apenas se houver pedido de um terço dos vereadores.'
], 'O art. 31, § 2º, exige decisão de dois terços dos membros da Câmara para que deixe de prevalecer o parecer prévio sobre as contas anuais do Prefeito. A regra especifica fração e base do quórum, que não se confundem com maioria simples, número de presentes ou decisão da mesa.',[
'Troca o quórum qualificado de membros por maioria dos presentes.',
'O Prefeito não substitui a decisão da Câmara exigida para afastar o parecer.',
'O dispositivo não exige unanimidade nem transfere dessa forma a decisão à Corte de Contas.',
'A mesa diretora não substitui a decisão qualificada dos membros da Câmara.'
]);
add(163,'CF, art. 25, § 3º',
'Problemas de saneamento atingem um agrupamento de Municípios limítrofes. O Estado pretende instituir região metropolitana para integrar a organização, o planejamento e a execução de funções públicas de interesse comum. O instrumento constitucionalmente previsto é:',[
'lei complementar estadual, sem confundir a integração de funções comuns com extinção dos Municípios abrangidos.',
'lei ordinária federal, que transforma os Municípios abrangidos em órgãos administrativos do Estado-membro.',
'decreto do governador, que cria novo ente federativo com a soma das competências municipais e estaduais.',
'lei orgânica aprovada pela maior cidade, que passa a exercer a titularidade das funções dos demais Municípios.',
'convênio administrativo como ato constitutivo suficiente, dispensada a espécie legislativa mencionada na Constituição.'
], 'O art. 25, § 3º, permite aos Estados, mediante lei complementar, instituir regiões metropolitanas, aglomerações urbanas e microrregiões constituídas por agrupamentos de Municípios limítrofes para integrar funções públicas de interesse comum. A criação não extingue os Municípios nem produz novo ente federativo autônomo.',[
'A Constituição prevê lei complementar estadual e não transforma os Municípios em órgãos estaduais.',
'Decreto não é a espécie prevista, e a região não é novo ente federativo.',
'A cidade principal não substitui a competência legislativa estadual prevista no dispositivo.',
'Convênio não substitui a lei complementar necessária para a instituição constitucional descrita.'
]);
add(170,'CF, art. 37, III',
'Edital fixa validade inicial de concurso em dezoito meses. A autoridade pretende prorrogá-lo por vinte e quatro meses, invocando o teto de dois anos para qualquer período do concurso. Aplicando o art. 37, III:',[
'a prorrogação é admitida uma vez por igual período ao inicial; nesse caso, o período prorrogado deve ser de dezoito meses.',
'a prorrogação pode ter vinte e quatro meses, pois o teto constitucional prevalece sobre a referência ao período fixado no edital.',
'a prorrogação deve ser de seis meses, para que a soma dos períodos não ultrapasse dois anos desde a homologação.',
'a prorrogação pode ser dividida em dois períodos de nove meses, já que sua soma é igual à validade inicial do concurso.',
'a prorrogação deve ser de trinta e seis meses, pois igual período significa o dobro do prazo inicial previsto no edital.'
], 'A Constituição estabelece validade de até dois anos, prorrogável uma vez por igual período. Como o edital fixou dezoito meses, a prorrogação é de dezoito meses e deve ocorrer uma única vez, observados os demais requisitos. O teto inicial não permite escolher vinte e quatro meses para a prorrogação desse edital.',[
'O teto de dois anos não elimina a exigência de igualdade com o período inicial efetivamente fixado.',
'Dois anos não é o teto da soma de validade inicial e prorrogação.',
'A Constituição prevê uma prorrogação, não seu fracionamento em duas prorrogações sucessivas.',
'Igual período mantém a duração inicial, e não a duplica como duração da prorrogação.'
]);
add(180,'CF, art. 37, § 5º; STF, Temas 897 e 899',
'Um parecer declara imprescritível qualquer cobrança de ressarcimento ao erário, inclusive a fundada em decisão de Tribunal de Contas, sem distinguir sua causa jurídica. Segundo a jurisprudência do STF sobre o art. 37, § 5º, é necessário corrigir o parecer porque:',[
'a pretensão fundada em decisão de Tribunal de Contas é prescritível; a imprescritibilidade do Tema 897 alcança ressarcimento por ato doloso tipificado na Lei de Improbidade.',
'a pretensão fundada em decisão de Tribunal de Contas é imprescritível; a fundada em ato doloso de improbidade se sujeita à mesma prescrição das demais sanções.',
'a prescrição depende do valor cobrado, sendo imprescritíveis pretensões de valor superior ao limite anual fixado no orçamento do ente.',
'a prescrição depende de o responsável ser servidor, sendo imprescritível a cobrança contra particular em qualquer hipótese de dano ao erário.',
'a prescrição é afastada por simples qualificação administrativa do fato como doloso, mesmo que a cobrança se funde apenas no título da Corte de Contas.'
], 'O Tema 899 reconhece a prescritibilidade da pretensão fundada em decisão de Tribunal de Contas. O Tema 897 trata da imprescritibilidade das ações de ressarcimento fundadas em ato doloso tipificado na Lei de Improbidade. Não é adequado transformar a ressalva constitucional em imprescritibilidade genérica de toda cobrança.',[
'Inverte as conclusões dos Temas 899 e 897.',
'Os precedentes citados não usam esse limite orçamentário como critério de imprescritibilidade.',
'A condição de particular não torna qualquer cobrança imprescritível.',
'A mera qualificação administrativa não substitui os pressupostos da hipótese do Tema 897.'
]);
add(182,'CF, art. 39, § 2º',
'Uma nota técnica atribui diretamente ao art. 39, § 2º, obrigação de todos os entes, inclusive Municípios, manterem escola própria de governo, e considera a participação nos cursos suficiente para adquirir estabilidade. Qual leitura corresponde ao dispositivo?',[
'ele menciona União, Estados e Distrito Federal e relaciona cursos a um dos requisitos de promoção, admitindo convênios ou contratos entre entes.',
'ele menciona todos os entes e relaciona cursos à aquisição de estabilidade, dispensando a avaliação especial de desempenho.',
'ele menciona União e Municípios e relaciona cursos ao acesso a novo cargo efetivo, dispensando concurso na mesma carreira.',
'ele menciona Estados e Distrito Federal e exige escola exclusiva de cada ente, vedada cooperação contratual para formação.',
'ele menciona todos os entes e torna a conclusão de curso condição suficiente para promoção, independentemente dos demais requisitos.'
], 'O art. 39, § 2º, menciona União, Estados e Distrito Federal; não inclui Municípios nessa obrigação textual. A participação nos cursos é um dos requisitos de promoção na carreira, facultados convênios ou contratos entre entes federados. A norma não substitui concurso, avaliação especial nem os demais requisitos de promoção.',[
'Acrescenta Municípios à enumeração e confunde formação para promoção com aquisição de estabilidade.',
'Altera os entes enumerados e cria dispensa de concurso não contida no dispositivo.',
'A União também é mencionada e a cooperação por convênios ou contratos é expressamente admitida.',
'Curso é um dos requisitos de promoção, não condição suficiente que afaste todos os demais.'
]);
add(189,'CF, art. 41, § 3º',
'O cargo de servidora estável é extinto. Ainda não existe oportunidade de adequado aproveitamento em outro cargo. A chefia sugere exoneração com indenização ou transferência automática para cargo escolhido pela interessada. O art. 41, § 3º, estabelece:',[
'disponibilidade com remuneração proporcional ao tempo de serviço, até o adequado aproveitamento em outro cargo.',
'exoneração com indenização, calculada por ano de serviço, independentemente de medida para redução de despesa de pessoal.',
'disponibilidade sem remuneração, com retorno condicionado à aprovação da servidora em novo concurso público.',
'reintegração imediata ao cargo extinto, com restabelecimento obrigatório do posto por decisão da autoridade administrativa.',
'transferência por escolha da servidora para qualquer cargo vago, dispensada a análise de adequado aproveitamento.'
], 'Extinto o cargo ou declarada sua desnecessidade, o servidor estável fica em disponibilidade com remuneração proporcional ao tempo de serviço até adequado aproveitamento, conforme o art. 41, § 3º. A hipótese é distinta da reintegração por demissão invalidada e da perda de cargo para ajuste de despesa do art. 169.',[
'Importa consequência do ajuste de despesa para hipótese constitucional de disponibilidade.',
'O dispositivo assegura remuneração proporcional e prevê aproveitamento, não a solução proposta.',
'Reintegração por demissão invalidada não se confunde com a extinção do cargo descrita.',
'O aproveitamento deve ser adequado; não existe livre escolha de qualquer cargo vago.'
]);
add(192,'CF, art. 37, § 10',
'Servidor aposentado pelo regime do art. 40 é convidado para cargo em comissão declarado em lei de livre nomeação e exoneração. Um parecer considera a percepção de proventos e da remuneração incompatível em qualquer caso. Examinando a vedação específica do art. 37, § 10:',[
'o parecer ignora uma ressalva expressa: cargos em comissão assim declarados estão entre as exceções à vedação de percepção simultânea.',
'o parecer está correto, porque a ressalva dos cargos em comissão alcança apenas aposentados pelo regime geral de previdência.',
'a percepção simultânea exige renúncia definitiva aos proventos, com reingresso do aposentado no regime de contribuição do cargo efetivo.',
'a percepção simultânea depende de transformar o cargo em comissão em cargo efetivo, após decisão administrativa de aproveitamento.',
'o parecer está correto, pois as exceções do § 10 se restringem a cargos de professor e a cargos de profissionais de saúde.'
], 'O art. 37, § 10, ressalva cargos acumuláveis na forma constitucional, cargos eletivos e cargos em comissão declarados em lei de livre nomeação e exoneração. A ressalva responde à vedação específica do dispositivo; não dispensa examinar teto e demais condições aplicáveis ao caso concreto.',[
'A regra examinada trata justamente dos proventos dos regimes constitucionais ali indicados, inclusive art. 40.',
'A exceção não exige renúncia definitiva aos proventos nos termos propostos.',
'Não depende de transformar a natureza do cargo em comissão.',
'O § 10 também ressalva cargos eletivos e cargos em comissão legalmente declarados.'
]);
add(200,'CF, arts. 37, caput, e 5º, XXXIII',
'Um órgão substitui a divulgação de atos administrativos por arquivo interno acessível apenas à chefia. Não identifica informação protegida nem justifica sigilo. Alega que controles internos tornam desnecessário o conhecimento pelos administrados. A avaliação correta é:',[
'o controle interno não substitui a publicidade e o acesso a informações públicas; eventual restrição precisa de fundamento constitucional e legal pertinente.',
'o controle interno satisfaz a publicidade, pois o princípio exige ciência da autoridade superior e não conhecimento pelos administrados.',
'a publicidade depende de autorização dos agentes que produziram os atos, porque o arquivo integra a organização interna do órgão.',
'a existência de arquivo permite sigilo geral, bastando disponibilizar aos administrados os documentos após decisão judicial individual.',
'a ausência de dados protegidos afasta a necessidade de motivação, pois a conveniência do órgão basta para definir sigilo de atos públicos.'
], 'A publicidade do art. 37 e o acesso à informação do art. 5º, XXXIII, favorecem conhecimento e controle dos atos públicos. Controles internos não substituem essa dimensão. Restrições não se justificam por conveniência genérica ou consentimento dos autores do ato, devendo ter fundamento pertinente.',[
'Publicidade não se resume à ciência interna da autoridade superior.',
'O direito de acesso não depende do consentimento dos autores dos atos públicos.',
'Não há reserva judicial geral para acesso a documentos públicos sem fundamento de sigilo.',
'Conveniência sem fundamento não legitima a restrição generalizada descrita.'
]);
add(201,'CF, art. 37, § 1º',
'Uma campanha oficial divulga orientações de vacinação, mas insere slogan pessoal e imagens destinados a exaltar a autoridade como realizadora individual da política. A defesa alega que a utilidade das orientações basta para legitimar toda a peça. Segundo a Constituição:',[
'a finalidade informativa não afasta a vedação de elementos que caracterizem promoção pessoal de autoridades na publicidade oficial.',
'a finalidade informativa permite a promoção pessoal, desde que o custo da peça não ultrapasse o limite aprovado no orçamento.',
'a promoção pessoal pode ser mantida se a autoridade também divulgar o nome do órgão e a origem pública dos recursos.',
'a peça pode ser validada pela aprovação do setor de comunicação, pois o art. 37, § 1º, disciplina apenas períodos eleitorais.',
'a peça é permitida se os dados de vacinação forem verdadeiros, porque o dispositivo constitucional exige correção e não impessoalidade.'
], 'O art. 37, § 1º, exige caráter educativo, informativo ou de orientação social e veda nomes, símbolos ou imagens que caracterizem promoção pessoal. Ter informação útil ou verdadeira não neutraliza esse segundo limite. A restrição constitucional não se limita a propaganda no período eleitoral.',[
'Limite orçamentário não autoriza o conteúdo promocional vedado.',
'Identificação institucional não convalida a promoção pessoal presente na mesma peça.',
'A vedação constitucional não se limita ao período eleitoral nem é afastada por aprovação interna.',
'A veracidade da informação não substitui o respeito à impessoalidade exigida.'
]);
add(202,'CF, art. 37, II',
'Autarquia pretende prover cargo efetivo por escolha direta de pessoa especializada. Argumenta que a ausência de candidatos em concurso anterior e a qualificação do convidado bastam para dispensar novo concurso, sem indicar hipótese constitucional excepcional. A medida:',[
'contraria a exigência de aprovação prévia em concurso para o cargo efetivo, não afastada por esses dois fundamentos.',
'é válida se a diretoria comprovar a especialização, porque o concurso é exigido apenas para cargos de formação generalista.',
'é válida mediante contrato por prazo indeterminado, que converte o provimento efetivo em hipótese de contratação temporária.',
'depende apenas de lei que declare o cargo efetivo de livre nomeação, mantendo a estabilidade própria do regime efetivo.',
'é válida se o concurso anterior tiver expirado, porque a expiração transfere à diretoria a escolha direta para as vagas remanescentes.'
], 'O art. 37, II, exige concurso para investidura em cargo ou emprego público e ressalva nomeações para cargos em comissão declarados em lei de livre nomeação e exoneração. Especialização ou fracasso de concurso anterior não convertem cargo efetivo em cargo em comissão nem autorizam escolha direta nos termos do caso.',[
'A especialização do cargo não cria a dispensa de concurso proposta.',
'Prazo indeterminado não caracteriza necessidade temporária e não elimina a regra de investidura.',
'A mera declaração não torna compatíveis livre nomeação e o regime de cargo efetivo descrito.',
'Expiração de concurso não cria competência administrativa para investidura direta.'
]);
add(204,'CF, art. 37, V',
'Uma lei denomina determinada posição de função de confiança. O gestor quer designar para ela pessoa sem cargo efetivo e sustenta que a qualificação pessoal permite aplicar a mesma regra dos cargos em comissão. O exame constitucional deve distinguir que:',[
'funções de confiança são exercidas por ocupantes de cargo efetivo; cargos em comissão possuem regime próprio, e ambos se destinam a direção, chefia e assessoramento.',
'funções de confiança podem ser exercidas por qualquer pessoa qualificada; a reserva a efetivos se aplica indistintamente a todos os cargos em comissão.',
'funções de confiança dispensam vínculo efetivo quando a pessoa aceita não receber adicional, permanecendo a reserva apenas para funções remuneradas.',
'funções de confiança e cargos em comissão têm investidura idêntica; a denominação legal permite ao gestor escolher livremente o regime de acesso.',
'funções de confiança admitem particular sem vínculo quando a atividade é permanente e técnica, ficando a reserva a efetivos limitada a direção e chefia.'
], 'O art. 37, V, reserva funções de confiança aos ocupantes de cargo efetivo. Para cargos em comissão, prevê preenchimento por servidores de carreira nos casos, condições e percentuais mínimos legais. Ambos se destinam às atribuições de direção, chefia e assessoramento, sem a equiparação integral de acesso proposta.',[
'Inverte a reserva exclusiva das funções de confiança e generaliza a todos os comissionados a exigência de efetividade.',
'A ausência de adicional não elimina o requisito constitucional de vínculo efetivo.',
'Denominação legal não autoriza escolher regime contrário ao art. 37, V.',
'Atividade técnica permanente não cria exceção ao requisito da função de confiança.'
]);
add(207,'CF, art. 37, § 6º',
'Motorista de concessionária causa dano a terceiro enquanto atua na prestação do serviço público. Estão demonstrados dano e nexo causal, sem causa excludente; não se demonstrou culpa do motorista. Quanto à entidade e ao eventual regresso:',[
'a responsabilidade perante a vítima é objetiva; o regresso contra o agente pressupõe dolo ou culpa, que não se presumem da mera condenação da entidade.',
'a entidade só responde depois da condenação pessoal do motorista, pois a personalidade privada da concessionária impõe essa ordem de cobrança.',
'a entidade responde objetivamente e adquire regresso automático, dispensada a análise da conduta subjetiva do motorista.',
'a entidade não responde sem culpa demonstrada do motorista, porque a responsabilidade objetiva se restringe às pessoas jurídicas de direito público.',
'a entidade pode substituir sua responsabilidade pela do poder concedente, bastando comunicar que o causador do dano integra quadro privado.'
], 'O art. 37, § 6º, alcança pessoas jurídicas privadas prestadoras de serviço público e prevê responsabilidade pelos danos que seus agentes, nessa qualidade, causem. O regresso contra o responsável depende de dolo ou culpa. Responsabilidade objetiva da entidade e responsabilidade regressiva do agente não têm o mesmo pressuposto subjetivo.',[
'A Constituição não condiciona essa responsabilidade à prévia condenação pessoal do agente.',
'A condenação da entidade não dispensa o dolo ou a culpa exigidos para o regresso.',
'A regra também alcança a pessoa jurídica privada prestadora do serviço público.',
'A existência de quadro privado não permite à concessionária afastar assim a responsabilidade perante a vítima.'
]);
add(208,'CF, art. 37, § 4º',
'Um parecer sobre improbidade reproduz as consequências constitucionais, mas afirma que elas afastam qualquer ação penal pelo mesmo fato. Sem decidir a tipificação concreta nem a dosimetria legal, qual formulação corresponde ao art. 37, § 4º?',[
'suspensão de direitos políticos, perda da função, indisponibilidade de bens e ressarcimento, na forma e gradação legais, sem prejuízo da ação penal cabível.',
'cassação de direitos políticos, perda da nacionalidade e confisco geral, independentemente da gradação legal, em substituição à ação penal.',
'suspensão de direitos políticos e ressarcimento, com exclusão da perda de função quando o fato também constituir infração penal.',
'indisponibilidade de bens e perda da função, condicionadas em qualquer hipótese à prévia condenação criminal transitada em julgado.',
'ressarcimento como medida administrativa suficiente para afastar as demais consequências constitucionais e impedir persecução penal.'
], 'O art. 37, § 4º, relaciona essas quatro consequências, na forma e gradação previstas em lei e sem prejuízo da ação penal cabível. Não cria cassação de direitos políticos, perda de nacionalidade nem substituição automática da responsabilidade penal. A aplicação concreta depende dos pressupostos legais e do devido processo.',[
'Cria consequências que não constam desse dispositivo e afasta indevidamente a gradação legal.',
'A existência de infração penal não retira por si a possibilidade constitucional de perda da função.',
'O § 4º não estabelece essa dependência universal de condenação criminal prévia.',
'O simples ressarcimento não é previsto no dispositivo como imunidade geral às demais consequências e à ação penal.'
]);
add(210,'CF, arts. 22, I e parágrafo único, e 30, I e II',
'Um Município cria crime de perturbação de serviço local e pena de detenção por lei municipal. Sustenta tratar-se de suplementação da lei federal e invoca o mecanismo de autorização do art. 22, parágrafo único. O parecer deve esclarecer que:',[
'a legislação penal é privativa da União e a autorização por lei complementar prevista no art. 22 dirige-se aos Estados, não legitima a lei penal municipal descrita.',
'o interesse local permite ao Município criar crimes, desde que a pena não exceda a prevista em lei federal para infração semelhante.',
'a autorização do art. 22 pode decorrer de lei ordinária municipal, por se tratar de exercício da autonomia legislativa local.',
'a suplementação permite criar a infração penal se a União não tiver previsto crime com a mesma descrição no Código Penal.',
'a Câmara Municipal pode criar a infração por decreto legislativo, porque a reserva federal se limita à espécie de pena e não à definição do crime.'
], 'Direito penal é matéria legislativa privativa da União pelo art. 22, I. O parágrafo único prevê autorização por lei complementar aos Estados para questões específicas. Interesse local e suplementação do art. 30 não autorizam o Município a criar crime e pena de detenção no caso.',[
'Limitar a pena não cria competência legislativa penal municipal.',
'A autorização prevista é por lei complementar federal aos Estados, não por lei do próprio Município.',
'Ausência de tipo federal igual não transfere competência penal ao legislador municipal.',
'A competência federal também abrange a definição do crime, e decreto legislativo não resolve o vício.'
]);
add(211,'CF, arts. 23, III, e 24, VII',
'União, Estado e Município coordenam a proteção de documentos de valor histórico. Um parecer chama essa execução conjunta de competência legislativa concorrente e, com isso, exclui o Município da ação. Qual correção é necessária?',[
'a execução descrita integra competência material comum, que inclui Municípios; a repartição de competência legislativa é questão distinta.',
'a execução integra competência privativa da União, e o interesse histórico local apenas permite aos demais entes financiar a ação federal.',
'a execução integra competência exclusiva do Estado, pois o Município só pode proteger documentos que não tenham valor cultural.',
'a competência concorrente impede a atuação municipal em qualquer etapa de proteção, inclusive quando realizada em cooperação.',
'a execução integra competência residual estadual e depende de transferência formal de titularidade para cada participação municipal.'
], 'O art. 23, III, inclui União, Estados, Distrito Federal e Municípios na proteção de documentos e bens de valor histórico, artístico e cultural. Trata-se da dimensão material comum. O art. 24, VII, disciplina legislação concorrente, sem autorizar confundir esse rol com exclusão municipal da execução cooperativa.',[
'A atuação material de proteção está no rol comum, e não é privativa da União.',
'Valor cultural do documento não retira a competência material municipal.',
'A repartição legislativa não impede a execução municipal da competência comum.',
'A competência municipal comum deriva da Constituição e não exige a transferência de titularidade proposta.'
]);
add(213,'CF, art. 30, I e II; STF, Súmula Vinculante 38',
'Uma lei municipal fixa horário de funcionamento do comércio local para atender peculiaridades urbanas, sem tratar de horário bancário e sem violar razoabilidade ou livre iniciativa. Contesta-se a competência porque a atividade tem natureza econômica. Segundo a repartição constitucional e a Súmula Vinculante 38:',[
'a natureza econômica não elimina o interesse local, e o Município tem competência para fixar horário de funcionamento de estabelecimento comercial.',
'a natureza econômica torna a matéria privativa da União, mesmo quando a disciplina se limita ao funcionamento do comércio local.',
'a competência pertence ao Estado, porque o Município pode suplementar leis sobre comércio, mas não fixar seus horários de funcionamento.',
'a competência municipal exige delegação individual do Banco Central, por envolver o funcionamento de estabelecimentos que recebem pagamentos.',
'a disciplina só pode resultar de acordo privado entre comerciantes, porque horário de funcionamento não admite regulação municipal.'
], 'A Súmula Vinculante 38 reconhece a competência municipal para fixar horário de estabelecimento comercial, em conexão com o interesse local do art. 30. A questão exclui horário bancário e violações a outros parâmetros: reconhecer competência não significa validar qualquer restrição material.',[
'O caráter econômico não afasta a competência local reconhecida no precedente.',
'A competência para horários do comércio local não depende da transferência estadual proposta.',
'Receber pagamentos não converte todo estabelecimento comercial em banco nem exige delegação do Banco Central.',
'A matéria admite legislação municipal; não fica reservada ao acordo privado.'
]);
add(215,'CF, art. 34, V, b',
'Um Estado retém receitas tributárias devidas aos Municípios, deixando de entregá-las nos prazos estabelecidos em lei. No exame da hipótese constitucional de intervenção federal para reorganizar finanças, o dado decisivo é:',[
'a retenção dessas receitas nos prazos legais enquadra-se na hipótese do art. 34, V, b, sujeita ao procedimento constitucional de intervenção.',
'a retenção só pode ser examinada após dois anos consecutivos, prazo que o art. 34 exige também para receitas tributárias municipais.',
'a retenção caracteriza hipótese de intervenção do Município no Estado, por atingir recursos cuja titularidade é municipal.',
'a retenção pode gerar controle de contas, mas a Constituição a exclui das causas de intervenção quando o devedor for Estado-membro.',
'a retenção depende de divergência partidária comprovada entre governador e prefeitos para integrar a hipótese de reorganização das finanças.'
], 'O art. 34, V, b, permite intervenção para reorganizar as finanças da unidade que deixa de entregar receitas tributárias fixadas constitucionalmente aos Municípios nos prazos legais. O prazo de dois anos do inciso V, a, se refere à suspensão da dívida fundada e não deve ser transportado para a alínea b.',[
'Transfere para a receita municipal o requisito temporal previsto para dívida fundada na alínea a.',
'A Constituição não cria intervenção municipal sobre o Estado-membro.',
'A retenção descrita é expressamente contemplada no art. 34, V, b.',
'A causa é financeira e constitucional, não depende da divergência partidária proposta.'
]);
add(216,'CF, arts. 144, caput, e 144-A; EC 142/2026',
'Após a EC 142/2026, um plano de segurança interpreta a cooperação federativa como transferência integral das atribuições estaduais e municipais à União. Examinando a organização constitucional, o plano deve ser corrigido porque:',[
'a cooperação se realiza por atuação integrada e descentralizada e não equivale à absorção geral das competências dos demais entes pela União.',
'a cooperação exige atuação exclusivamente centralizada, permitindo aos Estados executar apenas ordens operacionais federais.',
'a descentralização dispensa integração de informações, pois cada órgão deve manter atuação isolada para preservar sua autonomia.',
'a integração transforma os órgãos estaduais em entidades da administração indireta federal, ainda que permaneçam custeados pelos Estados.',
'a cooperação elimina a responsabilidade social pela segurança, que passa a constituir direito e dever apenas dos agentes policiais.'
], 'O art. 144, na redação de 2026, associa cooperação federativa a atuação integrada e descentralizada, preservando a segurança como dever do Estado, direito e responsabilidade de todos. O art. 144-A prevê articulação, interoperabilidade e compartilhamento; integração não significa absorção geral das competências pela União.',[
'Centralização exclusiva contradiz a atuação descentralizada expressamente prevista.',
'Descentralizar não significa impedir a integração e o compartilhamento previstos.',
'Integração não modifica assim a personalidade e a vinculação federativa dos órgãos.',
'O caput mantém a dimensão de direito e responsabilidade de todos.'
]);
add(219,'CF, art. 144, § 4º',
'Uma investigação de infração penal comum em Estado não se enquadra na competência da União nem trata de infração militar. Um parecer atribui a função à polícia penal porque o suspeito já cumpre pena. Considerando a competência constitucional ordinária:',[
'a condição de preso não desloca, por si, a apuração para a polícia penal; a polícia civil exerce polícia judiciária e apuração no campo delimitado.',
'a condição de preso transfere toda nova investigação à polícia penal, que substitui a polícia civil até o término da execução da pena.',
'a polícia civil só pode apurar se houver prisão em flagrante, cabendo à polícia penal investigar os fatos descobertos posteriormente.',
'a competência passa à Polícia Federal, porque a execução de pena torna federal qualquer infração praticada pelo condenado.',
'a polícia militar assume a investigação por se tratar de pessoa sujeita à disciplina prisional, que equipara a infração comum à militar.'
], 'O art. 144, § 4º, atribui às polícias civis, dirigidas por delegados de carreira, funções de polícia judiciária e apuração de infrações, exceto militares e ressalvada a competência da União. Estar preso não transforma automaticamente o delito em militar ou federal nem transfere a apuração geral à polícia penal.',[
'Confunde atribuições de custódia e disciplina prisional com investigação geral de novas infrações comuns.',
'A função investigativa da polícia civil não se limita a flagrantes.',
'A condição de condenado não federaliza automaticamente a infração.',
'Disciplina prisional não torna militar a infração comum delimitada no enunciado.'
]);
add(220,'CF, art. 144, § 5º',
'Um plano estadual reúne duas frentes: polícia ostensiva para preservação da ordem pública e execução de atividades de defesa civil. Ao distribuir as atribuições expressamente previstas no art. 144, § 5º, o plano deve associá-las, respectivamente, a:',[
'polícias militares e corpos de bombeiros militares, sem excluir as demais atribuições destes definidas em lei.',
'polícias civis e polícias militares, com substituição da apuração pela prevenção ostensiva nos Estados.',
'corpos de bombeiros militares e polícias civis, por serem funções derivadas da investigação de infrações.',
'polícias penais e corpos de bombeiros militares, porque a ordem pública estadual se restringe à custódia prisional.',
'polícias militares e polícias penais, porque defesa civil constitui função administrativa do sistema de execução penal.'
], 'O § 5º atribui às polícias militares polícia ostensiva e preservação da ordem pública e aos corpos de bombeiros militares, além das atribuições legais, atividades de defesa civil. A correspondência não confunde prevenção ostensiva, investigação, execução penal e resposta de defesa civil.',[
'Desloca polícia ostensiva para a polícia civil e defesa civil para a PM, em desacordo com a associação textual pedida.',
'Troca as atribuições e as vincula indevidamente à investigação.',
'Ordem pública estadual não se restringe ao âmbito prisional da polícia penal.',
'Defesa civil não é definida nesse dispositivo como função da polícia penal.'
]);
add(221,'CF, art. 144, §§ 8º-A, III, e 8º-B; EC 142/2026',
'Município que já mantém guarda estuda criar polícia municipal com atribuições sobrepostas e manter ambas nessas condições. A minuta também exclui os dois órgãos do controle externo pelo Ministério Público. Considerando a redação constitucional de 2026:',[
'as duas previsões precisam de correção: é vedada a coexistência de órgãos municipais com atribuições sobrepostas, e guardas e polícias municipais se sujeitam ao controle externo do MP.',
'a coexistência é permitida por lei municipal, mas o controle externo pelo MP depende de o Município receber recursos federais.',
'a sobreposição é permitida se as chefias forem distintas, ficando o controle externo reservado à polícia civil estadual.',
'a sobreposição é vedada apenas entre Município e Estado, enquanto guardas municipais permanecem fora do controle externo do MP.',
'a existência de corregedoria própria afasta ambos os impedimentos, substituindo os limites de organização e o controle externo.'
], 'O art. 144, § 8º-A, III, veda coexistência, no mesmo Município, de órgão municipal de segurança com atribuições sobrepostas. O § 8º-B sujeita guardas e polícias municipais ao controle externo pelo Ministério Público. Corregedoria e chefias distintas não substituem essas exigências.',[
'Lei local não afasta a vedação, e o controle externo não depende da transferência de recursos federais.',
'Chefias distintas não eliminam a sobreposição; o controle externo indicado cabe ao MP.',
'A vedação se refere à coexistência de órgãos no mesmo Município e o § 8º-B inclui as guardas.',
'Corregedoria interna não afasta vedação constitucional nem substitui controle externo.'
]);
add(222,'CF, art. 144-B, I e III; EC 142/2026',
'No sistema de políticas penais previsto no art. 144-B, o Executivo pretende, por meio da polícia penal, alocar presos por critérios técnicos e legais e aplicar sanções administrativas de disciplina interna. O parecer distingue essas atribuições da função de julgar crimes. Essa distinção é:',[
'adequada, pois as duas medidas estão previstas no sistema de políticas penais e não equivalem à imposição judicial de pena criminal.',
'inadequada, pois toda sanção disciplinar interna depende de ser aplicada pessoalmente pelo juiz que proferiu a condenação.',
'inadequada, pois alocação e transferência de presos são matérias municipais atribuídas às guardas, sem participação do Executivo estadual.',
'adequada apenas para a alocação, pois o art. 144-B proíbe expressamente a polícia penal de executar o regime disciplinar interno.',
'inadequada, pois a administração disciplinar confere à polícia penal competência para definir novos crimes e penas no regulamento prisional.'
], 'O art. 144-B prevê, entre outras funções do Executivo de cada ente por meio da polícia penal, alocar e transferir presos por critérios técnicos e legais e executar o regime disciplinar interno e aplicar sanções administrativas. Isso não lhe atribui jurisdição criminal nem poder de criar crimes e penas.',[
'Confunde competência administrativa disciplinar com aplicação judicial de pena criminal.',
'A atribuição constitucional não é transferida às guardas municipais.',
'O inciso III inclui expressamente execução do regime e aplicação de sanções administrativas.',
'A atribuição administrativa não cria competência legislativa penal para o regulamento.'
]);
add(223,'CF, arts. 37, caput, e 5º, X; STF, Tema 483',
'Órgão publica em seu sítio oficial nomes e remunerações de servidores. Mantém protegidos dados íntimos sem relação com a despesa. Uma associação sustenta que qualquer identificação nominal torna a publicação inconstitucional. Segundo o Tema 483 do STF:',[
'é legítima a divulgação oficial de nomes e correspondentes vencimentos e vantagens, sem que isso torne irrestrita a exposição de dados íntimos alheios ao controle da despesa.',
'a divulgação deve omitir nomes em todos os casos, porque apenas tabelas abstratas de cargos podem ser publicadas em sítios oficiais.',
'a divulgação nominal depende do consentimento de cada servidor, que pode impedir a publicidade individual de sua remuneração pública.',
'a divulgação nominal autoriza publicar os dados íntimos do cadastro, porque a publicidade remuneratória elimina a proteção da vida privada.',
'a divulgação depende de autorização judicial prévia para cada servidor, mesmo quando limitada ao vínculo e à remuneração pública.'
], 'O Tema 483 considera legítima a publicação oficial de nomes de servidores e correspondentes vencimentos e vantagens pecuniárias. Essa legitimidade não equivale à liberação indiscriminada de dados íntimos sem relação com a finalidade de transparência e controle da despesa pública.',[
'O precedente admite expressamente identificação nominal e remuneração correspondente.',
'O consentimento individual não é estabelecido pelo Tema 483 como condição dessa publicidade.',
'A transparência remuneratória não elimina toda a proteção da intimidade.',
'O precedente não estabelece autorização judicial individual prévia para essa publicação.'
]);
add(225,'CF, arts. 37, I, e 12, § 3º',
'Um edital afirma que todo cargo público exige brasileiro nato. O cargo discutido não está entre os reservados a natos. Um estrangeiro pede inscrição invocando apenas o texto constitucional, sem examinar a disciplina legal do acesso. Qual orientação contempla os dois problemas?',[
'não existe reserva geral a natos; brasileiros devem preencher requisitos legais e estrangeiros têm acesso na forma da lei, exigindo exame da disciplina do cargo.',
'a reserva geral a natos é válida, mas pode ser afastada por decisão discricionária da comissão do concurso em favor do estrangeiro.',
'a ausência de reserva a natos garante ao estrangeiro inscrição automática, dispensado examinar lei ou requisitos próprios do cargo.',
'a ausência de reserva a natos permite inscrição de naturalizado apenas depois de quinze anos, requisito aplicável a todo cargo público.',
'a comissão pode substituir a disciplina legal por regra do edital que equipare estrangeiros e natos segundo critérios de conveniência administrativa.'
], 'O art. 37, I, prevê acesso de brasileiros que preencham os requisitos legais e de estrangeiros na forma da lei. A reserva de determinados cargos a natos deriva da própria Constituição, não de proibição geral. Por isso, corrigir a reserva generalizada não dispensa examinar o regime legal específico do estrangeiro.',[
'Não existe reserva geral a natos afastável por escolha discricionária da comissão.',
'A previsão de acesso do estrangeiro é na forma da lei, não inscrição automática sem exame legal.',
'O prazo proposto não é requisito constitucional geral de acesso do naturalizado.',
'Edital e conveniência da comissão não substituem a disciplina legal exigida.'
]);
add(228,'CF, art. 5º, XV',
'Em tempo de paz, uma portaria exige autorização judicial prévia para estrangeiro regularmente no país circular entre Estados com seus bens, embora não exista restrição legal aplicável ao caso. A justificativa é que o art. 5º, XV, protegeria apenas brasileiros. Essa leitura:',[
'é inadequada: o dispositivo se refere a qualquer pessoa e à locomoção com seus bens, nos termos da lei, sem a reserva a brasileiros proposta.',
'é adequada: a locomoção entre Estados depende de autorização judicial para estrangeiros, mesmo quando sua permanência é regular.',
'é adequada em relação aos bens: estrangeiros podem circular, mas a Constituição limita o transporte de bens aos brasileiros natos.',
'é inadequada apenas porque a autorização deveria ser estadual administrativa, substituindo a autorização judicial em cada deslocamento.',
'é adequada se a portaria tiver alcance nacional, pois a unificação administrativa supre a ausência de fundamento legal para a restrição.'
], 'O art. 5º, XV, assegura, em tempo de paz, livre locomoção no território nacional a qualquer pessoa, que pode entrar, permanecer ou sair com seus bens nos termos da lei. O caso afasta restrição legal pertinente; a portaria não pode criar a exigência fundada apenas na nacionalidade estrangeira.',[
'Cria reserva judicial de deslocamento não prevista para a situação descrita.',
'A proteção da locomoção com bens não é reservada a brasileiros natos.',
'Trocar a autoridade autorizadora não corrige a ausência de fundamento para essa restrição.',
'Alcance nacional da portaria não supre o fundamento legal ausente.'
]);
add(233,'CF, art. 5º, XXXVIII',
'Uma proposta de organização do júri determina divulgação individual dos votos dos jurados e atribui ao Executivo a revisão do mérito dos veredictos. Sustenta que publicidade administrativa e controle hierárquico autorizam as mudanças. A análise constitucional deve considerar:',[
'sigilo das votações e soberania dos veredictos, que impedem essas duas medidas sem transformar a soberania em imunidade a recursos judiciais legais.',
'publicidade dos votos e soberania apenas consultiva, que permitem ao Executivo substituir os jurados no julgamento do mérito.',
'sigilo das votações apenas antes da sessão, ficando sua divulgação nominal obrigatória após a proclamação do resultado.',
'controle hierárquico do Executivo sobre o júri, em razão de os jurados não integrarem carreira permanente da magistratura.',
'soberania dos veredictos como vedação de qualquer recurso judicial, compensada pela revisão administrativa posterior do resultado.'
], 'O art. 5º, XXXVIII, assegura plenitude de defesa, sigilo das votações, soberania dos veredictos e competência para crimes dolosos contra a vida. Publicidade administrativa não impõe divulgar votos individualizados, e o Executivo não revisa o mérito do júri. Soberania também não elimina os recursos judiciais legalmente cabíveis.',[
'Inverte o sigilo das votações e reduz indevidamente a soberania a opinião consultiva.',
'O sigilo não se restringe ao período anterior à proclamação.',
'A condição dos jurados não cria subordinação jurisdicional ao Executivo.',
'A Constituição não institui a troca entre recursos judiciais proibidos e revisão administrativa.'
]);
add(235,'CF, art. 5º, XLVI e XLVII',
'Um projeto apresenta duas penas: suspensão de direitos por prazo determinado e pena privativa de liberdade de caráter perpétuo, esta acompanhada de revisão administrativa anual sem termo final. Considerando as espécies e vedações constitucionais:',[
'a suspensão de direitos é espécie admitida nos termos legais; a revisão anual não elimina o caráter perpétuo constitucionalmente vedado da segunda pena.',
'ambas são admitidas, porque a revisão administrativa anual transforma a perpetuidade em duração determinada.',
'ambas são vedadas, porque a Constituição só permite privação de liberdade e multa como espécies de pena.',
'a suspensão de direitos é vedada, mas a pena perpétua é admitida se o crime for legalmente classificado como hediondo.',
'a pena perpétua é admitida mediante lei complementar, enquanto a suspensão de direitos depende de emenda constitucional específica.'
], 'O art. 5º, XLVI, admite espécies como suspensão ou interdição de direitos, conforme a lei. O inciso XLVII veda pena de caráter perpétuo. Prever revisão sem remover o caráter perpétuo não satisfaz a vedação; a classificação como hediondo ou a espécie legislativa também não cria a exceção proposta.',[
'Revisão anual sem termo final não transforma por si pena perpétua em pena de duração determinada.',
'O inciso XLVI contempla outras espécies, inclusive suspensão ou interdição de direitos.',
'Hediondez não afasta a vedação constitucional de perpetuidade.',
'Lei complementar não pode afastar essa vedação, e suspensão de direitos já é contemplada no texto.'
]);
add(246,'CF, art. 144, § 10',
'Um plano municipal de segurança viária destina equipe apenas à aplicação de multas e exclui educação e engenharia de trânsito por considerá-las estranhas ao conceito constitucional. Ao rever o plano, o gestor deve reconhecer que:',[
'a segurança viária compreende educação, engenharia e fiscalização de trânsito, além de outras atividades legais voltadas à mobilidade urbana eficiente.',
'a segurança viária compreende fiscalização, mas educação e engenharia integram apenas a competência privativa dos órgãos rodoviários federais.',
'a educação integra segurança viária apenas em escolas públicas, enquanto engenharia se limita a obras sem relação com a mobilidade.',
'a fiscalização por multas esgota o conceito constitucional, ficando educação e engenharia dependentes de delegação judicial individual.',
'a segurança viária municipal se restringe a informar acidentes, porque a Constituição não prevê agentes de trânsito de carreira nessa atuação.'
], 'O art. 144, § 10, inclui expressamente educação, engenharia e fiscalização de trânsito, além de outras atividades legais que assegurem mobilidade urbana eficiente. O dispositivo também contempla órgãos executivos e agentes de trânsito de carreira dos Estados, DF e Municípios no âmbito de suas competências.',[
'Educação e engenharia não são excluídas do conceito nem reservadas dessa forma à esfera federal.',
'Essas limitações de contexto não constam da definição constitucional.',
'Multas não esgotam o conceito, e não há a delegação judicial proposta.',
'O dispositivo contempla órgãos e agentes de trânsito de carreira no âmbito municipal.'
]);
add(250,'CF, art. 144, §§ 1º, IV, 2º e 5º; EC 142/2026',
'Em matriz de atribuições constitucionais vigente em dezembro de 2026, deseja-se associar uma função ordinária a cada órgão. Qual associação respeita o texto sem transferir funções entre corporações?',[
'PF: polícia judiciária da União; PRF: policiamento ostensivo de rodovias, ferrovias e hidrovias federais; PM: polícia ostensiva e preservação da ordem pública.',
'PF: polícia judiciária estadual; PRF: policiamento ostensivo de rodovias federais; PM: administração disciplinar dos estabelecimentos penais federais.',
'PF: defesa civil estadual; PRF: polícia judiciária da União; PM: policiamento ostensivo de ferrovias e hidrovias federais como competência constitucional própria.',
'PF: polícia judiciária da União; PRF: investigação geral dos crimes estaduais; PM: gestão das unidades socioeducativas como atribuição do § 5º.',
'PF: custódia penal estadual; PRF: defesa civil municipal; PM: polícia judiciária da União em substituição à Polícia Federal nas áreas urbanas.'
], 'A PF exerce com exclusividade polícia judiciária da União (§ 1º, IV); a PRF tem o campo ostensivo federal ampliado pela EC 142/2026 (§ 2º, com ressalva às competências das Forças Armadas); a PM exerce polícia ostensiva e preservação da ordem pública (§ 5º). As demais opções deslocam atribuições entre órgãos.',[
'PF não exerce a polícia judiciária estadual e a PM não recebe a administração dos presídios federais nessa regra.',
'Troca a função judiciária federal da PF e a defesa civil, além de deslocar o campo ordinário da PRF para a PM.',
'PRF não recebe investigação geral estadual e o § 5º não atribui gestão socioeducativa à PM.',
'A matriz desloca custódia, defesa civil e polícia judiciária sem correspondência nesses dispositivos.'
]);

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Constitucional_Ajustes_2026-12-10.json'));
const expected=plan.lots[1].items;
if(rows.length!==41||new Set(rows.map(r=>r.n)).size!==41||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Manifesto diferente dos 41 itens previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-constitucional').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{question:{...previous.get(r.n),stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'constitucional-ajustes-20261211-l2'},decision:'replace',legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=6&&n<=10)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito fora do equilíbrio previsto');
const sources=[
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4670950&numeroProcesso=852475&numeroTema=897',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4046531&numeroProcesso=636886&numeroTema=899',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=483',
'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=2183'
];
fs.writeFileSync('dist/assets/constitucional-ajustes-lote2.js','// Constitucional: segundo lote, 41 reescritas com identidade preservada.\nexport const constitucionalAjustesLote2 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Constitucional_Ajustes_Lote_2_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline:'dfb5bab',count:41,normativeCutoff:'2026-12-11',method:'Leitura e reformulação individual dos 41 candidatos. Cinco alternativas enfrentadas por fundamento; quatro justificativas específicas de erro. Casos autossuficientes, distinções entre institutos próximos, sem preenchimento automático. Não é declaração de encerramento dos 250 itens.',concreteCorrections:[{number:180,finding:'Evitar imprescritibilidade generalizada de ressarcimento, distinguindo Temas 897 e 899.'},{number:182,finding:'A obrigação textual de manter escolas de governo não inclui Municípios; curso é um dos requisitos de promoção.'}],sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
