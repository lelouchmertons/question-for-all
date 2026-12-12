import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='811d888',temp='dist/assets/.processual-l1-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(1,'CPP, art. 4º; Lei 12.830/2013, art. 2º, § 1º','Finalidade descrita com alternativas de pena e condenação; testar delimitação da apuração e circunstâncias.',
'Delegado restringe a apuração à identificação de um suspeito e descarta verificar circunstâncias que podem alterar o enquadramento do fato. Afirma que a função do inquérito se esgota em apontar alguém para a acusação. O objetivo legal:',[
'abrange circunstâncias, materialidade e autoria, sem reduzir a investigação à confirmação de uma pessoa previamente escolhida.',
'limita-se a identificar pessoa suspeita, deixando a existência do fato exclusivamente para depois da denúncia.',
'permite desconsiderar circunstâncias juridicamente relevantes se o nome do possível autor já estiver indicado.',
'exige encerrar a apuração quando surge um suspeito, mesmo que a natureza penal do fato continue incerta.',
'condiciona a investigação das circunstâncias a pedido do suspeito, porque não integra atribuição policial própria.'
], 'A investigação conduzida pelo delegado visa apurar circunstâncias, materialidade e autoria. Identificar pessoa suspeita não dispensa verificar a infração ou dados que alterem sua compreensão jurídica. O inquérito não é instrumento de confirmação seletiva de hipótese previamente fixada.',[
'A existência do fato também integra a investigação.',
'Circunstâncias relevantes não se tornam dispensáveis pelo nome do suspeito.',
'Suspeita pessoal não encerra a apuração do fato.',
'O objetivo legal não depende desse requerimento.'
]);
add(2,'CPP, art. 155','Elementos informativos tratados genericamente; distinguir exceção de prova não repetível e depoimento reproduzível.',
'No inquérito são colhidos depoimento reproduzível e exame técnico de vestígio perecível, realizado regularmente antes de seu desaparecimento. Para valoração judicial, sustenta-se que ambos têm o mesmo regime só por estarem no inquérito. A afirmação:',[
'ignora a ressalva legal para provas não repetíveis, cujo regime não se confunde com declaração investigativa reproduzível.',
'é correta porque a localização no inquérito impede distinguir natureza e possibilidade de reprodução da prova.',
'é correta porque o exame de vestígio perecível perde valor com o desaparecimento posterior do objeto.',
'é incorreta porque a ressalva torna o laudo vinculante e dispensa o juiz de apreciar objeções técnicas.',
'é correta se os dois atos forem escritos, pois a forma escrita iguala seu valor probatório legal.'
], 'O art. 155 distingue elementos informativos e ressalva provas cautelares, não repetíveis e antecipadas. Um exame regular de vestígio perecível não tem regime idêntico ao depoimento que podia ser produzido em juízo. A ressalva não cria prova tarifada ou impede controle defensivo.',[
'A fase de produção não é o único critério legal.',
'Perecimento posterior não apaga o exame regularmente produzido.',
'O laudo continua sujeito a apreciação e impugnação.',
'Forma escrita não elimina a distinção do art. 155.'
]);
add(3,'CPP, art. 4º, parágrafo único','Competências paralelas eram contrapostas por exclusividades absurdas; examinar delimitação da autorização legal.',
'Lei atribui apuração de determinada infração a autoridade administrativa. O parecer considera inválida a investigação apenas porque a atribuição de polícia judiciária também alcança o fato. Na regra do art. 4º:',[
'a atribuição policial não exclui a competência conferida por lei à outra autoridade, que deve atuar nos limites de sua autorização.',
'a atribuição policial torna sem efeito a lei que confere apuração administrativa do mesmo fato.',
'a autoridade administrativa só pode atuar depois de obter delegação pessoal do delegado que presidiria o inquérito.',
'a competência legal da outra autoridade a transforma em órgão policial, com idêntico conjunto de atribuições.',
'a coexistência impede atuação dos dois órgãos até que a vítima escolha qual deve investigar.'
], 'O parágrafo único preserva atribuições conferidas por lei a autoridades administrativas para a mesma função. Não estabelece exclusividade policial geral nem equipara automaticamente cada procedimento a inquérito. A outra autoridade permanece limitada à sua competência e às garantias aplicáveis.',[
'A coexistência é admitida pelo próprio dispositivo.',
'A competência legal não depende dessa delegação individual.',
'A atribuição específica não transfere o conjunto de poderes policiais.',
'A vítima não define a competência legal dos órgãos.'
]);
add(4,'CPP, art. 5º, § 3º','Notícia anônima repetia a 37; aplicar comunicação oral por terceiro identificado.',
'Terceiro identificado comunica oralmente crime de ação pública incondicionada e aponta dados verificáveis. A unidade recusa a notícia por não ser requerimento escrito do ofendido. Pelo art. 5º, § 3º:',[
'a comunicação pode ser oral por pessoa do povo, cabendo à autoridade verificar sua procedência para instaurar a apuração.',
'a notícia só tem eficácia se o terceiro receber procuração do ofendido para apresentar requerimento escrito.',
'a comunicação oral pode ser aceita, mas impõe indiciamento sem verificar os dados fornecidos.',
'a comunicação de terceiro somente serve após o Ministério Público oferecer denúncia.',
'a unidade deve tratar o relato como ação privada por ter sido apresentado por particular.'
], 'O dispositivo admite comunicação verbal ou escrita por pessoa do povo em infração de ação pública. A autoridade verifica a procedência das informações. Isso não se confunde com legitimidade para a queixa, indiciamento automático ou dispensa de justa causa.',[
'O relato não depende dessa representação do ofendido.',
'A forma admitida não elimina a verificação de procedência.',
'A notícia pode anteceder a ação penal.',
'A pessoa que comunica não altera a natureza da ação.'
]);
add(5,'CPP, art. 5º, I e § 4º','Instauração de ofício com distratores distantes; distinguir manifestação da vítima e natureza incondicionada.',
'Crime de ação pública incondicionada possui elementos mínimos de apuração. A vítima declara não querer a investigação e pede que a polícia exija representação como condição. Mantida essa natureza da ação:',[
'a ausência de representação não impede a instauração de ofício, pois não é condição legal da hipótese.',
'a declaração da vítima converte a ação em condicionada, impondo representação antes de instaurar.',
'a polícia deve aguardar o prazo de representação de seis meses mesmo sem essa condição legal.',
'a instauração depende de autorização do investigado se a vítima não desejar participar.',
'o pedido da vítima transfere a titularidade da ação ao delegado, que passa a decidir sobre a denúncia.'
], 'A instauração de ofício é prevista para a ação pública incondicionada. A vontade da vítima não cria condição de representação inexistente no regime do delito. Isso não dispensa elementos mínimos nem autoriza a polícia a assumir a função acusatória do Ministério Público.',[
'A vontade individual não altera o regime legal da ação.',
'Não se importa prazo de condição que não incide.',
'Consentimento do investigado não é requisito de instauração.',
'A titularidade da ação pública não passa à polícia.'
]);
add(6,'CPP, art. 5º, II; CF, art. 129, VIII','Texto incluía requisição judicial sem tratar a estrutura acusatória; delimitar a hipótese ministerial.',
'Ministério Público requisita instauração para apurar fato determinado de ação pública, com elementos mínimos e sem vício de legalidade. O delegado exige que a vítima apresente também requerimento como condição de início. Essa exigência:',[
'acrescenta condição não prevista, pois a requisição ministerial é fundamento legal de instauração na hipótese.',
'é necessária porque requisição do Ministério Público só produz efeitos se ratificada pela vítima.',
'é necessária porque o CPP trata requisição e requerimento como atos cumulativos obrigatórios.',
'depende de homologação judicial da requisição como condição geral, mesmo sem medida sujeita à reserva de jurisdição.',
'é válida se o delegado discordar da conveniência, ainda sem apontar ilegalidade do ato requisitório.'
], 'O art. 5º, II, prevê requisição do Ministério Público e requerimento do ofendido como formas de provocação, sem exigir sua cumulação no caso. A condução técnica permanece com a autoridade competente, respeitada a separação entre investigar, acusar e exercer controle jurisdicional.',[
'Não há ratificação obrigatória pela vítima nessa hipótese.',
'As formas não são cumulativas por imposição do artigo.',
'A forma legal de instauração não exige essa homologação geral.',
'Discordância de conveniência não cria a condição adicional.'
]);
add(10,'CPP, arts. 5º, § 5º, e 31','Requerimento privado cobrado de forma nominal; aplicar legitimidade sucessória.',
'Ofendido falece antes de requerer investigação de crime de ação privada. Sem decadência ou disposição especial impeditiva, sua esposa requer a instauração. O delegado a considera terceira estranha porque não é vítima direta. Na disciplina do CPP:',[
'a condição de cônjuge pode conferir legitimidade sucessória, não sendo correta a recusa apenas por não ser vítima direta.',
'a morte transfere o direito de ação ao Ministério Público e exclui a possibilidade de requerimento do cônjuge.',
'a instauração torna-se de ofício pela morte, dispensando requerimento de legitimado.',
'a legitimidade da esposa depende de concordância cumulativa dos ascendentes e descendentes como condição do requerimento.',
'a sucessão só se exerce se o ofendido já tiver requerido o inquérito antes da morte, vedada iniciativa posterior da esposa.'
], 'O art. 31 prevê transmissão do direito de oferecer queixa ao cônjuge e demais sucessores legais nas condições aplicáveis. O art. 5º, § 5º, relaciona a instauração à qualidade para intentar a ação privada. O caso afasta decadência e impedimentos especiais, sem dispensar o exame dos pressupostos.',[
'A morte não torna pública a ação descrita.',
'A natureza privada mantém a exigência de provocação legítima.',
'Não há essa anuência cumulativa dos outros sucessores.',
'A sucessão não pressupõe requerimento anterior do ofendido.'
]);
add(11,'CPP, arts. 6º, I e II, e 158-C, § 2º','Preservação contrastada com condutas obviamente destrutivas; distinguir liberação pericial e apreensão.',
'Objeto relacionado ao fato está em local isolado e ainda não foi liberado pelo perito responsável. A equipe pretende removê-lo para juntá-lo à investigação, sem emergência ou causa excepcional. A articulação dos deveres legais impõe:',[
'preservar o local e observar a liberação pericial antes da remoção, sem confundir apreensão com dispensa dessa cautela.',
'remover o objeto de imediato porque a relação com o fato afasta a exigência de liberação pericial.',
'aguardar a denúncia para que o perito possa atuar, pois a preservação não abrange a investigação.',
'obter autorização do chefe da equipe policial em lugar da liberação pericial, por ambos terem comparecido ao local.',
'substituir a preservação por declaração escrita da equipe, que torna dispensável examinar o contexto do vestígio.'
], 'O art. 6º combina preservação do estado das coisas e apreensão de objetos após liberação pericial. O art. 158-C, § 2º, protege locais isolados e vestígios antes dessa liberação. A finalidade probatória da apreensão não justifica eliminar a cautela de preservação do contexto.',[
'Relevância probatória não elimina a cautela pericial.',
'A atuação pericial pode integrar a investigação.',
'A chefia da equipe não substitui a liberação pericial.',
'Declaração não substitui a proteção do contexto material.'
]);
add(13,'CF, art. 5º, LXIII; CPP, art. 186 e parágrafo único','Oitivas descritas genericamente; aplicar silêncio parcial sem inferência negativa.',
'Investigado responde à qualificação e a parte das perguntas, mas exerce silêncio sobre outra pergunta referente ao fato. A autoridade registra que esse silêncio equivale a confissão. No regime constitucional e processual:',[
'o exercício do silêncio sobre o fato não importa confissão nem pode ser interpretado em prejuízo da defesa.',
'a resposta inicial constitui renúncia irretratável ao silêncio nas perguntas seguintes sobre o fato.',
'o silêncio parcial equivale a confissão porque o investigado já participou de uma parte da oitiva.',
'a autoridade pode presumir verdadeira a hipótese acusatória apenas pela recusa dessa resposta.',
'o direito de silêncio sobre o fato só nasce com indiciamento formal, não alcançando o suspeito ouvido antes dele.'
], 'A garantia de não autoincriminação não se perde por responder a perguntas anteriores. O art. 186 afasta confissão e interpretação prejudicial do silêncio. O caso trata de resposta sobre o fato, não de atribuição de identidade falsa ou de outra conduta autônoma.',[
'Participação inicial não cria a renúncia geral proposta.',
'A garantia não desaparece por seu exercício parcial.',
'O silêncio não supre prova da hipótese investigada.',
'A garantia não depende de indiciamento formal.'
]);
add(14,'CPP, art. 6º, IX; presunção de inocência','Vida pregressa apenas identificada; separar dado social de demonstração de autoria.',
'Investigação coleta dados econômicos do suspeito e não encontra ligação concreta com a infração. O relatório usa sua dificuldade financeira como prova suficiente de autoria, dispensando verificar a hipótese causal. A diligência de vida pregressa:',[
'não transforma condição econômica em prova suficiente de autoria nem substitui a investigação do vínculo com o fato.',
'permite substituir elementos de autoria por necessidade econômica porque o CPP menciona situação patrimonial.',
'dispensa verificar materialidade quando o perfil social é compatível com a hipótese inicialmente escolhida.',
'equivale a perícia de culpabilidade, vinculando a acusação ao resultado do levantamento social.',
'impõe indiciamento de quem possua dificuldade financeira semelhante à encontrada no investigado.'
], 'O art. 6º, IX, autoriza a diligência dentro dos direitos fundamentais. Isso não cria presunção de culpabilidade por situação econômica ou perfil social. Materialidade e vinculação ao fato devem ser investigadas, em vez de substituídas por estereótipos ou necessidade financeira.',[
'A menção legal ao dado não lhe atribui esse valor suficiente.',
'Perfil social não substitui demonstração da infração.',
'Não há prova tarifada ou vinculação acusatória dessa natureza.',
'Condição econômica não é causa automática de indiciamento.'
]);
add(15,'CPP, art. 7º; CF, art. 5º, LXIII; não autoincriminação','Reprodução simulada com condições óbvias; distinguir realização da diligência e colaboração ativa imposta.',
'Para reproduzir a dinâmica do crime, a polícia quer obrigar o investigado a representar ativamente os atos que lhe são atribuídos. Ele exerce a garantia de não autoincriminação. Quanto à reprodução simulada:',[
'a admissibilidade da diligência não autoriza impor essa colaboração ativa autoincriminadora ao investigado.',
'a previsão do art. 7º transforma o investigado em colaborador obrigado a encenar a hipótese policial.',
'a recusa torna dispensáveis os limites de moralidade e ordem pública previstos para a diligência.',
'a simulação só pode existir com participação do investigado, mesmo que outras fontes permitam estudar a dinâmica.',
'a recusa equivale a confissão dos atos não representados e autoriza suprir a materialidade por esse fundamento.'
], 'O art. 7º permite reprodução simulada dentro de seus limites, mas não afasta a não autoincriminação. A participação ativa na reconstrução não pode ser imposta ao investigado como meio de produzir prova contra si. A recusa não é confissão nem impede examinar a dinâmica por meios lícitos independentes.',[
'A previsão da diligência não elimina a garantia constitucional.',
'Os limites legais continuam aplicáveis independentemente da recusa.',
'Não há exclusividade dessa fonte para estudar a dinâmica.',
'A recusa não prova autoria ou materialidade.'
]);
add(16,'CPP, arts. 14 e 184','Diligência defensiva repetia a 28; distinguir requerimento de prova e deferimento necessário.',
'Ofendido requer nova oitiva de testemunha sobre fato já esclarecido, sem apontar informação adicional. A autoridade examina o pedido e demonstra concretamente sua desnecessidade; não está em causa exame de corpo de delito. A faculdade do art. 14:',[
'não obriga deferir o ato requerido, desde que a decisão de não realizá-lo observe o regime legal e possa ser controlada.',
'obriga repetir a oitiva porque a condição de ofendido torna a diligência vinculante para a polícia.',
'impede apreciar a utilidade, reservando essa avaliação ao próprio requerente da diligência.',
'só permite pedir diligência depois da denúncia, tornando o requerimento investigativo inválido.',
'exige concordância do investigado para que a autoridade possa indeferir o pedido do ofendido.'
], 'O art. 14 permite ao ofendido, representante e indiciado requerer diligências, cuja realização é apreciada pela autoridade. O art. 184 também disciplina perícias desnecessárias, ressalvado corpo de delito. A faculdade de requerer não equivale a comando obrigatório ou liberdade para indeferir arbitrariamente.',[
'A condição de ofendido não torna o pedido vinculante.',
'A autoridade aprecia a utilidade dentro do ordenamento.',
'O dispositivo admite requerimento durante a investigação.',
'Não há essa anuência necessária de outro interessado.'
]);
add(17,'Lei 12.830/2013, art. 2º, § 6º','Indiciamento respondido por definição longa; aplicar motivação individualizada.',
'Delegado indicia dois investigados por despacho que apenas lista seus nomes e repete o tipo penal. Os elementos dos autos distinguem suas situações, mas não são analisados no ato. A regularidade do indiciamento exige:',[
'fundamentação técnico-jurídica que indique autoria, materialidade e circunstâncias, não suprida pela lista de nomes e do tipo.',
'fundamentação apenas sobre a existência abstrata do delito, pois autoria é questão reservada à sentença.',
'igualdade de conclusão para os dois nomes, mesmo que os dados reunidos diferenciem suas condutas.',
'substituir a análise própria pela opinião da vítima, suficiente para individualizar o ato policial.',
'tratar a assinatura do delegado como fundamentação implícita dos elementos não examinados.'
], 'Indiciamento é ato fundamentado privativo do delegado, com análise técnico-jurídica do fato e indicação de autoria, materialidade e circunstâncias. Citar nomes e dispositivo não demonstra esses pressupostos. Situações distintas exigem considerar os dados de cada investigado, sem antecipar condenação.',[
'A autoria integra os pressupostos do próprio indiciamento.',
'A conclusão deve acompanhar os elementos individualizados.',
'A opinião da vítima não substitui a análise exigida.',
'Assinatura não equivale à motivação material do ato.'
]);
add(19,'CPP, art. 10, caput','Prazo correto vinha alongado e sem marco claro; delimitar prisão preventiva e regra ordinária.',
'Investigado estava solto quando se expediu ordem de prisão preventiva, executada dias depois. Considerando apenas o prazo ordinário do art. 10, sem decidir sobre prorrogações ou legalidade da custódia, o marco indicado pelo CPP é:',[
'dez dias contados da execução da ordem de prisão, e não da mera expedição ou do indiciamento.',
'dez dias contados da expedição da ordem, ainda que o investigado continue solto por algum tempo.',
'trinta dias contados da execução, porque prisão preventiva não altera o prazo de investigado solto.',
'quinze dias contados do primeiro interrogatório, que substitui a execução como marco de início.',
'dez dias contados do relatório, pois a prisão só influencia a remessa final da investigação.'
], 'O art. 10 fixa prazo ordinário de dez dias para investigado preso, indicando, na prisão preventiva, a execução da ordem como marco. A questão não confunde esse prazo inicial com a disciplina de prorrogação nem conclui automaticamente sobre soltura, temas dependentes de outros parâmetros legais e constitucionais.',[
'Expedição e execução são momentos distintos na hipótese.',
'O prazo ordinário indicado não é o de investigado solto.',
'Interrogatório não é o marco fixado pelo dispositivo.',
'Relatório é ato de conclusão, não início desse prazo.'
]);
add(21,'CPP, art. 10, §§ 1º e 2º','Relatório repetia separação de funções; aplicar indicação de testemunhas não ouvidas.',
'Ao concluir o inquérito, delegado conhece testemunhas ainda não inquiridas e sabe onde podem ser encontradas. No relatório, pretende omiti-las por não integrarem os depoimentos já produzidos. O art. 10 permite:',[
'indicar testemunhas não ouvidas e mencionar o lugar onde possam ser encontradas, sem converter a indicação em depoimento.',
'mencionar apenas quem já depôs, impedindo registrar fonte ainda não ouvida no relatório.',
'reduzir a indicação a juízo definitivo de culpa, dispensando eventual oitiva posterior.',
'substituir os dados de localização por declaração de que a testemunha concorda com a hipótese investigada.',
'transferir à testemunha não ouvida a responsabilidade de elaborar o relatório de sua participação.'
], 'O § 2º permite indicar testemunhas não inquiridas e informar sua localização. Isso preserva fontes relevantes para avaliação posterior, sem atribuir-lhes conteúdo que não declararam. O relatório minucioso continua sendo ato da autoridade policial, não da futura testemunha.',[
'A indicação de fonte ainda não ouvida é expressamente admitida.',
'Indicar fonte não prova antecipadamente sua declaração.',
'Não se presume concordância que não foi colhida.',
'A responsabilidade pelo relatório não se transfere à fonte.'
]);
add(22,'CPP, art. 16','Devolução positiva repetia 204; testar limite de imprescindibilidade para denunciar.',
'Ministério Público já dispõe de elementos suficientes para decidir sobre a denúncia, mas devolve o inquérito apenas para diligência que considera conveniente à futura instrução, sem demonstrar imprescindibilidade ao oferecimento. No art. 16:',[
'a devolução depende de diligência imprescindível ao oferecimento, não bastando a conveniência genérica descrita.',
'a utilidade para a futura instrução basta para devolver, independentemente do requisito expresso do artigo.',
'a suficiência atual transfere ao delegado a escolha de oferecer denúncia enquanto realiza a diligência.',
'a devolução é proibida por completo depois do relatório, mesmo para diligência efetivamente imprescindível.',
'a conveniência autoriza manter os autos na polícia até que se antecipe integralmente a instrução judicial.'
], 'O art. 16 limita a devolução à autoridade policial a diligências imprescindíveis ao oferecimento da denúncia. O caso fixa suficiência para essa decisão e falta de demonstração da necessidade específica. Não se converte a investigação em instrução completa antecipada nem se elimina a possibilidade legal de complementação indispensável.',[
'Utilidade abstrata não substitui imprescindibilidade ao oferecimento.',
'A atribuição acusatória não se transfere à polícia.',
'A lei admite a devolução quando atendido o pressuposto.',
'Não há autorização para antecipar integralmente a instrução.'
]);
add(25,'Lei 8.906/1994, art. 7º, XIV e § 10; STF, SV 14','Acesso aos documentados repetido em 27 e 210; aplicar mandato em autos sigilosos.',
'Advogado pede examinar inquérito sujeito a sigilo, mas não apresenta procuração. O pedido se funda no direito de examinar investigações mesmo sem mandato. Não há situação excepcional que dispense a comprovação no caso. A regra específica:',[
'exige procuração nos autos sigilosos, sem transformar essa condição em proibição de acesso à defesa regularmente constituída.',
'dispensa procuração porque o inciso XIV afasta a distinção entre autos públicos e sujeitos a sigilo.',
'proíbe acesso até depois da denúncia, mesmo que o advogado apresente a procuração do investigado.',
'permite usar a identificação profissional do advogado em lugar da procuração, pois ambas demonstrariam vínculo com o investigado.',
'torna irrestrito o acesso a diligências em curso ainda não documentadas assim que o advogado apresentar a procuração.'
], 'O art. 7º, § 10, exige procuração para exercer o direito do inciso XIV em autos sujeitos a sigilo. Isso é diferente de negar acesso aos elementos documentados à defesa habilitada. Sigilo também não legitima exigir anuência da vítima ou renúncia à atuação defensiva.',[
'O § 10 estabelece expressamente essa distinção.',
'A apresentação do mandato não depende desse marco acusatório.',
'Identificação profissional não equivale a mandato do cliente.',
'Mandato não elimina a ressalva sobre diligências em curso protegidas.'
]);
add(27,'Lei 8.906/1994, art. 7º, XIV','Questão repetia a negativa genérica de sigilo; distinguir autos não sigilosos sem procuração.',
'Advogado solicita exame e cópias de inquérito não sigiloso já concluído, sem outra proteção impeditiva. A unidade recusa porque não há procuração nem investigação em andamento. Pelo inciso XIV:',[
'o direito de exame abrange investigação finda ou em andamento, mesmo sem procuração no recorte não sigiloso.',
'o encerramento impede exame profissional porque o direito do inciso XIV só protege diligências em curso.',
'a falta de procuração impede o exame mesmo quando os autos não estão sob sigilo.',
'o inciso garante leitura, mas exclui extração de cópias dos elementos documentados em investigação finda.',
'a falta de indiciamento formal impede o exame por advogado sem mandato, mesmo em autos não sigilosos.'
], 'O inciso XIV alcança investigações findas ou em andamento e admite exame sem procuração, observadas as restrições legais. A hipótese afasta sigilo, ao qual se aplica regra própria. Cópias e apontamentos integram o direito, sem anuência geral da vítima para acessar os autos descritos.',[
'O dispositivo também menciona investigações findas.',
'A hipótese não está na exceção de mandato por sigilo.',
'O dispositivo também assegura cópias nas condições legais.',
'Indiciamento não é condição do direito de exame descrito.'
]);
add(28,'CPP, arts. 14, 158 e 184','Diligência motivada repetia 16; destacar exceção do exame de corpo de delito.',
'Investigado requer exame de corpo de delito em infração que deixou vestígios preservados e examináveis. A autoridade indefere só porque já possui confissão e invoca liberdade de negar perícias desnecessárias. Na combinação dos dispositivos:',[
'o exame não pode ser dispensado por esse fundamento, pois corpo de delito é ressalvado e a confissão não o substitui.',
'a confissão torna o exame faculdade livre da autoridade, aplicando-se sem ressalva a regra de perícia desnecessária.',
'o requerimento é inválido porque exame de corpo de delito só pode ser pedido pelo ofendido.',
'o exame é facultativo quando requerido pela defesa, embora fosse obrigatório se pedido pelo Ministério Público nas mesmas condições.',
'a autoridade pode substituir a análise dos vestígios por avaliação da sinceridade do investigado que confessou.'
], 'O art. 184 ressalva o exame de corpo de delito ao permitir negar perícias desnecessárias. O art. 158 o exige em infração com vestígios e afasta substituição pela confissão. O caso fixa possibilidade do exame, não desaparecimento dos vestígios que exigiria outra análise.',[
'A ressalva legal impede a generalização proposta.',
'O investigado pode requerer diligências no art. 14.',
'A origem defensiva do pedido não retira a indispensabilidade legal.',
'Sinceridade não equivale ao exame dos vestígios.'
]);
add(29,'Lei 12.830/2013, art. 2º, § 6º; estrutura acusatória','Indiciamento repetia a definição da 17; aplicar reserva de atribuição ante ordem judicial.',
'Juiz ordena ao delegado que indicie pessoa determinada, pretendendo substituir a análise técnico-jurídica policial por sua própria conclusão. Não se trata de controle da legalidade de ato já praticado. Quanto ao indiciamento:',[
'a atribuição privativa do delegado não se substitui por essa ordem judicial de produção do ato.',
'a ordem torna desnecessária a análise do delegado porque o juiz assume a posição de autoridade policial.',
'o juiz pode produzi-lo por ofício próprio e atribuí-lo ao delegado sem manifestação deste.',
'a atribuição privativa apenas exige assinatura do delegado, dispensada fundamentação se houver ordem.',
'o indiciamento judicial assim ordenado equivale ao recebimento antecipado da denúncia.'
], 'A Lei 12.830 reserva ao delegado o indiciamento fundamentado. Controle jurisdicional de legalidade não se confunde com substituir a conclusão policial e determinar o ato. Tampouco se trata de decisão acusatória ou de recebimento da denúncia, que possuem pressupostos e competências próprios.',[
'O juiz não assume a função policial pelo comando.',
'Ofício judicial não substitui a autoria legal do ato.',
'Assinatura formal não supre análise técnico-jurídica própria.',
'Indiciamento e recebimento da denúncia são atos diferentes.'
]);
add(30,'CF, art. 5º, LXIII; Lei 8.906/1994, art. 7º, III','Incomunicabilidade tratada por síntese vaga; aplicar comunicação reservada sem procuração.',
'Advogado dirige-se à unidade para comunicar-se pessoal e reservadamente com cliente preso. A autoridade exige procuração e permite conversa apenas audível aos responsáveis pela investigação, alegando incomunicabilidade. No direito profissional pertinente:',[
'a comunicação pessoal e reservada com o cliente preso é assegurada mesmo sem procuração, observadas as condições legais.',
'a falta de procuração retira o direito de comunicação, aplicando-se a regra de exame de autos sigilosos ao encontro com o preso.',
'o sigilo investigativo transforma a conversa com o defensor em oitiva policial sujeita a registro integral obrigatório.',
'a falta de relatório final autoriza comunicação acompanhada por investigadores, em substituição à reserva da conversa.',
'a comunicação reservada depende de indiciamento formal porque antes dele não existiria defesa da investigação.'
], 'O art. 7º, III, assegura comunicação pessoal e reservada com cliente preso mesmo sem procuração, inclusive diante da antiga alegação de incomunicabilidade. Esse direito não se confunde com a regra de mandato para examinar autos sigilosos nem permite suprimir a assistência constitucional ao preso.',[
'Comunicação reservada e exame de autos possuem regras distintas.',
'O encontro de defesa não se converte em interrogatório policial.',
'A assistência não depende da conclusão do inquérito.',
'Assistência não depende de prévio indiciamento.'
]);
add(32,'CPP, arts. 5º, I, e 17','Oficialidade confundida com disponibilidade; separar início de ofício e arquivamento.',
'Em ação pública incondicionada, delegado instaura investigação de ofício. Depois conclui não haver elementos e afirma que o poder de iniciar lhe permite também arquivar unilateralmente. A consequência invocada:',[
'não decorre da iniciativa de ofício, pois a autoridade policial não pode mandar arquivar o inquérito.',
'decorre da oficialidade, que reúne no mesmo órgão instauração e decisão final de arquivamento.',
'depende apenas de ouvir informalmente o investigado, cuja concordância cria a competência de arquivar.',
'é correta se a vítima retirar interesse em colaborar, convertendo o procedimento em disponível para a polícia.',
'é correta quando o relatório não recomendar denúncia, pois essa conclusão equivale ao arquivamento ministerial.'
], 'Instaurar de ofício e definir o arquivamento são competências distintas. O art. 17 veda à autoridade policial mandar arquivar autos de inquérito. A avaliação de insuficiência pode constar do relatório e provocar exame pelo órgão competente, sem usurpar a etapa própria de arquivamento.',[
'Oficialidade não concentra todas as funções da persecução.',
'Concordância do investigado não cria competência policial.',
'A vontade da vítima não torna o ato disponível nesse regime.',
'Relatório não equivale à manifestação ministerial de arquivamento.'
]);
add(33,'CPP, arts. 6º e 158; discricionariedade investigativa','Organização de diligências com correta desproporcional; testar limite dos atos legalmente obrigatórios.',
'Delegado prioriza diligências e pretende eliminar exame legalmente indispensável de vestígios disponíveis, apenas para acelerar o cronograma. Não há impossibilidade técnica nem hipótese de substituição cabível. A discricionariedade investigativa:',[
'permite ordenar meios lícitos, mas não dispensa providência que a lei exige nas condições presentes.',
'permite afastar o exame porque a escolha de sequência transforma dever legal em mera preferência técnica.',
'permite negar o exame se a chefia chamar a omissão de priorização, sem enfrentar a exigência normativa.',
'autoriza adiar o exame para depois do perecimento previsível do vestígio por mera conveniência de agenda.',
'impede controle do cronograma ou da omissão porque decisões investigativas não se submetem à lei processual.'
], 'A escolha técnica de sequência e meios funciona dentro da lei. Não é autorização para omitir exame indispensável que possa ser realizado. A questão afasta impossibilidade ou alternativa legal cabível e distingue gestão de diligências de dispensa de garantia ou requisito probatório.',[
'Ordenar diligências não altera a força do dever legal.',
'A denominação administrativa não elimina o dever legal.',
'A gestão da agenda não legitima perder exame indispensável possível.',
'A investigação permanece sujeita à legalidade e ao controle.'
]);
add(34,'CF, art. 5º, LV e LXIII; natureza do inquérito','Inquisitoriedade tratada por eliminações fáceis; distinguir garantia defensiva e contraditório pleno.',
'Durante inquérito, a defesa apresenta documentação pertinente. A autoridade recusa recebê-la apenas porque não há contraditório pleno nessa fase, entendendo que isso impede atuação defensiva. A característica inquisitiva:',[
'não afasta a possibilidade de atuação defensiva nos limites legais nem autoriza recusar elementos pertinentes por esse fundamento.',
'torna juridicamente inexistente a defesa até a denúncia, inclusive para apresentar documentação já disponível.',
'exige tratar documento defensivo como suspeito apenas por ser juntado pelo interessado.',
'obriga a transformar o inquérito em audiência judicial antes de receber a documentação.',
'dispensa verificar elementos contrários à hipótese inicial, pois a fase se destina a produzir exclusivamente acusação.'
], 'A ausência de contraditório pleno não significa ausência de direitos ou de defesa na investigação. Apresentar elementos pertinentes não exige converter o inquérito em processo judicial. A autoridade deve conduzir apuração juridicamente regular, sem seleção automática de fontes apenas pela origem acusatória ou defensiva.',[
'Garantias defensivas não começam somente na denúncia.',
'A origem defensiva não retira por si a pertinência do dado.',
'O recebimento de documento não exige audiência judicial prévia.',
'A investigação não é busca exclusiva de elementos incriminadores.'
]);
add(35,'CPP, arts. 12, 39, § 5º, e 46, § 1º; justa causa','Dispensabilidade com opções caricatas; separar peças suficientes e rito formal.',
'Ministério Público recebe peças lícitas com elementos suficientes para a acusação e deixa de requisitar inquérito formal apenas para reproduzi-las. A defesa alega que só a portaria policial pode criar justa causa. No recorte descrito:',[
'o inquérito pode ser dispensado; a suficiência e licitude dos elementos não dependem dessa repetição formal.',
'a ausência de portaria torna insuficientes os elementos, mesmo que já comprovem os pressupostos da acusação.',
'o inquérito é dispensável porque o Ministério Público pode acusar sem suporte informativo.',
'a dispensa transfere ao juiz a iniciativa de formular a acusação em lugar do Ministério Público.',
'a reprodução formal é necessária para que documentos extrainquérito possam ser conhecidos pela defesa.'
], 'O inquérito não é forma indispensável de obtenção dos elementos de justa causa. Peças lícitas suficientes podem permitir acusação sem repetição por procedimento policial. Dispensar o rito não dispensa suporte informativo, acesso defensivo ou respeito à titularidade acusatória.',[
'A portaria não cria artificialmente a suficiência de dados já obtidos.',
'Dispensabilidade não autoriza acusação sem justa causa.',
'A atribuição do Ministério Público permanece distinta da jurisdicional.',
'O conhecimento defensivo não depende dessa reprodução do material.'
]);
add(37,'Notícia anônima; reserva de jurisdição e justa causa','Questão repetia a etapa preliminar da 4; avaliar corroboração insuficiente para medida invasiva.',
'Após notícia anônima, polícia confirma apenas endereço e profissão do suspeito em registros públicos. Não surgem dados ligados à conduta criminosa, mas a equipe considera a corroboração cadastral suficiente para pedir afastamento de sigilo bancário. O exame deve:',[
'distinguir confirmação de dados neutros e elementos concretos da prática investigada, não presumindo justa causa invasiva da primeira.',
'considerar o endereço confirmado prova suficiente do crime relatado, porque identifica o destinatário da medida.',
'equiparar consulta cadastral a comprovação de autoria e materialidade, dispensando ligação com a conduta.',
'afastar a possibilidade de averiguação preliminar porque a notícia anônima não admite verificação externa.',
'transferir ao suspeito o dever de provar ausência do crime antes de decidir se há fundamento para a medida.'
], 'Notícia anônima pode ensejar averiguações, mas medida invasiva exige base concreta e decisão competente. Confirmar identidade, profissão ou endereço não comprova por si o fato criminoso narrado. O controle não se resume à existência formal de uma diligência, mas à relevância de seu resultado para a hipótese.',[
'Identificação não demonstra a prática do crime.',
'Dados neutros não equivalem a materialidade ou autoria.',
'A verificação preliminar lícita é possível.',
'A suspeita não inverte esse ônus para o destinatário da medida.'
]);
add(38,'CPP, art. 155','Regra de exclusividade com termos eliminatórios; distinguir uso conjunto e apoio apenas aparente.',
'Sentença invoca depoimentos colhidos apenas no inquérito e diz haver apoio judicial porque o réu negou os fatos em juízo. Não aponta outra prova acusatória judicializada, cautelar, antecipada ou não repetível. A simples negativa judicial:',[
'não converte os depoimentos investigativos em prova acusatória judicializada nem sana a fundamentação exclusiva descrita.',
'funciona como confirmação acusatória suficiente, pois o interrogatório ocorreu perante o juiz.',
'transfere ao réu o dever de provar inocência, permitindo condenar pela falta de confissão.',
'torna irrepetíveis os depoimentos policiais, enquadrando-os na ressalva do art. 155.',
'dispensa a análise da fonte de prova se o juiz utilizar a expressão livre convencimento.'
], 'O art. 155 não é satisfeito por referência meramente formal a um ato judicial que não oferece suporte acusatório. Negar o fato não judicializa declarações de terceiros nem inverte a presunção de inocência. O comando afasta as ressalvas e outros elementos que demandariam exame distinto.',[
'O local do interrogatório não atribui à negativa esse conteúdo confirmatório.',
'O réu não assume o dever de provar inocência por não confessar.',
'A negativa não altera a repetibilidade da fonte testemunhal.',
'Livre apreciação não elimina a vedação legal.'
]);
add(40,'CPP, arts. 4º e 158; Lei 12.830/2013, art. 2º, § 6º','Materialidade e autoria enunciadas de modo moral; separar identificação de objeto e vínculo pessoal.',
'Perícia confirma a ocorrência de infração, mas não vincula nenhum suspeito ao fato. A autoridade afirma que materialidade comprovada basta para indiciar a pessoa inicialmente apontada, sem outra conexão individual. A conclusão:',[
'confunde prova da ocorrência com elementos de autoria necessários à análise individual de indiciamento.',
'está correta porque a confirmação do fato transforma o primeiro nome informado em autor provável por força de lei.',
'está correta se a pessoa negar participação, pois a negativa substitui o elemento de vinculação.',
'é incorreta porque exame material só pode ocorrer depois de autoria definitivamente julgada.',
'está correta porque o laudo precisa concluir sobre culpa jurídica para ter validade pericial.'
], 'Materialidade e autoria são dimensões distintas. A perícia pode demonstrar a infração sem indicar quem a praticou. Indiciamento exige análise técnico-jurídica de autoria, materialidade e circunstâncias; não se atribui culpa pela ordem em que nomes surgiram na notícia.',[
'A lei não cria essa presunção a partir do primeiro nome.',
'A negativa não prova vinculação causal ou autoria.',
'O exame não depende de prévio julgamento da autoria.',
'O laudo não precisa declarar culpa jurídica para ser válido.'
]);
add(42,'CPP, art. 10, § 1º; atribuições da polícia e do Ministério Público','Relatório repetia objetividade da 218; examinar ausência de vinculação ministerial à conclusão.',
'Relatório policial conclui pela insuficiência dos elementos para acusar. O Ministério Público, analisando o mesmo conjunto lícito, identifica suporte suficiente e oferece denúncia fundamentada. A divergência de avaliação, por si:',[
'não impede a atuação acusatória, pois a conclusão do relatório não vincula a formação da opinião do Ministério Público.',
'impede a denúncia, porque relatório de insuficiência tem força de arquivamento definitivo.',
'exige que o Ministério Público obtenha autorização do delegado para divergir da conclusão policial.',
'exige devolver automaticamente o inquérito para que o delegado altere o relatório, como requisito formal da denúncia.',
'exige revisão ministerial apenas pela divergência com o delegado, mesmo sem manifestação de arquivamento a revisar.'
], 'O relatório registra a apuração e sua avaliação técnico-jurídica, mas não substitui a decisão do órgão acusador. Divergir não dispensa justa causa ou fundamentação. O caso delimita suporte considerado suficiente e não atribui à opinião policial efeito de sentença ou arquivamento por competência própria.',[
'O relatório não é arquivamento definitivo.',
'A titularidade acusatória não depende dessa autorização.',
'A opinião do delegado não precisa ser alterada para permitir a acusação.',
'A divergência não cria por si uma manifestação de arquivamento.'
]);
add(43,'CF, art. 129, VII e VIII; CPP, art. 13, II','Requisição apenas repetida da 6; distinguir controle externo e subordinação hierárquica.',
'Ministério Público requisita diligência legalmente cabível em investigação. O delegado a cumpre, mas registra que a requisição não torna o membro do MP seu superior hierárquico administrativo. A afirmação:',[
'é compatível com a distinção entre requisição e controle externo, de um lado, e hierarquia administrativa, de outro.',
'é incorreta porque cumprir requisição transfere a chefia funcional da polícia ao membro requisitante.',
'é correta porque a falta de hierarquia torna juridicamente irrelevante a requisição lícita recebida.',
'é incorreta porque o controle externo elimina a responsabilidade técnica da autoridade que executa as diligências.',
'é correta porque cada diligência requisitada passa a ser ato judicial, e não atividade investigativa.'
], 'O Ministério Público possui atribuições constitucionais de controle externo e de requisição de diligências. Isso não constitui hierarquia administrativa sobre o delegado, nem transforma requisição legal em sugestão sem relevância. A execução mantém as responsabilidades e competências próprias da investigação.',[
'A requisição não transfere a chefia administrativa.',
'Ausência de hierarquia não dispensa cumprir ato legal cabível.',
'As responsabilidades próprias da condução não desaparecem.',
'Requisição ministerial não judicializa a natureza da diligência.'
]);
add(44,'CPP, art. 5º, II e § 1º','Requerimento apenas definido; distinguir informação possível e identificação ainda desconhecida.',
'Ofendido requer investigação de ação pública, narra circunstâncias concretas, mas não consegue identificar o autor nem indicar testemunhas ainda desconhecidas. A unidade recusa por considerar esses dados requisitos inflexíveis do requerimento. O § 1º:',[
'prevê os dados enumerados sempre que possível, sem tornar desconhecimento justificado de autor ou testemunhas impedimento formal absoluto.',
'exige nome completo do autor como condição de investigar, mesmo que os fatos sejam concretamente descritos.',
'exige rol de testemunhas para que documentos ou vestígios possam servir à apuração.',
'converte o requerimento em queixa rejeitada quando o ofendido não individualiza previamente o investigado.',
'dispensa a narração do fato se o ofendido indicar pessoa de sua preferência como suspeita.'
], 'O art. 5º, § 1º, usa a cláusula sempre que possível para as informações do requerimento. A investigação existe também para esclarecer autoria e localizar fontes. Isso não elimina necessidade de base concreta sobre o fato, nem transforma o pedido em denúncia ou queixa.',[
'Autoria desconhecida não impede por si apurar fato concreto.',
'A lei não impõe testemunhas como fonte indispensável em cada caso.',
'Requerimento de investigação não se confunde com queixa.',
'Escolher nome não substitui a descrição do fato e sua base.'
]);
add(45,'STF, Tema 977 (ARE 1042075); CF, art. 5º, X e XII','Reserva de jurisdição enunciada de modo vago; delimitar aparelho apreendido sem autorização de exame de conteúdo.',
'Polícia apreende regularmente telefone em flagrante. Sem consentimento válido, autorização judicial de acesso ou situação excepcional reconhecida, pretende examinar conversas privadas armazenadas apenas pela gravidade do fato. A apreensão física:',[
'não basta, nesse recorte, para autorizar a devassa do conteúdo privado, que exige observância do fundamento e da autorização pertinentes.',
'equivale a consentimento do proprietário para examinar conversas, dispensando análise do direito atingido.',
'autoriza acesso porque dado armazenado perde proteção ao ser separado da pessoa que portava o aparelho.',
'substitui a fundamentação judicial pela descrição do tipo penal, suficiente para legitimar o exame do conteúdo.',
'impede até a preservação técnica lícita do objeto, exigindo devolução antes de buscar autorização de acesso.'
], 'Custódia material do aparelho e acesso ao conteúdo protegido são interferências distintas. A questão afasta consentimento válido, autorização e exceção aplicável. Gravidade abstrata ou apreensão em flagrante não equivalem, por si, a autorização irrestrita para examinar comunicações privadas armazenadas.',[
'Apreensão não é manifestação válida de consentimento.',
'A proteção não desaparece com a custódia física.',
'Nomear o delito não substitui os pressupostos da medida.',
'Preservação lícita não se confunde com devassa de conteúdo.'
]);
add(46,'CPP, arts. 3º-A e 3º-B, VII; estrutura acusatória','Vedação de iniciativa descrita por alternativas absurdas; distinguir decisão provocada de substituição acusatória.',
'Na investigação, parte requer produção antecipada de prova urgente e não repetível. O juiz analisa o requerimento nas condições legais, sem criar plano investigativo ou substituir o órgão acusador. A estrutura acusatória:',[
'não impede o exercício dessa função judicial provocada, distinta de assumir iniciativa de investigação.',
'proíbe decidir sobre prova antecipada durante a investigação, mesmo a requerimento de parte e com urgência demonstrada.',
'obriga o juiz a produzir pessoalmente os elementos de acusação antes de decidir o requerimento.',
'converte a decisão sobre o requerimento em oferecimento de denúncia pelo próprio juiz.',
'exige que o juiz deixe de controlar os pressupostos porque a prova foi solicitada por uma parte.'
], 'O modelo acusatório veda iniciativa judicial investigativa e substituição probatória da acusação, mas preserva competências jurisdicionais de controle e decisão. O art. 3º-B, VII, prevê decisão sobre pedido de produção antecipada de prova urgente e não repetível. Provocação não dispensa verificar os requisitos legais.',[
'A lei prevê a competência para decidir o pedido nas condições próprias.',
'Decidir requerimento não é assumir produção acusatória pessoal.',
'A decisão probatória não equivale à formulação da acusação.',
'O juiz mantém o dever de examinar os pressupostos.'
]);
add(47,'CPP, art. 3º-C, conforme STF nas ADIs 6298, 6299, 6300 e 6305','Juiz das garantias cobrado genericamente; aplicar termo final conforme decisão constitucional.',
'Em hipótese sujeita ao modelo do juiz das garantias, a denúncia já foi oferecida e ainda não recebida. Discute-se a competência na transição entre os juízos, sem regra excepcional da causa. Conforme a interpretação do STF:',[
'a competência do juiz das garantias cessa com o oferecimento, não ficando prorrogada até o recebimento da denúncia.',
'a competência investigativa se mantém até o trânsito em julgado porque a denúncia ainda não foi recebida.',
'o recebimento permanece como marco final, por prevalecer sem ajuste a literalidade originária do art. 3º-C.',
'o juiz das garantias passa a exercer a acusação até que o juiz da instrução aceite a denúncia.',
'a distribuição de competência pode ser escolhida pelo acusado mediante simples petição depois do oferecimento.'
], 'No julgamento das ADIs, o STF estabeleceu o oferecimento da denúncia ou queixa como termo final da competência do juiz das garantias. A redação legal originária deve ser lida com essa decisão, sem confundir oferecer e receber. O caso pressupõe incidência do modelo e afasta exceções de competência.',[
'Não há permanência até o trânsito em julgado.',
'O julgamento constitucional ajustou o marco da literalidade.',
'O juiz não assume a função acusatória nessa transição.',
'A competência não fica à escolha unilateral do acusado.'
]);
add(48,'CPP, art. 28, conforme STF nas ADIs 6298, 6299, 6300 e 6305','Faltava distinguir interpretação conforme e fluxo literal; aplicar revisão judicial limitada.',
'Ministério Público se manifesta pelo arquivamento e submete a manifestação ao juiz competente. O juiz identifica patente ilegalidade no ato. Conforme a interpretação do STF sobre o art. 28, pode:',[
'submeter a matéria à revisão da instância competente do Ministério Público, sem assumir a titularidade da acusação.',
'oferecer denúncia em substituição ao promotor, usando a ilegalidade como delegação de função acusatória.',
'ordenar condenação com base na investigação, dispensando o exame da instância ministerial.',
'determinar que a autoridade policial homologue o arquivamento, porque ela passa a revisar a atuação ministerial.',
'ignorar a ilegalidade porque a decisão constitucional exclui atuação judicial sobre o arquivamento.'
], 'O STF assentou submissão da manifestação ministerial ao juiz e admitiu que a autoridade judicial provoque revisão ministerial diante de patente ilegalidade ou teratologia. Isso não autoriza o juiz a acusar ou condenar, nem dá ao delegado competência para homologar arquivamento.',[
'Revisão ministerial não transforma o juiz em acusador.',
'Não há atalho para condenação pela investigação.',
'A polícia não é a instância revisora do Ministério Público.',
'O julgamento preservou esse controle judicial delimitado.'
]);
add(50,'CPP, art. 20, parágrafo único','Síntese moral repetia vários itens; aplicar proteção em atestado de antecedentes.',
'Para fornecer atestado de antecedentes solicitado ao órgão policial, o setor pretende incluir anotação de instauração de inquérito ainda sem outro desfecho penal. No recorte do art. 20, parágrafo único:',[
'a autoridade policial não pode mencionar a anotação referente à instauração do inquérito no atestado solicitado.',
'a instauração deve ser incluída porque inquérito equivale a antecedente condenatório para esse documento.',
'a anotação pode constar se o inquérito estiver relatado, pois a vedação alcançaria apenas a investigação em andamento.',
'a anotação pode constar se já houver indiciamento formal, porque ele afastaria a vedação específica à instauração.',
'o setor pode escolher divulgar a instauração pela gravidade abstrata, sem observar a regra específica.'
], 'O parágrafo único do art. 20 veda mencionar, nos atestados de antecedentes solicitados à autoridade policial, anotações referentes à instauração de inquérito contra o requerente. A regra específica não transforma a investigação em condenação nem depende de confissão para proteger a situação do investigado.',[
'Instauração não equivale a condenação.',
'O relato final não autoriza mencionar a instauração por esse fundamento.',
'Indiciamento não afasta a proteção específica do atestado.',
'Gravidade abstrata não afasta o dispositivo.'
]);
add(52,'CPP, arts. 158 e 167','Confissão com vestígios disponíveis repetia a 28; aplicar desaparecimento e fonte testemunhal.',
'Vestígios desapareceram antes do exame, tornando-o impossível. Há testemunhas que observaram os sinais materiais e o acusado confessa. A autoridade quer usar só a confissão como substituto legal do exame. A combinação dos artigos permite:',[
'considerar a via testemunhal supletiva quando cabível, sem equiparar a confissão ao exame de corpo de delito.',
'tratar a confissão como exame indireto por ela ser detalhada, dispensando examinar a fonte testemunhal disponível.',
'impedir a demonstração do fato por testemunhas porque a falta do exame elimina a hipótese do art. 167.',
'presumir materialidade pela mera abertura do inquérito, independentemente das fontes existentes.',
'exigir que as testemunhas se tornem peritos oficiais para que possam relatar os vestígios que observaram.'
], 'O art. 158 afasta substituição pela confissão. O art. 167 admite suprimento testemunhal quando o exame é impossível pelo desaparecimento dos vestígios. Essa via não se confunde com transformar relato do acusado em laudo, e sua suficiência depende de apreciação dos elementos concretos.',[
'Confissão detalhada não se torna exame indireto por esse motivo.',
'O art. 167 prevê justamente a hipótese supletiva indicada.',
'A instauração não prova a materialidade.',
'Testemunhar fatos observados não exige investidura pericial.'
]);
add(54,'CPP, art. 158, parágrafo único, II','Prioridade respondida por exclusões evidentes; aplicar grupo vulnerável fora de violência doméstica.',
'Pessoa idosa sofre violência fora do ambiente familiar. A unidade recusa prioridade do exame de corpo de delito porque entende que ela só existe em violência doméstica contra mulher. Pela regra legal:',[
'a violência contra pessoa idosa também recebe prioridade, sem depender do enquadramento doméstico descrito para a outra hipótese.',
'a prioridade de idoso depende de ser também mulher vítima de violência doméstica.',
'a idade só pode ser considerada depois do laudo, não na organização da prioridade do exame.',
'a prioridade elimina a exigência de exame, substituindo-o por declaração da vítima idosa.',
'o fato de ocorrer fora do ambiente familiar transfere a prioridade para o investigado.'
], 'O parágrafo único prevê hipóteses distintas: violência doméstica e familiar contra mulher e violência contra criança, adolescente, idoso ou pessoa com deficiência. Não exige combinar esses grupos com a condição doméstica. Prioridade de realização não significa dispensa da perícia.',[
'As hipóteses não precisam estar cumuladas.',
'A prioridade diz respeito à realização do exame.',
'Preferência de atendimento não substitui a prova técnica.',
'Local do fato não produz essa transferência de prioridade.'
]);
add(55,'CPP, art. 159, caput e § 1º','Perito oficial identificado entre funções distantes; distinguir número de oficiais e não oficiais.',
'Perícia é realizada por um perito oficial com diploma de curso superior, competente para o exame. A defesa a considera inválida apenas por não haver dois signatários, invocando a regra de ausência de perito oficial. Na disciplina atual:',[
'a exigência de duas pessoas na falta de oficial não invalida, por esse motivo, a perícia realizada por um perito oficial habilitado.',
'a dupla exigida para não oficiais também é condição de validade de cada perícia oficial.',
'o único oficial precisa ser escolhido de comum acordo pelas partes, sem o que a perícia deve ser refeita por dois não oficiais.',
'o número deve ser escolhido pela parte interessada, que pode impor dupla de examinadores como condição de oficialidade.',
'a validade exige compromisso especial do oficial em cada exame, aplicando-lhe a regra de compromisso dos não oficiais.'
], 'O caput admite perícia por perito oficial portador de diploma superior. O § 1º exige duas pessoas idôneas qualificadas quando faltar perito oficial. São regimes diferentes; o número de não oficiais não é automaticamente transportado à perícia oficial regularmente realizada.',[
'A regra do § 1º pressupõe ausência de perito oficial.',
'A lei não exige essa escolha consensual do oficial.',
'O requisito não fica à escolha unilateral da parte.',
'A regra de compromisso dos não oficiais não constitui essa condição para cada exame oficial.'
]);
add(56,'CPP, art. 159, § 1º','Resposta antiga omitia habilitação técnica relacionada; separar diploma e aptidão.',
'Na falta de perito oficial, são chamadas duas pessoas idôneas com diploma superior, mas sem habilitação técnica relacionada à natureza do exame. A autoridade considera suficientes a idoneidade e os diplomas. Pelo § 1º:',[
'também se exige habilitação técnica relacionada ao exame; a preferência pela área do diploma não elimina esse requisito.',
'o diploma superior torna irrelevante a habilitação técnica, que seria requisito restrito ao perito oficial.',
'a ausência de habilitação é suprida pela concordância do investigado, sem outra verificação.',
'a habilitação só precisa existir em uma testemunha que acompanhe o exame, não nos nomeados.',
'o requisito de relação técnica transforma a preferência pela área específica em exigência de curso superior idêntico em cada caso.'
], 'O § 1º exige duas pessoas idôneas, diplomadas em curso superior, preferencialmente na área específica, dentre as que tenham habilitação técnica relacionada à natureza do exame. A preferência sobre o diploma não torna facultativa a aptidão técnica nem obriga identidade rígida de título em cada situação.',[
'O texto exige relação técnica também para os não oficiais.',
'Concordância não substitui qualificação legal.',
'A aptidão é dos examinadores nomeados, não de terceira testemunha.',
'Preferência de área e habilitação relacionada não são critérios idênticos.'
]);
add(59,'CPP, art. 159, § 4º','Assistência técnica respondida por função caricata; distinguir admissão e início legal da atuação.',
'Juiz admite assistente técnico indicado pela defesa enquanto os peritos oficiais ainda realizam os exames e não concluíram o laudo. O assistente afirma que a admissão, por si, antecipa a atuação prevista no § 4º. Na disciplina desse dispositivo:',[
'a atuação também pressupõe conclusão dos exames e elaboração do laudo oficial, não bastando isoladamente a admissão.',
'a admissão transfere ao assistente a direção dos exames oficiais ainda em execução.',
'a conclusão do laudo torna desnecessária a admissão judicial, substituída pela indicação privada.',
'a admissão equipara assistente a perito oficial e permite que ele assine em lugar deste.',
'o início da atuação depende da concordância da parte contrária, em substituição aos marcos legais.'
], 'O § 4º relaciona atuação à admissão pelo juiz e à conclusão dos exames e elaboração do laudo pelos peritos oficiais. Esses marcos não se confundem com substituição do oficial ou direção privada da perícia. O enunciado se limita à atuação regida por esse dispositivo.',[
'Admissão não desloca a direção da perícia oficial.',
'Indicação e admissão não são marcos intercambiáveis.',
'Assistente não adquire investidura de perito oficial.',
'Anuência adversa não substitui o regime legal.'
]);
add(60,'CPP, art. 160, parágrafo único','Prazo com alternativas numericamente distantes; aplicar prorrogação excepcional requerida.',
'Peritos preveem que o laudo não ficará pronto no prazo legal de dez dias por complexidade excepcional demonstrada. A autoridade afirma que o prazo impede até requerer prorrogação. No art. 160:',[
'a prorrogação é admitida em casos excepcionais a requerimento dos peritos, sem ser renovação automática por simples atraso.',
'o prazo de dez dias é improrrogável mesmo diante de requerimento e circunstância excepcional.',
'a complexidade altera automaticamente o prazo para sessenta dias, dispensando requerimento.',
'a prorrogação depende de pedido da vítima e não pode ser requerida pelos examinadores.',
'a existência do prazo exige encerrar o laudo sem responder quesitos pendentes, em vez de requerer a extensão legal.'
], 'O parágrafo único admite prorrogação excepcional, a requerimento dos peritos. Prazo ordinário e possibilidade de extensão condicionada devem ser distinguidos. Complexidade não cria prazo fixo alternativo automático nem autoriza entregar conclusão incompleta como forma de evitar a providência legal.',[
'O dispositivo prevê a possibilidade de prorrogação.',
'Não há a extensão automática sugerida.',
'Os próprios peritos são legitimados ao requerimento.',
'Prazo não justifica abandonar respostas tecnicamente necessárias.'
]);
add(63,'CPP, art. 181, caput e parágrafo único','Nova perícia com distratores alheios; separar esclarecimento e novo exame.',
'Na instrução, laudo apresenta contradição em ponto relevante. A defesa requer esclarecimento, e o juiz avalia nova perícia se a dúvida persistir. O art. 181:',[
'prevê suprir falhas, complementar ou esclarecer o laudo e também permite novo exame quando o julgador o entender conveniente.',
'exige novo exame imediato e impede esclarecer o laudo anterior, ainda que a dúvida possa ser tecnicamente suprida.',
'exige que novo exame seja feito pelos mesmos peritos, vedando sua realização por outros examinadores.',
'torna o primeiro laudo imutável após juntado, reservando esclarecimentos à fase investigativa.',
'condiciona novo exame à concordância das duas partes, sem a qual o juiz não pode determiná-lo.'
], 'O art. 181 disciplina correção de formalidades, omissões, obscuridades e contradições e admite novo exame de ofício ou a requerimento. Esclarecer não equivale a substituir conhecimento técnico por preferência do juiz. A hipótese está na instrução e trata de controle de dúvida relevante.',[
'A lei oferece também a via de saneamento e esclarecimento.',
'O parágrafo único admite novo exame por outros peritos.',
'A juntada não torna o laudo imune a complementação.',
'A lei admite a determinação de ofício, sem essa concordância cumulativa.'
]);
add(64,'CPP, art. 158-A, caput','Definição abstrata com alternativas de outros assuntos; aplicar alcance temporal do histórico.',
'Laudo registra análise e armazenamento, mas o protocolo deixa de rastrear a posse do vestígio entre seu reconhecimento e a chegada ao laboratório. O responsável considera suficiente documentar a fase interna do instituto. A definição legal:',[
'abrange a história cronológica desde o reconhecimento até o descarte, não apenas a permanência no laboratório.',
'inicia o rastreio com a assinatura do laudo, tornando dispensáveis as etapas anteriores.',
'equipara o armazenamento final ao histórico completo de posse e manuseio do vestígio.',
'limita a documentação à pessoa que realiza a análise, excluindo os responsáveis pelas transferências.',
'transforma a conclusão técnica em substituto legal dos registros de circulação do material.'
], 'A cadeia de custódia documenta história cronológica para rastrear posse e manuseio do vestígio desde reconhecimento até descarte. Registro laboratorial não substitui etapas anteriores. A identificação da falha não é, por si, decisão automática sobre nulidade ou suficiência probatória, que exigiriam exame próprio.',[
'O reconhecimento antecede o laudo como marco do rastreio.',
'Armazenamento é uma etapa, não o histórico inteiro.',
'Transferências também integram a rastreabilidade.',
'Conclusão analítica não reconstrói registros ausentes por mera afirmação.'
]);
add(65,'CPP, art. 158-A, § 1º','Início da cadeia apenas identificado; aplicar vestígio fora de local inicialmente conhecido.',
'Em procedimento pericial, identifica-se material relacionado à possível infração antes de formalizar inquérito e sem um local de crime previamente delimitado. O setor adia o início da cadeia de custódia até a portaria policial. A exigência:',[
'não procede, pois a detecção do vestígio no procedimento pericial pode marcar o início sem depender dessa portaria.',
'procede porque sem portaria não pode haver preservação formal de objeto com interesse probatório.',
'procede porque a cadeia só nasce em local físico de crime já reconhecido pela polícia.',
'não procede porque a cadeia somente começa depois da conclusão do laudo, e não da portaria.',
'procede se o material ainda não tiver sido recolhido, pois detecção não participa do marco legal.'
], 'O § 1º prevê início com preservação do local ou com procedimentos policiais ou periciais que detectem a existência de vestígio. Não se exige portaria como condição de proteção nem local previamente identificado em cada caso. Detectar e reconhecer relevância já impõem atenção à preservação e documentação.',[
'O dever não depende da instauração formal indicada.',
'A lei contempla outras situações de detecção.',
'O início não aguarda o término da perícia.',
'A detecção está no próprio texto do dispositivo.'
]);
add(67,'CPP, art. 158-A, § 3º','Conceito de vestígio com DNA como pista; distinguir latência e recolhimento.',
'Elemento material latente, ainda não recolhido, é constatado no local e relacionado à infração. A equipe afirma que só se tornará vestígio depois de coletado e visível a olho nu. Pela definição legal:',[
'latência e ausência de recolhimento ainda não afastam o conceito, que alcança material constatado e relacionado à infração.',
'a coleta é condição para a existência jurídica do vestígio, ainda que ele já esteja constatado.',
'a visibilidade direta é indispensável, pois material latente é apenas hipótese sem proteção de custódia.',
'a relação com a infração é dispensada depois de localizar material, bastando ele pertencer ao imóvel.',
'o conceito depende de apontar previamente o autor, sem o qual o elemento não tem potencial probatório.'
], 'O § 3º abrange objeto ou material bruto, visível ou latente, constatado ou recolhido, relacionado à infração. Não restringe o conceito ao material já coletado ou visível. A pertinência ao fato permanece necessária, sem exigir autoria identificada antes da proteção do elemento.',[
'A lei admite material apenas constatado.',
'Latente é categoria expressamente contemplada.',
'A relação com a infração não se torna dispensável.',
'Reconhecimento de vestígio não depende de autoria já resolvida.'
]);
add(68,'CPP, art. 158-B, I; distinção de reconhecimento de pessoas','Reconhecimento definido por sinônimo; afastar confusão com identificação pessoal.',
'Agente distingue fragmento como de potencial interesse pericial e registra o reconhecimento da etapa de custódia. A defesa afirma que a expressão só pode designar identificação de suspeito por testemunha. No art. 158-B:',[
'o reconhecimento refere-se à seleção de elemento potencialmente relevante para prova pericial, figura distinta do reconhecimento de pessoas.',
'o uso da palavra obriga aplicar ao fragmento o mesmo procedimento de apresentação de pessoas à testemunha.',
'o reconhecimento do fragmento prova sua origem e autoria definitivamente, encerrando a necessidade de análise.',
'a etapa somente pode ocorrer depois do processamento laboratorial, quando já se conhece o resultado.',
'o reconhecimento retira o elemento da cadeia e permite dispensar a preservação até a coleta.'
], 'A palavra possui usos jurídicos diferentes. No art. 158-B, I, designa distinguir elemento de potencial interesse para prova pericial. Não é identificação de pessoa, conclusão de autoria ou análise laboratorial concluída. Reconhecer relevância exige preservar, não liberar o material de proteção.',[
'Identificação de pessoa e reconhecimento de vestígio são figuras distintas.',
'Potencial interesse não resolve origem ou autoria.',
'A identificação de interesse antecede o processamento.',
'A etapa não elimina o dever de preservação.'
]);
add(69,'CPP, art. 158-B, II','Isolamento com distratores punitivos; aplicar ambiente mediato relacionado.',
'Equipe protege a área imediata de exame, mas deixa sem isolamento trecho adjacente comprovadamente relacionado à trajetória dos vestígios. Alega que a lei limita proteção ao ponto exato do fato. O isolamento legal:',[
'deve considerar ambientes imediato, mediato e relacionados aos vestígios, não se restringindo ao ponto de exame.',
'deve excluir o trecho adjacente porque relação com vestígios só importa depois do processamento.',
'pode ser substituído pela coleta rápida, que elimina a necessidade de preservar o contexto ambiental.',
'fica limitado à área escolhida inicialmente, mesmo quando surgem elementos concretos de relação com outra.',
'atinge o ambiente mediato apenas se o suspeito reconhecer a relevância de cada ponto a proteger.'
], 'O inciso II visa evitar alteração do estado das coisas e abrange ambiente imediato, mediato e relacionado aos vestígios. O comando fixa relação concreta do trecho, sem autorizar isolamento ilimitado. Delimitar proteção exige considerar os dados técnicos, não congelar uma primeira escolha ou depender do suspeito.',[
'A relação ambiental pode exigir proteção antes da análise.',
'Coletar não substitui integralmente preservação do contexto.',
'Novos dados relevantes podem exigir ajustar a delimitação.',
'A proteção não depende da anuência do investigado.'
]);
add(70,'CPP, art. 158-B, III','Fixação descrita frente a alternativas alheias; distinguir ilustração e descrição no laudo.',
'Perito produz fotografias e croqui de vestígio, mas omite no laudo sua descrição detalhada e posição, por considerar as imagens suficientes. Pelo inciso III, esses registros:',[
'podem ilustrar a fixação, mas não dispensam a descrição indispensável no laudo pericial.',
'substituem a descrição porque o uso de imagens elimina o requisito textual previsto para fixação.',
'convertem a fixação em coleta, dispensando distinguir posição e remoção do objeto.',
'permitem descrever apenas o que restou depois do transporte, sem registrar o estado no local.',
'dispensam identificar o vestígio no laudo se o fotógrafo reconhecer informalmente as imagens.'
], 'A fixação descreve detalhadamente o vestígio e sua posição, podendo ser ilustrada por fotos, filmagens ou croqui. O inciso III torna indispensável a descrição no laudo. Boa documentação visual é relevante, mas não autoriza omitir o requisito ou confundir fixar, coletar e transportar.',[
'Ilustração e descrição não são tratadas como substitutos pela lei.',
'Registro contextual não se converte em ato de recolher.',
'O estado originário é informação própria da fixação.',
'Reconhecimento informal não substitui identificação e descrição pericial.'
]);
add(202,'CPP, art. 28, conforme STF nas ADIs 6298, 6299, 6300 e 6305','Fluxo literal e revisão automática eram tratados sem ressalva; separar comunicações e submissão ao juiz.',
'Ao manifestar-se pelo arquivamento, promotor submete a manifestação ao juiz competente e dá ciência à vítima. Pretende dispensar comunicação ao investigado e à autoridade policial porque o caso já chegou ao Judiciário. Conforme o STF:',[
'a submissão ao juiz não substitui as comunicações devidas também ao investigado e à autoridade policial.',
'o encaminhamento judicial torna desnecessária a comunicação policial, preservada apenas a ciência da vítima.',
'a ciência ao investigado depende de pedido prévio de seu defensor, ainda que os dados de contato estejam disponíveis.',
'a publicação de nota à imprensa substitui as comunicações individuais pelo caráter público do arquivamento.',
'a autoridade deve aguardar o fim do prazo de revisão da vítima para só então comunicar os demais destinatários.'
], 'A interpretação conforme ao caput prevê submissão ao juiz e comunicação à vítima, ao investigado e à autoridade policial, com possibilidade de encaminhamento à revisão ministerial na forma indicada pelo julgamento. Não se repete uma regra automática geral de homologação interna para cada arquivamento nem se troca ciência por divulgação à imprensa.',[
'O julgamento não dispensou esse destinatário da comunicação.',
'O dever não depende desse pedido do defensor.',
'Publicidade à imprensa não equivale ao fluxo de comunicações devido.',
'O prazo da vítima não é condição para comunicar os outros destinatários.'
]);
// Refinamento após resolução e comparação com itens próximos: erros processuais concretos.
const refinements = [
[14,1,'produz indício suficiente de autoria por constar de diligência expressamente enumerada no art. 6º, independentemente de ligação específica com o fato.','A previsão da diligência não atribui suficiência probatória automática a seu resultado.'],
[14,2,'autoriza tratar como corroboradas as informações econômicas pela ausência de prova defensiva de outra origem para a dificuldade financeira.','A insuficiência do vínculo não é suprida por inversão do ônus em desfavor do investigado.'],
[21,2,'registrar as testemunhas apenas em expediente separado, vedando sua indicação no relatório conclusivo remetido ao juízo.','O § 2º admite a indicação no próprio relatório.'],
[21,3,'indicar as fontes omitindo a localização conhecida, pois esse dado só pode ser fornecido depois de intimação judicial.','A localização integra expressamente os dados que podem constar da indicação.'],
[21,4,'mencionar essas testemunhas apenas após reabrir formalmente o inquérito, porque o relatório pressupõe encerramento da coleta.','A faculdade legal permite relacionar fontes ainda não ouvidas ao elaborar o relatório.'],
[46,1,'exige que o juiz remeta o requerimento ao delegado para que este autorize previamente a produção judicial antecipada.','A competência jurisdicional provocada não depende dessa autorização policial.'],
[46,2,'permite decidir o pedido apenas após oferecida a denúncia, mesmo com risco concreto de perda anterior da prova.','O inciso VII contempla prova urgente e não repetível na fase de investigação.'],
[47,2,'a competência persiste até a primeira decisão sobre o recebimento, ainda que o oferecimento já tenha ocorrido regularmente.','A tese fixa o oferecimento, não a primeira decisão subsequente, como marco final.'],
[47,3,'a competência persiste para decidir as cautelares pendentes, cessando apenas quando não houver requerimentos investigativos a apreciar.','A pendência de requerimentos não desloca o termo final para sua decisão.'],
[47,4,'o termo final depende da prévia ratificação das cautelares pelo juiz da instrução, que condiciona a transferência de competência.','A ratificação de medidas não é condição para operar o marco fixado pelo STF.'],
[48,1,'anular diretamente a manifestação e determinar o prosseguimento obrigatório da investigação, sem revisão pelo órgão ministerial competente.','O controle descrito provoca revisão ministerial; não transforma o juiz em superior hierárquico do Ministério Público.'],
[48,2,'devolver os autos ao mesmo promotor impondo denúncia, pois a ilegalidade identificada torna dispensável a revisão ministerial.','A discordância judicial qualificada não permite impor denúncia ao membro do Ministério Público.'],
[48,3,'considerar que a revisão depende exclusivamente de pedido da vítima, mesmo diante da patente ilegalidade constatada judicialmente.','O STF reconheceu a possibilidade de provocação judicial nesse recorte qualificado.'],
[54,1,'depende de decisão judicial individual que reconheça cumulação da idade com vulnerabilidade econômica, não bastando a violência narrada.','O dispositivo não condiciona a prioridade do idoso a essa cumulação ou reconhecimento individual.'],
[54,3,'a prioridade incide apenas se a idade já tiver sido confirmada na conclusão pericial, ainda que haja documento civil nos autos.','A prioridade de realização não pode ser adiada para depender da conclusão do próprio exame.'],
[54,4,'a prioridade se limita ao agendamento, podendo a idade ser desconsiderada quando o exame de corpo de delito já tiver sido requisitado.','A lei prioriza a realização do exame, sem essa exclusão por haver requisição anterior.'],
[56,2,'a habilitação pode ser atribuída ao conjunto dos nomeados, bastando que um deles a possua para atender ao requisito de ambos.','A escolha deve recair em pessoas com habilitação técnica relacionada ao exame, não em dupla que a possua só por agregação.'],
[56,3,'a aptidão técnica pode ser aferida apenas depois de entregue o laudo, porque o diploma basta para a seleção dos examinadores.','A habilitação relacionada é requisito para a escolha, não controle postergável para depois do exame.']
];
for(const [n,index,text,reason] of refinements){const r=rows.find(r=>r.n===n);r.options[index]=text;r.reasons[index-1]=reason;}
{
const r=rows.find(r=>r.n===68);
r.stem='Na preservação de local, agente distingue fragmento cuja posição indica possível relação com a infração. Adia o registro na cadeia de custódia porque ainda não conhece sua composição nem pode afirmar que será usado na prova final. Quanto ao reconhecimento do art. 158-B, I:';
r.options=['o potencial interesse para prova pericial já permite reconhecer o elemento, sem exigir composição determinada ou certeza de uso probatório final.','a etapa deve aguardar a conclusão laboratorial sobre a composição, pois antes dela existe apenas hipótese de interesse pericial.','o reconhecimento depende de decisão judicial sobre admissibilidade, ficando a documentação de custódia suspensa até esse controle.','a etapa exige demonstração de correspondência com o instrumento do crime, sendo insuficiente a relevância potencial fundada na posição.','o fragmento só deve ser reconhecido depois da seleção definitiva dos elementos que integrarão o laudo, descartando-se registro dos demais.'];
r.explanation='O reconhecimento é o ato de distinguir elemento como de potencial interesse para a produção da prova pericial. A posição e o contexto podem fundamentar essa seleção antes de análise de composição. Não se exige certeza de vínculo instrumental, admissibilidade judicial prévia ou uso definitivo no laudo para iniciar a documentação pertinente.';
r.reasons=['O inciso trabalha com interesse potencial, anterior à conclusão de composição.','A etapa de reconhecimento não depende de decisão judicial prévia de admissibilidade.','Correspondência com instrumento específico excede o requisito de potencial interesse pericial.','A seleção definitiva para o laudo não é o marco do reconhecimento e não apaga a história do material.'];
}

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Processual_Penal_Ajustes_2026-12-12.json'));
const expected=plan.lots.find(l=>l.lot===1).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-processual-penal').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'processual-penal-ajustes-20261212-l1'},decision:'rewrite_after_individual_reading',finding:r.finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Distribuição não atingida');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12830.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8906.htm',
'https://www.stf.jus.br/arquivo/informativo/documento/informativo1106.htm',
'https://www.stf.jus.br/arquivo/cms/informativoSTF/anexo/Informativo_PDF/Informativo_stf_1106.pdf',
'https://noticias.stf.jus.br/postsnoticias/stf-considera-obrigatoria-implementacao-do-juiz-das-garantias/',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?incidente=5173898&numeroProcesso=1042075&numeroTema=977',
'https://processo.stj.jus.br/docs_internet/informativos/ramosdedireito/informativo_ramos_2014.pdf',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=22%2F04%2F2026&num_registro=202503930140'
];
fs.writeFileSync('dist/assets/processual-penal-ajustes-lote1.js','// Lote 1: 50 revisões por decisão individual.\nexport const processualPenalAjustesLote1 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Processual_Penal_Ajustes_Lote_1_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,audited:50,rewritten:50,method:'Leitura integral dos 50 originais; decisão individual e resolução com referência normativa e justificativas específicas para os quatro distratores. Consulta ao CPP vigente, Estatuto da Advocacia, Lei 12.830 e interpretação constitucional pertinente. Comparação textual com o restante da matéria seguida de leitura dirigida.',sources,scope:'Primeiro lote dos 239 candidatos. Preserva IDs, números, temas e áreas. Inquérito, garantias, arquivamento e prova pericial.',limits:'Lote parcial. Restam 189 candidatos e 61 provisórios, não automaticamente 250 erros. Não certifica dificuldade uniforme ou calibração psicométrica. Publicação exige conferência própria.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
