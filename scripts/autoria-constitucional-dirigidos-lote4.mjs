import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,basis,stem,options,explanation,reasons)=>rows.push({n,basis,stem,options,explanation,reasons});
add(107,'CF, art. 5º, LVI',
'Em processo administrativo sancionador, reconhece-se que determinada prova foi obtida por meio ilícito, sem hipótese excepcional aplicável. A comissão oferece contraditório sobre seu conteúdo e considera que isso sana a origem. Quanto à garantia constitucional:',[
'o contraditório sobre o conteúdo não torna lícito o meio de obtenção já reconhecido como ilícito, permanecendo a inadmissibilidade da prova.',
'a oportunidade de manifestação sana o meio de obtenção, desde que a defesa conheça integralmente o conteúdo da prova.',
'a natureza administrativa do processo permite utilizar a prova se a decisão não produzir condenação penal.',
'a prova passa a ser admissível quando o relatório final reproduz seu conteúdo, pois a origem relevante se torna o ato da comissão.',
'a inadmissibilidade depende de prévia condenação criminal de quem obteve a prova, ainda que a ilicitude já tenha sido reconhecida no processo.'
], 'O art. 5º, LVI, veda provas obtidas por meios ilícitos no processo. No caso, a ilicitude da obtenção é premissa reconhecida e não há exceção aplicável. Assegurar manifestação sobre o conteúdo não convalida o meio de obtenção, e a garantia não fica restrita a processos de natureza penal.',[
'Contraditório e licitude de obtenção são exigências distintas; a primeira não sana a violação da segunda.',
'A garantia constitucional também alcança o processo administrativo sancionador.',
'Reproduzir o conteúdo em relatório não elimina a origem ilícita reconhecida.',
'O inciso LVI não exige essa condenação criminal prévia para rejeitar a prova ilícita.'
]);
add(108,'CF, art. 5º, LVII; STF, Tema 22',
'Em concurso para cargo administrativo comum, sem particularidade policial ou de inteligência, edital exclui candidato pelo simples fato de responder a inquérito. Não há previsão constitucionalmente adequada instituída em lei que sustente a restrição. Conforme o Tema 22 do STF:',[
'a restrição editalícia, nessas condições, não é legítima; responder ao inquérito não basta para a exclusão descrita.',
'a restrição é legítima se o edital for anterior à inscrição, pois a adesão ao concurso supre a ausência da previsão legal.',
'a restrição depende apenas de motivação da banca, que pode criar impedimento equivalente ao de lei por sua competência de seleção.',
'a restrição pode ser mantida se houver indiciamento, pois esse ato equivale ao trânsito em julgado para o acesso a cargo administrativo.',
'a restrição se torna legítima após homologação do concurso, pois esse ato convalida as condições de participação fixadas no edital.'
], 'O Tema 22 considera ilegítima a cláusula que restringe participação pelo simples inquérito ou ação penal sem previsão constitucionalmente adequada e instituída por lei. O caso afasta particularidades de carreiras de segurança. Edital, adesão, motivação ou homologação não substituem os pressupostos ausentes.',[
'Inscrever-se não torna válida cláusula incompatível com o parâmetro constitucional e legal.',
'Competência da banca não equivale a poder legislativo para criar essa restrição.',
'Indiciamento não equivale a condenação definitiva nem supre a falta de base descrita.',
'Homologação não convalida a condição de participação juridicamente inválida.'
]);
add(111,'CF, art. 5º, LXX; STF, Súmulas 629 e 630',
'Entidade de classe regularmente constituída pretende impetrar mandado de segurança coletivo sobre direito de uma parte de sua categoria, no âmbito de sua atuação. A autoridade exige autorização individual de cada beneficiário e interesse de toda a categoria. Segundo as Súmulas 629 e 630 do STF:',[
'a impetração pela entidade independe da autorização dos associados e pode veicular pretensão de apenas parte da categoria.',
'a autorização individual é dispensada, mas a pretensão precisa abranger todos os membros da categoria.',
'a pretensão pode abranger parte da categoria, mas cada beneficiário deve autorizar individualmente a impetração.',
'a impetração exige autorização individual e abrangência de toda a categoria, pois a entidade atua apenas como representante ordinária.',
'a dispensa de autorização só vale se a entidade converter a ação em mandado de segurança individual de cada beneficiário.'
], 'A Súmula 629 dispensa autorização dos associados na impetração coletiva por entidade de classe. A Súmula 630 admite pretensão que interesse a parte da categoria. Não se deve confundir essa legitimação coletiva com a representação ordinária do art. 5º, XXI, nem extrair requisitos adicionais da mera expressão coletivo.',[
'A Súmula 630 admite interesse de parte da categoria.',
'A Súmula 629 dispensa a autorização individual dos associados para essa impetração.',
'Confunde a legitimação para segurança coletiva com representação ordinária e contraria ambas as súmulas.',
'A dispensa opera na impetração coletiva, sem necessidade da conversão proposta.'
]);
add(113,'CF, art. 5º, LXXII; Lei 9.507/1997, art. 1º, parágrafo único',
'Empresa privada mantém banco com informações pessoais transmitidas a terceiros, sem uso privativo da entidade depositária. Após recusa documentada de corrigir dado do próprio interessado, examina-se habeas data. O fato de a mantenedora ser privada:',[
'não afasta por si o instrumento, pois o caráter público do banco pode resultar da transmissão a terceiros, nos termos da lei.',
'afasta o instrumento, pois caráter público exige propriedade estatal da entidade que armazena as informações.',
'afasta o instrumento para retificação, embora permita habeas data para conhecer informações desse mesmo banco.',
'impõe obter antes a transferência do banco à Administração, para que os dados se tornem constitucionalmente retificáveis.',
'torna suficiente a existência de interesse econômico do requerente, dispensados caráter público e relação dos dados com o próprio impetrante.'
], 'A Constituição alcança registros de entidades governamentais ou de caráter público. A Lei 9.507 considera de caráter público banco cujas informações sejam ou possam ser transmitidas a terceiros ou não sejam de uso privativo do depositário. A personalidade privada não afasta automaticamente habeas data relativo aos dados do próprio interessado.',[
'Caráter público do banco não exige que sua mantenedora seja entidade estatal.',
'O alcance a banco de caráter público também inclui retificação, não só conhecimento.',
'Não há necessidade de transferir o banco ao Estado para enquadrá-lo na garantia.',
'Interesse econômico não substitui os requisitos de objeto e caráter do banco.'
]);
add(119,'CF, art. 7º, XVI',
'Para hora normal de R$ 24,00, uma empresa paga R$ 30,00 por hora extraordinária efetivamente devida. Não há compensação nem norma mais favorável em discussão. Pelo mínimo constitucional, qual análise está correta?',[
'o mínimo é R$ 36,00 por hora extraordinária, de modo que o pagamento apresentado fica R$ 6,00 abaixo desse patamar.',
'o mínimo é R$ 30,00, pois o adicional constitucional de cinquenta por cento incide sobre metade da hora normal.',
'o mínimo é R$ 12,00 como valor total da hora extraordinária, porque cinquenta por cento substitui a hora normal.',
'o mínimo é R$ 48,00, porque a Constituição exige dobrar a hora normal em todo serviço extraordinário.',
'o pagamento é suficiente, pois qualquer diferença positiva em relação à hora normal atende ao inciso XVI.'
], 'O art. 7º, XVI, assegura remuneração extraordinária superior, no mínimo, em 50% à normal. Sobre R$ 24,00, o adicional mínimo é R$ 12,00 e o total R$ 36,00. Pagar R$ 30,00 corresponde a adicional de 25%, com insuficiência de R$ 6,00 por hora nas premissas apresentadas.',[
'Reduz indevidamente a base de cálculo do adicional mínimo.',
'Confunde o valor do adicional com a remuneração total da hora extraordinária.',
'O mínimo constitucional é acréscimo de 50%, não dobra geral.',
'Ser superior não basta: é preciso respeitar o acréscimo mínimo de 50%.'
]);
add(120,'ADCT, art. 10, II, b; STF, Tema 497',
'Empregada de contrato comum por prazo indeterminado já estava grávida quando foi dispensada sem justa causa. A gravidez só foi descoberta depois, e o empregador nega a garantia por desconhecê-la no momento da dispensa. Pelo Tema 497 do STF:',[
'o desconhecimento não afasta a proteção, pois a gravidez anterior à dispensa sem justa causa é o pressuposto objetivo indicado no precedente.',
'o desconhecimento afasta a proteção, porque a confirmação depende de comunicação prévia e formal ao empregador.',
'a proteção começa com a descoberta posterior e se encerra no parto, sem abranger o período constitucional após o nascimento.',
'a proteção exige provar que a dispensa foi motivada pela gravidez, além de demonstrar que ela já existia.',
'a proteção é substituída por licença sem remuneração quando a gestação não foi informada antes da rescisão.'
], 'O Tema 497 protege objetivamente a gestante cuja gravidez é anterior à dispensa sem justa causa, independentemente de prévio conhecimento ou comunicação. O art. 10, II, b, do ADCT estabelece a garantia até cinco meses após o parto. O caso não envolve outras modalidades contratuais ou justa causa.',[
'Comunicação prévia ao empregador não é condição da proteção objetiva reconhecida.',
'A descoberta não reduz o termo final constitucional ao momento do parto.',
'O precedente não exige provar intenção discriminatória na dispensa imotivada.',
'A falta de comunicação não converte a garantia em licença sem remuneração.'
]);
add(123,'CF, arts. 194, 196, 201 e 203',
'Uma proposta unifica o acesso a saúde, previdência e assistência social sob exigência geral de contribuição prévia. Seu fundamento é que as três integram a seguridade social e, por isso, devem ter idêntico regime de acesso. A análise constitucional deve:',[
'distinguir os regimes: a integração na seguridade não torna contributivos a saúde universal e o atendimento assistencial a quem necessitar.',
'aceitar a contribuição geral, pois o art. 194 transforma cada ação de seguridade em benefício previdenciário.',
'dispensar contribuição previdenciária em todos os casos, porque a universalidade da saúde se estende ao mesmo modo de acesso de qualquer benefício.',
'restringir a seguridade à assistência social, deixando saúde e previdência fora do conjunto constitucional integrado.',
'considerar contribuição requisito apenas da assistência, enquanto a previdência passa a ser garantida sem filiação ou contribuição.'
], 'Seguridade social integra saúde, previdência e assistência, mas não elimina suas diferenças: saúde é direito de todos; assistência é prestada a quem dela necessitar independentemente de contribuição; previdência observa regime contributivo e seus requisitos. Integração não equivale a identidade de acesso.',[
'O art. 194 não converte saúde e assistência em benefícios previdenciários contributivos.',
'Não se transfere a universalidade de acesso à saúde indistintamente aos requisitos previdenciários.',
'Saúde e previdência integram expressamente a seguridade social.',
'Inverte o caráter contributivo previdenciário e o assistencial independente de contribuição.'
]);
add(126,'CF, art. 7º, XVII',
'Para férias integrais com salário normal de R$ 3.600,00, sem outras parcelas ou norma mais favorável no caso, o setor calcula remuneração total de R$ 4.500,00. Pelo mínimo constitucional das férias anuais remuneradas:',[
'o total mínimo é R$ 4.800,00, pois o adicional de um terço corresponde a R$ 1.200,00.',
'o total mínimo é R$ 4.500,00, pois o adicional constitucional equivale a um quarto do salário.',
'o total mínimo é R$ 3.600,00, pois o terço corresponde a parte interna do salário já devido.',
'o total mínimo é R$ 1.200,00, pois o terço substitui a remuneração ordinária durante o descanso.',
'o total mínimo é R$ 5.400,00, pois o adicional de férias segue a mesma fração mínima das horas extras.'
], 'O art. 7º, XVII, prevê férias anuais remuneradas com pelo menos um terço a mais que o salário normal. Um terço de R$ 3.600,00 é R$ 1.200,00; somado ao salário, resulta em R$ 4.800,00. O cálculo informado usa acréscimo de 25% e fica abaixo do mínimo.',[
'O mínimo do inciso XVII é um terço, não um quarto.',
'O adicional é devido a mais que o salário normal, não incluído internamente nele.',
'Confunde o adicional com a remuneração total das férias.',
'O adicional mínimo de horas extras não substitui a fração constitucional de férias.'
]);
add(128,'CF, art. 8º, V',
'Trabalhador pede desligamento de sindicato. O estatuto autoriza a filiação voluntária, mas exige que o filiado permaneça até se aposentar, sob o argumento de que sua adesão inicial foi livre. A garantia constitucional:',[
'protege tanto não se filiar quanto não se manter filiado, de modo que a adesão inicial não elimina a liberdade de saída.',
'protege a escolha de ingresso, mas permite ao estatuto tornar irrevogável a permanência depois da filiação.',
'permite impor permanência se a direção sindical concordar em dispensar contribuições posteriores do trabalhador.',
'permite condicionar a saída a autorização do empregador, por envolver representação na relação de trabalho.',
'garante desfiliação apenas ao trabalhador que também mudar de categoria profissional ou deixar o emprego.'
], 'O art. 8º, V, assegura que ninguém será obrigado a filiar-se ou a manter-se filiado a sindicato. A liberdade de ingresso não legitima vinculação irrevogável posterior. O caso trata do vínculo associativo, sem resolver regimes distintos de contribuições e representação da categoria.',[
'A garantia abrange expressamente não se manter filiado.',
'Dispensa de contribuição não substitui o direito de desfiliar-se.',
'O empregador não recebe poder de autorizar o exercício dessa liberdade.',
'Mudança de categoria ou perda do emprego não são condições constitucionais gerais de desfiliação.'
]);
add(129,'CF, art. 9º, caput e § 2º',
'Em greve de empregados privados, a comissão registra possíveis abusos individuais. Um parecer afirma que a existência do direito de greve impede qualquer responsabilização por condutas praticadas no movimento. Conforme a Constituição:',[
'o direito de greve é assegurado, mas os abusos sujeitam os responsáveis às penas da lei, sem equiparar todo exercício da greve a abuso.',
'a garantia constitucional exclui a responsabilização por atos cometidos durante a greve, se a pauta for profissional.',
'a identificação de abuso individual elimina retroativamente o direito de greve de toda a categoria em movimentos futuros.',
'a responsabilização depende de autorização prévia da assembleia que convocou a greve, por ser titular do movimento.',
'a existência de lei disciplinadora transfere ao empregador a decisão sobre quais interesses os trabalhadores podem defender por greve.'
], 'O art. 9º assegura o direito aos trabalhadores e seu § 2º prevê consequências legais para abusos, atribuídas aos responsáveis. Proteção do movimento não é imunidade para qualquer conduta, assim como apurar um abuso não elimina abstratamente o direito constitucional da categoria.',[
'A pauta profissional não afasta a responsabilização por abuso prevista no § 2º.',
'Abuso individual não extingue o direito constitucional de toda a categoria.',
'Assembleia não condiciona a aplicação da lei aos responsáveis por abusos.',
'Os trabalhadores conservam a decisão sobre oportunidade e interesses nos termos constitucionais.'
]);
add(131,'CF, art. 5º, I, e art. 7º, XVIII a XX',
'Um parecer considera incompatível com igualdade entre homens e mulheres qualquer proteção constitucional específica à maternidade. Ao relacionar o art. 5º, I, com as normas constitucionais do trabalho, a interpretação deve:',[
'preservar a igualdade nos termos da Constituição e harmonizá-la com as proteções específicas que o próprio texto estabelece.',
'afastar a proteção à maternidade por ato administrativo, porque a igualdade revoga as distinções do art. 7º.',
'suspender a aplicação da igualdade enquanto houver normas protetivas diferentes para homens e mulheres.',
'concluir que qualquer distinção por sexo será válida se prevista em lei, sem exame de finalidade ou fundamento constitucional.',
'considerar igualdade apenas uma regra de acesso ao emprego, sem relevância para as demais posições jurídicas dos trabalhadores.'
], 'O art. 5º, I, prevê igualdade nos termos da Constituição, que também protege maternidade e estabelece garantias específicas. A leitura sistemática não permite considerar inválida a própria proteção constitucional nem validar toda distinção infraconstitucional sem justificação. Igualdade não se reduz à uniformidade abstrata.',[
'Ato administrativo não pode eliminar garantia constitucional específica por essa leitura isolada.',
'As normas devem ser harmonizadas, não suspendem a igualdade.',
'Ter forma de lei não torna qualquer discriminação constitucionalmente válida.',
'A igualdade em direitos e obrigações tem alcance mais amplo que o acesso ao emprego.'
]);
add(132,'CF, art. 5º, VIII',
'Duas pessoas invocam convicção política para não cumprir obrigação legal geral. A primeira aceita a prestação alternativa fixada em lei; a segunda também a recusa. Examinando a ressalva constitucional à proteção da convicção:',[
'as situações diferem: a ressalva reúne invocação para eximir-se da obrigação e recusa da alternativa legal, condição ausente na primeira.',
'as situações são idênticas, pois invocar a convicção já basta para qualquer privação de direitos, ainda que se aceite a alternativa.',
'a segunda está protegida da mesma forma, pois a Constituição permite escolher entre cumprir a alternativa e simplesmente reafirmar a convicção.',
'a primeira perde a proteção por aceitar a alternativa, enquanto a segunda a preserva ao manter coerência com a convicção.',
'a distinção depende de a convicção ser religiosa, pois o inciso VIII não contempla convicções políticas.'
], 'O inciso VIII protege crença e convicções filosóficas ou políticas, ressalvando a invocação para afastar obrigação legal geral acompanhada de recusa de prestação alternativa fixada em lei. Aceitar a alternativa diferencia a primeira situação. A questão delimita o pressuposto constitucional, sem impor consequência não examinada em procedimento próprio.',[
'Desconsidera a segunda condição expressa da ressalva.',
'A alternativa legal não se torna facultativa pela simples reafirmação da convicção.',
'Inverte o significado de cumprir ou recusar a prestação alternativa.',
'Convicção política é expressamente mencionada no dispositivo.'
]);
add(134,'CF, art. 5º, XIII',
'Uma autoridade administrativa exige qualificação profissional nova com base apenas em preferência do conselho local, sem apontar lei que a estabeleça. O interessado questiona a restrição ao exercício de trabalho. Pelo art. 5º, XIII, é relevante distinguir que:',[
'a liberdade profissional pode sujeitar-se às qualificações que a lei estabelecer, não à criação autônoma de condição sem fundamento legal.',
'a preferência do conselho substitui a lei sempre que a atividade envolver conhecimento especializado.',
'a existência de qualquer conselho torna constitucional toda exigência de qualificação por ele anunciada.',
'a liberdade profissional exclui até mesmo qualificações estabelecidas em lei, tornando irrelevante a fonte da exigência.',
'a condição pode resultar de deliberação coletiva do conselho, pois a reserva legal do inciso refere-se apenas à escolha do órgão fiscalizador.'
], 'O art. 5º, XIII, protege o exercício de trabalho, ofício ou profissão atendidas as qualificações que a lei estabelecer. A questão não afasta regulamentação legal nem seu detalhamento lícito: trata de condição criada autonomamente sem base legal, que não se legitima por preferência institucional ou decisão anterior.',[
'Especialização da atividade não substitui a exigência de fundamento legal pertinente.',
'A existência do conselho não dispensa o exame da base legal de suas exigências.',
'A Constituição admite qualificações legais, sem afastá-las de modo geral.',
'A reserva legal do inciso XIII refere-se às qualificações profissionais, não apenas à definição do órgão fiscalizador.'
]);
add(135,'CF, art. 5º, XXII e XXIII',
'Ao estudar uma medida sobre uso da propriedade, dois pareceres opõem garantia do direito e função social como se apenas uma pudesse ter proteção constitucional. A leitura conjunta dos incisos XXII e XXIII deve reconhecer que:',[
'o direito de propriedade é garantido e deve atender à função social, exigindo compatibilizar ambos os comandos na análise concreta.',
'a função social dispensa examinar a base constitucional da intervenção, bastando declaração administrativa de utilidade do uso proposto.',
'a garantia da propriedade afasta a função social quando o titular adquiriu o bem por contrato regularmente registrado.',
'a função social se reduz a obter lucro, bastando retorno financeiro para afastar os demais parâmetros constitucionais.',
'a função social só pode ser exigida após desapropriação, ficando o bem privado sujeito apenas à garantia de propriedade enquanto não for transferido.'
], 'Os incisos XXII e XXIII garantem a propriedade e impõem sua função social. A Constituição não apresenta uma cláusula como revogação da outra. Isso exige examinar o regime pertinente e os pressupostos de intervenções, sem confundir função social com lucro ou licença anual genérica.',[
'A função social não dispensa fundamento e pressupostos constitucionais da intervenção.',
'Aquisição regular não afasta o comando constitucional da função social.',
'Lucratividade não é definição suficiente da função social constitucional.',
'A função social incide sobre a propriedade privada e não depende de sua prévia transferência ao Estado.'
]);
add(137,'CF, art. 5º, XVII a XIX',
'Uma associação de fins lícitos recebe ordem administrativa que condiciona sua criação à aprovação do programa pela autoridade e determina quem poderá dirigir suas atividades internas. A análise da liberdade associativa deve considerar que:',[
'a criação independe de autorização e é vedada a interferência estatal em seu funcionamento, sem excluir os controles juridicamente cabíveis.',
'a aprovação prévia do programa é exigida, mas a direção só pode ser escolhida depois de registro judicial da associação.',
'a autorização é dispensada para a criação, mas a autoridade pode assumir a direção como condição de sua continuidade.',
'a liberdade associativa depende de a atividade ser partidária, ficando associações civis lícitas sujeitas a autorização discricionária.',
'a vedação de interferência impede qualquer decisão judicial sobre a associação, inclusive nas hipóteses previstas na Constituição.'
], 'Os incisos XVII a XIX protegem a associação lícita, a criação sem autorização e o funcionamento sem interferência estatal. Essa proteção não transforma a entidade em imune a controle jurídico: dissolução ou suspensão compulsória têm disciplina judicial constitucional própria. Aprovação política do programa e escolha administrativa da direção são incompatíveis com a garantia.',[
'Não se exige licença política prévia do programa associativo.',
'Dispensa de autorização não legitima ingerência na direção para permitir continuidade.',
'A liberdade também protege associações civis de fins lícitos, não apenas partidos.',
'A própria Constituição prevê hipóteses de decisão judicial sobre a associação.'
]);
add(140,'CF, art. 5º, XXI e LXX; STF, Súmula 629',
'Uma associação, expressamente autorizada, representa filiados em ação ordinária. Outro caso envolve entidade de classe que impetra mandado de segurança coletivo em favor de associados. Para evitar confusão entre os regimes, o parecer deve:',[
'distinguir a representação autorizada do inciso XXI da legitimação para segurança coletiva, que não exige a autorização individual dos associados.',
'transportar a exigência de autorização individual para toda segurança coletiva, por serem idênticas as duas situações processuais.',
'dispensar a autorização na representação ordinária pelo simples fato de a entidade usar nome coletivo na petição.',
'considerar a representação do inciso XXI limitada a atos extrajudiciais, excluindo a ação ordinária do primeiro caso.',
'condicionar ambas as situações à transformação da associação em sindicato, por ser ele o único legitimado constitucional coletivo.'
], 'O inciso XXI trata da representação judicial ou extrajudicial por entidade associativa expressamente autorizada. A segurança coletiva do inciso LXX tem legitimação própria; a Súmula 629 dispensa autorização dos associados para impetração pela entidade de classe. Não é adequado importar automaticamente requisitos entre os regimes.',[
'A Súmula 629 afasta a autorização individual na segurança coletiva descrita.',
'Nome coletivo na peça não elimina a exigência do regime de representação ordinária.',
'O inciso XXI menciona expressamente representação judicial e extrajudicial.',
'A Constituição também contempla entidades de classe e associações nas condições pertinentes.'
]);
add(141,'CF, art. 5º, XXXIX',
'Um fato era penalmente atípico quando praticado. Lei posterior passa a defini-lo como crime e estabelece pena; a acusação pretende aplicá-la ao fato anterior por sua relevância social, sem hipótese de lei mais benéfica. O limite constitucional é:',[
'a exigência de lei anterior que defina o crime e de prévia cominação legal da pena, não suprida pela relevância social posterior.',
'a exigência apenas de que a lei exista no momento da denúncia, ainda que seja posterior à conduta anteriormente atípica.',
'a possibilidade de aplicar a lei nova se o juiz considerar que o fato já merecia reprovação social quando praticado.',
'a possibilidade de usar a pena nova sem o crime novo, porque a anterioridade alcança apenas a definição da conduta.',
'a exigência apenas de que a lei exista antes da sentença, pois é nesse momento que se verifica a tipicidade do fato passado.'
], 'O art. 5º, XXXIX, exige lei anterior definidora do crime e prévia cominação legal da pena. Não se pode converter o fato antes atípico em crime mediante lei posterior desfavorável. Denúncia, sentença ou reprovação social não substituem a anterioridade em relação à conduta.',[
'Lei existente na denúncia não supre a falta de anterioridade à conduta.',
'Reprovação social não substitui definição legal anterior do crime.',
'A garantia também exige prévia cominação da pena.',
'A data da sentença não é o marco que legitima criminalização retroativa desfavorável.'
]);
add(142,'CF, art. 5º, XL; Código Penal, art. 2º, parágrafo único',
'Após condenação transitada em julgado, lei penal nova reduz de forma inequivocamente mais favorável o tratamento do fato, sem combinar trechos de regimes distintos. A defesa pede sua aplicação. Na garantia de retroatividade benéfica:',[
'a definitividade da condenação não impede, por si, a aplicação da lei posterior mais favorável ao condenado.',
'a coisa julgada impede qualquer efeito da lei mais favorável, que só alcança processos sem sentença.',
'a lei nova só alcança fatos posteriores, pois a exceção constitucional se aplica exclusivamente a normas de procedimento.',
'a retroatividade exige que o condenado ainda não tenha iniciado o cumprimento da pena.',
'a aplicação depende de consentimento da vítima, condição constitucional da revisão de pena já definitiva.'
], 'O art. 5º, XL, admite retroatividade da lei penal para beneficiar o réu. O art. 2º, parágrafo único, do Código Penal alcança fatos anteriores mesmo com sentença condenatória transitada em julgado. A questão afasta mistura de leis e controvérsia sobre o caráter benéfico, sem criar requisito de consentimento da vítima.',[
'A sentença definitiva não exclui a incidência da lei penal mais favorável nessa hipótese.',
'A exceção também alcança lei penal material benéfica.',
'Início da execução não é o limite geral proposto para essa retroatividade.',
'Consentimento da vítima não é condição constitucional dessa garantia.'
]);
add(146,'CF, art. 5º, XLVIII',
'Uma comissão precisa identificar os três critérios expressamente mencionados no art. 5º, XLVIII, para cumprimento de pena em estabelecimentos distintos. Sem confundir a enumeração constitucional com outros critérios de execução previstos em lei, deve indicar:',[
'natureza do delito, idade e sexo do apenado.',
'natureza do delito, reincidência e tempo restante de pena.',
'regime de cumprimento, comportamento carcerário e idade.',
'quantidade de pena, primariedade e natureza da ação penal.',
'sexo do apenado, regime inicial e duração da condenação.'
], 'O inciso XLVIII enumera natureza do delito, idade e sexo do apenado. Outros dados podem ter importância na execução conforme o regime jurídico, mas não substituem a identificação da tríade expressa pedida. A questão não afirma que esses sejam os únicos critérios legais de classificação penitenciária.',[
'Reincidência e tempo restante não compõem a tríade expressa do inciso.',
'Regime e comportamento não substituem natureza do delito e sexo nessa enumeração.',
'O conjunto não corresponde aos critérios textuais do inciso XLVIII.',
'Regime inicial e duração não substituem natureza do delito e idade no texto pedido.'
]);
add(149,'CF, art. 5º, LXIII e LXIV',
'Um preso é informado de que pode permanecer calado. A autoridade, entretanto, recusa identificar os responsáveis por sua prisão e por seu interrogatório policial, alegando que o aviso sobre silêncio já satisfaz a proteção constitucional. A análise correta é:',[
'as garantias são distintas: informar o silêncio não substitui o direito de identificar os responsáveis pela prisão ou pelo interrogatório policial.',
'a informação sobre silêncio substitui a identificação, pois os incisos protegem alternativamente o mesmo direito.',
'a identificação alcança apenas o juiz do processo, não os responsáveis pela captura ou pelo interrogatório policial.',
'o direito de identificação surge após a denúncia, ficando a garantia anterior restrita ao nome da unidade policial.',
'a identificação depende de o preso responder ao interrogatório, porque a opção pelo silêncio dispensa essa informação.'
], 'O inciso LXIII protege informação de direitos, silêncio e assistência; o LXIV assegura identificação dos responsáveis pela prisão ou pelo interrogatório policial. Não são prestações alternativas nem existe condicionamento à fala do preso. O caso não apresenta situação excepcional de proteção de identidade que exigisse análise própria.',[
'As garantias são cumulativas, não intercambiáveis.',
'O inciso LXIV menciona os responsáveis pela prisão e pelo interrogatório policial.',
'O direito não é postergado constitucionalmente até a denúncia.',
'Exercer silêncio não elimina o direito à informação sobre os responsáveis.'
]);
add(150,'CF, art. 5º, LXV e LXVI',
'Em um caso, a prisão foi reconhecida como ilegal. Em outro, a prisão é legal, mas a lei admite liberdade provisória e seus requisitos estão presentes. Ao distinguir os mecanismos constitucionais, devem-se relacionar os casos, respectivamente, a:',[
'relaxamento da prisão ilegal e liberdade provisória, sem tratar a segunda como convalidação da primeira.',
'liberdade provisória e relaxamento, pois o relaxamento pressupõe prisão legal com requisitos de soltura.',
'liberdade provisória em ambos, exigida fiança também para fazer cessar a ilegalidade já reconhecida.',
'relaxamento em ambos, porque toda possibilidade legal de soltura significa que a captura original foi ilícita.',
'relaxamento após cumprir prazo mínimo de custódia no primeiro e soltura apenas depois da denúncia no segundo.'
], 'O inciso LXV determina relaxamento imediato da prisão ilegal pela autoridade judiciária. O LXVI protege quem se enquadra na liberdade provisória legal, com ou sem fiança. Prisão ilegal e prisão legal que admite soltura possuem pressupostos diferentes; exigir fiança para sanar a ilegalidade confunde os institutos.',[
'Inverte os pressupostos constitucionais dos mecanismos.',
'Fiança não é requisito para relaxar a prisão reconhecidamente ilegal.',
'Admissão de liberdade provisória não demonstra ilicitude da prisão inicial.',
'O relaxamento é imediato e não há a exigência geral de denúncia no segundo caso.'
]);
add(152,'CF, arts. 21, II, 49, II, e 84, XIX e XX',
'Diante de agressão estrangeira, com o Congresso em funcionamento regular, um parecer concentra no Presidente tanto declarar guerra quanto autorizar a declaração, dispensando a participação parlamentar. À luz da distribuição constitucional:',[
'a atribuição material da União envolve competências distintas: o Presidente declara guerra, mas o Congresso participa pela autorização prevista na Constituição.',
'a competência material da União exclui participação do Congresso, reservada à elaboração de leis penais em tempo de guerra.',
'o Congresso declara a guerra por lei ordinária e o Presidente apenas sanciona a lei, sem competência própria de declaração.',
'a autorização congressual é exigida para celebrar a paz, mas a agressão permite declarar guerra sem participação parlamentar mesmo com o Congresso funcionando.',
'a autorização legislativa pode ser substituída por decreto presidencial, por envolver competência exclusiva de direção diplomática.'
], 'O art. 21, II, enumera a atribuição material da União; os arts. 49, II, e 84, XIX e XX, distribuem a participação do Congresso e do Presidente. Declarar guerra e autorizar sua declaração não são a mesma competência institucional. O enunciado exclui a situação excepcional de referendo posterior indicada no texto.',[
'A competência material federativa não apaga o controle parlamentar expresso.',
'Inverte os papéis de declarar e autorizar e reduz a função presidencial à sanção de lei ordinária.',
'A agressão estrangeira não dispensa a autorização no cenário de funcionamento regular indicado.',
'Decreto presidencial não substitui a autorização exigida na situação ordinária descrita.'
]);
add(153,'CF, art. 23, VI e parágrafo único',
'União, Estado e Município organizam ações de combate à poluição. Um parecer afirma que competência comum significa escolher um único titular definitivo e retirar dos demais a proteção ambiental. A interpretação adequada é:',[
'a competência comum admite atuação cooperativa dos entes; as normas de cooperação não se confundem com eliminar a titularidade constitucional dos demais.',
'a competência comum se exaure quando um ente age primeiro, ficando os demais impedidos de atuar sobre a mesma finalidade.',
'a proteção ambiental comum se transforma em competência privativa da União sempre que houver cooperação financeira federal.',
'a competência comum impede qualquer coordenação, porque cada ente deve atuar sem comunicação para preservar autonomia.',
'a proteção ambiental é atividade legislativa do art. 23, cabendo ao Município apenas financiar a edição de normas estaduais.'
], 'O art. 23, VI, prevê proteção ambiental e combate à poluição como competência material comum. Seu parágrafo único prevê leis complementares de cooperação, voltadas ao equilíbrio do desenvolvimento e bem-estar nacional. Coordenar atribuições e execução não equivale a eliminar por parecer a competência constitucional compartilhada.',[
'A primeira atuação não extingue automaticamente as competências dos outros entes.',
'Financiamento federal não altera por si a repartição constitucional da matéria.',
'Autonomia convive com coordenação e cooperação, expressamente previstas.',
'O caso trata de execução material comum, não de legislação do art. 23.'
]);
add(154,'CF, art. 24, §§ 2º e 3º',
'Em matéria de competência concorrente, inexiste lei federal sobre normas gerais. O Estado pretende legislar para atender suas peculiaridades. A União sustenta que ele deve aguardar indefinidamente lei federal para poder produzir qualquer norma. O texto constitucional prevê:',[
'competência legislativa plena estadual para atender às peculiaridades, enquanto faltar a lei federal sobre normas gerais.',
'competência apenas administrativa estadual, mesmo sem norma geral federal, pois legislar depende de delegação da União.',
'competência plena dependente de autorização judicial para cada lei estadual a editar.',
'competência suplementar apenas depois da lei federal, tornando inconstitucional qualquer norma estadual anterior.',
'competência plena definitiva que impede futura incidência de normas gerais federais sobre a matéria.'
], 'O art. 24, § 3º, autoriza competência legislativa plena dos Estados para suas peculiaridades quando inexiste lei federal de normas gerais. Essa possibilidade evita o bloqueio normativo descrito, mas não impede a superveniência de norma geral federal e seus efeitos do § 4º.',[
'O § 3º contempla competência legislativa, sem depender da delegação proposta.',
'Não existe autorização judicial individual como requisito geral dessa competência.',
'A ausência de lei federal é justamente a hipótese de competência plena do § 3º.',
'A competência plena na lacuna não elimina os efeitos de futura norma geral federal.'
]);
add(155,'CF, art. 24, § 4º',
'Lei estadual validamente editada na falta de normas gerais federais contém regras A e B. Posteriormente surge lei federal de normas gerais, sendo A incompatível e B compatível com ela. Pelo efeito constitucional da superveniência:',[
'suspende-se a eficácia da regra A no conflito, sem revogação integral automática da lei estadual nem suspensão da parte compatível B.',
'a lei estadual inteira é revogada, inclusive B, porque a competência plena estadual não admite preservação de disposições.',
'A e B permanecem eficazes contra a norma federal, pois a anterioridade estadual lhe confere precedência legislativa permanente.',
'a regra A se torna nula desde sua edição original, exigindo desfazer todos os efeitos passados por causa da norma federal posterior.',
'a lei federal só produz efeito após a Assembleia estadual ratificá-la, até quando ambas as regras prevalecem integralmente.'
], 'O art. 24, § 4º, determina suspensão da eficácia da lei estadual no que contrariar a norma geral federal superveniente. O efeito não é revogação integral automática: a incompatibilidade delimita a suspensão. A regra B compatível não é atingida por esse fundamento.',[
'Troca suspensão delimitada por revogação integral, atingindo indevidamente B.',
'Anterioridade não imuniza norma estadual contra os efeitos das normas gerais supervenientes.',
'A incompatibilidade superveniente não significa invalidade originária automática nem desfazimento geral dos efeitos anteriores.',
'A eficácia da norma federal não depende dessa ratificação estadual.'
]);
add(157,'CF, art. 31, caput e § 1º',
'O Município mantém sistema de controle interno no Executivo. Um parecer considera que esse sistema substitui a fiscalização externa da Câmara, dispensando o auxílio do órgão de contas competente. Na arquitetura constitucional municipal:',[
'o controle interno do Executivo convive com controle externo do Legislativo municipal, exercido com o auxílio constitucionalmente previsto do órgão de contas.',
'o controle interno substitui o externo quando o Executivo publicar relatórios anuais, dispensando fiscalização parlamentar.',
'o controle externo cabe ao Executivo com auxílio da Câmara, enquanto o órgão de contas executa o controle interno municipal.',
'o órgão de contas assume integralmente o papel do Legislativo, ficando a Câmara limitada a solicitar documentos sem função de fiscalização.',
'os controles interno e externo são alternativas escolhidas pela lei orgânica, que pode instituir apenas um deles.'
], 'O art. 31 prevê fiscalização pelo Legislativo municipal mediante controle externo e pelos sistemas de controle interno do Executivo, na forma da lei. O § 1º disciplina o auxílio dos órgãos de contas. Publicar relatório interno não elimina a fiscalização externa, e o auxílio técnico não substitui integralmente a Câmara.',[
'Relatório interno não suprime o controle externo constitucional.',
'Inverte a titularidade dos controles interno e externo.',
'O auxílio do órgão de contas não apaga a função fiscalizadora do Legislativo municipal.',
'A Constituição prevê os dois controles, não opção local de excluir um deles.'
]);
add(159,'CF, art. 31, § 3º',
'A Prefeitura disponibiliza as contas anuais durante trinta dias e aceita questionamentos apenas de eleitores domiciliados no Município. Um contribuinte questiona esses dois limites. Segundo o art. 31, § 3º, deve-se considerar:',[
'disponibilidade anual por sessenta dias a qualquer contribuinte, para exame e apreciação, com questionamento de legitimidade nos termos da lei.',
'disponibilidade anual por trinta dias, limitada a eleitores locais, porque a fiscalização depende da capacidade eleitoral.',
'disponibilidade anual por sessenta dias, mas o questionamento constitucional é reservado a vereadores ou partidos com representação na Câmara.',
'disponibilidade por quinze dias após cada eleição, admitida a qualquer residente independentemente da periodicidade anual das contas.',
'disponibilidade anual por noventa dias apenas para quem demonstrar crédito líquido contra o Município.'
], 'O art. 31, § 3º, prevê sessenta dias anualmente à disposição de qualquer contribuinte, para exame e apreciação, com possibilidade de questionar a legitimidade nos termos da lei. Não reserva essa faculdade a eleitores domiciliados, vereadores ou credores. Isso não afasta outros deveres legais de transparência.',[
'Prazo e restrição eleitoral não correspondem ao dispositivo.',
'O texto assegura a faculdade a qualquer contribuinte, não apenas agentes políticos.',
'A periodicidade é anual e o prazo é sessenta dias, não vinculado apenas a eleições.',
'O texto não exige crédito contra o Município nem fixa noventa dias.'
]);
add(160,'CF, arts. 34, IV, e 36, I',
'O Poder Legislativo de um Estado está impedido de exercer livremente suas funções por coação. Examina-se intervenção federal para garantir esse exercício. Ao distinguir o procedimento aplicável ao Legislativo do previsto para coação ao Judiciário, a Constituição exige:',[
'solicitação do Poder Legislativo coacto ou impedido; para coação ao Judiciário, o art. 36, I, prevê requisição do STF.',
'requisição do STJ para o Legislativo e solicitação do governador para o Judiciário, por serem hipóteses de controle estadual.',
'representação obrigatória do PGR em ambos os casos, como procedimento uniforme de toda intervenção federal.',
'requisição do Tribunal de Justiça local, em substituição à solicitação do Legislativo coacto, por se tratar de função estadual.',
'solicitação do governador como requisito de qualquer intervenção, mesmo quando o próprio Legislativo estiver impedido.'
], 'O art. 34, IV, prevê garantia do livre exercício dos Poderes estaduais. O art. 36, I, distingue solicitação do Legislativo ou Executivo coacto ou impedido e requisição do STF quando a coação recai sobre o Judiciário. Não se deve substituir essa hipótese por procedimento de outro fundamento de intervenção.',[
'Troca as autoridades e os mecanismos previstos no art. 36, I.',
'A representação do PGR tem hipóteses próprias, não é procedimento uniforme de toda intervenção.',
'Para coação ao Legislativo, a regra é solicitação desse Poder, não requisição substitutiva do Tribunal de Justiça.',
'O dispositivo admite solicitação do Legislativo coacto, sem exigir a substituição pelo governador.'
]);
add(161,'CF, art. 35, I',
'Município deixa de pagar dívida fundada por dois anos consecutivos, sem motivo de força maior. Ao examinar intervenção estadual com esse fundamento específico, qual comparação preserva os requisitos constitucionais?',[
'o caso corresponde à hipótese do art. 35, I; não bastaria, pelo mesmo fundamento, atraso de um ano ou mera ocorrência de dois atrasos não consecutivos.',
'o caso exige três anos consecutivos, pois dois anos só autorizam a intervenção quando se trata de qualquer despesa corrente.',
'o caso depende de atraso em dois anos alternados, pois a Constituição afasta o requisito de consecutividade para dívida fundada.',
'o caso não admite intervenção estadual, reservada a dívida externa do Estado perante a União.',
'o caso admite intervenção mesmo com força maior demonstrada, pois essa circunstância não integra a hipótese constitucional.'
], 'O art. 35, I, contempla falta de pagamento, sem motivo de força maior, por dois anos consecutivos, da dívida fundada municipal. Espécie de dívida, duração, consecutividade e ausência de força maior são relevantes. A questão não afirma que esse seja o único fundamento constitucional possível de intervenção estadual.',[
'Altera o prazo e substitui dívida fundada por despesa corrente em geral.',
'A Constituição exige anos consecutivos para essa hipótese.',
'O art. 35 prevê intervenção estadual nos Municípios nesse caso delimitado.',
'Ausência de força maior é elemento expresso da hipótese.'
]);
add(162,'CF, art. 29, caput',
'Uma Câmara de quinze vereadores discute a votação de sua lei orgânica. Pretende aprová-la em dois turnos, com nove votos em cada um e intervalo de dez dias. Comparando os parâmetros constitucionais, o defeito identificado é:',[
'o quórum: dois terços dos quinze membros correspondem a dez votos; dois turnos e interstício mínimo de dez dias são os parâmetros previstos.',
'o número de turnos: exige-se votação única, embora nove votos atendam ao quórum de maioria absoluta constitucional.',
'o intervalo: exige-se trinta dias, embora nove votos correspondam ao quórum constitucional de três quintos.',
'a base do quórum: a aprovação depende de dois terços dos presentes, independentemente do número de membros da Câmara.',
'a espécie de votação: a Constituição exige referendo popular substitutivo dos dois turnos parlamentares.'
], 'O art. 29 exige dois turnos, interstício mínimo de dez dias e aprovação por dois terços dos membros da Câmara, que a promulga. Em quinze membros, o quórum é dez. Nove votos não bastam, ainda que os demais parâmetros apresentados estejam atendidos.',[
'São exigidos dois turnos e quórum de dois terços, não maioria absoluta.',
'O intervalo mínimo é dez dias e o quórum é dois terços, não três quintos.',
'O texto usa membros da Câmara, não apenas presentes.',
'O caput não substitui os turnos parlamentares por referendo obrigatório.'
]);
add(165,'CF, arts. 22, I, e 25, § 1º',
'Estado edita disciplina geral de direito civil sem autorização constitucional pertinente, alegando competência remanescente porque o tema tem efeitos regionais. A matéria, porém, está expressamente incluída na competência legislativa privativa da União. A competência remanescente:',[
'não autoriza invadir reserva constitucional da União; a ausência de vedação ao Estado deve ser lida no conjunto da repartição de competências.',
'afasta a reserva federal quando o Estado comprova repercussão econômica dentro de suas fronteiras.',
'permite legislar sobre direito civil enquanto não existir lei estadual anterior sobre o mesmo assunto.',
'transforma a competência privativa federal em concorrente por decisão da Assembleia Legislativa.',
'permite substituir a autorização por lei complementar federal pela anuência do Congresso em decreto legislativo.'
], 'O art. 25, § 1º, não é autorização para exercer competências atribuídas privativamente a outro ente. Direito civil consta do art. 22, I. Peculiaridade regional ou deliberação estadual não altera por si essa repartição, observadas as hipóteses constitucionais próprias de autorização quando cabíveis.',[
'Repercussão regional não elimina automaticamente a reserva constitucional federal.',
'Falta de lei estadual anterior não cria competência sobre matéria reservada à União.',
'Assembleia não pode converter unilateralmente a classificação constitucional.',
'A autorização específica do art. 22, parágrafo único, exige lei complementar, não simples anuência em decreto legislativo.'
]);
add(166,'CF, art. 37, caput',
'Uma comissão quer transcrever apenas os cinco princípios expressos no caput do art. 37, sem negar a relevância jurídica de outros princípios. Qual conjunto atende a essa tarefa específica?',[
'Legalidade, impessoalidade, moralidade, publicidade e eficiência.',
'Legalidade, impessoalidade, proporcionalidade, publicidade e eficiência.',
'Legalidade, segurança jurídica, moralidade, publicidade e eficiência.',
'Legalidade, impessoalidade, moralidade, motivação e eficiência.',
'Legalidade, impessoalidade, moralidade, publicidade e razoabilidade.'
], 'O caput do art. 37 enumera legalidade, impessoalidade, moralidade, publicidade e eficiência. Proporcionalidade, segurança jurídica, motivação e razoabilidade possuem relevância no Direito Administrativo, mas não substituem os nomes da enumeração textual solicitada.',[
'Proporcionalidade substitui indevidamente moralidade na transcrição do caput.',
'Segurança jurídica substitui impessoalidade, que é expressa no caput.',
'Motivação substitui publicidade na lista textual pedida.',
'Razoabilidade não substitui eficiência na enumeração expressa.'
]);
add(167,'CF, art. 37, II e V',
'Um parecer compara nomeação para cargo efetivo e para cargo em comissão legalmente declarado de livre nomeação e exoneração, com atribuições compatíveis com o art. 37, V. Sem tratar de outras hipóteses excepcionais, a distinção é:',[
'a investidura efetiva depende de concurso; a nomeação comissionada descrita é a ressalva expressa do inciso II, sem afastar os demais limites constitucionais.',
'a aprovação em concurso é dispensável em ambos quando a autoridade demonstrar confiança pessoal no nomeado.',
'a nomeação comissionada exige concurso idêntico ao efetivo, sendo livre apenas a escolha da lotação após a aprovação.',
'a nomeação comissionada gera, após três anos, a mesma estabilidade constitucional do cargo efetivo.',
'a investidura efetiva pode ser feita por livre escolha se a lei do cargo mencionar direção, mesmo sem transformá-lo em comissão.'
], 'O art. 37, II, exige concurso para cargo ou emprego público e ressalva nomeações para cargos em comissão declarados em lei de livre nomeação e exoneração. Essa ressalva não dispensa limites do inciso V e outros parâmetros nem produz a estabilidade própria de servidor efetivo do art. 41.',[
'Confiança pessoal não dispensa concurso para provimento efetivo.',
'A ressalva constitucional da comissão não é mera escolha de lotação após concurso igual.',
'Cargo exclusivamente comissionado não adquire estabilidade do art. 41 pelo decurso de três anos.',
'Mencionar direção não autoriza livre provimento de cargo que permanece efetivo.'
]);
add(168,'CF, art. 37, V',
'Servidor aprovado em seleção temporária, sem cargo efetivo, é indicado para função de confiança. O gestor invoca a experiência no órgão e equipara o vínculo temporário ao efetivo para essa finalidade. Segundo o art. 37, V:',[
'experiência e vínculo temporário não satisfazem a reserva da função de confiança a servidor ocupante de cargo efetivo.',
'o vínculo temporário satisfaz a reserva porque a Constituição considera efetivo quem presta serviço pessoal diretamente ao órgão.',
'a aprovação em seleção simplificada equivale a cargo efetivo para toda designação interna de confiança.',
'a reserva pode ser afastada por portaria se as atribuições forem de chefia e houver declaração de necessidade.',
'a função de confiança pode ser atribuída a qualquer servidor remunerado, porque o requisito de efetividade só incide sobre cargos em comissão.'
], 'O inciso V reserva funções de confiança aos ocupantes de cargo efetivo. Vínculo temporário, experiência e aprovação em seleção simplificada não se confundem com essa condição. A natureza de chefia é relevante para as atribuições, mas não substitui o requisito de acesso à função.',[
'Prestação pessoal ao órgão não converte contratação temporária em cargo efetivo.',
'Seleção temporária não produz a efetividade constitucional exigida.',
'Portaria não pode afastar o requisito constitucional por necessidade administrativa.',
'Inverte o regime da função de confiança e dos cargos em comissão.'
]);
add(169,'CF, art. 37, II e V; STF, Tema 1010',
'Lei cria cargos comissionados denominados assessoria, mas lhes atribui atendimento rotineiro, protocolo e digitação, sem direção, chefia ou assessoramento de confiança. A defesa sustenta que o nome do cargo basta. À luz do Tema 1010 do STF:',[
'a denominação não basta: cargos em comissão não se prestam ao desempenho de atividades burocráticas, técnicas ou operacionais como as descritas.',
'o nome assessoria torna qualquer atividade burocrática uma função constitucional de assessoramento.',
'a existência de atribuições na lei permite livre nomeação para qualquer atividade, dispensado examinar sua natureza.',
'o vício é sanado se os nomeados tiverem curso superior, pois escolaridade substitui a necessidade de atribuição comissionável.',
'a rotina operacional justifica comissão quando o órgão tiver muitos usuários, sem necessidade de relação de confiança qualificada.'
], 'O Tema 1010 exige adequação das atribuições de direção, chefia ou assessoramento e não admite comissão para tarefas burocráticas, técnicas ou operacionais. Também contempla confiança, proporcionalidade e descrição legal clara. Dar à rotina o rótulo de assessoria não a transforma na exceção constitucional ao concurso.',[
'Rótulo do cargo não altera por si a natureza real das tarefas.',
'Previsão em lei não dispensa compatibilidade material com os incisos II e V.',
'Diploma de nível superior não substitui os requisitos da criação de comissão.',
'Volume de atendimento não transforma rotina operacional em assessoramento de confiança.'
]);
add(171,'CF, art. 37, IV',
'Há concurso anterior ainda válido e candidatos aprovados na carreira. O órgão pretende convocar aprovados em novo concurso antes dos anteriores, sem apontar distinção juridicamente pertinente entre as vagas. Ao aplicar a prioridade do art. 37, IV:',[
'a abertura do novo concurso não elimina a prioridade constitucional dos aprovados anteriores no período protegido, sem que isso signifique nomear automaticamente todos os classificados.',
'a homologação do novo concurso extingue a prioridade do anterior mesmo durante sua validade.',
'a prioridade alcança apenas quem já tomou posse, ficando a ordem entre aprovados sem nomeação inteiramente discricionária.',
'a realização de nova prova transforma todos os aprovados anteriores em cadastro sem qualquer proteção constitucional.',
'a prioridade confere direito imediato a qualquer cargo do órgão, ainda que estranho à carreira para a qual houve aprovação.'
], 'O art. 37, IV, assegura prioridade sobre novos concursados para cargo ou emprego na carreira, no prazo constitucionalmente protegido. Não se deve confundir prioridade contra preterição com direito automático de todo classificado à nomeação, nem com direito a cargos de carreiras diferentes.',[
'Novo concurso não extingue por si a prioridade ainda incidente do anterior.',
'A proteção diz respeito à convocação do aprovado, não apenas a quem já tomou posse.',
'Realizar nova prova não elimina a proteção do concurso anterior válido.',
'A prioridade se refere à carreira pertinente, não a qualquer cargo do órgão.'
]);
add(172,'CF, art. 37, X',
'Projeto pretende alterar remuneração de servidores por decreto após previsão genérica de recursos na lei orçamentária. O parecer afirma que o orçamento substitui lei remuneratória específica e exame de iniciativa. A regra constitucional exige:',[
'lei específica, observada a iniciativa privativa em cada caso; disponibilidade orçamentária não substitui esses requisitos.',
'apenas previsão na lei orçamentária, que delega ao Executivo a escolha de qualquer alteração remuneratória.',
'decreto publicado, pois a publicidade do ato elimina a exigência de lei específica quando houver recursos.',
'lei específica de iniciativa livre de qualquer parlamentar, independentemente de qual Poder ou carreira esteja envolvido.',
'resolução do conselho de política de pessoal, cuja competência constitucional permitiria dispensar a lei específica para alterar remuneração.'
], 'O art. 37, X, prevê fixação ou alteração por lei específica, observada a iniciativa privativa em cada caso. A existência de recursos é questão relevante, mas não converte autorização orçamentária genérica em lei de remuneração nem afasta a iniciativa constitucionalmente reservada.',[
'Previsão orçamentária não autoriza qualquer alteração por escolha infralegal.',
'Publicação do decreto não supre a espécie normativa exigida.',
'O texto preserva iniciativa privativa conforme o caso, não iniciativa parlamentar irrestrita.',
'O conselho de política de pessoal não substitui a lei específica exigida pelo art. 37, X.'
]);
add(173,'CF, art. 37, XI',
'Um material confunde teto geral remuneratório com limites próprios de determinados âmbitos federativos. Ao indicar a referência constitucional geral, sem pretender afastar subtetos ou regimes específicos, deve usar o subsídio mensal, em espécie, dos:',[
'Ministros do Supremo Tribunal Federal.',
'Ministros do Superior Tribunal de Justiça.',
'Ministros do Tribunal de Contas da União.',
'Governadores dos Estados e do Distrito Federal.',
'Presidentes dos Tribunais de Justiça estaduais.'
], 'O art. 37, XI, adota como referência geral o subsídio mensal, em espécie, dos Ministros do STF. O mesmo regime constitucional contém limites próprios em âmbitos e situações determinados; por isso, identificar a referência geral não autoriza tratá-la como único parâmetro operacional de toda remuneração.',[
'O STJ não é a referência do teto geral do inciso XI.',
'O TCU não fornece a referência remuneratória geral pedida.',
'Governador pode ser referência específica, mas não a geral nacional pedida.',
'Presidência de TJ não substitui o subsídio dos Ministros do STF como teto geral.'
]);
add(174,'CF, art. 37, XVI, a',
'Professora pretende exercer dois cargos públicos de docência, com compatibilidade de horários e observância dos demais limites. Um parecer nega a hipótese porque os vínculos pertencem a entes federativos diferentes. Pelo art. 37, XVI, a:',[
'a exceção de dois cargos de professor não exige que os dois pertençam ao mesmo ente federativo.',
'a acumulação é admitida apenas entre cargos do mesmo ente, requisito constitucional que não pode ser afastado.',
'a acumulação exige que um dos cargos seja técnico ou científico, vedada a combinação de duas docências.',
'a exceção admite três cargos docentes quando distribuídos entre União, Estado e Município.',
'a acumulação depende de abandonar a remuneração de um cargo, mesmo preenchida a hipótese constitucional de dois professores.'
], 'O inciso XVI, a, admite dois cargos de professor com compatibilidade de horários e os demais limites aplicáveis. Não impõe identidade de ente federativo. A exceção remunerada não autoriza terceiro cargo nem se confunde com a hipótese da alínea b, hoje ampliada pela EC 138/2025.',[
'Identidade de ente não consta como requisito dessa hipótese.',
'Dois cargos de professor são hipótese expressa da alínea a.',
'A distribuição entre entes não amplia o número de cargos autorizado.',
'A exceção é de acumulação remunerada, sem essa renúncia obrigatória geral.'
]);
add(175,'CF, art. 37, XVI, c',
'Dois cargos públicos pretendidos por uma pessoa são privativos de profissionais de saúde com profissões regulamentadas. Há compatibilidade de horários. Um deles possui denominação administrativa, mas suas atribuições e requisitos legais continuam privativos de profissão regulamentada de saúde. Na análise da exceção constitucional:',[
'devem ser examinados a privatividade e os requisitos legais dos cargos, não apenas seu nome; esses são elementos relevantes da hipótese de saúde.',
'qualquer cargo lotado em hospital satisfaz a exceção, ainda que não seja privativo de profissão de saúde regulamentada.',
'a exceção exige que ambos os cargos tenham o mesmo nome e pertençam ao mesmo estabelecimento de saúde.',
'a compatibilidade de horários, por si, permite acumular quaisquer dois cargos administrativos, sem examinar a profissão exigida.',
'a hipótese exige que um cargo seja de professor, porque a Constituição não prevê combinação específica de dois vínculos de saúde.'
], 'O art. 37, XVI, c, contempla dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas e compatibilidade de horários, observados os demais limites. Lotação hospitalar ou rótulo do cargo não substituem análise de suas atribuições e requisitos. Aqui esses dados são informados no enunciado.',[
'Trabalhar em hospital não torna qualquer cargo privativo de profissional de saúde.',
'Não há exigência constitucional geral de nomes e estabelecimento idênticos.',
'Compatibilidade não dispensa enquadramento em hipótese constitucional de acumulação.',
'A alínea c prevê precisamente a combinação específica dos dois vínculos de saúde.'
]);
add(176,'CF, art. 37, § 6º',
'Pessoa jurídica pública indeniza terceiro por dano causado por agente nessa qualidade. No exame de regresso, constata-se conduta culposa do agente. A defesa sustenta que apenas dolo permitiria regresso e que a responsabilidade objetiva da entidade se transfere integralmente ao agente. O texto constitucional:',[
'admite regresso por dolo ou culpa, sem tornar objetiva a responsabilidade regressiva do agente pela mera objetividade da entidade.',
'admite regresso somente por dolo, excluindo a culpa ainda que comprovada.',
'torna o regresso automático após qualquer indenização, sem necessidade de examinar dolo ou culpa.',
'exige sentença penal definitiva para todo regresso, independentemente dos fatos já demonstrados na esfera competente.',
'afasta regresso se a entidade tiver responsabilidade objetiva, pois as duas formas de responsabilização não podem coexistir.'
], 'O § 6º assegura direito de regresso nos casos de dolo ou culpa. A entidade pode ter responsabilidade objetiva perante o terceiro, enquanto a responsabilização regressiva do agente exige o elemento subjetivo. Com culpa demonstrada, não é correto restringir a previsão ao dolo nem converter regresso em consequência automática.',[
'A Constituição menciona expressamente culpa, além de dolo.',
'Indenização da vítima não dispensa os pressupostos subjetivos do regresso.',
'Não há essa dependência geral de sentença penal prévia no § 6º.',
'Responsabilidade objetiva da entidade e regresso subjetivo podem coexistir.'
]);
add(177,'CF, art. 37, § 4º',
'Uma comissão afirma que o art. 37, § 4º, fixa consequências da improbidade, mas que sua aplicação concreta deve observar forma e gradação legais e o processo devido. Qual conjunto reproduz as consequências expressamente enumeradas nesse dispositivo?',[
'Suspensão dos direitos políticos, perda da função pública, indisponibilidade dos bens e ressarcimento ao erário.',
'Suspensão dos direitos políticos, perda da função pública, indisponibilidade dos bens e ressarcimento ao particular.',
'Cassação dos direitos políticos, perda da função pública, indisponibilidade dos bens e ressarcimento ao erário.',
'Suspensão dos direitos políticos, suspensão da função pública, indisponibilidade dos bens e ressarcimento ao erário.',
'Suspensão dos direitos políticos, perda da função pública, disponibilidade remunerada e ressarcimento ao erário.'
], 'O § 4º enumera suspensão de direitos políticos, perda da função pública, indisponibilidade de bens e ressarcimento ao erário, na forma e gradação legais e sem prejuízo da ação penal cabível. A leitura não autoriza impor todas indistintamente sem os pressupostos legais e processuais.',[
'O ressarcimento enumerado no § 4º é ao erário; isso não resolve outros possíveis direitos de terceiros.',
'O texto usa suspensão dos direitos políticos, não cassação.',
'A consequência funcional enumerada é perda da função, não sua suspensão.',
'Indisponibilidade de bens não se confunde com disponibilidade remunerada de servidor.'
]);
add(179,'CF, art. 37, § 3º, I a III',
'Uma proposta disciplina participação dos usuários, mas limita sua atuação a responder pesquisa de satisfação. Exclui reclamações, acesso a registros e representação contra exercício negligente ou abusivo. O art. 37, § 3º, prevê disciplina legal que abrange:',[
'reclamações sobre serviços, acesso a registros e informações nos limites constitucionais e representação contra exercício negligente ou abusivo.',
'pesquisa de satisfação como substituta necessária das reclamações individuais e do acesso a registros.',
'reclamações apenas quando o usuário também ocupar cargo público no órgão responsável pelo serviço.',
'acesso a registros com afastamento da proteção constitucional da intimidade, por se tratar de participação social.',
'representação apenas por órgãos de controle, ficando o usuário restrito a opinar sobre cordialidade do atendimento.'
], 'O § 3º prevê reclamações sobre serviços com atendimento e avaliação, acesso a registros e informações observando art. 5º, X e XXXIII, e representação contra exercício negligente ou abusivo. Pesquisa pode ser instrumento de avaliação, mas não esgota nem elimina os demais mecanismos expressos.',[
'Pesquisa não substitui obrigatoriamente os outros mecanismos previstos.',
'A participação do usuário não exige também ser servidor do órgão.',
'O inciso II preserva expressamente as garantias constitucionais de privacidade e informação.',
'O dispositivo contempla representação do usuário, não apenas opinião sobre cordialidade.'
]);
add(181,'CF, art. 39, caput',
'Um ente institui conselho de política de administração e remuneração de pessoal com servidores designados apenas pelo Executivo. A justificativa afirma que o art. 39, caput, não envolve os respectivos Poderes na composição. Ao aplicar a redação constitucional vigente:',[
'o conselho é integrado por servidores designados pelos respectivos Poderes, não sendo adequada a exclusão fundada na tese apresentada.',
'o conselho deve ser composto apenas por servidores do Executivo, que representa institucionalmente os demais Poderes.',
'o conselho é integrado apenas por representantes sindicais, pois a designação pelos respectivos Poderes é previsão restrita às escolas de governo.',
'o conselho pode fixar remuneração por resolução com força suficiente para dispensar a lei específica do art. 37, X.',
'o conselho é previsto apenas para a União, não alcançando a instituição de política de pessoal nos demais entes.'
], 'O caput do art. 39, na redação da EC 19/1998, menciona União, Estados, DF e Municípios e conselho integrado por servidores designados pelos respectivos Poderes. A constitucionalidade da alteração foi reconhecida na ADI 2135. O colegiado não substitui a exigência de lei específica para remuneração.',[
'O texto menciona designações pelos respectivos Poderes, sem representação geral exclusiva do Executivo.',
'O caput identifica servidores designados pelos respectivos Poderes para esse conselho, não apenas representantes sindicais.',
'Existência de conselho não afasta o art. 37, X.',
'O caput inclui expressamente os quatro níveis federativos mencionados.'
]);
add(183,'CF, art. 38, I e III',
'Servidor efetivo assume mandato de Deputado Estadual e alega compatibilidade de horários para continuar no cargo, usando a mesma solução prevista para Vereador. A Constituição distingue as situações ao determinar que:',[
'o mandato estadual exige afastamento do cargo, emprego ou função; a hipótese de exercício compatível de Vereador não é regra geral para todo mandato.',
'a compatibilidade de horários autoriza acumulação em qualquer mandato eletivo, sem distinção entre Deputado e Vereador.',
'o mandato estadual exige exoneração definitiva do cargo efetivo, em vez de afastamento.',
'a regra do Vereador se aplica sempre que o mandato estadual for exercido no mesmo Município da lotação funcional.',
'o servidor deve receber simultaneamente as duas remunerações por imposição constitucional, ainda que afastado para mandato estadual.'
], 'O art. 38, I, impõe afastamento em mandato eletivo federal, estadual ou distrital. A solução específica de Vereador com compatibilidade está no inciso III e não se transfere automaticamente ao Deputado Estadual. Afastamento não significa exoneração definitiva nem cria a cumulação remuneratória proposta.',[
'A Constituição estabelece regimes diferentes conforme o mandato.',
'O inciso I prevê afastamento, não exoneração definitiva.',
'Coincidência territorial não transforma mandato estadual em hipótese do inciso III.',
'O inciso I não impõe o recebimento simultâneo das duas remunerações descritas.'
]);
add(184,'CF, art. 38, II',
'Servidor municipal investe-se no mandato de Prefeito. Seu cargo efetivo tem remuneração superior à do mandato. O setor informa que o afastamento o obriga a receber a menor e impede opção. Considerando o art. 38, II:',[
'o afastamento é exigido, mas é facultado optar pela remuneração, sem a obrigação de receber necessariamente a menor.',
'a remuneração do cargo efetivo só pode ser escolhida se houver compatibilidade para exercer simultaneamente as duas funções.',
'a opção remuneratória afasta o próprio dever de afastamento e permite permanecer integralmente no cargo efetivo.',
'o servidor é exonerado do cargo efetivo, razão pela qual deixa de existir possibilidade de opção.',
'o texto impõe receber ambas as remunerações, pois a diferença entre elas torna a soma obrigatória.'
], 'O art. 38, II, determina afastamento do cargo, emprego ou função para o mandato de Prefeito e faculta opção pela remuneração. Opção remuneratória não é autorização para acumular o exercício nem imposição de recebimento da menor ou das duas parcelas.',[
'A opção do inciso II não depende de exercer simultaneamente as funções.',
'Escolher remuneração não elimina o afastamento constitucional.',
'Afastamento não se confunde com exoneração.',
'O texto assegura opção, não soma obrigatória de remunerações.'
]);
add(185,'CF, art. 38, II e III',
'Servidor assume mandato de Vereador, mas os horários são incompatíveis com seu cargo efetivo. A orientação de pessoal mantém automaticamente o exercício e a percepção de ambas as remunerações, porque a Constituição menciona essa possibilidade para vereadores. A correção é:',[
'sem compatibilidade, aplica-se a norma do inciso II: afastamento do vínculo e faculdade de opção remuneratória.',
'a condição de Vereador torna irrelevante a compatibilidade, que é exigida apenas para mandatos estaduais.',
'a incompatibilidade causa exoneração definitiva e impede futura volta ao cargo efetivo.',
'a regra exige renúncia ao mandato, pois não existe solução constitucional de afastamento nessa situação.',
'o servidor fica afastado, mas deve receber obrigatoriamente apenas a remuneração do mandato, vedada a opção.'
], 'O art. 38, III, admite vantagens do vínculo e remuneração do mandato de Vereador havendo compatibilidade. Sem ela, remete à norma do inciso II, com afastamento e opção remuneratória. A incompatibilidade não impõe exoneração definitiva nem renúncia ao mandato.',[
'A compatibilidade é requisito expresso da situação de exercício concomitante de Vereador.',
'O regime é de afastamento, não exoneração definitiva por esse fato.',
'O texto prevê solução sem impor a renúncia descrita.',
'A remissão ao inciso II conserva a faculdade de opção.'
]);
add(186,'CF, art. 41, caput e § 4º',
'Servidor nomeado por concurso para cargo efetivo completa três anos de efetivo exercício. O setor trata a avaliação especial por comissão como etapa dispensável para adquirir estabilidade. Qual elemento constitucional falta à análise?',[
'a avaliação especial de desempenho por comissão instituída para essa finalidade é condição obrigatória da aquisição de estabilidade.',
'a avaliação periódica da lei complementar como substituta necessária da avaliação especial, pois a Constituição prevê uma única avaliação para adquirir e manter estabilidade.',
'a equivalência entre aprovação no concurso e avaliação especial, que permitiria dispensar a comissão após o registro do triênio.',
'a aquisição de estabilidade no próprio ato de nomeação efetiva, deixando a avaliação para eventual perda posterior do cargo.',
'a autorização da chefia para dispensar a avaliação, que seria faculdade administrativa após três anos de exercício.'
], 'O art. 41 reúne nomeação efetiva por concurso e três anos de efetivo exercício, e seu § 4º exige avaliação especial de desempenho por comissão para adquirir estabilidade. Não basta tratar o prazo como substituto desse requisito constitucional; tampouco há segundo concurso ou sentença constitutiva geral.',[
'Avaliação especial para aquisição e periódica de desempenho têm hipóteses constitucionais diferentes.',
'Aprovação no concurso não substitui a avaliação especial posterior de desempenho.',
'Nomeação efetiva não atribui estabilidade imediata, diante dos requisitos do art. 41.',
'A exigência do § 4º é obrigatória, não dispensável pela chefia apenas pelo decurso do prazo.'
]);
add(190,'CF, art. 41, § 4º',
'Na avaliação para aquisição de estabilidade, o gestor propõe substituir a comissão instituída para a finalidade por manifestação isolada da chefia, sem avaliação especial. O fato de haver relatórios ordinários de frequência basta para afastar a exigência constitucional?',[
'Não. A Constituição exige avaliação especial de desempenho por comissão instituída para essa finalidade, não suprida pela simples existência dos relatórios descritos.',
'Sim. Frequência e desempenho são constitucionalmente equivalentes, dispensando a estrutura de comissão.',
'Sim. A comissão é necessária apenas para perda do cargo, e não para aquisição de estabilidade.',
'Não. É necessária comissão, mas sua avaliação pode limitar-se à frequência, dispensada a aferição de desempenho.',
'Sim. A exigência de comissão aplica-se apenas a nomeações sem concurso, não a cargos efetivos providos por concurso.'
], 'O art. 41, § 4º, exige avaliação especial de desempenho por comissão instituída para essa finalidade como condição de estabilidade. Relatórios de frequência podem integrar informações administrativas, mas não dispensam por si o procedimento e a estrutura expressamente exigidos. O caso informa ausência dessa avaliação especial.',[
'Frequência não substitui integralmente avaliação especial e comissão.',
'O § 4º vincula a exigência precisamente à aquisição de estabilidade.',
'Exigir comissão não permite eliminar o objeto constitucional da avaliação especial de desempenho.',
'O regime de estabilidade se refere ao provimento efetivo por concurso, não à categoria proposta.'
]);
add(191,'CF, art. 40, caput',
'Um parecer sobre regime próprio de servidores efetivos reconhece contribuições individuais, mas desconsidera solidariedade e equilíbrio financeiro e atuarial por entender que cada benefício equivale apenas à devolução da conta pessoal do servidor. A estrutura constitucional exige:',[
'considerar caráter contributivo e solidário, contribuições dos sujeitos previstos e critérios de preservação do equilíbrio financeiro e atuarial.',
'considerar apenas o saldo individual, pois a menção constitucional à solidariedade elimina o custeio do ente público.',
'substituir equilíbrio atuarial por orçamento anual, já que a Constituição não relaciona o regime a obrigações futuras.',
'excluir aposentados e pensionistas de qualquer previsão de contribuição, porque o caput menciona somente servidores ativos.',
'equiparar solidariedade a dispensa geral de contribuição dos servidores, desde que o ente público assuma o custeio dos benefícios.'
], 'O caput do art. 40 define regime contributivo e solidário, com participação do ente, ativos, aposentados e pensionistas, nos termos constitucionais, e equilíbrio financeiro e atuarial. Não o reduz a simples conta individual nem dispensa critérios para sustentabilidade de obrigações presentes e futuras.',[
'A solidariedade não elimina a contribuição do ente público nem reduz o regime a saldo individual.',
'Equilíbrio atuarial é exigência constitucional expressa, não substituível pela mera previsão anual.',
'O caput também menciona aposentados e pensionistas, observada a disciplina pertinente.',
'O caráter solidário convive com o contributivo e não cria dispensa geral de contribuição dos servidores.'
]);

