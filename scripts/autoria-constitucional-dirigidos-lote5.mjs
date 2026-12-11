import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,basis,stem,options,explanation,reasons)=>rows.push({n,basis,stem,options,explanation,reasons});
add(193,'CF, art. 37, XVIII',
'Um parecer interpreta a precedência da administração fazendária como poder de seus servidores fiscais comandarem qualquer setor público, inclusive fora de sua competência e jurisdição. Para delimitar a previsão constitucional, deve considerar que:',[
'a precedência se exerce dentro das áreas de competência e jurisdição e na forma da lei, não como comando geral ilimitado sobre a Administração.',
'a precedência dispensa delimitação legal, porque o vínculo fazendário cria hierarquia geral sobre todos os órgãos.',
'a precedência só existe no momento da cobrança judicial, ficando excluída a atuação administrativa fiscal.',
'a precedência autoriza cada servidor a ampliar sua jurisdição por ato individual quando houver interesse arrecadatório.',
'a precedência depende de o órgão fiscal integrar a União, pois Estados e Municípios não estão abrangidos pela regra.'
], 'O art. 37, XVIII, confere precedência à administração fazendária e seus servidores fiscais dentro de suas áreas de competência e jurisdição, na forma da lei. A norma não institui comando administrativo universal nem permite ampliar unilateralmente a competência; também não se limita à União ou à cobrança judicial.',[
'A Constituição preserva os limites de competência, jurisdição e disciplina legal.',
'O texto não restringe a precedência ao momento judicial.',
'Interesse arrecadatório não substitui a definição legal de competência e jurisdição.',
'O dispositivo não estabelece essa exclusividade federal.'
]);
add(194,'CF, art. 37, XXII',
'Um plano tributário reconhece o caráter essencial das administrações da União, Estados, DF e Municípios, mas afasta prioridade de recursos e qualquer atuação integrada. Ao conferir o art. 37, XXII, o parecer deve reconhecer que:',[
'o texto prevê servidores de carreiras específicas, recursos prioritários e atuação integrada, inclusive compartilhamento de cadastros e informações fiscais, na forma da lei ou convênio.',
'o caráter essencial dispensa carreiras específicas, bastando organizar a atividade mediante livre nomeação dos executores.',
'a prioridade de recursos é prevista apenas para a União e exclui integração com administrações estaduais e municipais.',
'a integração permite compartilhamento fiscal sem observar lei ou convênio, porque o caráter essencial dispensa sua disciplina.',
'a atuação integrada transfere a titularidade de todos os tributos à União, mantendo os demais entes como unidades arrecadadoras subordinadas.'
], 'O art. 37, XXII, reúne caráter essencial, servidores de carreiras específicas, recursos prioritários e atuação integrada, inclusive compartilhamento de cadastros e informações fiscais na forma da lei ou convênio. Integração não equivale a transferir competências tributárias nem a afastar a disciplina do compartilhamento.',[
'Carreiras específicas são expressamente previstas no inciso.',
'A norma abrange os entes indicados e contempla integração, não isolamento.',
'O texto remete expressamente à lei ou convênio para essa atuação.',
'Cooperação administrativa não altera por si a titularidade constitucional dos tributos.'
]);
add(195,'CF, art. 37, § 8º',
'Órgão pretende ampliar autonomia gerencial, orçamentária e financeira por contrato entre administradores e Poder Público, com metas de desempenho. Um parecer sustenta que o contrato pode substituir a disciplina legal de controles, avaliação e responsabilização. O art. 37, § 8º:',[
'admite a ampliação por contrato, mas reserva à lei dispor, entre outros pontos, sobre prazo, controles, avaliação, direitos, obrigações e responsabilidade dos dirigentes.',
'admite o contrato como fonte suficiente para afastar os controles legais, desde que as metas sejam quantificáveis.',
'permite ampliar autonomia apenas de entidades privadas, excluindo os órgãos da administração direta.',
'permite ampliar a autonomia por ato unilateral do administrador, dispensado o contrato se houver metas no plano orçamentário.',
'exige que as metas sejam apenas financeiras, excluindo metas de qualidade do serviço por não integrarem o desempenho administrativo.'
], 'O § 8º admite ampliar autonomia de órgãos e entidades da administração direta e indireta mediante contrato com metas de desempenho e remete à lei pontos como duração, controles, avaliação e responsabilidade dos dirigentes. Autonomia gerencial não significa licença para dispensar o regime jurídico de controle.',[
'Metas não autorizam afastar controles e disciplina legal.',
'O dispositivo também contempla órgãos e entidades da administração direta e indireta.',
'A hipótese do § 8º prevê contrato entre administradores e Poder Público, não a substituição por ato unilateral proposta.',
'Metas de desempenho não se reduzem obrigatoriamente à dimensão financeira nem excluem qualidade do serviço.'
]);
add(196,'CF, art. 37, II e VIII',
'Na preparação de concurso, a comissão afirma que a reserva de percentual de cargos a pessoas com deficiência dispensa concurso para os beneficiários e permite ignorar a lei sobre admissão. Ao relacionar os incisos II e VIII do art. 37:',[
'a reserva e os critérios legais de admissão devem ser observados sem tratá-los como dispensa geral de concurso para provimento efetivo.',
'a reserva produz investidura automática, ficando a lei de admissão limitada a definir remuneração após a posse.',
'o inciso VIII afasta o inciso II para qualquer pessoa com deficiência, independentemente da natureza do cargo.',
'a comissão pode substituir o percentual legal por entrevistas livres, porque a reserva decorre apenas de conveniência do edital.',
'a reserva constitucional abrange cargos, mas exclui expressamente empregos públicos e critérios legais de admissão.'
], 'O inciso VIII determina que a lei reserve percentual dos cargos e empregos públicos e defina critérios de admissão. Isso convive com a regra de concurso do inciso II: reserva de vagas não é, por si, hipótese geral de investidura sem concurso. O edital deve respeitar a disciplina pertinente.',[
'Reserva não equivale a nomeação automática e não reduz a lei a remuneração.',
'O inciso VIII não institui a dispensa universal de concurso descrita.',
'Entrevista livre não substitui a reserva e os critérios legais.',
'O texto menciona cargos e empregos e a definição legal de admissão.'
]);
add(197,'CF, art. 37, IX; STF, Tema 612',
'Uma lei autoriza contratar temporários para qualquer situação que o gestor considere conveniente, sem delimitar casos excepcionais. O órgão afirma que fixar prazo no contrato basta para cumprir o art. 37, IX. Conforme o Tema 612 do STF:',[
'prazo predeterminado é um requisito, mas não substitui casos excepcionais previstos em lei, necessidade temporária, interesse excepcional e indispensabilidade da contratação.',
'prazo predeterminado é requisito suficiente, porque a existência formal de qualquer lei dispensa delimitar os casos excepcionais.',
'a conveniência do gestor substitui a exigência de excepcionalidade se o contrato for assinado antes do início do trabalho.',
'a lei pode converter toda necessidade ordinária de pessoal em excepcional apenas denominando o contrato como temporário.',
'a identificação dos casos excepcionais pode ficar integralmente a cargo de ato infralegal, sem delimitação pela lei autorizadora.'
], 'O Tema 612 exige, além do prazo predeterminado, casos excepcionais previstos em lei, necessidade temporária, interesse público excepcional e indispensabilidade, vedado empregar a exceção nas contingências normais da Administração. Uma autorização genérica por conveniência e a mera duração contratual não satisfazem o conjunto.',[
'Confunde um requisito com satisfação de todos os demais.',
'Assinatura prévia não transforma conveniência em necessidade excepcional.',
'O rótulo legislativo não basta para constitucionalizar o preenchimento rotineiro do quadro.',
'O Tema 612 exige casos excepcionais previstos em lei; não basta a autorização inteiramente em branco descrita.'
]);
add(198,'CF, art. 37, § 4º',
'É instaurado processo relativo a possível improbidade. O mesmo fato pode constituir crime, mas um parecer propõe impedir a persecução penal até o encerramento da improbidade e considerar qualquer sanção nessa esfera substituta da penal. Considerando diretamente o art. 37, § 4º:',[
'a previsão de consequências por improbidade é sem prejuízo da ação penal cabível, não estabelecendo essa substituição nem dependência prévia geral.',
'a instauração da improbidade torna a persecução penal subsidiária, exigindo o esgotamento da primeira em todos os casos.',
'a sanção de perda da função absorve necessariamente a responsabilidade penal, mesmo que o fato preencha tipo criminal distinto.',
'o ressarcimento ao erário impede a apuração penal por determinação expressa do § 4º.',
'o dispositivo exige que todo ato de improbidade seja denunciado como crime, sem exame autônomo dos pressupostos penais.'
], 'O § 4º ressalva a ação penal cabível. Não impõe que toda improbidade seja crime nem cria a sequência obrigatória ou absorção geral propostas. Cabimento e pressupostos penais devem ser examinados autonomamente, sem confundir a existência de esferas com automatismo sancionatório.',[
'O dispositivo não exige esgotar previamente a improbidade para toda persecução penal.',
'Perda da função não é substituta automática de responsabilidade criminal.',
'O ressarcimento não aparece no § 4º como impedimento geral de ação penal.',
'A palavra cabível exige exame dos requisitos próprios, não denúncia automática.'
]);
add(199,'CF, art. 37, caput e § 1º',
'Um órgão publica ato técnico assinado pela autoridade responsável e, em outra peça, campanha oficial com imagens e slogan que exaltam pessoalmente sua gestão. A defesa da campanha alega que vedar promoção pessoal também proibiria identificar o autor de atos administrativos. A análise correta é:',[
'identificação funcional e promoção pessoal não são equivalentes; a campanha deve ser examinada pelo caráter promocional vedado, sem proibir por isso a assinatura do ato técnico.',
'a assinatura de ato técnico torna permitida toda campanha com imagem pessoal da mesma autoridade.',
'a vedação de promoção impede identificar o responsável por qualquer ato, tornando o anonimato requisito de publicidade administrativa.',
'a campanha é válida se o nome do órgão aparecer ao lado do slogan pessoal, pois essa inclusão substitui a impessoalidade.',
'a utilidade da informação divulgada afasta o exame do caráter promocional dos elementos pessoais usados na campanha.'
], 'O art. 37, § 1º, veda nomes, símbolos ou imagens que caracterizem promoção pessoal na publicidade oficial. Isso não significa anonimato de atos nem proibição geral de identificar seus responsáveis. Deve-se examinar o caráter da publicidade, e não equiparar assinatura funcional a exaltação pessoal.',[
'A identificação em ato técnico não autoriza propaganda pessoal.',
'Impessoalidade não exige anonimato geral dos responsáveis por atos públicos.',
'Identificação institucional não convalida o conteúdo pessoalmente promocional.',
'Informação útil e vedação de promoção pessoal devem ser observadas conjuntamente.'
]);
add(203,'CF, art. 37, III',
'Uma comissão compara cinco regras de validade de concurso, sem outra particularidade jurídica. Qual combinação é compatível com o limite inicial e a prorrogação previstos no art. 37, III?',[
'Validade inicial de dois anos e possibilidade de uma prorrogação por dois anos.',
'Validade inicial de dois anos e possibilidade de duas prorrogações de um ano cada.',
'Validade inicial de três anos, sem possibilidade de qualquer prorrogação.',
'Validade inicial de um ano e possibilidade de uma prorrogação por dois anos.',
'Validade inicial de dezoito meses e possibilidade de uma prorrogação por doze meses.'
], 'A validade inicial é de até dois anos e a prorrogação pode ocorrer uma vez, por igual período. É preciso verificar as três dimensões: limite inicial, número de prorrogações e igualdade da duração. Ter soma final de quatro anos não torna legítimo fracionar a prorrogação em duas.',[
'Duas prorrogações não correspondem à prorrogação única constitucional.',
'Três anos excedem o limite inicial de dois anos.',
'A prorrogação deve ser igual ao período inicial, não o dobro.',
'Doze meses não correspondem ao período inicial de dezoito meses.'
]);
add(205,'CF, art. 37, II e IX; STF, Tema 612',
'Um órgão mantém a mesma demanda ordinária de pessoal por sucessivas contratações de seis meses. A chefia sustenta que cada contrato tem termo final e que, por isso, a necessidade é necessariamente temporária. A avaliação constitucional deve:',[
'examinar a necessidade material e sua excepcionalidade, pois prazo formal de cada contrato não transforma demanda ordinária permanente em hipótese válida do inciso IX.',
'aceitar a temporariedade pela simples existência de termo final em cada contratação, sem examinar a continuidade da demanda.',
'considerar suficiente alternar os contratados, ainda que a necessidade ordinária e a função sejam as mesmas.',
'considerar a renovação equivalente à aprovação em concurso, desde que o desempenho tenha sido satisfatório.',
'afastar a exigência de excepcionalidade depois da primeira contratação, pois as seguintes passam a ser continuidade administrativa.'
], 'O art. 37, IX, e o Tema 612 exigem necessidade temporária de excepcional interesse público, com os demais pressupostos. Prazo contratual e natureza da necessidade não são sinônimos. Reiterar vínculos curtos para demanda ordinária contínua não afasta a regra de concurso por simples forma.',[
'O termo final não dispensa verificar a natureza da necessidade.',
'Trocar pessoas não torna transitória a mesma demanda ordinária.',
'Renovação e desempenho não equivalem à aprovação exigida para provimento efetivo.',
'Continuidade contratual não elimina o pressuposto constitucional da excepcionalidade.'
]);
add(206,'CF, art. 37, XI e XVI; STF, Temas 377 e 384',
'Servidor acumula licitamente dois cargos em hipótese constitucional, com horários compatíveis. Cada remuneração respeita o limite aplicável, mas a soma supera a referência de teto. Examina-se apenas a incidência do teto nessa acumulação autorizada. Segundo os Temas 377 e 384 do STF:',[
'considera-se cada vínculo formalizado, sem aplicar o teto sobre a soma dos ganhos apenas por se tratar dessa acumulação lícita.',
'a soma deve ser reduzida ao teto, mesmo quando cada vínculo o respeita, pois a autorização de acumular não admite análise isolada.',
'o segundo vínculo perde validade automaticamente quando a soma supera o teto, independentemente da compatibilidade.',
'o teto deixa de incidir em ambos os vínculos, permitindo que cada remuneração individual também o ultrapasse.',
'o teto só é aferido isoladamente quando os dois cargos pertencem a entes diferentes, requisito geral fixado nesses temas.'
], 'Nos casos constitucionalmente autorizados de acumulação, os Temas 377 e 384 determinam considerar cada vínculo, afastando o teto sobre a soma dos ganhos. Isso não dispensa o limite individual nem autoriza transpor a conclusão a qualquer combinação de remunerações, proventos ou pensões fora da hipótese julgada.',[
'Contraria a consideração de cada vínculo firmada nos precedentes.',
'A soma superior não invalida automaticamente a acumulação constitucionalmente permitida.',
'Os limites individuais continuam relevantes; não há liberação geral das remunerações.',
'Os temas não estabelecem essa exigência geral de entes distintos.'
]);
add(209,'CF, art. 21, I e II',
'Estado-membro pretende assumir, em nome da República Federativa do Brasil, a representação perante organismo internacional e a celebração da paz com Estado estrangeiro. Invoca autonomia federativa e não apresenta outro fundamento constitucional. A distinção adequada é:',[
'autonomia estadual não transfere a atribuição material da União de manter relações internacionais e celebrar a paz nos termos constitucionais.',
'a representação em nome da República é competência legislativa concorrente, exercida pelo Estado quando a União se omitir.',
'a celebração da paz integra interesse regional se o país estrangeiro fizer fronteira com o Estado-membro.',
'a autonomia autoriza o Estado a assumir a atribuição nacional após aprovação de sua Assembleia, sem participação dos órgãos federais.',
'a autorização legislativa para questões específicas de matéria privativa transfere ao Estado também a representação diplomática nacional.'
], 'O art. 21, I e II, atribui à União as relações com Estados estrangeiros, participação em organizações internacionais, guerra e paz, observadas as condições constitucionais. O caso delimita representação nacional e celebração da paz; não afirma que toda cooperação internacional de interesse subnacional seja proibida.',[
'A hipótese é material, não legislação concorrente sujeita a preenchimento de lacuna.',
'Fronteira territorial não desloca a atribuição de paz para o Estado-membro.',
'Aprovação estadual não substitui as competências federais constitucionais.',
'A autorização legislativa do art. 22 não transfere por si as atribuições materiais do art. 21.'
]);
add(212,'CF, arts. 22, parágrafo único, e 24, §§ 1º e 2º',
'Estado complementa, de modo compatível, normas gerais federais em matéria de competência concorrente. Um parecer exige lei complementar federal autorizando cada questão específica, como condição dessa suplementação. O parecer:',[
'confunde a competência suplementar própria do art. 24 com a autorização aos Estados prevista para questões específicas de matérias privativas do art. 22.',
'está correto, porque toda legislação estadual depende da mesma autorização por lei complementar federal.',
'está correto apenas porque existem normas gerais federais, cuja edição elimina a competência suplementar dos Estados.',
'deve tratar a matéria como competência residual estadual, porque a existência de norma geral federal encerra o regime concorrente.',
'deve dispensar compatibilidade com as normas gerais, pois autorização e suplementação produzem liberdade estadual de afastar a lei federal.'
], 'A suplementação do art. 24 decorre da repartição constitucional e deve respeitar as normas gerais válidas. Não depende da técnica do art. 22, parágrafo único, que autoriza Estados, por lei complementar federal, a legislar sobre questões específicas de matérias privativas da União.',[
'Não há autorização federal uniforme para toda competência legislativa estadual.',
'Normas gerais não extinguem o espaço suplementar constitucionalmente previsto.',
'Editar norma geral não encerra a repartição concorrente nem a converte em competência residual.',
'Suplementação não equivale a licença para contrariar normas gerais válidas.'
]);
add(214,'CF, art. 32, caput',
'Uma comissão distrital propõe substituir a lei orgânica por Constituição estadual e encaminhar o texto à sanção do governador. Ao conferir a forma constitucional de auto-organização do DF, deve-se reconhecer que:',[
'o DF rege-se por lei orgânica, votada nos parâmetros do art. 32 e promulgada pela Câmara Legislativa, sem a sanção proposta.',
'o DF rege-se por Constituição estadual sancionada pelo governador, porque exerce competências estaduais.',
'a lei orgânica é promulgada pelo Congresso, ficando a Câmara Legislativa restrita a aprovar um parecer consultivo.',
'a lei orgânica exige votação única por maioria simples, pois o DF não se organiza como Estado-membro.',
'a lei orgânica deve ser aprovada em dois turnos por três quintos dos membros da Câmara Legislativa e enviada à sanção do governador.'
], 'O art. 32 prevê lei orgânica em dois turnos, com interstício mínimo de dez dias e aprovação por dois terços da Câmara Legislativa, que a promulga. Acumular competências estaduais e municipais não altera o instrumento para Constituição estadual nem insere sanção do governador no procedimento descrito.',[
'As competências estaduais do DF não modificam a forma de lei orgânica prevista.',
'A promulgação cabe à Câmara Legislativa, não ao Congresso nesse procedimento.',
'O caput exige dois turnos e quórum qualificado, não votação única simples.',
'O caput usa dois terços dos membros e promulgação pela Câmara Legislativa, não o rito proposto.'
]);
add(217,'CF, art. 144, § 1º, I, a; EC 142/2026',
'Um parecer interpreta a apuração federal de infrações em detrimento de bens, serviços ou interesses da União como abrangência sem ressalvas, incluindo automaticamente os sob administração militar. Na redação constitucional de dezembro de 2026:',[
'a alínea a excepciona os sob administração militar e preserva as atribuições das polícias previstas para Câmara e Senado nos dispositivos referidos.',
'a ressalva militar só opera em guerra declarada, ficando o tempo de paz fora de sua aplicação textual.',
'a existência de interesse da União impede qualquer ressalva, ainda que o bem ou serviço esteja sob administração militar.',
'a ressalva depende de o suspeito ser formalmente militar, não bastando a administração militar dos bens e interesses referidos.',
'a alínea a impede qualquer atuação das polícias da Câmara e do Senado, por conferir exclusividade investigativa irrestrita à PF.'
], 'A redação da EC 142/2026 para o art. 144, § 1º, I, a, ressalva os bens, serviços e interesses sob administração militar e não prejudica as atribuições das polícias previstas nos arts. 51, IV, e 52, XIII. O caso cobra essa delimitação textual, sem decidir outro eventual fundamento de competência.',[
'A alínea não limita a ressalva ao estado de guerra declarada.',
'A administração militar é ressalva expressa à hipótese examinada, não afastada pela simples referência ao interesse federal.',
'O critério da ressalva textual é a administração militar referida, não a condição pessoal formulada na opção.',
'A nova redação preserva expressamente as atribuições parlamentares indicadas.'
]);
add(218,'CF, art. 144, § 2º-A, II; EC 142/2026',
'Governador requer auxílio da PRF aos órgãos de segurança do Estado. A União autoriza o emprego nos termos da lei. Um parecer nega a possibilidade por entender que a PRF só pode atuar em rodovia federal. A redação constitucional de 2026:',[
'contempla esse emprego adicional para auxílio aos órgãos estaduais ou distritais quando requerido pelos respectivos governadores, nos termos legais.',
'mantém a atuação confinada à rodovia e proíbe o auxílio mesmo depois do requerimento e da autorização informados.',
'exige a federalização prévia das vias estaduais como condição constitucional do auxílio, mesmo presentes requerimento e autorização.',
'dispensa manifestação da União, pois o requerimento do governador, por si, passa a equivaler a ordem hierárquica sobre a PRF.',
'converte o auxílio em polícia judiciária estadual geral, substituindo a atribuição constitucional da polícia civil.'
], 'O § 2º-A admite emprego da PRF autorizado ou determinado pela União, nos termos da lei, e seu inciso II prevê auxílio aos órgãos estaduais ou distritais quando requerido por governadores. É distinto do campo ordinário do § 2º e não implica transferência de quadro ou absorção geral da polícia judiciária estadual.',[
'Ignora a hipótese adicional expressamente prevista no § 2º-A.',
'O § 2º-A, II, não impõe essa federalização de vias como condição geral da hipótese de auxílio.',
'O texto preserva a autorização ou determinação da União nos termos da lei.',
'A autorização de auxílio não transfere à PRF toda a função da polícia civil.'
]);
add(224,'CF, art. 37, caput',
'Duas rotinas administrativas respeitam os requisitos legais. A primeira reduz o tempo médio inicial, mas gera mais erros e retrabalho; a segunda demora um pouco mais na etapa inicial e reduz essas falhas. Para avaliar eficiência, a análise mais adequada é:',[
'comparar tempo total, qualidade, recursos e resultados, sem concluir apenas pelo menor tempo da etapa inicial.',
'escolher a primeira pelo tempo inicial, pois a eficiência constitucional se resume à velocidade de abertura do procedimento.',
'escolher a segunda sem examinar custo ou resultado final, pois menor erro elimina a necessidade de considerar recursos.',
'considerar ambas necessariamente equivalentes por serem legais, pois eficiência não acrescenta critério de desempenho.',
'escolher a rotina com maior consumo de recursos, pois o volume de insumos demonstra diretamente o desempenho administrativo.'
], 'Eficiência não é sinônimo isolado de rapidez inicial, gasto elevado ou simples regularidade formal. A comparação deve considerar recursos, qualidade e resultado do processo, inclusive retrabalho. O caso informa cumprimento da legalidade e exige avaliar o desempenho sem criar falsa oposição entre princípios.',[
'Ignora qualidade, retrabalho e duração total do atendimento.',
'Reduzir erro é relevante, mas não dispensa avaliar recursos e resultado.',
'Legalidade de duas rotinas não prova identidade de desempenho.',
'Maior gasto não demonstra, por si, maior eficiência.'
]);
add(226,'CF, art. 5º, V',
'Após publicação ofensiva, a parte requer resposta de alcance muito superior ao da divulgação e sem relação de conteúdo com o agravo. O parecer afirma que o direito constitucional permite ao ofendido definir unilateralmente qualquer extensão. A análise deve observar que:',[
'a resposta é proporcional ao agravo; alcance e conteúdo precisam ser examinados, sem equivalência automática entre o pedido e a medida devida.',
'a extensão é livremente determinada pelo ofendido, pois proporcionalidade se refere apenas à indenização.',
'a resposta exige repetir exatamente o número de caracteres da publicação, critério matemático único fixado na Constituição.',
'a resposta é limitada a reconhecer autoria, ficando excluída a possibilidade de enfrentar o conteúdo ofensivo.',
'a proporcionalidade é dispensada quando também houver pedido indenizatório pelo mesmo episódio.'
], 'O art. 5º, V, assegura resposta proporcional ao agravo, além das reparações previstas. O requisito incide sobre a resposta e exige relação adequada com o episódio. A Constituição não entrega ao ofendido extensão irrestrita nem fixa igualdade puramente matemática de caracteres como único critério.',[
'A proporcionalidade qualifica expressamente a resposta.',
'O texto não fixa essa métrica única e automática.',
'A garantia não se reduz ao reconhecimento da autoria da ofensa.',
'Cumular pretensão reparatória não elimina a proporcionalidade da resposta.'
]);
add(227,'CF, art. 5º, X',
'Uma pessoa fornece dados íntimos para finalidade cadastral determinada. O responsável os divulga para finalidade estranha, sem autorização ou fundamento jurídico pertinente, e alega que o fornecimento inicial extinguiu toda proteção. Quanto à garantia constitucional:',[
'o fornecimento para finalidade delimitada não equivale a renúncia irrestrita à intimidade; devem-se examinar a violação e o dano reparável.',
'o fornecimento inicial torna lícita qualquer divulgação posterior, pois a proteção só alcança informações nunca compartilhadas.',
'a proteção se limita ao sigilo das comunicações telefônicas, sem alcançar a vida privada de quem forneceu cadastro.',
'a existência do cadastro torna a informação pública por natureza, dispensando distinguir finalidade e autorização.',
'a reparação constitucional depende de condenação penal prévia do divulgador, mesmo com violação e dano reconhecidos na esfera competente.'
], 'O inciso X protege intimidade, vida privada, honra e imagem, com reparação por dano material ou moral decorrente de violação. Fornecer informação para um fim não significa consentir com sua exposição para qualquer outro. O enunciado afasta base jurídica pertinente, sem presumir automaticamente toda espécie ou valor de dano.',[
'Compartilhamento delimitado não elimina toda proteção contra divulgação diversa.',
'Vida privada e intimidade têm proteção própria, além do sigilo telefônico.',
'Manter cadastro não converte automaticamente seu conteúdo íntimo em informação pública.',
'O inciso X não exige essa condenação penal prévia geral para a reparação.'
]);
add(229,'CF, art. 5º, XXXIII',
'Pedido de informação coletiva é negado com a fórmula segurança do Estado, sem demonstrar imprescindibilidade do sigilo. O caso não envolve outro fundamento específico de proteção. Ao confrontar direito de acesso e ressalva constitucional, é necessário:',[
'examinar a efetiva imprescindibilidade do sigilo para a segurança da sociedade e do Estado; a mera fórmula não substitui fundamentação pertinente.',
'aceitar a fórmula como suficiente, porque mencionar segurança retira a informação do alcance do direito constitucional.',
'limitar o acesso a informações pessoais do requerente, pois interesse coletivo ou geral não consta da garantia.',
'condicionar o acesso a provar direito patrimonial individual, mesmo quando o pedido verse informação de interesse coletivo.',
'presumir que informação sobre atuação estatal é sigilosa até autorização pessoal da autoridade que a produziu.'
], 'O inciso XXXIII abrange informação de interesse particular, coletivo ou geral e ressalva sigilo imprescindível à segurança da sociedade e do Estado. Invocar a expressão sem demonstrar seu enquadramento não satisfaz a análise. A questão afasta outras bases específicas de proteção para delimitar a exceção examinada.',[
'A ressalva exige imprescindibilidade, não simples uso da expressão.',
'Interesse coletivo e geral são expressamente abrangidos.',
'A garantia também abrange interesse coletivo ou geral, sem essa restrição patrimonial individual.',
'Não há presunção geral de sigilo fundada na autoria estatal da informação.'
]);
add(230,'CF, art. 5º, XXXV',
'Uma ameaça concreta a direito está prestes a produzir efeitos, mas o dano ainda não ocorreu. Sem outra exigência processual especial em discussão, o parecer nega acesso ao Judiciário porque só lesão consumada poderia ser apreciada. A garantia constitucional:',[
'também abrange ameaça a direito, permitindo tutela preventiva nos requisitos próprios, sem exigir consumação do dano por esse fundamento.',
'abrange apenas lesão consumada, ficando a ameaça restrita a mecanismos administrativos.',
'abrange ameaça somente se o direito for patrimonial e o valor do futuro prejuízo já estiver liquidado.',
'exige em todo caso o encerramento de processo administrativo, mesmo sem requisito legal específico pertinente à situação.',
'é afastada pela possibilidade de futura indenização, que torna desnecessário examinar prevenção da lesão.'
], 'O art. 5º, XXXV, menciona lesão ou ameaça a direito. A proteção judicial não se limita a reparação depois do dano; pode ser preventiva, respeitados os requisitos processuais pertinentes. A questão não dispensa esses requisitos, apenas afasta a necessidade geral de aguardar a lesão consumada.',[
'Exclui a ameaça expressamente protegida pelo inciso.',
'O dispositivo não faz essa restrição a direitos patrimoniais liquidados.',
'O inciso XXXV não cria esse esgotamento administrativo universal, e o caso afasta exigência especial pertinente.',
'Possibilidade de reparação futura não elimina a garantia de apreciação preventiva.'
]);
add(231,'CF, art. 5º, XXXVI; LINDB, art. 6º',
'São comparadas três situações: I — ato já consumado segundo a lei vigente quando efetuado; II — decisão judicial da qual já não cabe recurso; III — mera expectativa de futuramente preencher requisitos ainda não atendidos. A classificação adequada é:',[
'I corresponde a ato jurídico perfeito; II, a coisa julgada; III não se torna direito adquirido apenas pela expectativa descrita.',
'I perde a condição de ato jurídico perfeito enquanto houver efeitos futuros; II é coisa julgada e III é expectativa.',
'I e III são igualmente direitos adquiridos, porque basta a intenção de conservar a legislação anterior.',
'II não pode ser coisa julgada antes do cumprimento integral da decisão, ainda que não caiba recurso.',
'III é direito adquirido por anteceder a lei nova, enquanto I perde proteção sempre que seus requisitos legais forem alterados.'
], 'O art. 5º, XXXVI, protege direito adquirido, ato jurídico perfeito e coisa julgada. A LINDB identifica ato já consumado conforme a lei de seu tempo e decisão judicial sem recurso como as duas últimas figuras. Expectativa de preencher requisitos futuros não equivale, por si, a direito já adquirido.',[
'Consumação do ato conforme a lei de seu tempo não exige que todos os seus efeitos futuros já tenham terminado.',
'Intenção de manter a lei não transforma requisitos futuros em direito adquirido.',
'Coisa julgada não depende de execução integral para se caracterizar.',
'Mera anterioridade da expectativa não elimina sua diferença em relação à situação consumada.'
]);
add(232,'CF, art. 5º, XXXVII e LIII',
'Uma autoridade propõe escolher, para processo concreto já identificado, julgador de sua preferência fora dos critérios gerais de competência e distribuição. Sustenta que a reputação do escolhido torna dispensável observar as regras. O exame deve considerar:',[
'a garantia de autoridade competente e juiz natural, que não é substituída pela confiança pessoal da autoridade no julgador escolhido.',
'a reputação como fonte suficiente de competência, capaz de dispensar as regras gerais no processo concreto.',
'a possibilidade de corrigir a escolha casuística apenas pelo fato de o nome do escolhido ser divulgado publicamente.',
'a prevalência do consentimento administrativo sobre a competência, por se tratar de atividade de organização do serviço.',
'a dispensa de juiz natural quando existir possibilidade de recurso, pois a segunda instância supre qualquer escolha inicial.'
], 'Os incisos XXXVII e LIII vedam juízo ou tribunal de exceção e asseguram processamento e julgamento pela autoridade competente. Confiança, reputação ou publicidade não criam competência casuística à margem das regras gerais, nem o recurso autoriza desconsiderá-las na origem.',[
'Reputação pessoal não substitui competência juridicamente definida.',
'Publicar a escolha não sana sua incompatibilidade com os critérios gerais.',
'Organização administrativa não afasta a garantia de autoridade competente.',
'Possibilidade de recurso não dispensa a observância do juiz natural.'
]);
add(234,'CF, art. 5º, XLII e XLIV',
'Uma tabela compara racismo e ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático. Considerando as qualificações expressas nos incisos XLII e XLIV, ambos são:',[
'inafiançáveis e imprescritíveis, sem confundir essa previsão com a disciplina constitucional de outras categorias de crimes.',
'inafiançáveis e prescritíveis, porque imprescritibilidade só se aplica às penas depois da condenação.',
'imprescritíveis, mas a inafiançabilidade constitucional se limita à ação de grupos militares, excluídos os civis.',
'prescritíveis, com inafiançabilidade do racismo e possibilidade de fiança para grupos armados civis.',
'inafiançáveis, sendo a imprescritibilidade do racismo dependente de sua classificação como crime hediondo.'
], 'O inciso XLII qualifica racismo como inafiançável e imprescritível; o XLIV faz o mesmo para ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático. A previsão é direta e não depende de equiparação do racismo a crime hediondo.',[
'Ambas as hipóteses recebem imprescritibilidade constitucional expressa.',
'O inciso XLIV inclui grupos civis e militares, sem a exclusão proposta.',
'Retira imprescritibilidade e admite fiança em hipótese constitucionalmente inafiançável.',
'A imprescritibilidade do racismo deriva do inciso XLII, não de classificação legal como hediondo.'
]);
add(236,'CF, art. 5º, L',
'Administração prisional nega condições para que presidiária permaneça com seu filho durante a amamentação. Afirma que a condenação retira essa garantia e que ela existiria apenas na prisão provisória. Pelo inciso L do art. 5º:',[
'a garantia às presidiárias não é afastada pela simples condição de condenada e exige assegurar as condições constitucionalmente previstas para o período.',
'a garantia se extingue com a sentença condenatória, pois a Constituição a reserva à prisão sem condenação.',
'a garantia do inciso L só existe depois de decisão definitiva de guarda em processo de família, requisito textual indispensável em todos os casos.',
'a garantia depende de o parto ter ocorrido dentro da prisão, excluindo a mulher cujo filho já havia nascido quando ela ingressou.',
'o inciso L impõe automaticamente substituir toda prisão por domiciliar, sem examinar outros requisitos legais da modalidade de custódia.'
], 'O art. 5º, L, assegura às presidiárias condições para permanecer com seus filhos durante a amamentação. A condenação não é causa constitucional automática de exclusão dessa proteção. O item não decide, por si, duração detalhada, modalidade de custódia ou outros direitos legais da mãe e da criança.',[
'O texto não limita a proteção às presas provisórias.',
'O inciso não estabelece essa decisão definitiva como condição textual universal da garantia.',
'O local do parto não é a restrição constitucional proposta para a amamentação.',
'Assegurar condições de permanência não equivale a decidir automaticamente toda modalidade de custódia.'
]);
add(237,'CF, art. 5º, LXIII',
'Antes do interrogatório, preso que desconhece seus direitos recebe a informação de que deve responder primeiro e só depois poderá saber sobre silêncio e assistência de advogado. A Constituição exige considerar que:',[
'a informação sobre o direito ao silêncio e a assistência assegurada não deve ser postergada para depois da primeira oitiva, como se não protegesse esse momento.',
'a informação pode ser postergada porque o direito ao silêncio só surge após a primeira resposta à autoridade.',
'a assistência é assegurada apenas depois do oferecimento da denúncia, sem relevância constitucional para o interrogatório policial.',
'o preso precisa declarar intenção de contratar defensor particular para adquirir o direito constitucional de ser informado.',
'o exercício do silêncio é incompatível com assistência de advogado, devendo o preso escolher uma das garantias.'
], 'O inciso LXIII assegura informação sobre direitos, entre eles permanecer calado, e assistência da família e de advogado. Essas garantias não são condicionadas a responder primeiro, à denúncia ou a contratar advogado particular. O caso trata do adiamento que esvaziaria a proteção no interrogatório.',[
'O direito não nasce apenas depois da primeira resposta.',
'O texto não adia a assistência para depois da denúncia.',
'Informação de direitos não depende de intenção de contratar defensor particular.',
'Silêncio e assistência são garantias compatíveis, não opções excludentes.'
]);
add(238,'CF, art. 5º, LXVI; CPP, art. 321',
'Em situação de prisão inicialmente legal, os requisitos de liberdade provisória sem fiança admitida em lei estão presentes. O parecer pretende manter a custódia apenas porque toda liberdade provisória exigiria pagamento e encerraria o processo penal. A análise correta é:',[
'a Constituição contempla liberdade provisória com ou sem fiança; sua concessão não significa, por si, absolvição ou encerramento do processo.',
'a liberdade provisória depende sempre de fiança, mesmo quando a lei admite a hipótese sem pagamento.',
'a concessão exige absolvição prévia, pois liberdade provisória e continuidade da persecução são incompatíveis.',
'a modalidade sem fiança impede impor outras medidas cautelares legalmente cabíveis, pois a ausência de valor elimina toda obrigação processual.',
'a liberdade sem fiança somente pode ser concedida depois de extinta a punibilidade, por não haver processo a preservar.'
], 'O inciso LXVI menciona liberdade provisória com ou sem fiança quando a lei a admitir. O item informa os requisitos da hipótese legal sem fiança. Essa providência não se confunde com sentença absolutória ou extinção da punibilidade, e não se pode manter prisão apenas pela exigência de pagamento que o caso não comporta.',[
'Contraria a previsão expressa de liberdade provisória sem fiança.',
'A medida não depende de absolvição prévia e pode coexistir com o processo.',
'Liberdade sem fiança não elimina por si as medidas cautelares cabíveis segundo os requisitos legais.',
'A medida é provisória e não exige extinção prévia da punibilidade.'
]);
add(239,'CF, art. 5º, LXXIV',
'Pessoa que comprova insuficiência de recursos solicita orientação jurídica e defesa. O órgão limita a garantia constitucional à dispensa de uma taxa processual, afirmando que assistência integral não abrange atendimento jurídico. O inciso LXXIV assegura:',[
'assistência jurídica integral e gratuita, cujo conteúdo não se reduz automaticamente à dispensa isolada de taxa processual.',
'assistência apenas depois de condenação definitiva, porque orientação anterior depende de pagamento.',
'dispensa de taxa como substituta de toda orientação e defesa, mesmo comprovada a insuficiência.',
'assistência limitada ao processo penal, ficando pretensões civis fora da garantia constitucional.',
'gratuidade limitada ao primeiro ato de orientação, devendo a defesa posterior ser necessariamente contratada e paga pelo assistido.'
], 'O art. 5º, LXXIV, prevê assistência jurídica integral e gratuita a quem comprovar insuficiência de recursos. Não é mera isenção pontual de taxa nem direito reservado a servidores ou condenados. A prestação deve observar seu regime jurídico, sem reduzir o sentido de assistência jurídica a uma única despesa.',[
'A garantia não depende de condenação definitiva prévia.',
'Uma isenção de taxa não substitui necessariamente orientação e defesa compreendidas na assistência.',
'O dispositivo não limita a garantia à esfera penal.',
'A integralidade não se reduz, por essa regra geral, ao primeiro ato seguido de defesa necessariamente paga.',
]);
add(240,'CF, art. 5º, LXXV',
'O Estado reconhece que uma pessoa permaneceu presa além do tempo fixado na sentença, sem outro título legítimo de custódia. Um parecer condiciona qualquer indenização à condenação criminal anterior e dolosa do agente responsável. Considerando a garantia específica:',[
'o inciso LXXV prevê indenização por prisão além do tempo fixado na sentença, sem impor essa condenação criminal prévia como requisito geral.',
'a indenização depende sempre de condenação penal dolosa do agente, pois sem ela não há previsão constitucional para o excesso reconhecido.',
'a indenização é constitucionalmente restrita ao erro judiciário na condenação e não alcança excesso de tempo de prisão.',
'a previsão só alcança prisão preventiva antes da condenação, excluindo excessos reconhecidos na execução da pena.',
'o reconhecimento administrativo do excesso substitui a indenização por simples baixa do registro, que esgota a garantia.'
], 'O art. 5º, LXXV, menciona condenado por erro judiciário e pessoa presa além do tempo da sentença. O caso afasta outro título de custódia e trata da segunda hipótese. A Constituição não condiciona essa previsão a condenação criminal dolosa prévia do agente, sem dispensar a apreciação dos demais pressupostos e da reparação cabível.',[
'Acrescenta requisito criminal prévio geral não estabelecido no inciso.',
'O excesso de prisão é hipótese expressa, além do erro judiciário.',
'O inciso contempla expressamente prisão além do tempo da sentença, sem a exclusão da execução proposta.',
'Corrigir registro não equivale, necessariamente, a reparar o dano constitucionalmente abrangido.'
]);
add(241,'CF, art. 144, § 1º, I, a; EC 142/2026',
'Ao ler a enumeração de entidades federais do art. 144, § 1º, I, a, um parecer equipara empresa pública e sociedade de economia mista, por ambas poderem ser controladas pela União. Examinando apenas a enumeração expressa, sem outro fator de competência no caso:',[
'a alínea menciona autarquias e empresas públicas da União; não se deve ampliar automaticamente essa enumeração a toda sociedade de economia mista apenas pelo controle federal.',
'a alínea menciona sociedades de economia mista e exclui empresas públicas, pois estas possuem personalidade privada.',
'o controle acionário federal converte qualquer empresa em autarquia para aplicação da enumeração.',
'a alínea inclui apenas órgãos sem personalidade jurídica, deixando autarquias e empresas públicas fora de seu alcance.',
'a participação acionária da União torna qualquer sociedade estatal empresa pública para o inciso, independentemente de sua forma jurídica.'
], 'A alínea a refere-se à União e a suas entidades autárquicas e empresas públicas, com as ressalvas constitucionais atuais. Empresa pública e sociedade de economia mista não se confundem. A questão limita-se à enumeração: não exclui que outro fundamento jurídico justifique atuação federal em situação distinta.',[
'Inverte a enumeração, que inclui expressamente empresas públicas.',
'Controle acionário não transforma sociedade em autarquia.',
'A alínea menciona entidades com personalidade própria, como autarquias e empresas públicas.',
'Participação acionária não torna equivalentes as formas jurídicas de empresa pública e sociedade de economia mista.'
]);
add(242,'CF, art. 144, § 1º, II',
'Em operação contra contrabando e descaminho, a PF atua na prevenção e repressão, enquanto órgão fazendário exerce sua competência fiscal. O parecer considera a atuação policial motivo suficiente para afastar a atuação fazendária. Pelo texto constitucional:',[
'a atribuição da PF é prevista sem prejuízo da ação fazendária e de outros órgãos nas respectivas áreas de competência.',
'a primeira atuação policial extingue a atribuição fiscal sobre os fatos, transferindo à PF toda decisão fazendária.',
'a atribuição policial exige homologação formal do órgão fazendário como condição constitucional para iniciar a atuação descrita.',
'a atuação fiscal exclui investigação policial, porque a Constituição trata contrabando e descaminho como matérias apenas administrativas.',
'a PF depende de delegação individual do órgão fiscal, que é a fonte constitucional de sua atribuição nesses delitos.'
], 'O art. 144, § 1º, II, prevê prevenir e reprimir tráfico ilícito, contrabando e descaminho sem prejuízo da ação fazendária e de outros órgãos nas respectivas competências. Cooperação não é transferência automática de todas as atribuições para quem atua primeiro, nem negação da dimensão penal ou fiscal.',[
'A atuação policial não extingue automaticamente a competência fiscal própria.',
'O inciso prevê convivência de atribuições, não essa homologação fazendária como condição constitucional geral.',
'A Constituição prevê atuação policial e não limita os fatos à esfera administrativa.',
'A atribuição da PF deriva do texto constitucional e da disciplina pertinente, não dessa delegação individual.'
]);
add(244,'CF, art. 144, § 7º',
'Uma autoridade pretende substituir por ato interno toda a disciplina legal de organização e funcionamento dos órgãos de segurança, invocando eficiência. Não se trata de simples detalhamento operacional de lei vigente. O § 7º do art. 144:',[
'prevê disciplina por lei para garantir eficiência, que não autoriza afastar a própria exigência legal sob esse fundamento.',
'permite dispensar lei quando o ato interno fixar metas, pois eficiência substitui a reserva de disciplina legal.',
'reserva a lei apenas o ingresso em carreira, deixando organização e funcionamento fora do objeto do § 7º.',
'estabelece eficiência como tema apenas orçamentário, sem conexão com organização ou funcionamento dos órgãos.',
'autoriza cada órgão a afastar normas legais que considere lentas, desde que comunique a decisão à chefia.'
], 'O § 7º determina que a lei discipline organização e funcionamento dos órgãos responsáveis pela segurança pública para garantir eficiência. O caso exclui detalhamento lícito de lei: pretende substituí-la. Eficiência não é fundamento para dispensar a forma constitucionalmente exigida.',[
'Fixação de metas não substitui a exigência de disciplina legal.',
'Organização e funcionamento são precisamente objetos da disciplina legal indicada no § 7º.',
'A conexão com organização e funcionamento é expressa no § 7º.',
'Comunicar a chefia não autoriza afastar unilateralmente normas legais.'
]);
add(245,'CF, arts. 39, §§ 1º, 4º e 8º, e 144, § 9º',
'Uma carreira policial adota subsídio em parcela única, com valores legais diferentes para níveis de responsabilidade e complexidade. O parecer afirma que parcela única exige valor idêntico para todos os níveis da carreira. A distinção correta é:',[
'parcela única diz respeito à forma remuneratória e não impede, por si, escalonamento legal de valores entre níveis da carreira.',
'parcela única impõe subsídio nominal idêntico a todos os integrantes, independentemente do nível e das atribuições.',
'o escalonamento só pode ocorrer por gratificações adicionais ordinárias, porque o valor da parcela única não admite variação legal.',
'a existência de níveis permite fixar valores por acordo individual, dispensando a lei remuneratória.',
'a parcela única elimina a observância do teto em níveis superiores, pois a complexidade cria exceção automática ao limite.'
], 'Subsídio em parcela única não equivale a valor único para todos os níveis. O regime admite escalonamento legal da carreira, relacionado a responsabilidade e complexidade, sem afastar lei específica, teto e vedações próprias de acréscimos remuneratórios. A questão não decide genericamente toda verba indenizatória ou direito específico.',[
'Confunde unidade de parcela com identidade de valor entre posições diferentes.',
'O escalonamento pode refletir-se no valor legal do próprio subsídio, sem essa gratificação necessária.',
'Níveis de carreira não dispensam lei específica para valores remuneratórios.',
'Complexidade não cria dispensa automática do regime constitucional do teto.'
]);
add(247,'CF, art. 144, § 8º-B; EC 142/2026; STF, Tema 656',
'Um Município mantém guarda com atuação de segurança urbana e corregedoria própria. O parecer afirma que o controle externo pelo Ministério Público só incidiria após transformá-la formalmente em polícia municipal. Considerando o texto de 2026:',[
'guardas e polícias municipais estão sujeitas ao controle externo pelo MP; corregedoria interna e denominação do órgão não afastam a previsão.',
'a corregedoria substitui integralmente o controle externo, que só ocorre em órgão sem apuração disciplinar própria.',
'o controle externo depende exclusivamente de mudar o nome de guarda para polícia, independentemente da atuação concreta.',
'a previsão se limita às polícias estaduais, deixando guardas e polícias municipais fora de qualquer referência constitucional expressa.',
'o controle externo autoriza a guarda a assumir polícia judiciária estadual, suprindo os limites de sua competência.'
], 'O § 8º-B, incluído pela EC 142/2026, sujeita guardas e polícias municipais ao controle externo do Ministério Público. Isso convive com corregedoria interna e não transfere atribuições de polícia judiciária. O Tema 656 também reconhece controle externo na atuação das guardas, sem a transformação nominal proposta.',[
'Controle disciplinar interno e controle externo são mecanismos distintos e compatíveis.',
'A Constituição inclui expressamente guardas, sem exigir essa mudança de nome.',
'O § 8º-B menciona expressamente os órgãos municipais indicados.',
'Controle externo não supre nem amplia competências de investigação judiciária.'
]);
add(249,'CF, art. 5º, III e XLIII',
'Ao examinar responsabilização por tortura, um parecer a limita ao executor material e exclui de antemão mandantes e pessoas que, podendo evitar a prática, se omitem. No plano da previsão constitucional expressa, o parecer:',[
'desconsidera o inciso XLIII, que inclui mandantes, executores e os que, podendo evitar os crimes ali mencionados, se omitem.',
'está correto, porque o inciso III proíbe tortura, mas o XLIII restringe a responsabilização constitucional ao executor material.',
'deve excluir apenas mandantes, mantendo responsabilidade automática de qualquer pessoa ligada administrativamente ao autor.',
'está correto se o agente omitente não tiver praticado ato físico, pois a Constituição não contempla omissão nessa previsão.',
'deve limitar a responsabilização aos titulares de cargo de comando, ainda que outras pessoas tenham executado materialmente o fato.'
], 'O inciso III veda tortura e tratamento desumano ou degradante. O XLIII inclui na previsão de responsabilidade mandantes, executores e os que, podendo evitar os crimes nele mencionados, se omitem. Isso não significa responsabilidade objetiva pela mera chefia: a aplicação concreta exige os pressupostos legais e processuais próprios.',[
'O inciso XLIII não se limita ao executor material.',
'Mandantes são incluídos, e mero vínculo administrativo não cria responsabilidade automática.',
'A omissão de quem pode evitar está expressamente contemplada.',
'O texto não exclui executores em favor de responsabilizar apenas chefias.'
]);

