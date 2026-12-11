import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='d0043df',temp='dist/assets/.administrativo-l1-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(1,'Doutrina administrativa; Lei 9.784/1999, art. 1º, § 2º','O sujeito da frase anterior era ambíguo e o quinto distrator não respondia ao comando.',
'Um estudo usa Administração Pública para designar, primeiro, o conjunto de órgãos, entidades e agentes que atuam administrativamente; depois, a própria atividade de fiscalização e fomento, sem referência a quem a exerce. Os sentidos são, respectivamente:',[
'subjetivo e objetivo, distinguindo a estrutura executora da atividade administrativa.',
'objetivo e subjetivo, pois a estrutura se confunde com a função e a atividade identifica o agente.',
'subjetivo em ambos, pois a atividade de fiscalização só pode ser definida pelo nome do órgão.',
'objetivo em ambos, pois a presença de agentes não integra o conceito de Administração em sentido orgânico.',
'político e jurisdicional, pois organizar agentes e fiscalizar correspondem a essas duas funções estatais.'
], 'O sentido subjetivo, orgânico ou formal identifica quem exerce a atividade administrativa. O objetivo, material ou funcional recai sobre a atividade. O comando distingue expressamente o conjunto de sujeitos da fiscalização e do fomento, evitando inferir o sentido apenas do sujeito gramatical de uma frase.',[
'Inverte estrutura e atividade, que estão delimitadas no comando.',
'A atividade pode ser conceituada em sentido objetivo sem indicar o órgão.',
'Agentes e entidades integram a acepção subjetiva, não a atividade em si.',
'Ambos os recortes são administrativos; não foram descritas funções política e jurisdicional.'
]);
add(120,'CF, art. 37, II e V','As cinco opções anteriores atendiam ao comando não afasta; substituir por alcance constitucional dos cargos.',
'Lei cria cargos em comissão para executar de forma permanente rotinas de protocolo e digitação, sem atribuições de direção, chefia ou assessoramento. O gestor sustenta que a livre nomeação basta para dispensar concurso nessas tarefas. A tese:',[
'não se sustenta, pois a exceção de livre nomeação não dispensa a destinação constitucional das atribuições.',
'sustenta-se porque a denominação cargo em comissão permite afastar a natureza das atividades previstas.',
'sustenta-se desde que a remuneração seja inferior à dos efetivos, critério que define a exceção ao concurso.',
'não se sustenta apenas por falta de prazo de nomeação, pois essas rotinas são próprias de cargo comissionado temporário.',
'sustenta-se se a escolha for motivada, pois a fundamentação transforma tarefa operacional em assessoramento.'
], 'O art. 37, V, reserva cargos em comissão e funções de confiança a direção, chefia e assessoramento. Livre nomeação não autoriza usar a exceção para rotinas burocráticas permanentes sem essa natureza. Nome do cargo, remuneração e motivação da escolha não alteram as atribuições reais fixadas.',[
'Denominação legal não supera a limitação constitucional material.',
'O valor da remuneração não define a exceção ao concurso.',
'Fixar prazo não converte tarefas operacionais em direção, chefia ou assessoramento.',
'Motivação não transforma a natureza objetiva das atribuições.'
]);
add(190,'CF, art. 5º, XXXV','Todas as opções anteriores eram compatíveis com não impede; delimitar exigência de esgotamento.',
'Interessado já tem decisão administrativa que restringe seu direito. Há recurso facultativo ainda não julgado, sem regra especial de prévio esgotamento. Ele pretende questionar judicialmente a legalidade da restrição. A pendência do recurso:',[
'não impede, por si, o acesso ao Judiciário para tutela da lesão ou ameaça ao direito.',
'impede o acesso até a última instância administrativa, mesmo sem exigência legal especial.',
'impede o controle de legalidade, mas permite que o juiz substitua desde logo a conveniência administrativa.',
'converte a decisão em coisa julgada judicial, restando ao interessado apenas pedir reconsideração.',
'exige renúncia ao direito material para ajuizar a ação, preservando apenas a pretensão indenizatória.'
], 'O art. 5º, XXXV, assegura tutela judicial de lesão ou ameaça a direito. Na hipótese delimitada, não há obrigação de esgotar recurso administrativo facultativo. Isso não autoriza substituir escolhas legítimas de mérito: o pedido apresentado recai sobre a legalidade da restrição.',[
'Não há exigência geral de exaurimento da via administrativa.',
'Inverte o alcance do controle: a legalidade pode ser examinada, sem essa substituição de mérito.',
'Decisão administrativa não se converte em coisa julgada judicial.',
'Ajuizar a ação não exige a renúncia material indicada.'
]);
add(2,'CF, art. 37, caput; Lei 9.784/1999, art. 2º, parágrafo único, I','Distratores de arbitrariedade não disputavam a restrição criada por ato interno.',
'Instrução interna exige certidão nova para benefício cujos requisitos legais estão integralmente preenchidos. Não há autorização normativa para a exigência restritiva. Parecer invoca eficiência para defender seu indeferimento pela falta da certidão. Nesse recorte:',[
'a eficiência não supre a falta de fundamento jurídico para acrescentar requisito restritivo ao benefício.',
'a competência para executar a lei inclui poder para acrescentar requisito, ainda que a norma não o autorize.',
'a aprovação do parecer sana a exigência, pois manifestação técnica equivale à autorização legislativa ausente.',
'a publicação da instrução resolve a legalidade, pois publicidade substitui o fundamento normativo da restrição.',
'a presunção de legitimidade torna definitivo o requisito, impedindo sua revisão após aplicação ao interessado.'
], 'Eficiência orienta a atuação conforme a lei e o Direito, sem fornecer autorização autônoma para criar restrição. Na hipótese, falta base normativa para acrescentar a certidão. Competência executiva, parecer e publicidade não substituem esse fundamento; a presunção de legitimidade admite controle.',[
'Executar a lei não autoriza inovar restritivamente fora de seus limites.',
'O parecer não tem força para criar a autorização legislativa faltante.',
'Publicar o ato não corrige a ausência de fundamento jurídico.',
'A presunção é relativa e não impede revisão da exigência.'
]);
add(3,'CF, art. 37, § 1º','Troca de princípios distantes e opção genérica; aplicar vedação apesar de resultado útil.',
'Campanha oficial informa vacinação e apresenta ampla utilidade pública, mas associa o programa ao retrato e ao slogan pessoal do gestor. A defesa comprova aumento da procura pelo serviço. Esse resultado, quanto à promoção pessoal:',[
'não afasta a vedação constitucional, pois utilidade informativa não legitima o uso promocional da publicidade oficial.',
'afasta a vedação quando houver aumento de procura, pois o resultado útil substitui a impessoalidade da mensagem.',
'afasta a vedação se o retrato vier acompanhado do brasão, pois a identidade institucional absorve a promoção pessoal.',
'permite a promoção enquanto não começar o período eleitoral, pois a restrição constitucional só incide nesse intervalo.',
'permite a promoção se o gestor pagar parte da campanha, pois a contribuição particular retira seu caráter oficial.'
], 'O art. 37, § 1º, impõe caráter educativo, informativo ou de orientação social e veda elementos que caracterizem promoção pessoal. Utilidade da campanha não elimina essa limitação. A análise constitucional não se restringe ao período eleitoral nem é afastada por brasão ou custeio parcial.',[
'Resultado útil não substitui a impessoalidade constitucionalmente exigida.',
'Inserir brasão não neutraliza promoção pessoal já caracterizada.',
'A vedação constitucional não é limitada ao calendário eleitoral.',
'A contribuição do gestor não retira o caráter de campanha oficial.'
]);
add(4,'Lei 12.527/2011, art. 7º, § 2º','O item antigo opunha publicidade a sigilo absoluto, sem exigir solução para documento misto.',
'Pedido de acesso recai sobre relatório com dados públicos e pequeno trecho legalmente sigiloso, que pode ser separado sem comprometer a proteção. A autoridade propõe negar o documento inteiro por conter esse trecho. Segundo a LAI:',[
'deve ser assegurado acesso à parte não sigilosa por certidão, extrato ou cópia com ocultação do trecho protegido.',
'deve ser negado o documento inteiro, pois a presença de dado protegido comunica sigilo ao conteúdo público separável.',
'deve ser entregue o documento integral, pois o pedido de acesso elimina o fundamento do sigilo anterior.',
'deve ser exigida prova do interesse pessoal do requerente antes de considerar a separação dos trechos.',
'deve ser mantida a negativa até autorização judicial, pois a Administração não pode fornecer extratos por iniciativa própria.'
], 'O art. 7º, § 2º, garante acesso à parte não sigilosa quando o acesso integral é inviável, mediante ocultação ou extração adequada. O trecho protegido não torna secreto o restante separável. A Administração deve conciliar acesso e proteção, sem exigir justificativa pessoal como condição geral.',[
'O sigilo não se estende ao conteúdo público separável.',
'O requerimento não elimina a proteção jurídica do trecho sigiloso.',
'A LAI veda exigências relativas aos motivos do pedido de informação pública.',
'A própria lei autoriza as formas de acesso parcial, sem ordem judicial prévia.'
]);
add(5,'CF, art. 37, caput; Lei 9.784/1999, art. 2º','Definição de eficiência vinha acompanhada de alternativas de supressão irrestrita de direitos.',
'Unidade compara dois métodos legalmente admissíveis. O primeiro é mais barato, mas produz mais erros e retrabalho; o segundo usa mais recursos iniciais, com qualidade e resultado global superiores demonstrados. O princípio da eficiência exige:',[
'examinar custo, qualidade e resultados conjuntamente, sem tomar o menor gasto imediato como critério suficiente.',
'escolher o método de menor custo inicial, pois eficiência se mede pelo orçamento economizado antes do retrabalho.',
'afastar a análise de resultados, pois ambos são legais e a legalidade torna equivalente seu desempenho.',
'priorizar o método mais caro pela despesa, pois gasto maior constitui prova bastante de qualidade superior.',
'tratar a qualidade como critério privado, pois a eficiência administrativa recai apenas na quantidade de decisões.'
], 'Eficiência envolve qualidade, produtividade e emprego racional de recursos para os fins públicos. Não se reduz ao menor custo imediato nem presume que maior gasto seja melhor. A comparação indicada deve considerar resultado global, inclusive erros e retrabalho, mantendo os demais deveres jurídicos.',[
'Economia inicial pode ser desfeita por erro e retrabalho.',
'Legalidade não elimina a necessidade de avaliar o desempenho.',
'Maior despesa não é prova autônoma de eficiência.',
'Qualidade é dimensão da eficiência pública, não um critério exclusivo do setor privado.'
]);
add(6,'CF, art. 37, caput','Caso antigo permitia resposta por simples troca de nomes entre princípios e opção sem relação.',
'Servidor usa informação funcional ainda não acessível aos demais interessados para antecipar oportunidade a empresa familiar. A defesa demonstra que o preço oferecido por ela é vantajoso e que não houve pagamento ao servidor. Quanto à impessoalidade e à moralidade:',[
'preço vantajoso e ausência de pagamento não legitimam o favorecimento por uso da posição funcional.',
'o preço vantajoso afasta a violação, porque o benefício financeiro ao órgão substitui a igualdade de tratamento.',
'a falta de pagamento afasta a violação, pois esses princípios só limitam favorecimento mediante vantagem recebida.',
'o parentesco dispensa comparar o acesso à informação, porque o vínculo familiar é título preferencial de confiança.',
'a aprovação posterior da proposta sana o favorecimento, pois o resultado do procedimento convalida a finalidade privada.'
], 'Impessoalidade e moralidade limitam o emprego da função em favor de interesses particulares. Vantagem econômica da proposta e ausência de pagamento ao servidor não autorizam acesso privilegiado injustificado. A análise dos princípios não se confunde com a prova dos elementos de eventual crime ou improbidade.',[
'Benefício financeiro não substitui igualdade e finalidade pública.',
'Esses princípios não dependem de remuneração clandestina do agente.',
'Parentesco não é fundamento para acesso funcional privilegiado.',
'A aprovação final não sana o desvio de finalidade indicado.'
]);
add(7,'CF, art. 37, § 6º','Regra objetiva era contrastada com imunidade total e exigência de condenação penal.',
'Agente em serviço causa, por ação, dano a terceiro, com nexo causal comprovado. Não se identifica causa de exclusão do nexo, mas a vítima não consegue provar culpa pessoal do condutor da viatura. Para a responsabilidade da pessoa jurídica pública:',[
'a falta de prova dessa culpa não impede a reparação pelo regime objetivo, presentes os demais pressupostos.',
'a falta de prova dessa culpa impede a reparação, pois o regime objetivo apenas presume dolo do condutor.',
'a culpa deve ser apurada primeiro em ação regressiva, que constitui condição para a demanda da vítima.',
'o dano deve ser suportado pelo agente desde logo, pois a presença de condutor identificado exclui a pessoa jurídica.',
'a falta de prova de culpa prova culpa exclusiva da vítima, rompendo o nexo causal anteriormente demonstrado.'
], 'O art. 37, § 6º, estabelece responsabilidade objetiva da pessoa jurídica no recorte de atuação comissiva apresentado. Não se exige prova de culpa pessoal para a pretensão da vítima, mantidos dano, atuação funcional e nexo. Dolo ou culpa são relevantes para o regresso, sem criar responsabilidade sem nexo.',[
'O regime não é presunção de dolo: dispensa a culpa como pressuposto dessa pretensão.',
'O regresso não é condição para a reparação pleiteada pela vítima.',
'Identificação do agente não exclui a pessoa jurídica responsável.',
'Falta de prova de culpa do condutor não demonstra culpa exclusiva da vítima.'
]);
add(8,'Lei 8.112/1990, art. 126','Independência de instâncias era apenas enunciada com opções absolutas; aplicar exceção definida.',
'Servidor federal sofre sanção disciplinar pelos mesmos fatos de uma ação penal. A absolvição criminal transitada em julgado nega expressamente a existência do fato imputado. Para a responsabilidade administrativa fundada exclusivamente nesse fato:',[
'a absolvição repercute, pois o art. 126 afasta a responsabilidade quando negada a existência do fato ou sua autoria.',
'a absolvição não repercute, porque a independência entre instâncias impede efeitos administrativos de decisões criminais.',
'a absolvição produz apenas redução da sanção, preservando a responsabilidade administrativa pelo fato negado.',
'a absolvição só repercute se o juiz aplicar perdão judicial, hipótese que substitui a negativa da existência do fato.',
'a absolvição exige nova prova de inocência no órgão, pois a decisão definitiva não pode ser considerada administrativamente.'
], 'O art. 126 da Lei 8.112/1990 prevê repercussão da absolvição criminal que negue a existência do fato ou sua autoria. O caso delimita esse fundamento e a identidade factual. Não se deve estender a mesma consequência a toda absolvição, como a fundada apenas em insuficiência probatória.',[
'A independência tem a exceção expressa descrita na lei.',
'Não se preserva responsabilidade pelo mesmo fato cuja existência foi negada definitivamente.',
'Perdão judicial não é o fundamento previsto no art. 126.',
'A repercussão legal não depende de repetir prova de inocência no órgão.'
]);
add(9,'Lei 9.784/1999, art. 1º, § 2º; CF, art. 37, XIX','Identificação de lista de entidades com quinto distrator sem função pedagógica.',
'Ministério coordena política setorial; autarquia vinculada possui personalidade e competências próprias para executar parte dela. O parecer afirma que a vinculação faz a autarquia tornar-se órgão interno do Ministério. A conclusão é:',[
'incorreta, pois a vinculação e a supervisão legal não eliminam a personalidade da entidade da Administração indireta.',
'correta, pois a existência de política setorial comum transforma duas pessoas em uma estrutura despersonalizada.',
'correta, pois a personalidade autárquica só existe durante a criação, cessando quando começa a supervisão ministerial.',
'incorreta apenas se houver capital privado, pois é a participação de acionistas que assegura personalidade à autarquia.',
'correta se o Ministério aprovar seu orçamento, pois esse controle equivale à incorporação da entidade na Administração direta.'
], 'Autarquia é entidade com personalidade jurídica própria, integrante da Administração indireta. Vinculação e controles finalísticos previstos em lei não a reduzem a órgão ministerial nem implicam hierarquia geral. Coordenação da política pública deve respeitar as competências de cada pessoa.',[
'Finalidade setorial comum não extingue personalidades jurídicas distintas.',
'A supervisão não é causa de desaparecimento da personalidade autárquica.',
'Autarquia não tem personalidade por participação acionária privada.',
'Controle orçamentário não equivale à incorporação na pessoa da União.'
]);
add(10,'CF, art. 37, XIX','Descrição de pessoa pública era respondida por rótulo entre figuras incompatíveis.',
'Projeto pretende instituir autarquia federal. A minuta prevê que lei apenas autorize sua criação, deixando a um decreto posterior a constituição da pessoa jurídica de direito público. Quanto ao modelo constitucional para autarquias:',[
'a própria lei específica deve criar a autarquia; a simples autorização seguida de criação por decreto não satisfaz esse modelo.',
'a autorização legal é suficiente, pois o decreto cria a personalidade pública segundo o mesmo regime das empresas públicas.',
'a criação pode ser contratual após a autorização, pois a natureza pública decorre apenas da atividade exercida.',
'a lei específica é dispensável se o decreto atribuir patrimônio próprio e submeter a entidade à supervisão ministerial.',
'a personalidade deve surgir do registro empresarial, pois a lei apenas define os objetivos da autarquia federal.'
], 'O art. 37, XIX, distingue criar autarquia por lei específica de autorizar a instituição de outras entidades. Decreto pode regulamentar aspectos de organização nos limites jurídicos, mas não substitui a lei na criação da pessoa autárquica. Patrimônio, supervisão ou registro empresarial não suprem essa exigência.',[
'Confunde o regime de criação autárquica com o de instituição autorizada.',
'Contrato não substitui a criação da pessoa pública por lei.',
'Patrimônio e supervisão não dispensam a lei específica.',
'O registro empresarial não é constitutivo da autarquia.'
]);
add(11,'Lei 13.303/2016, art. 3º e parágrafo único','Capital integralmente público era cobrado sem explorar participação de outras entidades públicas.',
'União detém a maioria do capital votante de empresa estatal; o restante pertence a autarquia e a outra entidade da Administração indireta. O capital é integralmente público. A defesa da classificação como empresa pública, quanto a essa composição:',[
'é compatível com a lei, observada a maioria votante do ente político e as participações públicas admitidas.',
'é incompatível porque empresa pública exige que o ente político seja o único titular de todas as ações.',
'é incompatível porque participação de autarquia transforma a sociedade em pessoa jurídica de direito público.',
'impõe sociedade de economia mista, pois a presença de mais de um titular equivale a capital privado.',
'depende da adoção da forma de sociedade anônima, pois ela é obrigatória para empresa pública com vários titulares.'
], 'O art. 3º da Lei 13.303/2016 define empresa pública com capital integralmente público. Seu parágrafo único admite participação de outras pessoas públicas e entidades da Administração indireta, mantida a maioria votante do ente político. Pluralidade de titulares públicos não é capital privado nem altera a personalidade privada da empresa.',[
'A lei admite a pluralidade pública nas condições indicadas.',
'O acionista público não converte a sociedade em autarquia.',
'Pluralidade de titulares não significa mistura de capital público e privado.',
'A forma de sociedade anônima não é imposta à empresa pública por esse motivo.'
]);
add(12,'Organização administrativa; CF, art. 37, XIX; Lei 9.784/1999, art. 1º','Descentralização era identificada sem discutir supervisão e hierarquia entre pessoas.',
'Atividade é atribuída legalmente a autarquia distinta do ente instituidor. O Ministério pretende rever seus atos por hierarquia geral, sem indicar autorização legal de controle. Na descentralização apresentada:',[
'a relação é de vinculação, com supervisão nos limites legais, sem poder hierárquico geral presumido entre as pessoas.',
'a personalidade da autarquia cria subordinação hierárquica integral ao Ministério, dispensando previsão dos controles.',
'a supervisão autoriza substituir decisões autárquicas por conveniência ministerial em matérias reservadas à entidade.',
'a descentralização impede controle finalístico previsto em lei, pois a autonomia autárquica equivale à soberania.',
'a atribuição legal é desconcentração, porque o caráter público das duas pessoas elimina a separação subjetiva.'
], 'Descentralização envolve pessoas distintas; desconcentração distribui competências no interior da mesma pessoa. A autarquia não é órgão subordinado ao Ministério. Existe vinculação e controle finalístico conforme a lei, sem soberania da entidade ou poder geral de revisão hierárquica presumido.',[
'Personalidade própria afasta a conclusão de hierarquia interna integral.',
'Intervenção ministerial depende dos limites jurídicos de controle.',
'Autonomia não exclui a supervisão finalística legal.',
'Duas pessoas públicas continuam sendo pessoas distintas.'
]);
add(13,'Lei 9.784/1999, art. 1º, § 2º; organização administrativa','Exemplo de secretaria repetia contraste elementar; aplicar desconcentração dentro de entidade indireta.',
'Autarquia distribui competências entre diretorias regionais sem criar novas pessoas jurídicas. Analista afirma que, por haver desconcentração, as diretorias passam a integrar a Administração direta do ente instituidor. A análise correta é:',[
'a desconcentração pode ocorrer na autarquia e não retira suas unidades da estrutura da Administração indireta.',
'a desconcentração converte unidades autárquicas em órgãos do ente político, extinguindo sua vinculação à entidade.',
'a distribuição cria novas autarquias, pois a regionalização exige personalidade jurídica para cada diretoria.',
'a localização regional caracteriza descentralização, ainda que a estrutura permaneça na mesma pessoa jurídica.',
'a autarquia não admite órgãos internos, pois sua personalidade obriga exercício indiviso de competências.'
], 'Desconcentração é distribuição interna de competências e pode ocorrer na Administração direta ou nas entidades da indireta. As diretorias continuam órgãos internos da autarquia. Regionalizar unidades não cria pessoas, não dissolve a entidade e não as converte em órgãos da pessoa política.',[
'A distribuição interna não transfere a unidade para a estrutura do ente político.',
'O comando afasta criação de novas pessoas jurídicas.',
'A localização geográfica não substitui o critério da pessoa executora.',
'Entidades dotadas de personalidade podem organizar seus próprios órgãos.'
]);
add(14,'STJ, Súmula 525; Lei 9.784/1999, art. 1º, § 2º','Órgão despersonalizado era confrontado apenas com pessoas jurídicas; explorar capacidade judiciária limitada.',
'Câmara de Vereadores pretende demandar para defender prerrogativa própria de funcionamento institucional. O parecer nega a possibilidade apenas porque o órgão não tem personalidade jurídica. Conforme a Súmula 525 do STJ:',[
'a falta de personalidade jurídica não impede a personalidade judiciária limitada à defesa de direitos institucionais.',
'a falta de personalidade jurídica impede a demanda institucional, porque órgão não pode atuar em juízo nessa qualidade.',
'a atuação institucional confere personalidade jurídica plena à Câmara, tornando-a entidade da Administração indireta.',
'a personalidade judiciária autoriza a Câmara a substituir o Município em demandas patrimoniais desvinculadas de suas prerrogativas.',
'a demanda exige constituir autarquia legislativa, pois essa é a única forma de defender prerrogativas do órgão.'
], 'A Súmula 525 reconhece personalidade judiciária à Câmara para defender seus direitos institucionais, sem lhe atribuir personalidade jurídica. Não há equiparação a entidade autárquica nem legitimidade geral para substituir o Município em pretensões patrimoniais. O caso delimita precisamente prerrogativa própria de funcionamento.',[
'A súmula admite a atuação institucional apesar da ausência de personalidade jurídica.',
'Capacidade judiciária específica não cria nova pessoa jurídica.',
'O alcance é institucional, não substituição geral do Município.',
'A proteção dessas prerrogativas não exige criar autarquia.'
]);
add(15,'CF, art. 175; Lei 8.987/1995, art. 3º','Delegação era respondida por nomenclatura; contrastar contrato e permanência do controle.',
'Concessionária executa serviço público por contrato precedido de licitação. Para afastar fiscalização, invoca a transferência da execução e os riscos que assumiu. Não há cláusula válida que exclua os controles legais. A alegação:',[
'não procede, pois delegar a prestação não elimina a fiscalização do poder concedente nem transfere a titularidade do serviço.',
'procede, pois os riscos contratuais tornam a regulação estatal incompatível com a execução empresarial do serviço.',
'procede, pois a licitação transfere ao particular a titularidade constitucional, e não apenas a prestação contratada.',
'procede enquanto o contrato vigorar, pois a fiscalização só pode ocorrer depois da extinção da concessão.',
'não procede apenas se a empresa tiver capital público, pois concessionária privada não se submete a controle do concedente.'
], 'Concessão transfere a execução nas condições legais e contratuais, mantendo a titularidade e os poderes de regulação e fiscalização do concedente. O art. 3º da Lei 8.987/1995 prevê a fiscalização das concessões e permissões. Assunção de riscos não é imunidade ao controle.',[
'O risco empresarial convive com regulação e fiscalização.',
'Licitar a concessão não transfere a titularidade constitucional ao particular.',
'O controle alcança a execução do contrato, não apenas seu término.',
'A fiscalização independe de o capital da concessionária ser estatal.'
]);
add(16,'Lei 9.784/1999, art. 1º, § 2º; organização administrativa','Lista de ministérios e secretarias não exigia aplicação do conceito de órgão.',
'Departamento de Ministério celebra ato administrativo dentro de sua competência e em nome da União. O interessado afirma que a competência própria faz o departamento ser entidade com personalidade jurídica distinta. Nesse caso:',[
'a competência identifica unidade de atuação, mas não cria personalidade distinta da União para o departamento.',
'a competência própria confere personalidade, pois ela é o único critério de distinção entre órgão e entidade.',
'o ato só pode ser imputado pessoalmente ao chefe, porque órgão não pode expressar a atuação da pessoa estatal.',
'a prática do ato transforma o departamento em autarquia, dispensada lei específica por ser atividade administrativa.',
'a vinculação ao Ministério torna o departamento sociedade estatal, pois integrar a União implica participação em seu capital.'
], 'Órgão é unidade de atuação integrante de uma estrutura; entidade é unidade dotada de personalidade jurídica. O departamento exerce competências imputadas à União sem adquirir personalidade por isso. A atuação do órgão não se confunde com a atuação privada de seu titular nem cria autarquia.',[
'Competência não é sinônimo de personalidade jurídica.',
'A pessoa estatal atua por seus órgãos, observada a competência.',
'A prática de ato não institui autarquia.',
'Estrutura orgânica não é participação societária.'
]);
add(17,'Lei 9.784/1999, art. 2º, parágrafo único, III; CF, art. 37','Alternativas antigas misturavam princípios e organização sem disputar a finalidade.',
'Autoridade retém autorização legalmente devida até que o interessado manifeste apoio ao seu grupo político. Não existe fundamento jurídico para essa condição, apresentada como meio de fortalecer a execução do programa. A finalidade alegada:',[
'não legitima a condição, pois o exercício da competência não pode ser convertido em instrumento de adesão política.',
'legitima a condição se houver interesse no êxito do programa, porque o fim público permite exigir apoio ao gestor.',
'legitima a condição se ela for informada antes do pedido, pois a ciência do interessado substitui sua base legal.',
'transforma o ato em discricionário, pois a autoridade passa a escolher o destinatário por confiança política.',
'afasta o desvio de finalidade se o interessado obtiver depois a autorização, pois o resultado final sana a exigência.'
], 'A competência deve ser exercida para a finalidade prevista no ordenamento, com impessoalidade e moralidade. Condicionar ato devido à adesão política instrumentaliza a função para interesse estranho à autorização. Apresentar a condição como útil ao programa não cria fundamento legal nem sana o desvio.',[
'O êxito do programa não autoriza condicionamento político de direito.',
'Ciência prévia não equivale a autorização normativa.',
'A condição ilícita não altera a vinculação do ato devido.',
'Concessão posterior não torna lícita a exigência antecedente.'
]);
add(18,'Lei 12.527/2011, art. 8º','Transparência era identificada por relatórios, sem diferenciar divulgação ativa e resposta a requerimento.',
'Órgão mantém informações de interesse coletivo em sua competência, sem conteúdo legalmente protegido. A chefia decide divulgá-las apenas quando alguém pedir, por considerar suficiente o canal de requerimentos. Segundo a disciplina de transparência ativa:',[
'o canal de pedidos não substitui o dever de divulgar independentemente de requerimento as informações abrangidas pelo art. 8º.',
'o canal substitui a divulgação ativa, pois a existência de solicitante identificado é condição para publicar informação coletiva.',
'a divulgação depende de interesse pessoal comprovado, mesmo quando os dados não têm restrição legal de acesso.',
'a divulgação ativa exige autorização judicial, pois publicidade sem requerimento viola a competência do órgão.',
'a ausência de pedido converte os dados em informação pessoal, preservando-os contra publicação de iniciativa do órgão.'
], 'A LAI impõe transparência ativa para informações de interesse coletivo ou geral produzidas ou custodiadas no âmbito das competências do órgão. Atendimento de pedidos e divulgação proativa são deveres complementares. O caso afasta dados protegidos e não depende de justificar motivo pessoal para acesso.',[
'A divulgação ativa independe de requerimento individual.',
'Informação pública não exige prova geral de interesse pessoal.',
'A publicação prevista na LAI não depende dessa autorização judicial.',
'A falta de pedido não altera a natureza dos dados.'
]);
add(19,'Lei 9.784/1999, art. 2º, parágrafo único, VI','Reconhecimento de excesso por alternativa nominal; cobrar necessidade entre medidas igualmente eficazes.',
'Órgão tem duas medidas legalmente possíveis para cessar risco identificado. A prova técnica demonstra que ambas protegem o interesse público com eficácia equivalente, mas uma impõe restrição muito maior ao particular. Sem razão adicional, a autoridade escolhe a mais gravosa. No teste de proporcionalidade:',[
'a medida enfrenta objeção de necessidade, pois há alternativa igualmente eficaz e menos restritiva.',
'a medida atende à necessidade por ser adequada, pois adequação e necessidade são critérios equivalentes.',
'a competência legal dispensa comparar gravosidade, porque a existência de duas opções elimina o dever de justificação.',
'a maior restrição comprova maior eficácia, ainda que a instrução tenha demonstrado equivalência dos resultados.',
'a escolha é insuscetível de controle, pois a discricionariedade impede examinar os meios empregados.'
], 'Necessidade exige considerar meio menos restritivo com eficácia equivalente. Adequação é aptidão ao fim, não prova suficiente de necessidade. A discricionariedade deve observar proporcionalidade e motivação; o comando fixa equivalência de proteção para tornar relevante a diferença de gravosidade.',[
'Confunde aptidão ao fim com ausência de alternativa menos restritiva.',
'Competência e pluralidade de opções não afastam limites de proporcionalidade.',
'Maior gravosidade não contradiz a prova técnica de eficácia equivalente.',
'O controle desses limites não é impedido pela discricionariedade.'
]);
add(20,'CF, art. 37, caput; Lei 9.784/1999, arts. 2º e 50','Segundo item de eficiência repetia melhoria de filas; explorar decisão padronizada e motivação.',
'Unidade usa ferramenta automática para agilizar análise de requerimentos. Uma negativa limita direito e depende de fundamento que varia conforme os fatos de cada processo. A chefia pretende comunicar apenas o código resultado negativo para elevar a produtividade. Nesse caso:',[
'a eficiência não dispensa motivação adequada, que deve permitir compreender os fundamentos aplicados ao caso.',
'a produtividade substitui a motivação, pois o uso de ferramenta automática retira da negativa sua natureza administrativa.',
'o código basta se o sistema for usado em muitos processos, pois quantidade de decisões comprova a correção dos fundamentos.',
'a motivação só é exigível se o interessado contratar advogado, porque é garantia restrita à representação técnica.',
'a fundamentação pode ser substituída pela informação de que o programa foi adquirido regularmente por licitação.'
], 'Automatizar procedimentos não afasta a natureza da decisão nem os deveres de motivação aplicáveis. A negativa que limita direito deve permitir conhecer seus pressupostos, inclusive quando processada por ferramenta. Regularidade da compra do sistema e produtividade não demonstram a correção do resultado individual.',[
'A ferramenta não retira o regime jurídico da decisão.',
'Quantidade não substitui fundamentação nem prova acerto do caso.',
'A garantia não depende de contratação de advogado.',
'Licitude da aquisição não é fundamento da negativa individual.'
]);
add(21,'CF, organização dos Poderes e art. 37, V; classificação dos agentes','Classificação antes opunha agentes políticos a vínculos inexistentes; limitar critério sem controvérsia sobre outras carreiras.',
'Parecer compara parlamentar eleito, que exerce representação constitucional, e ocupante de cargo administrativo em comissão de assessoramento técnico. Afirma que ambos são agentes políticos apenas porque participam de decisões relevantes. A comparação:',[
'exige distinguir função constitucional de representação e direção política de mero assessoramento administrativo.',
'é suficiente, pois a relevância de decisões transforma cargo administrativo de assessoramento em mandato político.',
'permite classificar como político o assessor, pois participar de decisões da autoridade lhe transmite a mesma investidura constitucional.',
'exclui o parlamentar da categoria política, pois a atuação colegiada elimina sua função de representação constitucional.',
'permite equiparar os vínculos, pois a designação comissão transfere ao assessor a representação eleitoral do parlamentar.'
], 'O recorte compara caso inequívoco de agente político com cargo administrativo de assessoramento. Relevância das tarefas e confiança na nomeação não conferem, por si, função constitucional de representação política. Não é necessário resolver classificações controvertidas de outras carreiras para essa distinção.',[
'Relevância não substitui a natureza constitucional da função.',
'Participar tecnicamente de decisões não transmite a investidura constitucional da autoridade.',
'A atuação parlamentar colegiada não elimina o caráter político de sua representação.',
'Cargo em comissão não transmite mandato eleitoral.'
]);
add(22,'CF, art. 37, II e art. 84, VI, b; Lei 8.112/1990, art. 3º','Conceito de cargo era preenchimento nominal; distinguir criação de cargo e competência para extinguir vagas.',
'Órgão do Executivo federal pretende criar cargos efetivos por ato interno, invocando a competência presidencial para extinguir cargos vagos por decreto. Não há lei criando os novos cargos. Quanto ao argumento:',[
'a competência para extinguir cargos vagos não autoriza criar cargos por ato interno em substituição à lei.',
'a extinção por decreto inclui a criação, pois os dois atos pertencem à mesma faculdade de gestão de pessoal.',
'a criação dispensa lei se os cargos forem providos por concurso, que também constitui a unidade de atribuições.',
'a existência de dotação orçamentária equivale à lei criadora, bastando para instituir as novas atribuições efetivas.',
'o ato interno pode criar os cargos se extinguir número equivalente de vagas, pois a ausência de aumento de despesa dispensaria a lei.'
], 'Cargo público é criado na forma legal; concurso é requisito de ingresso, não fonte de criação do cargo. A autorização constitucional para extinguir funções ou cargos vagos por decreto não se converte em poder para criá-los. Dotação e reorganização interna não substituem a lei necessária.',[
'A Constituição diferencia as hipóteses e não autoriza essa simetria.',
'O concurso provê cargo existente, não o cria.',
'Previsão orçamentária não substitui a norma criadora.',
'Extinguir vagas ou evitar aumento de despesa não autoriza criar cargos por ato interno.'
]);
add(23,'Lei 9.784/1999, arts. 11, 12 e 13','Competência irrenunciável era comparada a disposição pessoal; avaliar delegação sem hierarquia.',
'Órgão federal pretende delegar parte de competência não exclusiva a outro órgão sem subordinação hierárquica. Não se trata de ato normativo nem julgamento de recurso, e a conveniência decorre de circunstância técnica justificada. A falta de hierarquia:',[
'não impede, por si, a delegação permitida pelo art. 12, respeitados limites legais e formalidades.',
'impede a delegação, pois o art. 12 exige que o delegatário seja subordinado direto do delegante.',
'converte a delegação em renúncia definitiva, pois órgãos sem hierarquia não podem repartir seu exercício.',
'autoriza delegar inclusive competência exclusiva, porque a autonomia entre os órgãos afasta o art. 13.',
'exige avocação em lugar de delegação, pois a avocação é o instrumento de transferência entre órgãos sem vínculo.'
], 'A Lei 9.784/1999 permite delegação a outros órgãos ou titulares, ainda que não subordinados hierarquicamente, quando conveniente pelas circunstâncias legais. A delegação transfere exercício nos limites do ato, não a titularidade definitivamente. Avocação, ao contrário, pressupõe relação hierárquica e regime excepcional.',[
'A lei admite expressamente ausência de subordinação.',
'Delegar exercício não é renunciar definitivamente à competência.',
'As vedações do art. 13 continuam aplicáveis.',
'Avocação não é instrumento entre órgãos sem hierarquia.'
]);
add(24,'Lei 9.784/1999, art. 2º, parágrafo único, II; teoria do desvio de finalidade','Questão recitava a definição de finalidade e trazia opção de preenchimento sem relação.',
'Autoridade usa poder de fiscalização sanitária para impedir funcionamento de estabelecimento regular, com o objetivo declarado de pressionar o proprietário a pagar dívida tributária por outra via. Alega que arrecadar também atende ao interesse público. Quanto à finalidade:',[
'o interesse arrecadatório não substitui a finalidade sanitária específica que justifica o exercício dessa competência.',
'o fim arrecadatório sana o ato, pois a presença de um interesse público genérico dispensa observar a finalidade específica.',
'o vício é exclusivamente de forma, pois o objetivo de cobrar tributo não interfere na validade material da fiscalização.',
'o ato se torna vinculado pelo débito tributário, ainda que a competência sanitária não autorize essa restrição.',
'a publicidade do objetivo sana o desvio, porque a finalidade só é inválida quando mantida em segredo pela autoridade.'
], 'Não basta indicar algum benefício público: a competência deve ser usada para o fim legal que a fundamenta. Instrumentalizar fiscalização sanitária para cobrança estranha a seus pressupostos configura desvio. Transparência sobre a intenção não elimina o vício nem amplia a competência exercida.',[
'Finalidade pública genérica não dispensa o fim específico da competência.',
'O defeito recai na finalidade, não só na exteriorização do ato.',
'A dívida não cria competência sanitária para cobrança.',
'Desvio pode ser explícito e continua inválido.'
]);
add(25,'Lei 9.784/1999, arts. 50 e 53; presunção de legitimidade','Presunção relativa era definida entre negativas absolutas; testar efeito de prova e autotutela.',
'Interessado apresenta prova documental suficiente de que o ato restritivo se baseou em fato inexistente. O órgão não a enfrenta e mantém o ato exclusivamente por sua presunção de legitimidade. Nesse cenário:',[
'a presunção relativa não dispensa examinar a prova capaz de afastar o pressuposto fático do ato.',
'a presunção impede considerar a prova enquanto não houver sentença, retirando da Administração seu poder de anular.',
'a presunção substitui o motivo inexistente por outro presumido, sem necessidade de instrução ou fundamentação.',
'a prova só permite revogação por conveniência, pois a presunção impede reconhecer ilegalidade do ato já eficaz.',
'a eficácia anterior torna a presunção definitiva, mesmo que a prova demonstre ausência do fato que motivou a restrição.'
], 'Presunção de legitimidade é relativa e não imuniza o ato diante de prova contrária. A Administração deve examinar os fatos e motivar a decisão, exercendo autotutela quando constatado vício. Eficácia inicial não transforma ilegalidade em mera inconveniência nem supre motivo inexistente.',[
'O controle administrativo não depende de sentença prévia.',
'A presunção não inventa fundamento fático para substituir o afastado.',
'Ilegalidade é questão de anulação, não mera revogação por conveniência.',
'Eficácia anterior não torna absoluta a presunção.'
]);
add(26,'Autoexecutoriedade e exigibilidade; cobrança de multa administrativa','Havia distratores de sanção penal e revogação de sentença, distantes do atributo.',
'Após procedimento regular, órgão aplica multa administrativa. Sem autorização legal para apreensão, pretende retirar bem do devedor para satisfazer diretamente o valor, invocando autoexecutoriedade. A imposição válida da multa:',[
'não confere, por si, poder de expropriar diretamente bens; cobrança coercitiva deve seguir os meios juridicamente previstos.',
'confere poder de apreensão para pagamento, pois exigibilidade do crédito e autoexecutoriedade material são o mesmo atributo.',
'permite satisfazer o crédito por retirada de bens se o valor for baixo, dispensada previsão legal para esse meio.',
'permite apreensão se o devedor tiver sido ouvido, pois contraditório cria competência expropriatória não prevista em lei.',
'impõe desfazer a própria multa, pois a falta de execução material direta impede constituir obrigação pecuniária administrativa.'
], 'Aptidão para impor multa não equivale a poder de satisfazê-la mediante apreensão direta de bens sem base legal. Exigibilidade e execução material devem ser distinguidas. O crédito pode ser constituído validamente e cobrado pelos meios próprios, sem generalizar autoexecutoriedade a toda consequência administrativa.',[
'Impor obrigação e executá-la materialmente são poderes distintos.',
'Baixo valor não cria competência para apreensão satisfativa.',
'Garantia procedimental não substitui autorização para o meio de execução.',
'A validade da multa não depende de poder geral de apreensão para cobrá-la.'
]);
add(36,'Lei 9.784/1999, art. 1º, § 1º','Âmbito federal era cobrado por alternativas geograficamente incompatíveis; aplicar função administrativa em outro Poder.',
'Órgão do Judiciário da União instaura processo para gerir seus próprios servidores, sem decidir litígio jurisdicional. A unidade afasta a Lei 9.784/1999 por não pertencer ao Executivo. Quanto ao âmbito da lei:',[
'ela também se aplica aos órgãos dos Poderes Legislativo e Judiciário da União quando desempenham função administrativa.',
'ela se aplica ao Judiciário apenas ao julgar recursos judiciais contra decisões administrativas do Executivo.',
'ela se limita ao Executivo federal, porque a separação dos Poderes impede lei comum sobre processos administrativos internos.',
'ela passa a reger a atividade jurisdicional do órgão, pois a gestão de servidores transfere à lei a atuação jurisdicional junto com a administrativa.',
'ela só alcança esse processo se os servidores estiverem cedidos ao Executivo, pois o vínculo do interessado define o Poder sujeito à lei.'
], 'O § 1º do art. 1º estende os preceitos da Lei 9.784/1999 aos órgãos dos Poderes Legislativo e Judiciário da União no desempenho de função administrativa. A gestão interna descrita não é exercício jurisdicional. A incidência não converte o processo judicial em administrativo nem depende de cessão de servidores.',[
'O comando trata de administração interna, não de recurso jurisdicional.',
'A própria lei inclui a função administrativa dos outros Poderes federais.',
'A incidência é funcionalmente delimitada, sem abranger por isso toda jurisdição.',
'Cessão do servidor não é requisito previsto no § 1º.'
]);
add(37,'Lei 9.784/1999, arts. 48 e 49','Dever de decidir tinha opções de submissão judicial; aplicar prazo e prorrogação motivada.',
'Em processo federal regido pela Lei 9.784/1999, a instrução é concluída e não há prazo especial. A autoridade decide que terá noventa dias para deliberar, sem motivar prorrogação. Pela disciplina geral:',[
'o prazo é de até trinta dias, prorrogável por igual período mediante motivação expressa, sem esse prazo ordinário de noventa.',
'o prazo ordinário é de noventa dias após o protocolo, mesmo que a instrução ainda não tenha sido concluída.',
'o prazo é de trinta dias, mas prorrogação até noventa decorre da mera existência de pareceres divergentes.',
'a decisão depende de nova provocação do interessado após a instrução, momento que inicia prazo de noventa dias.',
'o silêncio ao final do prazo equivale a deferimento, dispensando a decisão expressa exigida na instrução.'
], 'Concluída a instrução, o art. 49 prevê até trinta dias para decidir, admitida prorrogação por igual período expressamente motivada. O dever de decidir não é satisfeito por presumir prazo de noventa dias ou aprovação tácita sem previsão. Divergência técnica pode exigir enfrentamento, não cria automaticamente o prazo proposto.',[
'Confunde marco inicial e duração do prazo do art. 49.',
'A prorrogação legal é por igual período e exige motivação expressa.',
'O dever de decidir não depende dessa nova provocação.',
'A lei não estabelece deferimento tácito geral pela simples expiração do prazo.'
]);
add(41,'CF, art. 37, § 6º','Regresso era apenas definição com imunidade fictícia; separar condenação objetiva e prova da culpa.',
'Estado indeniza vítima por atuação comissiva de agente em serviço. Na ação regressiva, junta apenas a condenação objetiva, que não examinou dolo ou culpa do agente, e sustenta que o pagamento basta para condená-lo. A pretensão:',[
'exige demonstrar dolo ou culpa do agente; a responsabilidade objetiva perante a vítima não transfere esse regime ao regresso.',
'prescinde de dolo ou culpa, pois o pagamento ao terceiro torna objetiva a responsabilidade regressiva do agente.',
'exige provar apenas que o agente ocupa cargo efetivo, pois esse vínculo substitui o elemento subjetivo no regresso.',
'prescinde de nexo com a conduta pessoal, porque a condenação da pessoa jurídica vincula o agente mesmo sem sua participação.',
'exige condenação criminal prévia, pois o dolo ou culpa não podem ser examinados na própria ação regressiva civil.'
], 'A Constituição assegura regresso contra o agente responsável nos casos de dolo ou culpa. A condenação objetiva da pessoa jurídica não demonstra automaticamente esse pressuposto pessoal, que deve ser apurado no regresso. Não se exige condenação criminal prévia para exame civil da conduta.',[
'O regresso não adota por esse motivo o regime objetivo perante a vítima.',
'Cargo efetivo não substitui dolo ou culpa.',
'A imputação regressiva exige ligação com a conduta do responsável.',
'O juízo civil pode apreciar esses pressupostos sem condenação criminal prévia.'
]);
add(43,'Lei 8.429/1992; Lei 14.230/2021; STF, Tema 1199','Definição repetida em item posterior; aplicar exigência de dolo a fato antigo sem condenação transitada.',
'Ação de improbidade atribui conduta culposa praticada em 2020. Quando entrou em vigor a Lei 14.230/2021, não havia condenação transitada em julgado. O autor pede manter a modalidade culposa pelo regime da data do fato. Conforme o Tema 1199 do STF:',[
'a nova disciplina alcança essa hipótese sem trânsito, devendo o juízo analisar eventual dolo, sem manter condenação fundada apenas em culpa.',
'a culpa deve ser mantida por força da data do fato, pois a revogação só alcança atos praticados após a nova lei.',
'a lei extinguiu também condenações culposas já transitadas e sua execução, de modo que a existência de coisa julgada seria irrelevante.',
'a ação deve terminar sem examinar eventual dolo, porque a revogação da culpa equivale a anistia integral do episódio narrado.',
'a culpa só deixa de ser punível com anuência do ente lesado, pois a aplicação do novo regime depende de renúncia patrimonial.'
], 'No Tema 1199, o STF distinguiu condenações transitadas de fatos culposos anteriores sem condenação definitiva. Para estes, incide a nova disciplina, cabendo ao juízo analisar eventual dolo. Não se mantém sanção fundada apenas na modalidade culposa revogada nem se presume anistia de conduta dolosa ou eliminação de coisa julgada.',[
'A tese alcança os fatos anteriores sem condenação transitada, nas condições indicadas.',
'A tese preserva a eficácia da coisa julgada e a execução das penas nesse ponto.',
'A tese exige analisar eventual dolo em vez de presumir anistia integral.',
'Anuência ou renúncia patrimonial do ente não é requisito previsto na tese.'
]);
add(45,'Lei 14.133/2021, arts. 5º e 18','Listagem literal de princípios com opções extremas; analisar proposta de dispensar planejamento.',
'Órgão pretende licitar objeto recorrente e complexo sem estudos preparatórios, alegando que a disputa pelo menor preço suprirá a falta de definição da necessidade e dos requisitos. Não há hipótese legal que dispense as providências exigíveis. Nessa situação:',[
'o julgamento por preço não substitui planejamento necessário à definição da demanda e da solução adequada.',
'o menor preço substitui planejamento, pois o critério econômico permite definir o objeto apenas após a escolha do vencedor.',
'a recorrência do objeto dispensa examinar a necessidade atual, porque contratações passadas vinculam a nova demanda.',
'a competição afasta o dever de planejar, pois a fixação de requisitos prévios limita por si a igualdade entre licitantes.',
'a homologação supre a fase preparatória omitida, porque o resultado final é o único ato relevante para a validade da seleção.'
], 'Planejamento integra os princípios da Lei 14.133/2021 e orienta sua fase preparatória. Preço não substitui definição de necessidade, requisitos e solução. Objeto recorrente e competição não autorizam dispensar providências exigíveis; homologação não torna irrelevante a instrução omitida.',[
'Julgar ofertas pressupõe objeto e critérios adequadamente definidos.',
'A contratação anterior não elimina a análise da demanda atual.',
'Requisitos proporcionais e pertinentes são necessários à disputa, não ofensa automática à igualdade.',
'A fase preparatória tem relevância jurídica própria.'
]);
add(74,'Lei 9.784/1999, art. 15','Avocação era reconhecida em alternativa literal; explorar motivação e temporariedade cumulativas.',
'Superior avoca atribuição de subordinado por motivos relevantes expressamente justificados, mas determina que a transferência seja definitiva por mera preferência organizacional. Não há mudança legal de competência. Nos termos do art. 15:',[
'a motivação relevante não dispensa o caráter temporário da avocação excepcional.',
'a motivação converte a avocação em transferência definitiva, pois a temporariedade é exigida só para delegação.',
'a relação hierárquica dispensa motivação e limite temporal, bastando a vontade de decidir pessoalmente.',
'a avocação definitiva altera a titularidade legal, dispensando norma que modifique a competência originária.',
'a decisão é válida se publicada, pois publicidade substitui os limites materiais à avocação.'
], 'Avocação é admitida excepcionalmente, por motivos relevantes justificados e em caráter temporário, de competência atribuída a órgão hierarquicamente inferior. Esses requisitos são cumulativos. Não é instrumento para redistribuir definitivamente a competência legal por preferência administrativa.',[
'Confunde o requisito temporal e não autoriza transferência definitiva.',
'Hierarquia não afasta as exigências do art. 15.',
'Ato de avocação não substitui alteração normativa da titularidade.',
'Publicação não sana desrespeito aos limites da medida.'
]);
add(80,'CF, art. 37, caput; igualdade e impessoalidade','Repetia publicidade promocional já cobrada na 3; adotar objetivo distinto dentro da impessoalidade.',
'Lei válida assegura prioridade de atendimento a grupo determinado por critério objetivo de vulnerabilidade. Unidade recusa aplicá-la, afirmando que impessoalidade exige ordem única indiferente à situação dos usuários. Quanto ao princípio:',[
'ele admite a diferenciação legalmente justificada por critério objetivo, sem confundi-la com favorecimento pessoal.',
'ele proíbe a prioridade, pois impessoalidade exige tratamento materialmente idêntico mesmo diante da distinção legal válida.',
'ele permite a prioridade apenas por escolha pessoal do atendente, substituindo a classificação estabelecida na lei.',
'ele exige prova de afinidade política para reconhecer a vulnerabilidade, pois o vínculo legitima tratamento diferenciado.',
'ele autoriza afastar a lei por ordem interna, já que uniformidade de fila prevalece sobre critérios legais de prioridade.'
], 'Impessoalidade não é indiferença a distinções normativas legítimas. A prioridade estabelecida por lei válida e critério objetivo atende à igualdade material e não se confunde com escolha pessoal do destinatário. A unidade não pode afastá-la com fundamento em tratamento formalmente uniforme.',[
'A identidade formal não elimina a diferenciação legal justificada.',
'O critério é normativo, não preferência do atendente.',
'Afinidade política não é critério legítimo de prioridade.',
'Ordem interna não afasta a lei válida indicada.'
]);
add(90,'CF, art. 37; LINDB, art. 26','Indisponibilidade era contraposta a interesse pessoal; distinguir gestão vinculada e solução consensual autorizada.',
'Norma válida autoriza acordo administrativo sobre controvérsia patrimonial, fixando limites e condições para preservar o interesse público. O gestor recusa examinar a solução por entender que indisponibilidade proíbe acordos pela Administração. Essa interpretação:',[
'é excessiva, pois indisponibilidade impede disposição livre pelo gestor, mas não exclui solução consensual juridicamente autorizada.',
'é correta, pois interesse público impede a composição, mesmo expressamente admitida pela disciplina válida do caso.',
'é excessiva porque o gestor pode dispor sem limites, bastando sua avaliação de conveniência para substituir as condições legais.',
'é correta se a obrigação tiver valor econômico, porque a natureza patrimonial afasta instrumentos consensuais previstos em lei.',
'é excessiva porque o acordo transforma o bem público em propriedade do gestor, permitindo negociar fora da finalidade legal.'
], 'Indisponibilidade não torna a Administração incapaz de celebrar ajustes admitidos pelo ordenamento. O gestor não é proprietário dos interesses confiados à gestão: deve respeitar finalidade, competência e condições legais do acordo. Soluções consensuais têm fundamento jurídico, não liberdade de renúncia pessoal.',[
'A proibição genérica contraria a autorização normativa válida delimitada.',
'A autorização não dispensa limites e condições legais.',
'Natureza patrimonial não afasta, por si, a composição legalmente admitida.',
'O gestor não adquire propriedade pessoal dos interesses públicos.'
]);
add(99,'CF, art. 84, IV; legalidade e poder regulamentar','Legalidade era perguntada com quatro preferências pessoais; diferenciar execução e inovação autônoma.',
'Lei estabelece obrigação e autoriza detalhamento operacional de seu cumprimento. Decreto especifica procedimento dentro desses limites, sem criar nova obrigação ou ampliar restrição. Sustenta-se que a legalidade proíbe o decreto por ele não ser lei. A tese:',[
'confunde inovação autônoma com regulamentação executiva, que pode detalhar a fiel execução nos limites legais.',
'é correta, pois a reserva legal impede regulamentar procedimentos mesmo quando o dever já está previsto em lei.',
'é correta se o procedimento for obrigatório, porque decreto só pode conter recomendações sem efeito jurídico.',
'é incorreta porque decreto tem hierarquia superior à lei, podendo modificar a obrigação que regulamenta.',
'é incorreta porque autorização de detalhamento permite criar requisitos novos estranhos à obrigação legal.'
], 'Legalidade não elimina o poder de regulamentar a execução da lei. O decreto pode especificar aspectos operacionais sem contrariar a lei ou inovar autonomamente em matéria reservada a ela. O comando delimita essa atuação executiva, distinta da criação indevida de requisito restritivo.',[
'O dever está em lei e o detalhamento foi juridicamente delimitado.',
'Regulamento executivo pode disciplinar procedimento obrigatório sem criar nova obrigação primária.',
'O decreto não tem hierarquia superior à lei.',
'Detalhamento não autoriza ultrapassar os limites da obrigação legal.'
]);
add(100,'Lei 9.784/1999, art. 50, § 1º','Integração anterior pedia apenas lista de princípios; aplicar motivação por remissão e clareza.',
'Após contraditório regular, autoridade decide processo federal e declara concordância com parecer anterior que analisa claramente os fatos, argumentos e fundamentos jurídicos. O parecer passa a integrar a decisão e é acessível ao interessado. Pelo art. 50, § 1º:',[
'a motivação pode consistir nessa concordância expressa, sem exigir reprodução integral do parecer no corpo da decisão.',
'a motivação é inválida por remissão, pois a lei exige que a autoridade reescreva pessoalmente cada argumento já fundamentado.',
'o parecer dispensa a decisão da autoridade, pois a motivação adotada transfere a competência decisória ao órgão consultivo.',
'a remissão torna irrelevante o conteúdo do parecer, bastando citar seu número mesmo se ele não analisar o caso.',
'a adoção do parecer impede recurso, pois fundamento técnico incorporado equivale à formação de coisa julgada judicial.'
], 'O § 1º admite motivação por declaração de concordância com fundamentos de pareceres, informações ou propostas anteriores, que passam a integrar o ato. A motivação deve continuar explícita, clara e congruente. Não há transferência da competência nem imunidade a recurso pelo uso dessa técnica.',[
'A lei admite remissão expressa aos fundamentos anteriores.',
'A autoridade continua responsável pela decisão que profere.',
'A técnica não dispensa fundamento adequado ao caso concreto.',
'Motivação técnica não forma coisa julgada judicial nem exclui recurso.'
]);
add(111,'STF, Tema 531, RE 693.456','Comando antigo remetia genericamente à ordem jurídica; testar desconto e compensação sem exceção ocultada.',
'Servidores civis paralisam atividades por greve não provocada por conduta ilícita do Poder Público. Discute-se desconto dos dias e possibilidade de compensação por acordo. No recorte da tese do STF no Tema 531:',[
'cabe desconto em razão da suspensão do vínculo, admitida compensação por acordo nas condições aplicáveis.',
'o desconto é vedado pelo reconhecimento do direito de greve, ainda que não exista acordo de compensação.',
'o desconto é devido e impede compensação, pois a suspensão do vínculo torna juridicamente impossível esse acordo.',
'o desconto só é permitido após demissão, pois depende do término definitivo do vínculo e não de sua suspensão.',
'a compensação exige renúncia ao direito de greve futuro, condição constitucional para manter a remuneração dos dias.'
], 'O Tema 531 determina desconto dos dias de paralisação pela suspensão do vínculo, permitindo compensação em caso de acordo. A tese ressalva greve provocada por conduta ilícita do Poder Público, hipótese afastada no comando. Não há exigência de demissão ou renúncia a greves futuras.',[
'O direito de greve não elimina o efeito remuneratório fixado na tese.',
'A própria tese admite compensação por acordo.',
'O efeito decorre da suspensão, não de extinção definitiva do vínculo.',
'Essa renúncia não é condição prevista para a compensação.'
]);
add(115,'STF, Súmula Vinculante 13','Nepotismo era só associação entre princípios; aplicar ajuste de designações recíprocas.',
'Duas autoridades ajustam nomear, cada uma, o sobrinho da outra para cargos administrativos em comissão. Não se trata de cargo político e o ajuste recíproco está provado. A defesa afirma que nenhum nomeado é parente de sua própria autoridade nomeante. Pela Súmula Vinculante 13:',[
'o ajuste mediante designações recíprocas também é abrangido, não bastando a ausência de parentesco direto com quem assina.',
'a reciprocidade afasta a vedação, pois cada autoridade pode nomear parente da outra sem examinar o ajuste entre ambas.',
'a vedação depende de pagamento aos nomeantes, pois a troca de nomeações não tem relevância sem vantagem financeira.',
'a natureza comissionada afasta a vedação, porque a livre nomeação prevalece sobre os limites de moralidade e impessoalidade.',
'a aptidão técnica dos nomeados afasta a vedação, pois a reciprocidade só é proibida quando falta qualificação profissional.'
], 'A Súmula Vinculante 13 inclui ajuste mediante designações recíprocas. O caso delimita cargos administrativos, parentesco e reciprocidade, sem depender de controvérsias sobre cargos políticos. Livre nomeação não legitima a troca destinada a contornar a vedação ao nepotismo.',[
'A reciprocidade provada é justamente alcançada pelo enunciado.',
'A vedação não exige pagamento aos nomeantes.',
'Livre nomeação deve observar os princípios constitucionais.',
'A aptidão dos nomeados não elimina o ajuste recíproco vedado descrito.'
]);
add(121,'CF, art. 37, V','Opções anteriores incluíam soberania estrangeira; contrastar cargo em comissão e função de confiança.',
'Pessoa sem cargo efetivo foi nomeada regularmente para cargo em comissão de assessoramento. A chefia pretende designá-la também para função de confiança reservada pelo art. 37, V, alegando equivalência entre os dois vínculos. Quanto a essa designação:',[
'a nomeação comissionada não supre o requisito de cargo efetivo exigido para a função de confiança.',
'a nomeação comissionada supre o requisito, pois a livre exoneração equivale constitucionalmente à efetividade.',
'a função de confiança pode ser atribuída a pessoa sem vínculo se não houver gratificação, que é o critério constitucional.',
'a experiência técnica substitui o requisito de cargo efetivo, pois o art. 37, V, estabelece apenas preferência por concursados.',
'a designação torna efetivo o cargo em comissão, dispensando concurso porque já houve ingresso por livre nomeação.'
], 'Funções de confiança são exercidas exclusivamente por servidores ocupantes de cargo efetivo. Cargos em comissão possuem disciplina própria e podem admitir nomeação de não efetivos nos limites constitucionais. Nomeação comissionada, experiência ou ausência de gratificação não transformam um vínculo em outro.',[
'Livre exoneração não é efetividade.',
'O requisito constitucional não depende da existência de gratificação.',
'Não é simples preferência substituível por experiência.',
'A designação não cria efetividade nem dispensa concurso para cargo efetivo.'
]);
add(122,'Teoria dos atos administrativos; Lei 9.784/1999, arts. 5º e 6º','Definição elementar de ato administrativo com distratores de competência inexistente.',
'Interessado requer licença e, preenchidos os requisitos, a autoridade expede o ato sob regime de direito público. Parecer afirma que o requerimento torna a licença contrato bilateral, porque houve manifestação de duas vontades em momentos diferentes. A conclusão:',[
'confunde provocação do procedimento com formação do ato, cuja expedição permanece manifestação unilateral da autoridade.',
'é correta, pois a iniciativa do particular converte em contrato a decisão administrativa sobre seu requerimento.',
'é correta se o pedido for escrito, pois a forma documental transforma requerimento e licença em acordo de vontades.',
'é incorreta porque a licença deixa de ser ato jurídico, passando a constituir mera atividade material do requerente.',
'é correta porque o preenchimento dos requisitos transfere ao particular a competência de emitir a própria licença.'
], 'O pedido inicia ou provoca o procedimento, mas não faz da expedição da licença um contrato. A manifestação decisória da autoridade continua unilateral, ainda que dependa de iniciativa do interessado. A distinção recai sobre formação e conteúdo do ato, sem negar direitos ao requerente que preenche os requisitos.',[
'Iniciativa do procedimento não é acordo contratual de vontades.',
'Forma escrita do pedido não muda a natureza da decisão.',
'A licença produz efeitos jurídicos e não se reduz a operação material.',
'Preencher requisitos não transfere a competência de expedição ao particular.'
]);
add(123,'Lei 9.784/1999, art. 13, II','Competência repetia irrenunciabilidade da 23; adotar vedação expressa ao julgamento de recursos.',
'Autoridade federal pretende delegar ao subordinado a decisão de recursos administrativos de sua competência, para reduzir acervo. Não há lei especial que afaste o regime da Lei 9.784/1999. O ganho de produtividade invocado:',[
'não supera a vedação do art. 13 à delegação da decisão de recursos administrativos.',
'permite a delegação porque a hierarquia afasta as vedações aplicáveis entre órgãos independentes.',
'permite a delegação se for publicada, pois a forma do ato substitui as restrições materiais de competência.',
'permite a delegação com concordância do recorrente, pois a vontade do interessado altera a competência recursal.',
'converte a medida em avocação, tornando desnecessário observar a proibição de delegação de recursos.'
], 'O art. 13 veda delegar edição de atos normativos, decisão de recursos administrativos e matérias de competência exclusiva. A hipótese delimita incidência dessa lei sem exceção especial. Eficiência, hierarquia, publicidade e concordância do interessado não removem a vedação material.',[
'As vedações do art. 13 também se aplicam à delegação ao subordinado.',
'Publicar não torna delegável matéria proibida.',
'Concordância do recorrente não altera a proibição legal.',
'Transferir ao subordinado não é avocar competência do inferior.'
]);
add(124,'Finalidade administrativa; Lei 9.784/1999, art. 2º','Definição de finalidade tinha interesses eleitorais e lucro como opções de descarte evidente.',
'Autoridade remove servidor de unidade para outra, invocando reorganização. A instrução demonstra que o objetivo determinante foi puni-lo por fato disciplinar, contornando o procedimento e a sanção previstos em lei. O vício central apontado é:',[
'desvio de finalidade, por usar instrumento de organização para finalidade punitiva estranha ao ato.',
'inexistência de objeto, porque remoção não produz efeito jurídico sobre a localização de exercício do servidor.',
'incompetência decorrente da mera mudança de unidade, ainda que a autoridade tenha atribuição legal para remover.',
'defeito de publicação como único vício, pois a finalidade punitiva é sanada pela divulgação do ato.',
'conversão da remoção em sanção legal, porque a hierarquia dispensa observar o procedimento punitivo próprio.'
], 'A competência para remover não autoriza empregar a remoção como punição disfarçada. O objetivo estranho à finalidade legal do instrumento caracteriza desvio, mesmo que a autoridade tenha competência formal e o ato seja publicado. O caso distingue finalidade, objeto e competência.',[
'A remoção tem efeito jurídico sobre o exercício, sem que isso legitime seu fim.',
'O comando fixa competência; o defeito é o propósito com que foi exercida.',
'Publicação não sana desvio de finalidade.',
'Ato de remoção não revoga a lei nem substitui livremente o regime disciplinar.'
]);
add(125,'Lei 9.784/1999, art. 22','Regra antiga de forma vinculada era excessivamente ampla; aplicar liberdade formal ressalvada exigência legal.',
'Em processo federal, a lei não exige forma específica para manifestação intermediária. Ela é registrada de modo inteligível e preserva as garantias dos interessados. A unidade exige anulação apenas por não ter sido usada folha de modelo interno preferencial. Pelo art. 22:',[
'a ausência de forma determinada em lei impede presumir invalidade apenas pelo abandono do modelo preferencial.',
'o modelo preferencial tem força de requisito legal essencial, mesmo sem norma que lhe atribua esse caráter.',
'a manifestação é inválida por ser intermediária, pois a lei só admite liberdade de forma para a decisão final.',
'a falta do modelo converte o ato em contrato privado, retirando sua sujeição ao processo administrativo.',
'a inteligibilidade é irrelevante porque a forma preferida pela unidade prevalece sobre a disciplina legal do procedimento.'
], 'O art. 22 estabelece que os atos do processo administrativo não dependem de forma determinada senão quando a lei expressamente a exigir. A hipótese afasta exigência legal específica e preserva as garantias. Preferência por modelo não basta para anular ato inteligível por mera diferença de apresentação.',[
'Preferência interna não equivale à exigência legal essencial.',
'A regra não é restrita à decisão final.',
'Diferença de modelo não altera o regime jurídico para contratual privado.',
'Formalidade deve ser examinada segundo lei e garantia, não preferência isolada.'
]);
add(126,'Lei 9.784/1999, art. 50; teoria dos motivos determinantes','Definição de motivo por preenchimento; aplicar fatos alegados e comprovação posterior.',
'Ato discricionário restringe atividade e indica como fundamento exclusivo um risco técnico determinado. A prova demonstra que esse risco não existia quando o ato foi praticado. A autoridade sustenta que poderia ter decidido por conveniência sem indicar esse fato. A motivação apresentada:',[
'vincula a validade aos motivos declarados, não sendo irrelevante a inexistência do pressuposto fático invocado.',
'é irrelevante por se tratar de ato discricionário, cuja validade independe da veracidade dos fatos declarados.',
'é sanada pela simples retirada posterior do texto, que torna existente o risco na data de edição do ato.',
'converte o fato em finalidade, impedindo controle sobre o pressuposto técnico que fundamentou a restrição.',
'dispensa avaliar o risco, pois competência e publicação bastam para demonstrar o motivo factual indicado.'
], 'Pela teoria dos motivos determinantes, a Administração se vincula aos motivos que declara para o ato. A discricionariedade não torna irrelevante a inexistência do fato indicado como fundamento exclusivo. Exposição das razões é motivação; os pressupostos de fato e de direito são o motivo.',[
'Discricionariedade não legitima motivo declarado inexistente.',
'Apagar o texto não cria retroativamente o fato faltante.',
'Motivo e finalidade são elementos distintos.',
'Competência e publicação não provam o risco técnico.'
]);
add(127,'Elementos do ato administrativo: objeto e efeitos jurídicos','Conceito de objeto era completado com rótulo; distinguir conteúdo de pressupostos e exteriorização.',
'Autoridade competente concede licença após verificar fatos e requisitos jurídicos; a decisão é publicada e permite ao interessado exercer a atividade delimitada. Ao identificar o objeto desse ato, o parecer deve apontar:',[
'o conteúdo jurídico de permitir o exercício da atividade, distinguindo-o dos fatos e fundamentos que justificaram a concessão.',
'os fatos verificados na instrução, pois os pressupostos do deferimento se confundem com o efeito jurídico imediato.',
'a publicação da decisão, pois o modo de divulgação substitui o conteúdo da licença para definir seu objeto.',
'a competência da autoridade, pois a atribuição para decidir constitui o efeito jurídico concedido ao destinatário.',
'a finalidade geral da política, pois o objetivo público dispensa identificar o conteúdo concreto da licença.'
], 'Objeto é o conteúdo ou efeito jurídico imediato: a permissão decorrente da licença no caso. Os pressupostos são o motivo; a finalidade é o fim público; competência e forma de exteriorização não se confundem com esse conteúdo. O ato precisa ter objeto lícito, possível e determinado ou determinável.',[
'Pressupostos fáticos integram o motivo, não o conteúdo concedido.',
'Divulgação não é o efeito jurídico autorizado pela licença.',
'Atribuição da autoridade é competência.',
'A finalidade pública não substitui o objeto concreto.'
]);
add(128,'Presunções de legitimidade e de veracidade dos atos administrativos','Redação antiga fundia validade e verdade; separar o alcance das presunções.',
'Relatório fiscal registra fatos observados e subsidia ato restritivo. Na discussão, distingue-se presunção de veracidade do relato e presunção de legitimidade do ato, ambas sujeitas a controle. A distinção adequada é:',[
'a primeira se refere às afirmações de fato, e a segunda à conformidade jurídica, sem impedir impugnação fundamentada.',
'a primeira torna o relato imune à prova contrária, enquanto a segunda afasta a necessidade de competência legal.',
'a primeira permite executar materialmente a sanção, enquanto a segunda substitui o pressuposto fático não observado.',
'a primeira se refere ao fim público, enquanto a segunda atribui ao agente direito pessoal sobre os efeitos do ato.',
'a primeira só existe após sentença judicial, enquanto a segunda depende de aceitação do administrado para produzir efeitos.'
], 'Veracidade se relaciona às afirmações de fato feitas no exercício da função; legitimidade, à conformidade do ato ao ordenamento. As presunções são relativas e não substituem requisitos legais, nem se confundem com autoexecutoriedade. Não tornam o relato imune a contestação ou prova contrária.',[
'Confere caráter absoluto à veracidade e dispensa indevidamente competência.',
'Execução material é atributo distinto; legitimidade não cria fatos faltantes.',
'Finalidade pública e patrimônio pessoal não definem as presunções.',
'As presunções não dependem desses marcos de sentença e aceitação.'
]);
add(129,'Lei 9.784/1999, art. 45; autoexecutoriedade e urgência','Quatro distratores de supressão irrestrita de direitos; aplicar risco iminente e limites do contraditório diferido.',
'Estrutura em via pública ameaça desabar imediatamente sobre pedestres. Autoridade competente, em decisão motivada, adota contenção cautelar proporcional sem aguardar manifestação prévia do responsável, preservando posterior contraditório. No regime do art. 45:',[
'o risco iminente admite providência cautelar motivada sem prévia manifestação, sem eliminar o controle e a defesa posteriores.',
'a cautela exige audiência prévia mesmo diante do risco iminente, pois o art. 45 não admite diferir a manifestação.',
'a urgência torna a contenção uma sanção definitiva, dispensando o processo necessário à responsabilização posterior.',
'a falta de audiência anterior retira a competência, mesmo que a medida seja cautelar e expressamente motivada.',
'a contenção só é possível após sentença, pois medida administrativa urgente equivale ao exercício de jurisdição penal.'
], 'O art. 45 autoriza providências acauteladoras motivadas em risco iminente sem prévia manifestação do interessado. O diferimento não afasta proporcionalidade, competência, controle e garantias posteriores. A contenção protetiva não se confunde com aplicação definitiva de penalidade.',[
'A hipótese de risco iminente é justamente contemplada no art. 45.',
'Medida cautelar não substitui o processo de sanção.',
'Diferimento admitido pela lei não elimina a competência.',
'A cautela administrativa delimitada não é jurisdição penal nem exige essa sentença.'
]);
add(130,'Atributos dos atos administrativos: imperatividade e autoexecutoriedade','Imperatividade era respondida por frase curta entre negativas evidentes; separar imposição e execução material.',
'Órgão emite ordem legal e válida de interdição, que impõe obrigação ao destinatário independentemente de concordância. Em discussão separada, examina-se se poderá realizar diretamente cada providência material. A primeira característica descrita corresponde:',[
'à imperatividade, sem que dela decorra poder de executar materialmente toda medida de cumprimento.',
'à autoexecutoriedade, que se confunde com imposição unilateral e dispensa examinar a base de cada execução material.',
'à bilateralidade contratual, pois a obrigação só se aperfeiçoa com a concordância posterior do destinatário.',
'à presunção absoluta de legitimidade, pois a imposição impede contestar o ato perante a Administração.',
'à delegação de competência, porque a imposição transfere ao destinatário a atribuição jurídica de decidir a interdição.'
], 'Imperatividade é aptidão de certos atos para impor obrigações unilateralmente, independentemente da concordância do destinatário. Não equivale a poder geral de execução material direta, cuja admissibilidade exige exame próprio. A obrigação imposta continua sujeita a controle e não transfere competência ao administrado.',[
'Imposição e execução direta são atributos distintos.',
'O comando afasta formação contratual por adesão do destinatário.',
'Não há presunção absoluta nem imunidade a impugnação.',
'O destinatário fica obrigado, sem se tornar autoridade competente para decidir.'
]);
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Administrativo_Ajustes_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===1).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-administrativo').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);if(!old)throw Error('Número inexistente '+r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'administrativo-ajustes-20261211-l1'},decision:'rewrite_after_individual_reading',finding:r.finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:false,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13303.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8987cons.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=ARE&incidente=4652910&numeroTema=1199',
'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm',
'https://portal.stf.jus.br/jurisprudenciarepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4255687&numeroProcesso=693456&numeroTema=531',
'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=26&sumula=1227',
'https://scon.stj.jus.br/SCON/sumanot/toc.jsp?livre=%40num%3D%27525%27'
];
fs.writeFileSync('dist/assets/administrativo-ajustes-lote1.js','// Lote 1: 50 reparos após leitura e decisão individual.\nexport const administrativoAjustesLote1 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Administrativo_Ajustes_Lote_1_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline,count:50,method:'Leitura de todas as opções, comando e explicação dos 50 originais; decisão individual de reescrita, resolução fundamentada e razões específicas de descarte. Ordem de alternativas embaralhada e persistida, sem preenchimento automático.',sources,normativeCutoff:'2026-12-11',scope:'Corrige as ambiguidades de 1, 120 e 190 e os distractores desconectados; dá objetivos próprios aos pares sobre princípios, organização e atributos. Mantém o tema histórico de concessões sem expandir seu quantitativo.',limits:'Lote parcial: 150 candidatos e 100 provisórios ainda não conferidos nesta rodada. Não declara encerramento de Administrativo nem dificuldade psicometricamente uniforme.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
