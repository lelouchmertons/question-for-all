import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='f561939',temp='dist/assets/.processual-l3-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(146,'CPP, arts. 158-A, 158-B, IX, e 160','Conservação apenas contraposta a respostas absurdas; distinguir degradação e conclusão negativa.',
'Amostra perde, durante guarda inadequada documentada, a característica que o exame buscaria detectar. O laudo informa resultado negativo, e a acusação o interpreta como prova de que a característica nunca existiu no material coletado. Essa interpretação:',[
'ignora a degradação conhecida; o resultado atual não demonstra por si a ausência da característica no momento da coleta.',
'é adequada porque resultado negativo é retrospectivamente conclusivo, ainda que o material tenha sofrido alteração relevante.',
'é adequada se o recipiente mantiver o mesmo lacre, pois o fechamento impede perda de características internas.',
'é inadequada apenas por não haver confissão confirmando o resultado, requisito da valoração de exame negativo.',
'é adequada porque a guarda posterior à coleta não integra a base necessária à interpretação do exame.'
],'A conservação afeta o que ainda pode ser observado. Havendo perda documentada da característica investigada, ausência no exame posterior não prova ausência originária. O laudo e sua valoração devem enfrentar essa limitação, sem presumir adulteração, exigir confissão ou equiparar lacre intacto a conservação química adequada.',[
'A alteração informada limita a inferência retrospectiva do resultado negativo.',
'O lacre protege o fechamento, mas não elimina degradação interna.',
'A confissão não é condição para avaliar o alcance do resultado.',
'A história de guarda pode ser decisiva para interpretar o material recebido.'
]);
add(147,'CPP, art. 158-D, §§ 4º e 5º','Rastreabilidade cobrada como pergunta de definição; exigir finalidade e continuidade entre lacres.',
'Ficha registra quem abriu recipiente, data e local da abertura, mas não a finalidade nem os dados do novo lacre. O gestor afirma que identificar o agente basta para reconstruir a intervenção. Na regra de rompimento:',[
'a identificação pessoal não supre a finalidade e os dados do novo lacre, que também devem constar na ficha de acompanhamento.',
'a finalidade só precisa ser registrada se o responsável não for perito oficial, pois sua função já explica cada abertura.',
'o novo lacre deve constar apenas no recipiente, ficando sua referência excluída da ficha para evitar duplicidade.',
'a data e o local substituem a finalidade se permitirem presumir que a abertura ocorreu para análise.',
'os dados omitidos podem ser dispensados quando a nova embalagem é do mesmo modelo da anterior.'
],'O § 4º exige nome e matrícula do responsável, data, local, finalidade e informações do novo lacre. Saber quem abriu não explica por que o fez nem vincula documentalmente o fechamento seguinte. O dever não depende do modelo da embalagem ou da função oficial de quem realizou a abertura.',[
'A finalidade deve ser registrada mesmo quando o responsável é oficial.',
'A ficha deve conter as informações referentes ao novo lacre.',
'Presunção de propósito não substitui o registro exigido.',
'Identidade de modelo não afasta identificação do fechamento concreto.'
]);
add(148,'CPP, arts. 280 e 254, V','Imparcialidade descrita como valor moral; aplicar causa objetiva de suspeição.',
'Perito nomeado mantém dívida pessoal direta com o querelante, fato comprovado nos autos. Alega que sua qualificação técnica e o uso de instrumento automatizado tornam a relação irrelevante à atuação. Pelo CPP:',[
'as regras de suspeição dos juízes se estendem aos peritos no que couber, não sendo a dívida pessoal neutralizada pela automação do exame.',
'a dívida só importa se o laudo já apresentar resultado favorável ao credor, sendo prematuro apreciá-la antes do exame.',
'a automação afasta o regime de suspeição, porque nesse caso o perito apenas entrega resultado produzido pelo equipamento.',
'a causa alcança apenas o perito não oficial, ficando o oficial protegido pela presunção de legitimidade de seus atos.',
'a relação financeira é pertinente apenas ao processo de cobrança, não à possibilidade de recusa na causa penal.'
],'O art. 280 estende aos peritos, no que aplicável, a suspeição dos juízes. O art. 254, V, contempla credor ou devedor de parte. A hipótese fixa dívida pessoal direta, não vínculo institucional remoto. Aptidão, investidura e automação não suprimem o exame da relação pessoal relevante.',[
'A causa de suspeição não depende de resultado favorável já apresentado.',
'Automação não elimina escolhas e responsabilidades do examinador.',
'O art. 280 não reserva o regime aos não oficiais.',
'A relação pode repercutir na suspeição mesmo sem discussão da dívida na causa penal.'
]);
add(149,'CPP, arts. 158-B, VII, e 158-E, §§ 2º–4º','Recebimento genérico repetia item 76; explorar erro de registro e retificação rastreável.',
'Ao conferir o protocolo, a central identifica troca de código que vinculou uma transferência ao vestígio errado. Há registros contemporâneos que permitem corrigir o dado. O setor pretende sobrescrever a ficha e apagar a informação anterior. A solução compatível com o rastreio é:',[
'formalizar a retificação preservando o registro anterior e a base da correção, sem criar aparência de documentação originária diversa.',
'apagar o dado anterior e usar a data da coleta para a correção, pois o código correto torna irrelevante o histórico do erro.',
'manter o erro sem ressalva até a sentença, porque protocolo de recebimento não pode ser retificado documentalmente.',
'corrigir apenas a cópia enviada ao juiz, deixando a central com identificação incompatível para preservar o documento interno.',
'substituir o protocolo por declaração de que a amostra foi examinada, dispensando reconstituir a transferência.'
],'A documentação deve permitir reconstruir a posse real e as intervenções no registro. Corrigir erro demonstrável não exige conservar uma identificação sabidamente falsa como se correta fosse, mas deve manter auditabilidade da retificação, seu autor, momento e fundamento. Apagar o percurso documental prejudica justamente esse controle.',[
'Retrodatagem e apagamento ocultam a alteração em vez de documentá-la.',
'A possibilidade de correção rastreável não equivale a alterar materialmente a transferência passada.',
'Registros contraditórios entre central e autos mantêm a deficiência de identificação.',
'O resultado do exame não substitui documentação da transferência.'
]);
add(150,'CPP, arts. 160 e 182; CF, art. 93, IX','Resultado probabilístico sem dados concretos; distinguir probabilidade de achado e probabilidade de culpa.',
'Laudo informa que determinado achado seria raro em pessoas sem vínculo com a amostra, sob hipóteses expressas. A sentença converte essa frequência, sem outra análise, na probabilidade de o acusado ser culpado. O vício está em:',[
'equiparar grandezas condicionadas diferentes, sem justificar a passagem do resultado técnico à responsabilidade penal no conjunto probatório.',
'usar um resultado probabilístico, pois conclusões dessa natureza não podem integrar laudo pericial criminal.',
'considerar dados estatísticos antes de ouvir o investigado, já que a confissão é condição de seu valor técnico.',
'deixar de atribuir prevalência ao laudo por ser oficial, hipótese em que a probabilidade de culpa passa a ser vinculante.',
'discutir o resultado na sentença, porque a indicação de frequência reserva ao perito a definição final da culpa.'
],'Frequência de um achado em determinada população e probabilidade de culpa não são a mesma pergunta. A passagem exige examinar hipóteses, contexto e demais elementos, sem transpor numericamente uma medida para outra. A prova probabilística pode ser relevante, mas deve ser valorada dentro do alcance efetivamente demonstrado.',[
'Probabilidade não torna o exame inadmissível por sua natureza.',
'A confissão não valida nem constitui requisito de uso da estatística.',
'Oficialidade não cria equivalência estatística ou vinculação judicial.',
'A responsabilidade penal continua dependente de apreciação judicial fundamentada.'
]);
add(151,'CPP, art. 279, II','Interesse pessoal sem causa precisa; exigir vedação ao perito que já depôs no processo.',
'Pessoa tecnicamente qualificada, que prestou depoimento como testemunha no processo sobre o fato, é depois escolhida para realizar perícia no mesmo feito. A autoridade entende que o compromisso de imparcialidade supera a atuação anterior. Pelo art. 279, II:',[
'o depoimento já prestado constitui impedimento à atuação como perito, não afastado por compromisso posterior de imparcialidade.',
'o compromisso basta se o depoimento não tiver sido favorável à parte que pediu a perícia.',
'o impedimento só existe quando o depoimento contiver confissão de participação no fato examinado.',
'a qualificação técnica permite acumular as duas posições se o novo laudo não citar o depoimento anterior.',
'a vedação depende de a parte provar erro concreto no laudo, não incidindo na escolha do examinador.'
],'O inciso II impede atuação de quem já prestou depoimento no processo ou opinou anteriormente sobre o objeto da perícia. A situação descrita é a primeira hipótese. Qualificação, promessa de isenção ou omissão do depoimento no laudo não removem a incompatibilidade prevista para a função.',[
'O conteúdo favorável ou desfavorável do depoimento não é essa condição legal.',
'O inciso não exige confissão de participação.',
'Não mencionar a atuação anterior não elimina sua ocorrência.',
'A vedação deve ser considerada na nomeação, sem aguardar erro no resultado.'
]);
add(155,'CPP, arts. 276 e 159, § 3º','Nomeação com alternativas sobre condenação; separar poder de nomear e participação técnica das partes.',
'Parte pede perícia e exige escolher quem será o perito nomeado, sustentando que a formulação de quesitos lhe confere esse poder. A autoridade deve distinguir:',[
'a nomeação do perito da faculdade de formular quesitos e indicar assistente técnico, que não transfere à parte a escolha do examinador nomeado.',
'a escolha do perito da homologação do laudo, cabendo a primeira à parte que requereu o exame e a segunda à autoridade.',
'a escolha do perito oficial da escolha do não oficial, esta reservada unilateralmente à parte que apresentou os quesitos.',
'a autoria dos quesitos da indicação de assistente, já que só pode indicar assistente quem houver sido autorizado a nomear perito.',
'o pedido de perícia da participação das partes, que fica proibida depois de a autoridade nomear o examinador.'
],'O art. 276 afasta intervenção das partes na nomeação. O art. 159, § 3º, admite quesitos e indicação de assistente por legitimados. São instrumentos distintos: exercer contraditório técnico não corresponde a escolher unilateralmente o perito nomeado nem fica vedado pela nomeação realizada.',[
'Requerer o exame não atribui à parte a primeira competência proposta.',
'O art. 276 não estabelece essa escolha unilateral do não oficial.',
'A indicação de assistente não depende de poder de nomear perito.',
'A nomeação não exclui os instrumentos de participação previstos no art. 159.'
]);
add(159,'CPP, arts. 281, 280 e 254, I','Neutralidade do intérprete apenas afirmada; aplicar equiparação para suspeição por amizade íntima.',
'Intérprete nomeado é amigo íntimo do acusado. Sustenta que suspeição só se aplica a quem produz laudo, pois traduzir não envolve decisão sobre culpa. Pela equiparação legal:',[
'a função comunicativa não o exclui do regime aplicável de suspeição dos peritos, devendo ser examinada a amizade íntima comprovada.',
'a suspeição só poderá ser examinada depois que se demonstrar alteração concreta da tradução em favor do acusado.',
'a amizade é irrelevante porque o intérprete não decide a culpa, sendo a regra exclusiva de quem exerce jurisdição.',
'a equiparação limita-se ao pagamento e não alcança as regras sobre imparcialidade do nomeado.',
'a nomeação judicial afasta a causa pessoal, tornando suficiente a assinatura do termo de compromisso.'
],'O art. 281 equipara intérpretes aos peritos para os efeitos legais. Combinado com o art. 280, alcança a suspeição aplicável, incluindo amizade íntima com parte. A apreciação dessa relação não exige aguardar tradução demonstradamente adulterada, nem se elimina pela nomeação ou por a função não ser decisória.',[
'A suspeição não depende de erro favorável já consumado.',
'Não decidir culpa não afasta a equiparação legal.',
'O alcance do art. 281 não se restringe a remuneração.',
'A nomeação e o compromisso não neutralizam a causa pessoal descrita.'
]);
add(160,'CPP, art. 159, § 7º','Interdisciplinaridade moralizante; distinguir faculdade de vários oficiais de requisito automático de validade.',
'Perícia complexa envolve duas áreas, ambas abrangidas pela qualificação do oficial designado. A parte alega nulidade apenas porque não foram nomeados dois oficiais, embora não aponte deficiência do exame. O § 7º:',[
'permite designar mais de um oficial nessa hipótese, sem estabelecer nulidade automática fundada exclusivamente no número de áreas.',
'impõe um oficial para cada área mencionada no laudo, ainda que um profissional detenha a qualificação necessária.',
'proíbe a atuação de vários oficiais, reservando a pluralidade exclusivamente aos assistentes indicados pelas partes.',
'exige que a parte escolha o segundo oficial antes de o primeiro iniciar a análise multidisciplinar.',
'transforma o assistente da parte em segundo oficial para completar a composição obrigatória do exame.'
],'O § 7º autoriza pluralidade em perícia complexa que abranja mais de uma área, mas não institui a paridade automática alegada. A hipótese fixa qualificação suficiente e ausência de falha apontada. Isso não impede demonstrar insuficiência concreta que justifique especialistas adicionais ou esclarecimentos.',[
'O texto usa faculdade de designação, não a proporção obrigatória proposta.',
'A possibilidade contempla também peritos oficiais.',
'A indicação de assistente não confere escolha do oficial.',
'Assistência da parte não se converte em investidura oficial.'
]);
add(162,'CPP, arts. 173 e 160','Perícia indireta genérica; limitar reconstrução de incêndio às fontes remanescentes verificáveis.',
'Local de incêndio foi reconstruído antes do exame. Restam fotografias identificadas e registros técnicos confiáveis, suficientes para analisar alguns aspectos, mas não para localizar com segurança o foco inicial. No exame indireto:',[
'os peritos podem examinar os aspectos sustentados pelas fontes e declarar a limitação sobre o foco, sem completar a lacuna pela narrativa da acusação.',
'a impossibilidade de localizar o foco impede expor outros resultados técnicos mesmo que os registros os sustentem.',
'a atribuição do exame exige indicar um foco definido, podendo usar a versão da autoridade como dado técnico substitutivo.',
'o uso de fotografias converte o exame em prova oral, dispensando laudo e indicação das fontes utilizadas.',
'a confiabilidade de parte dos registros permite tratar como demonstradas as informações que eles não documentaram.'
],'O art. 173 indica questões relevantes ao incêndio, como causa, local de início, perigo e danos. A insuficiência para uma resposta não cria fundamento para inventá-la nem apaga resultados que as fontes sustentem. O exame indireto continua técnico, documentado e limitado ao que seus dados permitem concluir.',[
'Uma limitação localizada não impede registrar achados tecnicamente sustentados.',
'A narrativa da autoridade não preenche por si uma lacuna do exame.',
'Análise especializada de registros não se transforma em depoimento pela fonte utilizada.',
'Confiabilidade não amplia o conteúdo efetivamente documentado.'
]);
add(165,'CPP, art. 159, § 3º','Contraditório apenas definido; exigir reconhecer legitimados além de acusador e acusado.',
'Ofendido formula quesitos e indica assistente técnico. O juízo rejeita os pedidos exclusivamente porque ele não é Ministério Público nem acusado, sem apontar outro impedimento. Na enumeração do § 3º:',[
'o ofendido também está contemplado, não sendo correta a exclusão fundada apenas na ausência dessas duas posições.',
'os pedidos são privativos do Ministério Público e do acusado, podendo o ofendido apenas sugeri-los informalmente.',
'o ofendido só integra a enumeração depois de assumir a condição de querelante em ação privada.',
'o ofendido pode formular quesitos, mas a indicação de assistente é reservada ao assistente de acusação.',
'a indicação de assistente elimina o direito do ofendido a formular quesitos no mesmo exame.'
],'O § 3º contempla Ministério Público, assistente de acusação, ofendido, querelante e acusado para quesitos e indicação de assistente técnico. O caso examina legitimidade, sem dispensar condições de admissão e atuação do profissional. As faculdades não são excludentes e não exigem converter o ofendido em querelante.',[
'A enumeração legal é mais ampla que essas duas posições.',
'Ofendido e querelante são mencionados como posições distintas.',
'O texto não reserva essa segunda faculdade ao assistente de acusação.',
'A formulação de quesitos pode coexistir com assistência técnica.'
]);
add(166,'CPP, art. 159, § 6º, e arts. 160 e 181','Acesso genérico repetia item 104; explorar exceção de conservação sem exclusão de controle documental.',
'Material foi legitimamente consumido em exame cuja natureza impedia conservar amostra. A defesa requer exame físico pelo assistente e esclarecimentos sobre os registros disponíveis. A impossibilidade de conservação:',[
'limita a disponibilização física prevista no § 6º, mas não torna o laudo e seus registros imunes a questionamentos e esclarecimentos.',
'impõe fabricar amostra equivalente para cumprir o acesso, ainda que não corresponda ao vestígio efetivamente examinado.',
'torna o laudo automaticamente inadmissível, mesmo demonstrada impossibilidade técnica de reservar material.',
'permite negar também o debate dos registros, porque a ressalva encerra a atuação defensiva sobre o exame.',
'exige entregar o recipiente vazio como substituto suficiente do material, dispensando esclarecer a operação que o consumiu.'
],'O § 6º ressalva a impossibilidade de conservação para disponibilização do material. Isso não elimina controle possível sobre método, registros e alcance das conclusões, inclusive por esclarecimentos. A hipótese informa consumo legítimo e inevitável, distinto de omissão injustificada de reserva quando havia material para preservá-la.',[
'Acesso não se cumpre com criação de material sem identidade com a fonte.',
'A ressalva legal impede essa conclusão automática fundada apenas na impossibilidade.',
'Limite de reexame físico não significa exclusão de contraditório sobre o laudo.',
'Recipiente vazio não substitui a informação técnica sobre o consumo.'
]);
add(168,'CPP, art. 158-C, caput e § 1º','Papel do perito na cadeia descrito sem critério; distinguir preferência de coleta e regime dos vestígios.',
'Vestígio foi coletado por agente não perito, em procedimento identificado e documentado. A parte sustenta invalidade automática apenas pela função do coletor, sem apontar outra falha. No caput do art. 158-C:',[
'a coleta por perito oficial é preferencial, não exclusiva; a atuação por outro agente não dispensa o regime legal de tratamento e documentação.',
'a coleta é exclusiva de perito oficial, tornando a função do coletor suficiente para invalidar o material em cada hipótese.',
'a preferência afasta as regras de custódia quando a coleta é feita por outro agente público.',
'a identidade funcional deixa de importar porque a documentação autoriza o agente a emitir o laudo oficial em lugar do perito.',
'a coleta não oficial exige eliminar a documentação inicial e reiniciar a cadeia no recebimento pelo laboratório.'
],'O caput indica coleta preferencialmente por perito oficial. O § 1º mantém o tratamento legal dos vestígios coletados no inquérito ou processo. Preferência não equivale a exclusividade, mas tampouco dispensa técnica, documentação e exame de eventual falha concreta; não se atribui ao coletor a função oficial de emitir laudo.',[
'A palavra legal indica preferência, não a exclusividade afirmada.',
'O regime de custódia não depende de o primeiro coletor ser perito.',
'Documentar coleta não investe o agente na função de perito oficial.',
'A história anterior precisa ser preservada, não apagada e reiniciada.'
]);
add(169,'CPP, arts. 160, 181 e 182','Validação tratada como garantia universal; testar domínio de aplicação do método.',
'Laudo utiliza método validado para certo tipo de material em amostra de natureza distinta. Não apresenta verificação de adequação à nova matriz, embora a diferença possa afetar o resultado. A referência à validação anterior:',[
'não demonstra sozinha adequação ao material do caso; cabe esclarecer a aplicabilidade e o efeito da diferença na conclusão.',
'dispensa examinar a nova matriz porque validação em um material se estende automaticamente a outros.',
'prova erro no resultado, tornando desnecessário esclarecer a possibilidade de aplicação à amostra concreta.',
'dispensa quesitos sobre a aplicação porque método validado não pode ser objeto de crítica técnica.',
'autoriza tratar a diferença como irrelevante se o resultado coincidir com a hipótese inicialmente investigada.'
],'Validação tem condições e limites de aplicação. A questão fixa diferença potencialmente relevante de matriz e ausência de demonstração de adequação. Isso justifica esclarecimento e controle da inferência, não presunção automática de acerto ou erro. A descrição e a resposta técnica precisam permitir avaliar a aplicação concreta.',[
'A extensão da validade a outra matriz não se presume por simples referência.',
'Falta de demonstração de adequação não prova por si o sinal do erro.',
'Validação não impede questionar se o método foi aplicado dentro de seu domínio.',
'Coincidência com a hipótese não demonstra adequação técnica.'
]);
add(170,'CPP, arts. 160 e 182','Inconclusividade descrita como honestidade; distinguir falha de teste e conclusão de ausência.',
'Teste não alcança o desempenho mínimo necessário para interpretar uma amostra degradada. O laudo registra resultado inconclusivo. A decisão o trata como identificação negativa, por não ter sido confirmado o vínculo investigado. A distinção correta é:',[
'a ausência de resultado interpretável não equivale a exclusão técnica do vínculo, devendo a decisão considerar o limite declarado.',
'a inconclusividade exclui o vínculo porque o teste não produziu confirmação positiva.',
'a inconclusividade confirma o vínculo quando a degradação pode explicar a falta de resultado.',
'o laudo deve ser convertido em positivo ou negativo antes de ser juntado, pois resultado inconclusivo é juridicamente inexistente.',
'o resultado só pode ser inconclusivo depois de haver anuência das partes quanto à impossibilidade de interpretação.'
],'Não obter dado interpretável é diferente de obter dado apto a excluir uma hipótese. Tampouco permite confirmá-la sob argumento de que a degradação explicaria a falha. A função do laudo é declarar o que o exame sustenta e seus limites; a decisão deve enfrentar essa diferença em vez de alterar o significado técnico do resultado.',[
'A falta de confirmação não é exclusão produzida por teste interpretável.',
'Explicar a falha não demonstra o vínculo que o exame não conseguiu testar.',
'A perícia pode concluir por limitação devidamente explicada.',
'O limite decorre dos dados e método, não de acordo entre as partes.'
]);
add(171,'CPP, arts. 159, caput e §§ 3º–4º, e 276','Parecer particular genericamente elogiado; distinguir documento técnico e investidura como examinador.',
'Parte contrata especialista e junta parecer. Sem nomeação como perito oficial ou não oficial, o profissional exige assinar o laudo oficial em substituição ao examinador, alegando equivalência de diplomas. A contratação:',[
'não confere essa investidura; o parecer pode ser apreciado, mas não transforma seu autor em substituto do perito nomeado.',
'confere a função oficial se o diploma do contratado tiver o mesmo nível do diploma do examinador.',
'autoriza substituir o perito desde que o parecer tenha sido apresentado antes da conclusão do laudo.',
'torna o parecer inexistente como documento técnico, mesmo quando suas razões sejam pertinentes ao exame.',
'atribui ao contratado poder de nomear segundo examinador para que ambos completem a perícia oficial.'
],'Qualificação acadêmica não equivale a investidura na função pericial do caso. A parte pode apresentar contribuição técnica nos termos processuais, sem escolher ou substituir unilateralmente o perito nomeado. O erro de pretender substituição não exige ignorar razões técnicas pertinentes do parecer juntado.',[
'Igualdade de nível acadêmico não produz nomeação oficial.',
'A anterioridade do documento não transfere a função do nomeado.',
'O documento pode ser conhecido e valorado sem equivalência de funções.',
'A contratação não atribui competência para nomear examinadores.'
]);
add(172,'CPP, arts. 158-B, III, e 169','Contexto espacial apenas definido; aplicar perda de orientação e limite de reconstrução.',
'Fragmentos são recolhidos sem registro de orientação e distância entre si. As análises de composição são regulares, mas o laudo pretende reconstruir a direção de dispersão apenas a partir da semelhança química. A composição:',[
'não reconstitui sozinha a informação espacial omitida; é preciso delimitar o que os dados disponíveis sustentam sobre a dinâmica.',
'substitui a fixação espacial porque fragmentos semelhantes provêm da mesma trajetória em cada ocorrência.',
'torna dispensável registrar a posição se o recolhimento foi feito por perito oficial.',
'impede aproveitar a análise química, ainda que a falha diga respeito apenas à reconstrução da posição relativa.',
'permite usar a ordem de entrada no laboratório como equivalente à distância e orientação originais.'
],'A fixação preserva descrição e posição no cenário. Composição e relações espaciais fornecem informações diferentes. A perda de distância e orientação pode limitar uma reconstrução sem tornar inexistente o resultado químico regularmente obtido. A dinâmica não pode ser completada por equivalência sem suporte técnico.',[
'Semelhança química não determina uma trajetória espacial única.',
'A função oficial do coletor não substitui o registro contextual.',
'O alcance da falha deve ser separado do que a análise ainda sustenta.',
'A sequência de recepção não corresponde à geometria originária do local.'
]);
add(174,'CPP, arts. 160 e 181','Reprodutibilidade tratada como slogan; exigir informação sobre processamento além de tabela final.',
'Outro especialista recebe a mesma tabela de resultados do laudo, mas não tem acesso aos critérios usados para excluir medições e calcular o resultado final. O órgão considera a revisão viável só por fornecer os números consolidados. Nesse quadro:',[
'a tabela final pode ser insuficiente para revisar o processamento; devem ser esclarecidas as operações relevantes e seus critérios.',
'a revisão está assegurada porque coincidir com o número final é suficiente para controlar como ele foi obtido.',
'os critérios de exclusão só interessam ao autor do laudo, não podendo ser objeto de quesitos das partes.',
'a impossibilidade de reproduzir o cálculo confirma sua correção por indicar especialização exclusiva do examinador.',
'o segundo especialista precisa aceitar o resultado até encontrar erro sem conhecer quais dados foram excluídos.'
],'Controle técnico não se resume a ler o produto final. Se a exclusão de medições e o cálculo afetam a conclusão, sua explicação pode ser necessária para examinar a consistência do laudo. A exigência se limita às operações relevantes para esse controle, sem pressupor divulgação de informação alheia ao objeto.',[
'Conferir o total não demonstra a validade da seleção e do cálculo.',
'Critérios que alteram o resultado são objeto possível de esclarecimento técnico.',
'Falta de reexecução controlável não demonstra correção.',
'Não se deve exigir prova de erro escondendo a operação questionada.'
]);
add(175,'CPP, art. 174, III','Comparação sem procedimento; cobrar exame de padrões em arquivo quando não podem ser retirados.',
'Padrões necessários ao confronto de escrita estão em arquivo público e não podem ser retirados. A autoridade pretende desistir do exame por considerar indispensável remeter os originais ao laboratório. Pelo inciso III:',[
'a diligência pode ser realizada no arquivo, se os documentos não puderem ser retirados, observadas as condições do exame.',
'a proibição de retirada torna os padrões juridicamente imprestáveis, mesmo sendo possível examiná-los no arquivo.',
'os originais devem ser removidos apesar da restrição, pois a requisição elimina as condições de guarda do arquivo.',
'a impossibilidade de remoção autoriza atribuir a autoria por simples descrição verbal feita pelo arquivista.',
'os padrões devem ser substituídos pela conclusão de outro processo, dispensando comparação com os documentos disponíveis.'
],'O art. 174, III, permite requisitar documentos de arquivos ou estabelecimentos públicos quando necessário e realizar ali a diligência se não puderem ser retirados. A restrição à remoção não se confunde com impossibilidade de exame nem autoriza prescindir dos padrões disponíveis por mera descrição ou conclusão alheia.',[
'O dispositivo contempla exame no próprio local do arquivo.',
'A lei fornece alternativa à retirada, em vez de ignorar sua impossibilidade.',
'Descrição verbal não equivale ao confronto dos padrões.',
'A conclusão de outro caso não substitui automaticamente o exame possível.'
]);
add(176,'CPP, art. 163, caput','Tempo na perícia reduzido a perecibilidade; aplicar formalização da exumação.',
'Autoridade determina exumação para exame cadavérico e pretende deixar à equipe a escolha informal de dia e hora, sem agendamento oficial, por ser diligência urgente. Segundo o art. 163:',[
'a autoridade deve providenciar dia e hora previamente marcados para a diligência, da qual será lavrado auto circunstanciado.',
'a urgência dispensa marcar dia e hora, bastando registrar no laudo que o cadáver foi examinado.',
'o horário deve ser escolhido pela família, que assume a competência formal da autoridade para a diligência.',
'a exumação só exige data previamente marcada quando o cemitério exigir pagamento para abertura da sepultura.',
'o auto circunstanciado é substituído pela certidão de óbito, por esta já documentar a identidade do falecido.'
],'O caput do art. 163 determina que a autoridade providencie a diligência em dia e hora previamente marcados e que se lavre auto circunstanciado. O caso trata dessa organização formal, não fixa prazo mínimo de espera. Urgência não elimina, por si, documentação e definição prévia dos elementos do ato.',[
'O laudo não substitui a organização e o auto previstos para a exumação.',
'A família não assume a competência formal indicada no dispositivo.',
'A previsão não depende de cobrança pelo cemitério.',
'A certidão de óbito não documenta o ato de exumação realizado.'
]);
add(177,'CPP, art. 180','Divergência exposta como boa prática; aplicar formas legais de registro sem exigir laudo unânime.',
'Dois peritos chegam a respostas diferentes. O setor exige que um retire sua conclusão para produzir documento único consensual, alegando que o CPP não admite laudos separados. Pelo art. 180:',[
'as posições podem constar do auto ou de laudos separados; a discordância não autoriza ocultar uma resposta para simular consenso.',
'o laudo só pode ser juntado depois de um perito aderir ao outro, pois divergência impede documentação formal do exame.',
'a assinatura do perito mais antigo substitui a resposta do outro, que deve ser retirada do registro.',
'os laudos separados são admitidos apenas quando ambos apresentarem a mesma conclusão por métodos distintos.',
'a nomeação posterior de terceiro autoriza apagar as respostas anteriores por terem perdido relevância processual.'
],'O art. 180 admite consignar no auto as declarações e respostas de cada um ou redigir separadamente os laudos, além de prever terceiro examinador. A forma de registro deve mostrar a divergência real. Buscar esclarecimento não corresponde a suprimir uma posição tecnicamente sustentada para produzir aparência de unanimidade.',[
'A divergência pode e deve ser formalmente documentada.',
'Antiguidade não confere poder de eliminar a conclusão alheia.',
'O dispositivo contempla separação precisamente diante de divergência.',
'A atuação do terceiro não apaga a história das análises anteriores.'
]);
add(178,'CPP, arts. 158, 167 e 171','Oral e técnico definidos genericamente; aplicar exigência pericial em rompimento de obstáculo com vestígios disponíveis.',
'Em furto por rompimento de obstáculo, há vestígios preservados e exame viável. Duas testemunhas descrevem o rompimento, e a autoridade decide dispensar o exame apenas pela concordância dos relatos. Nessa hipótese:',[
'a concordância testemunhal não afasta o exame exigido quando há vestígios disponíveis, distinto do suprimento por desaparecimento previsto no art. 167.',
'a quantidade de testemunhas converte os relatos em perícia indireta, dispensando o exame do obstáculo preservado.',
'a dispensa depende apenas de os relatos serem colhidos em juízo, sem necessidade de justificar impossibilidade do exame.',
'o exame só seria exigido se as testemunhas divergissem sobre o rompimento, pois a perícia é subsidiária da prova oral.',
'a identificação do suspeito pelas testemunhas satisfaz também a descrição técnica de instrumentos e meios do rompimento.'
],'O art. 158 exige exame quando a infração deixa vestígios. O art. 167 prevê suprimento quando desapareceram, não por mera concordância de relatos quando o exame é viável. O art. 171 ainda disciplina aspectos técnicos do rompimento, que não se presumem esclarecidos apenas pela identificação de autoria.',[
'Número de relatos não os transforma em exame técnico.',
'Judicializar os relatos não cria a impossibilidade descrita no art. 167.',
'A obrigação não depende de conflito entre testemunhas.',
'Indicar pessoa não equivale a examinar os meios e instrumentos do fato.'
]);
add(179,'CPP, arts. 158-A, 158-D e 160','Lacre violado com distratores sobre condenação; distinguir anomalia observada e autoria da interferência.',
'Perito recebe recipiente com lacre rompido e sem registro explicativo. Consegue documentar a condição atual, mas não determinar quando ou por quem ocorreu a abertura. No laudo, deve:',[
'registrar a condição e seus limites, sem atribuir a uma pessoa a ruptura apenas porque ela assinou a coleta inicial.',
'afirmar que o coletor rompeu o lacre, porque a primeira assinatura faz presumir responsabilidade por intervenções posteriores.',
'substituir o lacre antes de fotografar e tratar o novo fechamento como prova de que não houve abertura anterior.',
'ignorar a anomalia até identificar seu autor, por não poder registrar fatos de origem desconhecida.',
'afirmar adulteração do conteúdo como consequência necessária da ruptura, mesmo sem exame que permita essa conclusão.'
],'A condição recebida é dado observável; momento, autor e efeito da abertura são questões diferentes. A documentação deve permitir avaliar a integridade e o alcance da análise sem atribuições pessoais ou conclusões materiais que os dados não sustentem. Reacondicionamento necessário também não apaga a anomalia anterior.',[
'A primeira assinatura não demonstra autoria de intervenção ocorrida depois.',
'Novo fechamento não comprova ausência de abertura anterior.',
'O desconhecimento da causa não impede descrever a condição observada.',
'Ruptura e alteração do conteúdo não são fatos automaticamente equivalentes.'
]);
add(180,'CPP, arts. 223, 281 e 275; CF, art. 5º, LV','Fidelidade comunicativa apenas conceituada; examinar omissão material e consequência concreta.',
'Testemunha responde em língua estrangeira que não se recorda de quem retirou um objeto. O intérprete transmite que ela não viu a retirada, por considerar equivalentes as respostas. Identificada a diferença, a providência adequada é:',[
'esclarecer e registrar fielmente o conteúdo, permitindo às partes discutir a diferença entre falta de memória e ausência de percepção.',
'preservar a versão transmitida porque equivalências de sentido são definidas exclusivamente pelo intérprete, sem esclarecimento.',
'tratar a falta de memória como confirmação de ausência de percepção, por ambas impedirem identificação do agente.',
'corrigir o registro apenas no relatório interno do intérprete, sem levar a diferença ao conhecimento das partes.',
'presumir que o depoimento inteiro é falso, dispensando apurar quais respostas foram afetadas pela tradução.'
],'Não recordar e não ter presenciado são afirmações distintas sobre a fonte de conhecimento da testemunha. A tradução deve preservar essa diferença e permitir controle do conteúdo efetivamente prestado. O erro exige esclarecimento e avaliação de seu alcance, sem delegar ao intérprete seleção dos fatos ou presumir falsidade integral do depoimento.',[
'A função de traduzir não exclui controle sobre diferença relevante de sentido.',
'O efeito sobre a identificação não torna as afirmações factualmente idênticas.',
'A correção precisa ser acessível no procedimento e ao contraditório.',
'Erro delimitado não demonstra falsidade de cada resposta.'
]);
add(181,'CPP, arts. 160 e 182','Culpa no laudo com alternativas implausíveis; distinguir vínculo material, ação e elemento subjetivo.',
'Laudo identifica material atribuível ao investigado em instrumento apreendido. Sem elementos técnicos sobre o uso no fato ou intenção, conclui que ele praticou dolosamente o crime. A crítica tecnicamente delimitada é:',[
'o vínculo material não basta para inferir, por si, uso no fato e dolo; a conclusão deve separar o achado das questões não demonstradas.',
'a identificação do material já incorpora o dolo, pois o vínculo com o instrumento equivale à vontade de produzir o resultado.',
'o perito não pode comunicar a atribuição do material, por ser vedado apresentar resultado que possa interessar à autoria.',
'a deficiência é resolvida substituindo dolo por culpa, classificação que decorre da ausência de informação sobre intenção.',
'a condição de perito oficial permite completar os achados com a narrativa da acusação sem explicitar outra base.'
],'Resultados técnicos podem ser relevantes à autoria, mas não resolvem automaticamente como e quando o instrumento foi usado ou o elemento subjetivo. O vício não é produzir achado útil à apuração: é transformar esse achado em afirmação que excede o que ele demonstra. A responsabilidade depende da apreciação do conjunto.',[
'Vínculo físico não se equipara à demonstração de intenção.',
'O perito pode relatar achados pertinentes sem decidir responsabilidade jurídica.',
'Falta de prova de dolo não demonstra por si modalidade culposa.',
'Oficialidade não autoriza completar lacuna por adesão não fundamentada à narrativa.'
]);
add(182,'CPP, arts. 158-B, III, 164 e 169, parágrafo único','Movimentação de objetos genérica; distinguir fotografia posterior e registro da posição originária.',
'Cadáver foi movimentado antes da chegada da perícia. Fotografias posteriores são juntadas como se mostrassem sua posição original, embora a equipe saiba da mudança e não consiga reconstituí-la com segurança. O registro deve:',[
'indicar a situação efetivamente fotografada e a mudança conhecida, discutindo o limite para reconstruir a posição original.',
'atribuir às fotos a condição de registro original porque foram produzidas por equipe oficial.',
'usar a versão mais detalhada de um relato como certeza técnica da posição, sem examinar sua compatibilidade com os demais dados.',
'ignorar as fotografias e afirmar que nenhum exame é possível após movimentação anterior do cadáver.',
'manter a legenda original presumida para não expor ao processo limitações do atendimento pericial.'
],'O registro precisa distinguir observação direta e reconstrução de situação anterior. Fotografia oficial posterior não demonstra uma posição que não foi fotografada. A alteração e seus efeitos devem ser explicitados, preservando os achados ainda úteis sem inventar certeza nem declarar impossibilidade integral apenas pela mudança.',[
'Oficialidade da foto não altera o momento e o estado que ela documenta.',
'Detalhamento narrativo não converte relato em certeza pericial.',
'A mudança pode limitar aspectos sem impedir cada exame remanescente.',
'Ocultar limitação compromete o controle sobre a dinâmica reconstruída.'
]);
add(183,'CPP, arts. 160, 181 e 182','Incerteza apenas justificada em abstrato; aplicar alcance de intervalo informado.',
'Quesito exige saber se medida alcança limiar de 5 unidades. Laudo aponta 4,9 e informa que a incerteza aplicável ao caso abrange valores abaixo e acima de 5. A decisão afirma que o exame demonstrou com segurança valor inferior ao limiar. A objeção pertinente é:',[
'a decisão ignora o intervalo informado; o valor central isolado não demonstra com a segurança alegada estar abaixo do limiar.',
'o valor central torna desnecessária a incerteza porque sua comparação aritmética com 5 resolve a questão técnica.',
'a presença de valores acima do limiar no intervalo prova com segurança que ele foi alcançado.',
'a incerteza obriga descartar cada dado do laudo, ainda que a medição tenha sido regularmente realizada.',
'o perito deve escolher a extremidade mais favorável à acusação como substituta do resultado medido.'
],'O caso informa intervalo tecnicamente aplicável que atravessa o limiar. Comparar apenas o valor central não sustenta a certeza anunciada sobre um lado da fronteira, assim como a extremidade superior não prova o oposto. Cabe esclarecer o alcance da medição e valorar o conjunto sem converter intervalo em escolha unilateral.',[
'A comparação do valor central não elimina a incerteza relevante expressamente informada.',
'A possibilidade de valores superiores não os transforma em certeza.',
'Limite de interpretação não torna inexistentes os dados regularmente obtidos.',
'A seleção unilateral de uma extremidade deturpa a informação técnica.'
]);
add(184,'CPP, arts. 275 e 281','Síntese abstrata; cobrar disciplina judiciária de intérprete não oficial.',
'Intérprete nomeado, profissional autônomo sem vínculo funcional com o Judiciário, sustenta que não está sujeito à disciplina judiciária porque não ocupa cargo público. Pela combinação dos arts. 275 e 281:',[
'a ausência de cargo não o exclui dessa disciplina, aplicada por equiparação ao regime do perito, ainda quando não oficial.',
'a disciplina depende de vínculo estatutário, ficando o intérprete autônomo sujeito apenas ao contrato privado que celebrar.',
'a equiparação só produz efeito depois de o intérprete integrar carreira oficial de perícia.',
'a nomeação particular transforma a atividade em advocacia e afasta as obrigações do auxiliar especializado.',
'a disciplina se limita à remuneração e não alcança o cumprimento dos atos para os quais foi nomeado.'
],'O art. 275 sujeita o perito à disciplina judiciária mesmo não oficial. O art. 281 equipara o intérprete ao perito para os efeitos legais. O profissional nomeado não se exonera do regime apenas por ser autônomo, embora sua função comunicativa continue distinta da advocacia e do julgamento.',[
'O texto alcança nomeado não oficial, sem exigir vínculo estatutário.',
'A equiparação não depende de ingresso em carreira.',
'A função de intérprete não se converte em advocacia pela natureza do vínculo.',
'A disciplina da atuação não se restringe à questão remuneratória.'
]);
add(185,'CPP, art. 277, caput e parágrafo único','Boa prática genérica; substituir por escusa atendível e apreciação motivada.',
'Perito nomeado demonstra imediatamente problema de saúde que o impossibilita de comparecer ao exame na data marcada e pede escusa. A autoridade rejeita o pedido apenas por entender que a aceitação do encargo não admite exceção. O art. 277:',[
'prevê a obrigação de aceitar ressalvada escusa atendível, de modo que a razão comprovada deve ser apreciada em vez de excluída por proibição inexistente.',
'proíbe escusa depois da nomeação, ainda que a impossibilidade tenha surgido supervenientemente e sido comprovada.',
'deixa a aceitação à escolha do perito, dispensando expor ou provar motivo para não atender ao chamado.',
'autoriza a recusa somente se as duas partes concordarem, independentemente da causa apresentada à autoridade.',
'reserva a escusa aos peritos oficiais e obriga o não oficial a comparecer mesmo diante de impossibilidade demonstrada.'
],'A aceitação é obrigatória, salvo escusa atendível. O parágrafo único também leva em conta justa causa provada imediatamente nas faltas ali descritas. O caso exige apreciação do motivo, não reconhecimento automático de cada pedido nem punição fundada na ideia incorreta de inexistir exceção legal.',[
'O caput ressalva escusa atendível e não exclui motivo superveniente por essa regra.',
'A obrigação não é substituída por recusa imotivada.',
'A apreciação da causa não é delegada a acordo necessário das partes.',
'O dispositivo não estabelece essa exclusão do nomeado não oficial.'
]);
add(186,'CPP, arts. 277, parágrafo único, b, e 278','Síntese repetia função do assistente; aplicar ausência injustificada do perito e competência de condução.',
'Perito regularmente chamado não comparece ao local e dia do exame, sem justa causa. A autoridade entende que só poderá determinar condução depois de proferida sentença no processo principal. Nos arts. 277 e 278:',[
'a falta injustificada pode ensejar as providências legais, inclusive condução, sem esse requisito de sentença no processo principal.',
'a condução depende de condenação do acusado, pois só então o comparecimento do perito pode ser exigido.',
'a condução só cabe se a parte que requereu o exame renunciar à assistência técnica.',
'a ausência sem justa causa converte o perito em assistente da parte e elimina a obrigação de comparecer.',
'a autoridade só pode aguardar novo comparecimento voluntário, porque o art. 278 exclui providência de condução.'
],'O art. 277 disciplina faltas sem justa causa provada imediatamente e o art. 278 permite condução no não comparecimento injustificado. A medida está ligada à função do perito nomeado, não à sentença de mérito sobre o acusado. O enunciado fixa chamado regular e ausência de justa causa.',[
'A sentença sobre responsabilidade do acusado não é condição do art. 278.',
'A assistência da parte não condiciona o dever de comparecimento do perito.',
'Faltar ao exame não altera automaticamente a função para assistente técnico.',
'O art. 278 prevê, em vez de excluir, a possibilidade de condução.'
]);
add(187,'CPP, art. 175','Conclusão proporcional repetia itens 135 e 137; substituir por exame dos instrumentos do crime.',
'Instrumento associado ao fato é submetido à perícia. O laudo descreve sua aparência, mas deixa sem resposta quesito sobre eficiência, alegando que só seria necessário examiná-la se houvesse confissão de uso. O art. 175:',[
'prevê exame dos instrumentos para verificar natureza e eficiência, não condicionado à confissão como pressuposto técnico.',
'limita o exame à identificação visual, reservando eficiência a apreciação leiga da autoridade requisitante.',
'condiciona a análise da eficiência à confirmação judicial de autoria, posterior à instrução.',
'permite presumir eficiência pela apreensão do objeto perto do suspeito, dispensando avaliar suas características.',
'obriga o perito a concluir que o instrumento foi usado no crime depois de comprovar que seria eficiente.'
],'O art. 175 contempla natureza e eficiência dos instrumentos empregados na infração. Verificar capacidade técnica não depende de confissão, mas também não prova sozinho uso efetivo ou autoria. O enunciado distingue o conteúdo do exame da valoração do vínculo entre objeto e fato.',[
'A eficiência integra expressamente o objeto do exame legal.',
'A análise técnica não fica subordinada a autoria já julgada.',
'Localização próxima não substitui avaliação de propriedades do instrumento.',
'Capacidade de produzir efeito não demonstra que ele foi efetivamente produzido no caso.'
]);
add(188,'CPP, arts. 181 e 182; CF, art. 93, IX','Controle judicial tratado como princípio sem operação; exigir apreciação de contradição interna.',
'Laudo registra ausência de um achado na descrição e o trata como presente na conclusão. A sentença adota a conclusão sem enfrentar a contradição apontada pela defesa, apenas pela reputação do examinador. A resposta processual adequada é:',[
'enfrentar a inconsistência e, se necessário, obter esclarecimento ou complementação, sem substituir a análise pelo prestígio do autor.',
'presumir que a conclusão corrige silenciosamente a descrição, porque ocupa a última seção do laudo.',
'desconsiderar a alegação defensiva se ela não vier assinada por perito oficial de maior antiguidade.',
'atribuir ao prestígio do examinador o mesmo efeito de esclarecimento técnico, dispensando motivação sobre o ponto.',
'considerar a descrição definitiva e proibir esclarecimento, mesmo que haja erro material demonstrável no registro.'
],'A contradição interna é hipótese de esclarecimento ou complementação no art. 181. A não vinculação do art. 182 exige valoração motivada, não preferência por reputação ou posição da frase no documento. O ponto pode ser corrigível, mas sua solução precisa estar demonstrada em vez de presumida.',[
'A localização textual da afirmação não explica qual registro está correto.',
'A contradição pode ser apontada sem essa condição de investidura e antiguidade.',
'Credenciais não resolvem a incompatibilidade específica dos dados.',
'O regime de esclarecimento admite apurar erro material e sua repercussão.'
]);
add(189,'CPP, arts. 155, 160 e 182','Integração de provas formulada por regra genérica; distinguir compatibilidade e comprovação recíproca.',
'Laudo estima horário de um evento entre 8h e 12h, sem individualizar o momento. Testemunha o situa às 10h. A sentença afirma que o laudo provou sozinho a exatidão do horário narrado. A leitura adequada é:',[
'o horário relatado é compatível com o intervalo, mas o laudo não o individualiza nem confirma sozinho a credibilidade do relato.',
'o intervalo torna o relato incompatível, porque um evento não pode ocorrer em um dos horários abrangidos por estimativa.',
'a coincidência com um ponto do intervalo prova a exatidão do depoimento e dispensa examinar sua fonte de conhecimento.',
'a amplitude do intervalo elimina o valor técnico do laudo em cada aspecto, ainda que outros achados sejam informativos.',
'o juiz deve substituir o horário narrado pelo ponto médio do intervalo como se fosse medição pericial exata.'
],'Estar dentro de intervalo compatível não equivale a ser o único horário tecnicamente demonstrado. A perícia pode afastar incompatibilidade temporal sem autenticar cada detalhe da narrativa. A credibilidade da testemunha e o alcance da estimativa devem ser examinados no conjunto, sem criar precisão inexistente.',[
'O relato está dentro dos limites informados, não fora deles.',
'Compatibilidade não demonstra por si veracidade integral da narrativa.',
'Limitação temporal não inutiliza automaticamente os demais achados.',
'O ponto médio não se torna horário exato pela mera estimativa de intervalo.'
]);
add(190,'CPP, art. 162, parágrafo único','Finalidade pericial genérica; cobrar suficiência do exame externo com condições cumulativas.',
'Em morte violenta investigada como possível homicídio, as lesões externas permitem precisar a causa. Contudo, os autos apontam circunstância relevante a esclarecer mediante exame interno. A equipe pretende limitar-se ao exame externo apenas porque a causa já parece definida. Na hipótese do parágrafo único:',[
'essa justificativa não basta, pois a suficiência do exame externo também depende de não haver circunstância relevante que necessite de exame interno.',
'a causa definida torna dispensável o exame interno, ainda que outra circunstância relevante dependa dele.',
'o exame externo só basta em morte natural, sendo a possibilidade excluída em cada morte violenta.',
'a preferência da família substitui os requisitos técnicos, podendo tornar suficiente o exame externo apesar de circunstância relevante que necessite exame interno.',
'o exame interno só pode ser feito se houver dúvida sobre a identidade, não para esclarecer outra circunstância relevante.'
],'Para morte violenta, a hipótese legal de suficiência externa combina inexistência de infração penal a apurar ou possibilidade de precisar a causa pelas lesões externas com ausência de circunstância relevante que necessite de exame interno. O caso fixa precisamente essa necessidade remanescente, não removida por já se estimar a causa.',[
'A condição relevante a exame interno não desaparece pela causa já indicada.',
'O dispositivo contempla suficiência externa em hipóteses de morte violenta.',
'A decisão não se reduz à preferência familiar.',
'O exame interno não se limita à identificação do cadáver.'
]);
add(191,'CPP, arts. 159, § 5º, II, 180, 181 e 182','Hipótese alternativa respondida por fórmula; distinguir assistência de parte e divergência entre peritos nomeados.',
'Um oficial apresenta laudo e um assistente da defesa apresenta parecer contrário. A parte invoca o art. 180 como se os dois fossem peritos nomeados para exigir terceiro examinador automaticamente. A distinção pertinente é:',[
'o parecer do assistente deve ser apreciado, mas sua discordância não equivale por si à divergência entre peritos do art. 180 nem impõe terceiro automático.',
'o assistente assume a função de segundo perito nomeado ao discordar, fazendo incidir o art. 180 sem outra análise.',
'a discordância do assistente é juridicamente irrelevante, porque só laudos oficiais podem suscitar esclarecimento.',
'o parecer elimina o laudo oficial e obriga encerrar a perícia com a conclusão apresentada pela defesa.',
'o art. 180 impede discutir o parecer quando só um oficial subscreveu o laudo, afastando o contraditório técnico.'
],'Perito nomeado e assistente da parte têm funções distintas. O parecer integra o debate técnico e pode justificar esclarecimento ou novo exame quando pertinente. Não se aplica automaticamente o procedimento de divergência entre peritos apenas por haver opinião contrária de assistente, nem se ignora sua fundamentação.',[
'Discordar não investe o assistente como segundo examinador nomeado.',
'A crítica técnica pode suscitar esclarecimentos, independentemente de equivalência de funções.',
'Não há prevalência automática por ser a versão defensiva.',
'A disciplina do terceiro não exclui os instrumentos de assistência técnica.'
]);
add(192,'CPP, art. 236','Tradução integrada sem procedimento; exigir tradução quando necessária sem oficialidade exclusiva.',
'Documento em língua estrangeira é juntado no original. Sua compreensão é necessária à decisão e não há tradutor público disponível. O juízo rejeita tradução por pessoa idônea nomeada, por entender que só tradutor público poderia atuar. O art. 236:',[
'admite tradução, quando necessária, por tradutor público ou, na falta, por pessoa idônea nomeada pela autoridade.',
'proíbe juntada do original estrangeiro, mesmo que sua tradução regular possa ser providenciada depois.',
'reserva a tradução ao órgão acusador, cuja versão deve prevalecer sem nomeação de profissional.',
'permite dispensar a tradução necessária se o documento estiver autenticado, por serem equivalentes autenticação e compreensão linguística.',
'exige tradutor público sem alternativa, tornando imprestável o documento onde não houver esse profissional.'
],'O art. 236 permite juntar documentos estrangeiros e, se necessária a tradução, prevê tradutor público ou, na falta, pessoa idônea nomeada. O requisito examinado é compreensão do conteúdo, distinto de autenticar a origem. O caso não permite simplesmente adotar versão unilateral sem as condições legais.',[
'O dispositivo admite apresentação do documento em original.',
'A função de tradução não é reservada à versão unilateral da acusação.',
'Autenticação de origem não torna inteligível o texto estrangeiro.',
'O artigo prevê alternativa na falta do tradutor público.'
]);
add(193,'CPP, art. 177, caput','Síntese moralizante repetida; aplicar nomeação em exame por precatória em ação pública.',
'Em ação pública, exame será realizado por precatória. O juízo deprecante pretende nomear diretamente os peritos locais, alegando que a iniciativa da requisição lhe reserva essa escolha. Pela regra específica do art. 177:',[
'a nomeação cabe ao juízo em que se realiza a perícia, não se confundindo iniciativa do pedido com competência para nomear no local.',
'a nomeação cabe ao deprecante porque a expedição da precatória transfere para ele as atribuições do juízo executor.',
'os peritos devem ser escolhidos pela parte que primeiro apresentou quesitos, independentemente do juízo executor.',
'a autoridade policial local substitui o juízo executor na nomeação judicial pelo simples recebimento da precatória.',
'o art. 177 impede realizar perícia por precatória em ação pública, permitindo apenas prova oral fora da comarca.'
],'O art. 177 atribui a nomeação ao juízo em que se procede à perícia no exame por precatória, ressalvada a hipótese específica de ação privada com acordo das partes. O enunciado fixa ação pública, sem essa exceção. Encaminhar a diligência não significa escolher unilateralmente os examinadores do juízo executor.',[
'A expedição não altera a regra expressa de nomeação no juízo executor.',
'Apresentar quesitos não confere competência para nomear os peritos.',
'O recebimento da precatória não produz a substituição proposta.',
'O artigo disciplina justamente realização de exame por precatória.'
]);
add(194,'CPP, art. 177, parágrafo único','Síntese repetia qualificação e integridade; cobrar conteúdo da precatória pericial.',
'Juízo expede precatória para exame pericial, mas deixa os quesitos no processo de origem. Entende que basta informar o nome do fato investigado, pois o executor pode presumir as questões técnicas. Pelo parágrafo único do art. 177:',[
'os quesitos do juiz e das partes devem ser transcritos na precatória, não substituídos pela referência genérica ao fato.',
'somente os quesitos da acusação devem ser transcritos, ficando os defensivos para apresentação após o laudo.',
'os quesitos devem ser omitidos para preservar independência, pois orientariam indevidamente o exame do executor.',
'a transcrição é dispensada se o juízo de origem já conhece o conteúdo, ainda que o executor não tenha acesso a ele.',
'os quesitos só integram a precatória se houver concordância de todos os peritos antes de sua nomeação.'
],'O parágrafo único exige transcrever na precatória os quesitos do juiz e das partes. A comunicação precisa fornecer as questões a esclarecer, não confiar em reconstrução presumida pelo executor. A indicação do objeto não substitui quesitos efetivamente formulados e não exclui os defensivos por sua origem.',[
'A exigência alcança quesitos do juiz e das partes, não apenas da acusação.',
'Quesitos são instrumento legal de direcionamento dos esclarecimentos, sem impor resultado.',
'O conhecimento no juízo de origem não supre a comunicação ao executor.',
'A transcrição não depende dessa concordância anterior.'
]);
add(195,'CPP, art. 223, caput','Função auxiliar repetida; distinguir necessidade linguística e nacionalidade da testemunha.',
'Testemunha brasileira criada no exterior não conhece a língua nacional. A unidade dispensa intérprete apenas por ela ter nacionalidade brasileira e pretende registrar respostas que os participantes não compreendem. No art. 223:',[
'o critério é o conhecimento da língua nacional, cabendo intérprete para traduzir perguntas e respostas na situação descrita.',
'a nacionalidade brasileira dispensa intérprete, ainda que a testemunha não compreenda perguntas em português.',
'o intérprete só pode traduzir respostas, ficando as perguntas sem tradução para preservar sua formulação original.',
'a dificuldade deve ser tratada como recusa de depor, permitindo registrar silêncio em lugar das respostas prestadas.',
'a testemunha deve produzir tradução escrita por conta própria antes de ser ouvida, sem possibilidade de nomeação para o ato.'
],'O art. 223 cuida de testemunha que não conhece a língua nacional e prevê intérprete para perguntas e respostas. Nacionalidade não demonstra domínio do idioma. O objetivo é viabilizar a oitiva compreensível e fiel, sem converter dificuldade linguística em silêncio, recusa ou encargo privado de traduzir todo o ato.',[
'Não é a nacionalidade que define a necessidade indicada no dispositivo.',
'A tradução deve permitir compreender tanto perguntas quanto respostas.',
'Dificuldade linguística não equivale à recusa descrita.',
'O artigo prevê nomeação para o ato, não apenas solução privada escrita.'
]);
add(196,'CPP, arts. 160, 181 e 182','Revisão técnica abstrata; distinguir confirmação por outra amostra e controle da identidade do primeiro material.',
'Revisor aplica método correto a nova amostra e obtém resultado compatível com o laudo anterior. Afirma que isso prova também que a primeira amostra estava corretamente identificada, apesar de não examinar sua documentação. A revisão:',[
'pode acrescentar resultado sobre a nova amostra, mas não resolve por si a identidade documental da primeira.',
'prova a identificação da primeira porque resultados semelhantes tornam idênticas as histórias de custódia.',
'dispensa conferir os registros antigos, pois a concordância entre especialistas substitui a documentação de origem.',
'impede usar o primeiro laudo, mesmo que sua identidade venha a ser demonstrada por outros registros.',
'equivale a repetição do mesmo exame sobre o mesmo material, ainda que a fonte física seja outra.'
],'O reexame de outra amostra pode oferecer informação corroborativa, mas não reconstrói o percurso do material anterior. Concordância de resultados não torna iguais amostras, origens ou registros. A dúvida de identificação deve ser examinada pelos elementos pertinentes à primeira cadeia, sem descarte ou convalidação automáticos.',[
'Semelhança do resultado não demonstra identidade de custódia.',
'A concordância técnica não substitui registro sobre a amostra original.',
'A deficiência pode ser apreciada com os registros efetivamente disponíveis.',
'Outra fonte física não é o mesmo material apenas pelo resultado compatível.'
]);
add(197,'CPP, arts. 178 e 181','Conclusão genérica sobre laudo; testar assinatura e suprimento de formalidade.',
'Laudo oficial é juntado com ofício do diretor da repartição, mas sem assinatura dos peritos que o elaboraram. A secretaria considera a assinatura do ofício suficiente para atribuir aos examinadores o conteúdo técnico. Nos arts. 178 e 181:',[
'o ofício não substitui o laudo assinado pelos peritos, devendo a deficiência formal ser enfrentada e suprida na forma legal.',
'a assinatura do diretor transfere-lhe automaticamente a autoria técnica e dispensa a dos examinadores.',
'a falta de assinatura prova falsidade do resultado, dispensando esclarecer ou suprir a formalidade.',
'a assinatura dos peritos só seria necessária se eles divergissem entre si, não no laudo consensual.',
'o vínculo oficial permite identificar autores por presunção de lotação, sem necessidade de assinatura no documento pericial.'
],'O art. 178 prevê juntada de laudo assinado pelos peritos. Ofício de encaminhamento e autoria técnica têm funções diferentes. A falta indicada deve ser examinada como deficiência formal, com possibilidade de suprimento nos termos do art. 181, e não convertida por si em prova de falsidade do resultado.',[
'Encaminhar o documento não transforma o diretor em autor do exame.',
'Defeito formal não demonstra automaticamente falsidade material da conclusão.',
'O requisito não é condicionado a divergência.',
'Lotação funcional não substitui a assinatura exigida.'
]);
add(198,'CPP, art. 179, caput','Análise destrutiva repetia reserva amostral do lote 2; substituir por formalização do exame por não oficiais.',
'Na falta de oficial, exame é realizado regularmente por dois peritos não oficiais. O escrivão lavra o auto e a autoridade não presencia a diligência. Questiona-se quais assinaturas são previstas pelo art. 179, caput. O auto deve:',[
'ser assinado pelos peritos e também pela autoridade se ela estiver presente, sem tornar sua ausência motivo automático para exigir assinatura como se presente fosse.',
'ser assinado apenas pelo escrivão, pois a autoria da lavratura substitui a dos examinadores.',
'ser assinado pela autoridade em cada caso, mesmo quando não presenciou o exame, dispensando a assinatura dos peritos.',
'ser substituído por termo da parte requerente, porque perícia não oficial não admite auto lavrado por escrivão.',
'receber apenas a assinatura de um dos peritos, cabendo ao outro assinar somente se tiver apresentado divergência.'
],'O art. 179 disciplina o auto na hipótese do § 1º do art. 159: lavratura pelo escrivão, assinatura pelos peritos e, se presente ao exame, também pela autoridade. O caso fixa ausência desta. Não se elimina assinatura de examinador nem se atribui à autoridade presença fictícia para cumprir o dispositivo.',[
'A lavratura pelo escrivão não substitui as assinaturas dos peritos.',
'A assinatura da autoridade está vinculada à presença indicada no caput.',
'O artigo prevê precisamente auto lavrado pelo escrivão nessa hipótese.',
'A assinatura dos peritos não depende de haver conclusão divergente.'
]);
add(199,'CPP, arts. 160 e 181','Comunicação clara formulada como conselho; aplicar obscuridade que impede compreender resposta ao quesito.',
'Laudo usa expressão técnica com dois sentidos possíveis, sem definir qual foi empregado. A diferença altera a resposta a quesito central. A parte pede esclarecimento, mas a autoridade considera a identificação do método suficiente. O art. 181:',[
'permite esclarecer a obscuridade relevante, pois indicar o método não resolve por si qual sentido foi utilizado na conclusão.',
'impede esclarecimento de linguagem técnica, reservando ao juiz escolher livremente o sentido mais conveniente.',
'exige nova coleta em cada dúvida de redação, mesmo quando os dados originais permitem esclarecer o termo.',
'autoriza presumir o sentido acusatório se nenhum deles for expressamente afastado no laudo.',
'torna a ambiguidade irrelevante porque quesitos devem ser respondidos apenas com nomenclatura especializada.'
],'Obscuridade relevante é hipótese expressa de esclarecimento do laudo. A necessidade é compreender o resultado comunicado, não impor palavra leiga ou nova coleta sem motivo. Se dois sentidos mudam a resposta ao quesito, deve-se identificar o efetivamente adotado e sua base, em vez de escolher a leitura favorável a uma tese.',[
'O dispositivo prevê esclarecer, não delegar escolha arbitrária de sentido.',
'Esclarecimento de redação pode ser possível sem repetir coleta.',
'Não se presume um dos sentidos pela parte que ele favorece.',
'Terminologia especializada não dispensa resposta compreensível e delimitada.'
]);
add(200,'CPP, arts. 160 e 182','Identificação de amostra genérica repetia rastreio; limitar extrapolação de três itens ao lote não amostrado.',
'Perícia identifica substância em três recipientes individualizados de um conjunto maior. O laudo não apresenta plano de amostragem nem outra base para representar os recipientes não examinados, mas atribui a todos a mesma composição. A conclusão:',[
'exige fundamento adicional para a extrapolação; os resultados dos três recipientes não demonstram sozinhos a composição de cada item não examinado.',
'é suficiente porque pertencer ao mesmo conjunto torna quimicamente idêntico cada recipiente, sem necessidade de demonstrar representatividade.',
'é obrigatória porque laudo pericial não pode restringir o resultado aos itens efetivamente examinados.',
'invalida também os resultados individualizados dos três recipientes, mesmo regularmente identificados e analisados.',
'pode ser estendida se os recipientes tiverem o mesmo tamanho, característica que prova identidade de conteúdo.'
],'A perícia deve indicar o que examinou e o suporte de suas inferências. Amostragem pode permitir extrapolação tecnicamente justificada, mas a hipótese afasta essa demonstração e outra base pertinente. A limitação não apaga resultados válidos dos itens analisados nem autoriza presumir homogeneidade por agrupamento ou embalagem.',[
'Pertencer ao conjunto não demonstra homogeneidade química.',
'O laudo deve delimitar, e não ampliar artificialmente, seu objeto examinado.',
'O erro de extrapolar não invalida por si os resultados limitados regularmente obtidos.',
'Dimensão da embalagem não prova equivalência de substância.'
]);
add(203,'CPP, art. 18; STF, Súmula 524 e jurisprudência de aplicação','Reabertura com distratores absurdos; separar notícia de novas provas e suporte para denunciar.',
'Após arquivamento por insuficiência de elementos de autoria, chega notícia concreta de registro técnico novo ainda não obtido. O órgão entende que a notícia, sem produção do registro, basta para oferecer denúncia pelo mesmo fato. A distinção correta é:',[
'a notícia pode fundamentar novas pesquisas, mas não equivale à produção das novas provas exigidas para iniciar ação penal após esse arquivamento.',
'a notícia é insuficiente até para novas pesquisas, que dependem de condenação prévia de outro investigado.',
'o arquivamento por insuficiência proíbe novas pesquisas mesmo quando se noticia fonte antes desconhecida.',
'a mudança de membro do Ministério Público substitui a necessidade de novas provas, bastando nova avaliação do mesmo quadro.',
'a notícia torna o registro presumidamente confirmado e dispensa sua obtenção para sustentar a imputação.'
],'O art. 18 permite novas pesquisas diante de notícia de outras provas após arquivamento por falta de base. A aplicação da Súmula 524 distingue essa retomada da produção de novas provas para iniciar a ação. O caso delimita insuficiência probatória, sem estender a regra a fundamento de arquivamento com outros efeitos.',[
'A retomada de pesquisas não exige condenação prévia de terceiro.',
'Esse fundamento de arquivamento admite retomada com notícia de prova nova.',
'Nova opinião sobre o mesmo conjunto não substitui o requisito probatório.',
'Noticiar uma fonte não confirma automaticamente seu conteúdo.'
]);
add(205,'CPP, art. 16; Lei 12.830/2013, art. 2º, § 1º','Objetividade repetida como princípio; admitir diligência essencial de resultado ainda incerto.',
'Ministério Público indica diligência imprescindível para decidir sobre a denúncia: verificar registro que pode confirmar ou afastar a vinculação do suspeito. O delegado recusa apenas porque a requisição não garante resultado incriminador. A recusa:',[
'confunde finalidade de esclarecer com obrigação de incriminar; a incerteza do resultado não elimina a pertinência da diligência essencial descrita.',
'é correta porque diligência complementar só pode ser requisitada depois de demonstrado que produzirá elemento de acusação.',
'é correta porque dado potencialmente favorável deve ser investigado exclusivamente pela defesa, fora dos autos oficiais.',
'só é incorreta se o suspeito confessar previamente, tornando previsível que a diligência o vinculará ao fato.',
'é correta se o relatório policial já recomendar denúncia, pois essa conclusão impede examinar fontes que possam contrariá-la.'
],'A diligência deve ser pertinente e, na devolução do art. 16, imprescindível ao oferecimento. Isso não exige conhecer de antemão se seu resultado confirmará a hipótese. Apurar autoria, materialidade e circunstâncias não significa selecionar apenas fontes incriminadoras nem vincular a acusação à recomendação do relatório.',[
'Conhecer o resultado antes da diligência não é condição legal.',
'A apuração oficial não deve descartar fonte relevante por poder favorecer o suspeito.',
'Confissão não é requisito da requisição pertinente.',
'O relatório não torna imune a hipótese investigativa a verificação relevante.'
]);
add(206,'CPP, art. 3º-B, caput e IX','Controle de legalidade com alternativas de condenação; distinguir falta de fundamento demonstrada de versão defensiva controvertida.',
'Em caso sujeito ao juiz das garantias, a defesa apresenta versão dos fatos contestada por elementos da investigação e pede trancamento sem que se evidencie ausência de fundamento razoável. Invoca a competência de controle como se ela impusesse acolher a versão defensiva. O controle:',[
'não torna a alegação suficiente por si; é preciso demonstrar os pressupostos do trancamento, sem confundir controle de legalidade com julgamento antecipado de disputa probatória.',
'impõe trancar cada investigação contestada porque a defesa pode substituir a avaliação de fundamento pela própria narrativa.',
'é proibido durante o inquérito, mesmo quando esteja demonstrada falta de fundamento para sua continuidade.',
'permite trancar apenas depois da sentença, quando a competência investigativa do juiz das garantias já se encerrou.',
'exige que o juiz produza por iniciativa própria as provas acusatórias faltantes antes de examinar o pedido defensivo.'
],'O art. 3º-B, IX, prevê trancamento quando não houver fundamento razoável para instauração ou prosseguimento. A competência não produz deferimento automático de cada pedido nem autoriza o juiz a assumir a investigação. A hipótese fixa controvérsia ainda apoiada em elementos, sem demonstrar o pressuposto invocado.',[
'O pedido defensivo precisa ser apreciado, mas não é fundamento automático de deferimento.',
'O controle de legalidade é função própria durante a investigação.',
'A providência prevista refere-se à investigação, não a momento posterior à sentença.',
'Controle não se confunde com suprimento judicial da atividade acusatória.'
]);
add(207,'CPP, art. 3º-B, XI; CF, arts. 5º, X e XII, e 93, IX','Reserva de jurisdição apresentada como fórmula; exigir base concreta na hipótese expressamente reservada.',
'Medida de acesso a dados está, no caso, sujeita à reserva de jurisdição. Requerimento e decisão limitam-se a dizer que o crime é grave, sem indicar vínculo dos dados com o fato ou delimitar o acesso. A assinatura judicial:',[
'não supre a falta de fundamentação concreta e delimitação pertinentes à restrição, que não se justificam só pela gravidade abstrata.',
'basta para cumprir a reserva, pois autorização assinada torna dispensável demonstrar pertinência dos dados pretendidos.',
'é substituível pela anuência da vítima, mesmo quando os dados protegidos pertencem a terceiro e a reserva permanece aplicável.',
'fica dispensada se a polícia ainda não tiver indiciado formalmente o investigado, por não haver direitos protegidos antes do ato.',
'deve ser concedida sem delimitação para que a investigação encontre primeiro um fato que justifique retrospectivamente o pedido.'
],'A hipótese fixa reserva de jurisdição e ausência de base concreta em pedido e decisão. O ato judicial precisa justificar a medida e seu alcance de forma controlável; não basta assinatura ou gravidade abstrata. A questão não afirma que cada categoria de dado exige a mesma autorização, pois essa condição foi delimitada no caso.',[
'A reserva exige decisão fundamentada, não assinatura isolada.',
'A vontade de terceiro não substitui a autorização exigida para esse acesso.',
'As garantias não começam apenas com o indiciamento.',
'O fundamento deve justificar a medida, não surgir como validação retrospectiva de busca genérica.'
]);
add(208,'CPP, art. 3º-A','Estrutura acusatória com opções absurdas; distinguir provocar órgãos competentes e assumir direção de investigação.',
'Juiz toma notícia de possível crime e, sem provocação, cria plano de investigação, seleciona alvos e dirige à polícia ordens para formar a hipótese acusatória. Alega que isso é simples controle de legalidade. No art. 3º-A:',[
'a direção investigativa assim assumida não se confunde com controle jurisdicional e afronta a vedação de iniciativa judicial na fase investigativa.',
'a atuação é admitida se o juiz enviar cópia das próprias ordens ao Ministério Público, pois a ciência posterior substitui a separação de funções.',
'o controle de legalidade inclui formular a hipótese acusatória e dirigir a investigação para comprová-la antes da denúncia.',
'a vedação só protege o acusado depois do recebimento da denúncia, ficando o juiz livre para conduzir a investigação anterior.',
'a autoria judicial do plano torna as informações prova antecipada, dispensando observar o regime dos atos investigativos.'
],'O enunciado descreve direção ativa da investigação para formar acusação, não decisão provocada sobre medida de controle ou garantia. A estrutura acusatória impede essa iniciativa e a substituição da atuação probatória do acusador. Comunicação posterior ao Ministério Público não altera a natureza dos atos já assumidos pelo julgador.',[
'Ciência posterior não converte direção judicial em exercício da função acusatória competente.',
'Controlar legalidade não equivale a formular e comprovar acusação.',
'A vedação incide expressamente na fase de investigação.',
'O plano judicial não transforma automaticamente atos em prova antecipada regular.'
]);
add(209,'CPP, art. 14; CF, art. 5º, LV','Atuação defensiva com correta óbvia; distinguir juntada pertinente e deferimento automático do ato requerido.',
'Defesa junta documento com indicação concreta de álibi e requer verificação de sua origem. A autoridade afirma que só analisará material favorável depois da denúncia porque o inquérito não tem contraditório pleno. A resposta juridicamente adequada é:',[
'apreciar a pertinência dos elementos e do requerimento, sem exclusão pela origem defensiva nem deferimento automático de cada diligência.',
'aguardar a denúncia porque ausência de contraditório pleno impede conhecer documentos apresentados pelo investigado.',
'deferir cada diligência requerida sem avaliar utilidade, pois o direito de defesa substitui a apreciação da autoridade.',
'exigir que o documento venha acompanhado de confissão antes de examinar possível informação favorável.',
'arquivar imediatamente o inquérito porque apresentar documento de álibi prova definitivamente a inocência, sem exame de autenticidade.'
],'A defesa pode apresentar elementos e requerer diligências. A apreciação deve observar o regime legal e permitir controle, sem recusa fundada apenas na ausência de contraditório pleno. Apresentação de documento não garante sua autenticidade nem obriga deferir ato inútil; também não autoriza ignorar fonte potencialmente relevante.',[
'A característica da fase não elimina a possibilidade de atuação defensiva.',
'Requerer não equivale a obter deferimento automático sem exame de utilidade.',
'Confissão não é condição de consideração de material favorável.',
'O documento precisa ser avaliado, não produz arquivamento policial automático.'
]);
// Ajustes após leitura comparativa com os lotes anteriores e nova resolução.
{
 const r=rows.find(r=>r.n===186);
 r.options[2]='a aplicação de multa afasta a possibilidade de condução, pois as duas providências são alternativas excludentes no regime legal.';
 r.reasons[1]='Os dispositivos não estabelecem a exclusão da condução pela possibilidade de multa.';
 r.options[3]='a condução exige novo requerimento da parte interessada, não bastando o chamado regular e a ausência injustificada descrita.';
 r.reasons[2]='O art. 278 atribui a possibilidade à autoridade sem esse requisito de novo pedido da parte.';
}
{
 const r=rows.find(r=>r.n===206);
 r.options[3]='depende de anuência do Ministério Público, mesmo quando estiver demonstrada falta de fundamento razoável para a continuidade.';
 r.reasons[2]='O controle jurisdicional de legalidade não é condicionado à anuência acusatória proposta.';
}
{
 const r=rows.find(r=>r.n===209);
 r.finding='O primeiro caso ainda repetia a inquisitoriedade do item 34; substituir por diferença entre receber documento defensivo e ter de aceitar sua autenticidade.';
 r.stem='Defesa apresenta documento com possível álibi, que é regularmente juntado. Quando a autoridade determina verificação pertinente de sua origem, o defensor sustenta que o direito de apresentação obriga aceitar a autenticidade sem conferir. Esse direito:';
 r.options=['assegura a consideração do material nos termos legais, mas não impede verificação pertinente de autenticidade nem torna seu conteúdo vinculante.','impede verificar a origem depois da juntada, porque receber o documento equivale a reconhecer sua autenticidade.','torna a autenticidade presumida de forma irrefutável quando o documento é apresentado antes do indiciamento.','transfere à defesa poder de autorizar cada verificação oficial do documento que ela mesma juntou.','obriga retirar o documento dos autos antes de verificar a origem, pois exame de autenticidade é incompatível com sua permanência.'];
 r.explanation='A participação defensiva permite apresentar elementos e requerer providências; não torna cada documento autêntico ou seu conteúdo obrigatório. A autoridade pode avaliar a fonte e determinar verificação pertinente por meios legais, sem recusar o material apenas por ser defensivo nem depender de autorização unilateral para conferi-lo.';
 r.reasons=['Recebimento para apreciação não se confunde com reconhecimento de autenticidade.','O momento anterior ao indiciamento não cria presunção irrefutável.','A apresentação não confere à parte controle unilateral sobre a verificação oficial lícita.','A juntada permite justamente submeter o documento ao exame pertinente.'];
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
const expected=plan.lots.find(l=>l.lot===3).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-processual-penal').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'processual-penal-ajustes-20261212-l3'},decision:'rewrite_after_individual_reading',finding:r.finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Distribuição não atingida');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm',
'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=2731'
];
fs.writeFileSync('dist/assets/processual-penal-ajustes-lote3.js','// Lote 3: 50 revisões por decisão individual.\nexport const processualPenalAjustesLote3 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_3_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,audited:50,rewritten:50,method:'Leitura integral dos 50 originais; decisão individual e resolução com referência normativa e justificativas específicas para os quatro distratores. Consulta ao CPP vigente, Constituição e jurisprudência do STF pertinente. Comparação textual com o restante da matéria seguida de leitura dirigida.',sources,scope:'Terceiro lote dos 239 candidatos. Preserva IDs, números, temas e áreas. Peritos e intérpretes, documentação e limites da prova, nomeação, suspeição, escusa e controle de legalidade.',limits:'Lote parcial. Restam 89 candidatos e 61 provisórios, não automaticamente 150 erros. Não certifica dificuldade uniforme ou calibração psicométrica. Publicação exige conferência própria.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