const plan=JSON.parse(fs.readFileSync('relatorios/Constitucional_Pendencias_Dirigidas_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===5).items;
if(rows.length!==34||new Set(rows.map(r=>r.n)).size!==34||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Manifesto diferente dos 34 IDs previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-constitucional').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);if(!old)throw Error('ID ausente '+r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'constitucional-dirigidos-20261211-l5'},decision:'targeted_editorial_repair',originalFinding:expected.find(x=>x.number===r.n).finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=5&&n<=9)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=3874667&numeroProcesso=612975&numeroTema=377',
'https://portal.stf.jus.br/processos/detalhe.asp?incidente=2694206',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4144344&numeroTema=612',
'https://portal.stf.jus.br/constituicao-supremo/artigo.asp?abrirArtigo=39&abrirBase=CF',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=3832832&numeroProcesso=608588&numeroTema=656'
];
fs.writeFileSync('dist/assets/constitucional-dirigidos-lote5.js','// Último lote dirigido: 34 reparos, sem alteração de identidade ou numeração.\nexport const constitucionalDirigidosLote5 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Constitucional_Dirigidos_Lote_5_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline:'6b4786d',count:34,method:'Revisão individual dos 34 achados finais, com núcleo temático, identidade, número, assunto e área preservados. Quatro razões específicas por item e chave embaralhada com controle de distribuição. Casos autossuficientes e condições normativas explícitas, sem preenchimento automático nem certificação psicométrica.',normativeCutoff:'2026-12-11',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
