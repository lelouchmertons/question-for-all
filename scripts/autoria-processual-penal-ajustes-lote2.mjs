import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='0dbb064',temp='dist/assets/.processual-l2-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(71,'CPP, arts. 158-B, IV, e 158-C','Definição isolada acompanhada de opções sobre sentença; exigir distinguir recolhimento, registro e análise.',
'Após descrever e fotografar um fragmento, a equipe ainda precisa recolhê-lo. O responsável propõe usar procedimento de retirada que altera característica relevante, alegando que as fotos já a preservaram. Quanto à coleta:',[
'o recolhimento deve respeitar a natureza do material; a fixação anterior não substitui a técnica adequada de retirada.',
'a fotografia permite retirar o fragmento sem preservar características físicas, pois o registro passa a substituir o objeto.',
'a retirada já ocorreu juridicamente com a descrição, sendo o deslocamento posterior etapa exclusiva de transporte.',
'a coleta depende da conclusão da análise laboratorial, que define retrospectivamente qual técnica seria adequada.',
'o procedimento pode ser escolhido apenas pela facilidade de remoção, deixando os efeitos materiais para a valoração judicial.'
],'Coleta é o recolhimento do vestígio destinado à análise, respeitadas suas características e natureza. Fixar sua aparência e posição não elimina a necessidade de preservar o próprio material na retirada. Também não se confunde esse ato com transportar o recipiente ou processar a amostra.',[
'As imagens não dispensam a preservação das características do objeto recolhido.',
'A descrição integra a fixação; não equivale ao recolhimento material.',
'A técnica de coleta deve ser adequada quando aplicada, não escolhida após a análise.',
'A conveniência operacional não substitui o critério ligado à natureza do material.'
]);
add(74,'CPP, art. 158-D, §§ 3º–5º','Lacre apresentado como formalidade genérica; cobrar procedimento completo de abertura autorizada.',
'Pessoa autorizada abre motivadamente um recipiente para providência registrada. Ao fechar, instala novo lacre e pretende jogar fora o anterior, anotando apenas o número novo. Pelo regime de rompimento de lacre:',[
'devem ser registrados responsável, data, local, finalidade e novo lacre, conservando-se o rompido dentro do novo recipiente.',
'o registro do novo número basta, pois a motivação da abertura dispensa identificar quem efetivamente rompeu o lacre.',
'o lacre rompido deve ser destruído, bastando mencionar seu descarte na ficha que acompanha o material.',
'a substituição é vedada mesmo à pessoa autorizada, porque a lei só permite abertura pelo perito que fará a análise.',
'o lacre anterior pode ser guardado em arquivo administrativo separado, sem ser acondicionado com o novo recipiente.'
],'A abertura pode ser feita pelo perito que procederá à análise e, motivadamente, por pessoa autorizada. Cada rompimento exige os registros do § 4º, inclusive nome e matrícula do responsável e dados do novo lacre. O § 5º determina acondicionar o lacre rompido no interior do novo recipiente.',[
'A motivação não dispensa identificar o responsável pela abertura.',
'O § 5º prevê preservação do lacre rompido, não sua destruição.',
'O § 3º admite também abertura motivada por pessoa autorizada.',
'A guarda em arquivo separado não atende à destinação prevista no § 5º.'
]);
add(75,'CPP, art. 158-B, VI','Transporte descrito sem explorar sua dimensão técnica; testar controle ambiental além da identificação.',
'Amostra biológica é transportada em embalagem identificada, com agentes e horários registrados, mas sem o controle de temperatura tecnicamente necessário à sua conservação. O responsável considera o percurso regular só por estar documentado. Essa avaliação:',[
'ignora que o transporte também exige condições adequadas à preservação das características, além da identificação da posse.',
'procede porque condições ambientais só são exigidas depois do recebimento definitivo pelo laboratório.',
'procede se a distância for curta, pois o critério legal do transporte se restringe à identificação de quem conduz.',
'é incorreta porque o transporte já deve conter o resultado analítico, sem o qual a etapa não pode começar.',
'procede desde que o recipiente esteja lacrado, pois a integridade do fechamento supre o controle térmico necessário.'
],'A transferência entre locais usa condições adequadas, como embalagem, veículo e temperatura, para manter as características originais e controlar a posse. Registro de agentes não resolve risco físico de degradação. Lacre e conservação ambiental cumprem funções relacionadas, mas não substitutivas.',[
'A proteção das características também integra a própria etapa de transporte.',
'A distância não elimina condições técnicas necessárias ao material.',
'Análise é etapa de processamento; não é pré-requisito documental do transporte.',
'Fechamento não impede alterações decorrentes de temperatura inadequada.'
]);
add(76,'CPP, art. 158-B, VII','Recebimento reduzido a regra genérica; explorar conteúdo mínimo e distinção entre transferência e análise.',
'Laboratório recebe recipiente íntegro com amostra. O protocolo identifica o servidor receptor e o tipo de vestígio, mas omite quem o transportou e a origem. A unidade afirma que só precisará desses dados se houver laudo positivo. Na etapa de recebimento:',[
'a transferência deve ser documentada com os dados mínimos legais, sem depender do resultado posterior do exame.',
'a integridade aparente do lacre permite restringir o protocolo ao receptor e à classe do vestígio.',
'a origem pode ser omitida na recepção e substituída pela identificação do processo apenas na emissão do laudo.',
'o transportador só deve ser identificado se tiver aberto o recipiente, por não responder por sua guarda quando lacrado.',
'o resultado analítico é condição para formalizar o recebimento, ficando a posse provisoriamente sem destinatário identificado.'
],'O recebimento formaliza transferência de posse com protocolo. O art. 158-B, VII, inclui origem, transportador, código de rastreamento, natureza do exame, tipo de vestígio, protocolo, assinatura e identificação do receptor. Esses dados não são condicionados a confirmação analítica da hipótese investigada.',[
'A aparência íntegra não dispensa os dados do protocolo de transferência.',
'A origem é informação da recepção, não apenas da emissão do laudo.',
'O transportador integra o percurso da posse mesmo sem abrir o recipiente.',
'O recebimento ocorre antes do processamento e precisa ser formalizado nesse momento.'
]);
add(78,'CPP, art. 158-E, §§ 2º–4º','Guarda tratada abstratamente; separar acesso ao material e movimentação externa.',
'Técnico autorizado entra na central, consulta vestígio armazenado e o mantém no mesmo lugar. A gestão dispensa identificar o acesso porque não houve retirada nem rompimento de lacre. Segundo o art. 158-E:',[
'o acesso exige identificação da pessoa e registro de data e hora, ainda que não haja saída do vestígio.',
'o registro de acesso só é exigido se houver saída, por integrar exclusivamente o protocolo de transporte.',
'a autorização permanente do técnico substitui os registros individuais de acesso ao material armazenado.',
'a ausência de rompimento dispensa o registro, pois acesso jurídico significa abertura do recipiente.',
'o acesso interno só precisa constar do laudo se a consulta produzir alteração na conclusão pericial.'
],'O § 3º manda identificar as pessoas que tiverem acesso ao vestígio armazenado e registrar data e hora. Esse controle não se limita a abertura, retirada ou modificação de resultado. Entrada e saída do próprio vestígio possuem ainda protocolos específicos, distintos do registro de acesso.',[
'Acesso a vestígio e saída física são hipóteses distintas de documentação.',
'Autorização não substitui registro da ocorrência concreta do acesso.',
'O dispositivo não restringe acesso à abertura do recipiente.',
'O dever de registro existe independentemente de mudança na conclusão técnica.'
]);
add(79,'CPP, arts. 158-A e 158-B, X','Descarte genérico com opções absurdas; testar reserva de autorização quando pertinente.',
'Depois de concluído o laudo, o setor propõe liberar vestígio submetido a regra específica que exige autorização judicial para essa destinação. Pretende usar apenas termo interno de descarte. Nesse cenário:',[
'o termo interno não substitui a autorização exigida; o descarte deve respeitar o regime legal aplicável ao material.',
'a conclusão do laudo extingue a exigência judicial, porque a cadeia já terminou no processamento.',
'o responsável técnico pode substituir a autorização por parecer sobre a falta de utilidade de novo exame.',
'a assinatura conjunta do diretor e do perito supre a autorização, por representar controle oficial equivalente.',
'a previsão de descarte no CPP prevalece sobre a exigência específica de autorização para o material descrito.'
],'O descarte é liberação do vestígio respeitando a legislação e, quando pertinente, autorização judicial. A hipótese informa que essa autorização é exigível. A conclusão do exame não afasta a regra nem encerra antecipadamente a cadeia, cujo alcance chega ao descarte.',[
'O processamento não é o termo final da cadeia e não revoga exigência específica.',
'A avaliação técnica não substitui a competência autorizativa exigida.',
'Dupla assinatura administrativa não equivale à autorização judicial necessária.',
'A definição do CPP remete à legislação vigente, em vez de afastá-la.'
]);
add(80,'CPP, art. 158-E, caput e § 1º','Função da central contraposta a audiências e pessoas presas; cobrar desenho institucional e gestão.',
'Instituto de Criminalística propõe central com protocolo e ambiente adequado, mas vinculada administrativamente à unidade que conduz a investigação, sem vínculo direto de gestão com o órgão central de perícia oficial. À luz do art. 158-E:',[
'a guarda adequada não supre a exigência de gestão vinculada diretamente ao órgão central de perícia oficial de natureza criminal.',
'a vinculação pode ser escolhida pela unidade investigativa se o local oferecer conferência e recepção de materiais.',
'o vínculo direto só é necessário para vestígios ainda não examinados, cessando com a entrega do primeiro laudo.',
'a exigência é atendida por fiscalização eventual do perito, embora a gestão permaneça exclusivamente com a unidade investigativa.',
'o protocolo substitui a regra de vinculação, pois a lei disciplina apenas segurança física e condições ambientais.'
],'A central tem finalidade de guarda e controle, e sua gestão deve estar diretamente vinculada ao órgão central de perícia oficial de natureza criminal. Serviços de protocolo e ambiente seguro são requisitos adicionais. Cumpri-los não torna facultativa a regra institucional expressa do caput.',[
'A estrutura física não torna livre a vinculação de gestão prevista na lei.',
'O dever institucional não depende de o vestígio aguardar o primeiro exame.',
'Acompanhamento eventual não constitui o vínculo direto de gestão exigido.',
'O art. 158-E disciplina tanto gestão quanto condições operacionais.'
]);
add(84,'CPP, art. 158-F, caput','Retorno pós-perícia sem problema concreto; testar desvio de fluxo por exame complementar futuro.',
'Terminado o exame, há vaga e condições na central de custódia. O perito conserva o material em sua sala para eventual pedido futuro de exame complementar, sem devolver à central. A justificativa é compatível com o art. 158-F?',[
'Não; concluída a perícia, a regra é devolver o material à central, onde deve permanecer sob o regime legal de guarda.',
'Sim; a possibilidade de complementação transfere a guarda ao perito até que transite em julgado a sentença.',
'Sim; a central só recebe objetos antes do primeiro exame, ficando a guarda posterior a cargo do laboratório.',
'Não; o material deveria ser remetido diretamente à secretaria judicial, independentemente de vaga na central.',
'Sim; sendo o perito responsável pela análise, sua sala equivale à central sem necessidade de protocolo de devolução.'
],'O art. 158-F prevê devolução do material à central após a perícia e sua permanência nela. A possibilidade de novo exame não cria exceção geral de retenção em sala particular. A hipótese afasta falta de espaço ou condições que permitiria discutir depósito diverso pelo procedimento próprio.',[
'A possibilidade de complementação não cria a transferência de guarda afirmada.',
'A central também recebe o retorno posterior à perícia.',
'O destino legal ordinário descrito é a central, não remessa direta à secretaria.',
'A sala do examinador não se equipara à central por sua responsabilidade técnica.'
]);
add(85,'CPP, art. 158-F, parágrafo único','Competência para depósito diverso com distratores sem plausibilidade; exigir requerente e decisor corretos.',
'Vestígio volumoso não cabe na central. O diretor do órgão central de perícia formaliza a necessidade de depósito externo, mas pretende determinar sozinho suas condições, por considerar a matéria apenas logística. O procedimento legal:',[
'prevê requerimento desse diretor e determinação das condições pela autoridade policial ou judiciária.',
'confere ao diretor poder exclusivo para requerer e determinar o depósito, cabendo à polícia somente receber ciência.',
'exige que o pedido seja formulado pelo perito do exame e decidido exclusivamente pelo Ministério Público.',
'atribui ao servidor receptor a determinação do local, com ratificação posterior facultativa do diretor.',
'permite que a autoridade policial decida sem o requerimento previsto, bastando alegação informal de falta de espaço.'
],'O parágrafo único separa a iniciativa técnica, mediante requerimento do diretor do órgão central de perícia, da determinação das condições pela autoridade policial ou judiciária. A insuficiência de espaço não autoriza ignorar essa repartição de competências ou tratar o depósito como escolha informal.',[
'O diretor é o requerente previsto, mas não substitui a autoridade que determina as condições.',
'Nem o requerente nem o decisor correspondem ao desenho do parágrafo único.',
'A lei não atribui essa determinação ao servidor receptor.',
'A competência policial não elimina o requerimento técnico expressamente exigido.'
]);
add(86,'CPP, arts. 158-A, 158-D e 158-E','Propósito da cadeia sem aplicação; distinguir lacre íntegro e história de posse verificável.',
'Um recipiente chega intacto ao laboratório. Seu número corresponde ao informado na coleta, mas existe período sem identificação de quem manteve sua posse. O setor sustenta que o lacre basta para demonstrar a história completa do vestígio. A conclusão:',[
'confunde proteção do recipiente com rastreabilidade da posse; o lacre não supre o período sem custódio identificado.',
'é adequada porque a numeração coincidente dispensa reconstruir a posse anterior ao recebimento laboratorial.',
'é adequada se o laudo produzir resultado compatível com a hipótese, que confirma retroativamente cada transferência.',
'é inadequada apenas se a defesa identificar o autor de adulteração, sem o que a lacuna não pode ser questionada.',
'é adequada porque a cadeia de custódia documenta somente rupturas físicas e mudanças de embalagem.'
],'Lacre e registros de posse cumprem funções complementares. A coincidência do número não identifica quem guardou o item em período omitido. A lacuna exige exame concreto de sua repercussão, sem afirmar adulteração ou nulidade automática, mas também sem tratar integridade aparente como história documental completa.',[
'A numeração não substitui a identificação dos elos de posse.',
'Compatibilidade do resultado não reconstrói transferências não documentadas.',
'O controle da lacuna não depende de a defesa descobrir um adulterador.',
'A definição legal inclui posse e manuseio, não só aberturas do recipiente.'
]);
add(90,'CPP, art. 158-B, V','Documentação descrita como valor moral; cobrar registro próprio de acondicionamento.',
'Na embalagem de amostra individualizada constam o número do lacre e a natureza do material. O coletor omite seu nome, a data e a hora, por entender que esses dados só interessam ao laboratório receptor. No acondicionamento:',[
'devem ser anotados data, hora e nome de quem realizou coleta e acondicionamento, sem transferir esse registro para a recepção.',
'o número do lacre substitui a identificação do coletor quando a embalagem permite distinguir a ocorrência.',
'a anotação compete ao receptor, que deve estimar a hora da coleta com base no tempo provável do transporte.',
'o registro é dispensável quando coleta e acondicionamento são executados pelo mesmo agente no mesmo local.',
'a identificação do agente só é exigida na primeira abertura, não no ato inicial de acondicionar.'
],'O inciso V combina embalagem individual, adequação física, química e biológica e anotação de data, hora e nome de quem coletou e acondicionou. O vínculo com o lacre não elimina a identificação humana e temporal desse ato. A recepção possui documentação própria, não função de estimar dados anteriores omitidos.',[
'O lacre identifica o fechamento, mas não supre o agente responsável pelos atos.',
'O receptor não deve substituir dados reais omitidos por estimativa do percurso.',
'A concentração de atos numa pessoa não elimina as anotações exigidas.',
'O registro da coleta e acondicionamento antecede eventual abertura.'
]);
add(91,'CPP, art. 158-A, §§ 2º e 3º','Vestígio latente cobrado por definição e exclusão óbvia; explorar responsabilidade de preservação.',
'Agente público reconhece marca latente como de potencial interesse para a prova e mantém acesso livre à área até a chegada do perito, por não dominar a técnica de revelação. Quanto à responsabilidade de preservação:',[
'o reconhecimento já torna o agente responsável por preservar o elemento, sem exigir que ele saiba executar o exame especializado.',
'a responsabilidade surge apenas depois de o perito revelar e recolher a marca, porque latência exclui interesse probatório atual.',
'a responsabilidade depende de despacho formal atribuindo a preservação ao agente, não bastando seu reconhecimento do interesse pericial.',
'a responsabilidade depende de nomeação formal como perito, mesmo que o agente já reconheça o interesse potencial.',
'o dever fica suspenso até a confirmação de autoria, pois só então se pode relacionar o elemento à investigação.'
],'O § 2º vincula responsabilidade de preservação ao reconhecimento de potencial interesse pelo agente público. A latência está incluída no conceito legal e não exige que o primeiro agente domine a análise. Preservar o elemento não significa substituição do perito, confirmação de autoria ou emissão de laudo.',[
'A confirmação e coleta posteriores não adiam o dever nascido do reconhecimento.',
'O reconhecimento pelo agente já vincula o dever de preservação, sem o despacho adicional proposto.',
'O dever legal alcança o agente público que reconhece o elemento, não apenas peritos.',
'Potencial interesse para prova não exige autoria já confirmada.'
]);
add(92,'CPP, art. 168, §§ 1º e 2º','Exame complementar sem prazo ou marco; exigir aplicação temporal com finalidade especificada.',
'Lesão é examinada cinco dias após o crime. Para esclarecer incapacidade para ocupações habituais por mais de trinta dias, o setor agenda exame complementar somente depois de trinta dias contados desse primeiro atendimento. No art. 168, § 2º:',[
'o marco é a data do crime, devendo o exame para essa finalidade ocorrer logo que decorrerem trinta dias dela.',
'o marco é o primeiro exame pericial, pois apenas ele constitui formalmente a lesão no procedimento.',
'o marco é a data da requisição, de modo que o prazo só começa quando a autoridade solicitar a complementação.',
'o prazo deve ser contado da última alta médica, ainda que a finalidade seja a classificação indicada no enunciado.',
'o exame depende de completados trinta dias de instauração do inquérito, independentemente de quando ocorreu a lesão.'
],'Para a finalidade específica de precisar a classificação do art. 129, § 1º, I, do CP, o CPP determina exame logo que decorridos trinta dias da data do crime. Não se desloca o marco para atendimento, requisição ou início do inquérito. O auto inicial deve estar presente para suprimento ou retificação.',[
'O primeiro atendimento não substitui o marco expressamente indicado pela lei.',
'A requisição não reinicia nem inaugura o prazo contado do crime.',
'A alta médica não é o marco do § 2º para essa finalidade.',
'A instauração pode ocorrer depois do fato e não determina esse prazo.'
]);
add(95,'CPP, arts. 158-A a 158-F; STJ, Informativo 891/2026','Caso de perda de rastreio com opções sem verossimilhança; distinguir falha concreta, confiabilidade e efeito automático.',
'Amostra biológica fica sem lacre e sem identificação de custódio em período anterior à análise. A acusação sustenta que a assinatura do perito basta para encerrar o debate. Sem presumir adulteração, o exame da prova exige:',[
'enfrentar a lacuna concreta e seus efeitos sobre a identidade e a confiabilidade do material, sem cura automática pela assinatura.',
'considerar a cadeia restabelecida pelo laudo, pois a investidura oficial substitui os registros do período omitido.',
'rejeitar a impugnação até que a defesa indique exatamente quem adulterou o material e em qual minuto isso ocorreu.',
'atribuir a falha apenas ao valor do depoimento do coletor, sem repercussão possível na avaliação da amostra.',
'equiparar o resultado analítico positivo à demonstração de que a amostra chegou ao exame sem troca ou interferência.'
],'A omissão de custódio e a ausência de lacre suscitam dúvida concreta sobre o percurso da amostra. O resultado e a assinatura não reconstituem esse percurso. A repercussão depende de avaliação fundamentada do caso e dos demais elementos, sem declarar nulidade automática ou impor à defesa prova impossível de uma adulteração específica.',[
'Investidura oficial não reconstitui os elos documentais ausentes.',
'A análise da deficiência não exige descobrir previamente um adulterador e o minuto do ato.',
'A falha incide sobre a confiabilidade do material, não apenas sobre a credibilidade pessoal do coletor.',
'O resultado informa sobre a amostra examinada, sem provar sozinho sua identidade com a coletada.'
]);
add(98,'CPP, art. 158-F, parágrafo único','Repetição do depósito diverso; distinguir inadequação ambiental e insuficiência de espaço.',
'A central possui espaço físico, mas não dispõe das condições ambientais exigidas por material sensível. A autoridade recusa examinar requerimento do diretor do órgão central de perícia, por entender que depósito diverso só cabe quando falta espaço. A interpretação:',[
'restringe indevidamente a hipótese, pois a falta de condições de armazenamento também permite o procedimento de depósito diverso.',
'procede porque disponibilidade de área física impede depósito externo, ainda que a conservação seja tecnicamente inviável.',
'procede porque só o perito signatário, e não o diretor do órgão central, pode iniciar esse procedimento.',
'é incorreta porque a inadequação ambiental autoriza o diretor a dispensar a determinação policial ou judicial.',
'é correta se o laudo estiver concluído, pois nesse momento deixam de importar as condições de conservação.'
],'O parágrafo único usa falta de espaço ou de condições para armazenar. A insuficiência ambiental pode fundamentar o requerimento do diretor e a determinação das condições de depósito diverso pela autoridade policial ou judiciária. Não se exige falta simultânea de espaço, nem se exclui a guarda após o laudo.',[
'A lei prevê alternativas: insuficiência de espaço ou de condições.',
'O diretor do órgão central é o requerente expressamente previsto.',
'A insuficiência não dispensa a autoridade que determina as condições do depósito.',
'A emissão do laudo não elimina o dever de conservação do material guardado.'
]);
add(99,'CPP, arts. 158-A, 160 e 182','Síntese com correta única muito destacada; caso de precisão analítica sem identificação da fonte.',
'Laboratório aplica método validado e obtém resultado reprodutível. Entretanto, a etiqueta da amostra não pode ser vinculada ao objeto recolhido no fato investigado. Ao valorar o laudo, é adequado distinguir:',[
'a validade da análise da demonstração de identidade da amostra; um método preciso não supre o elo de origem ausente.',
'a falha da etiqueta da questão probatória, pois a reprodutibilidade garante que a amostra pertence ao caso narrado.',
'a origem do material da rastreabilidade, já que esta só controla procedimentos posteriores ao início do método.',
'a qualidade metodológica da necessidade de motivação, dispensada quando o método é reconhecido pela comunidade científica.',
'a identidade da amostra da cadeia de custódia, por se tratar de questão que somente testemunhas presenciais podem esclarecer.'
],'Um exame pode medir corretamente o material recebido sem demonstrar que ele corresponde ao recolhido no caso. Metodologia e rastreabilidade respondem a perguntas diferentes e complementares. A falta de vínculo de origem deve ser enfrentada na valoração, sem confundir precisão analítica com autenticação da fonte.',[
'Repetir uma medição não demonstra a origem da amostra medida.',
'O rastreio abrange etapas anteriores ao processamento.',
'Reconhecimento científico não dispensa fundamentação sobre a origem do material.',
'A identidade também depende dos registros técnicos de custódia, não apenas de testemunhas.'
]);
add(100,'CPP, arts. 155 e 182; CF, art. 93, IX','Valoração expressa como princípio abstrato; exigir rejeição parcial tecnicamente motivada.',
'Laudo confirma composição de substância, mas sua conclusão sobre a origem usa dado que os autos demonstram ser incorreto. Após debate técnico, o juiz aceita o resultado de composição e rejeita a inferência de origem, expondo as razões. O procedimento:',[
'é compatível com a não vinculação ao laudo, que pode ser aceito ou rejeitado parcialmente por decisão fundamentada.',
'é vedado porque o art. 182 impõe escolha integral entre aceitar o laudo completo e excluí-lo completo.',
'exige substituir o perito por assistente da acusação antes de permitir conclusão judicial parcialmente diversa.',
'é admissível apenas se o perito concordar com a rejeição parcial, pois a ressalva técnica condiciona a decisão judicial.',
'é vedado se o laudo for oficial, ficando a rejeição parcial reservada a pareceres de assistentes particulares.'
],'O art. 182 admite aceitação ou rejeição no todo ou em parte. A liberdade de valoração não autoriza arbitrariedade: o juiz deve enfrentar a razão técnica e motivar o alcance da conclusão. No caso, distingue resultado analítico e inferência baseada em premissa demonstradamente errada.',[
'O dispositivo admite expressamente aceitação ou rejeição parcial.',
'A apreciação judicial não depende dessa troca de função entre oficial e assistente.',
'A decisão motivada não depende de anuência do autor do laudo.',
'A não vinculação também alcança o laudo oficial.'
]);
add(103,'CPP, art. 159, §§ 3º e 7º','Distinção elementar entre perito e assistente; aplicar multidisciplinaridade sem confundir indicação e designação.',
'Perícia complexa abrange duas áreas de conhecimento. A defesa quer indicar dois assistentes, mas o juízo limita a um porque o primeiro laudo foi assinado por um único oficial. No regime do § 7º:',[
'a complexidade multidisciplinar permite mais de um assistente, sem converter a indicação da parte em designação de peritos oficiais.',
'o número de assistentes fica limitado ao número de signatários do primeiro laudo, independentemente das áreas envolvidas.',
'a parte só pode indicar segundo assistente se um dos indicados assumir formalmente a posição de perito oficial.',
'a pluralidade só é admitida para peritos oficiais, permanecendo a parte limitada a um assistente técnico.',
'a possibilidade de mais de um assistente torna obrigatória nova perícia, ainda que o exame existente tenha abrangido as duas áreas.'
],'O § 7º autoriza atuação de mais de um oficial e indicação de mais de um assistente em perícia complexa que abranja mais de uma área especializada. Não fixa paridade numérica com assinaturas do primeiro laudo. Os papéis de oficial e assistente continuam distintos, e não se impõe automaticamente nova perícia.',[
'O critério legal é a complexidade em mais de uma área, não paridade com assinaturas.',
'Assistência da parte não exige assumir investidura oficial.',
'O § 7º contempla também pluralidade de assistentes.',
'A pluralidade possível não impõe repetição automática de exame já realizado.'
]);
add(104,'CPP, art. 159, § 6º','Finalidade genérica do assistente; cobrar acesso técnico com manutenção da guarda oficial.',
'No processo judicial, a defesa requer acesso de seu assistente admitido à amostra conservável que embasou o laudo. Pede remessa do material para seu escritório, sem acompanhamento oficial. Pelo § 6º, a disponibilização deve ocorrer:',[
'no ambiente do órgão oficial, mantida sua guarda e na presença de perito oficial, ressalvada a impossibilidade de conservação.',
'no escritório indicado, pois o requerimento transfere a guarda à parte até a conclusão do parecer.',
'por entrega direta ao assistente, sem acompanhamento, desde que ele assuma compromisso de devolver o lacre.',
'exclusivamente por cópia do laudo, mesmo existindo amostra conservada e requerimento de exame técnico.',
'no órgão oficial, mas somente após renúncia da parte a pedir esclarecimentos sobre a perícia.'
],'O § 6º prevê exame pelos assistentes do material que serviu de base à perícia, mediante requerimento, no órgão oficial, sob sua guarda e com presença de perito oficial. Há ressalva para impossibilidade de conservação. Direito de exame não corresponde a transferência irrestrita de custódia para escritório particular.',[
'O requerimento não transfere a guarda à parte.',
'Compromisso de devolução não substitui ambiente e acompanhamento previstos.',
'O dispositivo admite exame do material conservado, não apenas leitura do laudo.',
'O acesso não exige renúncia a outros instrumentos de contraditório.'
]);
add(105,'CPP, art. 159, § 5º, I','Quesitos como definição sem condição processual; exigir antecedência de intimação e perguntas.',
'Defesa pede oitiva dos peritos em audiência para responder questões técnicas. Propõe encaminhar o mandado e os quesitos seis dias antes, sustentando que dez dias seriam necessários apenas para elaboração do laudo inicial. No § 5º, I:',[
'o mandado e os quesitos ou questões devem ser encaminhados com antecedência mínima de dez dias, admitidas respostas em laudo complementar.',
'a antecedência de dez dias alcança apenas o mandado, podendo os quesitos ser entregues no início da audiência.',
'a antecedência se aplica apenas ao laudo inicial, ficando a oitiva dos peritos sem condição temporal específica.',
'o prazo pode ser substituído pela indicação oral das perguntas ao assistente técnico da parte contrária.',
'a apresentação de respostas em laudo complementar é vedada quando a finalidade do pedido é esclarecer prova já produzida.'
],'O inciso I permite requerer a oitiva para esclarecimentos ou quesitos, condicionando o encaminhamento do mandado e das questões a antecedência mínima de dez dias. Admite respostas em laudo complementar. O prazo para essa providência não se confunde com prazo ordinário de elaboração do laudo.',[
'O texto inclui tanto mandado quanto quesitos ou questões a esclarecer.',
'A condição temporal pertence à oitiva para esclarecimento prevista no inciso.',
'A comunicação ao assistente adverso não supre encaminhamento aos peritos intimados.',
'O próprio dispositivo admite respostas em laudo complementar.'
]);
add(106,'CPP, art. 172, caput e parágrafo único','Exame indireto exposto sem hipótese delimitada; aplicar avaliação de bem destruído por elementos disponíveis.',
'Bem danificado é destruído antes de sua avaliação direta. Há fotografias identificadas, notas de aquisição e dados técnicos que permitem estimar o valor. O setor recusa a avaliação porque não dispõe mais do objeto. Pelo art. 172:',[
'a impossibilidade direta permite avaliação pericial por elementos dos autos e de diligências, com explicitação da base utilizada.',
'a perda do objeto impede avaliação pericial, restando adotar o valor indicado pela vítima sem exame dos registros.',
'os documentos só podem ser usados se reconstruírem fisicamente o bem, não bastando dados técnicos para estimar seu valor.',
'a avaliação indireta exige confissão do acusado sobre o valor, por ser substitutiva do exame do objeto.',
'o valor da nota fiscal deve ser tratado como valor atual incontestável, dispensando análise de estado e depreciação.'
],'O art. 172 prevê avaliação quando necessária e, sendo impossível a forma direta, permite aos peritos usar elementos dos autos e de diligências. A solução continua sendo avaliação fundamentada, sujeita às limitações da base disponível. Não equivale a aceitar automaticamente preço declarado ou valor histórico de aquisição.',[
'A impossibilidade direta não elimina a via pericial indireta prevista.',
'O dispositivo não exige reconstrução física para uso dos elementos disponíveis.',
'A confissão não é condição da avaliação indireta.',
'Preço histórico e valor no contexto do fato não se equivalem sem análise.'
]);
add(107,'CPP, arts. 158 e 167','Ausência atual de vestígio formulada de modo vago; distinguir desaparecimento de inexistência originária.',
'Processo discute fato que, segundo sua dinâmica comprovada, não deixou vestígios materiais passíveis de exame. A defesa invoca o art. 167 e exige demonstrar destruição de um vestígio como condição de valorar testemunhas. O argumento:',[
'confunde fato sem vestígios com desaparecimento de vestígios existentes; a hipótese do art. 167 não é requisito geral de prova testemunhal.',
'procede porque prova testemunhal de infração só é admitida depois de demonstrado o desaparecimento de material.',
'procede porque o art. 158 torna indispensável exame material mesmo para fato que não deixa vestígio examinável.',
'é incorreto porque a ausência originária dispensa controle de credibilidade e contraditório dos depoimentos.',
'procede se houver mais de uma testemunha, pois a pluralidade converte os relatos em exame de corpo de delito indireto.'
],'O art. 158 relaciona a indispensabilidade ao fato que deixa vestígios. O art. 167 trata do suprimento quando vestígios existentes desapareceram. Não se transforma essa hipótese em condição universal de prova testemunhal nem se equipara pluralidade de depoimentos, por si, a laudo indireto.',[
'O art. 167 não rege a admissibilidade geral da prova testemunhal.',
'A exigência de exame está ligada à existência de vestígios na hipótese legal.',
'A ausência de vestígio não afasta o controle dos depoimentos.',
'O número de testemunhas não transforma relatos em perícia.'
]);
add(108,'CPP, art. 180','Confronto técnico tratado apenas como princípio; cobrar divergência entre peritos, diversa de parecer da parte.',
'Dois peritos designados divergem sobre ponto decisivo do exame e cada um redige laudo próprio. A autoridade entende que deve escolher um deles sem nomear terceiro, porque relatórios separados resolveriam a divergência. Pelo art. 180:',[
'a documentação separada da divergência não dispensa nomear terceiro; se este divergir de ambos, pode ser determinado novo exame por outros.',
'a separação dos laudos substitui a nomeação, ficando a escolha entre os dois reservada ao primeiro subscritor.',
'a nomeação de terceiro só é permitida com concordância de ambos os peritos divergentes.',
'o terceiro atua como desempate entre os resultados já apresentados, sendo inválida conclusão que não adote um deles.',
'a discordância obriga descartar ambos os laudos e impede novo exame sobre o mesmo material.'
],'O art. 180 prevê consignação das respostas divergentes ou laudos separados e nomeação de terceiro. Admite, se ele divergir de ambos, novo exame por outros peritos. Trata-se da divergência entre examinadores prevista no dispositivo, não de substituição automática por opinião de assistente.',[
'A forma separada documenta a divergência, mas não elimina o terceiro previsto.',
'O dispositivo não exige consentimento dos examinadores para nomeação.',
'O artigo contempla expressamente divergência do terceiro em relação aos dois.',
'O artigo não determina descarte automático e admite novo exame nas condições descritas.'
]);
add(110,'CPP, arts. 181, parágrafo único, e 184','Nova perícia sustentada por resposta moral óbvia; delimitar pedido redundante fora do corpo de delito.',
'Parte requer terceira análise de ponto técnico já esclarecido por laudo e complementação, sem indicar falha ou dado novo. Não se trata de exame de corpo de delito. O juiz demonstra a desnecessidade do pedido. Nesse recorte:',[
'o indeferimento fundamentado é compatível com o art. 184; a possibilidade de novo exame não assegura repetição sem necessidade.',
'o pedido deve ser deferido porque o art. 181 transforma a conveniência de novo exame em direito potestativo da parte.',
'o indeferimento só pode ocorrer se a parte contrária concordar expressamente com os dois exames anteriores.',
'a existência de complementação torna nulo o primeiro exame e exige terceira análise para recompor sua validade.',
'o art. 184 se aplica apenas à autoridade policial e não autoriza exame judicial da necessidade da perícia requerida.'
],'O art. 184 prevê negativa de perícia desnecessária, ressalvado corpo de delito. A faculdade de novo exame do art. 181 não transforma repetição em direito desvinculado de utilidade. O caso fixa apreciação motivada, ausência de questão técnica remanescente e o recorte fora da ressalva legal.',[
'A conveniência de novo exame não é delegada à vontade unilateral da parte.',
'O indeferimento por desnecessidade não depende desse consentimento.',
'Complementar não torna o primeiro exame automaticamente nulo.',
'O art. 184 menciona juiz e autoridade policial.'
]);
add(114,'CPP, arts. 160 e 168, caput e § 1º','Lesões cobradas por descrição genérica; exigir relação documental entre exames inicial e complementar.',
'Primeiro exame de lesão corporal é incompleto quanto à evolução de uma sequela. No exame complementar determinado regularmente, a equipe pretende trabalhar sem o auto inicial, para não ser influenciada pelos achados anteriores. No art. 168, § 1º:',[
'os peritos devem ter presente o auto inicial para suprir sua deficiência ou retificá-lo, sem ficarem obrigados a confirmar suas conclusões.',
'a independência técnica impõe ignorar o auto inicial, admitindo apenas relato da vítima sobre o exame anterior.',
'a consulta ao auto é permitida somente se o complementar for realizado pelos mesmos examinadores.',
'o auto inicial deve ser substituído integralmente pelo complementar, sem registro das diferenças encontradas.',
'a existência do auto impede retificação dos achados, restringindo o exame complementar a repetir a conclusão inicial.'
],'O § 1º determina ter presente o auto de corpo de delito no complementar, para suprir deficiência ou retificá-lo. Consultar registros anteriores favorece comparação documentada e não exige adesão cega. Independência técnica não corresponde a ignorar informação relevante ou apagar a história dos exames.',[
'A consulta é prevista na lei; não é incompatível com independência técnica.',
'O dispositivo não condiciona o acesso à identidade dos examinadores.',
'Suprir ou retificar exige preservar a relação entre registros, não apagar o anterior.',
'A retificação é expressamente admitida.'
]);
add(115,'CPP, arts. 164 e 165','Fotografia explicada sem obrigação contextual; cobrar posição do cadáver e limite de viabilidade das demais imagens.',
'Cadáver é encontrado em posição relevante para a dinâmica do fato. A equipe decide fotografá-lo somente depois da remoção, alegando que fotografias detalhadas das lesões substituem o registro da posição original. Na disciplina do CPP:',[
'a fotografia na posição em que foi encontrado é exigida e não se confunde com imagens das lesões e demais vestígios.',
'a fotografia das lesões dispensa a posição original quando a equipe descreve verbalmente onde encontrou o corpo.',
'o art. 164 torna a posição original facultativa na mesma medida em que condiciona a viabilidade das imagens das lesões.',
'a remoção deve anteceder o primeiro registro fotográfico, pois a posição só interessa depois da identificação do cadáver.',
'a fotografia da posição é exigida apenas se houver divergência prévia entre os peritos sobre a dinâmica do fato.'
],'O art. 164 exige fotografia do cadáver na posição em que encontrado e prevê, na medida do possível, imagens das lesões externas e vestígios no local. São objetos de registro distintos. O art. 165 permite ilustrações rubricadas para representar lesões, sem tornar dispensável o contexto original.',[
'Descrição verbal e imagens de lesões não substituem o registro da posição exigido.',
'A ressalva de possibilidade para as demais imagens não torna facultativo o registro da posição.',
'O comando é registrar a posição encontrada, não apenas a posterior à remoção.',
'A exigência não depende de discordância anterior dos examinadores.'
]);
add(116,'CPP, art. 232, parágrafo único','Confiabilidade documental genérica; aplicar requisito de reprodução de documento em vez de presunção do original.',
'É juntada reprodução fotográfica de documento original. A parte sustenta equivalência de valor pelo art. 232, embora a imagem não tenha sido devidamente autenticada. No requisito específico do parágrafo único:',[
'a reprodução só recebe o mesmo valor do original, por essa regra, quando devidamente autenticada, sem se confundir a falta desse requisito com falsidade demonstrada.',
'a legibilidade da reprodução basta para atribuir o mesmo valor, dispensando autenticação prevista para esse efeito.',
'a juntada pela acusação equivale à autenticação e impede impugnação de conformidade com o original.',
'a falta de autenticação prova adulteração do conteúdo, dispensando examinar a origem da imagem apresentada.',
'a autenticação é exigível apenas se o original tiver sido destruído, não se aplicando quando ele ainda puder ser localizado.'
],'O parágrafo único condiciona a equivalência de valor da reprodução fotográfica à devida autenticação. Isso não autoriza presumir falsidade material apenas por faltar o requisito, nem transforma apresentação por órgão público em autenticação automática. Conformidade e valor no caso devem ser controlados.',[
'Legibilidade não é o requisito de autenticação previsto.',
'A identidade do apresentante não supre a autenticação nem elimina impugnação.',
'A ausência do requisito não demonstra por si adulteração.',
'O dispositivo não limita a autenticação à destruição do original.'
]);
add(118,'CPP, art. 174, II','Autenticidade cobrada como definição; escolher padrão de confronto segundo proveniência verificável.',
'Em exame grafotécnico, pretende-se usar como padrão escrito cuja autoria foi reconhecida pelo investigado, em vez de buscar novo documento só porque é mais recente. Conforme o art. 174, II, o reconhecimento de autoria:',[
'pode fundamentar o uso do escrito como padrão, sem que a mera data mais antiga torne necessária sua substituição.',
'impede o uso do escrito porque o padrão precisa ter sido produzido exclusivamente perante o perito nomeado.',
'só permite uso se o texto constar de arquivo público, ficando excluído documento particular de autoria reconhecida.',
'deve ser desconsiderado se não houver sentença anterior declarando autêntico o escrito usado para comparação.',
'substitui o exame comparativo, autorizando concluir que o documento questionado também é autêntico.'
],'O inciso II permite comparar documentos reconhecidos pelo examinado, judicialmente reconhecidos como de seu punho ou sobre cuja autenticidade não haja dúvida. Não exige que o padrão seja recente ou necessariamente produzido diante do perito. Reconhecer a autoria do padrão não resolve a autenticidade do escrito questionado.',[
'O padrão não precisa ter sido produzido exclusivamente perante o examinador.',
'A hipótese não se restringe a documentos de arquivo público.',
'Reconhecimento pelo examinado é uma das bases admitidas, distinta de reconhecimento judicial.',
'O padrão serve à comparação; não prova automaticamente a autoria do objeto questionado.'
]);
add(119,'CPP, art. 155; STJ, AgRg no REsp 2.008.835/PB, 2024','Prova emprestada com alternativas absolutas; distinguir identidade de partes e contraditório efetivo no destino.',
'Laudo regularmente produzido em outro processo é emprestado por decisão fundamentada. O acusado não participou da origem, mas no destino tem acesso integral e oportunidade efetiva de refutar os fundamentos técnicos. A falta de identidade absoluta entre as partes:',[
'não impede por si o empréstimo; é essencial assegurar contraditório adequado e controlar legalidade e pertinência no processo destinatário.',
'invalida o empréstimo independentemente do contraditório posterior, porque só partes idênticas podem compartilhar prova pericial.',
'torna o laudo vinculante no destino, pois a possibilidade de impugnação transforma o resultado original em fato incontroverso.',
'autoriza usar apenas a conclusão, dispensando disponibilizar dados e fundamentos técnicos submetidos à refutação.',
'exige repetir a perícia antes da juntada, ainda que a prova seja lícita e o contraditório efetivo esteja assegurado.'
],'O STJ admite prova emprestada sem identidade absoluta de partes, assegurado contraditório que permita conhecer e refutar a prova. Isso não a torna vinculante nem dispensa controle de licitude, pertinência e valor. O caso informa acesso e oportunidade efetiva, não ciência meramente formal após a sentença.',[
'A jurisprudência não exige identidade absoluta como condição universal.',
'Possibilidade de impugnação não equivale a concordância nem cria vinculação.',
'Contraditório técnico não se satisfaz pelo resumo conclusivo sem base examinável.',
'Não há repetição obrigatória por esse único motivo quando o empréstimo é regular.'
]);
add(120,'CF, art. 5º, XI; CPP, arts. 157 e 245, caput','Cautelaridade associada a fórmula genérica; distinguir urgência e reserva domiciliar.',
'Perito informa risco de perda de vestígio em residência. É noite, o morador não consente e não há flagrante, desastre ou necessidade de prestar socorro. A equipe pretende ingressar para busca apenas pela urgência probatória. No cenário descrito:',[
'o risco de perda não cria exceção autônoma à inviolabilidade domiciliar; devem ser respeitados os pressupostos constitucionais de ingresso.',
'a urgência técnica permite executar busca domiciliar à noite mesmo sem consentimento ou outra hipótese constitucional.',
'a presença de perito oficial substitui a autorização necessária, por converter a entrada em ato de exame e não de busca.',
'a ordem escrita da autoridade policial equivale à determinação judicial diurna para afastar a proteção do domicílio.',
'a documentação posterior da coleta convalida o ingresso, ainda que permaneça sem fundamento constitucional.'
],'A preservação de prova não suprime a garantia domiciliar. Sem consentimento ou as exceções constitucionais indicadas, a urgência probatória não basta para o ingresso noturno. A legalidade da obtenção e a qualidade técnica da coleta são controles distintos; documentar bem o exame não cura uma entrada ilícita.',[
'Urgência técnica não figura como exceção domiciliar autônoma.',
'A presença de examinador não substitui os pressupostos de ingresso.',
'Determinação policial não equivale à ordem judicial constitucionalmente prevista.',
'Documentação de custódia não convalida ilicitude da obtenção.'
]);
add(121,'CPP, arts. 155, 159, § 6º, e 170','Irrepetibilidade apenas conceituada; distinguir impossibilidade de repetir e controle técnico posterior.',
'Exame regular de amostra perecível consome justificadamente o material disponível. Método, operações e resultados estão documentados. A acusação sustenta que a impossibilidade física de novo exame impede a defesa de questionar o laudo. A conclusão:',[
'não procede; a impossibilidade de repetir não elimina o debate sobre método, registros e alcance das inferências do exame realizado.',
'procede porque a ressalva do art. 155 dispensa contraditório sobre prova tecnicamente irrepetível.',
'procede se a perda decorrer da natureza do material, pois isso atribui força vinculante ao resultado oficial.',
'não procede porque o desaparecimento transforma o laudo em depoimento comum, perdendo sua natureza pericial.',
'procede até que a defesa produza outra amostra idêntica, condição necessária para contestar tecnicamente os registros.'
],'A ressalva legal das provas não repetíveis não as torna imunes a controle. Se a conservação é impossível, pode faltar reexame físico, mas permanece possível discutir os registros, a metodologia e as conclusões. Essa impossibilidade também não transforma o laudo em depoimento nem lhe confere força vinculante.',[
'A ressalva permite valoração na forma legal; não elimina controle defensivo.',
'Perecimento natural não cria prova tarifada vinculante.',
'O laudo mantém sua natureza técnica, apesar da impossibilidade de repetir.',
'A impugnação dos registros não depende de fabricar amostra idêntica.'
]);
add(122,'CPP, art. 366; STJ, Súmula 455','Finalidade antecipatória genérica; aplicar exigência de urgência concreta em testemunho.',
'Processo está suspenso na hipótese do art. 366. O juiz antecipa depoimentos apenas porque o tempo pode afetar a memória humana, sem apontar condição particular das testemunhas ou do caso. À luz da Súmula 455 do STJ:',[
'a justificativa genérica do decurso do tempo é insuficiente; a antecipação exige fundamentação concreta da urgência.',
'a suspensão torna a antecipação obrigatória, dispensando fundamento além da ausência do acusado.',
'a possibilidade abstrata de esquecimento basta, pois a urgência é presumida para os depoimentos nessa hipótese.',
'a oitiva só pode ser antecipada se a defesa admitir os fatos narrados na denúncia, condição que substitui a urgência.',
'a decisão é vedada porque o art. 366 impede produção antecipada mesmo quando houver fundamento urgente específico.'
],'A Súmula 455 exige decisão concretamente fundamentada e afasta justificativa baseada unicamente no decurso do tempo. O art. 366 admite provas consideradas urgentes, mas suspensão não significa urgência automática de cada depoimento. Condições específicas podem justificar a providência e devem ser demonstradas.',[
'A suspensão não impõe antecipação indiferenciada.',
'Esse fundamento abstrato é precisamente o que a súmula considera insuficiente.',
'Concordância com a acusação não é requisito substitutivo de urgência.',
'O art. 366 admite produção antecipada de provas urgentes.'
]);
add(123,'CPP, arts. 155 e 182; CF, art. 93, IX','Valoração genérica com respostas implausíveis; distinguir motivação técnica e preferência pessoal.',
'Laudo e registros permitem testar a hipótese de origem de um vestígio. O juiz rejeita a conclusão técnica dizendo apenas que sua experiência pessoal lhe sugere outra versão, sem enfrentar os dados ou as críticas debatidas. O art. 182:',[
'afasta vinculação ao laudo, mas não dispensa motivação racional que enfrente a base técnica relevante para a conclusão judicial.',
'autoriza essa rejeição pela mera invocação de experiência, pois livre apreciação substitui a necessidade de fundamentar.',
'obriga aderir ao laudo integralmente, ainda que posteriormente se demonstre erro de premissa no exame.',
'permite motivação apenas sobre a credibilidade pessoal do perito, dispensando discutir os dados examinados.',
'condiciona o valor do laudo à concordância das partes, de modo que discordância judicial o torna inexistente.'
],'Não estar adstrito ao laudo não significa decidir sem razões controláveis. A motivação deve enfrentar os dados e os pontos técnicos relevantes, podendo aceitar ou rejeitar conclusões conforme o conjunto probatório. A preferência pessoal não demonstrada não satisfaz o dever constitucional de fundamentação.',[
'Livre apreciação não elimina o dever de justificar a conclusão.',
'O art. 182 permite rejeição fundamentada, inclusive diante de erro demonstrado.',
'A apreciação não pode ignorar a base técnica central do caso.',
'O valor da prova não depende de unanimidade entre os participantes.'
]);
add(125,'CPP, art. 159, § 5º, II','Contraditório apenas conceituado; cobrar formas alternativas de manifestação do assistente.',
'Durante o processo, parte indica assistente técnico e pede que ele seja inquirido em audiência para explicar crítica ao laudo. O juízo recusa por entender que assistente só pode apresentar parecer escrito. Pelo art. 159, § 5º, II:',[
'o assistente pode apresentar parecer no prazo fixado pelo juiz ou ser inquirido em audiência, respeitada a disciplina de sua atuação.',
'a recusa está correta porque o inciso reserva manifestação oral aos peritos oficiais.',
'a oitiva do assistente só é permitida se ele retirar o parecer escrito e assumir a autoria do laudo oficial.',
'a parte fixa unilateralmente o prazo do parecer e pode exigir audiência sem apreciação judicial do requerimento.',
'a oitiva transforma o assistente em testemunha dos fatos e impede que se manifeste sobre questões técnicas.'
],'O inciso II prevê pareceres em prazo fixado pelo juiz ou inquirição em audiência. A via oral não é exclusiva dos peritos oficiais, mas permanece sujeita às condições processuais e à função técnica do assistente. Não se transfere a ele a autoria do laudo oficial nem poder de impor cronograma unilateral.',[
'O dispositivo admite expressamente inquirição dos assistentes em audiência.',
'A oitiva não exige renúncia ao parecer nem investidura como perito oficial.',
'O prazo do parecer é fixado pelo juiz, e o requerimento segue controle processual.',
'A manifestação pode justamente esclarecer questões técnicas do parecer.'
]);
add(127,'CPP, art. 157, §§ 1º e 2º','Fonte independente descrita abstratamente; exigir caminho autônomo demonstrado, não hipótese retrospectiva.',
'Busca ilícita revela registro contábil. Antes dela, outra equipe já havia obtido licitamente cópia equivalente por requisição regular, documentada e sem uso da informação ilícita. Para avaliar a cópia da segunda equipe:',[
'deve-se verificar sua origem autônoma, que pode afastar contaminação sem tornar lícita a busca anterior.',
'deve-se excluir a cópia apenas por possuir o mesmo conteúdo do documento encontrado ilicitamente.',
'deve-se validar também a busca ilícita, pois uma fonte independente convalida retrospectivamente o meio proibido.',
'basta afirmar que o documento seria encontrado algum dia, dispensando conferir o percurso regular já documentado.',
'deve-se escolher a fonte mais recente, pois o momento de juntada é o critério legal exclusivo de independência.'
],'O art. 157 excepciona derivação quando há fonte independente ou falta nexo causal. A origem lícita e autônoma descrita precisa ser efetivamente verificada; identidade de conteúdo não é identidade de percurso. Admitir uma fonte independente não convalida a obtenção ilícita por outro caminho.',[
'Conteúdo equivalente não demonstra que a cópia derive da busca ilícita.',
'A fonte autônoma não elimina a ilicitude do outro meio.',
'A hipótese genérica de encontro futuro não substitui exame da autonomia concreta.',
'A cronologia de juntada, sozinha, não define a relação causal.'
]);
add(128,'CPP, art. 157, § 1º','Nexo causal reduzido a definição; testar derivação apesar de ato subsequente formalmente regular.',
'Informação extraída ilicitamente fornece o único endereço que leva à localização de um objeto. A diligência seguinte usa ato formal regular, mas não se identifica fonte independente nem ausência de nexo. A regularidade formal do segundo ato:',[
'não afasta por si a derivação, devendo-se examinar a relação causal com a informação ilícita e as exceções legais.',
'rompe o nexo automaticamente, pois a ilicitude não pode alcançar elemento obtido por ato posterior formalizado.',
'basta para admitir o objeto se o resultado confirmar a suspeita que motivou o primeiro acesso.',
'afasta a derivação desde que outra equipe tenha executado o segundo ato, mesmo usando a informação ilícita.',
'transforma a fonte em independente por ter sido documentada em peça distinta do primeiro procedimento.'
],'A forma regular de um ato posterior não prova autonomia causal. Se a informação ilícita foi o caminho para o objeto, cabe examinar a vedação de derivação e as ressalvas do § 1º. Equipe diferente, documento separado ou confirmação da suspeita não são, por si, fonte independente.',[
'Formalidade posterior não equivale a ruptura do vínculo causal.',
'A confirmação da hipótese não cura ilicitude de obtenção.',
'Mudança da equipe não altera a dependência informativa descrita.',
'Autonomia documental não é autonomia de fonte.'
]);
add(129,'CPP, art. 168, caput','Complementação sem procedimento ou legitimidade; aplicar iniciativa de ofício e requerimento defensivo.',
'Primeiro exame de lesões é incompleto. A defesa requer complementação, mas a autoridade policial a recusa apenas porque o Ministério Público não a pediu, entendendo que só o titular da ação pública pode provocá-la. Pelo art. 168:',[
'a ausência de pedido ministerial não impede a providência, que pode decorrer das iniciativas legais, inclusive requerimento da defesa e determinação de ofício.',
'a recusa é correta porque o acusado não tem legitimidade para requerer complementação antes da denúncia.',
'a complementação depende de pedido conjunto do Ministério Público e do ofendido, ainda que o primeiro exame seja incompleto.',
'o pedido defensivo só pode ser apreciado após anuência dos peritos que assinaram o primeiro exame.',
'a iniciativa de ofício pertence exclusivamente ao juiz, ficando a autoridade policial impedida de determinar a complementação.'
],'O art. 168 permite determinação policial ou judicial de ofício ou a requerimento do Ministério Público, do ofendido, do acusado ou de seu defensor. A insuficiência do exame não transforma a complementação em prerrogativa exclusiva da acusação nem condiciona a iniciativa defensiva à anuência dos primeiros examinadores.',[
'O acusado e seu defensor integram os legitimados, sem essa exclusão temporal no dispositivo.',
'As iniciativas previstas não são cumulativas.',
'O artigo não exige consentimento dos peritos para apreciar o pedido.',
'A autoridade policial também pode determinar de ofício nos termos do caput.'
]);
add(130,'CPP, art. 180','Confronto de laudos tratado genericamente; explorar terceiro que discorda dos dois primeiros.',
'Após divergência entre dois peritos, a autoridade nomeia terceiro. Ele chega a conclusão diferente de ambas. A parte alega que deve prevalecer automaticamente o terceiro por ter sido nomeado depois. Na solução expressa do art. 180:',[
'a divergência do terceiro em relação aos dois permite mandar proceder a novo exame por outros peritos, sem prevalência automática pela ordem de nomeação.',
'o terceiro assume função de voto de desempate e deve escolher uma das duas conclusões anteriores, tornando inválida a sua própria.',
'o laudo mais recente prevalece por critério cronológico, dispensando análise das divergências técnicas.',
'a discordância do terceiro extingue a possibilidade de novo exame, impondo decidir com o laudo de maior extensão.',
'o primeiro laudo recupera prevalência obrigatória se não houver concordância entre o segundo e o terceiro.'
],'O art. 180 contempla expressamente o terceiro que diverge de ambos e admite novo exame por outros peritos. Não estabelece hierarquia cronológica ou critério de extensão textual. A nomeação do terceiro não o obriga a aderir a uma hipótese que seus achados não sustentem.',[
'O artigo admite que o terceiro discorde dos dois, em vez de apenas votar entre eles.',
'Posterioridade não é critério automático de correção técnica.',
'O novo exame é uma possibilidade expressa nessa situação.',
'A ordem de elaboração não confere prevalência obrigatória ao primeiro.'
]);
add(133,'CPP, arts. 170 e 159, § 6º','Preservação de amostra como conveniência moral; exigir reserva suficiente quando viável.',
'Laboratório dispõe de material suficiente para análise e reserva. Para economizar espaço, decide consumir também a porção que permitiria eventual nova perícia, sem necessidade técnica. Considerando o art. 170:',[
'deve guardar material suficiente para eventual nova perícia, não sendo a economia de espaço razão para eliminar a reserva viável descrita.',
'pode consumir a reserva porque o laudo oficial extingue o interesse jurídico em exame posterior.',
'só precisa preservar a amostra depois de deferido requerimento de contraprova, mesmo havendo material disponível desde o início.',
'pode substituir a reserva por anotação de que o primeiro método foi validado, dispensando disponibilidade física posterior.',
'deve entregar a porção excedente à parte interessada, transferindo-lhe a guarda sem aplicar o regime oficial.'
],'O art. 170 manda guardar material suficiente para eventual nova perícia em exames laboratoriais. A hipótese informa viabilidade da reserva e ausência de necessidade de consumi-la. O dever não depende de pedido já deferido, e o acesso por assistentes observa a guarda oficial do § 6º do art. 159.',[
'A emissão do laudo não elimina a possibilidade de controle posterior.',
'A reserva se destina à eventualidade, não apenas a reexame já autorizado.',
'Validação de método e conservação de amostra têm funções diferentes.',
'A previsão de reserva não autoriza transferência informal de custódia à parte.'
]);
add(134,'CPP, arts. 160 e 181','Método explicado abstratamente; cobrar laudo com conclusão e identificação da ferramenta sem operações.',
'Laudo identifica equipamento e apresenta resultado numérico, mas não descreve como o material foi preparado nem as operações necessárias para interpretar o valor. Diante de pedido específico, o perito afirma que citar a ferramenta basta. A crítica pertinente é:',[
'a indicação do equipamento não supre a descrição necessária à compreensão do exame, cabendo esclarecer as operações omitidas e seu significado.',
'a marca do equipamento substitui a descrição das operações quando o instrumento produz resultado em formato numérico.',
'a descrição só é exigida se o resultado divergir da hipótese acusatória, sendo dispensável quando a confirma.',
'a ausência de operações impede até pedir esclarecimento, impondo excluir o laudo antes de apreciar a omissão.',
'a indicação do equipamento torna os quesitos sobre preparação juridicamente impertinentes, pois tratam de rotina interna.'
],'O art. 160 exige descrição minuciosa do examinado e resposta aos quesitos; o art. 181 permite suprir omissões e esclarecer o laudo. O caso aponta operações necessárias à compreensão de um resultado, não exige divulgação indiscriminada de detalhes irrelevantes. Nomear a ferramenta não demonstra como ela foi aplicada à amostra.',[
'O resultado numérico não dispensa explicar operações necessárias à sua interpretação.',
'O dever documental não depende de quem é favorecido pelo resultado.',
'A lei prevê suprimento e esclarecimento de omissões, não exclusão automática.',
'A preparação pode ser tecnicamente pertinente ao alcance da medição.'
]);
add(135,'CPP, arts. 160 e 182','Limitação técnica tratada por ética abstrata; exigir conclusão limitada sem confundir compatibilidade e identificação.',
'Fragmento permite afirmar compatibilidade com uma classe de objetos, mas não individualizar um exemplar. O quesito pergunta se ele proveio do objeto apreendido. O laudo deve:',[
'explicitar a compatibilidade e a limitação de individualização, sem converter possibilidade de origem em identificação exclusiva.',
'afirmar identidade exclusiva porque o objeto apreendido pertence à classe compatível observada.',
'negar a origem no objeto apreendido porque ausência de individualização significa incompatibilidade demonstrada.',
'omitir o resultado de classe e responder apenas que o exame é inconclusivo, sem explicar o que os dados permitem afirmar.',
'adotar a origem narrada na denúncia para completar a limitação, atribuindo à hipótese acusatória força de achado pericial.'
],'Compatibilidade de classe não individualiza origem e também não demonstra incompatibilidade. A resposta deve separar o resultado alcançado do limite do método ou material, permitindo valoração controlável. A narrativa acusatória não preenche uma lacuna técnica nem autoriza conclusão exclusiva que os achados não sustentam.',[
'Pertencer à mesma classe não demonstra origem exclusiva nesse exemplar.',
'A impossibilidade de individualizar não prova exclusão de origem.',
'A limitação não justifica ocultar o resultado parcial efetivamente obtido.',
'A hipótese narrada não substitui dado técnico ausente.'
]);
add(136,'CPP, arts. 158-A e 158-B; STJ, Informativo 878/2026','Rastreio digital reduzido a lista; avaliar hash criado somente depois de transferência sem registros.',
'Arquivo é recebido por canal não documentado. Só depois disso o laboratório calcula hash e demonstra que a cópia analisada não mudou desde o recebimento. O laudo afirma que isso comprova também integridade desde a extração inicial. A inferência:',[
'excede o controle realizado: o hash posterior permite comparação a partir daquele marco, mas não reconstrói sozinho o percurso anterior desconhecido.',
'é válida porque calcular hash autentica retroativamente a origem do arquivo e o método usado para extraí-lo.',
'é válida se o nome do arquivo corresponder ao processo, pois a coincidência substitui os registros de transferência.',
'é inválida porque códigos de integridade não têm utilidade processual mesmo quando comparados entre etapas documentadas.',
'é válida porque a investidura oficial do laboratório supre a ausência de informações sobre a extração e a entrega.'
],'Um hash é útil para comparar estados do conteúdo entre marcos conhecidos. Se só foi gerado após um percurso não documentado, não prova sozinho o que ocorreu antes. O controle exige trilha de obtenção, extração, transferência e análise, sem presumir que assinatura oficial ou nome de arquivo autentiquem toda a história.',[
'O identificador calculado depois não demonstra retroativamente o método de extração.',
'Nome de arquivo não constitui rastreio da origem e integridade.',
'O problema é o alcance temporal da demonstração, não inutilidade do hash.',
'A natureza oficial do órgão não reconstitui etapas ausentes.'
]);
add(137,'CPP, arts. 160 e 182','Hipótese pericial sem operação intelectual; separar achado de contato e dinâmica não demonstrada.',
'Exame identifica material de origem compatível com uma pessoa em objeto móvel. Não permite determinar quando ou por qual mecanismo o material foi transferido. No laudo, a conclusão de que a pessoa usou o objeto no momento do crime:',[
'extrapola os achados se não houver base técnica adicional para tempo e mecanismo, que devem ser distinguidos da identificação do material.',
'decorre da compatibilidade de origem, que por si define a data e a forma de uso do objeto.',
'é exigida para responder ao quesito de origem, pois o perito não pode apresentar resultado limitado a uma dimensão do exame.',
'pode ser afirmada como certeza se a investigação já tiver selecionado a pessoa como principal suspeita.',
'deve ser substituída por afirmação de impossibilidade de contato, porque não identificar o momento equivale a excluir uso.'
],'Identificar origem compatível não resolve automaticamente tempo, mecanismo de transferência ou uso no fato. O laudo precisa expor seu alcance, deixando inferências dependentes de outros elementos para apreciação fundamentada. A falta de dado temporal não prova impossibilidade de contato nem autoriza transformar hipótese investigativa em certeza técnica.',[
'O mesmo achado pode não individualizar o momento ou mecanismo de transferência.',
'O perito deve delimitar resultados, não preencher lacunas por exigência de certeza.',
'A condição de suspeito não amplia a capacidade demonstrativa do exame.',
'Indeterminação temporal não equivale a exclusão de contato.'
]);
add(139,'CPP, art. 161','Caso integrado repetia indispensabilidade; substituir por disponibilidade temporal legal do exame.',
'Vestígio pode se deteriorar antes da manhã. Há equipe habilitada disponível, mas o setor recusa exame de corpo de delito exclusivamente por ser noite, sem impedimento técnico ou legal específico. Segundo o art. 161:',[
'o exame pode ser feito à noite, não havendo no dispositivo limitação geral ao expediente diurno.',
'o exame noturno exige confissão prévia do investigado, condição dispensada para a realização diurna.',
'a realização noturna depende de autorização judicial específica, ainda que não haja medida invasiva sujeita a reserva de jurisdição.',
'o risco de perda permite fotografar o vestígio, mas impede examinar tecnicamente o material antes da manhã.',
'o horário noturno transforma o exame em perícia indireta, mesmo com o material disponível para observação direta.'
],'O art. 161 admite exame de corpo de delito em dia e hora disponíveis, sem restrição geral ao período diurno. A questão afasta impedimentos específicos e fixa equipe habilitada. Horário não muda a natureza direta do exame nem cria condição de confissão ou exigência geral de autorização para atuar à noite.',[
'O dispositivo não condiciona o horário noturno à confissão.',
'A restrição diurna não consta da regra de horário do exame.',
'O risco de perda não converte o exame possível em mera fotografia obrigatória.',
'Direto ou indireto diz respeito à forma de exame, não à luz do dia.'
]);
add(140,'CPP, art. 158-E, §§ 2º–4º','Transferência sem documentação apenas sinalizada; exigir destinatário, responsável e marco temporal.',
'Central registra o número do vestígio que sai para exame, mas não identifica o destinatário ou o responsável pela retirada. Alega que o laudo futuro revelará quem analisou o material e suprirá o protocolo. O controle legal:',[
'exige documentação da movimentação e de sua destinação, não sendo a assinatura do analista substituto da identificação de quem a realizou.',
'permite registrar só o número, pois o analista futuro assume a responsabilidade pelas transferências anteriores não individualizadas.',
'dispensa identificar o destino quando a saída tiver finalidade de exame, reservando esse dado ao descarte.',
'exige registro de movimentação apenas na entrada, pois a saída para exame mantém a custódia jurídica sem mudança documentável.',
'autoriza completar os dados por presunção a partir da data do laudo, sem necessidade de identificar a retirada concreta.'
],'Entrada e saída devem ser protocoladas e as movimentações registradas, com identificação do responsável, destinação, data e horário. Quem assina a análise não é necessariamente quem retirou ou transportou o material. O controle deve permitir reconstruir a movimentação real, não atribuí-la retrospectivamente por presunção.',[
'O responsável pela análise não se presume responsável pelas transferências.',
'A finalidade de exame não dispensa informação sobre a destinação.',
'A lei também determina o protocolo e o registro da saída e das movimentações.',
'A data do laudo não demonstra quem retirou o material nem quando.'
]);
add(141,'CPP, arts. 159, § 5º, II, 181 e 182','Parecer divergente como princípio geral; cobrar enfrentamento de crítica técnica específica sem preferência por vínculo.',
'Assistente da defesa aponta que o laudo oficial utilizou parâmetro inadequado ao tipo de amostra. O juiz afasta a crítica apenas porque o parecer foi pago pela parte, sem examinar a diferença de parâmetros. A resposta adequada é:',[
'enfrentar a crítica técnica e, se necessário, obter esclarecimentos; o vínculo com a parte não basta para resolver a pertinência do parâmetro.',
'desconsiderar o parecer porque a indicação privada impede que suas observações integrem o contraditório técnico.',
'substituir o laudo pelo parecer, pois uma crítica apresentada pela defesa prevalece até que haja confissão.',
'exigir que o assistente se torne perito oficial antes de admitir discussão sobre a escolha do parâmetro.',
'presumir equivalência dos parâmetros porque os dois documentos tratam da mesma amostra, dispensando confronto.'
],'A indicação pela parte é característica da assistência técnica prevista no CPP, não impedimento para conhecer o parecer. A escolha de parâmetro deve ser examinada pelas razões pertinentes, podendo demandar esclarecimento. Não há prevalência automática de um documento pelo vínculo de seu autor com a acusação, defesa ou órgão oficial.',[
'O CPP admite o parecer do assistente como instrumento de participação técnica.',
'A crítica não cria preferência automática nem depende de confissão.',
'Assistente e oficial são funções distintas; não se exige essa conversão.',
'Examinar a mesma amostra não torna equivalentes critérios técnicos diferentes.'
]);
add(142,'CPP, art. 162, caput e parágrafo único','Síntese genérica repetia função da perícia; aplicar requisito temporal e exceção expressa da autópsia.',
'Peritos pretendem realizar autópsia antes de seis horas do óbito porque evidentes sinais de morte tornam desnecessária a espera. Há tempo e condições para fundamentar a decisão. Pelo art. 162, a antecipação:',[
'é admitida se os peritos julgarem desnecessário aguardar diante dos sinais evidentes, declarando-o no auto.',
'é proibida mesmo diante de sinais evidentes, pois o prazo mínimo não comporta exceção técnica.',
'depende de requerimento da vítima indireta, que substitui a declaração dos peritos sobre os sinais.',
'pode ocorrer por simples conveniência de agenda, sem necessidade de sinais evidentes ou registro no auto.',
'exige encerrar o exame apenas pela inspeção externa, sendo a antecipação incompatível com autópsia completa.'
],'O caput prevê autópsia pelo menos seis horas depois do óbito, mas admite dispensa da espera pelos peritos diante de evidentes sinais de morte, com declaração no auto. Não se confunde a exceção temporal com a hipótese distinta de suficiência de exame externo do parágrafo único.',[
'O próprio caput contempla a exceção diante de sinais evidentes.',
'A avaliação e declaração periciais não são substituídas por pedido de familiar.',
'A conveniência de agenda não satisfaz os pressupostos da exceção.',
'A regra temporal não restringe o exame à modalidade externa.'
]);
add(143,'CPP, arts. 158-B, V, e 158-D, § 2º','Síntese sem caso; exigir individualização de vestígios da mesma ocorrência.',
'Dois fragmentos de locais distintos da mesma ocorrência são postos soltos em um recipiente. A etiqueta identifica o caso, mas não permite distinguir a origem de cada fragmento. A equipe sustenta que embalagem conjunta basta por haver um só inquérito. O procedimento:',[
'não atende à individualização dos vestígios e compromete a distinção de suas origens, que não se resolve apenas pela etiqueta do caso.',
'atende à lei porque o critério de individualização é o número do inquérito, não a identidade de cada vestígio.',
'é regular se os fragmentos tiverem aparência semelhante, pois a semelhança autoriza presumir origem comum.',
'é regular desde que o laudo analise os dois juntos, porque o processamento pode substituir a individualização da coleta.',
'só exigiria separação se os fragmentos fossem encontrados em municípios distintos, por mudar a atribuição da unidade.'
],'O acondicionamento prevê embalagem individualizada e o recipiente deve individualizar o vestígio e impedir contaminação. Identificar o inquérito não demonstra qual fragmento provém de qual ponto. A mesma ocorrência pode conter materiais com origens distintas e hipóteses de transferência que precisam permanecer verificáveis.',[
'Número do caso não substitui identidade de cada vestígio.',
'Aparência semelhante não demonstra origem comum nem autoriza perda de distinção.',
'Processamento conjunto não reconstitui origens que deixaram de ser distinguíveis.',
'O dever não depende de atravessar limite municipal.'
]);
add(144,'CPP, arts. 169, parágrafo único, e 160','Síntese abstrata repetia confiabilidade; explorar alteração do local e limite da reconstrução.',
'Antes da chegada da perícia, objetos são deslocados no local do fato. A equipe conhece a alteração e consegue descrevê-la. No laudo, pretende omiti-la porque não foi ela que a causou. O parágrafo único do art. 169 determina:',[
'registrar as alterações e discutir suas consequências na dinâmica dos fatos, distinguindo o observado das inferências dependentes da mudança.',
'registrar apenas alterações causadas pela própria perícia, excluindo movimentações anteriores ao atendimento.',
'presumir a posição anterior com base na hipótese policial, sem necessidade de discutir incertezas da mudança.',
'descartar o exame do local, porque o dispositivo proíbe elaborar laudo após alteração anterior aos peritos.',
'limitar a menção da mudança ao protocolo administrativo, excluindo-a da análise pericial sobre a dinâmica.'
],'O dispositivo exige registrar no laudo as alterações do estado das coisas e discutir suas consequências na dinâmica dos fatos. A obrigação não depende de quem as causou. Conhecer mudança não autoriza reconstrução certa sem suporte, nem impede automaticamente examinar o que restou e delimitar as limitações.',[
'O dever alcança alterações do estado das coisas, não apenas as provocadas pela equipe.',
'A hipótese investigativa não fornece por si a posição anterior demonstrada.',
'A lei disciplina o tratamento da alteração, não proíbe automaticamente o exame.',
'A repercussão na dinâmica integra a discussão pericial, não só registro administrativo.'
]);
add(145,'CPP, art. 159, §§ 1º e 2º','Qualificação do não oficial repetia item 56; separar aptidão e compromisso formal.',
'Na falta de oficial, duas pessoas idôneas com diploma superior e habilitação relacionada ao exame são escolhidas regularmente. A autoridade dispensa o compromisso porque os diplomas já demonstrariam aptidão e responsabilidade. Pelo art. 159:',[
'a qualificação não dispensa o compromisso de bem e fielmente desempenhar o encargo, exigido para os peritos não oficiais.',
'o compromisso só é exigível se o diploma não for da área específica, não incidindo sobre examinadores qualificados.',
'a idoneidade comprovada permite substituir o compromisso por declaração informal de uma das partes.',
'o compromisso é reservado ao perito oficial e não alcança pessoas escolhidas na falta dele.',
'a assinatura do laudo dispensa o compromisso prévio porque a formalidade só se aplica se houver divergência entre os examinadores.'
],'Os requisitos de escolha do § 1º e o compromisso do § 2º são cumulativos, não substitutivos. Qualificação e idoneidade não eliminam a formalização do encargo dos não oficiais. A exigência não depende de divergência posterior, da área exata do diploma ou de autorização das partes.',[
'O § 2º não condiciona o compromisso à área do diploma.',
'A idoneidade é requisito de escolha e não substitui o compromisso legal.',
'O § 2º menciona precisamente peritos não oficiais.',
'A assinatura final e a ausência de divergência não dispensam a formalidade do encargo.'
]);
// A leitura comparativa detectou proximidade com 97 e 272: mudar o objetivo para ambiente da central.
{
const r=rows.find(r=>r.n===78);
r.finding='Guarda inicialmente genérica; leitura comparativa identificou repetição do acesso em 97 e 272. Cobrar condição ambiental da central, distinta do registro de entrada e saída.';
r.stem='Central dispõe de protocolo, vigilância e controle de acesso, mas armazena material em ambiente que altera característica relevante do vestígio. A gestão considera suficientes segurança física e registros completos. Pelo art. 158-E, § 1º:';
r.basis='CPP, art. 158-E, § 1º';
r.options=['os requisitos são cumulativos: segurança e protocolo não dispensam condições ambientais que não interfiram nas características do vestígio.','a documentação completa permite manter o ambiente inadequado, pois a lei protege somente a identificação dos responsáveis.','a segurança física substitui o controle ambiental quando não há risco de furto ou de acesso não autorizado.','a condição ambiental só importa no transporte, não sendo requisito do espaço destinado à central de custódia.','a alteração pode ser desconsiderada se ocorrer depois do laudo, porque o armazenamento posterior fica fora da cadeia.'];
r.explanation='O § 1º exige serviços de protocolo, espaço seguro e condições ambientais que não interfiram nas características do vestígio. Registro de acesso e vigilância não impedem por si degradação física ou química. O armazenamento também integra a cadeia, inclusive para manter material disponível a controle posterior.';
r.reasons=['Os registros não tornam facultativa a adequação ambiental expressamente exigida.','Controle contra acesso indevido e proteção ambiental têm funções complementares.','A condição ambiental também é requisito do espaço da central.','O laudo não encerra automaticamente a cadeia nem dispensa conservação posterior.'];
}
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
const expected=plan.lots.find(l=>l.lot===2).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-processual-penal').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'processual-penal-ajustes-20261212-l2'},decision:'rewrite_after_individual_reading',finding:r.finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Distribuição não atingida');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm',
'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://processo.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=01%2F10%2F2024&num_registro=202201882597',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?sumula=455.num.',
'https://processo.stj.jus.br/jurisprudencia/externo/informativo/?acao=pesquisar&aplicacao=informativo&livre=%40CNOT%3D%27022145%27',
'https://sistemas.web.stj.jus.br/api/portal-jurisprudencia/informativos/0891/download?extensao=PDF'
];
fs.writeFileSync('dist/assets/processual-penal-ajustes-lote2.js','// Lote 2: 50 revisões por decisão individual.\nexport const processualPenalAjustesLote2 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_2_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,audited:50,rewritten:50,method:'Leitura integral dos 50 originais; decisão individual e resolução com referência normativa e justificativas específicas para os quatro distratores. Consulta ao CPP vigente, Constituição e jurisprudência do STJ pertinente. Comparação textual com o restante da matéria seguida de leitura dirigida.',sources,scope:'Segundo lote dos 239 candidatos. Preserva IDs, números, temas e áreas. Cadeia de custódia, perícia, assistência técnica, valoração e obtenção de prova.',limits:'Lote parcial. Restam 139 candidatos e 61 provisórios, não automaticamente 200 erros. Não certifica dificuldade uniforme ou calibração psicométrica. Publicação exige conferência própria.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
