import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='aa96ed1',temp='dist/assets/.penal-autoria-l3-baseline.mjs';
if(fs.existsSync(temp))throw Error('Arquivo temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons,classification)=>rows.push({n,basis,finding,stem,options,explanation,reasons,classification});
add(201,'CP, arts. 1º e 2º; continuidade normativo-típica','A definição de abolitio repetia a questão 3 sem distinguir mudança formal e descriminalização.',
'Lei revoga determinado artigo penal e, simultaneamente, transfere integralmente a mesma conduta incriminada para outro dispositivo, sem intervalo de vigência e sem mudança favorável de elementos ou sanção. A defesa invoca abolitio apenas pela revogação do número antigo. A análise correta é:',[
'houve continuidade da incriminação, e a mudança de localização do tipo não constitui, nessa hipótese, abolitio criminis.',
'houve abolitio, porque a revogação formal do artigo extingue a punibilidade apesar da incriminação simultânea da mesma conduta.',
'o novo dispositivo é inaplicável ao fato anterior por ser lei temporária, embora não tenha prazo determinado.',
'a permanência do bem jurídico permite aplicar o novo tipo por analogia, sem que seja necessária correspondência entre seus elementos.',
'a transferência do tipo exige nova ação pelo mesmo fato, sem aproveitamento da imputação regularmente formulada.'
], 'Abolitio exige que o fato deixe de ser penalmente incriminado, e não apenas que mude o número do dispositivo. A hipótese mantém integralmente a incriminação, sem intervalo ou tratamento mais benéfico: há continuidade normativo-típica. A comparação deve recair no conteúdo das normas, não apenas na palavra revogação.',[
'A permanência do mesmo conteúdo incriminador afasta a descriminalização invocada.',
'Lei temporária não decorre de simples renumeração do tipo penal.',
'Continuidade exige comparar o conteúdo típico; não é incriminação por analogia baseada apenas no bem jurídico.',
'A continuidade da incriminação não impõe duplicar a persecução do mesmo fato.'
]);
add(202,'CP, art. 2º, parágrafo único','Perguntava apenas o nome da retroatividade benéfica, já testada na questão 4.',
'Fato é praticado sob lei A. Depois, lei B reduz a pena; antes do julgamento, lei C restabelece a pena mais elevada. Não há outras diferenças nem lei excepcional ou temporária. Comparadas integralmente as disciplinas, deve prevalecer:',[
'a lei B, mais favorável, embora intermediária e já revogada quando do julgamento.',
'a lei C, porque a data do julgamento define a lei penal aplicável sem comparação com a intermediária.',
'a lei A, porque a lei B não vigorava na data da conduta nem na data da sentença.',
'a soma das reduções de B com trechos escolhidos de A e C, para criar uma quarta disciplina judicial.',
'a lei A, salvo se o benefício de B tivesse sido reconhecido judicialmente antes de sua revogação por C.'
], 'A garantia de aplicação da lei penal mais benéfica também alcança a lei intermediária: B retroage em relação ao fato e conserva eficácia favorável apesar de revogada antes do julgamento. A hipótese exige comparar os regimes integralmente e afasta leis temporárias ou excepcionais; não autoriza criar nova lei combinando trechos escolhidos.',[
'A vigência na data do julgamento não afasta o regime intermediário mais benéfico.',
'A lei intermediária favorável não precisa vigorar em uma dessas duas datas para beneficiar o fato.',
'O caso não autoriza combinação judicial de trechos em uma disciplina inexistente.',
'O direito ao regime intermediário favorável não exige reconhecimento judicial anterior à revogação.'
]);
add(203,'CP, art. 5º, § 1º','O nome territorialidade temperada era escolhido entre princípios desconexos.',
'Crime comum ocorre a bordo de embarcação brasileira de natureza privada em alto-mar. Não há regra internacional que afaste a incidência indicada. Para os efeitos do art. 5º do Código Penal, a embarcação é:',[
'extensão do território nacional na situação descrita, permitindo aplicar a regra de territorialidade por equiparação.',
'território estrangeiro pelo simples fato de não se encontrar no mar territorial brasileiro.',
'extensão nacional apenas se houver delegação de serviço público, pois a natureza privada impediria a equiparação territorial.',
'local sem lei penal aplicável até alcançar um porto, porque alto-mar impede incidência territorial por equiparação.',
'local sujeito exclusivamente à lei da nacionalidade da vítima, que substitui a bandeira brasileira nesse critério.'
], 'O art. 5º, § 1º, inclui como extensão do território nacional as embarcações brasileiras mercantes ou privadas que se encontrem em alto-mar. A hipótese trata de território por equiparação, preservadas convenções e regras internacionais. Não se confunde com a regra própria de embarcações públicas, que tem alcance espacial distinto.',[
'O alto-mar não elimina a equiparação legal da embarcação privada brasileira.',
'A regra delimitada não exige serviço militar ou delegação pública para a embarcação privada brasileira em alto-mar.',
'A lei não cria esse intervalo de ausência de incidência até chegada a porto.',
'A nacionalidade da vítima não substitui a regra expressa delimitada.'
]);
add(204,'CP, art. 13, caput e § 1º','O original omitia superveniência e repetia a ruptura causal já cobrada na questão 8.',
'Lesão dolosa desencadeia complicação clínica que, segundo a perícia, integra seu desdobramento causal normal e causa a morte. Não houve evento posterior autônomo que a produzisse por si só. O agente sustenta rompimento do nexo pela existência de tratamento hospitalar. Quanto à causalidade:',[
'o tratamento e a complicação normal descritos não bastam para a exclusão do resultado prevista no § 1º do art. 13.',
'a internação transfere a causalidade ao hospital, afastando a relação entre lesão e morte delimitada pela perícia.',
'a existência de complicação torna o resultado independente, mesmo quando decorre normalmente da lesão inicial.',
'a responsabilidade pelo resultado decorre apenas da sequência temporal, dispensada análise causal da complicação.',
'a manutenção do nexo comprova dolo de matar, dispensada investigação do elemento subjetivo do agente.'
], 'O § 1º exige causa superveniente relativamente independente que produza por si só o resultado. A premissa descreve desdobramento normal da lesão, sem essa autonomia, e o mero atendimento hospitalar não rompe a imputação causal. Manter o nexo não dispensa examinar dolo, culpa e demais requisitos para atribuir juridicamente a morte.',[
'A internação não transfere automaticamente a causalidade descrita para o hospital.',
'Complicação causalmente normal não é equiparada a evento autônomo só pelo nome.',
'Cronologia não substitui a análise do nexo causal.',
'Nexo causal e dolo são requisitos distintos.'
]);
add(205,'CP, art. 13, § 2º, c','Omissão relevante era a única resposta plausível; faltava distinguir fontes da posição de garante.',
'Após criar com seu comportamento anterior um risco concreto de afogamento, agente percebe a situação e pode intervir de modo eficaz e seguro, mas aceita a morte e nada faz. A prova fixa que a atuação devida a evitaria. Mesmo sem contrato ou parentesco, o dever de agir decorre:',[
'da criação prévia do risco, uma das fontes legais da posição de garante para a omissão penalmente relevante.',
'do parentesco presumido entre quem cria o risco e a vítima, que substitui a demonstração de responsabilidade anterior.',
'de contrato tácito obrigatório, pois a criação do risco só adquire relevância penal após acordo de proteção.',
'de solidariedade comum, que afasta imputação do resultado apesar da criação anterior do risco.',
'da morte posterior por si só, dispensados tanto a possibilidade de agir quanto o vínculo do comportamento anterior.'
], 'O art. 13, § 2º, c, inclui quem, com comportamento anterior, criou o risco da ocorrência do resultado. Não é indispensável acumular essa fonte com parentesco ou contrato. A hipótese também fixa possibilidade de agir, evitabilidade e aceitação da morte; não fundamenta responsabilidade pelo mero resultado nem por simples dever genérico de socorro.',[
'Não se presume parentesco nem ele é requisito da fonte prevista na alínea c.',
'A fonte por criação de risco não depende de contratação posterior.',
'O dever especial descrito ultrapassa o dever genérico de solidariedade.',
'Possibilidade de agir e pressupostos da imputação não podem ser dispensados.'
]);
add(206,'CP, art. 18, I','A definição de dolo eventual era repetida no comando e na correta.',
'Agente pratica conduta arriscada para alcançar outra finalidade. A prova demonstra que representou a morte como possível e a aceitou como consequência de seu agir, sem desejar esse resultado como objetivo principal. No plano subjetivo, a conclusão é:',[
'dolo eventual quanto à morte, pois a ausência de finalidade principal homicida não afasta a aceitação comprovada do risco.',
'culpa consciente, porque a morte não era a finalidade principal, ainda que sua ocorrência tivesse sido aceita.',
'culpa inconsciente, porque a finalidade diversa impede reconhecer que o agente representou o resultado.',
'dolo direto quanto à morte, porque a aceitação do risco equivale a ter a morte como finalidade desejada.',
'ausência de elemento subjetivo, porque a finalidade principal não corresponde ao resultado efetivamente causado.'
], 'O art. 18, I, abrange querer o resultado ou assumir o risco de produzi-lo. A prova fixa aceitação da morte possível sem desejo como finalidade principal, caracterizando dolo eventual. Culpa consciente exige não aceitar o resultado e confiar em sua evitação; finalidade diversa, isoladamente, não elimina a forma eventual de dolo.',[
'A aceitação expressamente demonstrada afasta a culpa consciente delimitada.',
'A representação do resultado foi comprovada no caso.',
'Querer diretamente a morte e aceitar seu risco são modalidades distintas de dolo.',
'O elemento subjetivo não depende de o resultado ser a finalidade principal.'
]);
add(207,'CP, art. 18, I e II','O comando já enunciava o critério de distinção e pedia repeti-lo.',
'Laudo aponta risco objetivamente elevado de morte em uma conduta. A acusação usa apenas essa probabilidade para afirmar dolo eventual. As demais provas, porém, fixam previsão acompanhada de confiança concreta na evitação, sem aceitação do resultado, e violação culposa de cuidado. A valoração adequada é:',[
'a probabilidade elevada não substitui a prova da aceitação; pelas premissas subjetivas fixadas, trata-se de culpa consciente.',
'o risco elevado comprova dolo eventual por critério matemático, tornando irrelevante a confiança na evitação demonstrada.',
'a confiança na evitação exclui a culpa, ainda que estejam provados previsão e descumprimento do cuidado exigível.',
'a representação do risco impõe culpa inconsciente, porque a ausência de aceitação elimina o conhecimento do perigo.',
'o resultado morte define dolo direto, pois a classificação subjetiva deve decorrer da gravidade final da consequência.'
], 'Probabilidade objetiva e elemento subjetivo não são o mesmo dado. A culpa consciente combina previsão com confiança na não ocorrência, sem assumir o risco. A hipótese fixa esse estado e violação de cuidado, impedindo substituir sua análise por cálculo de probabilidade ou pela gravidade do resultado, sem pretender esgotar a prova do dolo em casos reais.',[
'O dado probabilístico não é critério automático substitutivo da aceitação.',
'Confiança na evitação pode coexistir com culpa consciente.',
'A previsão demonstrada impede classificá-la como culpa inconsciente.',
'Resultado grave não prova, isoladamente, vontade direta de produzi-lo.'
]);
add(208,'CP, arts. 18, parágrafo único, e 20, caput; art. 155','A antiga questão só pedia identificar exclusão do dolo, com opções processuais.',
'Agente leva bolsa idêntica à sua, acreditando sinceramente ser o dono. O erro sobre a titularidade era evitável, mas não se prova vontade de subtrair coisa alheia. Não há figura especial aplicável. Quanto ao furto e ao erro de tipo:',[
'o erro exclui o dolo; sua evitabilidade não cria furto culposo, modalidade sem previsão na figura indicada.',
'a evitabilidade preserva o dolo de furto, porque o agente podia ter conferido a titularidade antes de sair.',
'o erro reduz a pena do furto doloso de um sexto a um terço, sem interferir na vontade típica.',
'a falta de cautela torna punível furto culposo pela cláusula geral de culpa do art. 18.',
'a semelhança das bolsas demonstra erro de proibição, pois a pessoa reconheceu a propriedade alheia e ignorou a vedação.'
], 'A titularidade alheia é dado fático do tipo. O art. 20 exclui o dolo pelo erro de tipo e admite punição culposa quando prevista em lei; não cria modalidade culposa inexistente. A evitabilidade permite investigar culpa nos tipos que a admitem, mas não restaura o dolo nem converte o engano sobre fatos em erro de proibição.',[
'Poder evitar o erro não equivale a conhecer a circunstância e querer subtrair coisa alheia.',
'A fração proposta não é o efeito do erro de tipo delimitado.',
'O art. 18 exige previsão de punição culposa, não a cria para o furto.',
'O agente desconhecia a titularidade alheia, e não a proibição diante de fatos corretamente percebidos.'
]);
add(209,'CP, art. 14, parágrafo único; STJ, orientação sobre iter criminis','A pergunta se limitava à fração legal, sem examinar sua graduação.',
'Em duas tentativas do mesmo delito, a prova demonstra execuções em estágios diferentes: uma é interrompida logo no início, e a outra chega muito perto da consumação. Sem regra especial, a escolha motivada da redução deve considerar que:',[
'maior proximidade da consumação justifica menor redução dentro da faixa legal de um a dois terços.',
'maior proximidade da consumação justifica maior redução, porque a execução mais avançada merece o benefício superior.',
'a falta de consumação impõe fração fixa de metade nos dois casos, sem considerar o caminho percorrido.',
'a fração deve ser definida pelo valor da reparação posterior, substituindo o grau de desenvolvimento executivo.',
'a interrupção logo no início impõe pena de delito consumado, por não permitir avaliar quantos atos faltavam.'
], 'A redução por tentativa varia de um a dois terços. A orientação do STJ usa o iter criminis: quanto mais próximo da consumação o delito, menor a redução, com fundamentação nas circunstâncias provadas. Não há fração fixa universal nem substituição desse critério pelo comportamento reparatório posterior.',[
'Inverte a relação entre aproximação da consumação e intensidade da redução.',
'A lei prevê faixa, não fração fixa de metade para ambos os estágios.',
'Reparação posterior não substitui o desenvolvimento da execução para esse critério.',
'Execução interrompida no início não afasta por isso a regra de redução da tentativa.'
]);
add(210,'CP, art. 70, caput','O número de ações era a única operação exigida, sem a ressalva de desígnios autônomos.',
'Por uma só ação dolosa, agente pratica dois crimes contra vítimas distintas. A prova reconhece desígnios autônomos em relação aos resultados e afasta continuidade delitiva. Para a consequência do concurso formal descrito:',[
'as penas são aplicadas cumulativamente, conforme a ressalva legal para ação dolosa com desígnios autônomos.',
'aplica-se a pena de um crime aumentada de um sexto a metade, porque a unidade de ação afasta a ressalva de autonomia.',
'aplica-se uma pena sem aumento, porque os desígnios autônomos tornam o segundo resultado mero exaurimento.',
'a presença de duas vítimas torna material a execução por duas ações, apesar da ação única comprovada.',
'a autonomia exige punir apenas o crime de maior pena, compensando o segundo mediante agravante genérica.'
], 'O art. 70 distingue o regime de exasperação da hipótese de ação ou omissão dolosa com crimes resultantes de desígnios autônomos, em que as penas se somam. A unidade de ação não elimina essa ressalva nem deve ser reescrita como duas ações só para justificar a cumulação. A conclusão depende das premissas expressamente fixadas.',[
'Ignora a ressalva de desígnios autônomos prevista no caput.',
'Autonomia dos desígnios não transforma o segundo crime em exaurimento do primeiro.',
'Número de vítimas não altera o número de ações comprovado.',
'A lei não substitui a pena do segundo crime pela agravante proposta.'
]);
add(211,'CP, art. 121-A, §§ 1º e 3º; art. 30','A distinção genérica dolo de matar versus lesão era repetida; faltava aprofundar feminicídio.',
'Em fato de 2025, terceiro adere conscientemente à execução de feminicídio cometido em contexto comprovado de violência doméstica e familiar. Ele conhece essa circunstância, mas não mantém relação doméstica com a vítima. Quanto à elementar e ao concurso:',[
'a ausência de vínculo doméstico próprio não impede a comunicação da circunstância elementar conhecida ao coautor ou partícipe.',
'o terceiro responde por homicídio simples porque o vínculo doméstico deveria existir pessoalmente entre ele e a vítima.',
'a comunicação depende de o terceiro ser cônjuge da vítima, ainda que conheça e integre a mesma execução.',
'o conhecimento da violência doméstica é irrelevante, pois a contribuição material já transfere elementares desconhecidas.',
'a circunstância doméstica só pode influenciar a pena do executor direto, porque não integra o tipo autônomo.'
], 'O § 3º do art. 121-A prevê comunicação ao coautor ou partícipe das circunstâncias pessoais elementares do § 1º. O caso fixa contribuição consciente e conhecimento do contexto doméstico, sem exigir vínculo doméstico próprio do terceiro. Isso não autoriza responsabilidade objetiva de concorrente que desconheça a elementar.',[
'A falta de vínculo pessoal próprio não impede a comunicação nas condições fixadas.',
'Não se exige casamento do concorrente com a vítima para essa comunicação.',
'O conhecimento da elementar continua relevante ao vínculo subjetivo do concurso.',
'A violência doméstica do § 1º integra a caracterização do feminicídio, não mero dado de dosimetria.'
],{topic:'Crimes contra a pessoa',area:'Feminicídio e concurso de pessoas'});
add(212,'CP, arts. 13, § 2º, e 135','O enunciado já fornecia a separação entre omissão própria e imprópria.',
'Transeunte sem relação anterior com o fato encontra ferido em grave perigo e deixa de chamar socorro que podia solicitar sem risco. Não criou o perigo nem assumiu proteção especial. A vítima morre. Para diferenciar as imputações omissivas:',[
'a morte não transforma o transeunte em garante; examina-se omissão de socorro e seus requisitos, inclusive eventual agravamento pelo resultado.',
'a morte basta para homicídio por omissão, porque o dever geral de solidariedade equivale à posição especial de garante.',
'a ausência de vínculo especial afasta também o art. 135, pois chamar socorro é obrigação reservada a profissionais.',
'a omissão só seria relevante se o transeunte tivesse contato físico com o ferido antes de decidir não pedir auxílio.',
'a falta de risco no chamado torna desnecessário demonstrar os elementos subjetivos e a situação de perigo prevista no tipo.'
], 'Omissão de socorro não exige o dever especial do art. 13, § 2º. Sem fonte de garantia, a morte não permite imputar homicídio omissivo por simples solidariedade genérica. Deve-se examinar o art. 135 e, se cabível, seu resultado agravador com os pressupostos próprios, sem responsabilidade objetiva pela mera presença no local.',[
'Dever comum de socorrer e dever especial de evitar o resultado não são equivalentes.',
'O pedido de auxílio da figura comum não é reservado a profissionais.',
'Contato físico prévio não é requisito geral da omissão de socorro.',
'Possibilidade segura de auxílio não dispensa os demais elementos típicos.'
]);
add(213,'CP, art. 138, §§ 1º e 2º','A fórmula calúnia versus difamação repetia as questões 69 e 70.',
'Agente divulga, sabendo falsa, imputação de crime determinado contra pessoa já falecida. A defesa sustenta que a morte do ofendido impede a incidência da calúnia, embora a falsidade seja difundida a terceiros. Na disciplina do art. 138:',[
'a calúnia contra os mortos é expressamente punível, e o falecimento não afasta por esse fundamento a figura descrita.',
'o falecimento converte a imputação em injúria simples contra o morto, eliminando a relevância do fato criminoso atribuído.',
'a imputação só seria calúnia se o acusado tivesse formulado a mesma afirmação antes do falecimento.',
'a difusão consciente de imputação falsa é atípica para quem não foi o primeiro a criar a acusação.',
'a tutela fica limitada à reputação dos familiares vivos, afastando a previsão de calúnia dirigida ao próprio falecido.'
], 'O art. 138, § 2º, prevê expressamente a punibilidade da calúnia contra os mortos. O § 1º também alcança propalar ou divulgar a imputação sabendo-a falsa. A hipótese conserva os elementos de imputação criminosa e falsidade conhecida; não se deve criar imunidade pela morte nem presumir a verdade do fato atribuído.',[
'O falecimento não converte a estrutura de imputação criminosa em injúria simples.',
'Não há exigência de que a imputação já tivesse sido feita durante a vida.',
'A divulgação consciente da falsidade também tem previsão no § 1º.',
'O § 2º prevê calúnia contra o próprio morto, sem limitar a tutela a nova imputação contra familiares vivos.'
]);
add(214,'CP, art. 139, parágrafo único','A definição de injúria era pedida novamente, sem um problema próprio.',
'Funcionário público é ofendido mediante imputação de fato desonroso relacionado ao exercício de suas funções, sem atribuição de crime. Querelado por difamação pretende demonstrar a verdade desse fato funcional. Para a exceção da verdade:',[
'a condição funcional e o nexo da ofensa com as funções satisfazem o recorte específico de admissibilidade do art. 139.',
'a ausência de crime imputado impede a defesa, porque a exceção da verdade só existe para fatos criminosos.',
'a condição de funcionário torna admissível provar fatos de sua vida privada sem relação com a função.',
'a admissibilidade exige que o ofendido já tenha sido condenado criminalmente pelo episódio funcional descrito.',
'a defesa deve ser tratada como retratação, mesmo que o querelado sustente e pretenda provar a afirmação inicial.'
], 'Na difamação, a exceção da verdade é admitida se o ofendido é funcionário público e a ofensa é relativa ao exercício de suas funções. Esses requisitos estão fixados; não se exige imputação de crime ou condenação criminal prévia. Provar a afirmação não se confunde com retratar-se dela, e a regra não abre indistintamente a vida privada do funcionário.',[
'A regra do art. 139 refere-se a difamação, sem exigir imputação criminosa.',
'O nexo com o exercício funcional é requisito, não dispensado pelo cargo.',
'O parágrafo único não exige condenação criminal anterior.',
'Exceção da verdade e retratação têm objetos e pressupostos diferentes.'
]);
add(215,'CP, art. 147-A, caput','O cárcere privado era identificado entre crimes sem relação com a liberdade.',
'Agente realiza, de forma reiterada, contatos e vigilância não desejados que invadem a privacidade e perturbam a liberdade da vítima. Não há confinamento nem subtração patrimonial. Estão provados dolo e reiteração. Para a figura de perseguição:',[
'a perturbação reiterada da esfera de liberdade ou privacidade integra o tipo, sem exigir cárcere físico da vítima.',
'a ausência de confinamento afasta o tipo, que depende de impedir fisicamente a vítima de sair de um local.',
'a falta de prejuízo econômico impede a figura, porque sua consumação exige vantagem patrimonial do perseguidor.',
'o fato deve ser reduzido a ameaça isolada, desconsiderando a reiteração demonstrada e a invasão da esfera privada.',
'a reiteração só tem relevância penal se houver lesão física, pois a perturbação da esfera privada não satisfaz o tipo.'
], 'O art. 147-A descreve perseguição reiterada por meios que ameacem a integridade, restrinjam locomoção ou invadam ou perturbem liberdade ou privacidade. A modalidade indicada não exige cárcere físico nem vantagem econômica. A reiteração e a invasão da esfera pessoal distinguem o caso de uma ameaça isolada ou simples ofensa à honra.',[
'Confinamento não é requisito cumulativo de todas as modalidades do art. 147-A.',
'Vantagem patrimonial não é elementar geral da perseguição.',
'Não se pode eliminar a reiteração e a invasão de liberdade fixadas.',
'O art. 147-A inclui invasão ou perturbação de liberdade ou privacidade, sem exigir lesão física nessa modalidade.'
]);
add(216,'CP, arts. 168 e 169, caput','A venda de bem legitimamente confiado repetia integralmente o objetivo da questão 100.',
'Transportadora entrega por engano objeto de terceiro no endereço do agente. Ele não provocou a entrega, percebe o erro e depois decide incorporar a coisa a seu patrimônio. Não houve subtração, fraude antecedente nem entrega contratual para guarda. A figura específica é:',[
'apropriação de coisa havida por erro, pois o bem chegou ao seu poder por equívoco antes da decisão de apropriar-se.',
'furto mediante fraude, porque o engano da transportadora equivale a fraude praticada pelo destinatário.',
'apropriação indébita do art. 168, pois a entrega equivocada estabelece contrato de guarda com o destinatário.',
'receptação culposa, porque o erro de endereço transforma o objeto em produto de crime antecedente.',
'estelionato, porque a decisão posterior de ficar com o bem prova indução inicial da transportadora em erro.'
], 'O art. 169 tipifica apropriar-se de coisa alheia vinda ao poder por erro, caso fortuito ou força da natureza. A hipótese fixa recebimento por engano não provocado e apropriação posterior. Não se presume fraude inicial, subtração ou origem criminosa da coisa; distingue-se da posse legítima contratual seguida da apropriação do art. 168.',[
'O engano não foi provocado pelo agente e não substitui fraude executória sua.',
'Entrega equivocada não constitui por si contrato legítimo de guarda.',
'Erro de entrega não demonstra que o objeto era produto de crime.',
'A decisão posterior não prova ardil anterior expressamente afastado.'
],{topic:'Crimes contra o patrimônio',area:'Apropriação de coisa havida por erro'});
add(217,'CP, art. 159, caput','A transferência por senha repetia a extorsão já aplicada na questão 125.',
'Agente priva pessoa de liberdade com o fim de obter vantagem econômica como condição para sua libertação. A vítima é resgatada antes do pagamento, sem que o agente voluntariamente abandone o plano. No recorte da extorsão mediante sequestro:',[
'a privação com a finalidade de vantagem como condição de resgate consuma a figura básica, sem exigir recebimento do valor.',
'a falta de pagamento impede consumação, restando tentativa mesmo com a privação e a finalidade comprovadas.',
'a libertação por terceiros caracteriza arrependimento eficaz, extinguindo a responsabilidade pela privação anterior.',
'a figura se reduz ao cárcere privado do art. 148, porque o objetivo patrimonial só adquire relevância após pagamento.',
'a execução deve ser classificada como roubo, pois a vantagem econômica pretendida dispensa examinar a condição de libertação.'
], 'O art. 159 pune sequestrar com o fim de obter vantagem como condição ou preço do resgate. A privação com essa finalidade específica consuma o delito, independentemente de pagamento. Libertação imposta por terceiros não é desistência voluntária ou arrependimento eficaz e não afasta a tipicidade já consumada.',[
'A vantagem não precisa ser efetivamente recebida para consumar a figura.',
'A intervenção de terceiros não constitui impedimento voluntário do resultado pelo agente.',
'A finalidade de resgate já integra o tipo específico, sem depender do pagamento.',
'O núcleo de sequestro para resgate não se substitui por simples subtração patrimonial.'
],{topic:'Crimes contra o patrimônio',area:'Extorsão mediante sequestro'});
add(218,'CP, art. 171, caput','Produto inexistente e não entrega eram usados sem testar dolo antecedente versus inadimplemento.',
'Vendedor celebra contrato com intenção comprovada de entregar produto que efetivamente possui. Evento posterior impede a entrega; ele não pratica nova fraude e o preço fica em dívida. A acusação se apoia apenas no inadimplemento final para sustentar estelionato. Nesse recorte:',[
'o inadimplemento não supre a fraude e o dolo de obter vantagem ilícita que deveriam integrar a dinâmica penal imputada.',
'a falta de entrega comprova retrospectivamente fraude no contrato, afastando a relevância da intenção inicial demonstrada.',
'o recebimento do preço converte o fato em furto, porque a inadimplência desfaz a transferência voluntária do valor.',
'a dívida pelo produto não entregue já demonstra vantagem ilícita, dispensando identificar como o contrato teria induzido erro.',
'a impossibilidade posterior torna o estelionato culposo, com a mesma tipificação da fraude dolosa inicial.'
], 'O estelionato exige obtenção de vantagem ilícita em prejuízo alheio mediante fraude que induza ou mantenha em erro. Inadimplemento posterior não prova sozinho essa dinâmica. O caso fixa intenção inicial genuína e ausência de nova fraude, sem negar que contratos possam ser usados criminosamente quando os elementos penais forem demonstrados.',[
'A conclusão não pode substituir por presunção a prova contrária sobre a origem do contrato.',
'Inadimplemento não converte pagamento voluntário em subtração.',
'A dívida não substitui a prova da fraude causalmente ligada à disposição patrimonial.',
'O art. 171 não estabelece essa modalidade culposa geral.'
]);
add(219,'CP, art. 180, § 3º','O enunciado só citava suspeitas e não explicitava prova da origem criminosa do objeto.',
'Adquirente recebe objeto comprovadamente furtado por preço muito inferior ao valor, em circunstâncias nas quais devia presumir origem criminosa. A prova afasta ciência efetiva, mas demonstra negligência na aquisição. Não há atividade comercial qualificadora. A subsunção é:',[
'receptação culposa, considerados a origem criminosa e os indícios objetivos ligados à falta de cuidado demonstrada.',
'receptação dolosa, porque desproporção de preço equivale por presunção absoluta à ciência da origem.',
'furto, porque adquirir o bem equivale a participar da subtração antecedente, mesmo sem ajuste com seu autor.',
'fato atípico, pois a ausência de ciência efetiva afasta também a modalidade culposa expressamente prevista.',
'apropriação indébita, porque receber objeto barato estabelece posse legítima originária perante o proprietário.'
], 'O § 3º do art. 180 pune adquirir ou receber coisa que, por sua natureza, preço desproporcional ou condição do ofertante, deva presumir-se obtida por meio criminoso. Exige-se demonstrar origem criminosa e culpa, não presumir dolo pelo preço. A hipótese diferencia a modalidade culposa do conhecimento efetivo da origem no caput.',[
'Preço baixo é dado de valoração, não presunção absoluta de dolo.',
'Aquisição posterior não prova concurso no furto antecedente.',
'A falta de ciência efetiva não elimina a figura culposa quando seus requisitos estão provados.',
'A aquisição descrita não constitui entrega contratual legítima pelo proprietário para posterior apropriação.'
]);
add(220,'CP, arts. 18, parágrafo único, e 163, caput','O dano doloso era novamente identificado apenas pelo nome.',
'Por negligência comprovada, pessoa derruba e quebra objeto particular alheio, sem querer a deterioração nem assumir seu risco. Não incide tipo especial. Considerando a figura comum de dano do art. 163, a violação de cuidado:',[
'não cria modalidade culposa sem previsão legal, permanecendo distinto o exame de eventual responsabilidade civil.',
'basta para o dano culposo do caput, que equipara vontade de destruir e descuido na conservação.',
'impõe aplicar o art. 163 com redução da pena pela falta de intenção, tratando a culpa como privilégio do dano doloso.',
'comprova dolo eventual pela existência do resultado, apesar de a aceitação do risco ter sido afastada.',
'gera a mesma pena do dano doloso, substituindo a intenção por dever civil de cuidado.'
], 'A punição culposa exige previsão legal, conforme o art. 18, parágrafo único. O tipo comum do art. 163 não estabelece modalidade culposa. Ausentes dolo e tipo especial, negligência não autoriza criar dano culposo por analogia, sem prejuízo do exame civil segundo seus próprios pressupostos.',[
'O caput do art. 163 não contém essa equiparação entre dolo e culpa.',
'Falta de dolo não é convertida pela lei em privilégio geral de dano culposo.',
'Resultado e culpa não substituem a aceitação do risco exigida para dolo eventual.',
'Dever civil não supre a falta de previsão penal da modalidade culposa.'
]);
add(221,'CP, art. 297, § 2º','A adulteração física de certificado público repetia a questão 133.',
'Documento de última vontade é testamento particular regularmente formado. Terceiro o altera materialmente para modificar disposição sucessória, com dolo e aptidão lesiva. Para o enquadramento da falsificação, o fato de o testamento ser particular:',[
'não afasta sua equiparação expressa a documento público para os efeitos do art. 297, § 2º.',
'impõe o art. 298, porque a forma particular do testamento impede a equiparação prevista na legislação penal.',
'torna o ato civilmente relevante, mas penalmente atípico, porque documentos sucessórios ficam fora da fé pública.',
'determina falsidade ideológica, pois o objeto sucessório converte alteração física em simples falsidade do conteúdo.',
'exige dano patrimonial já consumado na partilha, porque a falsificação só se completa com transmissão da herança.'
], 'O art. 297, § 2º, inclui expressamente o testamento particular entre os documentos equiparados a públicos para efeitos de falsificação. A equiparação penal não altera sua forma civil. A hipótese também fixa adulteração material apta, sem exigir partilha consumada nem transformá-la em falsidade apenas ideológica.',[
'A classificação civil particular não elimina a equiparação penal expressa.',
'Documentos sucessórios não estão excluídos da proteção documental.',
'O tema sucessório não modifica a natureza material da intervenção.',
'A partilha não é requisito geral adicional da falsificação apta descrita.'
]);
add(222,'CP, art. 299, caput','A declaração fiscal indeterminada podia envolver tipo especial e repetia simples inserção de dado falso.',
'Para criar obrigação indevida em documento particular, agente fornece conscientemente dado falso ao redator autorizado, que o insere acreditando em sua veracidade. Não há falsificação material ou tipo especial. Quanto à atuação de quem provocou a inserção:',[
'fazer inserir declaração falsa também é núcleo do art. 299, sem exigir que o autor intelectual tenha redigido ou assinado o papel.',
'a falta de assinatura do provocador afasta o tipo, porque a falsidade ideológica é reservada ao redator material.',
'a boa-fé do redator transfere a tipicidade para falsificação material, mesmo sem adulteração da forma documental.',
'o documento autêntico torna verdadeira a informação para fins penais, ainda que o provocador conheça sua falsidade.',
'a responsabilidade recai no redator por presunção, porque ele executou a inserção sem conhecer a fraude.'
], 'O art. 299 inclui omitir, inserir ou fazer inserir declaração falsa ou diversa da devida, com finalidade típica. A hipótese fixa dolo de quem provoca a inserção e boa-fé do redator, sem exigir autoria física ou assinatura pessoal do provocador. Não se presume dolo de quem apenas redigiu acreditando no dado fornecido.',[
'O núcleo fazer inserir não exige redação ou assinatura material pelo autor intelectual.',
'Boa-fé do redator não cria adulteração material ausente.',
'Autenticidade formal não prova a verdade do conteúdo deliberadamente falseado.',
'A execução material não autoriza responsabilidade dolosa objetiva do redator.'
]);
add(223,'CP, arts. 304 e 307; distinção entre identidade verbal e documento falso','O uso por não falsificador já fora cobrado na questão 137.',
'Para ocultar a própria identificação, agente apresenta conscientemente carteira de identidade falsificada e apta a enganar durante abordagem. Não participou de sua fabricação. A defesa alega mero exercício de autodefesa e falsa identidade verbal. A análise do meio empregado exige:',[
'examinar uso de documento falso, pois a apresentação do papel falsificado não se reduz à atribuição verbal de identidade.',
'limitar o fato ao art. 307, porque a finalidade de ocultar identificação retira relevância da carteira falsificada usada.',
'afastar a tipicidade pela autodefesa, pois a utilização de documento falso equivale ao silêncio sobre a própria identidade.',
'imputar fabricação material por presunção, porque apresentar a carteira demonstra que o usuário a produziu.',
'aplicar uso de identidade alheia autêntica, apesar de a falsificação material ter sido comprovada.'
], 'A apresentação consciente de documento falsificado exige analisar o art. 304 e seus elementos próprios. Não é simples identificação verbal nem uso de documento autêntico pertencente a terceiro. A finalidade de ocultar identidade não transforma o meio falso em silêncio protegido e não prova, por si, autoria da fabricação.',[
'A finalidade não elimina a utilização efetiva do documento falsificado.',
'Silêncio e apresentação ativa de papel falso são condutas distintas.',
'Uso não prova automaticamente a fabricação pelo mesmo agente.',
'A hipótese fixa falsificação material, não documento autêntico alheio.'
]);
add(224,'CP, art. 307, caput','A falsa identidade sem documento era novamente pedida como rótulo.',
'Para causar dano a terceiro, agente atribui a esse terceiro identidade falsa em comunicação relevante. A atuação é dolosa e não constitui elemento de crime mais grave. A defesa sustenta que o art. 307 só prevê mentir sobre a própria identidade. O dispositivo:',[
'também prevê atribuir falsa identidade a terceiro, com a finalidade de vantagem ou dano exigida na figura.',
'limita-se à identidade própria, exigindo falsificação documental para punir a atribuição verbal a outra pessoa.',
'exige que o agente obtenha vantagem patrimonial, excluindo a finalidade de causar dano a outrem.',
'só alcança documento público falso, tornando irrelevante a atribuição de identidade sem suporte documental.',
'afasta a finalidade típica quando o dano é dirigido a terceiro, pois o autor precisaria ser o beneficiário econômico.'
], 'O art. 307 descreve atribuir-se ou atribuir a terceiro falsa identidade para obter vantagem, em proveito próprio ou alheio, ou causar dano. A hipótese fixa finalidade de dano e afasta a subsidiariedade diante de crime mais grave. Não exige documento falso nem vantagem econômica como finalidade única.',[
'A atribuição a terceiro também está expressamente prevista.',
'Causar dano é uma das finalidades alternativas do tipo.',
'Falsa identidade não depende universalmente de documento público falsificado.',
'Dano a outrem e vantagem alheia integram as alternativas previstas, sem essa exigência de benefício próprio.'
]);
add(225,'CP, art. 289, § 1º','Receber de boa-fé e repassar repetia o objetivo da questão 132.',
'Agente recebe cédulas sabendo desde o início que são falsas e as guarda conscientemente, em condições aptas à circulação posterior. Não foi ele quem as fabricou e ainda não realizou pagamentos. Para a modalidade guardar do art. 289, § 1º:',[
'a guarda consciente tem previsão própria, sem exigir fabricação pessoal ou efetiva colocação das cédulas em circulação.',
'a falta de pagamento torna a guarda atípica, pois a circulação seria resultado indispensável dessa modalidade.',
'a ausência de fabricação pessoal afasta a figura, reservada ao autor material das cédulas.',
'o conhecimento desde o recebimento impõe a forma de boa-fé do § 2º, porque o repasse ainda não ocorreu.',
'a guarda deve ser considerada receptação culposa, pois a moeda falsa foi recebida de terceiro e ainda não usada.'
], 'O § 1º do art. 289 inclui receber, guardar e outras condutas relacionadas a moeda falsa com o elemento subjetivo exigido. A guarda consciente não depende de fabricação pelo guardador ou circulação já efetivada. O recebimento inicialmente ciente também não se confunde com boa-fé inicial seguida de repasse do § 2º.',[
'A guarda típica não exige pagamento posterior como resultado adicional.',
'O usuário ou guardador pode ser distinto do fabricante.',
'O § 2º exige boa-fé inicial, afastada pela ciência desde o recebimento.',
'A ciência da falsidade e o objeto específico não correspondem à culpa indicada.'
]);
add(226,'CP, art. 311, caput','A pergunta de completar documento falsificado não tinha objetivo autônomo.',
'Agente suprime dolosamente, sem autorização competente, sinal identificador de reboque. A defesa sustenta que o art. 311 exige veículo com propulsão própria. A descrição legal vigente:',[
'abrange reboque e semirreboque, de modo que a ausência de propulsão própria não exclui o objeto material descrito.',
'limita o tipo a automóvel de passeio, afastando veículos destinados ao transporte de carga.',
'exige falsificação de documento de propriedade, não alcançando supressão de sinal diretamente no veículo.',
'condiciona o tipo à venda posterior do reboque, tratando a supressão anterior como preparação impunível.',
'reserva a proteção à placa dianteira de veículo automotor, sem alcançar os demais sinais indicados na norma.'
], 'O art. 311, na redação da Lei 14.562/2023, inclui expressamente reboque, semirreboque e suas combinações, além dos demais veículos, componentes e equipamentos indicados. Também contempla suprimir sinal identificador sem autorização. A hipótese não exige falsificação documental paralela nem venda posterior para reconhecer o núcleo descrito.',[
'O texto não restringe a tutela a automóvel de passeio.',
'Supressão do sinal é conduta expressa e não depende de documento falsificado.',
'Venda posterior não é requisito geral do núcleo suprimir.',
'A previsão abrange diversos sinais identificadores e não apenas essa placa.'
],{topic:'Crimes contra a fé pública',area:'Sinal identificador de veículo'});
add(227,'CP, art. 308','O uso de identidade alheia repetia a questão 140 e tinha formulação imprecisa na correta.',
'Titular cede conscientemente seu passaporte verdadeiro a outra pessoa para que ela o use como se fosse a titular. A cessão é demonstrada e não há crime mais grave de que seja elemento. No recorte do art. 308, o titular:',[
'pratica a conduta de cessão prevista no próprio dispositivo, ainda que o documento não tenha sido materialmente falsificado.',
'fica fora do tipo porque só o usuário pode praticar os verbos previstos, não o cedente do documento.',
'realiza falsificação material pelo simples empréstimo, mesmo sem alterar o documento ou sua autenticidade.',
'só pratica infração administrativa, porque conservar os dados verdadeiros no passaporte afastaria o caráter penal da cessão.',
'só pode responder se houver recebimento de dinheiro pela cessão, pois a gratuidade afasta a figura.'
], 'O art. 308 pune tanto usar como próprio documento de identidade alheia quanto cedê-lo para esse uso, inclusive documento próprio ou de terceiro. A cessão consciente com essa finalidade tem previsão expressa. Não se exige falsificação física ou pagamento pela cessão, preservada a subsidiariedade estabelecida na norma.',[
'A cessão também é núcleo típico expresso.',
'Disponibilizar documento verdadeiro não prova adulteração material.',
'O art. 308 prevê cessão para uso de identidade alheia autêntica, sem exigir alteração dos dados do titular.',
'Remuneração não é elementar necessária da cessão do art. 308.'
]);
add(228,'CP, arts. 171, 297 e 304; STJ, Súmula 17; AgRg no REsp 2.183.481/RS','A antiga pergunta só enunciava a finalidade da consunção, sem fatos para decidir.',
'Documento de identidade falso é usado em estelionato. A prova demonstra que, além dessa fraude, ele conserva aptidão lesiva autônoma para outros atos juridicamente relevantes. A defesa pede absorção do falso apenas porque foi empregado no estelionato. O critério da Súmula 17 exige:',[
'verificar o esgotamento do falso sem potencialidade residual, requisito afastado pelas premissas concretas dessa hipótese.',
'absorver o falso pela utilização em fraude, dispensando investigar a autonomia lesiva documental demonstrada.',
'absorver o estelionato pelo falso por ordem cronológica, porque o documento existia antes da vantagem.',
'decidir pela absorção só pela identidade entre autor do falso e da fraude, sem considerar o risco documental posterior.',
'preferir o crime de maior pena abstrata, dispensando examinar a relação de dependência e a autonomia lesiva demonstradas.'
], 'A Súmula 17 condiciona a absorção ao esgotamento do falso no estelionato, sem mais potencialidade lesiva. O caso fixa justamente autonomia residual, impedindo aplicar a absorção com base apenas no uso em fraude. A conclusão não decorre do nome documento de identidade, mas da aptidão autônoma comprovada, sem substituir a análise do concurso concretamente cabível.',[
'Uso como meio não dispensa o requisito de ausência de potencialidade autônoma.',
'Cronologia isolada não determina absorção do crime patrimonial pelo falso.',
'Identidade do autor não substitui os requisitos de esgotamento e ausência de autonomia lesiva.',
'A relação de consunção não se decide apenas pela comparação das penas abstratas.'
]);
add(229,'CP, art. 296, § 1º, II','A síntese material versus ideológica repetia a 136 e não aplicava nenhuma hipótese nova.',
'Agente utiliza indevidamente selo público verdadeiro de autenticação para obter proveito alheio. Não fabrica nem altera o selo; a autenticidade do objeto é comprovada. A defesa sustenta que o art. 296 se limita a selos falsos. O § 1º:',[
'também prevê utilização indevida de selo ou sinal verdadeiro em prejuízo de outrem ou em proveito próprio ou alheio.',
'exige adulteração física do selo nessa hipótese, tornando atípico o uso indevido do objeto autêntico.',
'dispensa a finalidade ou o prejuízo indicados, convertendo o simples contato com selo verdadeiro em delito.',
'reserva a hipótese ao proveito econômico do próprio agente, excluindo o proveito destinado a terceiro.',
'impõe falso reconhecimento de firma, mesmo sem declaração funcional falsa acerca de uma assinatura.'
], 'O art. 296, § 1º, II, contempla utilização indevida de selo ou sinal verdadeiro em prejuízo de outrem ou proveito próprio ou alheio. Portanto, ausência de falsificação material não afasta essa modalidade. A lei não criminaliza contato neutro com o objeto nem limita a finalidade ao benefício econômico próprio.',[
'A norma prevê expressamente selo ou sinal verdadeiro.',
'Contato neutro não substitui utilização indevida e as condições legais da hipótese.',
'Proveito alheio também é previsto no inciso.',
'O art. 300 exige reconhecimento funcional falso de firma ou letra, diferente do uso indevido de selo verdadeiro.'
]);
add(230,'CP, art. 296, § 1º, III','O enunciado valorativo sobre confiança social tinha correta extensa e quatro restrições evidentes.',
'Agente faz uso doloso e indevido de logotipo identificador de órgão da Administração Pública, fazendo sua comunicação privada aparentar origem institucional. O símbolo utilizado não foi redesenhado ou falsificado. Para o art. 296, § 1º, III:',[
'a previsão alcança fazer uso indevido dos símbolos identificadores indicados, sem exigir alteração material adicional do logotipo.',
'a autenticidade gráfica impede o tipo, porque o inciso só pune fabricar símbolo novo e materialmente falso.',
'a falta de selo de autenticação afasta o inciso, restrito à aplicação física de carimbo em documento público.',
'o uso se enquadra em falso reconhecimento de firma, pois o logotipo representa assinatura pessoal de servidor.',
'a incidência exige falsidade ideológica adicional do conteúdo escrito, embora o uso indevido do logotipo esteja provado.'
], 'O inciso III contempla alterar, falsificar ou fazer uso indevido de marcas, logotipos, siglas e outros símbolos utilizados ou identificadores de órgãos ou entidades da Administração. O uso indevido doloso não depende de redesenho do símbolo. Tampouco se confunde com reconhecimento de firma ou adquire validade oficial por aparentar origem pública.',[
'Uso indevido é alternativa expressa à alteração e à falsificação.',
'O inciso também abrange logotipos e demais símbolos indicados.',
'Logotipo institucional não é reconhecimento funcional de assinatura pessoal.',
'A modalidade de uso indevido do símbolo não exige cumular outro falso ideológico documental.'
]);
add(231,'CP, art. 312, caput','A transferência pelo tesoureiro repetia o núcleo sem testar a natureza pública ou privada do bem.',
'Funcionário tem, em razão do cargo, a guarda de bem particular apreendido regularmente. Com dolo de assenhoramento, apropria-se dele. A defesa sustenta que peculato exige propriedade estatal do objeto. Quanto a esse requisito:',[
'o caput também abrange bem móvel particular sob posse funcional, não se limitando à propriedade pública.',
'a propriedade privada impõe furto, mesmo provada a posse que o funcionário detinha em razão do cargo.',
'o bem só receberia tutela penal após ser incorporado definitivamente ao patrimônio do Estado.',
'a propriedade particular impõe apropriação indébita comum, ainda que a posse decorra exclusivamente do cargo público.',
'a responsabilidade se limita à improbidade, pois o Código Penal não protege bens privados na guarda estatal.'
], 'O art. 312 descreve dinheiro, valor ou outro bem móvel, público ou particular, de que o funcionário tem posse em razão do cargo. A qualidade particular do bem não afasta o peculato quando os demais elementos estão demonstrados. Apreensão e guarda funcional não transferem propriedade ao funcionário.',[
'A propriedade privada não elimina a elementar de posse funcional demonstrada.',
'O tipo não exige prévia incorporação definitiva ao patrimônio estatal.',
'A posse em razão do cargo é justamente relevante para o peculato sobre bem público ou particular.',
'O próprio caput protege bem particular sob posse em razão do cargo.'
]);
add(232,'CP, art. 316, caput','A exigência já fornecia a resposta por memorização do nome.',
'Pessoa nomeada para função pública, antes de assumi-la, exige vantagem indevida para atuar futuramente em razão dessa função. O nexo funcional e a seriedade da exigência estão comprovados. A defesa invoca a falta de exercício atual. O art. 316:',[
'contempla a exigência antes de assumir a função, desde que em razão dela, nas condições descritas.',
'exige posse e exercício já iniciados, tornando o nexo funcional futuro irrelevante para a exigência.',
'exige recebimento da vantagem, pois a exigência sem pagamento ainda não integra seu verbo nuclear.',
'converte a exigência em corrupção ativa, porque o agente ainda não praticou ato funcional posterior.',
'dispensa o nexo com a função quando existe nomeação, permitindo punir exigências estritamente privadas pelo mesmo tipo.'
], 'O art. 316 inclui exigir vantagem indevida ainda fora da função ou antes de assumi-la, mas em razão dela. O caso fixa essa relação, que não se substitui pela simples nomeação. Recebimento não é requisito de consumação da exigência, e falta de exercício atual não converte a conduta em oferta de corrupção ativa.',[
'A redação expressamente contempla exigência anterior à assunção.',
'O núcleo exigir não depende de efetivo recebimento.',
'Exigir vantagem em razão da função não se torna oferecer vantagem pelo momento temporal.',
'O nexo funcional continua indispensável, inclusive nessa hipótese.'
]);
add(233,'CP, arts. 317, § 2º, e 319','Solicitação para acelerar processo repetia a questão 194.',
'Funcionário retarda ato de ofício com infração do dever funcional, cedendo a pedido de terceiro. Não solicita, recebe ou aceita promessa de vantagem e a prova afasta finalidade própria de satisfazer interesse ou sentimento pessoal. O recorte específico é:',[
'corrupção passiva privilegiada do art. 317, § 2º, pela infração funcional ao ceder ao pedido descrito.',
'prevaricação, porque a finalidade pessoal do art. 319 é substituída pela existência de pedido de terceiro.',
'corrupção passiva do caput por solicitação, mesmo sem demonstração de pedido de vantagem indevida pelo funcionário.',
'concussão, porque retardar ato de ofício equivale a exigir vantagem, ainda que nenhuma exigência tenha ocorrido.',
'fato sem previsão penal, porque a ausência de vantagem afasta a figura específica de ceder a pedido de terceiro.'
], 'O § 2º do art. 317 prevê praticar, deixar de praticar ou retardar ato de ofício, infringindo dever funcional e cedendo a pedido ou influência de outrem. Não exige a vantagem do caput. A distinção com prevaricação depende da finalidade de satisfazer interesse ou sentimento pessoal, afastada na hipótese, sem presumir exigência de vantagem inexistente.',[
'A finalidade pessoal da prevaricação não pode ser substituída automaticamente pelo pedido alheio.',
'Não foi demonstrada solicitação de vantagem, núcleo invocado incorretamente.',
'Retardo não prova exigência de vantagem indevida.',
'O § 2º contém justamente disciplina específica para a hipótese delimitada.'
]);
add(234,'CP, art. 333, caput','A oferta era apenas nomeada, sem avaliar recusa e autonomia da corrupção ativa.',
'Particular oferece vantagem indevida a fiscal para que omita ato de ofício. O fiscal recusa prontamente e cumpre seu dever. A oferta chegou ao conhecimento do destinatário e não havia outro tipo especial. Para a corrupção ativa:',[
'a oferta com essa finalidade consuma o caput, mesmo sem aceitação pelo fiscal ou omissão do ato.',
'a recusa do fiscal torna a oferta atípica, pois a corrupção ativa depende de acordo bilateral aceito.',
'a falta de pagamento mantém a oferta como preparação, porque só a entrega integra o art. 333.',
'a oferta se converte em corrupção passiva, pois o fiscal permaneceu no exercício regular de sua função.',
'o cumprimento do ato extingue retroativamente a punibilidade da oferta já conhecida, por arrependimento do particular.'
], 'O art. 333 pune oferecer ou prometer vantagem indevida para determinar prática, omissão ou retardamento de ato de ofício. A hipótese fixa oferta conhecida e finalidade típica. Recusa e cumprimento regular pelo fiscal não eliminam o crime do ofertante, nem equivalem a arrependimento dele ou exigem pagamento efetivo.',[
'A aceitação pelo funcionário não é requisito da oferta típica.',
'O núcleo oferecer não se limita à entrega efetiva de valores.',
'O particular que oferece não se torna autor de corrupção passiva por essa conduta.',
'Conduta do fiscal não constitui causa retroativa de extinção da oferta conhecida.'
]);
add(235,'CP, art. 319','A omissão para beneficiar amigo repetia a forma mais óbvia, sem explorar a prática positiva ilegal.',
'Por vingança pessoal, funcionário pratica ato de ofício contra disposição expressa de lei para prejudicar desafeto. Não solicita nem recebe vantagem e não cede a pedido de terceiro. Considerando o art. 319, a prática positiva do ato:',[
'também integra a prevaricação quando contraria disposição expressa de lei com a finalidade pessoal demonstrada.',
'afasta prevaricação, pois esse tipo só se realiza por inércia ou atraso na atuação funcional.',
'impõe corrupção passiva por vingança, mesmo sem vantagem ou promessa de vantagem ligada ao cargo.',
'configura condescendência criminosa, pois prejudicar desafeto equivale a agir por indulgência com subordinado.',
'fica restrita à esfera disciplinar, porque a execução formal do ato impede crime funcional.'
], 'O art. 319 abrange retardar, deixar de praticar indevidamente ou praticar ato de ofício contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal. A vingança pessoal fixada preenche essa finalidade, sem exigir vantagem indevida nem pedido alheio. A prática positiva do ato não exclui o tipo.',[
'A conduta comissiva contra disposição expressa de lei também está prevista.',
'Vingança pessoal não substitui os elementos de vantagem da corrupção passiva.',
'Faltam indulgência e omissão sobre infração de subordinado próprias do art. 320.',
'Formalizar o ato não neutraliza sua contrariedade legal e finalidade típica.'
]);
add(236,'CP, art. 321, caput e parágrafo único','A defesa de interesse privado era repetida sem distinção entre interesse legítimo e ilegítimo.',
'Funcionário vale-se da qualidade funcional para patrocinar interesse privado perante a Administração. O interesse patrocinado é legítimo e não houve vantagem indevida ou outra figura especial. No art. 321, a legitimidade do interesse:',[
'não afasta a forma básica; a ilegitimidade tem disciplina própria no parágrafo único.',
'torna a conduta atípica, pois o caput exige que o pedido privado seja materialmente ilegal.',
'determina a forma mais grave, porque o parágrafo único foi reservado a interesses legítimos.',
'dispensa demonstrar uso da qualidade funcional, pois o interesse privado já basta para o caput.',
'exige inscrição do funcionário como advogado, porque patrocinar interesse perante a Administração seria atividade típica exclusiva de membro da OAB.'
], 'O art. 321 pune patrocinar interesse privado perante a Administração valendo-se da qualidade de funcionário. O caput não exige ilegitimidade do interesse; ela integra a forma do parágrafo único. A legitimidade do pedido não autoriza explorar indevidamente a posição funcional nem dispensa esse nexo para caracterizar a figura.',[
'Interesse legítimo também pode integrar a forma básica.',
'O parágrafo único refere-se a interesse ilegítimo, não legítimo.',
'Valer-se da qualidade funcional permanece requisito.',
'O art. 321 não exige inscrição profissional como advogado; exige valer-se da qualidade de funcionário no patrocínio privado.'
]);
add(237,'CP, art. 329, caput e § 1º','A resistência era escolhida pelo nome, sem examinar o efeito sobre a execução do ato.',
'O proprietário, mediante ameaça, opõe-se à execução de apreensão legal por funcionário competente. A prova fixa que, em razão dessa resistência, o ato não se executa. Para a figura do art. 329, esse último dado:',[
'faz incidir a forma do § 1º, distinta da figura básica em que o ato legal consegue ser executado.',
'exclui a resistência, pois o crime só se consuma quando o funcionário conclui o ato apesar da oposição.',
'reduz a pena por tentativa, porque impedir a apreensão significa que a oposição ainda não se consumou.',
'converte o fato em desobediência simples, pois a ameaça só teria relevância se o ato fosse executado.',
'prova a ilegalidade da ordem, porque a execução frustrada retira retroativamente sua base jurídica.'
], 'O art. 329, § 1º, prevê tratamento próprio se o ato não se executa em razão da resistência. A hipótese fixa legalidade, competência, ameaça e nexo com a frustração. O êxito do resistente não afasta o crime nem torna ilegal a ordem; tampouco se reduz a simples recusa sem violência ou ameaça.',[
'A lei contempla justamente a frustração do ato pela resistência.',
'O êxito da oposição descrita não significa tentativa por esse motivo.',
'A ameaça continua presente e distingue a resistência da simples desobediência.',
'Resultado da execução não altera por si a legalidade da ordem.'
]);
add(238,'CP, art. 330; requisitos da ordem legal','A desobediência era identificada pela simples ausência de ameaça.',
'Funcionário competente dirige verbalmente ordem legal, clara, possível e individualizada ao destinatário, que a compreende e recusa dolosamente. Não existe sanção especial que afaste a figura penal nem direito de recusa. A defesa se apoia apenas na falta de papel escrito. Nesse ponto:',[
'a forma verbal não impede, por si, o art. 330, presentes os requisitos legais da ordem e do descumprimento.',
'a ausência de documento escrito torna a ordem penalmente irrelevante, mesmo demonstrados os requisitos descritos.',
'a recusa deve ser punida como resistência, embora não tenha ocorrido violência ou ameaça contra a execução.',
'a compreensão da ordem torna dispensável verificar sua legalidade, bastando que o funcionário deseje ser obedecido.',
'a recusa só é típica depois de confirmação judicial escrita, ainda que a ordem verbal já seja legal, competente e individualizada.'
], 'Desobediência exige descumprimento doloso de ordem legal de funcionário público, com os demais requisitos de incidência da figura. A lei não estabelece forma escrita universal para a ordem. O caso fixa compreensão, competência, legalidade e ausência de obstáculo especial; recusa não se transforma sem mais em ameaça ou ofensa à função.',[
'A falta de escrito não elimina automaticamente uma ordem verbal legal comprovada.',
'Faltam os meios de oposição típicos da resistência.',
'Compreender a ordem não dispensa sua legalidade.',
'O art. 330 não exige essa ratificação judicial escrita como condição geral da ordem verbal legal.'
]);
add(239,'CP, art. 331; delimitação entre crítica e ofensa desacatadora','A formulação antiga deixava imprecisos contexto e conteúdo das ofensas.',
'Durante atendimento, cidadão questiona fundamentadamente um ato e critica sua legalidade, sem humilhar o funcionário, insultá-lo ou ameaçá-lo. O servidor sente-se contrariado e pretende enquadrar a discordância como desacato. À vista desses fatos:',[
'a contrariedade do servidor não substitui a demonstração de conduta ofensiva típica; crítica ao ato não se confunde com desacato.',
'o incômodo subjetivo basta para desacato, porque discordar de ato funcional já ofende o respeito devido ao agente.',
'a crítica escrita é permitida, mas a mesma crítica oral constitui desacato independentemente de seu conteúdo.',
'o episódio realiza resistência, embora não tenha havido violência ou ameaça à execução de ato legal.',
'a ausência de insulto deve ser tratada como causa de redução da pena, mantendo a tipicidade pela simples discordância.'
], 'O art. 331 não transforma crítica ou discordância em crime pelo mero incômodo de quem exerce função. É necessário demonstrar a conduta ofensiva típica, considerada em seu contexto. A hipótese afasta humilhação, insulto e ameaça e não descreve oposição violenta ao ato; não autoriza presumir desacato por divergência fundamentada.',[
'Incômodo não basta para preencher o conteúdo ofensivo do tipo.',
'O meio oral não criminaliza por si crítica que não é desacatadora.',
'Não foram demonstrados os meios de resistência previstos no art. 329.',
'Falta de elemento típico não se converte em simples redução da pena.'
]);
add(240,'CP, art. 334; STJ, orientação sobre natureza formal do descaminho','A subdeclaração de importação repetia apenas a distinção nominal de contrabando.',
'Importador ilude dolosamente o pagamento de tributo devido pela entrada de mercadoria permitida. A defesa pretende impedir a persecução apenas porque ainda não houve constituição definitiva do crédito tributário. Conforme a orientação do STJ sobre descaminho:',[
'a constituição definitiva não é requisito geral da configuração do delito formal, sem dispensar prova dos elementos penais.',
'o delito só pode ser investigado depois do lançamento definitivo, por aplicação direta do regime dos crimes tributários materiais.',
'a ausência de lançamento converte o fato em contrabando, embora a entrada da mercadoria seja permitida.',
'a existência de procedimento fiscal substitui a prova de dolo, tornando o descaminho modalidade culposa de inadimplemento.',
'a falta de lançamento torna dispensável demonstrar tributo devido, pois a natureza formal afastaria também esse elemento do tipo.'
], 'O STJ reconhece natureza formal do descaminho e dispensa constituição definitiva do crédito como condição geral de configuração. Isso não elimina a necessidade de demonstrar conduta, dolo, tributo devido e os demais elementos do caso. A distinção impede aplicar automaticamente o regime dos crimes tributários materiais ou presumir contrabando por questão de lançamento.',[
'A orientação específica de descaminho não exige essa condição geral de lançamento definitivo.',
'Situação do crédito não transforma mercadoria permitida em proibida.',
'Procedimento fiscal não dispensa o elemento subjetivo penal.',
'Dispensar constituição definitiva não dispensa demonstrar os elementos tributários e penais exigidos para o descaminho.'
]);
add(241,'CP, art. 334-A, caput','A importação proibida era classificada por repetição do título do crime.',
'Agente importa conscientemente mercadoria cuja entrada no País é proibida. Alega que pagou o valor dos tributos que seriam incidentes e que isso excluiria contrabando. A proibição de ingresso permanece válida e não há autorização excepcional. O argumento:',[
'não afasta a figura, porque pagar tributo não torna permitida a entrada de mercadoria proibida.',
'afasta a figura, porque a tutela do contrabando se limita à arrecadação tributária da importação.',
'transforma o fato em descaminho consumado, mesmo tendo sido quitada a obrigação e permanecendo a proibição.',
'substitui a proibição por licença tácita, pois o recolhimento fiscal equivale à autorização de ingresso do produto.',
'permite considerar regular a entrada até decisão fiscal final, porque a proibição penal só teria efeito após constituir o crédito tributário.'
], 'O art. 334-A tipifica importar ou exportar mercadoria proibida. Recolhimento tributário não revoga a proibição nem equivale a autorização excepcional. Descaminho tem núcleo ligado a iludir pagamento devido; o caso fixa conhecimento da proibição e não permite tratar o contrabando como simples falta de arrecadação.',[
'A tutela da proibição de ingresso não se reduz ao valor do tributo.',
'Pagamento não cria a ilusão tributária necessária à classificação proposta.',
'Recolhimento fiscal não substitui autorização para entrada de mercadoria proibida.',
'A proibição de importação delimitada não depende de constituição definitiva de crédito tributário para produzir efeito penal.'
]);
add(242,'CP, art. 327, § 1º','A antiga correta dizia apenas presentes os requisitos, sem indicar o que precisava ser examinado.',
'Empresa privada apenas fornece mobiliário a órgão público. Seu empregado não exerce função pública nem executa atividade típica da Administração por delegação contratada ou conveniada. A acusação invoca o contrato de venda, isoladamente, para equipará-lo a funcionário penal. A tese:',[
'não demonstra a equiparação do § 1º apenas pelo cliente estatal, faltando a execução de atividade típica nas condições da norma.',
'é suficiente, pois o vínculo de fornecedor faz o empregado assumir função pública durante a entrega de mercadoria.',
'dispensa analisar as atribuições do empregado, porque receber pagamento de origem pública substitui a condição legal.',
'depende apenas da duração do contrato, tornando-se funcional o vínculo privado se ultrapassar um ano.',
'deve ser reconhecida pela integração cadastral do fornecedor no sistema de compras públicas, que substituiria o exercício de atividade típica.'
], 'O § 1º do art. 327 prevê hipóteses específicas de equiparação, incluindo atuação em empresa contratada ou conveniada na execução de atividade típica da Administração. Ser fornecedor ou ter cliente estatal não demonstra sozinho essa condição. A hipótese afasta também exercício de função pública, sem generalizar a conclusão para terceirizações que preencham os requisitos legais.',[
'Contrato de fornecimento não se confunde com exercício de função ou execução de atividade típica.',
'Origem do pagamento não substitui a análise das atribuições e da hipótese de equiparação.',
'Não há esse prazo contratual como critério autônomo de equiparação.',
'Cadastro de fornecedor não substitui as atribuições funcionais e as hipóteses legais de equiparação.'
]);
add(243,'CP, art. 325, § 1º, I','A divulgação em rede social repetia o caput e não delimitava as modalidades informáticas.',
'Funcionário permite dolosamente, por fornecimento de sua senha, que pessoa não autorizada acesse banco de dados restrito da Administração. A defesa afirma que o art. 325 exige divulgação pública posterior do conteúdo. Na modalidade específica do § 1º, I:',[
'permitir ou facilitar esse acesso indevido pelos meios indicados é conduta prevista, sem exigir postagem pública posterior como requisito adicional.',
'a ausência de postagem pública afasta o inciso, pois acesso restrito por terceiro não é contemplado na descrição legal.',
'a senha legítima do funcionário torna autorizado o terceiro, mesmo sem competência ou permissão própria para o acesso.',
'o compartilhamento descrito só interessa ao art. 313-B, que exige modificação do programa para punir fornecimento de senha.',
'a responsabilidade exige dano econômico já consumado, pois o acesso indevido seria mera preparação até produzir perda financeira.'
], 'O art. 325, § 1º, I, inclui permitir ou facilitar, por senha ou outros meios ali indicados, acesso de pessoa não autorizada a sistemas ou bancos de dados da Administração. A autorização pessoal do funcionário não se transmite ao terceiro pelo repasse da credencial. A modalidade não exige postagem pública ou alteração de programa como elementos adicionais.',[
'O inciso trata expressamente do acesso por pessoa não autorizada.',
'Senha autêntica não equivale a autorização jurídica de seu destinatário.',
'A conduta específica não depende de alteração de software exigida pela classificação proposta.',
'A modalidade de acesso indevido não exige perda financeira como condição geral de sua consumação.'
]);
add(244,'CP, arts. 313-A e 313-B','A alternativa reunia dois tipos, deixando indefinido qual deles correspondia ao fato.',
'Funcionário autorizado a operar banco de dados público altera indevidamente dados corretos para obter vantagem indevida para terceiro. O programa permanece íntegro; a conduta recai no conteúdo cadastral. Ao diferenciar os tipos informáticos funcionais:',[
'o fato preenche a modalidade de alteração indevida de dados corretos do art. 313-A, com a finalidade específica demonstrada.',
'o fato só se enquadra no art. 313-B, porque o art. 313-A não abrange alteração de dados originalmente verdadeiros.',
'a autorização de operar o banco legitima a alteração, mesmo com finalidade de vantagem indevida demonstrada.',
'a integridade do programa torna o fato atípico, pois os dois tipos dependem de modificar o código do sistema.',
'a falta de dado falso inserido elimina o dolo, ainda que tenha havido alteração consciente e indevida de dados corretos.'
], 'O art. 313-A inclui inserir ou facilitar inserção de dados falsos, alterar ou excluir indevidamente dados corretos, por funcionário autorizado e com finalidade típica. A hipótese fixa alteração cadastral e vantagem indevida, diferenciando-se da modificação de sistema ou programa do art. 313-B. Autorização de acesso não é licença para alterar dados ilicitamente.',[
'Alterar indevidamente dados corretos está expressamente previsto no art. 313-A.',
'Autorização operacional não legitima a finalidade e a alteração ilícitas.',
'O art. 313-A não exige modificar o programa em vez dos dados.',
'Dolo pode recair sobre alteração indevida, sem inserção de novo dado falso.'
]);
add(245,'CP, art. 320','A indulgência era indicada sem explorar a falta de competência para responsabilizar.',
'Chefe conhece infração funcional de subordinado, mas não possui competência para puni-lo. Por indulgência, deixa deliberadamente de comunicar o fato à autoridade competente. Na disciplina da condescendência criminosa:',[
'a falta de competência não afasta a figura, pois o art. 320 também prevê deixar de levar o fato à autoridade competente.',
'a falta de poder punitivo torna a omissão atípica, porque o artigo se limita à autoridade que possa aplicar sanção diretamente.',
'a indulgência exclui o dolo, pois benevolência pessoal e omissão consciente são subjetivamente incompatíveis.',
'a omissão deve ser tratada como corrupção passiva, ainda que não haja pedido, recebimento ou promessa de vantagem.',
'o dever de comunicar depende de prévia condenação judicial do subordinado, sem a qual não existe infração funcional relevante.'
], 'O art. 320 abrange deixar, por indulgência, de responsabilizar subordinado e, quando falta competência, não levar o fato ao conhecimento da autoridade competente. A benevolência não elimina o dolo de omitir: integra a razão típica prevista. Não se exige condenação judicial prévia para comunicar a infração funcional conhecida.',[
'A segunda parte do artigo contempla justamente ausência de competência punitiva própria.',
'A omissão consciente pode ser praticada por indulgência, sem incompatibilidade subjetiva.',
'Não se podem presumir os elementos de vantagem da corrupção passiva.',
'Condenação judicial anterior não é requisito do dever funcional descrito.'
]);
add(246,'CP, art. 323, caput e § 1º','A antiga questão sugeria prejuízo como dado necessário, sem separar tipo básico e forma agravada.',
'A prova estabelece abandono doloso de cargo público fora das hipóteses legais. Não houve prejuízo público nem exercício em faixa de fronteira. A defesa sustenta que a ausência de dano ao serviço elimina o próprio crime. Quanto ao art. 323:',[
'a ausência de prejuízo afasta a forma correspondente do § 1º, mas não elimina o caput já caracterizado pelas premissas.',
'a ausência de prejuízo exclui o caput, pois o abandono só adquire natureza penal depois de resultado danoso público.',
'a falta de dano transforma o fato em prevaricação, sem necessidade de finalidade pessoal.',
'o abandono só é penalmente relevante em fronteira, porque o local constitui elemento comum da figura básica.',
'o reconhecimento de dolo exige também vantagem econômica do funcionário para distinguir o crime da infração disciplinar.'
], 'O art. 323 tipifica o abandono fora dos casos permitidos em lei. Prejuízo público e lugar de fronteira têm previsões próprias nos parágrafos, não são requisitos cumulativos do caput. A hipótese fixa o abandono doloso, sem equiparar ausência episódica ou irregularidade administrativa isolada ao crime.',[
'Prejuízo é dado da forma do § 1º, não condição geral do caput.',
'Não se cria prevaricação sem seus elementos próprios.',
'Fronteira é circunstância específica do § 2º, não requisito da forma básica.',
'Vantagem econômica não é elementar geral do abandono.'
]);
add(247,'CP, art. 312, § 2º','O enunciado sobre probidade tinha quatro bens jurídicos estranhos como distratores.',
'Funcionário descumpre culposamente cautela de guarda de bem público, que é perdido por evento natural. A apuração afasta crime praticado por outra pessoa. Para o peculato culposo do art. 312, § 2º, a prova de falha e perda patrimonial:',[
'não supre a necessidade de que o funcionário concorra culposamente para crime de outrem, ausente nas premissas.',
'é suficiente, porque o § 2º se define pela perda de bem público por descuido, sem relação com crime alheio.',
'demonstra peculato doloso, pois a natureza pública do bem presume vontade de apropriação do depositário.',
'exige aplicar a reparação do § 3º como condenação inicial, mesmo sem completar os elementos do peculato culposo.',
'permite substituir o crime de outrem por infração administrativa do próprio depositário, desde que a perda patrimonial seja comprovada.'
], 'O § 2º do art. 312 exige que o funcionário concorra culposamente para o crime de outrem. Não é cláusula geral de punição de perdas administrativas por negligência. A hipótese afasta esse crime alheio; não se pode usar reparação ou dano como substitutos da tipicidade, sem prejuízo de outras responsabilidades legalmente cabíveis.',[
'Dano e descuido não substituem a vinculação ao crime de outrem exigida no § 2º.',
'Propriedade pública não prova vontade de apropriar-se.',
'A disciplina reparatória pressupõe o delito, não cria os elementos ausentes.',
'Infração administrativa própria não equivale a crime de outra pessoa exigido pelo § 2º.'
],{topic:'Crimes contra a Administração Pública',area:'Peculato culposo: requisitos'});
add(248,'CP, art. 107, I; CF, art. 5º, XLV','A pergunta só pedia o nome subsunção e não testava norma penal concreta.',
'Durante processo por peculato, morre um acusado; outro partícipe continua vivo. A família sustenta que a morte extingue a persecução de ambos e impede examinar obrigações reparatórias civis. No recorte da causa pessoal de extinção:',[
'a morte extingue a punibilidade do falecido, sem estender esse efeito ao partícipe vivo nem eliminar por si obrigações civis regidas por normas próprias.',
'a morte extingue também a punibilidade do partícipe vivo, porque o concurso torna pessoalmente indivisível a resposta penal.',
'a pena do falecido deve ser transferida ao espólio, desde que se limite ao valor dos bens deixados.',
'a morte suspende a punibilidade até a habilitação dos herdeiros, que passam a responder ao processo criminal em seu lugar.',
'a extinção penal exclui a reparação civil, pois a morte transforma em lícita a conduta imputada ao falecido.'
], 'A morte é causa pessoal de extinção da punibilidade do art. 107, I, e a pena não passa da pessoa do condenado. Isso não exonera automaticamente outros envolvidos vivos nem apaga a disciplina civil de reparação. Obrigações transmissíveis, quando cabíveis, obedecem seus limites próprios, sem transferir pena ou posição de acusado aos herdeiros.',[
'O efeito pessoal da morte não extingue por si a punibilidade do concorrente vivo.',
'Pena não é transferida ao espólio como obrigação punitiva hereditária.',
'Herdeiros não substituem o falecido como acusados pelo mesmo fato.',
'Extinção da punibilidade não equivale a declarar lícita a conduta ou eliminar automaticamente a reparação.'
],{topic:'Punibilidade',area:'Morte do agente e limites pessoais'});
add(249,'CP, art. 107, II; STJ, Súmula 631','A sequência analítica do delito repetia a questão 26 e não examinava punibilidade.',
'Condenado recebe indulto regularmente reconhecido. A defesa pretende apagar, pelo mesmo ato, os efeitos secundários penais e extrapenais da condenação, além da pretensão executória. Segundo a Súmula 631 do STJ:',[
'o indulto extingue efeitos primários da condenação, mas não alcança por esse fundamento os efeitos secundários penais ou extrapenais.',
'o indulto equivale a abolitio criminis, excluindo a incriminação do fato para condenados e futuros autores.',
'o indulto converte a condenação em absolvição por inexistência do fato, eliminando os efeitos civis que dela dependam.',
'o indulto apaga a condenação como antecedente histórico, sem distinguir pretensão executória e efeitos secundários.',
'o indulto suspende a execução por prazo fixo, após o qual a mesma pena volta a ser cobrada sem novo ato.'
], 'A Súmula 631 distingue extinção dos efeitos primários, ligada à pretensão executória, de efeitos secundários penais ou extrapenais, não alcançados pelo indulto por si. Não há descriminalização geral, absolvição por inexistência do fato ou mera pausa temporária na execução. Cada efeito remanescente deve ser examinado segundo sua disciplina.',[
'Indulto não revoga o tipo penal nem se confunde com abolitio.',
'O ato não declara inexistência do fato ou absolvição penal.',
'A súmula exige precisamente distinguir os efeitos, sem apagar automaticamente a condenação.',
'Indulto não é simples suspensão temporária com retomada automática da mesma execução.'
],{topic:'Punibilidade',area:'Indulto e efeitos da condenação'});
add(250,'CP, arts. 105, 106, I e III, e 107, V','A síntese final era conselho sobre resolver prova, sem questão jurídica autônoma.',
'Em ação exclusivamente privada já instaurada, ofendido concede perdão a um de dois querelados pelo mesmo fato. O beneficiário aceita; o outro manifesta expressa recusa ao perdão que a ele se estenderia. A disciplina do Código Penal determina que:',[
'o perdão aproveita ao aceitante, mas não produz o benefício em favor de quem o recusou.',
'a recusa de um torna ineficaz também a aceitação do outro, mantendo a punibilidade de ambos.',
'o perdão impede o processo de ambos independentemente da recusa, porque a vontade do ofendido dispensa aceitação.',
'o perdão se converte em renúncia anterior à queixa, mesmo que a ação já estivesse instaurada.',
'o perdão só pode beneficiar o querelado nominalmente escolhido, sem previsão de extensão aos demais.'
], 'O art. 106 prevê extensão do perdão concedido a um querelado aos demais, mas ressalva que não produz efeito se o querelado o recusa. O efeito é pessoal quanto à aceitação: a recusa de um não retira o benefício do aceitante. Perdão posterior à instauração da ação não se confunde com renúncia ao direito de queixa anterior a ela.',[
'A recusa não invalida o efeito para o querelado que aceitou.',
'O inciso III atribui relevância expressa à recusa.',
'O momento processual e o instituto descrito não permitem essa conversão em renúncia anterior.',
'O inciso I prevê a extensão, observada a ressalva da recusa.'
],{topic:'Punibilidade',area:'Perdão do ofendido e aceitação'});

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Penal_Ajustes_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===3).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Divergência dos 50 itens previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-penal').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,...r.classification,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'penal-ajustes-20261211-l3'},decision:'rewrite_after_individual_reading',finding:r.finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:!!r.classification,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=8&&n<=12)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
fs.writeFileSync('dist/assets/penal-ajustes-lote3.js','// Terceiro lote de Direito Penal: 50 revisões com fundamentos e decisão por item.\nexport const penalAjustesLote3 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=05%2F03%2F2025&num_registro=202402451153',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?livre=%40NUM%3D%2717%27',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=08%2F09%2F2025&num_registro=202404396401',
'https://www.stj.jus.br/websecstj/cgi/revista/REJ.exe/ITA?dt=20180615&formato=PDF&nreg=201304143200&seq=1720451&tipo=0',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?b=SUMU&livre=%40NUM%3D%27631%27&p=true&thesaurus=JURIDICO'
];
fs.writeFileSync('relatorios/Autoria_Penal_Ajustes_Lote_3_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline,count:50,method:'Leitura integral dos 50 originais, comparação de objetivos com lotes 1 e 2 e reescrita de cada item. Casos autossuficientes com solução delimitada, referência legal individual e quatro razões próprias dos distratores. Embaralhamento persistido; sem preenchimento automático.',normativeCutoff:'2026-12-11',sources,classificationChanges:items.filter(i=>i.classificationChanged).map(i=>({number:i.question.number,previous:i.previousClassification,current:{topic:i.question.topic,area:i.question.area},reason:i.finding})),limits:'Conclui os 150 candidatos inicialmente selecionados após publicação; ainda restam 100 itens provisoriamente preservados para conferência documentada. Não declara dificuldade uniforme nem encerramento da matéria.',items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
