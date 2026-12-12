import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='a7271a0',temp='dist/assets/.processual-l4-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(210,'STF, Súmula Vinculante 14; Lei 8.906/1994, art. 7º, §§ 10–11','Acesso explicado por oposição absoluta; distinguir documentos concluídos de diligência cujo sigilo é necessário.',
'Em autos sigilosos, defensor com procuração pede laudo já juntado, pertinente ao representado e sem risco para outra diligência. No mesmo volume há planejamento de busca ainda não cumprida, cujo conhecimento comprometeria sua eficácia. O tratamento adequado é:',[
'permitir exame do laudo e delimitar a restrição necessária ao planejamento em curso, sem bloquear indistintamente o volume.',
'negar o volume inteiro porque um dos documentos pode comprometer diligência ainda em curso.',
'liberar o planejamento porque a procuração torna irrestrito o acesso, independentemente do risco concretamente demonstrado.',
'fornecer apenas a conclusão favorável do laudo, reservando os fundamentos técnicos até o recebimento da denúncia.',
'adiar o acesso ao laudo até o término de cada diligência da investigação, mesmo não havendo relação entre eles.'
],'A SV 14 protege acesso aos elementos documentados relacionados à defesa, observados mandato em autos sigilosos e limites legítimos de diligências em andamento. O enunciado separa um laudo sem risco e planejamento que exige restrição. Sigilo necessário deve ser delimitado, não convertido em negativa global.',[
'A presença de peça restrita não torna cada documento inacessível.',
'A procuração não elimina a proteção legítima da diligência em curso.',
'O acesso defensivo não se reduz a conclusão selecionada pela autoridade.',
'A restrição não pode depender de diligências sem relação com o risco do acesso.'
]);
add(211,'CPP, art. 20; CF, art. 5º, LV','Sigilo contraposto a encobrimento óbvio; exigir finalidade concreta e distinguir acesso público de defensivo.',
'Inquérito recebe classificação sigilosa por modelo automático da unidade, sem indicar necessidade para a apuração ou interesse social. O gestor invoca essa classificação para tratar igualmente imprensa e defesa constituída. A análise deve:',[
'verificar a finalidade concreta do sigilo e distinguir os regimes de divulgação pública e de acesso defensivo aos elementos pertinentes.',
'presumir que o modelo administrativo demonstra necessidade concreta em cada investigação, dispensando outro fundamento.',
'concluir que restringir divulgação pública permite negar também à defesa cada elemento já documentado.',
'considerar o sigilo inválido em cada hipótese, pois a existência de inquérito elimina proteção de diligências em andamento.',
'equiparar direito de divulgação pública e direito defensivo, impondo entregar a ambos os mesmos documentos no mesmo momento.'
],'O art. 20 vincula o sigilo à elucidação do fato ou ao interesse social. A classificação padronizada não demonstra sozinha a necessidade na situação concreta. Além disso, publicidade perante terceiros e acesso defensivo são planos distintos: pode haver restrição pública legítima sem impedir a defesa de examinar elementos a que tem direito.',[
'O modelo não substitui a demonstração da finalidade no caso.',
'Restrição pública não autoriza negativa defensiva indiscriminada.',
'O CPP admite sigilo com finalidade legítima; não se impõe publicidade integral.',
'Os interesses e pressupostos dos dois acessos não são idênticos.'
]);
add(212,'CPP, arts. 4º e 5º, § 3º','Notícia detalhada com opções de condenação; distinguir substrato mínimo e corroboração do fato narrado.',
'Comunicação identificada narra fraude com datas e anexos verificáveis. A unidade considera que a existência dos anexos, sem examiná-los, prova sua pertinência e exige indiciamento imediato. A distinção adequada é:',[
'a notícia pode justificar verificação investigativa, mas o simples anexo não comprova seu conteúdo nem dispensa análise individual para indiciamento.',
'a comunicação identificada confere autenticidade aos anexos, que por isso dispensam conferência antes de indiciar.',
'a instauração só pode ocorrer depois de obtida certeza de condenação, não bastando elementos mínimos verificáveis.',
'o número de anexos é suficiente para fixar autoria, ainda que cada um apenas repita a narrativa do comunicante.',
'a ausência de perícia concluída impede até conferir a procedência dos dados por diligências preliminares.'
],'O início de apuração não exige prova conclusiva, mas pressupõe dados minimamente verificáveis. A existência física de anexos não demonstra autenticidade, relevância ou autoria. Verificar a procedência da notícia e decidir indiciamento são atos com objetos e exigências próprios, não consequências automáticas da apresentação.',[
'Identificação do comunicante não autentica o conteúdo anexado.',
'O padrão de instauração não se confunde com certeza para condenar.',
'Quantidade de peças repetitivas não individualiza autoria.',
'A verificação pode preceder a perícia e integrar a própria apuração.'
]);
add(213,'CPP, arts. 4º e 5º; CP, art. 171','Atipicidade aparente tratada por regra moral; exigir indicativo concreto além de dívida contratual.',
'Comprador deixa de pagar parcela. O vendedor pede investigação por fraude, mas não indica artifício anterior, declaração falsa ou outro dado penal, limitando-se ao inadimplemento. A autoridade deve:',[
'examinar a base apresentada sem transformar o mero atraso, por si, em suporte suficiente de fraude penal.',
'presumir o ardil pelo inadimplemento posterior, transferindo ao comprador o dever de provar que pretendia pagar.',
'indiciar pelo valor da dívida, pois obrigação civil descumprida demonstra automaticamente o meio fraudulento.',
'condicionar a apuração ao resultado definitivo de ação civil em cada hipótese, mesmo se surgirem dados penais concretos.',
'considerar a notificação extrajudicial prova suficiente de intenção fraudulenta originária, independentemente de seu conteúdo.'
],'A notícia exige exame dos dados e tipicidade em tese. Inadimplemento isolado não demonstra os elementos de fraude, embora fatos contratuais possam integrar delito se houver substrato concreto adicional. Não se presume ardil pela dívida nem se estabelece necessidade universal de aguardar a solução cível.',[
'O atraso não cria essa inversão automática sobre a intenção inicial.',
'O valor devido não demonstra o mecanismo fraudulento.',
'Não há dependência universal de sentença cível para apurar fato penal.',
'A comunicação de cobrança não comprova por si intenção anterior.'
]);
add(215,'Lei 12.830/2013, art. 2º, § 6º','Ausência de autoria repetia item 40; testar individualização entre suspeitos com apoios probatórios diferentes.',
'Despacho propõe indiciar dois investigados. Para um, descreve vínculo com a execução; para o outro, registra apenas presença habitual no estabelecimento, sem relacioná-la ao fato. A autoridade quer estender a fundamentação do primeiro ao segundo. A análise exigida:',[
'deve individualizar autoria, materialidade e circunstâncias, sem transportar automaticamente o suporte de um investigado para o outro.',
'permite estender os fundamentos porque a presença habitual constitui participação presumida no fato investigado.',
'dispensa indicação de autoria do segundo se ambos forem mencionados no mesmo relatório final.',
'impõe decidir de modo idêntico para preservar tratamento isonômico, ainda que os elementos sejam diferentes.',
'permite individualizar os nomes apenas na denúncia, pois o indiciamento não exige análise técnico-jurídica pessoal.'
],'O indiciamento fundamentado demanda análise técnico-jurídica do fato com indicação de autoria, materialidade e circunstâncias. Circunstâncias diferentes precisam ser examinadas para cada pessoa. Não se atribui ao segundo a ligação demonstrada para o primeiro por mera presença no mesmo ambiente ou inclusão no mesmo procedimento.',[
'Presença habitual não equivale ao vínculo concreto com a conduta apurada.',
'Relatar conjuntamente não supre a fundamentação individual.',
'Isonomia não exige conclusões iguais diante de dados distintos.',
'A individualização também integra a análise do indiciamento.'
]);
add(216,'CPP, arts. 12, 41 e 395, III; Lei 12.830/2013, art. 2º, § 6º','Ausência de indiciamento descrita abstratamente; distinguir formalidade policial e justa causa da denúncia.',
'Inquérito reúne elementos lícitos suficientes, mas o delegado não formaliza indiciamento por avaliação diversa da autoria. O Ministério Público fundamenta a imputação nesses elementos. A defesa pede rejeição só pela falta do ato policial. Essa ausência:',[
'não constitui, por si, falta de justa causa; a denúncia deve ser examinada por seus próprios requisitos e suporte informativo.',
'obriga rejeitar porque o indiciamento é condição de procedibilidade da ação pública em cada caso.',
'torna os elementos do inquérito inutilizáveis, ainda que regulares e acessíveis à defesa.',
'impõe que o juiz determine indiciamento antes de apreciar a acusação, substituindo a conclusão policial.',
'transforma a manifestação do delegado em decisão de arquivamento vinculante para o órgão acusador.'
],'O ato policial não é requisito autônomo de admissibilidade da denúncia. A acusação depende de seus requisitos legais e de justa causa efetiva, não de adesão formal do delegado à avaliação ministerial. Isso não dispensa exame do suporte e não autoriza o juiz a impor indiciamento para completar uma formalidade inexistente.',[
'A ação pública não depende universalmente de prévio indiciamento.',
'A falta do ato não contamina automaticamente os elementos regulares.',
'O juiz não precisa criar esse requisito nem substituir o juízo policial.',
'A avaliação policial não possui efeito de arquivamento por competência própria.'
]);
add(217,'CF, art. 5º, LVII; CPP, art. 313, § 2º','Efeitos do indiciamento com opções absurdas; distinguir ato investigativo e pressupostos de cautela pessoal.',
'Pedido de prisão preventiva usa como único fundamento a existência de indiciamento, sem indicar perigo concreto decorrente da liberdade ou demais requisitos legais. Sustenta que o ato policial torna automática a cautelar. Essa premissa:',[
'confunde indiciamento com fundamento cautelar suficiente; a medida exige seus requisitos próprios e não decorre automaticamente do ato.',
'é correta porque o indiciamento converte a presunção de inocência em presunção legal de risco à investigação.',
'é correta se o despacho policial mencionar materialidade, dispensando fundamentação sobre perigo concreto.',
'só é incorreta se o Ministério Público discordar da autoria, pois sua concordância supre cada requisito cautelar.',
'é correta porque o indiciamento permite antecipar a pena por decisão denominada cautelar, sem examinar necessidade.'
],'Indiciamento não é condenação nem substitui requisitos de prisão preventiva. O art. 313, § 2º, afasta seu uso para antecipação de pena ou como decorrência imediata de investigação ou acusação. A hipótese fixa ausência de fundamentação cautelar própria, não nega a possibilidade de prisão quando seus pressupostos efetivos estiverem presentes.',[
'O ato não cria presunção automática de perigo decorrente da liberdade.',
'Materialidade não dispensa exame dos pressupostos cautelares.',
'Adesão sobre autoria não substitui demonstração dos requisitos da medida.',
'Nomear a medida cautelar não permite usá-la para antecipar pena.'
]);
add(218,'CPP, art. 10, § 1º; Lei 12.830/2013, art. 2º, § 1º','Relatório objetivo formulado como dever moral; distinguir síntese de depoimento e confirmação independente.',
'Relatório resume afirmação de testemunha e a apresenta como confirmada por vídeo. A gravação, contudo, não mostra o fato narrado e contém passagem que o enfraquece. O delegado deve:',[
'explicitar o alcance real da gravação e a divergência relevante, sem apresentar a repetição da narrativa como corroboração independente.',
'considerar a declaração confirmada se o vídeo for juntado no mesmo volume, ainda sem relação demonstrada entre os conteúdos.',
'usar a conclusão inicial como critério de seleção das passagens, omitindo o que não se ajustar à hipótese.',
'atribuir ao arquivo valor confirmatório por ser audiovisual, independentemente do que efetivamente registra.',
'retirar a testemunha do relatório por existir divergência, dispensando expor sua declaração e confrontá-la com o registro.'
],'O relatório minucioso deve ser fiel ao apurado. A existência de fonte distinta não basta para chamá-la confirmatória; é necessário examinar seu conteúdo. Registrar a divergência permite avaliação posterior sem ocultar a declaração nem transformar documento que a enfraquece em apoio à narrativa.',[
'Proximidade física das peças não demonstra corroboração.',
'A seleção não deve ocultar elemento relevante contrário à hipótese.',
'O formato não define o sentido probatório do conteúdo.',
'Divergência não justifica apagar uma fonte em vez de explicá-la.'
]);
add(219,'CPP, arts. 10, § 1º, e 17','Limite de arquivar repetia item 32; explorar natureza do encerramento de diligências e destino dos autos.',
'Delegado conclui diligências e relata insuficiência dos elementos. Em vez de encaminhar os autos, determina sua baixa definitiva na unidade como se o encerramento de sua atividade encerrasse a persecução. No CPP:',[
'concluir a atividade policial não equivale a mandar arquivar; o relatório deve seguir o fluxo legal para apreciação do órgão competente.',
'a baixa é legítima se a autoridade usar a expressão encerramento administrativo, mesmo que impeça a remessa dos autos.',
'o relatório de insuficiência dispensa encaminhamento porque sua assinatura produz o mesmo efeito da manifestação ministerial.',
'a remessa só é obrigatória se houver indiciamento, ficando os demais inquéritos disponíveis para encerramento policial definitivo.',
'a falta de apoio para acusação transfere à vítima a obrigação exclusiva de retirar os autos para evitar o arquivamento policial.'
],'O relatório conclui uma etapa da apuração policial, não atribui ao delegado poder de arquivamento. O art. 17 impede mandar arquivar autos e o art. 10 prevê relatório e encaminhamento. Mudar a denominação para baixa administrativa não legitima produzir efeito definitivo que substitua o procedimento competente.',[
'A natureza do efeito não muda pela denominação escolhida.',
'A assinatura policial não equivale à manifestação do órgão competente.',
'O encaminhamento não depende de conclusão positiva de indiciamento.',
'A vítima não assume o ônus de impedir arquivamento policial incompetente.'
]);
add(220,'CPP, art. 5º, II e § 4º','Requisição genérica repetia item 6; aplicar limite da representação quando legalmente exigida.',
'Crime depende de representação. O Ministério Público requisita instauração sem que ela tenha sido oferecida, e não há exceção legal na hipótese. A equipe considera a requisição substituta da vontade exigida do ofendido. O § 4º:',[
'impede iniciar o inquérito sem a representação exigida, que não é suprida apenas pela requisição ministerial.',
'permite iniciar porque a requisição afasta a condição legal em crime de ação pública condicionada.',
'exige aguardar denúncia, que substitui retroativamente a representação faltante e valida a instauração.',
'permite à autoridade policial escolher se exigirá representação conforme a gravidade abstrata do fato.',
'torna a representação necessária apenas depois de concluída a investigação, não para seu início.'
],'O CPP prevê requisição como forma de provocação, mas mantém no § 4º a condição específica para iniciar inquérito em delito de ação pública dependente de representação. A competência requisitória não cria vontade do legitimado nem revoga essa exigência na situação expressamente delimitada.',[
'A requisição não é exceção geral à condição de representação.',
'Oferecer denúncia não substitui retroativamente a condição faltante.',
'A condição legal não fica à escolha da autoridade.',
'O § 4º refere-se precisamente ao início do inquérito.'
]);
add(222,'CPP, art. 5º, §§ 3º e 5º','Ação privada tratada por titularidade óbvia; distinguir comunicação por terceiro e requerimento de legitimado.',
'Verificando que o fato é de ação exclusivamente privada, a unidade instaura inquérito a pedido de vizinho sem legitimidade nem poderes do ofendido. Invoca a regra da comunicação por pessoa do povo, própria das infrações de ação pública. Nesse recorte:',[
'a comunicação de terceiro não substitui o requerimento de quem tem qualidade para intentar a ação privada, exigido pelo § 5º.',
'a identificação do vizinho basta para aplicar a regra da ação pública e dispensar manifestação do legitimado.',
'o interesse de preservar prova transfere ao comunicante a qualidade para oferecer queixa e requerer o inquérito.',
'a iniciativa de terceiro converte a ação privada em pública, permitindo que a polícia instaure de ofício.',
'a legitimidade só deve ser examinada ao final, pois o § 5º se limita à sentença e não à investigação.'
],'O § 3º admite comunicação por pessoa do povo nas infrações de ação pública. Já o § 5º condiciona a instauração, em delito de ação privada, a requerimento de quem tenha qualidade para intentar a ação. O enunciado afasta legitimidade e poderes do terceiro, sem impedir que o ofendido se manifeste pelos meios legais.',[
'Identificar o comunicante não altera a natureza da ação.',
'Interesse prático não cria legitimidade para a queixa.',
'A iniciativa de terceiro não modifica o regime legal da ação.',
'A condição do § 5º alcança o início da investigação.'
]);
add(223,'CPP, arts. 6º, I–II, e 158-C, § 2º','Preservação como conselho; aplicar limite de liberação de local e retirada de vestígio.',
'Local está isolado, sem emergência ou exceção pertinente. Antes da liberação pelo perito responsável, gestor do imóvel exige retirar vestígio para retomar o funcionamento. A polícia considera suficiente sua autorização patrimonial. Pelo regime de preservação:',[
'a autorização do gestor não substitui a liberação pericial exigida para remover vestígios do local isolado.',
'a titularidade do imóvel confere ao gestor competência para liberar a retirada, independentemente do perito.',
'o registro fotográfico substitui a liberação, pois preserva a imagem do objeto que será removido.',
'a presença de agente policial autoriza dispensa da etapa pericial por decisão verbal do proprietário.',
'a finalidade econômica da retomada encerra o isolamento por efeito automático, mesmo sem avaliação do responsável técnico.'
],'A questão fixa local isolado e ausência de situação excepcional. O CPP protege a preservação e proíbe remoção antes da liberação pelo perito responsável. A vontade do gestor ou o interesse em retomar a atividade não representam essa liberação; fotografia também não recompõe necessariamente contexto alterado pela retirada.',[
'Propriedade não confere a competência técnica de liberação prevista.',
'Fixação visual não substitui a cautela legal para remoção.',
'A presença policial não transforma anuência privada em liberação pericial.',
'O interesse econômico não opera essa autorização automática.'
]);
add(224,'Lei 8.906/1994, art. 7º, XIV e § 10; STF, Súmula Vinculante 14','Acesso pós-diligência genérico; distinguir exame defensivo e proibição de copiar peça liberada.',
'Busca já cumprida e documentada produz laudo pertinente à defesa. Advogado constituído, com procuração nos autos sigilosos, obtém autorização de exame, mas é impedido de copiar ou fazer apontamentos sem razão específica. A unidade entende que permitir leitura satisfaz integralmente a prerrogativa. A restrição:',[
'não se sustenta apenas nessa distinção, pois o direito legal de exame também contempla cópias e apontamentos nos termos aplicáveis.',
'é inerente ao sigilo, que permite leitura mas proíbe cópia mesmo pela defesa habilitada sem risco específico indicado.',
'é válida até a sentença, porque copiar provas só integra a atuação defensiva após o encerramento do processo.',
'depende da concordância da vítima, que pode autorizar a leitura e vedar a reprodução pelo defensor.',
'é obrigatória quando a diligência foi autorizada judicialmente, por tornar seus resultados insuscetíveis de impugnação.'
],'O inciso XIV contempla exame, cópias e apontamentos. A hipótese fixa procuração, pertinência e ausência de fundamento específico de restrição ao material concluído. Sigilo não autoriza reduzir a prerrogativa a leitura controlada por esse único motivo, nem impede discutir legalidade de medida judicial já executada.',[
'O sigilo não cria essa proibição automática para defesa habilitada.',
'A faculdade não nasce apenas depois da sentença.',
'A vítima não define unilateralmente a extensão do direito defensivo legal.',
'Autorização judicial não imuniza o resultado contra questionamento.'
]);
add(225,'CPP, arts. 3º-A e 3º-B, IV','Síntese repetia distribuição de funções; distinguir comunicação ao juiz e licença geral para instaurar.',
'Em hipótese de incidência do juiz das garantias, a unidade comunica a instauração do procedimento. O cartório entende que a ciência precisa ser convertida em autorização judicial geral para que a polícia possa começar a investigar. A regra de comunicação:',[
'permite acompanhamento e controle de legalidade, mas não institui licença judicial prévia geral para cada instauração policial regular.',
'transfere ao juiz a presidência da investigação assim que ele toma ciência da portaria.',
'equivale à autorização de cada medida invasiva futura, dispensando requerimentos com fundamentos próprios.',
'torna válida a investigação mesmo se faltar representação legalmente exigida, pois a ciência supre essa condição.',
'exige que o juiz escolha previamente os alvos e as diligências ordinárias como condição de eficácia da portaria.'
],'O art. 3º-B, IV, prevê informação ao juiz sobre instauração, dentro do modelo aplicável. Ciência para controle não corresponde a presidir investigação, suprir condição faltante ou autorizar antecipadamente cada medida invasiva. A questão distingue essa comunicação dos atos sujeitos a reserva de jurisdição específica.',[
'A ciência não transfere automaticamente a condução policial.',
'Cada restrição sujeita a autorização mantém seus pressupostos próprios.',
'Conhecimento judicial não substitui manifestação do legitimado quando exigida.',
'Controle não equivale a plano investigativo judicial prévio.'
]);
add(226,'CPP, art. 233 e parágrafo único','Busca de fontes tratada como máxima; diferenciar carta interceptada e exibição lícita por destinatário.',
'Destinatário recebe licitamente carta particular e a exibe em juízo para defender direito próprio. O signatário pede exclusão apenas porque não consentiu na exibição, equiparando-a à interceptação criminosa da correspondência. Pelo art. 233:',[
'a falta de consentimento do signatário não impede por si a exibição pelo destinatário para defesa de seu direito, sem equipará-la ao meio criminoso descrito no caput.',
'a carta deve ser excluída porque cada correspondência particular depende de consentimento conjunto para ser apresentada.',
'o recebimento pelo destinatário transforma a carta em documento público de conteúdo incontroverso.',
'a faculdade do destinatário autoriza obter outras cartas por meio criminoso para ampliar a prova do mesmo direito.',
'a carta só pode ser exibida depois de sentença favorável ao destinatário, quando já reconhecido o direito que pretende defender.'
],'O parágrafo único permite exibição pelo destinatário para defesa de seu direito mesmo sem consentimento do signatário. O caput trata de cartas interceptadas ou obtidas por meios criminosos. A hipótese fixa obtenção lícita e finalidade própria, sem presumir veracidade do conteúdo ou autorizar obtenções ilícitas adicionais.',[
'O parágrafo único afasta essa exigência universal de concordância.',
'A exibição não muda automaticamente natureza ou força probatória.',
'A faculdade não legitima nova obtenção criminosa.',
'O direito de provar não depende de sentença anterior que já resolva o ponto.'
]);
add(227,'CF, art. 5º, X e XII; CPP, art. 3º-B, XI','Proporcionalidade apenas nomeada; aplicar delimitação temporal de medida restritiva.',
'Elementos concretos apontam operação bancária em trimestre determinado. Pedido sujeito à reserva judicial pretende devassar décadas de dados sem explicar utilidade do período adicional. Para examinar a proporcionalidade:',[
'é necessário justificar o alcance temporal pertinente, sem presumir que a existência de base para um período sustente a extensão ilimitada.',
'a pertinência de uma operação autoriza por consequência o mesmo acesso em cada período da vida do investigado.',
'a diferença entre os períodos só importa depois da execução, sendo vedado delimitar previamente a medida.',
'a gravidade abstrata do delito substitui a explicação de necessidade do intervalo adicional.',
'o prazo mais amplo deve prevalecer como regra, cabendo ao investigado demonstrar antes quais dados não interessam.'
],'Base concreta e extensão da restrição são questões relacionadas, mas distintas. O pedido deve explicar por que os dados adicionais são necessários e pertinentes. Não há presunção de acesso ilimitado por existir uma operação suspeita, nem transferência ao investigado do ônus de delimitar previamente material que a autoridade pretende obter.',[
'Um vínculo temporal concreto não prova relevância dos demais períodos.',
'A delimitação deve integrar o controle anterior da restrição.',
'Gravidade abstrata não demonstra utilidade do alcance adicional.',
'O requerente deve justificar a extensão, não exigir exclusões prévias da defesa.'
]);
add(228,'CPP, arts. 240, § 1º, e 243, I–II','Medida invasiva genérica; cobrar individualização e finalidade em mandado de busca.',
'Pedido indica casa determinada e razão concreta para apreensão. O mandado, porém, autoriza genericamente entrar em imóveis da rua, sem individualizá-los nem relacioná-los ao fato. O controle deve considerar:',[
'a individualização possível do local e a indicação do motivo e fins, não convertendo fundamento para uma casa em autorização genérica sobre a rua.',
'a possibilidade de ampliar o local pelo mandado sem novos fundamentos, por ser a mesma rua da casa investigada.',
'a dispensa de indicar motivo quando o endereço de uma das casas já aparece no pedido inicial.',
'a substituição da finalidade pela escolha posterior dos executores, que podem definir o objeto da busca durante o cumprimento.',
'a suficiência de nomear o bairro para autorizar acesso indistinto às residências que a equipe julgar convenientes.'
],'O art. 243 exige indicar com a precisão possível a casa e seu proprietário ou morador, além do motivo e fins da diligência. O art. 240 pressupõe fundadas razões. A proximidade geográfica não estende automaticamente o fundamento individualizado a outras residências sem relação demonstrada.',[
'Compartilhar a rua não demonstra a pertinência de cada residência.',
'Identificação e finalidade são requisitos distintos.',
'A execução não pode criar livremente o objeto autorizado.',
'Nomear área ampla não substitui a individualização possível dos alvos.'
]);
add(229,'CPP, art. 18; STF, Súmula 524','Prova nova sem qualificar novidade; distinguir reapresentação formal e inovação substantiva.',
'Após arquivamento por insuficiência, a mesma gravação já integralmente apreciada é convertida para outro formato, sem revelar conteúdo adicional. A equipe a chama de prova nova apenas porque o arquivo convertido recebeu nova data. A avaliação deve:',[
'verificar novidade substancial e relevância, não equiparar nova data ou formato à informação probatória antes desconhecida.',
'aceitar a novidade porque cada nova cópia digital constitui outra prova por seu número de protocolo.',
'considerar o formato bastante para reabrir, ainda que conteúdo e capacidade demonstrativa permaneçam idênticos.',
'ignorar a gravação anterior, pois a conversão elimina juridicamente a necessidade de comparar os dois conteúdos.',
'tratar a nova data como demonstração de fato posterior, mesmo quando o arquivo registra o mesmo evento já analisado.'
],'A notícia de outras provas precisa ser materialmente pertinente à mudança do quadro, não simples renovação de invólucro. O caso fixa conteúdo integralmente apreciado e ausência de informação adicional. Conversão, protocolo ou data recente não tornam novo um fato probatório já conhecido, sem impedir que nova análise revele algo efetivamente antes desconhecido em outro cenário.',[
'Protocolo diferente não demonstra novidade informativa.',
'A alteração de formato não produz a novidade substancial descrita.',
'Comparar o conteúdo é indispensável para identificar o que mudou.',
'Data de arquivo convertido não é data nova do evento gravado.'
]);
add(230,'CPP, art. 7º','Diligência complementar respondida por lista moral; aplicar limite próprio da reprodução simulada.',
'Para testar uma versão, propõe-se reprodução simulada cuja forma concretamente descrita contraria a ordem pública. A equipe sustenta que sua utilidade para esclarecer o fato torna dispensável esse limite. No art. 7º:',[
'a utilidade não afasta a condição de a reprodução não contrariar moralidade ou ordem pública, devendo-se adequar a forma ou buscar meio lícito.',
'a necessidade de esclarecer torna inaplicável a condição, pois ela só protege diligências sem utilidade probatória.',
'a concordância do ofendido autoriza superar o limite, mesmo permanecendo a afronta à ordem pública indicada.',
'o limite só incide se o investigado participar, ficando a reprodução por terceiros livre dessa condição.',
'o registro audiovisual da simulação convalida sua forma, ainda que permaneça a contrariedade concretamente identificada.'
],'O art. 7º permite reprodução simulada para verificar se a infração pode ter ocorrido de certa forma, desde que não contrarie moralidade ou ordem pública. Finalidade instrutória, anuência e documentação não tornam facultativa a condição. O enunciado fixa incompatibilidade concreta, não censura abstrata à técnica de reconstituição.',[
'O dispositivo não faz essa distinção segundo a utilidade do resultado.',
'A anuência privada não elimina o limite de ordem pública.',
'A condição é da diligência, não apenas da presença do investigado.',
'Filmar o ato não sana sua incompatibilidade com o requisito.'
]);
add(231,'CF, art. 129, VII–VIII; CPP, art. 13, II','Controle externo com alternativa correta isolada; separar fiscalização e poder disciplinar administrativo.',
'Após fiscalização de atividade policial, membro do Ministério Público pretende demitir diretamente servidor policial como efeito automático do controle externo, sem o procedimento da autoridade administrativa competente. Esse controle:',[
'não transfere por si poder de aplicar demissão administrativa, embora permita atuação ministerial pelos instrumentos legais diante da irregularidade.',
'confere poder disciplinar hierárquico integral sobre a polícia, dispensando o procedimento administrativo próprio.',
'autoriza demissão direta quando a irregularidade tiver sido constatada em inquérito com indiciamento.',
'impede comunicar a irregularidade à autoridade competente porque não há hierarquia administrativa entre os órgãos.',
'torna desnecessária a defesa do servidor, pois a fiscalização substitui o processo de apuração da sanção.'
],'Controle externo e instrumentos requisitórios não equivalem a hierarquia administrativa com poder de demissão direta. A irregularidade pode justificar providências ministeriais e comunicação aos órgãos competentes, observadas as vias e garantias correspondentes. Nem omissão de fiscalização nem concentração automática de sanção decorrem dessa distinção.',[
'A fiscalização não cria essa competência hierárquica integral.',
'Indiciamento não transfere a competência administrativa sancionatória.',
'A falta de hierarquia não impede provocar atuação do órgão competente.',
'Constatação em fiscalização não elimina defesa e procedimento próprios.'
]);
add(232,'CPP, art. 14','Participação da vítima reduzida a ausência de poder; aplicar direito do representante sem exigir assistência processual.',
'Representante legal do ofendido requer diligência pertinente durante o inquérito. A unidade se recusa até a receber o pedido, porque ele ainda não foi habilitado como assistente de acusação em ação penal. O art. 14:',[
'permite ao ofendido ou representante legal requerer diligências, sem impor essa habilitação processual como condição, cabendo apreciar a realização nos termos legais.',
'reserva requerimento ao assistente de acusação formalmente admitido, excluindo iniciativa do representante durante o inquérito.',
'confere ao representante poder de ordenar o ato diretamente, dispensando apreciação de pertinência pela autoridade.',
'só permite requerer diligência depois de denunciado o suspeito, pois antes não existe participação do ofendido.',
'impõe deferir cada pedido se assinado pelo representante, independentemente de sua utilidade concreta.'
],'O art. 14 menciona ofendido, representante legal e indiciado. O direito de requerer não depende de assumir previamente a posição de assistente em ação penal ainda não instaurada. Tampouco converte o pedido em ordem vinculante: realização e eventual indeferimento observam o regime legal e seus limites.',[
'O artigo não condiciona o requerimento à assistência de acusação.',
'Requerer não equivale a determinar unilateralmente a diligência.',
'A faculdade integra a fase investigativa.',
'A assinatura não elimina a apreciação da utilidade e do regime aplicável.'
]);
add(233,'CPP, art. 6º, V','Objetividade em forma de máxima repetida; distinguir testemunhas de leitura e fonte dos fatos narrados.',
'Duas pessoas assinam o termo de interrogatório após ouvir sua leitura, na forma do art. 6º, V. O relatório as apresenta como testemunhas presenciais do crime, embora não tenham presenciado o fato. Essas assinaturas:',[
'não lhes atribuem conhecimento do crime; documentam a função ligada à leitura do termo, distinta de testemunho sobre o fato investigado.',
'comprovam que presenciaram a infração porque a assinatura converte o termo em declaração pessoal de ambas.',
'substituem a necessidade de identificar quem efetivamente narrou os fatos no interrogatório.',
'fazem de ambas peritas responsáveis por confirmar tecnicamente cada afirmação contida no termo.',
'permitem tratar as duas assinaturas como corroborações independentes de autoria, ainda que só tenham acompanhado a leitura.'
],'O inciso V exige assinatura de duas testemunhas que ouviram a leitura do termo. Esse papel não demonstra percepção do crime nem cria duas fontes independentes do que o interrogado disse. O relatório deve preservar a função real de cada participante, sem converter autenticação do ato em confirmação dos fatos.',[
'Assinar por essa função não demonstra presença no local do crime.',
'A fonte do conteúdo continua precisando ser identificada.',
'O ato não investe signatários como peritos.',
'As assinaturas não são, por si, duas observações independentes do fato.'
]);
add(234,'CPP, art. 5º, § 2º','Recurso tratado com opções de júri e condenação; delimitar ato recorrido e órgão revisor.',
'Autoridade policial indefere requerimento de abertura de inquérito. O interessado quer usar o recurso específico do art. 5º, § 2º, sem confundi-lo com revisão de arquivamento ministerial. Nesse dispositivo:',[
'o recurso é dirigido ao chefe de Polícia contra o despacho que indefere o requerimento de abertura.',
'o recurso deve ser dirigido à instância revisora do Ministério Público pelo simples fato de ainda não haver denúncia.',
'o despacho é irrecorrível pelo interessado porque só o Ministério Público pode provocar revisão de atividade policial.',
'o recurso cabe exclusivamente depois de concluído e arquivado o inquérito, não na recusa de instaurar.',
'o pedido deve ser apresentado ao júri, que substitui a chefia policial nessa revisão administrativa.'
],'O § 2º prevê recurso ao chefe de Polícia contra indeferimento de requerimento de abertura. O objeto é a recusa de instaurar, não arquivamento de procedimento já apurado nem o fluxo de revisão ministerial do art. 28. A indicação do instrumento específico não exclui outros meios de controle cabíveis no caso.',[
'A revisão ministerial de arquivamento tem objeto e regime distintos.',
'O dispositivo confere expressamente possibilidade de recurso.',
'A hipótese legal ocorre precisamente antes da instauração requerida.',
'O júri não é o órgão revisor indicado pelo § 2º.'
]);
add(235,'CPP, art. 158-C, § 1º','Caso de preservação genérico; aplicar custódia a vestígio incorporado durante o processo.',
'Objeto com interesse pericial é coletado no curso do processo, depois de concluído o inquérito. O setor entende que as regras de custódia só alcançam a coleta policial anterior à denúncia. No art. 158-C, § 1º:',[
'os vestígios coletados no inquérito ou processo se submetem ao tratamento legal, não sendo a fase posterior motivo para dispensá-lo.',
'a conclusão do inquérito encerra a possibilidade de iniciar cadeia de custódia de objeto novo.',
'a coleta processual dispensa documentação se tiver sido requerida por uma das partes.',
'o regime só passa a valer depois de o juiz reconhecer definitivamente a autenticidade do objeto.',
'a juntada do laudo futuro substitui os registros anteriores por ter ocorrido a coleta já na fase judicial.'
],'O § 1º abrange vestígios coletados no decurso do inquérito ou processo. O momento de sua descoberta não afasta preservação, identificação e documentação. A pertinência e a autenticidade podem demandar controle, mas esse exame não constitui condição para só então registrar a história do objeto.',[
'A lei contempla coleta também durante o processo.',
'A origem do requerimento não dispensa o tratamento do vestígio.',
'A documentação deve permitir esse controle, não aguardar sua solução definitiva.',
'O laudo não reconstitui por si a trajetória da coleta até a análise.'
]);
add(236,'Lei 8.906/1994, art. 7º, XIV e § 12; STF, Súmula Vinculante 14','Negativa genérica repetia acesso documentado; explorar fornecimento incompleto e pedido de acesso judicial.',
'Defensor habilitado pede peça pertinente já juntada, sem restrição específica válida. A unidade afirma fornecer acesso, mas entrega resumo que exclui trecho relevante do original. O advogado pretende requerer acesso integral ao juiz competente. A entrega do resumo:',[
'não equivale necessariamente ao cumprimento da prerrogativa; permanece possível requerer acesso aos autos e elementos pertinentes nos termos legais.',
'extingue o direito de pedir o original porque o acesso se satisfaz com a versão selecionada pela autoridade.',
'obriga o defensor a aceitar a completude declarada pela unidade, sem possibilidade de solicitar controle judicial.',
'permite retirar do original cada passagem que contrarie a hipótese policial, pois a defesa só acessa os fundamentos incriminadores.',
'supre a peça integral se houver assinatura de servidor, ainda que a omissão do trecho permaneça comprovada.'
],'O direito de examinar elementos pertinentes não se cumpre por afirmar acesso e ocultar parte material do documento sem fundamento válido. O § 12 contempla fornecimento incompleto e preserva a possibilidade de requerer acesso ao juiz competente. A questão não presume responsabilidade criminal automática, que depende de seus requisitos próprios.',[
'Resumo seletivo não é substituto necessário do documento requerido.',
'A declaração da unidade não torna o cumprimento insuscetível de controle.',
'O acesso não se limita a material favorável à hipótese acusatória.',
'Assinatura não completa o conteúdo efetivamente omitido.'
]);
add(237,'CPP, arts. 13, II, e 16','Relatório vinculante com correta óbvia; distinguir diligência imprescindível e dúvida sobre autoria já relatada.',
'Relatório policial recomenda denúncia, mas não esclarece lacuna concreta de materialidade que impede o Ministério Público de formar justa causa. O órgão indica a diligência necessária e devolve o inquérito para realizá-la. O procedimento:',[
'pode ser compatível com o art. 16, pois recomendação policial não dispensa diligência imprescindível ao oferecimento da denúncia.',
'é vedado porque a recomendação do delegado demonstra por força de lei a existência de justa causa completa.',
'é permitido apenas se o delegado concordar em alterar a conclusão final antes de executar a diligência requisitada.',
'exige que o juiz ofereça a denúncia provisória para viabilizar produção do elemento faltante.',
'é vedado depois do relatório, que encerra definitivamente a possibilidade de complementação do inquérito.'
],'A requisição precisa ser legal e a devolução deve atender ao requisito de imprescindibilidade do art. 16. A hipótese fixa lacuna que impede a decisão acusatória e providência identificada para enfrentá-la. O relatório é informativo e não impede complementação nem transfere ao juiz a titularidade da ação.',[
'A recomendação não cria suficiência probatória por determinação legal.',
'A atribuição requisitória não depende dessa adesão prévia à futura conclusão.',
'A complementação não exige acusação judicial provisória.',
'A conclusão de uma etapa não impede retorno legalmente fundamentado.'
]);
add(238,'CPP, arts. 39, caput, e 5º, § 4º','Representação ausente repetia item 220; testar manifestação oral reduzida a termo, sem formalismo indevido.',
'Ofendido maior e legitimado manifesta oralmente à autoridade policial vontade inequívoca de persecução em crime condicionado. A declaração é tempestiva e reduzida a termo. A unidade exige novo documento com o título Representação como condição para instaurar. No art. 39:',[
'a declaração oral pode exercer o direito de representação nas condições legais, não se exigindo esse título em documento separado por si só.',
'a representação deve ser escrita pelo próprio ofendido, não sendo suficiente a declaração oral reduzida a termo.',
'a manifestação só vale se apresentada diretamente ao juiz, excluída a autoridade policial.',
'a redução a termo não pode documentar a manifestação de vontade, tendo função restrita à notícia do fato.',
'a tempestividade é irrelevante porque a declaração oral só passa a produzir efeitos depois da sentença.'
],'O art. 39 admite declaração escrita ou oral perante juiz, Ministério Público ou autoridade policial, além do exercício pessoal ou por procurador com poderes especiais. A hipótese fixa legitimidade, vontade inequívoca e tempestividade. Não se confunde ausência de forma sacramental com ausência da manifestação exigida.',[
'O dispositivo admite manifestação oral.',
'A autoridade policial também é destinatária legal.',
'O termo pode documentar a vontade efetivamente manifestada.',
'A declaração exerce o direito na fase própria; não aguarda sentença.'
]);
add(239,'CPP, art. 18; STJ, Informativo 829/2024, sobre arquivamento por atipicidade','Reabertura sem novidades repetia outros itens; diferenciar atipicidade reconhecida definitivamente e insuficiência probatória.',
'Decisão judicial definitiva reconheceu a atipicidade dos mesmos fatos e determinou arquivamento. Sem alterar o quadro fático, nova autoridade pretende reabrir apenas por discordar da conclusão jurídica, aplicando a regra da insuficiência probatória. O fundamento:',[
'confunde efeitos distintos: o arquivamento judicial por atipicidade, no recorte descrito, não se supera por mera discordância jurídica posterior.',
'é suficiente porque mudança de autoridade elimina os efeitos da decisão definitiva sobre os mesmos fatos.',
'é suficiente porque o art. 18 afasta indistintamente a estabilidade de cada fundamento de arquivamento.',
'exige somente reapresentar os documentos com nova numeração, convertendo a discordância em notícia de outras provas.',
'permite ao delegado revogar diretamente a decisão judicial, desde que reformule a classificação penal sem mudar os fatos.'
],'A jurisprudência distingue arquivamento por insuficiência de prova e decisão judicial de atipicidade com estabilidade material. O caso fixa decisão definitiva, mesmos fatos e simples discordância jurídica, não descoberta de conduta faticamente distinta. Não se transporta automaticamente o regime de novas pesquisas da insuficiência para superar essa decisão.',[
'Mudança de autoridade não remove a estabilidade da decisão.',
'O fundamento do arquivamento importa para seus efeitos.',
'Numeração nova não produz novidade fática ou probatória.',
'A autoridade policial não possui esse poder de revogação judicial.'
]);
add(240,'CPP, art. 13, I','Síntese genérica repetida; testar cooperação informativa após conclusão do inquérito.',
'Juiz competente solicita informação existente nos registros policiais, necessária à instrução de processo decorrente da apuração. A unidade recusa apenas porque já elaborou o relatório final e não preside mais diligências naquele inquérito. O art. 13, I:',[
'prevê fornecimento às autoridades judiciárias das informações necessárias à instrução e julgamento, não sendo o relatório final dispensa geral dessa colaboração.',
'extingue a obrigação de informação depois do relatório, cabendo ao juiz buscar sozinho cada registro remanescente.',
'condiciona o atendimento à reabertura formal do inquérito por notícia de novas provas, ainda que só se peça dado já registrado.',
'permite fornecer informação apenas se ela confirmar a recomendação acusatória do relatório policial.',
'torna a informação ato exclusivo da vítima depois da denúncia, impedindo comunicação direta da autoridade policial.'
],'O art. 13, I, estabelece dever de fornecer informações necessárias à instrução e julgamento. Encerrar diligências do inquérito não torna indisponíveis dados policiais pertinentes nem exige reabertura para responder ao pedido descrito. A cooperação não depende de a informação favorecer a hipótese antes adotada.',[
'O relatório não encerra por si o dever legal de informação.',
'Informar registro existente não exige instaurar nova apuração por esse motivo.',
'A pertinência não se confunde com confirmar a recomendação policial.',
'A fase processual não atribui exclusividade informativa à vítima.'
]);
add(241,'CPP, art. 10, § 3º','Função do relatório genérica; aplicar devolução para diligências com investigado solto e prazo marcado.',
'Investigado está solto, o fato é de difícil elucidação e novas diligências são necessárias. A autoridade pede devolução dos autos para realizá-las, mas entende que o deferimento permite prazo indefinido escolhido pela unidade. Pelo § 3º:',[
'o pedido de devolução é previsto, mas as diligências devem ser realizadas no prazo marcado pelo juiz, sem licença para duração indeterminada.',
'a dificuldade dispensa pedido e controle temporal, autorizando a unidade a conservar os autos por prazo ilimitado.',
'a hipótese só existe para investigado preso, não podendo ser utilizada se estiver em liberdade.',
'o prazo passa a ser fixado unilateralmente pela testemunha que ainda será ouvida, sem intervenção da autoridade competente.',
'o pedido transforma o relatório anterior em sentença, impedindo que a complementação altere suas conclusões.'
],'O § 3º disciplina fato de difícil elucidação com indiciado solto: permite requerer devolução para diligências ulteriores, no prazo marcado pelo juiz. Não se transforma essa possibilidade em investigação sem controle temporal. O caso não trata de prorrogação de prisão ou de regime especial de investigação.',[
'Dificuldade não elimina pedido e prazo da hipótese legal.',
'O dispositivo menciona investigado solto.',
'A testemunha não é a autoridade que marca o prazo nesse regime.',
'O relatório permanece peça informativa, sujeita ao resultado da complementação.'
]);
add(242,'CPP, art. 6º, X','Síntese de objetividade repetida; incluir diligência legal específica sobre filhos e responsável.',
'Investigado preso informa ter filhos pequenos e que um deles tem deficiência. A unidade registra apenas o número de filhos, entendendo que idade, deficiência e contato do responsável interessam somente à família. Pelo art. 6º, X:',[
'devem ser colhidas também as informações legais sobre idades, deficiência e nome e contato de eventual responsável pelos cuidados indicado pela pessoa presa.',
'o número de filhos substitui as demais informações, pois o inciso não individualiza idades ou necessidade de cuidados.',
'a deficiência só deve ser registrada se o filho já for maior e morar fora da residência familiar.',
'o contato do responsável só pode ser obtido depois de sentença, por não integrar providência da autoridade policial.',
'a indicação de responsável transfere automaticamente a guarda judicial dos filhos, dispensando decisão competente.'
],'O inciso X determina colher informação sobre existência de filhos, respectivas idades, deficiência, nome e contato de eventual responsável por seus cuidados indicado pela pessoa presa. Trata-se de coleta informativa relevante, não de transferência automática de guarda. A informação é colhida no contexto da pessoa presa descrita no caso.',[
'O inciso enumera informações adicionais ao número ou existência de filhos.',
'A previsão não se limita a filho maior ou residente em outro local.',
'A informação integra a providência policial indicada.',
'Informar cuidador não equivale a decisão judicial de guarda.'
]);
add(243,'CPP, art. 20; STF, Súmula Vinculante 14','Sigilo genérico repetido; exigir reavaliação da necessidade após cumprimento da diligência.',
'Restrição de acesso era motivada pelo risco de frustrar busca. A busca foi cumprida, seus resultados pertinentes foram documentados e não há outro fundamento específico válido contra o acesso da defesa constituída. A unidade mantém a mesma negativa sem reavaliar a causa. Nessa situação:',[
'o motivo anterior precisa ser reexaminado; a restrição não se perpetua automaticamente depois de cessado o risco que a justificava.',
'a classificação inicial mantém efeito imutável até a sentença, ainda que o risco reconhecido tenha cessado.',
'o cumprimento da busca permite fornecer apenas um resumo oral, excluindo acesso aos resultados documentados.',
'a negativa permanece válida porque acesso defensivo se confunde com divulgação pública irrestrita.',
'o desaparecimento do risco cria presunção de culpa e torna dispensável debater os resultados com a defesa.'
],'A restrição fundada em diligência pendente tem finalidade instrumental. Cumprida a medida e afastado no caso outro fundamento pertinente, não basta repetir a razão anterior para negar material documentado. A conclusão diz respeito à defesa habilitada e não impõe publicidade geral de cada dado da investigação.',[
'O fundamento não se torna permanente por ter sido legítimo em momento anterior.',
'Resumo oral não substitui o acesso devido aos elementos pertinentes.',
'Acesso defensivo e publicidade geral têm pressupostos diferentes.',
'Cessar a necessidade do sigilo não decide o mérito nem elimina defesa.'
]);
add(244,'CPP, art. 19','Conclusão sobre função do inquérito repetida; aplicar destino dos autos em ação privada.',
'Em crime de ação privada, legitimado requer os autos do inquérito. A unidade nega porque entende que o art. 19 permite apenas aguardar iniciativa do ofendido no juízo, sem alternativa de entrega. No fluxo desse artigo:',[
'há previsão de entrega ao requerente, se pedir, mediante traslado, além da remessa ao juízo para aguardar a iniciativa cabível.',
'a entrega dispensa traslado e transfere ao requerente poder de decidir o arquivamento estatal do procedimento.',
'os autos devem ser retidos indefinidamente na polícia até que ela ofereça a queixa em nome do legitimado.',
'o pedido de entrega converte a ação em pública e torna desnecessária iniciativa do ofendido.',
'a remessa ao juízo impede o ofendido de intentar a ação privada, que passa a depender de denúncia ministerial.'
],'O art. 19 prevê remessa ao juízo competente para aguardar iniciativa do ofendido ou representante, ou entrega ao requerente, se pedir, mediante traslado. A alternativa não modifica titularidade nem confere poder de arquivamento policial ou de oferecimento de queixa pela autoridade em substituição ao legitimado.',[
'O traslado integra a previsão, sem atribuição do poder afirmado.',
'A autoridade policial não assume a iniciativa privada da queixa.',
'O pedido não altera a natureza legal da ação.',
'A remessa serve a aguardar a iniciativa privada, não a suprimi-la.'
]);
add(245,'CPP, art. 157, § 3º','Licitude resumida por fórmula; distinguir desentranhamento e inutilização após preclusão.',
'Prova é declarada inadmissível e determina-se seu desentranhamento. Antes de precluir a decisão, servidor decide inutilizá-la por conta própria e impede acompanhamento pelas partes. Pelo § 3º do art. 157:',[
'a inutilização depende de decisão judicial após a preclusão do desentranhamento, facultado às partes acompanhar o incidente.',
'o desentranhamento autoriza inutilização administrativa imediata, sem aguardar a estabilidade da decisão.',
'a assinatura do servidor substitui decisão judicial porque a declaração inicial já encerra cada questão sobre destinação.',
'a presença das partes é proibida, pois o material inadmissível não pode ser objeto de incidente processual.',
'a inutilização fica a critério exclusivo de quem produziu a prova, independentemente da decisão do processo.'
],'O § 3º situa a inutilização depois de preclusa a decisão de desentranhamento e exige decisão judicial, facultando acompanhamento das partes. Desentranhar e inutilizar não são atos administrativos intercambiáveis. A inadmissibilidade não elimina os requisitos de destinação do próprio material excluído.',[
'A sequência legal não autoriza destruição administrativa antecipada.',
'O servidor não substitui o ato judicial específico.',
'O texto faculta acompanhamento do incidente.',
'A destinação não é delegada livremente ao produtor da prova.'
]);
add(246,'CPP, art. 18; STJ, RHC 41.933/SP','Novidade de prova abstrata; examinar novo conteúdo de testemunha anteriormente ouvida.',
'Após arquivamento por insuficiência, testemunha antes ouvida revela fatos relevantes que omitira por ameaça. Há dados verificáveis que podem alterar o quadro anterior. A equipe rejeita até novas pesquisas porque o nome da testemunha já constava dos autos. A análise correta é:',[
'o conhecimento anterior da pessoa não exclui novidade substancial do conteúdo, que deve ser examinado quanto à relevância e consistência.',
'as informações de pessoa antes identificada ficam excluídas do conceito de novidade, ainda que revelem fatos desconhecidos.',
'cada retificação posterior prova automaticamente o crime, dispensando verificar a ameaça e os novos dados.',
'o depoimento anterior torna a testemunha juridicamente incapaz de fornecer informações em novas pesquisas.',
'a autoridade pode presumir que o conteúdo novo é verdadeiro apenas porque foi prestado após o arquivamento.'
],'A novidade não se resume à identidade da fonte. A jurisprudência admite examinar conteúdo substancialmente inovador de pessoa já ouvida, como alteração contextualizada por ameaça, se pertinente aos motivos do arquivamento. Isso não valida automaticamente a nova versão nem dispensa buscar sua consistência por diligências lícitas.',[
'A mesma fonte pode revelar fatos antes desconhecidos relevantes.',
'Retificar não equivale a demonstrar automaticamente a imputação.',
'A atuação anterior não cria essa incapacidade jurídica.',
'A posterioridade temporal não assegura veracidade.'
]);
add(247,'CPP, art. 28, § 1º, conforme aplicação do STF','Arquivamento sem fluxo preciso; distinguir início do prazo de revisão e destinatário competente.',
'Vítima recebe comunicação regular do arquivamento e, vinte dias depois, manifesta discordância. O órgão recusa porque conta os trinta dias da data anterior da manifestação ministerial, não da comunicação à vítima. Pelo § 1º:',[
'o prazo para submeter a matéria à revisão ministerial conta-se da comunicação, não sendo substituído pela data interna anterior.',
'o prazo conta-se da instauração do inquérito, independentemente de quando a vítima foi cientificada do arquivamento.',
'a revisão só pode ser provocada pela autoridade policial, não pela vítima comunicada.',
'o prazo da vítima começa no relatório policial, que equivale para esse efeito à manifestação de arquivamento.',
'a discordância deve ser decidida pelo chefe de Polícia como recurso contra indeferimento de abertura.'
],'O § 1º prevê provocação da revisão pela vítima ou representante legal em trinta dias do recebimento da comunicação. A data de ato interno anterior não antecipa esse termo. Trata-se de revisão da manifestação de arquivamento na instância ministerial competente, distinta do recurso do art. 5º, § 2º.',[
'Instauração não é o marco previsto para essa revisão.',
'O dispositivo contempla iniciativa da vítima ou representante.',
'Relatório policial não inicia esse prazo de comunicação do arquivamento.',
'O recurso ao chefe de Polícia possui objeto e regime diferentes.'
]);
add(248,'CPP, art. 239; Lei 12.830/2013, art. 2º, § 6º','Indícios com mera advertência sobre culpa; exigir base conhecida e provada da inferência.',
'Relatório chama de indício a afirmação de que o suspeito esteve no local, mas nenhum elemento a demonstra: ela é apenas a hipótese que a investigação queria testar. Depois usa essa mesma afirmação para inferir participação. No art. 239:',[
'a inferência indiciária deve partir de circunstância conhecida e provada, não transformar a hipótese não demonstrada em sua própria confirmação.',
'a repetição da hipótese no relatório basta para convertê-la em circunstância provada.',
'o uso da palavra indício dispensa demonstrar a premissa da inferência, desde que o crime seja grave.',
'a circunstância precisa ser confirmada por confissão antes de poder integrar raciocínio indiciário.',
'cada hipótese de investigação tem o mesmo valor de indício demonstrado enquanto não for afastada pela defesa.'
],'O art. 239 exige circunstância conhecida e provada, relacionada ao fato, da qual a indução permita concluir outra. A hipótese serve a orientar verificação, mas não se confirma por ser repetida como premissa. A necessidade de demonstrar essa circunstância não significa exigir confissão ou prova direta de cada conclusão possível.',[
'A redação do relatório não prova o fato que ele afirma.',
'A denominação e a gravidade não substituem demonstração da premissa.',
'Confissão não é requisito universal para raciocínio indiciário.',
'A defesa não recebe o ônus de invalidar hipóteses tratadas como provadas sem suporte.'
]);
add(249,'CPP, art. 174, II–IV; CF, art. 5º, LXIII; STF, HC 77.135/SP','Restrição de direitos em fórmula genérica; aplicar não autoincriminação a fornecimento ativo de padrões gráficos.',
'Investigado se recusa a escrever texto ditado para produzir padrões gráficos contra si. A autoridade pretende constrangê-lo a executar o ato, invocando a literalidade do art. 174, IV. À luz da garantia constitucional:',[
'a previsão deve ser lida sem compelir colaboração ativa autoincriminadora, podendo-se buscar padrões preexistentes por meios lícitos.',
'a previsão infraconstitucional afasta a garantia e torna obrigatória a escrita de próprio punho sob coerção.',
'a recusa equivale a reconhecimento da autoria do documento questionado, dispensando o confronto técnico.',
'a garantia impede até examinar documento preexistente licitamente obtido, tornando inviável cada perícia grafotécnica.',
'o fornecimento ativo só deixa de ser obrigatório depois da denúncia, não protegendo pessoa investigada.'
],'O STF reconhece que o investigado não é obrigado a fornecer de próprio punho material gráfico para prova contra si. Isso não torna imunes ao exame padrões preexistentes obtidos licitamente, nem transforma a recusa em reconhecimento de autoria. O caso trata de colaboração ativa exigida, não de identidade de cada meio de obtenção.',[
'A interpretação constitucional não permite afastar a garantia pela literalidade isolada.',
'Exercer a garantia não autentica o documento contestado.',
'A proteção contra compulsão ativa não impede cada uso de padrão preexistente lícito.',
'A garantia também protege na investigação.'
]);
add(250,'CPP, art. 22','Síntese ampla repetia legalidade; aplicar diligência entre circunscrições na mesma comarca.',
'Em comarca com mais de uma circunscrição policial, delegado investiga fato de sua atribuição e precisa ordenar diligência em outra circunscrição da mesma comarca. O setor exige precatória em cada caso só por cruzar o limite policial interno. O art. 22:',[
'permite a diligência nas condições descritas independentemente de precatória ou requisição, sem equiparar essa hipótese a atuação irrestrita fora da comarca.',
'proíbe ordenar diligência em outra circunscrição da mesma comarca, ainda que relacionada ao inquérito que preside.',
'exige precatória porque circunscrição policial e comarca correspondem a territórios judiciais distintos por definição.',
'permite a diligência somente se a vítima assumir formalmente a atribuição da autoridade da outra circunscrição.',
'dispensa os limites territoriais em cada comarca do país, pois a regra interna torna universal a atribuição do delegado.'
],'O art. 22 trata do Distrito Federal e de comarcas com mais de uma circunscrição policial, autorizando diligências em outra no inquérito a cargo da autoridade sem precatória ou requisição. A regra não deve ser ampliada para afirmar competência territorial irrestrita nem confundida com existência de outra comarca.',[
'O dispositivo prevê justamente essa atuação no âmbito delimitado.',
'O limite policial interno não constitui por si outra comarca.',
'A vítima não assume ou transfere a atribuição policial por declaração.',
'A dispensa específica não elimina cada limite de atuação territorial.'
]);
add(251,'CPP, art. 155','Valoração exclusiva repetia item 38; distinguir vedação de exclusividade e proibição de uso conjunto.',
'Sentença examina prova produzida sob contraditório judicial e também declarações do inquérito que se mostram compatíveis com ela. A defesa invoca o art. 155 para exigir desconsideração de cada declaração investigativa, mesmo sem fundamentação exclusiva nelas. A regra:',[
'não proíbe por si consideração conjunta; veda fundamentação exclusivamente investigativa fora das ressalvas, exigindo valorar efetivamente a prova judicial.',
'exclui cada elemento do inquérito em juízo, ainda que usado em conjunto com prova judicial independente.',
'permite exclusividade investigativa se a sentença mencionar formalmente que houve audiência, mesmo sem apoio produzido nela.',
'transforma o relatório policial em prova judicial apenas pela remessa ao juiz, dispensando contraditório.',
'atribui primazia automática às declarações anteriores em caso de conflito com a prova judicial.'
],'O art. 155 veda exclusividade dos elementos informativos na fundamentação e ressalva provas cautelares, não repetíveis e antecipadas. Não os declara inexistentes nem proíbe consideração em conjunto com prova judicial efetiva. O caso fixa esta última, sem autorizar referência meramente formal à audiência como cura da exclusividade.',[
'A vedação não é de inexistência ou exclusão geral de cada informação.',
'Menção formal à audiência não substitui apoio judicial efetivo.',
'Juntada ou remessa não altera automaticamente a natureza do ato.',
'O dispositivo não cria preferência automática pela versão investigativa.'
]);
add(252,'CPP, arts. 155 e 3º-B, VII; CF, art. 5º, LV','Cautelar confundida com antecipação em definição; distinguir postergação e eliminação de contraditório.',
'Medida probatória cautelar regularmente autorizada e executada preserva elemento em risco. A decisão prevê controle defensivo posterior. A acusação sustenta que o adiamento do contraditório impede a defesa de discutir depois a forma de obtenção. A premissa:',[
'confunde postergação com supressão; a urgência não torna a obtenção e os resultados imunes ao controle defensivo cabível.',
'é correta porque cada prova cautelar, ao ser preservada, passa a ter valor vinculante para o julgador.',
'é correta se a autorização judicial tiver usado a palavra urgente, suficiente para afastar questionamento posterior.',
'converte a medida em prova ilícita apenas por ter havido contraditório posterior em vez de simultâneo.',
'torna dispensável conservar os registros da execução, porque o controle só poderia ter ocorrido antes da medida.'
],'A urgência pode justificar o momento próprio do contraditório conforme o regime da medida. Não transforma prova cautelar em prova imune, vinculante ou dispensada de documentação. A hipótese informa regularidade do procedimento, sem declarar que cada modalidade cautelar admite o mesmo rito ou prescinde de requisitos específicos.',[
'A natureza cautelar não cria vinculação judicial ao resultado.',
'O rótulo urgente não elimina controle posterior.',
'Contraditório diferido previsto no regime aplicável não significa ilicitude por si.',
'Os registros são relevantes precisamente para viabilizar o controle posterior.'
]);
add(253,'CPP, arts. 155, 158-A e 169','Irrepetibilidade apenas definida; distinguir reexame da amostra e reprodução do contexto original.',
'Antes de chuva, perito registra posição e relação dos vestígios e coleta material conservável. Depois da alteração do cenário, o laboratório pode repetir análise da amostra, mas não refazer as observações do local tal como encontrado. A possibilidade de reanalisar:',[
'não torna repetível cada aspecto do exame original; o registro contextual preservado pode ter regime distinto da análise material reproduzível.',
'faz do cenário original uma condição reproduzível, pois o material guardado conteria por si cada informação espacial.',
'elimina o valor da documentação do local por ela ter sido produzida antes da fase judicial.',
'dispensa a defesa de conhecer os registros contextuais, porque apenas a repetição laboratorial pode ser discutida.',
'obriga considerar o conjunto probatório irrepetível, inclusive uma análise que possa ser refeita nas mesmas condições sobre amostra preservada.'
],'A repetibilidade depende do aspecto examinado, não apenas do nome do procedimento. Material conservado pode admitir reanálise, enquanto posições e relações do local antes da chuva não podem ser novamente observadas naquele estado. Essa distinção reforça a importância de documentação contextual e controle posterior de seu alcance.',[
'A amostra não incorpora automaticamente cada relação espacial do cenário.',
'O art. 155 ressalva o regime das provas não repetíveis.',
'O registro contextual também é elemento sujeito a conhecimento e debate.',
'A limitação de um aspecto não torna irrepetíveis os que efetivamente podem ser reproduzidos.'
]);
add(254,'CPP, art. 157, caput e § 1º','Prova ilícita em máxima abstrata; delimitar exclusão e demais provas sem nexo de derivação.',
'No mesmo processo há elemento ilícito e prova judicial com origem autônoma documentada, sem nexo causal com ele. A parte pede excluir cada prova do feito apenas pela coexistência no volume. O art. 157:',[
'exige excluir o ilícito e examinar a derivação, sem contaminar automaticamente prova cuja autonomia causal esteja demonstrada.',
'impõe excluir cada elemento do processo porque a contaminação decorre de estar no mesmo volume documental.',
'permite manter o ilícito quando também houver prova válida, pois esta convalida a obtenção anterior.',
'faz da gravidade do crime critério suficiente para dispensar o exame do nexo causal.',
'obriga presumir fonte independente apenas porque o segundo documento tem numeração diferente do primeiro.'
],'A inadmissibilidade alcança o ilícito e, nas condições legais, seus derivados. A relação causal e as exceções importam: coexistir no mesmo volume não demonstra derivação, enquanto origem autônoma não convalida a prova ilícita. O enunciado fixa autonomia documentada, não mera declaração de independência por protocolo separado.',[
'Proximidade documental não é nexo causal.',
'A prova válida não torna lícito outro meio de obtenção.',
'Gravidade abstrata não substitui o controle da origem.',
'Numeração é dado formal, não demonstração de autonomia causal.'
]);
add(255,'CPP, art. 158','Indispensabilidade repetia confissão; testar admissibilidade de exame pericial indireto baseado em registros idôneos.',
'Vítima não pode mais ser examinada diretamente, mas registros contemporâneos identificados permitem exame pericial indireto da materialidade. A defesa o considera juridicamente impossível apenas por faltar observação atual da pessoa. No art. 158:',[
'o exame pode ser direto ou indireto; a impossibilidade de observação atual não invalida por si a perícia indireta fundada em base idônea.',
'o exame de corpo de delito só existe com presença física atual da vítima, sendo documental cada resultado sobre registros anteriores.',
'a ausência atual torna a confissão substituto legal obrigatório de exame, mesmo havendo registros tecnicamente utilizáveis.',
'o exame indireto dispensa especialista e laudo, bastando chamar os documentos de perícia na sentença.',
'a idoneidade da base só precisa ser considerada se o resultado favorecer a defesa, não na conclusão acusatória.'
],'O art. 158 admite exame direto ou indireto. A via indireta continua sendo exame técnico de base adequada e sujeito a controle; não equivale a simplesmente renomear documento ou confissão. A hipótese informa registros identificados aptos à análise, sem presumir suficiência de cada papel para cada conclusão.',[
'A modalidade indireta não exige a observação física atual descrita como exclusiva.',
'A confissão não supre o exame na forma do art. 158.',
'A perícia indireta não elimina conhecimento especializado e formalização do exame.',
'O controle de base e método independe da parte favorecida.'
]);
add(256,'CPP, art. 167','Desaparecimento repetido sem condição nova; distinguir causa natural e remoção deliberada do vestígio.',
'Vestígios desapareceram por remoção deliberada antes de qualquer exame, tornando-o impossível. Há testemunhas que os observaram. A parte afirma que o art. 167 só admite suprimento se a perda tiver causa natural. A restrição:',[
'não está no dispositivo, que admite prova testemunhal supletiva diante do desaparecimento e impossibilidade do exame, sem assegurar suficiência automática dos relatos.',
'é correta porque a ação humana exclui a possibilidade de demonstrar materialidade por outro meio nas condições do art. 167.',
'é correta se o responsável pela remoção não confessar, pois a confissão é requisito do suprimento testemunhal.',
'é incorreta porque cada testemunha se torna perito oficial ao relatar o vestígio desaparecido.',
'é correta porque a impossibilidade do exame extingue automaticamente a punibilidade pelo fato investigado.'
],'O art. 167 não restringe desaparecimento a causa natural. A hipótese fixa perda do vestígio e impossibilidade do exame, permitindo avaliar suprimento testemunhal nos termos legais. Isso não garante a veracidade dos relatos nem resolve automaticamente a materialidade, e não converte testemunhas em peritos.',[
'O dispositivo não estabelece essa exclusão pela causa humana da perda.',
'Confissão não é requisito do suprimento previsto.',
'Relatar observação não atribui investidura técnica oficial.',
'Impossibilidade probatória não é causa automática de extinção da punibilidade.'
]);
add(257,'CPP, art. 159, caput','Perito oficial apenas definido; aplicar diploma exigido sem substituição por experiência.',
'Unidade pretende atribuir atuação como perito oficial a servidor sem diploma de curso superior, invocando experiência prática e a assinatura de superior hierárquico no encaminhamento. No requisito do caput do art. 159:',[
'a experiência e a assinatura do encaminhamento não substituem o diploma superior exigido para o perito oficial que realiza o exame.',
'a experiência substitui o diploma se o servidor já tiver auxiliado outros exames, independentemente de investidura e qualificação legal.',
'a assinatura do superior transfere automaticamente seu diploma ao executor que analisou a amostra.',
'a exigência de curso superior alcança apenas os assistentes das partes, não o perito oficial.',
'o diploma só é necessário se houver divergência técnica, ficando dispensado em exame sem impugnação.'
],'O caput exige perito oficial portador de diploma superior. Experiência pode ser relevante, mas não elimina o requisito expresso, e encaminhar um laudo não transfere ao executor a qualificação de terceiro. A questão examina esse requisito sem afirmar que o diploma, isoladamente, produza investidura oficial ou habilitação para cada especialidade.',[
'Auxílio anterior não elimina o requisito legal.',
'Qualificação acadêmica é pessoal, não transferida por assinatura.',
'O caput menciona precisamente o perito oficial.',
'O requisito não depende de haver impugnação posterior.'
]);
add(258,'CPP, art. 159, § 1º','Correção normativa: redação antiga tornava habilitação técnica mera preferência, contrariando a exigência vigente.',
'Na falta de perito oficial, consideram-se pessoas idôneas com diploma superior. Uma possui diploma da área específica, mas não aptidão técnica para o exame; duas outras possuem diploma de áreas diferentes e habilitação técnica relacionada comprovada. O § 1º exige:',[
'duas pessoas idôneas com diploma superior e habilitação técnica relacionada; a preferência pela área específica do diploma não dispensa a aptidão para o exame.',
'duas pessoas com diploma da área específica, ainda que nenhuma tenha habilitação técnica relacionada ao exame.',
'apenas uma pessoa se seu diploma for da área específica, porque a preferência elimina a exigência de dupla.',
'duas pessoas idôneas, sendo o diploma superior e a habilitação técnica requisitos facultativos na ausência de oficial.',
'duas pessoas com diploma superior, dispensada a relação técnica se uma parte declarar concordância com a escolha.'
],'A redação vigente exige duas pessoas idôneas, diplomadas em nível superior, preferencialmente na área específica, dentre as que possuam habilitação técnica relacionada à natureza do exame. A preferência refere-se à área do diploma, não à existência de aptidão técnica. O diploma mais próximo, por si, não supre a falta desta.',[
'A área do diploma não compensa a falta da habilitação relacionada.',
'A preferência de área não elimina o número legal de pessoas.',
'Os requisitos não se tornam facultativos por faltar perito oficial.',
'A concordância da parte não substitui aptidão técnica exigida.'
]);
add(259,'CPP, art. 159, § 4º','Assistente com função genérica repetia vários itens; cobrar intimação da admissão judicial.',
'Juiz admite assistente técnico após concluídos exames e laudo oficial, mas dispensa intimar as partes porque a indicação veio de uma delas e já consta do processo. No § 4º:',[
'a admissão deve ser comunicada às partes na forma prevista, não se confundindo a indicação unilateral com a intimação da decisão.',
'a indicação torna automática a admissão e elimina necessidade de decisão ou de sua comunicação.',
'a intimação deve ocorrer apenas se o parecer futuro contrariar o laudo oficial.',
'a comunicação é dispensada quando os exames já terminaram, pois o contraditório técnico cessa com o laudo.',
'a parte contrária deve autorizar a admissão antes de o juiz poder proferir decisão sobre o assistente.'
],'O § 4º prevê atuação após admissão judicial e conclusão dos exames e laudo, sendo as partes intimadas da decisão. O fato de a indicação já constar dos autos não equivale à comunicação do ato que a admite. Não se exige anuência da parte contrária nem se elimina o debate técnico depois do laudo.',[
'Indicação e admissão judicial são atos distintos.',
'O dever não depende do conteúdo futuro do parecer.',
'O laudo não encerra por si a assistência e o contraditório técnicos.',
'A decisão de admissão não depende dessa autorização adversa.'
]);
add(260,'CPP, art. 176','Quesitos como boa prática genérica; aplicar marco de apresentação no exame inicial.',
'Antes do ato de exame inicial, a defesa formula quesitos pertinentes. A unidade os recusa apenas porque não acompanharam a portaria que determinou a perícia, sem outra regra específica que imponha prazo anterior. Pelo art. 176:',[
'a formulação pode ocorrer até o ato da diligência, não estando preclusa só por ser posterior à portaria.',
'os quesitos só podem constar da portaria inicial, ainda que o ato pericial não tenha começado.',
'a defesa só pode formular quesitos depois de concluído o laudo, vedada sua apresentação antes do exame.',
'cada quesito exige que seu autor escolha o perito nomeado, pois a legitimidade depende dessa nomeação.',
'o art. 176 se aplica apenas ao juiz, excluindo expressamente as partes da formulação.'
],'O art. 176 permite à autoridade e às partes formular quesitos até o ato da diligência. O caso informa apresentação antes do exame inicial e afasta prazo especial anterior. Não trata da antecedência específica para oitiva de peritos em audiência no art. 159, § 5º, I, nem admite impor conclusão ao examinador.',[
'A portaria não é o marco exclusivo previsto no artigo.',
'A participação por quesitos pode anteceder a elaboração do laudo.',
'Formular quesitos não depende de poder nomear perito.',
'O texto contempla também as partes.'
]);
add(261,'CPP, art. 160','Laudo genérico repetia ausência de método; distinguir resposta técnica e modelo gráfico sem exigência específica.',
'Laudo descreve minuciosamente o material e responde de modo identificável aos quesitos em texto contínuo. Sem apontar omissão ou exigência específica de formato, a parte alega invalidade apenas por não haver reprodução literal de cada pergunta em seção numerada. O art. 160:',[
'exige descrição e respostas, não impondo por si o modelo gráfico invocado quando o conteúdo necessário está efetivamente identificável.',
'torna a numeração em seções requisito textual de validade, mesmo com respostas completas e claras.',
'dispensa responder aos quesitos se a descrição for minuciosa, porque os dois deveres são alternativos.',
'exige que o laudo tenha a estrutura escolhida pela parte que pediu a perícia, independentemente de outra regra.',
'permite suprir ausência de respostas apenas com assinatura do diretor da repartição, sem esclarecimento técnico.'
],'O art. 160 exige descrever minuciosamente o examinado e responder aos quesitos. Não estabelece nesse texto o formato de seções alegado. A hipótese fixa conteúdo identificável e ausência de outra exigência específica; isso não legitima laudo obscuro ou incompleto nem torna os deveres de descrição e resposta substitutivos.',[
'O modelo gráfico proposto não consta como condição autônoma do artigo.',
'Os deveres são cumulativos.',
'A parte não impõe unilateralmente esse requisito de estrutura.',
'Assinatura administrativa não produz a resposta técnica faltante.'
]);
// Comparação com o item 56: mudar o objetivo principal de 258 para a condição de falta do oficial.
{
const r=rows.find(r=>r.n===258);
r.finding='Correção normativa da preferência indevida de habilitação técnica; para não repetir 56, o novo caso testa o pressuposto de falta de oficial, mantendo na explicação os requisitos cumulativos corretos.';
r.stem='Há perito oficial disponível e habilitado para o exame. As partes preferem duas pessoas não oficiais, idôneas e tecnicamente qualificadas, e a autoridade quer aplicar o § 1º do art. 159 apenas por essa preferência. O regime supletivo:';
r.options=['pressupõe falta de perito oficial, não se justificando sua aplicação apenas pela preferência das partes na situação descrita.','pode substituir a perícia oficial por escolha das partes mesmo com oficial disponível e habilitado, pois o diploma superior basta para tornar os regimes intercambiáveis.','depende apenas de serem duas pessoas, tornando desnecessário verificar disponibilidade de oficial e aptidão técnica relacionada.','permite que uma única pessoa não oficial substitua o oficial disponível se seu diploma for da área específica do exame.','atribui às partes poder de nomear os peritos não oficiais, dispensando a autoridade de apreciar os requisitos da atuação.'];
r.explanation='O caput estabelece a atuação de perito oficial; o § 1º disciplina a falta dele, não mera preferência das partes por outros profissionais. Na hipótese supletiva, são exigidas duas pessoas idôneas, com diploma superior e habilitação técnica relacionada. A preferência refere-se à área específica do diploma, sem tornar a aptidão técnica facultativa.';
r.reasons=['A qualificação não torna livre a substituição do regime quando falta seu pressuposto.','Número de pessoas não elimina o pressuposto nem os demais requisitos.','A área do diploma não autoriza substituição individual nesse regime.','A indicação de assistente é distinta da nomeação dos examinadores.'];
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
const expected=plan.lots.find(l=>l.lot===4).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-processual-penal').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'processual-penal-ajustes-20261212-l4'},decision:'rewrite_after_individual_reading',finding:r.finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Distribuição não atingida');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8906.htm',
'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12830.htm',
'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1230',
'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=2731',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?num_registro=202401466916',
'https://www.stj.jus.br/websecstj/cgi/revista/REJ.cgi/ATC?CodOrgaoJgdr=&SeqCgrmaSessao=&dt=20150619&formato=PDF&nreg=201303551172&salvar=false&seq=48591332&tipo=91',
'https://portal.stf.jus.br/jurisprudencia/obterInteiroTeor.asp?classe=HC&numero=77135'
];
fs.writeFileSync('dist/assets/processual-penal-ajustes-lote4.js','// Lote 4: 50 revisões por decisão individual.\nexport const processualPenalAjustesLote4 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_4_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,audited:50,rewritten:50,method:'Leitura integral dos 50 originais; decisão individual e resolução com referência normativa e justificativas específicas para os quatro distratores. Consulta ao CPP vigente, Constituição e jurisprudência do STF e do STJ pertinente. Comparação textual com o restante da matéria seguida de leitura dirigida.',sources,scope:'Quarto lote dos 239 candidatos. Preserva IDs, números, temas e áreas. Inquérito, acesso defensivo, arquivamento, obtenção e valoração da prova, qualificações periciais e quesitos.',limits:'Lote parcial. Restam 39 candidatos e 61 provisórios, não automaticamente 100 erros. Não certifica dificuldade uniforme ou calibração psicométrica. Publicação exige conferência própria.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