const plan=JSON.parse(fs.readFileSync('relatorios/Constitucional_Pendencias_Dirigidas_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===4).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Manifesto diferente dos 50 IDs previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-constitucional').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);if(!old)throw Error('ID ausente '+r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'constitucional-dirigidos-20261211-l4'},decision:'targeted_editorial_repair',originalFinding:expected.find(x=>x.number===r.n).finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=7&&n<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc138.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9507.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=2551965&numeroProcesso=560900&numeroTema=22',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=3940408&numeroTema=497',
'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=2826',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=1010',
'https://portal.stf.jus.br/constituicao-supremo/artigo.asp?abrirArtigo=39&abrirBase=CF',
'https://noticias.stf.jus.br/postsnoticias/stf-valida-emenda-que-flexibilizou-regime-de-contratacao-de-servidores-publicos/'
];
fs.writeFileSync('dist/assets/constitucional-dirigidos-lote4.js','// Cinquenta reparos editoriais dirigidos: IDs, números e assuntos preservados.\nexport const constitucionalDirigidosLote4 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Constitucional_Dirigidos_Lote_4_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline:'0f48998',count:50,method:'Revisão dos 50 achados do manifesto, com núcleo temático, identidade, número, assunto e área preservados. Casos autossuficientes, alternativas comparáveis e cinco opções resolvidas por fundamento. Quatro razões específicas de erro por questão. Condições constitucionais delimitadas, cálculos conferidos e precedentes consultados. Não há preenchimento automático de alternativas nem certificação psicométrica.',normativeCutoff:'2026-12-11',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
