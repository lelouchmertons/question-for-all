import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='bbc7fde',temp='dist/assets/.processual-l5-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(262,'CPP, art. 168, § 3º','Complementação genérica repetia 92, 114 e 129; cobrar suprimento do exame complementar.',
'Primeiro exame de lesão corporal foi realizado, mas o complementar não foi feito no tempo oportuno e já não pode ser realizado nas mesmas condições. Há testemunhas com conhecimento pertinente sobre a evolução da lesão. A parte afirma que essa falta torna juridicamente impossível discutir a consequência, sem examinar os relatos. No § 3º do art. 168:',[
'a falta do exame complementar pode ser suprida pela prova testemunhal, cuja suficiência deve ser avaliada no caso concreto.',
'a prova testemunhal só pode confirmar que o complementar foi realizado, sem suprir sua falta.',
'a ausência do complementar transforma o primeiro laudo em documento juridicamente inexistente.',
'a consequência deve ser presumida na forma mais grave porque faltou produzir o segundo exame.',
'o suprimento depende de converter as testemunhas em peritos nomeados, dispensando examinar o que efetivamente observaram.'
],'O § 3º admite suprimento testemunhal da falta do exame complementar. O caso não autoriza presumir consequência nem assegura que cada relato seja suficiente: é preciso apreciar conhecimento, conteúdo e consistência. A regra não se confunde com dispensar o primeiro exame possível em infração com vestígios.',[
'O texto admite suprir a falta, não apenas confirmar a realização.',
'A falta do complementar não apaga automaticamente o exame inicial.',
'Não há presunção da consequência mais grave por omissão probatória.',
'Conhecimento testemunhal não exige investidura como perito.'
]);
add(263,'CPP, art. 181, parágrafo único','Nova perícia abstrata repetia remédios genéricos; separar renovação técnica e declaração prévia de nulidade.',
'Na instrução, há dúvida técnica relevante e material preservado. O juiz considera conveniente novo exame por outros peritos, mas a parte afirma que antes deve declarar juridicamente inexistente o primeiro laudo. Pelo parágrafo único do art. 181:',[
'o novo exame pode ser ordenado nas condições legais sem exigir essa declaração prévia de inexistência do laudo anterior.',
'o novo exame só cabe depois de anulada a primeira perícia, ainda que a dúvida possa ser esclarecida por comparação.',
'a preservação da amostra impede novo exame, pois a conclusão inicial esgota o interesse processual no material.',
'a ordem judicial transfere aos novos peritos poder de declarar a culpa para resolver a divergência.',
'a nomeação de outros peritos obriga apagar o primeiro laudo dos autos, dispensando cotejar seus fundamentos.'
],'O dispositivo permite à autoridade ordenar novo exame por outros peritos se julgar conveniente. Renovar o exame não exige chamar o laudo anterior de juridicamente inexistente, nem elimina a necessidade de apreciar os resultados e seus fundamentos. A hipótese fixa instrução e dúvida relevante, não repetição sem utilidade.',[
'O texto não estabelece esse requisito prévio de anulação.',
'A conservação viabiliza controle posterior em vez de impedir reexame.',
'Os novos examinadores permanecem na função técnica.',
'Novo exame não exige apagar a história da prova para evitar comparação.'
]);
add(264,'CPP, arts. 158-A, 160 e 182','Conceito da cadeia isolado; distinguir identidade rastreável e adequação do método.',
'Vestígio possui trajetória de posse inteiramente documentada. O método aplicado, porém, não é adequado à característica que o laudo afirma demonstrar. A acusação considera o resultado confiável apenas pela regularidade da custódia. A conclusão:',[
'confunde controles complementares: rastrear o material não demonstra por si a adequação do método e o alcance da inferência.',
'é correta porque uma cadeia completa torna tecnicamente válido o método escolhido para esse material.',
'é correta se não houver troca de custódio, pois a ausência de transferências dispensa crítica da análise.',
'é incorreta porque a inadequação do método prova que o vestígio foi trocado em uma etapa anterior.',
'é correta porque a cadeia de custódia substitui a descrição das operações no laudo pericial.'
],'A cadeia documenta posse e manuseio para permitir verificar a história e a identidade do vestígio. Sua regularidade não valida automaticamente a técnica aplicada. Também não se deduz troca do material de um método inadequado: origem, conservação e inferência devem ser examinadas em suas funções próprias.',[
'A identidade documentada não resolve a validade de cada técnica.',
'A inexistência de transferências não dispensa examinar a análise.',
'Erro metodológico não demonstra por si troca de amostra.',
'Rastreio e descrição do exame não são substitutos.'
]);
add(265,'CPP, art. 158-A, § 1º','Início apenas definido; aplicar preservação anterior à individualização de vestígio.',
'Equipe preserva local relacionado ao crime antes de individualizar o fragmento que depois será coletado. O setor entende que a cadeia só pode começar quando esse fragmento receber número de protocolo. Na hipótese legal:',[
'a preservação do local pode marcar o início, não dependendo de protocolo posterior para tornar relevante sua documentação.',
'a cadeia começa exclusivamente no protocolo laboratorial, ficando a preservação fora de sua história.',
'a cadeia só começa quando o fragmento é fisicamente removido, mesmo que o local tenha sido preservado antes.',
'a numeração substitui a necessidade de registrar quem manteve a preservação anterior.',
'a preservação anterior ao número torna a coleta irregular por antecipar etapa proibida.'
],'O § 1º prevê início com preservação do local ou procedimentos policiais ou periciais que detectem vestígio. A numeração posterior não apaga a fase anterior de proteção. Esse marco se distingue da recepção formal e não exige que se saiba desde o primeiro instante qual fragmento produzirá resultado relevante.',[
'O protocolo de laboratório não é o marco exclusivo previsto.',
'O dispositivo também contempla preservação anterior à remoção.',
'O número não reconstrói os agentes e atos da fase anterior.',
'Preservar antes da identificação individual não é etapa proibida.'
]);
add(266,'CPP, art. 158-B, I, II e IV','Etapas com alternativas de sentença e descarte; distinguir reconhecer, proteger e recolher.',
'Agente distingue elemento de potencial interesse pericial e protege o ambiente relacionado, mas ainda não remove o objeto. O relatório chama os dois atos de coleta consumada. A classificação correta deve:',[
'distinguir reconhecimento e isolamento do recolhimento próprio da coleta, que ainda não ocorreu no caso.',
'equiparar proteção do ambiente e coleta porque ambos podem anteceder o exame de laboratório.',
'tratar o reconhecimento como conclusão da análise, já que distinguiu interesse potencial.',
'considerar coleta consumada pela simples decisão de recolher depois, ainda sem retirada material.',
'classificar a proteção como recebimento formal, mesmo sem transferência de posse documentada.'
],'Reconhecimento distingue elemento de potencial interesse; isolamento protege o ambiente para evitar alteração. Coleta é recolhimento para análise, respeitada a natureza do material. A sequência pode se articular, mas intenção de recolher ou proteção do local não demonstra que a retirada já foi executada.',[
'Ter relação com a mesma finalidade não torna idênticos os atos.',
'Potencial interesse não é conclusão analítica.',
'A decisão futura não equivale à execução do recolhimento.',
'Isolar não corresponde ao ato formal de transferência descrito como recebimento.'
]);
add(267,'CPP, art. 158-B, III','Fixação apenas nomeada; aplicar descrição ao corpo de delito sem limitar a cenário externo.',
'Vestígio é observado no corpo da vítima, fora do ponto onde ocorreu a infração. A equipe dispensa descrição detalhada porque entende que fixação só existe para objeto no cenário externo do crime. No inciso III:',[
'a fixação também alcança o vestígio no corpo de delito, devendo registrar estado e posição pertinentes ao exame.',
'a dispensa é correta porque o dispositivo só protege posição de objetos em espaço externo.',
'a fixação depende de o exame ocorrer exatamente no endereço do crime, sem abranger outro ambiente.',
'a mudança de ambiente transforma a observação em testemunho e dispensa sua descrição pericial.',
'o exame do corpo torna fotografias substitutas obrigatórias da descrição técnica, que passa a ser proibida.'
],'O inciso III descreve o vestígio conforme encontrado no local de crime ou no corpo de delito e sua posição na área de exames. Não restringe fixação ao cenário externo. Fotos podem ilustrar, mas a descrição no laudo continua indispensável e deve refletir o que foi efetivamente examinado.',[
'O texto contempla também o corpo de delito.',
'O endereço do exame não elimina o dever de descrição.',
'Observar tecnicamente o corpo não se converte em mero depoimento pela mudança de local.',
'Ilustração não substitui obrigatoriamente nem proíbe descrição.'
]);
add(268,'CPP, art. 158-C, caput','Coleta repetia definição de 71; cobrar encaminhamento à central com complementação ainda necessária.',
'Perito oficial coleta vestígio e verifica necessidade de exame complementar futuro. Pretende afastar o encaminhamento à central apenas por essa pendência, conservando o item fora do fluxo de custódia. O caput do art. 158-C:',[
'prevê encaminhamento necessário à central mesmo quando forem necessários exames complementares, sem a dispensa geral invocada.',
'condiciona o encaminhamento à conclusão de cada exame possível, excluindo material ainda sujeito a complementação.',
'permite ao perito dispensar os registros enquanto houver dúvida técnica sobre o vestígio.',
'transfere a guarda à parte que requereu a complementação, até que ela decida quando devolver.',
'faz da pendência técnica motivo automático para descartar o vestígio antes do exame adicional.'
],'O caput prevê a coleta preferencial pelo perito oficial e o encaminhamento necessário à central, mesmo se houver exames complementares. O ponto não é impedir tramitação regular para análise, mas afastar a ideia de que a pendência permite retirar o material do fluxo documentado de guarda e controle.',[
'A pendência não é exclusão do encaminhamento na regra expressa.',
'Dúvida técnica não suspende o dever de documentar.',
'O requerimento não transfere a custódia ao interessado.',
'Necessidade de complemento reforça conservação, não descarte automático.'
]);
add(269,'CPP, arts. 158-B, V, e 158-D, caput e § 2º','Mistura de fragmentos repetia 143; aplicar natureza material na escolha de recipiente.',
'Unidade adota o mesmo tipo padronizado de recipiente para vestígios de naturezas distintas, sem avaliar características químicas ou biológicas. A embalagem individualizada está identificada, mas o tipo escolhido pode alterar a amostra. A individualização:',[
'não basta: o recipiente deve ser determinado pela natureza do material e preservar suas características, além de distingui-lo dos demais.',
'torna irrelevante a compatibilidade do recipiente, desde que a etiqueta não se solte durante o transporte.',
'permite escolher embalagem apenas pelo volume, deixando interação química para ser ignorada no resultado.',
'substitui a necessidade de resistência adequada contra contaminação e vazamento.',
'exige usar material de embalagem idêntico para tipos incompatíveis, porque a uniformidade integra a definição legal de coleta.'
],'Individualizar evita confusão de itens, mas o acondicionamento também precisa ser adequado ao vestígio. O art. 158-D vincula o recipiente à natureza do material e exige preservação, resistência e prevenção de contaminação e vazamento. Identificar uma embalagem inadequada não elimina os efeitos que ela possa produzir sobre a amostra.',[
'Etiqueta íntegra não impede interação física ou química inadequada.',
'Volume não é critério suficiente para ignorar a natureza do material.',
'Resistência e proteção são requisitos adicionais, não dispensados.',
'A lei não exige uniformidade incompatível com a conservação.'
]);
add(270,'CPP, art. 158-D, § 3º','Lacre repetia registro de 74 e 147; testar abertura motivada por pessoa autorizada.',
'Pessoa autorizada, que não será a perita analista, precisa abrir recipiente por motivo justificado e documentado. A chefia considera a abertura proibida pelo único fato de ela não realizar a análise. Pelo § 3º:',[
'a abertura também pode ser feita, motivadamente, por pessoa autorizada, sem dispensar os demais registros e cautelas do rompimento.',
'a qualidade de analista é condição exclusiva, não existindo outra possibilidade de abertura no dispositivo.',
'a autorização permite abrir sem motivo, pois o registro de quem autorizou substitui a necessidade de justificação.',
'a mera condição de parte interessada equivale à autorização legal, mesmo sem ato que a confira.',
'a abertura autorizada elimina o dever de novo lacre porque encerra a cadeia de custódia.'
],'O § 3º permite abertura pelo perito que procederá à análise e, motivadamente, por pessoa autorizada. Não se equipara autorização a simples interesse nem se dispensa justificar a intervenção. Os requisitos de registro, novo lacre e conservação do anterior permanecem aplicáveis conforme os parágrafos seguintes.',[
'O texto prevê a segunda hipótese de pessoa autorizada.',
'A motivação continua exigida nessa segunda hipótese.',
'Interesse no resultado não confere autorização por si.',
'A abertura não encerra automaticamente a cadeia nem os deveres de fechamento.'
]);
add(271,'CPP, art. 158-B, VI–VII','Transporte e recebimento genéricos; distinguir data de entrega e etapa de análise.',
'Vestígio chega à central em um dia e só é analisado no seguinte. O protocolo atribui à recepção a data da análise, apagando a hora real de transferência porque o material ficou lacrado. No recebimento:',[
'deve ser documentada a transferência efetiva, distinta do início do processamento, sem substituir o marco real pela data de análise.',
'a data da análise substitui a de recepção se o lacre não foi rompido entre os atos.',
'o período de espera não integra a posse porque material lacrado fica sem custódio até ser aberto.',
'a entrega só existe juridicamente depois do resultado positivo, quando se confirma interesse probatório.',
'a recepção pode ser presumida pela assinatura do laudo, dispensando identificar o receptor e o transportador.'
],'Recebimento é transferência formal documentada; processamento é o exame que pode ocorrer em outro momento. Lacre não apaga posse durante espera. O protocolo precisa retratar a ocorrência real e os responsáveis, permitindo controlar inclusive o intervalo anterior ao início da análise.',[
'Fechamento preservado não torna simultâneos atos em datas diferentes.',
'A espera também possui custódia e responsáveis.',
'O resultado posterior não cria retroativamente a entrega.',
'Assinar análise não identifica necessariamente quem recebeu e quem transportou.'
]);
add(272,'CPP, art. 158-E, § 1º','Central repetia acesso de 97 e 278; cobrar serviços de protocolo, além de espaço seguro.',
'Instituto mantém vestígios em sala segura e climatizada, mas sem serviço de protocolo para conferência, recepção e devolução de materiais e documentos. Afirma que segurança e clima atendem integralmente à central. Pelo § 1º:',[
'as condições físicas não dispensam os serviços de protocolo e a organização prevista para conferência, recepção e devolução.',
'a climatização substitui os serviços porque preservação material e controle documental são requisitos alternativos.',
'o protocolo só é exigido depois do encerramento do processo, quando o material perde interesse de análise.',
'a simples localização em sala oficial transforma a memória dos servidores em substituto suficiente dos registros.',
'a central deve receber apenas vestígios já processados, ficando dispensada de conferir materiais antes de exame.'
],'O § 1º exige serviços de protocolo e espaço para conferência, recepção e devolução de materiais e documentos, permitindo seleção, classificação e distribuição, além de segurança e condições ambientais. A central não é mero depósito adequado fisicamente: guarda e controle dependem de estrutura documental e operacional.',[
'O texto exige os dois conjuntos de condições, não escolha entre eles.',
'O protocolo integra a custódia durante a utilização processual.',
'Memória pessoal não oferece o controle documental previsto.',
'A central não se restringe à guarda posterior ao processamento.'
]);
add(273,'CPP, arts. 158-F, parágrafo único, e 158-A','Depósito diverso repetia 85 e 98; explorar continuidade da custódia no local externo determinado.',
'Por falta de condições na central, depósito diverso é regularmente determinado após requerimento técnico. O órgão externo propõe dispensar registros porque o material saiu do prédio pericial. A autorização de depósito:',[
'muda o local de guarda nas condições determinadas, mas não elimina a necessidade de conservar e documentar o percurso do vestígio.',
'encerra a cadeia pelo simples deslocamento a espaço externo, tornando irrelevantes os acessos posteriores.',
'permite ao depositário substituir a amostra por outra equivalente se o exame inicial já tiver sido feito.',
'dispensa identificar quem recebe porque a decisão de depósito supre cada transferência concreta.',
'converte a guarda em propriedade privada do depositário, que pode liberar o material sem observar a destinação legal.'
],'O art. 158-F admite condições de depósito em local diverso pelo procedimento próprio. A exceção refere-se ao local, não à identidade, conservação ou história do vestígio. Os atos e responsáveis posteriores precisam permanecer controláveis até a destinação regular, em conformidade com a finalidade da cadeia.',[
'Sair do prédio não equivale ao descarte e encerramento do percurso.',
'Equivalência genérica não permite troca de material probatório.',
'A autorização não identifica por si os participantes de cada entrega.',
'O depósito não transfere propriedade e poder irrestrito de disposição.'
]);
add(274,'CPP, arts. 158-A a 158-F; STJ, Informativo 891/2026','Quebra com fórmula genérica; avaliar erro isolado e documentos contemporâneos convergentes.',
'Um protocolo contém erro de digitação no código, mas outros registros contemporâneos identificam a mesma amostra, os agentes e a transferência. Não há notícia de troca. A defesa pede descarte automático sem exame desses registros. A decisão deve:',[
'examinar a deficiência e a capacidade dos registros de demonstrar identidade e confiabilidade, sem concluir pela imprestabilidade só pelo erro isolado.',
'descartar a prova porque cada erro formal tem o mesmo efeito, independentemente de sua repercussão.',
'considerar o erro inexistente apenas por o laudo ser oficial, dispensando confrontar os registros apresentados.',
'presumir adulteração intencional do conteúdo a partir do erro, sem avaliar a identificação contemporânea.',
'transferir à acusação o poder exclusivo de decidir se a documentação merece ser examinada pelo juiz.'
],'A jurisprudência exige análise concreta da eficácia e confiabilidade da prova diante da falha de custódia. Registros convergentes podem ser relevantes para esclarecer erro, mas não devem ser ignorados nem declarados suficientes sem exame. O caso não equipara erro de código demonstrável a ausência completa de trilha de posse.',[
'A repercussão da falha importa para a valoração.',
'Oficialidade não substitui confronto documental.',
'Erro de digitação não demonstra por si fraude material intencional.',
'O controle judicial não fica subordinado à vontade exclusiva de uma parte.'
]);
add(275,'CPP, arts. 11, 158-D e 158-F','Integração respondida por slogan; harmonizar vínculo dos objetos aos autos e custódia documentada.',
'Para fazer instrumento do crime acompanhar os autos, servidor propõe retirar material da central e remetê-lo em envelope comum, sem identificação ou registro de transferência. Invoca o art. 11 como dispensa das regras de custódia. A interpretação:',[
'não procede; o vínculo dos objetos com os autos deve observar também identificação, acondicionamento e controle de custódia aplicáveis.',
'procede porque acompanhar os autos extingue os requisitos de embalagem e transferência.',
'procede se houver cópia do laudo, que passa a substituir a identidade física do objeto enviado.',
'não procede porque o art. 11 proíbe relacionar instrumentos à investigação depois de realizada a perícia.',
'procede porque a tramitação documental converte o instrumento em papel comum, fora do regime de preservação.'
],'O art. 11 relaciona instrumentos e objetos de interesse probatório aos autos. Isso não autoriza transporte sem identificação, perda da história de posse ou acondicionamento inadequado. As disposições devem ser aplicadas em conjunto, preservando o vínculo processual e o regime de guarda, controle e tramitação do material.',[
'O vínculo processual não elimina proteção material e documental.',
'Laudo e identidade do objeto não são substitutos.',
'O artigo não estabelece essa proibição posterior ao exame.',
'A forma de remessa não altera a natureza material do vestígio.'
]);
add(276,'CPP, art. 158-D, § 1º','Embalagem repetia mistura de 143; testar numeração individualizada dos lacres.',
'Recipientes distintos são individualizados por etiquetas, mas fechados com lacres sem numeração própria, usando-se um único número genérico para a remessa. O setor considera a etiqueta de conteúdo suficiente. Pelo § 1º:',[
'os recipientes devem ser selados com lacres de numeração individualizada, não substituída apenas pela identificação genérica da remessa.',
'o número comum basta porque cada conteúdo já foi descrito no laudo, dispensando identificar o fechamento concreto.',
'a numeração só passa a ser exigida depois do primeiro rompimento, não no fechamento inicial.',
'a resistência física do lacre dispensa o identificador porque ele não tem função de rastreio.',
'a identificação do motorista substitui a numeração dos lacres se ele transportar os recipientes juntos.'
],'O § 1º exige lacres com numeração individualizada para garantir inviolabilidade e idoneidade no transporte. Identificar conteúdo e identificar o fechamento são controles diferentes. Etiqueta, número de remessa e transportador não substituem a possibilidade de rastrear o lacre de cada recipiente.',[
'Descrever conteúdo não identifica o fechamento específico.',
'O requisito também alcança o fechamento inicial.',
'A função mecânica não elimina a função de identificação.',
'Identidade do transportador não individualiza os lacres usados.'
]);
add(277,'CPP, art. 158-D, §§ 4º–5º','Abertura genericamente documentada; aplicar conservação dos lacres em intervenções sucessivas.',
'Recipiente sofre duas aberturas regulares, registradas, com troca de lacres. Na segunda, a equipe pretende descartar o primeiro lacre rompido e conservar só o mais recente, porque as numerações já constam da ficha. O § 5º:',[
'exige conservar os lacres rompidos no encadeamento dos novos recipientes, não autorizando eliminar o anterior apenas por haver registro de seu número.',
'permite descartar cada lacre antigo quando se instala outro, pois o registro numérico substitui sua conservação física.',
'reserva a conservação do lacre ao primeiro exame, dispensando-a em intervenções posteriores.',
'obriga retirar os registros da primeira abertura para que a ficha passe a mostrar apenas a última.',
'permite escolher qual lacre guardar conforme a parte que pediu a nova análise.'
],'Após cada rompimento, devem ser anotados os dados da intervenção e do novo lacre, e o rompido deve ser acondicionado no interior do novo recipiente. Na sequência de reacondicionamentos, o registro numérico não é autorização para destruir o lacre já preservado. A finalidade é manter verificável o histórico das intervenções.',[
'O § 5º prevê conservação, não substituição por anotação.',
'O requisito não se limita à primeira abertura.',
'A ficha deve conservar a sequência, não apagar atos anteriores.',
'A custódia não se organiza pela conveniência de uma parte.'
]);
add(278,'CPP, art. 158-E, §§ 3º–4º','Controle de acesso com ressalva vaga quando cabível; distinguir registro pessoal e tramitação do vestígio.',
'Técnico examina etiqueta de vestígio armazenado sem retirá-lo. Depois, outro servidor movimenta o item para local de exame. A central registra apenas a segunda ação, alegando que só saída física gera dever documental. No art. 158-E:',[
'acesso ao vestígio armazenado e tramitação são controles distintos, exigindo identificação e registros próprios das duas ocorrências.',
'o registro da movimentação dispensa documentar o acesso anterior, pois os dois atos pertencem à mesma ocorrência criminal.',
'o primeiro acesso só deve ser registrado se houver rompimento de lacre, que define legalmente a possibilidade de manuseio.',
'a identificação do responsável pela tramitação dispensa data, horário e destinação da movimentação.',
'o acesso interno deve constar apenas da memória do técnico, ficando os registros reservados à saída definitiva.'
],'O § 3º exige identificar as pessoas que acessam o vestígio armazenado e registrar data e hora. O § 4º trata das ações de tramitação, com responsável, destinação, data e horário. Um registro não apaga ocorrência diferente nem faz a documentação depender exclusivamente de retirada, abertura ou saída definitiva.',[
'Pertencer ao mesmo caso não torna os agentes e momentos idênticos.',
'A regra de acesso não se restringe a romper lacre.',
'O § 4º enumera também os dados temporais e de destino.',
'Memória pessoal não substitui os registros previstos.'
]);
add(279,'CPP, arts. 158-A, 158-B e 160; STJ, Informativo 878/2026','Prova digital genérica; diferenciar transformação documentada de cópia de trabalho e adulteração presumida.',
'Cópia de trabalho de arquivo é convertida de formato para análise. O original é preservado e a transformação fica documentada. A cópia convertida tem hash diferente, e a parte afirma que só essa diferença prova adulteração ilícita do original. O controle deve:',[
'examinar a transformação e o vínculo entre os artefatos; hashes diferentes de conteúdos transformados não demonstram, isoladamente, alteração do original preservado.',
'presumir que o original foi alterado porque cada derivado precisa ter hash idêntico, ainda que seu formato e conteúdo técnico tenham mudado.',
'presumir autenticidade integral da cópia pela assinatura do agente, sem conferir a transformação registrada.',
'eliminar a necessidade de preservar o original depois da conversão, já que a cópia de trabalho passa a ser a única fonte.',
'proibir exame da cópia de trabalho em cada hipótese, mesmo quando original, operações e relações forem verificáveis.'
],'Hash identifica conteúdo em determinado estado; transformar formato pode mudar esse identificador. A questão exige controlar original, derivação e operações documentadas, sem tratar a diferença isolada como prova de alteração ilícita da fonte. Documentar a transformação também não cria presunção irrebatível de correção ou dispensa verificar seus efeitos.',[
'Derivado transformado não é necessariamente o mesmo conteúdo binário do original.',
'A autoridade do agente não substitui verificabilidade técnica.',
'A preservação da fonte continua relevante para controle da derivação.',
'O uso de cópia controlável não é proibido por ser cópia.'
]);
add(280,'CPP, art. 235','Documento apenas valorado abstratamente; testar exame de letra e firma contestadas.',
'Autenticidade de letra e firma em documento particular é contestada de modo pertinente. O juízo recusa exame apenas porque a parte que juntou o documento declarou confiar em seu conteúdo. O art. 235:',[
'prevê exame pericial de letra e firma dos documentos particulares quando contestada a autenticidade, não suprido pela confiança unilateral do apresentante.',
'torna suficiente a declaração de confiança de quem juntou o documento, pois a impugnação não pode questionar a assinatura.',
'exige primeiro confissão do suposto signatário sobre a falsidade para permitir o exame.',
'converte a impugnação em prova definitiva de falsificação, dispensando comparação técnica.',
'só permite perícia se o documento tiver origem pública, excluindo documentos particulares da verificação.'
],'O art. 235 determina submeter letra e firma de documento particular a exame pericial quando contestada sua autenticidade. O caso fixa impugnação pertinente, não pedido vazio de repetição. Nem confiança unilateral prova autenticidade nem a alegação de falsidade demonstra seu mérito antes da apreciação adequada.',[
'A confiança de uma parte não resolve a autoria gráfica controvertida.',
'A confissão não é condição do exame previsto.',
'Contestar não equivale a demonstrar falsificação.',
'O artigo trata precisamente de documentos particulares.'
]);
add(281,'CPP, art. 165','Fotografia repetia fixação; cobrar representações alternativas e rubrica na documentação de lesões.',
'Para representar lesões no cadáver, peritos dispõem de esquemas e desenhos tecnicamente úteis, mas a unidade só aceita fotografias e dispensa rubrica nas imagens. Segundo o art. 165:',[
'podem ser juntadas, quando possível, provas fotográficas, esquemas ou desenhos, devidamente rubricados, sem exclusividade da fotografia.',
'a fotografia é a única representação admitida, ficando desenhos e esquemas sem valor documental por sua natureza.',
'a rubrica só é exigível se a imagem substituir integralmente o laudo escrito.',
'os desenhos podem ser apresentados sem vínculo com o exame, pois a simples aparência anatômica autentica sua origem.',
'a representação visual torna desnecessário descrever as lesões e responder aos quesitos pertinentes.'
],'O art. 165 contempla fotografias, esquemas ou desenhos para representar lesões, quando possível, devidamente rubricados. Esses recursos integram a documentação técnica e não se tornam substitutos irrestritos da descrição ou resposta aos quesitos. A variedade de meios não elimina a identificação de seu vínculo com o exame.',[
'O texto prevê também esquemas e desenhos.',
'A exigência não depende de a imagem substituir o laudo.',
'Aparência gráfica não identifica por si a proveniência do registro.',
'Ilustração e descrição técnica cumprem funções complementares.'
]);
add(282,'CPP, arts. 155 e 239','Testemunho tratado como conselho; distinguir várias repetições e fontes independentes.',
'Três pessoas relatam a mesma versão, mas todas declaram tê-la ouvido de uma única pessoa e nenhuma presenciou o fato. O relatório apresenta os relatos como três observações independentes do crime. A análise adequada é:',[
'identificar a dependência da fonte, sem multiplicar artificialmente observações diretas que os depoentes não fizeram.',
'considerar três observações diretas porque foram assinados três termos distintos.',
'presumir verdadeira a fonte inicial pelo número de repetições, dispensando verificar como ela tomou conhecimento.',
'transformar os três relatos em exame pericial indireto apenas pela concordância de conteúdo.',
'excluir cada possibilidade de verificação da fonte inicial, porque relato indireto impede investigar o fato por outros meios.'
],'Repetições podem ter valor contextual, mas não se tornam observações independentes do evento apenas por constarem de termos diferentes. É necessário distinguir conhecimento próprio e informação recebida, examinando a fonte e os demais elementos. O caso não decide admissibilidade ou suficiência abstrata de cada modalidade testemunhal.',[
'Quantidade de termos não muda a percepção que cada pessoa teve.',
'Repetição não substitui controle da origem da narrativa.',
'Concordância verbal não investe os declarantes como peritos.',
'A dependência identificada pode justamente recomendar verificar a fonte por meios lícitos.'
]);
add(283,'CPP, art. 159, § 5º, I','Contraditório repetia definição; cobrar possibilidade de resposta em laudo complementar.',
'Parte requer esclarecimentos aos peritos na forma e antecedência legais. Eles apresentam as respostas em laudo complementar, e o juízo permite que as partes as examinem. A parte afirma que o inciso I proíbe resposta escrita porque o requerimento era de oitiva. O dispositivo:',[
'admite que as respostas sejam apresentadas em laudo complementar, sem transformar essa forma em dispensa de controle das questões efetivamente esclarecidas.',
'proíbe resposta escrita em cada hipótese de esclarecimento após o primeiro laudo.',
'permite laudo complementar apenas se não houver quesitos da defesa, reservando a via escrita à acusação.',
'faz da resposta escrita prova vinculante que as partes não podem questionar posteriormente.',
'transforma o laudo complementar em indicação de assistente, retirando dos peritos a autoria da resposta.'
],'O inciso I prevê oitiva para esclarecer ou responder quesitos, com encaminhamento prévio, podendo os peritos apresentar respostas em laudo complementar. A possibilidade de forma escrita não resolve sozinha se os pontos foram enfrentados nem impede debate e apreciação de necessidade de esclarecimento adicional no caso.',[
'O texto admite expressamente laudo complementar.',
'A possibilidade não é reservada aos quesitos acusatórios.',
'A resposta permanece sujeita a conhecimento, crítica e valoração.',
'Complementar o laudo não muda o papel ou a autoria dos examinadores.'
]);
add(284,'CPP, arts. 155 e 182; CF, art. 93, IX','Valoração genérica repetida; separar dever de motivar e realização pessoal do experimento pelo juiz.',
'Sentença adota resultado pericial, explica sua relevância e enfrenta as críticas técnicas essenciais. A defesa pede nulidade apenas porque o juiz não refez pessoalmente o experimento laboratorial. O dever de valoração:',[
'exige apreciação racional e fundamentada, não realização pessoal dos testes pelo julgador como condição geral de uso do laudo.',
'impõe repetir o experimento pessoalmente antes de aceitar conclusão especializada, mesmo com crítica técnica enfrentada.',
'é transferido ao perito quando o juiz não possui a especialidade, dispensando motivação na sentença.',
'exige rejeitar o laudo por sua natureza técnica, que impediria apreciação por quem exerce jurisdição.',
'só permite considerar resultado se as partes concordarem unanimemente com a metodologia e com a conclusão.'
],'O juiz avalia o alcance da prova e motiva sua utilização, sem se converter no executor dos exames especializados. A adoção fundamentada não é delegação de julgar; tampouco se exige unanimidade das partes. O enunciado fixa enfrentamento das críticas relevantes, distinto de aceitação baseada apenas no prestígio do perito.',[
'Reexecução pessoal não é requisito geral do art. 182.',
'A especialização do perito não substitui a motivação judicial.',
'A natureza técnica não exclui o laudo da valoração jurisdicional.',
'Discordância pode exigir exame de razões, não consentimento unânime para usar prova.'
]);
add(285,'CPP, arts. 160, 181 e 182','Divergência com alternativas absurdas; verificar se resultados se referem ao mesmo objeto.',
'Laudo analisa amostra composta; parecer técnico examina fragmento individual. Os resultados diferem, e a parte pede escolher um deles como falso sem verificar composição e alcance de cada exame. Antes de tratar a diferença como contradição:',[
'é preciso identificar objetos, métodos e inferências, pois resultado de conjunto e de fragmento podem responder a perguntas distintas.',
'deve prevalecer o resultado com mais páginas, por demonstrar maior quantidade de informação produzida.',
'a diferença prova falsidade intencional de um autor, ainda que os objetos examinados não sejam equivalentes.',
'a análise individual invalida a composta por definição, independentemente do objetivo e da representatividade.',
'o laudo oficial dispensa examinar o que foi efetivamente medido no parecer divergente.'
],'Confronto técnico exige verificar comparabilidade. Um resultado sobre mistura e outro sobre componente podem não ser incompatíveis, dependendo das perguntas e da base do exame. Isso não prova que ambos estejam corretos: recomenda esclarecer objeto, método e limites antes de escolher ou rejeitar conclusões por uma contradição apenas aparente.',[
'Extensão textual não resolve comparabilidade técnica.',
'Diferença de resultado não demonstra fraude sem avaliar o que foi examinado.',
'Os métodos podem ter objetos e finalidades legítimos distintos.',
'Oficialidade não dispensa enfrentar crítica tecnicamente pertinente.'
]);
add(286,'CPP, art. 279, II','Perito imparcial exposto em fórmula; aplicar opinião prévia particular sobre o mesmo objeto.',
'Profissional contratado por uma parte emite parecer sobre o objeto do exame. Depois é escolhido como perito do juízo para reapreciar o mesmo objeto, sob argumento de que agora assinará compromisso de neutralidade. No art. 279, II:',[
'a opinião anteriormente emitida sobre o objeto impede a atuação como perito nessa hipótese, não sendo eliminada pela nova promessa de neutralidade.',
'a mudança de contratante apaga a opinião prévia e torna suficiente o compromisso de isenção.',
'a vedação só alcança quem opinou contra a acusação, não quem anteriormente apoiou a hipótese policial.',
'a apresentação do parecer pela parte transforma seu autor em perito oficial sem necessidade de escolha pela autoridade.',
'a experiência anterior no caso afasta a vedação, porque conhecer a versão de uma parte substitui o requisito legal.'
],'O inciso II veda ser perito a quem opinou anteriormente sobre o objeto da perícia. O caso delimita parecer particular para uma parte e nova função de examinador nomeado do mesmo objeto, não simples esclarecimento pelo perito que elaborou regularmente seu próprio laudo. Qualificação e compromisso não apagam a atuação prévia descrita.',[
'A relação anterior com o objeto não deixa de existir por mudança formal de posição.',
'O sentido favorável ou desfavorável da opinião não é o critério da vedação.',
'Juntar parecer não produz investidura oficial.',
'Familiaridade técnica não substitui o requisito de compatibilidade funcional.'
]);
add(287,'CPP, art. 245, § 7º','Busca apenas justificada genericamente; cobrar documentação após execução da diligência.',
'Busca regular termina e os executores deixam de lavrar auto circunstanciado, por entenderem que a decisão judicial anterior já documenta o que foi encontrado. O § 7º do art. 245:',[
'prevê lavratura do auto após a diligência e assinatura com duas testemunhas presenciais, não substituído pela autorização que a antecedeu.',
'permite dispensar o auto se o mandado estiver fundamentado, pois autorização e execução são o mesmo fato documental.',
'exige auto apenas quando nada é encontrado, dispensando registro se houver apreensão de objeto.',
'faz da assinatura do morador substituto obrigatório das testemunhas presenciais previstas.',
'permite usar a lista genérica de objetos procurados como descrição definitiva dos que foram efetivamente apreendidos.'
],'O § 7º manda, finda a diligência, lavrar auto circunstanciado, assinado com duas testemunhas presenciais, sem prejuízo do § 4º. A autorização descreve o que se pode fazer; o auto registra o executado. Não se presume identidade entre objetos buscados e achados nem se dispensa a documentação por o resultado ser positivo.',[
'Autorizar e executar são momentos e conteúdos distintos.',
'Apreender material não afasta o dever do auto.',
'A regra não substitui as testemunhas pela assinatura do morador.',
'O registro precisa retratar o resultado efetivo, não apenas o plano anterior.'
]);
add(288,'CPP, art. 3º-B, XI; CF, art. 5º, X e XII','Reserva apenas definida; aplicar alcance de autorização expressamente delimitada.',
'Autorização judicial de acesso a dados limita a medida a conta e período determinados. A equipe decide buscar deliberadamente dados de outra conta e período sem novo fundamento, não havendo encontro fortuito ou outra base legal na hipótese. A ordem inicial:',[
'não é autorização genérica para extrapolar os limites fixados; a ampliação exige fundamento e controle pertinentes.',
'cobre cada conta relacionada por conjectura, pois obter uma autorização afasta definitivamente a reserva de jurisdição.',
'autoriza mudar o período apenas pela conveniência da equipe, sem explicar a relação do intervalo adicional.',
'pode ser ampliada unilateralmente pelo interessado na acusação, substituindo nova apreciação judicial quando exigida.',
'fica automaticamente sem limites depois do primeiro resultado positivo, que legitima retrospectivamente a busca adicional.'
],'A autorização deve ser cumprida conforme seu alcance. O enunciado afasta descoberta fortuita e outra base de atuação, fixando busca deliberada adicional. Um resultado positivo não elimina os limites ou a necessidade de justificar a ampliação na via competente; a ordem não é renúncia geral à proteção dos dados.',[
'A autorização de um alvo não elimina reserva para alvos adicionais.',
'A extensão temporal também precisa de pertinência demonstrada.',
'A vontade de uma parte não altera por si o alcance da ordem.',
'Resultado útil não cria autorização retroativa sem limites.'
]);
add(289,'CF, art. 5º, X e XII; CPP, art. 3º-B, XI','Proporcionalidade apenas enumerada; comparar alternativas lícitas de igual eficácia demonstrada.',
'Duas diligências lícitas disponíveis alcançam comprovadamente o mesmo objetivo com eficácia equivalente. Uma restringe significativamente mais a privacidade, sem vantagem adicional identificada. O pedido escolhe a mais invasiva só por preferência pessoal. A necessidade exige:',[
'justificar a escolha e enfrentar a alternativa menos restritiva igualmente eficaz, não bastando a preferência do requerente.',
'preferir a mais invasiva por presunção de que maior restrição produz resultado melhor, apesar da equivalência demonstrada.',
'considerar a alternativa menos restritiva irrelevante depois que se identifica finalidade investigativa legítima.',
'dispensar a análise comparativa se o investigado não oferecer espontaneamente todos os dados privados.',
'concluir que nenhuma medida restritiva é admissível em cada caso, mesmo quando a necessidade seja demonstrada.'
],'Finalidade legítima e possibilidade legal não encerram o exame de necessidade. Se há alternativa disponível de igual eficácia e menor impacto, o requerente precisa enfrentá-la. O caso fixa equivalência demonstrada, não impõe escolha cega de meio ineficaz nem proíbe cada restrição de direitos em investigação.',[
'O enunciado afasta a vantagem adicional que se pretende presumir.',
'Legitimidade do objetivo não dispensa controlar o meio escolhido.',
'A falta de entrega espontânea não elimina a comparação das alternativas legais.',
'Proporcionalidade não significa proibição absoluta de medidas necessárias.'
]);
add(290,'CPP, art. 28, § 2º','Vítima com função genérica; aplicar revisão em crime contra patrimônio da União.',
'Em crime praticado em detrimento do patrimônio da União, a chefia do órgão a quem cabe sua representação judicial quer provocar revisão do arquivamento. A unidade recusa apenas porque não se trata de vítima pessoa física. O § 2º do art. 28:',[
'contempla essa possibilidade de provocação pela chefia do órgão de representação judicial, sem limitá-la à vítima pessoa física.',
'reserva a iniciativa exclusivamente ao investigado, excluindo a representação judicial do ente lesado.',
'permite ao órgão substituir o Ministério Público e oferecer denúncia em nome da União por essa simples discordância.',
'atribui a revisão ao chefe de Polícia, por se tratar de interesse patrimonial de ente público.',
'torna a revisão automática e dispensa a manifestação da chefia legitimada, mesmo se ela nada requerer.'
],'O § 2º prevê provocação da revisão ministerial, nos crimes praticados em detrimento dos entes ali mencionados, pela chefia do órgão de representação judicial. O caso fixa União e a chefia competente. A faculdade não transfere titularidade de acusação nem converte revisão em recurso ao chefe de Polícia.',[
'O dispositivo prevê precisamente a iniciativa institucional descrita.',
'Provocar revisão não significa assumir a titularidade da denúncia.',
'A revisão aqui é ministerial, diferente do art. 5º, § 2º.',
'A possibilidade de provocação não é ato automático sem iniciativa.'
]);
add(291,'CF, art. 129, VII–VIII; STF, Tema 184','Controle externo repetia hierarquia; distinguir fiscalização e atribuição investigatória própria do MP.',
'Parecer afirma que a atribuição de controle externo impede o Ministério Público de realizar investigação criminal própria em cada hipótese, mesmo observados os requisitos e garantias aplicáveis. À luz do Tema 184 do STF:',[
'a conclusão é incorreta; o controle externo não exclui a investigação própria reconhecida ao Ministério Público, sujeita aos parâmetros constitucionais.',
'a conclusão é correta porque controlar a polícia e investigar são atribuições constitucionalmente incompatíveis.',
'a investigação própria permite ao Ministério Público praticar atos reservados ao juiz sem autorização, apenas por ser titular da ação.',
'a atribuição própria dispensa documentação e direitos de defesa porque não se trata de inquérito presidido por delegado.',
'a atribuição elimina o controle jurisdicional dos atos do órgão ministerial, tornando suas restrições de direitos definitivas.'
],'O STF reconheceu a possibilidade de investigação criminal pelo Ministério Público, observados seus parâmetros e as garantias pertinentes. Isso é distinto de assumir automaticamente cada investigação policial e não afasta reserva de jurisdição, documentação, direitos defensivos ou controle judicial. O caso não pretende enumerar integralmente os requisitos de instauração e condução.',[
'O STF não estabeleceu essa incompatibilidade absoluta.',
'A atribuição não elimina reserva de jurisdição.',
'A natureza do procedimento não suprime documentação e garantias.',
'Atividade investigatória ministerial permanece sujeita a controle jurisdicional.'
]);
add(292,'Lei 8.906/1994, art. 7º, XXI; CF, art. 5º, LXIII','Defesa apenas elogiada em síntese; distinguir ausência de contraditório pleno e impedimento de assistência do cliente.',
'Investigado tem defensor constituído presente e pede sua assistência durante o ato investigativo. A autoridade impede o advogado de acompanhar o cliente exclusivamente porque não há contraditório pleno no inquérito. Essa característica:',[
'não autoriza impedir a assistência profissional prevista em lei, sem confundir esse direito com direção da investigação pelo advogado.',
'permite afastar o defensor presente de cada ato com seu cliente, reservando assistência à fase judicial.',
'obriga a autoridade a aceitar como verdade a versão defensiva se permitir a presença do advogado.',
'exige que o advogado renuncie ao mandato para poder assistir o cliente como pessoa particular.',
'converte a presença do advogado em nomeação de perito, condicionando a assistência a diploma na especialidade do fato.'
],'O art. 7º, XXI, protege a assistência ao cliente investigado. A fase não se torna processo de contraditório pleno, mas isso não elimina a prerrogativa na hipótese descrita. A questão fixa defensor constituído, presente e assistência solicitada, sem afirmar obrigação universal de designar advogado em cada ato investigativo ou efeito automático sobre cada prova do procedimento.',[
'A fase investigativa não elimina a assistência prevista no inciso.',
'Assistência não vincula a autoridade à versão do cliente.',
'Não se exige renúncia para exercer a função profissional.',
'Assistência jurídica e exame pericial são funções distintas.'
]);
add(293,'CPP, art. 163, parágrafo único','Caso integrado repetia confissão; incluir providência quando não se indica sepultura para exumação.',
'Em exumação para exame, o administrador do cemitério se recusa a indicar a sepultura. A equipe pretende encerrar a diligência definitivamente sem pesquisas, por considerar a indicação condição insuperável. Pelo parágrafo único do art. 163:',[
'a autoridade deve proceder às pesquisas necessárias e registrar o ocorrido no auto, sem fazer da recusa impedimento automático definitivo.',
'a recusa impede cada pesquisa posterior até que o administrador voluntariamente mude de posição.',
'a indicação só é exigível em cemitério público, ficando o particular livre de colaborar na forma do dispositivo.',
'a autoridade pode escolher sepultura por mera aproximação sem documentar os critérios e o resultado das pesquisas.',
'o auto deve omitir a recusa porque apenas a identidade final do cadáver interessa ao procedimento.'
],'O administrador de cemitério público ou particular deve indicar a sepultura. Em caso de recusa, falta de quem indique ou cadáver em lugar não destinado a inumações, a autoridade realiza pesquisas necessárias, fazendo constar tudo do auto. Não se substitui a busca documentada por escolha arbitrária ou paralisação definitiva por esse único motivo.',[
'O dispositivo prevê providências diante da própria recusa.',
'A regra menciona cemitério público ou particular.',
'Pesquisar não equivale a presumir sem base qual sepultura abrir.',
'A documentação deve incluir a ocorrência e as providências tomadas.'
]);
add(294,'CPP, art. 158-B, X','Caso de recebimento repetia 76 e 271; distinguir descarte como liberação e destruição obrigatória.',
'Destinação legal de vestígio autoriza sua liberação por procedimento regular, sem destruição física. O setor afirma que a etapa de descarte do CPP exige incinerar o objeto para encerrar a cadeia. No inciso X:',[
'o descarte é procedimento de liberação segundo a legislação vigente e autorização judicial quando pertinente, não exigindo destruição física em cada hipótese.',
'a destruição por incineração é o único modo de descarte, independentemente da destinação legal do material.',
'a liberação prevista na legislação pode ocorrer sem registro porque deixa de ter relação com o percurso de custódia.',
'a emissão do laudo transfere ao setor poder de escolher a destinação sem observar autorização judicial exigível.',
'o titular do objeto pode ignorar a destinação legal se o material já tiver sido descrito no laudo.'
],'O inciso X define descarte por referência à liberação do vestígio, legislação vigente e autorização judicial quando pertinente. O regime concreto de destinação depende do material e do caso. Não há exigência geral de incineração, nem autorização para liberar informalmente ou escolher destino contrário à determinação aplicável.',[
'O artigo não fixa destruição física como único procedimento.',
'A liberação integra o termo final da história que precisa ser documentada.',
'Laudo não afasta condições legais e autorizações pertinentes.',
'A descrição anterior não autoriza descumprir a destinação legal.'
]);
add(295,'CPP, arts. 4º e 5º; CF, art. 5º, X e XI','Notícia anônima genérica; distinguir corroboração de conduta e de dados neutros.',
'Notícia anônima descreve prática criminosa. Diligências preliminares lícitas não confirmam só nome e endereço: registram fatos relacionados à conduta narrada. Ao pedir medida invasiva, a equipe apresenta esses dados ao juízo. O controle deve:',[
'examinar a corroboração e os requisitos próprios da medida, sem tratar anonimato como licença automática ou impedimento absoluto de apuração.',
'dispensar os requisitos da medida porque a simples realização de diligência preliminar já basta, sem examinar o que ela constatou.',
'considerar os registros insuficientes apenas por a notícia inicial ter sido anônima, sem avaliar seu conteúdo independente.',
'equiparar confirmação da conduta a condenação definitiva, tornando desnecessária instrução posterior.',
'presumir irrelevantes as condições de obtenção dos dados preliminares se eles forem favoráveis à hipótese policial.'
],'A notícia anônima pode ensejar verificação preliminar lícita. A utilidade de seu resultado depende do vínculo com a conduta, e a medida invasiva continua sujeita aos pressupostos próprios e à decisão competente. O caso informa dados relacionados ao fato, em contraste com simples confirmação de cadastros neutros.',[
'Não basta ter praticado um ato: seu resultado e os requisitos da restrição importam.',
'O anonimato inicial não apaga dados obtidos licitamente por fonte verificável.',
'Base para apuração ou medida não equivale a juízo definitivo de culpa.',
'Utilidade acusatória não dispensa licitude de obtenção.'
]);
add(296,'CPP, art. 166, caput e parágrafo único','Esclarecimento genérico repetido; incluir identificação de cadáver exumado e arrecadação de objetos úteis.',
'Após exumação, subsiste dúvida sobre a identidade do cadáver. Há objetos que podem auxiliar a identificação, mas a equipe pretende descartá-los por não constituírem o corpo propriamente dito. O art. 166:',[
'prevê procedimento de reconhecimento e determina arrecadar e autenticar os objetos encontrados úteis à identificação.',
'limita a identificação a comparação visual informal, vedando reconhecimento por repartição competente ou testemunhas.',
'dispensa auto de reconhecimento e identidade quando não há nome conhecido, bastando atribuir número ao corpo.',
'permite eliminar os objetos sem exame porque a identidade só pode ser demonstrada por características anatômicas.',
'faz da dúvida motivo para encerrar a identificação, sem possibilidade de registrar sinais e indicações do cadáver.'
],'O art. 166 prevê reconhecimento pelo Instituto de Identificação ou repartição congênere ou por inquirição de testemunhas, com auto descritivo de reconhecimento e identidade. O parágrafo único determina arrecadar e autenticar objetos encontrados úteis à identificação. A questão não afirma exclusividade desses meios frente a técnicas atuais admissíveis.',[
'O dispositivo contempla meios formais de reconhecimento.',
'A dúvida é precisamente a situação que demanda o procedimento e o auto.',
'Os objetos úteis integram expressamente a providência legal.',
'O artigo determina buscar e documentar sinais, não abandonar o esclarecimento.'
]);
add(297,'CPP, arts. 281 e 277','Síntese moralizante; aplicar dever do intérprete nomeado e escusa atendível.',
'Intérprete regularmente nomeado recusa o encargo sem apresentar motivo, sustentando que só peritos estariam sujeitos à obrigação de aceitá-lo e que sua atividade autônoma permite ignorar a nomeação. Nos arts. 281 e 277:',[
'a equiparação alcança o regime do encargo, ressalvada escusa atendível; a autonomia profissional não autoriza recusa imotivada por esse fundamento.',
'a recusa é livre porque a equiparação do art. 281 só trata de remuneração de servidores públicos.',
'o encargo só se torna obrigatório depois de o intérprete escolher a conclusão probatória a ser favorecida.',
'a obrigação é absoluta e exclui até a possibilidade de apreciar escusa atendível comprovada.',
'o intérprete só precisa justificar recusa se também for designado para produzir laudo de perícia material.'
],'O art. 281 equipara intérpretes aos peritos, e o art. 277 prevê dever de aceitar nomeação com ressalva de escusa atendível. A natureza autônoma do vínculo não elimina o regime da função. A autoridade deve apreciar eventual causa apresentada, sem presumir liberdade de ignorar o encargo nem negar a exceção legal.',[
'O alcance da equiparação não se restringe à remuneração.',
'A função não depende de escolher uma parte a favorecer.',
'O art. 277 ressalva a escusa atendível.',
'A atuação comunicativa já está abrangida pela equiparação.'
]);
add(298,'CPP, art. 6º; STF, Tema 977, tese sobre preservação de dados','Documentação em síntese repetida; distinguir preservação e devassa de conteúdo de celular apreendido.',
'Telefone foi apreendido regularmente. A equipe adota providências justificadas de preservação de dados e metadados, sem explorar conversas privadas, enquanto aguarda decisão sobre acesso. A defesa sustenta que seria obrigatório devolver o aparelho antes de preservar, apenas por faltar autorização de leitura. A distinção é:',[
'a falta de autorização de acesso ao conteúdo não impede por si providências lícitas necessárias à preservação, que não se confundem com devassa irrestrita.',
'cada preservação equivale a leitura integral das conversas, tornando juridicamente idênticos os dois atos.',
'a apreensão autoriza exploração irrestrita de conteúdo, dispensando consentimento ou decisão quando exigidos.',
'preservar exige alterar livremente as mensagens para selecionar as mais úteis, dispensando registro das operações.',
'a autorização futura torna desnecessário justificar as providências já praticadas e documentar sua extensão.'
],'O Tema 977 distingue apreensão, acesso e providências necessárias à preservação, admitidas antes da autorização com justificação posterior nos termos da tese. A hipótese delimita preservação sem exploração de conversas. Essa possibilidade não é autorização genérica de leitura, alteração ou dispensa de documentação e controle.',[
'Preservação e exploração de conteúdo não são atos necessariamente equivalentes.',
'Apreender não autoriza automaticamente acesso irrestrito.',
'Seleção por edição não equivale a preservação íntegra.',
'A providência precisa ser justificável e controlável em seu alcance.'
]);
add(299,'CPP, art. 174, IV; CF, art. 5º, LXIII','Objetividade investigativa genérica; aplicar precatória para padrões voluntários e pessoa em lugar certo.',
'Faltam padrões suficientes para confronto de escrita. Pessoa ausente, em lugar certo, concorda livremente, após ciência da garantia de não autoincriminação, em fornecer material gráfico. Discute-se realizar essa diligência por precatória. O art. 174, IV:',[
'prevê a precatória nessa situação, com consignação das palavras, sem que a via de cooperação autorize compelir colaboração autoincriminadora.',
'proíbe a precatória e exige deslocar a pessoa à unidade de origem em cada hipótese.',
'permite a precatória, mas proíbe indicar as palavras porque isso dispensaria a participação da autoridade destinatária.',
'converte a concordância inicial em renúncia irretratável à garantia, autorizando coerção para terminar o escrito.',
'faz da produção voluntária do padrão reconhecimento automático da autoria do documento questionado.'
],'O inciso IV prevê a diligência por precatória para pessoa ausente em lugar certo, consignando as palavras. O caso fixa insuficiência de padrões e colaboração informada voluntária. A cooperação territorial não afasta a proteção contra compulsão ativa nem significa que escrever o padrão autentique o documento sob análise.',[
'O texto contempla a via de precatória.',
'A consignação das palavras integra a previsão legal.',
'A forma da diligência não autoriza coerção a partir de renúncia presumida.',
'O padrão serve ao confronto, não resolve automaticamente sua conclusão.'
]);
add(300,'CPP, art. 173','Valor da prova repetido em síntese; aplicar conteúdo específico da perícia de incêndio.',
'Em incêndio, laudo identifica causa e ponto de início, mas omite perigo para patrimônio alheio e extensão do dano. A equipe considera essas questões irrelevantes porque não houve morte ou lesão. Pelo art. 173:',[
'o exame também abrange o perigo resultante para vida ou patrimônio alheio, extensão e valor do dano e demais circunstâncias pertinentes.',
'a ausência de vítima lesionada limita o exame à causa do fogo, excluindo análise patrimonial.',
'o ponto de início demonstra automaticamente inexistência de perigo a terceiros, dispensando exame desse aspecto.',
'o valor do dano deve ser escolhido pela parte interessada, sem análise dos peritos quando o fogo já cessou.',
'a perícia só pode tratar da causa se o investigado confessar ter provocado o incêndio.'
],'O art. 173 enumera causa, local de início, perigo resultante para vida ou patrimônio alheio, extensão, valor do dano e circunstâncias relevantes. A ausência de morte não exclui as questões patrimoniais e de perigo. A descrição da causa não responde por si a cada uma dessas dimensões do evento.',[
'O dispositivo contempla expressamente patrimônio alheio e dano.',
'Local de início e perigo resultante são perguntas distintas.',
'O valor integra a apreciação técnica, não escolha unilateral da parte.',
'Confissão não é condição para examinar tecnicamente a causa.'
]);
// Refinamento de distratores após resolução: condições processuais plausíveis, sem troca absurda de funções.
{
const r=rows.find(r=>r.n===292);
r.options[2]='a presença só pode ser admitida depois do indiciamento formal, por não existir assistência profissional antes desse ato.';
r.reasons[1]='A prerrogativa não depende de prévio indiciamento formal.';
r.options[3]='a assistência pode ser substituída pelo envio posterior de cópia do termo, mesmo havendo defensor presente e pedido de acompanhamento.';
r.reasons[2]='Cópia posterior não equivale à assistência requerida no momento do ato.';
r.options[4]='a audiência judicial futura substitui automaticamente a assistência requerida no ato investigativo, afastando a necessidade de observar a prerrogativa atual.';
r.reasons[3]='Participação posterior em juízo não elimina o direito ao acompanhamento já requerido na investigação.';
}
{
const r=rows.find(r=>r.n===297);
r.options[2]='o encargo só se torna vinculante após contrato privado adicional com ambas as partes, apesar da nomeação regular.';
r.reasons[1]='A nomeação para a função não depende desse contrato privado adicional.';
r.options[4]='a escusa só pode ser apreciada depois de ambas as partes concordarem, mesmo se houver causa séria comprovada.';
r.reasons[3]='A apreciação da causa atendível não se condiciona ao consentimento necessário de ambas as partes.';
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
const expected=plan.lots.find(l=>l.lot===5).items;
if(rows.length!==39||new Set(rows.map(r=>r.n)).size!==39||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-processual-penal').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'processual-penal-ajustes-20261212-l5'},decision:'rewrite_after_individual_reading',finding:r.finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=6&&n<=10)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Distribuição não atingida');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8906.htm',
'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://sistemas.web.stj.jus.br/api/portal-jurisprudencia/informativos/0891/download?extensao=PDF',
'https://processo.stj.jus.br/SCON/GetPDFINFJ?edicao=0878',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=184',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=2641697&numeroProcesso=593727&numeroTema=184.+',
'https://portal.stf.jus.br/processos/listarProcessos.asp?classe=ARE&numeroProcesso=1042075',
'https://www.stf.jus.br/arquivo/informativo/documento/informativo1184.htm'
];
fs.writeFileSync('dist/assets/processual-penal-ajustes-lote5.js','// Lote 5: 39 revisões por decisão individual.\nexport const processualPenalAjustesLote5 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_5_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,audited:39,rewritten:39,method:'Leitura integral dos 39 originais, criação individual de casos e resolução com fundamento da correta e justificativas específicas de descarte dos quatro distratores. Consulta ao CPP vigente, Constituição, Estatuto da Advocacia e precedentes pertinentes do STF e STJ. Comparação com o banco seguida de leitura dirigida das proximidades.',sources,scope:'Quinto e último lote dos 239 candidatos. Preserva IDs, números, temas e áreas. Cadeia de custódia, prova técnica, peritos e intérpretes e integração de regras processuais do escopo existente.',limits:'Conclui os 239 candidatos, mas não a matéria: os 61 provisórios ainda exigem conferência individual antes do fechamento. Não garante erro zero ou dificuldade psicometricamente calibrada. Publicação depende de verificação própria.',items},null,2)+'\n');
console.log(JSON.stringify({count:39,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
