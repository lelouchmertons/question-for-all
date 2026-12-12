import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='ce9e298',temp='dist/assets/.administrativo-l3-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons,classification)=>rows.push({n,basis,finding,stem,options,explanation,reasons,classification});
add(181,'Lei 9.784/1999, art. 53; STF, Súmula 473','Repetia validade e inconveniência da 135; aplicar limite do direito adquirido à autotutela de mérito.',
'Ato válido constitui direito adquirido individual, reconhecido no processo. A autoridade pretende retirá-lo exclusivamente por nova conveniência, sem ilegalidade ou outra causa legal que alcance esse direito. A invocação de autotutela:',[
'não afasta o limite do direito adquirido, que deve ser respeitado na revogação por mérito.',
'permite a retirada porque a nova conveniência converte o direito adquirido em simples expectativa.',
'exige chamar a retirada de anulação, pois a mudança de preferência prova ilegalidade originária.',
'permite a retirada se houver publicidade, que substitui a proteção material do direito adquirido.',
'autoriza renúncia unilateral ao direito pelo gestor, pois o titular do ato favorável é a própria Administração.'
], 'A autotutela de mérito não é poder ilimitado. O art. 53 e a Súmula 473 ressalvam direitos adquiridos na revogação. O caso fixa ato válido e direito adquirido, sem outra causa jurídica de retirada; nova preferência, publicação ou alteração do nome do ato não eliminam esse limite.',[
'Conveniência posterior não rebaixa por si o direito já adquirido.',
'Perda de conveniência não demonstra vício originário.',
'Publicação não substitui a proteção ao direito adquirido.',
'O gestor não pode renunciar em nome do particular ao direito reconhecido.'
]);
add(182,'CF, art. 5º, XXXV; controle judicial e efeitos da retirada administrativa','Controle judicial vinha como regra genérica; examinar efeitos passados após revogação.',
'Administração revoga ato restritivo para o futuro por conveniência. Particular mantém pedido judicial de reparação por dano anterior, alegando ilegalidade do ato no período em que vigorou. A defesa sustenta que a revogação impede esse exame. No recorte indicado:',[
'a retirada prospectiva não impede, por si, examinar a legalidade anterior e os pressupostos da reparação pedida.',
'a revogação torna o ato válido desde a origem por decisão judicial implícita, impedindo a pretensão reparatória.',
'a retirada elimina o dano já ocorrido, dispensando verificar a alegação do particular sobre seus efeitos passados.',
'o Judiciário só pode escolher nova conveniência futura, ficando proibido de examinar a legalidade anterior.',
'a revogação transfere ao gestor competência definitiva para julgar o pedido de indenização contra a vontade do lesado.'
], 'Revogação não é declaração judicial de validade nem apaga efeitos passados ou dano alegado. A pretensão delimitada continua exigindo exame dos pressupostos jurídicos da reparação. Isso não autoriza o juiz a substituir livremente a conveniência administrativa quanto ao futuro.',[
'Não há decisão judicial implícita ou imunidade retroativa decorrente da revogação.',
'Dano anterior não desaparece pelo encerramento de efeitos futuros.',
'Inverte o alcance do controle de legalidade.',
'Autotutela não elimina a tutela judicial da pretensão do lesado.'
]);
add(183,'CF, arts. 70 e 71, I e II','Identificava o TCU entre órgãos distantes; distinguir parecer e julgamento de contas.',
'No controle externo federal, comparam-se as contas anuais do Presidente da República e as contas de administrador responsável por recursos públicos. Afirmar que o TCU julga ambas exatamente pelo mesmo instrumento:',[
'confunde apreciar as primeiras mediante parecer prévio com julgar as contas dos administradores nos termos constitucionais.',
'é correto porque auxílio ao Congresso significa julgar definitivamente as contas anuais do Presidente.',
'é incorreto porque o TCU só emite parecer e não tem competência constitucional para julgar contas de administradores.',
'é correto porque a natureza anual afasta a distinção entre titular do Executivo e demais responsáveis.',
'é incorreto porque a competência do TCU depende de autorização individual do Congresso para cada exame de contas.'
], 'O art. 71 distingue apreciar contas anuais do Presidente com parecer prévio e julgar contas de administradores e demais responsáveis na hipótese constitucional. A atuação como auxiliar do controle externo não transforma os instrumentos nem exige autorização parlamentar individual para cada exercício de competência.',[
'O parecer prévio não equivale ao julgamento parlamentar das contas presidenciais.',
'O inciso II atribui competência de julgamento das contas dos responsáveis.',
'Periodicidade anual não apaga a distinção constitucional.',
'As competências decorrem da Constituição, sem essa autorização individual geral.'
]);
add(184,'CF, art. 71, III','Exceção de registro era nominal; separar dispensa de registro e imunidade ao controle.',
'Gestor sustenta que nomeação para cargo em comissão, por não se sujeitar ao registro previsto no art. 71, III, fica livre de fiscalização sobre legalidade da despesa e observância dos requisitos constitucionais. A conclusão:',[
'amplia indevidamente a exceção de registro, que não constitui imunidade geral à fiscalização do ato e da despesa.',
'é correta porque dispensar registro elimina a competência de controle sobre o vínculo comissionado.',
'é correta se a exoneração for livre, pois essa característica substitui os requisitos legais de nomeação.',
'só é incorreta se o ocupante pedir registro, pois a fiscalização depende da iniciativa do beneficiário.',
'é correta porque a exceção também afasta controle judicial de lesão a direito relacionado à nomeação.'
], 'A Constituição excepciona nomeações para cargo em comissão da apreciação para registro de admissões. Não dispensa legalidade, controles de despesa e demais limites constitucionais. Livre nomeação não equivale a dispensa de requisitos nem torna o ato imune à jurisdição.',[
'Exceção de registro não elimina toda fiscalização.',
'Livre exoneração e requisitos válidos são compatíveis e distintos.',
'O controle não depende de pedido do ocupante.',
'A exceção não afasta a garantia de controle judicial.'
]);
add(185,'CF, art. 74, § 1º','Controle interno era só localização organizacional; aplicar dever de comunicar irregularidade ao TCU.',
'Responsáveis pelo controle interno federal tomam conhecimento de irregularidade. A chefia manda guardar o achado apenas no arquivo, sem ciência ao TCU, por considerar facultativa essa comunicação. O art. 74, § 1º:',[
'impõe dar ciência ao TCU, sob pena de responsabilidade solidária, sem reduzir o dever a opção da chefia.',
'permite omitir a comunicação se a irregularidade tiver sido registrada internamente, pois o registro substitui a ciência externa.',
'exige aguardar condenação penal definitiva antes de comunicar, para não antecipar juízo de responsabilidade.',
'autoriza substituir a ciência por relatório anual genérico, sem indicar a irregularidade encontrada.',
'só exige a ciência depois de requisição formal do TCU, pois o controle interno não pode comunicá-la de ofício.'
], 'Os responsáveis pelo controle interno devem dar ciência de irregularidade ou ilegalidade ao Tribunal de Contas da União, conforme o § 1º do art. 74. O dispositivo prevê responsabilidade solidária pela omissão. Arquivo interno e preferência da chefia não substituem a comunicação constitucionalmente exigida.',[
'Registro interno não equivale à ciência do Tribunal.',
'A Constituição não condiciona esse dever a condenação penal.',
'Relatório genérico que omite o achado não comunica a irregularidade ao órgão competente.',
'A Constituição impõe ciência sem condicioná-la a prévia requisição do Tribunal.'
]);
add(186,'CF, art. 74, § 2º','Controle social era uma lista entre poderes inexistentes; aplicar legitimidade sem dano pessoal.',
'Cidadão pretende denunciar irregularidade ao TCU na forma da lei. Não demonstra prejuízo individual, mas apresenta fatos relativos ao emprego de recursos federais. O órgão exige prova de lesão patrimonial própria como condição constitucional de legitimidade. A exigência:',[
'não decorre do art. 74, § 2º, que não limita a denúncia de cidadão à defesa de patrimônio pessoal.',
'é necessária porque controle externo só pode ser provocado por quem seja credor da Administração.',
'é necessária se não houver vínculo funcional, pois cidadãos sem cargo não podem denunciar aplicação de recursos.',
'restringe a denúncia ao partido ou sindicato, pois cidadão individual só poderia atuar por ação popular judicial.',
'só seria dispensada se a irregularidade fosse crime, pois desvios administrativos não penais ficariam fora do controle.'
], 'A Constituição legitima cidadão, partido político, associação ou sindicato a denunciar irregularidades ou ilegalidades ao TCU, na forma da lei. Não exige do cidadão prova de prejuízo patrimonial próprio. Isso não dispensa requisitos legais de apresentação e exame da denúncia.',[
'A legitimidade não está restrita a credores.',
'Cargo público não é condição de legitimidade do cidadão.',
'A Constituição também confere legitimidade ao cidadão individual para denunciar.',
'A denúncia constitucional não se restringe a fatos criminosos.'
]);
add(187,'Lei 9.784/1999, art. 54, § 1º','Área chamava decadência de prescrição; repetir cinco anos não testava efeitos contínuos.',
'Ato federal favorável gera pagamentos mensais contínuos. Sem má-fé comprovada ou particularidade que afaste a regra legal, discute-se o termo inicial do prazo para anular. O parecer reinicia cinco anos a cada pagamento para rever integralmente o ato concessório. Pelo art. 54, § 1º:',[
'o prazo decadencial conta-se da percepção do primeiro pagamento, não se reiniciando integralmente a cada prestação.',
'o prazo reinicia integralmente a cada mês, pois a continuidade torna irrelevante a primeira percepção.',
'o prazo começa apenas depois do último pagamento, mantendo o ato concessório sujeito a anulação indefinida enquanto houver parcelas.',
'o prazo é prescricional de trinta dias e começa quando o beneficiário pede revisão do ato.',
'o prazo depende da aceitação do setor de controle, pois só sua assinatura cria efeitos patrimoniais contínuos.'
], 'Nos efeitos patrimoniais contínuos, o art. 54, § 1º, fixa a percepção do primeiro pagamento como termo inicial da decadência para anulação do ato favorável. Não se deve confundir esse exame do ato concessório com outros regimes de cobrança de parcelas. O caso afasta má-fé e exceções.',[
'O § 1º escolhe a primeira percepção, sem renovação integral mensal.',
'A continuidade não posterga o início até cessar o pagamento.',
'Confunde natureza, prazo e marco que a lei estabelece.',
'Assinatura do controle não substitui o termo legal.'
],{topic:'Controle da Administração',area:'Decadência e efeitos patrimoniais contínuos'});
add(188,'Lei 9.784/1999, art. 64','Repetia defesa já cobrada na 147; aplicar anulação parcial a capítulos autônomos.',
'Após processo regular, recurso identifica vício em um de dois capítulos autônomos de decisão administrativa. A parte não viciada é separável e permanece juridicamente válida. Sem motivo para desfazê-la, o órgão afirma que só pode anular o conjunto inteiro. Pelo art. 64:',[
'a anulação pode ser parcial, respeitada a separabilidade e a competência para apreciar a decisão.',
'a anulação deve atingir o conjunto, pois a lei só admite modificação parcial quando o ato é válido.',
'a invalidade de um capítulo transfere ao interessado a competência para decidir sobre o outro.',
'a parte válida deve ser revogada por ilegalidade, pois revogação e anulação são instrumentos equivalentes.',
'a separabilidade dispensa fundamentação, pois anular parcialmente não é decisão administrativa.'
], 'O art. 64 admite confirmar, modificar, anular ou revogar total ou parcialmente a decisão recorrida dentro da competência. A possibilidade de preservar parte separável válida deve ser distinguida da extensão de vício que contamine o conjunto. O caso fixa autonomia entre os capítulos.',[
'A lei prevê expressamente anulação parcial.',
'Não há transferência de competência ao destinatário.',
'Revogação por mérito não é sinônimo de anulação por ilegalidade.',
'A decisão parcial também exige fundamentação adequada.'
]);
add(189,'LINDB, art. 28','Responsabilização por pressupostos legais era genérica; aplicar limite à responsabilidade pessoal por parecer.',
'No exame de responsabilidade pessoal por opinião técnica, a imputação se funda exclusivamente no art. 28 da LINDB. A prova identifica erro leve, sem dolo ou erro grosseiro. O relatório considera suficiente a mera discordância posterior com o parecer. Nesse enquadramento:',[
'faltam os pressupostos subjetivos exigidos pelo dispositivo, sem que discordância posterior os substitua.',
'o erro leve basta porque o art. 28 estabelece responsabilidade pessoal objetiva por opinião técnica.',
'o dolo é presumido da discordância, tornando desnecessário examinar o contexto em que o parecer foi emitido.',
'a falta de erro grosseiro só impede responsabilidade penal, sem repercutir no critério pessoal do art. 28.',
'a assinatura do parecer dispensa o elemento subjetivo, pois a voluntariedade é a única condição prevista no art. 28.'
], 'O art. 28 estabelece responsabilidade pessoal por decisões ou opiniões técnicas em caso de dolo ou erro grosseiro. Mera discordância posterior ou erro leve não substituem esses pressupostos no enquadramento delimitado. Isso não resolve automaticamente hipóteses de outros regimes ou fatos não narrados.',[
'O dispositivo não institui responsabilidade pessoal objetiva.',
'Discordância não prova dolo.',
'A regra foi invocada para a responsabilidade pessoal descrita, não apenas para tipo penal.',
'Assinar voluntariamente não elimina as condições do art. 28.'
]);
add(191,'CF, art. 37, § 6º; responsabilidade por ato lícito','Dano e nexo repetiam a 7; examinar licitude e sacrifício especial e anormal.',
'Atuação estatal lícita em benefício coletivo causa a particular prejuízo especial e anormal comprovado, com nexo demonstrado e sem excludente. O Estado nega indenização apenas porque não houve ilegalidade. A justificativa:',[
'não é suficiente: a licitude do ato não exclui, por si, responsabilidade diante dos demais pressupostos delimitados.',
'é suficiente porque responsabilidade objetiva só alcança ato ilícito com dolo comprovado do agente.',
'é suficiente porque finalidade coletiva torna indistinto o prejuízo especial suportado pelo particular.',
'dispensa analisar dano e nexo, pois eles só importam quando existe condenação criminal anterior.',
'só poderia ser afastada por contrato prévio com a vítima, pois ato lícito não geraria obrigação extracontratual.'
], 'Responsabilidade estatal não pressupõe invariavelmente ilicitude do ato. Atuação lícita pode impor sacrifício especial e anormal, juridicamente indenizável com os demais pressupostos. A hipótese não trata de mero incômodo geral nem cria dever de reparar sem dano e nexo.',[
'Nem ilicitude nem dolo são exigências universais desse regime.',
'Benefício coletivo não elimina o sacrifício individual especial provado.',
'Os pressupostos civis não dependem dessa condenação.',
'A responsabilidade descrita não depende de contrato prévio com a vítima.'
]);
add(192,'CF, art. 37, § 6º; risco administrativo','Excludente era nominal; distinguir culpa exclusiva comprovada e responsabilidade objetiva.',
'Na apuração de dano, prova suficiente demonstra que a conduta exclusiva da vítima foi sua causa, sem contribuição causal da atuação estatal. Ela invoca responsabilidade objetiva para dispensar o nexo com o Estado. O argumento:',[
'confunde dispensa de culpa com dispensa de nexo, que continua necessário e foi afastado na hipótese.',
'é correto porque responsabilidade objetiva mantém indenização mesmo quando o Estado não contribui causalmente.',
'é correto porque a participação da vítima teria efeito unicamente redutor, mesmo comprovada sua exclusividade causal.',
'é incorreto apenas se a vítima tiver contrato, pois sem contrato o nexo se presume de modo absoluto.',
'é correto se o dano tiver grande valor, pois a extensão econômica substitui a ligação causal com a Administração.'
], 'Risco administrativo não é seguro universal contra dano sem imputação causal. Culpa exclusiva da vítima, nas condições comprovadas, afasta o nexo necessário à responsabilidade estatal. Isso se distingue de contribuição concorrente, em que pode subsistir dever de reparar com redução.',[
'Objetividade não dispensa o nexo.',
'Exclusividade e concorrência têm consequências distintas.',
'Contrato não torna absoluta a presunção de nexo.',
'Valor do dano não cria ligação causal ausente.'
]);
add(193,'CF, art. 5º, XLIX; STF, Tema 592','Omissão era frase genérica; delimitar dever específico de proteção na custódia estatal.',
'Pessoa sob custódia estatal morre após risco conhecido e evitável. A instrução comprova inobservância do dever específico de proteção e nexo com o óbito. O Estado nega responsabilidade apenas porque o dano decorreu de omissão. Pelo Tema 592:',[
'a omissão não afasta a responsabilidade na hipótese de violação do dever específico de proteção demonstrada.',
'a omissão afasta o dever porque o regime constitucional só alcança ação física do agente sobre a vítima.',
'a custódia torna desnecessário verificar nexo, fazendo o Estado responder mesmo quando não existe ligação com sua atuação.',
'a responsabilidade depende de contrato de proteção entre detento e Estado, além da custódia já reconhecida.',
'a morte só pode gerar indenização após condenação criminal de todos os agentes que atuavam na unidade.'
], 'O Tema 592 reconhece responsabilidade estatal pela morte de detento em caso de inobservância do dever específico de proteção constitucional. O comando fixa violação e nexo, sem converter a custódia em responsabilidade automática por todo evento. A natureza omissiva, isoladamente, não exclui a hipótese.',[
'O dever específico de proteção pode fundar responsabilidade por omissão.',
'Nexo continua necessário e foi expressamente demonstrado.',
'O dever decorre da custódia e da Constituição, não desse contrato.',
'A tese não exige condenação criminal prévia de todos os agentes.'
]);
add(194,'CF, art. 5º, XLV; Lei 8.112/1990, art. 122, § 3º','Regresso por dolo ou culpa repetia a 41; aplicar limite patrimonial dos sucessores.',
'Comprovada responsabilidade civil regressiva de servidor federal, ele falece deixando herança inferior à dívida. A Fazenda pretende cobrar dos sucessores também o excedente em seus patrimônios pessoais, sem outra causa de responsabilidade própria. O limite aplicável:',[
'é o valor do patrimônio transmitido, sem transformar a sucessão em obrigação pessoal ilimitada pelo excedente.',
'é o valor integral da dívida em cada patrimônio pessoal, pois a obrigação civil se transmite sem limitação.',
'é zero mesmo havendo herança, pois a pessoalidade da pena elimina transmissão de obrigação de reparar dano.',
'é afastado se o sucessor tiver renda própria suficiente, pois a capacidade econômica ampliaria a obrigação recebida.',
'só incide após condenação penal do falecido, sem limitar dívida reconhecida por decisão civil.'
], 'A obrigação de reparar dano pode alcançar sucessores até o limite do patrimônio transmitido, conforme a Constituição e a Lei 8.112/1990. Não se transmite pena pessoal nem se cria, só pela herança, responsabilidade ilimitada dos herdeiros com seus bens próprios.',[
'A transmissão da obrigação está sujeita ao limite patrimonial.',
'Não se confunde obrigação reparatória com pena pessoal.',
'Capacidade econômica própria não amplia o limite da obrigação transmitida.',
'O limite também alcança a transmissão da obrigação civil de reparar.'
]);
add(195,'CF, art. 37, § 6º; STF, Tema 130','Pessoa prestadora respondia por nome de regime; aplicar dano a não usuário.',
'Ônibus de concessionária de transporte, conduzido em serviço, atinge pedestre. Há dano e nexo comprovados, sem excludente. A empresa exige prova de culpa porque o pedestre não era usuário do transporte. Segundo o Tema 130:',[
'a responsabilidade objetiva também alcança terceiro não usuário, nas condições do dano ligado à prestação.',
'a falta de bilhete exclui o regime constitucional e torna indispensável provar dolo do motorista.',
'o regime objetivo só pode ser aplicado a passageiro com contrato, mesmo quando o agente atuava no serviço.',
'a responsabilidade é transferida integralmente ao pedestre, pois não usuário não pode ser terceiro protegido.',
'a empresa só responde depois de condenação penal do motorista, requisito específico para vítima não passageira.'
], 'O Tema 130 alcança usuários e não usuários do serviço quanto à responsabilidade objetiva da prestadora privada. Não é a existência de bilhete ou contrato da vítima que define esse regime. Permanecem exigidos atuação do agente nessa qualidade, dano e nexo, com exame de excludentes.',[
'Bilhete não é condição para proteção do terceiro.',
'O regime também alcança não usuário.',
'O pedestre pode ser terceiro lesado pela prestação.',
'Não existe essa dependência penal como condição do regime.'
]);
add(196,'CF, art. 37, § 6º; atuação do agente nessa qualidade','Questão anterior podia confundir horário e nexo funcional; examinar atividade pública fora da jornada.',
'Fora do horário habitual, agente realiza atendimento público em nome do órgão, exercendo função demonstrada no caso, e causa dano ligado a esse atendimento. O ente nega responsabilidade apenas por não ser horário de expediente. Esse dado:',[
'não afasta por si a imputação, pois importa a atuação nessa qualidade e sua ligação com o dano, não apenas o relógio.',
'afasta a imputação porque fora do expediente nenhum comportamento pode ser atribuído ao órgão público.',
'converte o atendimento em contrato pessoal do agente, ainda que a atuação pública esteja demonstrada.',
'dispensa prova do dano se houver identificação funcional, pois a credencial cria indenização sem prejuízo.',
'afasta a imputação somente se o atendimento for gratuito, pois remuneração direta pela vítima define o nexo funcional.'
], 'O art. 37, § 6º, exige atuação do agente nessa qualidade. Horário é circunstância, não substituto da análise funcional e causal. O caso demonstra atendimento público e ligação com o dano, distinguindo-se de conduta estritamente pessoal sem relação com a função.',[
'Não há exclusão fundada exclusivamente no horário.',
'O comando demonstra função pública, não contratação pessoal.',
'Identificação não elimina a necessidade de dano.',
'Pagamento direto da vítima não é o critério constitucional.'
]);
add(197,'CF, art. 37, § 6º; STF, Tema 940','Repetia requisito do regresso; cobrar legitimidade na ação proposta pela vítima.',
'Vítima ajuíza ação reparatória diretamente contra servidor por dano que ele causou comprovadamente no exercício de atividade pública. Não se trata de demanda regressiva do ente. Considerado o Tema 940, a orientação é:',[
'a demanda deve ser dirigida à pessoa jurídica estatal, sendo o servidor parte ilegítima nessa ação direta da vítima.',
'a vítima pode impor solidariedade entre agente e Estado apenas pela qualidade funcional, independentemente da tese de legitimidade.',
'a ação direta é obrigatória contra o agente, ficando vedado demandar a pessoa jurídica quando o autor do fato é conhecido.',
'a ilegitimidade do agente impede regresso posterior, pois o Tema 940 o torna civilmente imune em todas as relações.',
'a demanda depende da concordância do servidor para alcançar o Estado, pois a vítima primeiro escolheu o polo pessoal.'
], 'No Tema 940, a ação por dano funcional deve ser proposta contra o Estado ou a pessoa jurídica privada prestadora de serviço público, sendo o autor do ato parte ilegítima na ação direta da vítima. A tese preserva regresso por dolo ou culpa; não cria imunidade pessoal para essa relação regressiva.',[
'A tese não confere essa solidariedade por escolha da vítima.',
'Conhecer o autor não substitui a pessoa jurídica legitimada.',
'Exclusão da ação direta não elimina regresso cabível.',
'O regime de legitimidade não depende de concordância pessoal.'
]);
add(198,'Código Civil, art. 945; risco administrativo','Culpa concorrente era só redução nominal; distinguir contribuição causal sem extinção automática.',
'Prova demonstra que atuação estatal e comportamento culposo da vítima contribuíram causalmente para o mesmo dano. Não há exclusividade de uma das causas. A defesa pede afastar integralmente a reparação só pela participação da vítima. No recorte:',[
'a contribuição concorrente pode fundamentar redução conforme sua relevância, não exclusão integral apenas por existir culpa da vítima.',
'a culpa da vítima exclui o dever mesmo quando a atuação estatal contribui, por ser irrelevante distinguir concorrência e exclusividade.',
'a responsabilidade objetiva impede considerar a contribuição da vítima, ainda que comprovada sua relação com o resultado.',
'a concorrência impõe indenização em dobro, porque duas condutas geradoras equivalem a dois danos integrais.',
'a redução exige percentual fixo de metade, sem examinar a contribuição causal e as circunstâncias apuradas.'
], 'Contribuição culposa concorrente pode reduzir a indenização segundo os elementos do caso, distinguindo-se de causa exclusiva da vítima. Responsabilidade objetiva não torna essa colaboração causal irrelevante. Não há percentagem universal de metade nem duplicação automática pelo número de condutas.',[
'Concorrência não é exclusividade.',
'Objetividade não dispensa análise das causas do dano.',
'Duas contribuições ao mesmo dano não o duplicam.',
'O ajuste não tem proporção fixa independente do caso.'
]);
add(199,'Código Civil, art. 935; independência entre responsabilidade civil e penal','Negava condenação penal prévia de forma abstrata; aplicar absolvição por insuficiência de provas.',
'Ação penal absolve agente por insuficiência de provas, sem negar definitivamente a existência do fato nem sua autoria. A vítima pretende produzir prova na demanda civil. O Estado sustenta que a absolvição impede de plano a reparação. A posição:',[
'atribui alcance excessivo à absolvição, pois o fundamento indicado não elimina, por si, a apuração dos pressupostos civis.',
'é correta porque o fundamento de insuficiência probatória equivale à negativa de fato e autoria também para a esfera civil.',
'é correta se não houver recurso penal, pois o trânsito transforma insuficiência de provas em negativa factual expressa.',
'é incorreta porque a absolvição prova responsabilidade civil automaticamente, dispensando dano e nexo.',
'é correta porque responsabilidade civil depende de pena criminal aplicada antes da instrução indenizatória.'
], 'O art. 935 distingue independência da responsabilidade civil e limites decorrentes de decisão criminal sobre existência do fato e autoria. Absolvição por insuficiência probatória, no contexto apresentado, não equivale a negar esses elementos. A pretensão civil continua sujeita à prova de seus próprios pressupostos.',[
'Fundamentos de absolvição não têm identidade de alcance.',
'Trânsito não altera o fundamento efetivamente decidido.',
'Ausência de impedimento não prova automaticamente o dever de reparar.',
'Pena anterior não é condição geral para instrução civil.'
]);
add(200,'CF, art. 37, § 6º; STF, Tema 362','Responsabilidade sem nexo era descarte evidente; aplicar tese sobre crime por foragido.',
'Pessoa foragida do sistema prisional pratica crime. Na ação indenizatória, não se demonstra nexo causal direto entre o momento da fuga e a conduta lesiva. A vítima considera suficiente provar a fuga anterior. No Tema 362, esse dado isolado:',[
'não basta para responsabilidade objetiva estatal sem o nexo causal direto exigido pela tese.',
'basta porque a fuga torna o Estado garantidor de cada conduta futura do foragido sem análise causal.',
'basta se a vítima não conhecer o autor do crime, pois a falta de identificação substitui o nexo.',
'elimina a necessidade de comprovar o dano, já que a fuga é o único requisito da reparação.',
'exige responsabilizar o agente prisional diretamente na ação da vítima, sem examinar atuação funcional ou culpa.'
], 'O Tema 362 afasta responsabilidade objetiva por crime do foragido quando não demonstrado nexo causal direto entre fuga e conduta. A existência de evasão anterior não é seguro universal contra condutas futuras. Não se deve presumir o nexo apenas do intervalo temporal nem dispensar dano e demais requisitos.',[
'A tese rejeita essa garantia irrestrita sem nexo.',
'Desconhecimento do autor não cria relação causal.',
'Dano continua sendo pressuposto próprio.',
'A ausência de nexo estatal não cria ação direta automática contra agente prisional.'
]);
add(201,'Lei 8.429/1992, art. 3º, caput','Voluntariedade repetia itens de dolo; aplicar exigência ao particular que participa do ato.',
'Empresa privada obtém vantagem indireta de conduta investigada como improbidade de agente público. A apuração não demonstra que ela induziu ou concorreu dolosamente para o ato. A acusação considera suficiente o benefício objetivo. Pelo art. 3º:',[
'o benefício isolado não substitui demonstrar induzimento ou concurso doloso para a responsabilidade do particular nessa hipótese.',
'o benefício dispensa elemento subjetivo porque a participação privada torna objetiva a responsabilização por improbidade.',
'a ausência de cargo impede responsabilizar particular mesmo quando ele induza dolosamente a prática.',
'a contratação prévia com o Estado é a única condição do concurso, dispensando contribuição para o ato.',
'a responsabilidade surge por ser fornecedora habitual do órgão, independentemente de contribuição dolosa para o ato.'
], 'O art. 3º alcança quem, não sendo agente público, induza ou concorra dolosamente para o ato de improbidade. Não basta deduzir essa atuação do benefício objetivo. A análise deve individualizar a contribuição e o elemento subjetivo, sem excluir particulares que preencham os requisitos legais.',[
'A lei não estabelece responsabilidade objetiva do particular.',
'A condição de agente público não é exigida do terceiro alcançado pelo art. 3º.',
'Contrato não substitui a contribuição dolosa.',
'Histórico de fornecimento não substitui contribuição dolosa para o ato.'
]);
add(202,'Lei 8.429/1992, art. 9º, caput','Enriquecimento era definido nominalmente; separar vantagem indevida e necessidade de dano público.',
'Servidor obtém dolosamente vantagem patrimonial indevida em razão da função. A apuração não demonstra perda patrimonial do erário no episódio. A defesa afirma que essa ausência, por si, impede enquadramento no art. 9º. A alegação:',[
'confunde os requisitos das figuras: a vantagem indevida funcional dolosa não depende, nesse tipo, de perda patrimonial estatal concomitante.',
'é correta porque o art. 9º exige a mesma perda efetiva prevista para lesão ao erário, além de enriquecimento.',
'é correta se a vantagem vier de particular, pois só valor retirado diretamente do Tesouro pode constituir enriquecimento ilícito.',
'é incorreta porque receber valor em razão do cargo dispensa apurar se a vantagem é indevida e dolosa.',
'é correta até condenação criminal por corrupção, que constitui requisito para aplicar o art. 9º.'
], 'O art. 9º exige vantagem patrimonial indevida mediante ato doloso em razão da atividade pública. Não se confunde com exigir perda efetiva do erário como elemento adicional dessa figura. O caso fixa indevido, dolo e nexo funcional, sem presumir improbidade do simples recebimento legítimo.',[
'Importa elemento do art. 10 como exigência universal do art. 9º.',
'A vantagem pode provir de particular e manter vínculo indevido com a função.',
'Vínculo funcional não substitui os demais elementos do art. 9º.',
'Condenação penal anterior não é condição geral desse enquadramento.'
]);
add(203,'Lei 8.429/1992, art. 10, caput e § 1º','Dano efetivo era já afirmado no enunciado; testar falta de perda apesar de infração formal.',
'Apura-se desrespeito a formalidade em contratação. Não houve perda patrimonial efetiva demonstrada. A acusação pretende enquadrar a conduta no art. 10 apenas presumindo dano da irregularidade formal, sem examinar outra figura. No recorte:',[
'a irregularidade não supre a perda patrimonial efetiva e comprovada exigida para essa modalidade de improbidade.',
'a falta de prova é irrelevante porque o art. 10 presume dano da violação formal, ainda que a prestação tenha sido integralmente recebida.',
'a acusação pode fixar dano hipotético por preferência pessoal, porque a lei dispensa critérios de apuração patrimonial.',
'a natureza formal exige condenação criminal antes de apurar o patrimônio, substituindo a demonstração de perda.',
'o dolo do gestor permite presumir a perda, ainda que o conjunto probatório não mostre redução patrimonial.'
], 'O art. 10 requer perda patrimonial efetiva e comprovada, além de dolo e demais pressupostos. A inobservância formal sem perda efetiva não autoriza ressarcimento por dano presumido. A conclusão não elimina exame de outras responsabilidades ou tipos quando seus elementos forem demonstrados.',[
'Violação formal não cria automaticamente perda efetiva.',
'O dano não é livre estimativa pessoal sem prova e critérios.',
'Condenação criminal não substitui a demonstração do dano exigido.',
'A prova do dolo não substitui a demonstração da perda exigida pelo art. 10.'
]);
add(204,'Lei 8.429/1992, art. 11, caput','Negava genericamente ilegalidade igual a improbidade; examinar tipicidade ainda que haja dolo.',
'Acusação demonstra conduta dolosa contrária a dever administrativo, mas não a enquadra em nenhuma conduta prevista no art. 11 nem em tipo de lei especial. Afirma bastar a ofensa abstrata à moralidade para aplicar o art. 11. Quanto à tipicidade:',[
'a invocação abstrata do princípio não substitui o enquadramento em conduta legalmente prevista, mesmo demonstrado dolo.',
'o dolo supre a falta de enquadramento porque o art. 11 conserva cláusula ilimitada de reprovação moral.',
'a acusação pode criar por analogia tipo sancionador novo, desde que a conduta pareça tão grave quanto as previstas.',
'a moralidade transforma a infração em lesão ao erário sem exigir dano, permitindo aplicar o art. 10 em lugar do art. 11.',
'a discordância política da autoridade competente é elemento suficiente para reconhecer a tipicidade ausente.'
], 'No regime atual, conduta dolosa e tipicidade devem ser examinadas conjuntamente. Não basta reprovar genericamente o comportamento por violação a princípio: é necessário enquadramento legal. O caso exclui tipo especial e não autoriza analogia para criar infração sancionadora.',[
'Dolo não cria tipo legal inexistente.',
'Analogia não pode instituir nova infração sancionadora.',
'Ofensa abstrata não demonstra perda patrimonial do art. 10.',
'Discordância política não é fonte de tipicidade.'
]);
add(205,'Lei 8.429/1992, art. 12, caput','Proporcionalidade era identificada entre extremos; aplicar possibilidade de sanções isoladas e motivação.',
'Juízo reconhece ato de improbidade e, após individualização, aplica isoladamente uma sanção legal proporcional. O recurso sustenta que todas as sanções da categoria devem ser cumuladas por força do reconhecimento do ato. Segundo o art. 12:',[
'a cumulação não é automática: as sanções podem ser isoladas ou cumulativas, conforme a gravidade e os requisitos legais.',
'a cumulação é obrigatória porque o reconhecimento de improbidade elimina o dever de individualizar a resposta.',
'a aplicação isolada só é possível por autorização do réu, que escolhe a modalidade de sanção substitutiva.',
'a aplicação isolada exige criar pena não prevista, pois a lei não permite selecionar entre consequências enumeradas.',
'a gravidade permite aplicar sanção inexistente na lei, compensando a ausência de cumulação das demais.'
], 'O art. 12 admite sanções isoladas ou cumulativas conforme a gravidade, com observância dos requisitos aplicáveis. A escolha deve ser individualizada e fundamentada, sem gerar cumulação universal nem autorização para criar sanção nova. Reconhecer o ato não encerra a análise da resposta adequada.',[
'Individualização permanece necessária.',
'O réu não recebe poder de escolher a resposta judicial.',
'A lei permite aplicação isolada de sanção prevista.',
'Gravidade não cria espécie sancionatória fora da lei.'
]);
add(206,'Lei 8.429/1992, art. 17-D','Natureza da ação era mera classificação; diferenciar correção geral de política e sanção pessoal.',
'Demanda usa a ação de improbidade apenas para alterar opção de política pública por considerá-la inadequada, sem imputar ato ímprobo tipificado para sanção pessoal. Invoca o art. 17-D como via geral de controle. A leitura:',[
'não corresponde ao dispositivo, que caracteriza a ação como repressiva e sancionatória, sem convertê-la em controle geral de políticas públicas.',
'corresponde ao dispositivo porque a ação substitui indistintamente as vias coletivas de controle da legalidade.',
'corresponde ao dispositivo desde que exista discordância social relevante, que dispensa conduta individual tipificada.',
'é insuficiente apenas pela falta de vínculo contratual com o réu, único requisito adicional da ação de improbidade.',
'corresponde ao dispositivo porque o caráter sancionador amplia a competência para revisar políticas em abstrato mesmo sem imputação tipificada.'
], 'O art. 17-D define natureza repressiva e sancionatória, destinada à aplicação de sanções pessoais, e afasta uso da improbidade como controle genérico da legalidade de políticas. A tutela cabível por outras vias deve observar seu regime próprio. Isso não dispensa apurar improbidade quando efetivamente imputada.',[
'A ação não substitui indistintamente as vias coletivas.',
'Discordância social não substitui os elementos de ato ímprobo.',
'Vínculo contratual não é esse requisito universal de cabimento.',
'Ausência de imputação sancionadora não cria competência geral por essa via.'
]);
add(207,'Lei 14.133/2021, arts. 5º e 9º, I','Listagem de princípios com opções sem nexo; testar preferência territorial sem hipótese legal.',
'Edital reserva participação a fornecedores sediados no município apenas por preferência da gestão, sem hipótese legal de tratamento diferenciado aplicável ou necessidade ligada ao objeto. A defesa invoca transparência da restrição. Nesse contexto:',[
'divulgar a preferência não a legitima, pois a restrição territorial deve observar os limites de isonomia e competitividade.',
'a transparência basta para validar a preferência local, mesmo ausente fundamento jurídico para a restrição.',
'a localização substitui habilitação técnica, pois sede próxima comprova aptidão para executar o objeto.',
'a preferência pessoal se torna critério objetivo por constar do edital, dispensando controlar sua legalidade.',
'a homologação futura impedirá questionar a restrição, porque o julgamento transforma o edital em lei.'
], 'A Lei 14.133/2021 veda distinções indevidas e circunstâncias que restrinjam ou frustrem a competição, observadas hipóteses legais específicas. O comando afasta fundamento normativo e pertinência da restrição. Publicidade da exigência não resolve seu defeito material.',[
'Publicidade e legalidade são exigências distintas.',
'Sede não substitui demonstração de capacidade técnica.',
'Critério escrito não se torna lícito apenas por ser verificável.',
'Homologação não transforma edital em lei nem o imuniza ao controle.'
]);
add(208,'Lei 14.133/2021, arts. 11, I, e 34, § 1º','Mais vantajosa era frase isolada; examinar ciclo de vida sem subjetivismo posterior.',
'Comparação planejada usa critérios objetivos previamente definidos para custos de aquisição, manutenção e operação no ciclo de vida do objeto. Licitante sustenta que o menor desembolso inicial deve prevalecer, ignorando os demais custos admissíveis e mensuráveis. A seleção vantajosa:',[
'pode considerar o ciclo de vida nos parâmetros legais, sem reduzir a vantagem ao preço inicial isolado.',
'exige desprezar custos posteriores, pois o art. 11 limita a vantagem à primeira parcela paga.',
'autoriza escolher proposta por preferência não divulgada, bastando mencionar o ciclo de vida depois da disputa.',
'obriga adquirir o item mais caro, pois maior preço inicial presume menor custo de manutenção.',
'dispensa comprovar mensuração, porque a referência à sustentabilidade substitui a comparação objetiva.'
], 'A lei considera o resultado mais vantajoso inclusive quanto ao ciclo de vida e admite custos indiretos objetivamente mensuráveis, conforme disciplina pertinente. Não se cria liberdade subjetiva nem preferência automática por maior preço. O caso fixa planejamento e parâmetros prévios para a comparação.',[
'A lei não limita a vantagem ao desembolso inicial.',
'O critério não pode ser improvisado depois da disputa.',
'Preço alto não prova custo global menor.',
'A mensuração objetiva continua necessária.'
]);
add(209,'Lei 14.133/2021, art. 11, parágrafo único','Governança era identificação nominal; testar responsabilidade da alta administração e apoio operacional.',
'Alta administração atribui tarefas operacionais de contratação a equipe especializada e afirma que, por isso, deixa de responder pela instituição de governança, riscos e controles internos. No art. 11, parágrafo único:',[
'a distribuição operacional não elimina sua responsabilidade pela governança e pelos processos de risco e controle previstos.',
'a especialização transfere integralmente a governança ao agente de contratação, dispensando atuação da alta administração.',
'a governança só surge após dano, pois controles prévios são incompatíveis com autonomia da equipe.',
'a equipe passa a fixar a estratégia institucional sem supervisão, porque executar atos afasta a competência estratégica da alta administração.',
'a existência de auditoria externa substitui mecanismos internos de avaliação e monitoramento exigíveis.'
], 'O parágrafo único atribui à alta administração responsabilidade pela governança das contratações, com processos de gestão de riscos e controles internos. Apoio técnico e distribuição de tarefas não apagam esse encargo. Auditoria externa e autonomia operacional não substituem a direção e o monitoramento pertinentes.',[
'Execução especializada não transfere integralmente o encargo legal.',
'Governança inclui prevenir, não apenas reagir ao dano.',
'Atuação operacional não equivale à direção institucional integral.',
'Controle externo não elimina os mecanismos internos.'
]);
add(210,'Lei 14.133/2021, art. 7º, § 1º','Segregação era nomeada sem avaliar o risco concreto da acumulação.',
'Mesmo agente é designado simultaneamente para funções cujo acúmulo permite ocultar seus próprios erros na contratação. O processo não examina esse risco e justifica a concentração apenas pela rapidez. Quanto à segregação de funções:',[
'a rapidez não afasta o dever de tratar a acumulação de funções suscetíveis a risco, nos termos do art. 7º, § 1º.',
'a concentração é legítima se o agente for experiente, pois sua confiança pessoal substitui a análise do risco.',
'a designação sob nomes diferentes resolve o problema, mesmo quando a pessoa concentra as funções sensíveis.',
'a segregação exige cargos de órgãos distintos em cada tarefa, dispensada a análise da estrutura e dos riscos.',
'o controle posterior dispensa segregação, pois erros só podem ser ocultados depois da conclusão do contrato.'
], 'A segregação busca reduzir a possibilidade de ocultação de erros e fraudes, vedando designação simultânea nas funções mais suscetíveis a riscos nas condições legais. Não se resume ao nome dos postos nem à confiança pessoal. O caso fixa concentração arriscada, sem afirmar que toda acumulação funcional seja idêntica.',[
'Experiência não substitui o tratamento do risco identificado.',
'Alterar o nome das tarefas não distribui as funções entre pessoas.',
'A regra não impõe essa estrutura externa universal por tarefa.',
'Prevenção não é substituída pelo exame posterior.'
]);
add(211,'Lei 14.133/2021, arts. 12, VII, e 72, I','Formalização da demanda era mero nome; distinguir necessidade documentada e autorização de contratar.',
'Unidade formaliza demanda, descrevendo necessidade de contratação. Sem os demais documentos e decisões exigíveis, o gestor trata essa formalização como autorização bastante para escolher fornecedor e assinar contrato. A função do documento:',[
'não substitui a instrução e a autorização exigidas, embora sirva de base ao planejamento da necessidade.',
'equivale à homologação da seleção, pois descrever a necessidade já define o vencedor.',
'dispensa justificativa de preço porque o pedido da unidade torna o custo ofertado compatível com o mercado.',
'substitui a demonstração de cabimento da contratação direta, mesmo sem hipótese legal.',
'converte a demanda em contrato bilateral, dispensando manifestação da autoridade e do fornecedor.'
], 'Formalizar a demanda integra o planejamento e pode compor a instrução da contratação direta nos termos legais. O documento não contém, por si, todas as análises, justificativas e autorizações necessárias. Não define fornecedor vencedor nem transforma necessidade em contrato.',[
'Demanda não é decisão de adjudicação ou homologação.',
'A necessidade não comprova o preço de mercado.',
'Contratação direta exige fundamento próprio e instrução.',
'Documento interno de demanda não constitui sozinho contrato.'
]);
add(212,'Lei 14.133/2021, art. 18, § 1º','ETP era reconhecido pela função genérica; cobrar comparação entre soluções sem predeterminar fornecedor.',
'Para atender necessidade de equipamentos, o ETP compara compra e locação, custos, adequação e viabilidade. A chefia manda substituir a análise por descrição do produto do fornecedor preferido, sem justificar por que a solução atende melhor ao problema. A alteração:',[
'enfraquece a função do estudo, que deve evidenciar problema e melhor solução com análise técnica e econômica pertinente.',
'é suficiente porque o ETP existe para reproduzir catálogo do fornecedor que já foi escolhido na demanda.',
'dispensa a análise econômica se o produto tiver boa reputação, pois marca conhecida prova a vantagem da contratação.',
'converte a locação em inexigibilidade, uma vez que a comparação entre alternativas torna a disputa inviável.',
'autoriza contratar sem definir necessidade, pois o estudo só pode examinar execução depois da assinatura.'
], 'O ETP deve partir da necessidade e permitir avaliar viabilidade técnica e econômica da solução. Descrição de produto preferido sem justificativa não substitui a comparação pertinente. Nem o estudo gera inexigibilidade automaticamente nem dispensa a análise do problema que motivará a contratação.',[
'Escolha prévia de fornecedor não é finalidade do estudo.',
'Reputação não substitui avaliação econômica pertinente.',
'Comparar alternativas não demonstra, por si, inviabilidade de competição.',
'O estudo integra o planejamento, não apenas a execução posterior.'
]);
add(213,'Lei 14.133/2021, art. 6º, XXIII','TR era só nome entre fases finais; aplicar elementos de execução e gestão.',
'Termo de referência de serviço delimita objeto, mas omite modelo de execução, gestão e critérios de medição e pagamento, embora exigíveis no caso. O setor afirma que esses elementos só interessam depois de escolher o contratado. A afirmação:',[
'ignora elementos legais do termo de referência necessários para estruturar a contratação e a comparação das obrigações.',
'é correta porque o TR se limita ao nome do serviço, ficando os parâmetros de execução reservados à livre escolha posterior.',
'é correta se o edital mencionar o TR, pois a referência genérica cria os elementos materiais omitidos.',
'é incorreta apenas se o contratado pedir os critérios, porque o dever de defini-los depende de iniciativa privada.',
'é correta quando houver fiscalização, pois a presença do fiscal substitui o modelo de gestão e de medição.'
], 'O art. 6º, XXIII, inclui no TR modelos de execução e gestão e critérios de medição e pagamento, entre outros elementos. Quando exigíveis, eles não são simples complementos posteriores escolhidos livremente. A fiscalização aplica parâmetros que devem ser adequadamente definidos, sem suprir sua ausência.',[
'TR não se reduz ao título do serviço.',
'Remissão não cria conteúdo não elaborado.',
'O dever legal não depende de pedido do futuro contratado.',
'Fiscalização não substitui parâmetros necessários à contratação.'
]);
add(214,'Lei 14.133/2021, art. 23, § 1º','Pesquisa de preços era definição; testar uso combinado de parâmetros legais em bens e serviços gerais.',
'Na estimativa de bens comuns, órgão utiliza parâmetros legais documentados de contratações públicas similares e base oficial, considerando condições comparáveis. Parecer rejeita a estimativa apenas por não resultar exclusivamente de três cotações privadas. Pelo art. 23, § 1º:',[
'a rejeição é excessiva, pois a lei admite parâmetros aplicados de forma combinada ou não, sem essa exclusividade universal.',
'a rejeição é correta porque cotações privadas são a única fonte permitida para bens comuns.',
'a estimativa dispensa compatibilidade com o mercado se usar base oficial, ainda que os objetos sejam incomparáveis.',
'o uso de contratação anterior autoriza adotar preço histórico sem atualizar ou examinar as condições do novo caso.',
'a preferência do parecerista é suficiente para afastar parâmetros legais, mesmo sem indicar falha de comparabilidade.'
], 'O art. 23, § 1º, admite parâmetros legais de pesquisa para bens e serviços em geral, combinados ou não. Não se reduz a disciplina a três orçamentos privados exclusivos. As fontes continuam sujeitas a metodologia, comparabilidade e compatibilidade com o mercado, mesmo quando oficiais.',[
'A lei admite outras fontes pertinentes.',
'Origem oficial não corrige objeto ou condição incomparável.',
'Preço histórico deve ser contextualizado conforme o regime aplicável.',
'Preferência pessoal não substitui crítica técnica aos parâmetros usados.'
]);
add(215,'Lei 14.133/2021, art. 24, parágrafo único','Sigilo perante controle já era básico; aplicar exceção do critério de maior desconto.',
'Licitação adota julgamento por maior desconto. O edital oculta o preço estimado ou máximo aceitável para aplicação do percentual, invocando sigilo do orçamento como regra suficiente. No art. 24, parágrafo único:',[
'o preço estimado ou máximo aceitável deve constar do edital nessa hipótese de julgamento.',
'o preço pode ficar oculto até depois dos lances, pois maior desconto dispensa referência pública para aplicar o percentual.',
'o sigilo autoriza omitir também quantitativos e informações necessárias às propostas, ainda que prejudiquem sua formulação.',
'o preço deve ser definido pelo vencedor depois do julgamento, pois só o percentual tem relevância comparativa.',
'o sigilo prevalece inclusive contra o controle externo se a autoridade registrar justificativa no processo.'
], 'No julgamento por maior desconto, o art. 24 determina que o preço estimado ou máximo aceitável conste do edital. A regra específica não é afastada pela invocação genérica de sigilo. Também devem ser preservadas as informações necessárias à elaboração das propostas e o acesso dos controles.',[
'A referência integra o edital pela exigência específica.',
'Sigilo não elimina informações necessárias às propostas.',
'O vencedor não fixa depois a referência sobre a qual competiu.',
'O sigilo do orçamento não prevalece perante os controles interno e externo.'
]);
add(216,'Lei 14.133/2021, arts. 28, § 2º, e 78','Lista de modalidades incluía quinto distrator desconexo; distinguir modalidade e procedimento auxiliar.',
'Órgão denomina registro de preços como modalidade nova e pretende combiná-la com regras de convite e concorrência por portaria. Afirma que procedimentos auxiliares permitem criar modalidades híbridas. Na Lei 14.133/2021:',[
'o registro de preços não é modalidade e a lei veda criar outras modalidades ou combinar as enumeradas.',
'o registro de preços é modalidade autônoma que dispensa observar as modalidades legalmente previstas.',
'o uso de procedimento auxiliar autoriza criar modalidade por portaria, desde que a gestão considere eficiente.',
'o convite permanece modalidade do regime atual e pode ser misturado à concorrência sem base legal.',
'o credenciamento transforma a combinação proposta em critério de julgamento, tornando inaplicável a vedação de modalidades.'
], 'As modalidades são as previstas no art. 28; o § 2º veda criar outras ou combiná-las. Registro de preços é procedimento auxiliar, categoria distinta. Usar um instrumento auxiliar não autoriza ressuscitar convite no novo regime nem instituir modalidade híbrida por ato infralegal.',[
'O enquadramento de registro de preços como modalidade é incorreto.',
'Eficiência não cria autorização para contrariar o art. 28, § 2º.',
'Convite não integra as modalidades da Lei 14.133/2021.',
'Credenciamento não altera a natureza nem sana a combinação proibida.'
]);
add(217,'Lei 14.133/2021, art. 39, caput','Maior desconto era único distrator plausível; aplicar retorno econômico e remuneração do contrato de eficiência.',
'Licitação de contrato de eficiência adota maior retorno econômico. A minuta fixa remuneração percentual sobre a economia apenas prometida, mesmo que não obtida na execução. Pelo art. 39, a base remuneratória deve considerar:',[
'a economia efetivamente obtida na execução, à qual o percentual deve corresponder proporcionalmente.',
'a economia declarada pelo vencedor na proposta, sem ligação necessária com o resultado executado.',
'o valor integral do orçamento público do órgão, pois o retorno econômico dispensa vincular a remuneração ao serviço.',
'o maior preço nominal entre as propostas, já que contrato de eficiência é julgado pelo desembolso mais elevado.',
'o desconto escolhido depois da execução pelo contratado, independentemente das condições licitadas.'
], 'O maior retorno econômico se utiliza exclusivamente em contrato de eficiência e considera maior economia para a Administração. A remuneração é percentual proporcional à economia efetivamente obtida. Promessa não realizada não deve ser confundida com essa base de remuneração.',[
'A proposta não substitui o resultado efetivo exigido para remunerar.',
'Orçamento global do órgão não é a base definida no dispositivo.',
'Retorno econômico não significa escolher o maior preço nominal.',
'O contratado não altera unilateralmente a fórmula depois da execução.'
]);
add(218,'Lei 14.133/2021, arts. 6º e 29, parágrafo único','Pregão era definição geral; examinar serviço comum de engenharia e ressalva legal.',
'Objeto foi tecnicamente classificado como serviço comum de engenharia, com padrões objetivamente definíveis. Não é obra nem serviço especial de engenharia. Parecer afasta pregão apenas pela palavra engenharia. À luz do art. 29:',[
'o afastamento genérico ignora a ressalva legal dos serviços comuns de engenharia ao limite indicado.',
'o afastamento é correto porque a lei exclui engenharia do pregão sem distinguir serviço comum e especial.',
'o pregão se torna impossível se houver profissional habilitado, pois a necessidade técnica equivale a objeto singular.',
'a concorrência é dispensada junto com o pregão, restando contratação direta apenas pela classificação técnica.',
'a classificação comum permite dispensar descrição objetiva, porque o mercado já conheceria o objeto sem edital.'
], 'O parágrafo único do art. 29 distingue obras e serviços de engenharia e ressalva os serviços comuns de engenharia definidos em lei. Não basta ler engenharia para excluir pregão. A classificação não cria inexigibilidade nem dispensa especificação objetiva e demais condições legais.',[
'A própria lei estabelece a distinção e a ressalva.',
'Necessidade de profissional habilitado não prova singularidade ou natureza especial.',
'Classificação não autoriza contratação direta por si.',
'Objeto comum também deve ser adequadamente descrito.'
]);
add(219,'Lei 14.133/2021, art. 32, § 1º, IV','Diálogo competitivo era definição ampla; aplicar confidencialidade sem eliminar competição final.',
'No diálogo competitivo, licitante comunica solução sigilosa. A Administração pretende revelá-la aos concorrentes sem seu consentimento, por entender que a igualdade de informações afasta a proteção legal. Na regra específica do art. 32:',[
'a igualdade não autoriza divulgar solução proposta ou informação sigilosa comunicada por licitante sem seu consentimento.',
'a participação no diálogo equivale a consentimento irrestrito para revelar a solução aos demais participantes.',
'o sigilo permite escolher diretamente o autor da solução, dispensando as propostas finais previstas na modalidade.',
'a gravação das reuniões torna desnecessária autorização para divulgar, pois registrar e publicar integralmente são atos equivalentes.',
'a recusa de consentimento converte a solução em propriedade da Administração, permitindo divulgá-la como criação própria.'
], 'O art. 32 protege soluções propostas e informações sigilosas comunicadas no diálogo contra revelação aos demais sem consentimento. Igualdade, registro das reuniões e deveres de publicidade devem ser compatibilizados com a regra específica. Proteção de informação não elimina a etapa competitiva final.',[
'Participar não é consentimento irrestrito para essa revelação.',
'O sigilo não autoriza contratação direta automática.',
'Gravar não equivale a liberar divulgação de conteúdo protegido.',
'Recusar consentimento não transfere autoria ou titularidade da solução.'
]);
add(220,'Lei 14.133/2021, art. 72','Contratação direta era só par dispensa e inexigibilidade; aplicar instrução e autorização.',
'Processo invoca hipótese válida de contratação direta, mas omite razão da escolha do contratado e justificativa de preço. O gestor considera essas peças desnecessárias por não haver disputa licitatória. Segundo o art. 72:',[
'o cabimento da contratação direta não elimina a instrução pertinente, inclusive essas justificativas exigíveis.',
'a ausência de disputa torna suficiente a preferência do gestor, substituindo prova da adequação do preço.',
'a hipótese válida transfere ao fornecedor competência para autorizar a contratação sem decisão administrativa.',
'as justificativas só são exigidas depois do pagamento, quando a execução prova retroativamente a escolha.',
'a contratação direta só exige documentos se o valor superar o de uma concorrência, independentemente do regime aplicável.'
], 'O art. 72 disciplina o processo de contratação direta e inclui razão da escolha e justificativa de preço, entre os elementos legalmente requeridos. Cabimento da dispensa ou inexigibilidade não equivale a espaço de escolha pessoal sem fundamentação. A instrução deve apoiar a autorização competente.',[
'A preferência pessoal não supre a justificativa de preço e escolha.',
'Fornecedor não recebe competência de autorização administrativa.',
'Execução e pagamento não substituem a instrução que deveria fundamentar a contratação.',
'Não há essa exclusão geral por comparação com modalidade ou valor.'
]);
add(221,'Lei 14.133/2021, art. 74, caput e § 1º','Inviabilidade era repetida literalmente; distinguir exclusividade de marca preferida e ausência real de competição.',
'Gestor prefere marca sem justificativa técnica, embora existam soluções de outras marcas aptas à necessidade. Há um único vendedor da marca escolhida. Ele invoca essa exclusividade como prova suficiente de inexigibilidade. A análise deve:',[
'examinar a real inviabilidade de competição, sem criá-la pela mera preferência injustificada de marca.',
'aceitar a exclusividade da marca como bastante, mesmo quando sua escolha pessoal excluiu soluções equivalentes.',
'dispensar a justificativa de preço, pois fornecedor exclusivo afasta os deveres da contratação direta.',
'tratar a preferência como modalidade nova, permitindo afastar o art. 74 por ato do gestor.',
'concluir por dispensa de baixo valor sem estimativa, porque exclusividade e valor reduzido são a mesma hipótese.'
], 'Inexigibilidade exige inviabilidade de competição demonstrada, e a lei veda preferência de marca no enquadramento do § 1º. A escolha injustificada não pode fabricar a exclusividade necessária. Mesmo cabível, a contratação direta deve observar sua instrução, incluindo justificativa de preço pertinente.',[
'Exclusividade da marca arbitrariamente escolhida não prova impossibilidade real de competição.',
'Exclusividade não elimina o processo de justificação do preço.',
'Preferência não cria modalidade nem afasta requisitos legais.',
'Exclusividade e hipótese de valor são fundamentos distintos.'
]);
add(222,'Lei 14.133/2021, art. 75, VIII e § 6º','Dispensa era lista de requisitos; aplicar emergência causada por falha de planejamento sem apagar responsabilidade.',
'Situação emergencial ameaça continuidade de serviço público e preenche os requisitos materiais da dispensa pertinente. Há indícios de que falha de planejamento de agentes causou a urgência. A orientação adequada distingue:',[
'a resposta necessária à emergência e a apuração de quem a causou, sem tratar a falha como dispensa de instrução ou como impedimento automático de proteger o serviço.',
'a culpa do gestor como causa para deixar o serviço parar, ainda que os requisitos materiais da contratação estejam presentes.',
'a emergência como exoneração dos agentes, pois contratar para manter o serviço impede apurar a falha antecedente.',
'a dispensa como autorização para ignorar preço de mercado e contratar sem limite de objeto relacionado ao risco.',
'a falha de planejamento como causa de inexigibilidade, sem precisar demonstrar inviabilidade de competição.'
], 'O art. 75, § 6º, relaciona a contratação emergencial à continuidade do serviço, aos valores de mercado e às providências para concluir a licitação, sem prejuízo de apurar responsabilidade de quem causou a situação. Não se deve confundir proteção imediata com legitimação da falha ou contratação sem requisitos.',[
'A necessidade de manter o serviço não deve ser ignorada por essa imputação isolada.',
'A lei preserva a apuração de responsabilidade.',
'Permanecem os limites da contratação emergencial e da justificativa de preço.',
'Urgência e inviabilidade de competição são fundamentos distintos.'
]);
add(223,'Lei 14.133/2021, art. 94','PNCP tinha definição genérica; separar assinatura, validade e eficácia sem usar exceção urgente.',
'Órgão federal assina contrato regularmente, fora de urgência e de outra exceção legal. Falta divulgação no PNCP. O gestor considera suficiente a assinatura para plena eficácia, prometendo publicar apenas depois da execução. Pelo art. 94:',[
'a divulgação exigida no PNCP é condição indispensável de eficácia, não simples providência facultativa posterior à execução.',
'a assinatura dispensa a divulgação, pois validade formal e eficácia têm requisitos idênticos nesse regime.',
'a divulgação só é exigida se o contratado solicitar, porque o dever protege apenas interesse privado dele.',
'a execução integral substitui a publicidade, sanando automaticamente a omissão sem outras consequências.',
'a condição de eficácia só alcança aditamentos, ficando o contrato original fora da regra do PNCP.'
], 'O art. 94 exige divulgação no PNCP para eficácia de contratos e aditamentos, com prazos legais. O comando afasta urgência e exceções para não confundir regras especiais de eficácia. Assinatura e execução não substituem livremente a publicidade legalmente exigida.',[
'Validade e eficácia não são requisitos necessariamente idênticos.',
'O dever de publicidade não depende de solicitação do contratado.',
'Execução não é substituto automático da divulgação.',
'A regra alcança contrato original e aditamentos.'
]);
add(224,'Lei 14.133/2021, arts. 117 e 120','Fiscalização era nomeada; examinar efeito da atuação do fiscal sobre responsabilidade do contratado.',
'Contratado causa dano diretamente ligado à execução do ajuste. Alega que a presença de fiscal da Administração afasta sua responsabilidade, sem outra causa excludente. Na regra do art. 120:',[
'o acompanhamento ou fiscalização não exclui nem reduz por si a responsabilidade do contratado pelo dano de sua execução.',
'a presença do fiscal transfere integralmente ao Estado a responsabilidade, ainda que a execução danosa seja do contratado.',
'a designação do fiscal torna o contratado mero agente sem obrigações próprias, extinguindo o dever de executar corretamente.',
'a fiscalização permite renunciar tacitamente a reparação em nome de terceiros lesados, sem analisar seus direitos.',
'o dano só pode ser apurado depois de sentença criminal do fiscal, porque sua presença torna o fato exclusivamente penal.'
], 'A lei prevê responsabilidade do contratado pelos danos causados à Administração ou a terceiros em razão da execução e estabelece que fiscalização ou acompanhamento não a exclui ou reduz. O caso não resolve outras responsabilidades por falhas próprias, apenas rejeita a transferência automática alegada.',[
'Fiscalização não realiza transferência integral por sua simples presença.',
'O contratado mantém suas obrigações executivas.',
'O fiscal não recebe esse poder de renúncia sobre direitos de terceiros.',
'Não há condição geral de sentença criminal para a apuração civil.'
]);
add(225,'Lei 14.133/2021, art. 92, § 3º','Listagem de cláusulas não testava exigência independente da duração; aplicar previsão de reajuste.',
'Contrato de fornecimento de bens com duração inferior a um ano omite índice de reajustamento porque o setor considera que prazo curto dispensa a cláusula. No regime do art. 92, § 3º, sem outra particularidade legal, a orientação é:',[
'prever o índice de reajustamento nos termos legais independentemente da duração, com data-base vinculada ao orçamento estimado.',
'prever o índice apenas quando a duração inicial superar um ano, pois a cláusula só nasce com a prorrogação.',
'deixar a data-base ao contratado depois da assinatura, porque contrato curto dispensa referência objetiva.',
'substituir reajuste por aumento livre de preço, pois o prazo curto afasta a equação econômico-financeira.',
'prever índice somente após variar o mercado, pois a lei proíbe estabelecer antes o critério de atualização.'
], 'O § 3º exige cláusula de índice de reajustamento independentemente do prazo, com data-base vinculada à data do orçamento estimado. Isso não significa reajuste imediato ou dispensa de periodicidade legal. Previsão do critério e momento de sua aplicação são questões distintas.',[
'Confunde exigência de previsão com ocasião de aplicação do reajuste.',
'Data-base não é livre escolha posterior do contratado.',
'Prazo curto não autoriza aumento arbitrário.',
'A lei exige a previsão, não aguardar a oscilação para inventá-la.'
]);
add(226,'Lei 14.133/2021, art. 12, VII e § 1º','Plano anual era nomeado; separar planejamento agregado e autorização de cada contratação.',
'Demanda integra plano anual de contratações elaborado conforme a disciplina aplicável. O gestor afirma que essa inclusão já comprova dotação disponível, preço adequado e cabimento de contratação direta de fornecedor escolhido. A conclusão:',[
'amplia indevidamente os efeitos do plano, que não substitui os requisitos e decisões próprios de cada contratação.',
'é correta porque planejar equivale a autorizar automaticamente a despesa e escolher o fornecedor.',
'é correta se o plano for publicado, pois publicidade cria disponibilidade financeira sem outra verificação.',
'é correta porque a inclusão transforma a demanda em hipótese de inexigibilidade, dispensando analisar competição.',
'é incorreta apenas por o plano não poder orientar compras, servindo exclusivamente a estatística sem efeitos de planejamento.'
], 'O plano racionaliza contratações, promove alinhamento estratégico e subsidia as leis orçamentárias, devendo ser observado nos termos legais. Incluir demanda não é demonstração automática de dotação, preço ou cabimento da contratação direta. Também não é instrumento puramente estatístico sem função de planejamento.',[
'Planejamento não se confunde com autorização individual e seleção.',
'Publicação não cria recurso orçamentário por si.',
'Inclusão no plano não prova inviabilidade de competição.',
'A lei atribui funções concretas de planejamento ao instrumento.'
]);
add(227,'Lei 14.133/2021, art. 18, § 2º','Repetia função do ETP da 212; aplicar conjunto mínimo e justificativa para demais elementos.',
'ETP contém os elementos mínimos dos incisos I, IV, VI, VIII e XIII do § 1º do art. 18. Omite outros elementos previstos no parágrafo sem apresentar razão. O setor considera que o mínimo permite omiti-los sem explicação. Pelo § 2º:',[
'os demais elementos não contemplados exigem as devidas justificativas; o mínimo não autoriza omissão imotivada.',
'o mínimo afasta o dever de justificar, pois os outros elementos são juridicamente irrelevantes em cada contratação.',
'o estudo deve conter todos os elementos em texto padronizado, sendo vedada até omissão devidamente justificada.',
'a justificativa pode ser substituída pelo nome do vencedor, mesmo que o estudo anteceda sua escolha.',
'a presença do mínimo dispensa verificar a necessidade pública, porque o estudo deixa de ter função de planejamento.'
], 'O art. 18, § 2º, define elementos mínimos e exige justificativas quando os demais não forem contemplados. Evita tanto omissão sem explicação quanto leitura que imponha preencher indistintamente todos os campos. A adequação concreta deve estar fundamentada no estudo.',[
'A lei mantém exigência de justificar as omissões pertinentes.',
'O § 2º prevê tratamento justificado dos demais elementos.',
'A escolha de fornecedor não é justificativa para suprimir elemento do estudo.',
'O mínimo inclui descrição da necessidade e não elimina o planejamento.'
]);
add(228,'Lei 14.133/2021, arts. 6º, XXVII, e 103, § 5º','Matriz era técnica genericamente benéfica; aplicar alocação e limite ao reequilíbrio automático.',
'Evento superveniente é expressamente alocado ao contratado em matriz válida. Ele se realiza nas condições previstas, sem alteração unilateral da Administração ou outra exceção legal aplicável. A empresa pede reequilíbrio automático apenas porque suportou o custo do evento. A análise:',[
'deve considerar a alocação assumida; a ocorrência do risco previsto não gera por si reequilíbrio em favor de quem o assumiu.',
'deve transferir o custo ao Estado, pois matriz serve apenas para listar eventos e não produz efeitos sobre responsabilidade.',
'deve ignorar a matriz se o contratado discordar depois, porque a insatisfação revoga a cláusula de risco.',
'deve tratar cada custo adicional como alteração unilateral, ainda que a Administração não tenha modificado o contrato.',
'deve extinguir a fiscalização, porque o uso de matriz retira do poder público a gestão da execução.'
], 'Matriz válida integra a definição da equação econômico-financeira e da responsabilidade pelos riscos. O art. 103, § 5º, trata os riscos assumidos segundo condições e exceções legais. A hipótese afasta essas exceções para impedir que simples materialização do risco seja lida como direito automático a repasse.',[
'A matriz aloca responsabilidades, não apenas enumera eventos.',
'Discordância posterior não revoga unilateralmente a alocação.',
'Custo de evento não é necessariamente alteração unilateral administrativa.',
'Gestão de riscos e fiscalização são compatíveis.'
]);
add(229,'Lei 14.133/2021, art. 23, caput','Compatibilidade de preço era literal; exigir contexto de quantidade e logística.',
'Pesquisa usa preço histórico de compra unitária para estimar lote grande entregue em local distante. Não examina economia de escala nem custo logístico, embora relevantes e documentáveis. O argumento de que basta copiar o menor registro:',[
'ignora condições comerciais, quantidades e local de execução que devem informar a compatibilidade da estimativa com o mercado.',
'é suficiente porque menor valor histórico dispensa comparar características da nova contratação.',
'é suficiente se a fonte for pública, pois origem oficial torna irrelevantes escala e entrega.',
'permite fixar o preço livremente acima do mercado, já que divergência de contexto elimina a necessidade de fundamentação.',
'exige usar o maior preço encontrado, porque custo logístico afasta a avaliação técnica dos parâmetros de mercado.'
], 'O art. 23 determina compatibilidade com mercado e consideração de quantidades, potencial economia de escala e peculiaridades do local. Fonte idônea não dispensa contextualizar o preço. Nem copiar o menor valor nem escolher o maior substitui análise técnica das condições relevantes.',[
'Menor registro não elimina necessidade de comparabilidade.',
'Fonte pública também deve ser examinada em seu contexto.',
'Divergência exige fundamentação melhor, não preço arbitrário.',
'Logística deve ser avaliada, sem impor o maior valor por presunção.'
]);
add(230,'Lei 14.133/2021, arts. 5º e 9º; pertinência das especificações','Restrição era apresentada como sem relação com o objeto; cobrar exigência necessária em vez de condenar toda diferenciação.',
'Exigência técnica reduz o número de concorrentes, mas estudo demonstra sua necessidade proporcional à segurança do objeto, com critério verificável e sem preferência indevida. A impugnação aponta apenas que nem todas as empresas do mercado a atendem. Esse fundamento isolado:',[
'não prova restrição ilícita, pois competitividade convive com requisitos necessários e pertinentes devidamente justificados.',
'impõe eliminar a exigência, porque a especificação só é válida se todas as empresas do ramo a cumprirem.',
'impõe reduzir o requisito ao nível do fornecedor menos qualificado, pois ampliar participação superaria a segurança demonstrada.',
'torna facultativa a motivação, pois comprovar capacidade de alguns concorrentes substitui o estudo da necessidade.',
'permite acrescentar outras exigências pessoais, pois uma especificação legítima autoriza diferenciar fornecedores por conveniência.'
], 'Competição não obriga eliminar requisitos tecnicamente necessários e proporcionais ao objeto. Deve-se examinar pertinência, justificativa e ausência de preferência indevida. A simples redução do universo de fornecedores não demonstra ilegalidade, assim como não legitima restrições adicionais arbitrárias.',[
'Não é necessário que todo participante potencial tenha a mesma capacidade técnica.',
'Ampliar participação não autoriza tornar inadequada a especificação necessária à segurança.',
'Motivação continua necessária para justificar a especificação.',
'Requisito legítimo não abre autorização para preferências pessoais.'
]);
add(231,'Lei 14.133/2021, art. 55, § 1º','Imutabilidade do edital podia sugerir vedação de alteração regular; cobrar republicação e prazo.',
'Antes de receber propostas, órgão altera o critério de julgamento de modo que afeta sua formulação. Quer manter a data original porque divulgou comunicado resumido, sem republicar na mesma forma do edital. Pelo art. 55, § 1º:',[
'a modificação exige nova divulgação na mesma forma e cumprimento dos prazos originalmente previstos, pois compromete a formulação.',
'o comunicado dispensa reabertura, pois o critério de julgamento não integra as condições de preparação das propostas.',
'a alteração é proibida mesmo antes das propostas e com republicação, porque o edital não admite modificação regular.',
'a reabertura depende de pedido unânime dos licitantes, pois os prazos são direitos disponíveis definidos por cada participante.',
'o órgão pode selecionar a proposta mais conveniente primeiro e publicar o novo critério depois, desde que motive a escolha.'
], 'Modificações do edital exigem nova divulgação na mesma forma e os mesmos prazos, exceto quando não comprometerem a formulação das propostas. O comando fixa alteração relevante, afastando a exceção. Vinculação não impede correção regular, mas proíbe improvisar critério ou esvaziar prazo de preparação.',[
'O critério altera a comparação e a formulação, como o caso explicita.',
'A lei admite modificação com o procedimento devido.',
'A exigência não depende dessa unanimidade privada.',
'Escolha posterior e publicação tardia não preservam igualdade e julgamento objetivo.'
]);
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Administrativo_Ajustes_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===3).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-administrativo').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);if(!old)throw Error('Número inexistente '+r.n);return{question:{...old,...r.classification,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'administrativo-ajustes-20261211-l3'},decision:'rewrite_after_individual_reading',finding:r.finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:!!r.classification,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm',
'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=5136782&numeroProcesso=1027633&numeroTema=940',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=2635450&numeroTema=130',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4645403&numeroProcesso=841526&numeroTema=592',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=3838114&numeroProcesso=608880&numeroTema=362',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=27%2F11%2F2008&num_registro=200501092437'
];
fs.writeFileSync('dist/assets/administrativo-ajustes-lote3.js','// Lote 3: 50 reparos após leitura e decisão individual.\nexport const administrativoAjustesLote3 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Administrativo_Ajustes_Lote_3_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline,count:50,method:'Leitura de todas as opções, comando e explicação dos 50 originais; decisão individual de reescrita, resolução fundamentada e razões específicas de descarte. Ordem de alternativas embaralhada e persistida, sem preenchimento automático.',sources,normativeCutoff:'2026-12-11',scope:'Lote 3: 50 itens de controle, responsabilidade civil, improbidade e contratações; números 181–231, exceto 190 já concluída. Corrige a área da questão 187 de prescrição para decadência.',limits:'Lote parcial: 50 candidatos e 100 provisórios ainda não conferidos nesta rodada. Não declara encerramento de Administrativo nem dificuldade psicometricamente uniforme.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
