import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='606998e',temp='dist/assets/.admin-fechamento-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,finding,basis,stem,options,explanation,reasons)=>rows.push({n,finding,basis,stem,options,explanation,reasons});
add(27,'Definição de revogação repetia 162 e 181; testar fato superveniente comprovado na licitação.','Lei 14.133/2021, art. 71, § 2º',
'Após licitação regular, autoridade pretende revogá-la por conveniência. O processo só menciona opinião de gestor que já existia antes do edital, sem demonstrar fato superveniente. Na disciplina do art. 71, a motivação:',[
'deve apontar fato superveniente devidamente comprovado que fundamente a revogação proposta.',
'pode limitar-se à preferência anterior do gestor, pois conveniência exclui requisito factual.',
'deve ser substituída por anulação, porque divergência administrativa prova ilegalidade do edital.',
'pode ser suprida pela discordância do vencedor, tomada como concordância com a retirada.',
'deve indicar inadimplemento contratual, requisito de revogação ainda antes da contratação.'
], 'A revogação licitatória por conveniência exige motivo decorrente de fato superveniente devidamente comprovado. Não basta renomear preferência anterior nem confundir mérito, ilegalidade e inadimplemento contratual. O caso não demonstra o pressuposto específico exigido pelo art. 71.',[
'Conveniência não dispensa o fato superveniente exigido.',
'Divergência não prova vício originário do edital.',
'Discordância não constitui fundamento factual substitutivo.',
'Inadimplemento contratual não é requisito dessa revogação.'
]);
add(28,'Generalização e opção com pista absoluta; aplicar exigência de ausência de prejuízo a terceiro.','Lei 9.784/1999, art. 55',
'Ato tem defeito de competência não exclusiva. A proposta de convalidação identifica prejuízo concreto a terceiro que seria mantido pelo saneamento. O órgão invoca apenas a natureza sanável da competência. Esse argumento:',[
'não basta, pois a convalidação também exige ausência de lesão ao interesse público e prejuízo a terceiros.',
'basta porque defeito de competência não exclusiva elimina a relevância dos demais requisitos.',
'basta se o interessado beneficiado consentir, mesmo sem eliminar o prejuízo ao terceiro.',
'não basta porque competência não exclusiva é vício que só pode ser corrigido judicialmente.',
'basta se o órgão chamar a medida de revogação, preservando os efeitos do ato defeituoso.'
], 'O art. 55 combina defeito sanável com ausência de lesão ao interesse público e de prejuízo a terceiros. A classificação do vício não dispensa os demais pressupostos. O comando fixa prejuízo que seria mantido, impedindo a conclusão proposta.',[
'Sanabilidade não exclui os demais requisitos legais.',
'Consentimento do beneficiário não elimina prejuízo alheio.',
'Não há exclusividade judicial para sanar competência não exclusiva.',
'Renomear a providência não corrige seus pressupostos.'
]);
add(29,'Definição simples repetia 132; aplicar vinculação ao indeferimento sem requisito legal.','Atos vinculados; Lei 9.784/1999, art. 2º',
'Norma exige habilitação técnica para licença vinculada. O requerente não a possui, mas oferece apoio financeiro a projeto público como compensação. Sem previsão legal dessa substituição, a autoridade:',[
'não pode trocar o requisito por vantagem ao projeto, devendo decidir segundo os pressupostos da licença.',
'pode substituir o requisito porque a vinculação obriga a escolher a compensação mais útil.',
'deve deferir sob condição de apoio financeiro, que equivale à habilitação técnica por acordo.',
'pode dispensar o requisito se publicar a oferta, pois publicidade substitui a condição material.',
'deve delegar ao requerente a escolha do requisito que melhor se adapte ao empreendimento.'
], 'Vinculação também impede deferimento quando falta pressuposto legal. Benefício financeiro, acordo ou publicidade não equivalem a habilitação técnica. A atuação deve seguir os requisitos da norma, sem criar compensação substitutiva sem autorização.',[
'Utilidade não altera o requisito vinculante.',
'Acordo não supre habilitação exigida por lei.',
'Publicidade não substitui condição material.',
'O destinatário não escolhe requisitos legais.'
]);
add(30,'Pergunta nominal duplicada da 85; distinguir motivação e motivo.','Lei 9.784/1999, art. 50',
'Ato apresenta fundamentação extensa e clara, mas o fato determinante nela descrito é comprovadamente inexistente. A defesa alega que a redação detalhada elimina esse defeito. A avaliação correta é:',[
'a exposição formal das razões não sana a inexistência do pressuposto fático invocado como motivo.',
'a fundamentação extensa torna verdadeiro o fato indicado, afastando a necessidade de verificação.',
'o defeito deve ser tratado apenas como falta de publicação, pois motivos são o texto escrito.',
'a existência do motivo pode ser substituída pela assinatura da autoridade competente.',
'o ato passa a ser vinculado pela extensão do texto, eliminando controle dos fatos descritos.'
], 'Motivo é o pressuposto de fato e de direito; motivação é sua exposição. Uma motivação formalmente desenvolvida pode revelar motivo falso. Clareza, extensão e assinatura não substituem a correspondência entre a realidade e a razão determinante da decisão.',[
'Extensão textual não prova a existência do fato.',
'Publicidade e pressuposto fático são questões distintas.',
'Competência não substitui a veracidade do motivo.',
'Tamanho do texto não altera a natureza do ato.'
]);
add(31,'Distratores de outros Poderes facilitavam a resposta; aplicar dever de representação contra ordem ilegal.','Lei 8.112/1990, art. 116, IV e XII',
'Servidor federal recebe ordem manifestamente ilegal. A chefia invoca hierarquia para exigir cumprimento e proibir representação sobre o fato. Pelo regime funcional, cabe ao servidor:',[
'não cumprir a ordem manifestamente ilegal e representar na forma legal contra a ilegalidade.',
'cumprir a ordem e renunciar à representação porque a hierarquia concentra responsabilidade na chefia.',
'cumprir a ordem se for escrita, pois a documentação elimina seu caráter manifestamente ilegal.',
'tratar a ordem como lei individual, vinculante até sua revogação pelo mesmo superior.',
'aguardar autorização do autor da ordem para representar à autoridade competente.'
], 'O dever de cumprir ordens superiores ressalva as manifestamente ilegais. O estatuto também prevê representação contra ilegalidade, omissão ou abuso. Hierarquia não transforma ordem ilícita em norma válida nem condiciona a representação à autorização do responsável.',[
'Hierarquia não impõe cumprimento da ordem descrita.',
'Forma escrita não sana ilegalidade manifesta.',
'Ordem de chefia não equivale a lei.',
'Não se exige anuência do representado.'
]);
add(32,'Definição genérica repetia 152; testar aplicação de penalidade fora do rol legal.','Lei 8.112/1990, arts. 127 e 128',
'Em apuração disciplinar federal, gestor propõe multa isolada não prevista para a conduta, apenas por considerá-la proporcional. Não há hipótese legal de conversão de suspensão aplicável. O poder disciplinar:',[
'não autoriza criar essa penalidade; proporcionalidade deve operar dentro do regime sancionador legal.',
'permite criar a multa se ela for menos onerosa que a demissão, ainda sem previsão para a hipótese.',
'permite criar a multa se o servidor concordar, pois o consentimento substitui a previsão normativa.',
'exige submeter o valor ao sindicato, cuja aprovação cria a competência punitiva necessária.',
'autoriza a inovação se houver prova dos fatos, porque prova da infração define também o rol de sanções.'
], 'A Administração deve apurar a conduta e aplicar penalidade legalmente cabível. Proporcionalidade e prova não criam sanção nova. O caso afasta hipótese específica de conversão de suspensão em multa, impedindo usar essa exceção fora de seus pressupostos.',[
'Menor onerosidade não cria penalidade sem fundamento.',
'Consentimento não substitui base legal sancionatória.',
'Aprovação sindical não cria competência punitiva.',
'Provar fato não autoriza inovar no rol legal.'
]);
add(33,'Alternativas caricatas sobre crimes e revogação de leis; testar regulamento que reduz direito legal.','CF, art. 84, IV; legalidade regulamentar',
'Lei assegura benefício após dois requisitos objetivos. Decreto de execução acrescenta terceiro requisito que restringe os beneficiários, sem autorização legal ou fundamento constitucional próprio. No exercício regulamentar:',[
'o decreto excede o detalhamento executivo ao restringir o direito legal por condição adicional sem amparo.',
'o requisito é válido porque regulamento pode reduzir o alcance da lei para facilitar sua execução.',
'o requisito prevalece se o decreto for posterior, aplicando-se critério cronológico entre atos equivalentes.',
'a lei passa a ser facultativa depois do decreto, que assume a disciplina principal do benefício.',
'a publicidade do decreto supre a falta de autorização para reduzir o universo de beneficiários.'
], 'Regulamento executivo dá fiel execução à lei, sem contrariá-la ou criar condição restritiva autônoma. Posterioridade e publicidade não equiparam decreto à lei nem suprem competência normativa ausente. A hipótese afasta fundamento constitucional independente.',[
'Execução não autoriza reduzir direito sem base jurídica.',
'Lei e decreto não são hierarquicamente equivalentes.',
'A lei não se torna facultativa pelo regulamento.',
'Publicidade não sana excesso de poder regulamentar.'
]);
add(34,'Definição reproduzia 154; comparar sanção de polícia e disciplinar pelo vínculo.','Poder de polícia e poder disciplinar',
'Fiscal sanitário multa restaurante particular por infração de higiene. O restaurante não tem contrato, concessão ou vínculo funcional com o Estado. A defesa exige vínculo especial como pressuposto da multa. No recorte:',[
'a restrição decorre da sujeição geral à legislação de polícia, não exigindo vínculo disciplinar especial.',
'a falta de contrato impede sanção, pois fiscalização sanitária só alcança fornecedores do Estado.',
'a multa é disciplinar porque o fiscal ocupa cargo público, independentemente do vínculo do destinatário.',
'a infração deve ser julgada como crime para que a Administração obtenha competência sanitária.',
'a fiscalização deve primeiro contratar o restaurante para constituir vínculo que permita aplicar a norma.'
], 'O poder de polícia incide sobre atividades privadas sujeitas à disciplina legal de interesse coletivo. O poder disciplinar pressupõe vínculo especial. A condição funcional do fiscal não muda o vínculo do destinatário, nem a competência administrativa depende de prévia condenação criminal.',[
'Contrato não é requisito da sujeição geral de polícia.',
'O vínculo relevante é o do destinatário da sanção.',
'Apuração administrativa não exige condenação criminal prévia.',
'Não se cria contrato para impor legislação sanitária.'
]);
add(38,'Autotutela repetida na 88 e 270; testar reapreciação administrativa sem decisão judicial prévia.','Lei 9.784/1999, arts. 53 e 56',
'Interessado pede ao próprio órgão revisão de ilegalidade em ato seu. A unidade recusa examinar o requerimento porque o prazo de recurso ordinário encerrou, tratando isso como impedimento de exercer autotutela. Sem decadência ou outra barreira material demonstrada:',[
'o término do prazo recursal não elimina por si o poder-dever de examinar ilegalidade em autotutela.',
'o prazo recursal transforma o ato em coisa julgada judicial e impede exame de legalidade pelo órgão.',
'o órgão só pode examinar o caso se o interessado ajuizar antes ação que lhe devolva competência.',
'a revisão deve ocorrer por revogação, pois ilegalidade se converte em inconveniência após o prazo.',
'o pedido transfere a competência de autotutela ao interessado, que decide sobre a validade do ato.'
], 'Preclusão recursal não equivale a imunidade geral à autotutela. Permanecem os limites materiais e processuais aplicáveis à revisão, afastados no recorte do comando. A Administração não depende de ordem judicial para examinar ilegalidade em ato próprio.',[
'Preclusão administrativa não é coisa julgada judicial.',
'Não se exige ação judicial para devolver esse poder.',
'O prazo não converte ilegalidade em questão de mérito.',
'Pedido do interessado não transfere competência decisória.'
]);
add(39,'Regra abstrata repetida em 133 e 268; comparar efeitos de decisão judicial e retirada por mérito.','CF, art. 5º, XXXV; controle de legalidade',
'Juiz reconhece ilegalidade no objeto de ato administrativo e o invalida. O ente sustenta que o juiz deveria chamá-la de revogação porque o resultado prático é encerrar seus efeitos. A qualificação jurídica:',[
'depende do fundamento: retirada por ilegalidade é invalidação, não revogação administrativa de mérito.',
'depende apenas do efeito final, sendo revogação a expressão própria para retirada judicial por ilegalidade.',
'impede a atuação judicial, pois objeto ilegal só pode ser revisto pela autoridade que editou o ato.',
'exige homologação posterior da autoridade administrativa para converter o julgamento em anulação.',
'transforma a ilegalidade em conveniência judicial quando o ato originalmente era discricionário.'
], 'O fundamento distingue invalidação e revogação. A jurisdição pode invalidar ato ilegal; isso não é revogação por preferência administrativa. Ato discricionário continua sujeito a controle de legalidade, sem depender de homologação do gestor para a decisão judicial produzir seus efeitos.',[
'Efeito de retirada não apaga a diferença de fundamento.',
'O controle judicial pode alcançar objeto ilegal.',
'Julgamento não depende dessa homologação administrativa.',
'Discricionariedade não converte ilegalidade em mérito judicial.'
]);
add(40,'Reconhecimento de órgão era óbvio; testar iniciativa própria de inspeção.','CF, art. 71, IV',
'TCU pretende realizar inspeção de sua competência em unidade administrativa federal. A unidade exige pedido prévio do Congresso como condição da fiscalização. A exigência:',[
'não procede, pois o TCU também pode realizar essas inspeções por iniciativa própria.',
'procede, pois auxiliar o Legislativo impede atuação fiscalizatória de ofício.',
'procede, salvo se o órgão fiscalizado solicitar a própria inspeção.',
'não procede porque o TCU integra hierarquicamente a unidade fiscalizada.',
'procede se a inspeção abranger legalidade, mas não se tratar de economicidade.'
], 'O art. 71, IV, admite inspeções e auditorias por iniciativa própria ou pelas iniciativas parlamentares indicadas. Ser órgão auxiliar não impõe solicitação prévia para cada atuação nem cria hierarquia sobre o fiscalizado.',[
'A Constituição admite iniciativa própria.',
'Pedido do fiscalizado não é condição geral.',
'Não há essa relação hierárquica.',
'A distinção proposta não consta da regra.'
]);
add(42,'Elementos repetidos na 7; distinguir dano moral e prova de prejuízo econômico.','CF, art. 37, § 6º; dano extrapatrimonial',
'Atuação funcional estatal causa dano moral juridicamente reconhecido, com nexo comprovado, mas sem perda financeira da vítima. O ente nega reparação apenas por faltar prejuízo patrimonial. A tese:',[
'restringe indevidamente o dano reparável à dimensão econômica, excluindo o dano moral demonstrado.',
'é correta porque o art. 37, § 6º, só protege bens com valor econômico direto.',
'é correta salvo se a vítima mantiver contrato com o órgão causador.',
'é incorreta porque dano moral elimina a necessidade de nexo com a atuação estatal.',
'é correta enquanto não houver também dano material decorrente do mesmo fato.'
], 'O dano reparável não se limita a perda patrimonial. A hipótese fixa dano moral reconhecido e nexo causal. Isso não dispensa demonstração dos pressupostos próprios nem autoriza presumir dano moral em cada irregularidade.',[
'A proteção não se limita a perdas econômicas.',
'Contrato com a vítima não é requisito.',
'Dano moral também exige nexo causal.',
'Dano material concomitante não é condição.'
]);
add(44,'Alternativas caricatas; diferenciar erro grosseiro e dolo na improbidade.','LIA, art. 1º, §§ 2º e 3º; LINDB, art. 28',
'Parecer técnico contém erro grosseiro, mas não se demonstra dolo nem resultado ilícito dolosamente buscado no tipo de improbidade imputado. A acusação equipara erro grosseiro da LINDB ao dolo da LIA. Essa equiparação:',[
'não procede; o critério de erro grosseiro não substitui o dolo exigido para improbidade.',
'procede porque grau elevado de culpa equivale legalmente ao dolo em cada tipo da LIA.',
'não procede porque parecer técnico é imune a responsabilização em outras esferas.',
'procede se a Administração discordar do parecer, independentemente de prova subjetiva.',
'não procede porque a LIA exige condenação criminal antes de examinar parecer técnico.'
], 'A LINDB e a LIA possuem pressupostos próprios. Erro grosseiro não supre o dolo exigido pela improbidade. A ausência dos elementos desse regime não exclui outras consequências cabíveis nem cria imunidade geral de pareceres.',[
'Culpa grave não se converte assim em dolo.',
'Não existe imunidade geral do parecer.',
'Discordância não prova o elemento subjetivo.',
'Condenação criminal prévia não é requisito.'
]);
add(47,'Definição simples já coberta; aplicar exclusividade artística insuficiente.','Lei 14.133/2021, art. 74, II e § 2º',
'Para contratar artista consagrado por inexigibilidade, o empresário apresenta exclusividade restrita ao dia e local do evento. Não há representação permanente e contínua. Quanto ao documento:',[
'não atende à exclusividade exigida para a contratação por intermédio do empresário.',
'atende porque a data única dispensa representação permanente para o evento.',
'atende se assinado pelo artista, sem importar a restrição a dia e local.',
'não atende porque artista consagrado só pode ser contratado por concurso.',
'atende se o preço for compatível, pois a pesquisa substitui exclusividade.'
], 'O § 2º exige representação exclusiva permanente e contínua, no País ou em Estado específico. Exclusividade limitada ao evento ou local não satisfaz a figura. Preço adequado não substitui o pressuposto, nem a falha proíbe a contratação direta do próprio artista quando cabível.',[
'Exclusividade pontual é afastada pela regra.',
'Assinatura não remove a limitação material.',
'O art. 74 admite contratação artística direta.',
'Preço e exclusividade são requisitos distintos.'
]);
add(48,'Ordem ordinária com distratores absurdos; testar inversão motivada.','Lei 14.133/2021, art. 17, § 1º',
'Comissão pretende antecipar a habilitação ao julgamento. O edital não prevê inversão e o processo não demonstra benefícios dessa ordem. Na Lei 14.133, a inversão:',[
'exige ato motivado com explicitação dos benefícios e previsão expressa no edital.',
'depende apenas de aviso verbal na sessão para permitir a ordem alterada.',
'é proibida porque a sequência ordinária não admite exceção.',
'depende de anuência do primeiro classificado, substitutiva da previsão editalícia.',
'é válida sem motivação quando o objeto envolver serviço comum.'
], 'A lei admite habilitação anterior às propostas e julgamento mediante motivação que explicite benefícios e previsão expressa no edital. Não basta mudar a sequência durante a sessão, nem a natureza comum do objeto dispensa esses requisitos.',[
'Aviso verbal não substitui os requisitos legais.',
'A lei prevê a inversão condicionada.',
'Anuência individual não substitui o edital.',
'Objeto comum não afasta a motivação exigida.'
]);
add(49,'Continuidade repetida em 89; analisar emergência técnica e aviso.','Lei 8.987/1995, art. 6º, § 3º',
'Ruptura inesperada ameaça a segurança das instalações e exige interrupção imediata de serviço concedido. O usuário sustenta que falta de aviso prévio torna a medida ilegal mesmo nessa emergência comprovada. A regra:',[
'admite interrupção em situação de emergência, sem equipará-la à suspensão programada após aviso.',
'exige aviso prévio também na emergência, impedindo agir enquanto houver risco.',
'admite interromper somente por inadimplemento, não por segurança.',
'exige lei específica para cada ruptura, mesmo com emergência demonstrada.',
'converte a interrupção emergencial em extinção definitiva da concessão.'
], 'A lei distingue interrupção em emergência de hipóteses após prévio aviso. O caso fixa risco emergencial de segurança. Isso não afasta deveres de adequação, comunicação possível e restabelecimento, nem extingue automaticamente a concessão.',[
'A regra contém hipótese própria de emergência.',
'Segurança também fundamenta interrupções legais.',
'Não se exige lei individual para a ocorrência.',
'Interrupção não é extinção da concessão.'
]);
add(50,'A comparação com a 143 detectou repetição; testar revogabilidade unilateral no contrato de permissão.','Lei 8.987/1995, art. 40',
'Permissionário de serviço público sustenta que a formalização por contrato de adesão impede a revogabilidade unilateral prevista no regime da permissão, exigindo seu consentimento em cada retirada. Na lei:',[
'a formalização contratual não elimina a precariedade e a revogabilidade unilateral próprias do regime, observados os limites jurídicos.',
'o contrato torna a permissão irrevogável e transfere ao permissionário a decisão exclusiva de encerrá-la.',
'a revogabilidade exige transformar previamente a permissão em concessão por lei individual.',
'a forma contratual elimina o poder concedente e atribui fiscalização ao permissionário.',
'o contrato dispensa a lei de regência, permitindo ao permissionário escolher o regime de extinção.'
], 'O art. 40 combina contrato de adesão com precariedade e revogabilidade unilateral. Uma característica não apaga a outra. Isso não autoriza retirada arbitrária nem resolve automaticamente indenização em cada situação; permanecem os limites e condições aplicáveis.',[
'A lei não torna o contrato irrevogável.',
'Não é necessária essa conversão da figura.',
'O concedente conserva suas competências legais.',
'O contrato não afasta a lei de regência.'
]);

add(52,'Identificação elementar de autarquia; aplicar posição de associação pública.','Lei 11.107/2005, art. 6º, § 1º',
'Dois municípios constituem consórcio na forma de associação pública. Um deles afirma que o consórcio integra a administração indireta apenas do município de sua sede. Pela lei:',[
'a associação pública integra a administração indireta de todos os entes consorciados.',
'a sede determina qual ente incorpora o consórcio à sua administração indireta.',
'o consórcio integra a administração direta de todos por não possuir personalidade.',
'a participação de mais de um ente transforma a associação em empresa pública.',
'cada ente deve criar outro consórcio para que haja integração à administração indireta.'
], 'O consórcio com personalidade de direito público integra a administração indireta de todos os entes consorciados. A sede não limita essa posição institucional nem elimina sua personalidade. Não é preciso duplicar a entidade para cada participante.',[
'A sede não restringe a integração institucional.',
'A associação possui personalidade de direito público.',
'Pluralidade de entes não cria empresa pública.',
'A lei prevê uma associação integrada aos entes.'
]);
add(53,'Criação de autarquia repetida na 10; distinguir iniciativa legislativa.','CF, art. 61, § 1º, II, a e e; STF, ADI 3428',
'Parlamentar propõe lei para criar autarquia do Executivo federal, sem iniciativa presidencial. Invoca a exigência de lei específica para defender a iniciativa de qualquer parlamentar. A exigência de lei:',[
'não afasta a reserva de iniciativa do Presidente para essa organização do Executivo federal.',
'assegura iniciativa parlamentar porque especificidade equivale a iniciativa comum.',
'dispensa iniciativa válida se a proposta não mencionar cargos da entidade.',
'converte a autarquia em órgão legislativo pela autoria parlamentar da proposta.',
'permite substituir o projeto por decreto legislativo para evitar a reserva.'
], 'Reserva de lei e reserva de iniciativa são exigências diferentes. A criação de entidade da estrutura executiva federal não se legitima apenas por usar lei específica quando a proposta desrespeita a iniciativa constitucionalmente reservada.',[
'Especificidade não amplia a iniciativa legislativa.',
'A organização proposta mantém a reserva aplicável.',
'Autoria não define a personalidade da entidade.',
'Decreto legislativo não contorna a reserva.'
]);
add(55,'Redação não distinguia fundação de direito público e privado.','CF, art. 37, XIX; STF, RE 716378, Tema 545',
'Lei institui diretamente fundação com personalidade de direito público e regime autárquico. Consultor nega essa possibilidade por entender que fundação estatal deve ter personalidade privada. A análise:',[
'deve considerar a coexistência dos modelos público e privado e a disciplina efetivamente instituída.',
'deve aceitar a negativa porque finalidade fundacional impede personalidade de direito público.',
'deve tratar a fundação como sociedade anônima por receber recursos orçamentários.',
'deve converter a fundação em órgão sem personalidade para manter atividades coletivas.',
'deve definir a natureza apenas pelo nome escolhido, sem examinar a lei e o regime.'
], 'Fundações estatais podem assumir personalidade pública ou privada conforme seu regime. As de direito público se aproximam das autarquias. A natureza não decorre apenas do rótulo ou do recebimento de recursos; deve-se examinar sua instituição e disciplina jurídica.',[
'A finalidade não impõe personalidade privada.',
'Recurso orçamentário não cria forma societária.',
'Não é necessária essa conversão em órgão.',
'O regime importa além da denominação.'
]);
add(57,'Forma societária descrita indevidamente como regra facultativa.','Lei 13.303/2016, arts. 4º e 5º',
'Lei autoriza sociedade de economia mista, mas o ato constitutivo adota sociedade limitada por considerá-la mais simples. Não há alteração do tipo de entidade pretendido. A escolha:',[
'não atende à forma de sociedade anônima exigida para a sociedade de economia mista.',
'é válida porque a forma anônima é preferência que os instituidores podem afastar.',
'é válida se o Estado controlar a maioria do capital, independentemente da forma.',
'só seria inválida se o capital fosse integralmente público, vedado em sociedade limitada.',
'converte a sociedade limitada em autarquia pela presença de lei autorizadora.'
], 'A Lei 13.303 exige forma de sociedade anônima para sociedade de economia mista. Controle estatal e autorização legislativa não dispensam essa forma. Não se deve confundir com a maior liberdade de forma da empresa pública.',[
'A forma não é mera preferência facultativa.',
'Controle e forma são requisitos distintos.',
'Capital público não justifica a regra proposta.',
'Autorização não cria personalidade autárquica.'
]);
add(58,'Regra básica de tutela já aplicada na 12; delimitar controle previsto em lei.','DL 200/1967, arts. 19, 20 e 26',
'Autarquia invoca autonomia para recusar prestação de contas exigida pela supervisão ministerial prevista em lei. O ministério não pretende rever livremente decisões por hierarquia. A autonomia:',[
'não elimina os mecanismos legais de supervisão finalística e de prestação de contas.',
'impede a prestação de contas ao supervisor porque personalidade própria exclui controle finalístico.',
'autoriza o ministério a substituir os dirigentes no exame diário de cada ato, sem base legal.',
'transforma a vinculação em independência política equivalente à de ente federativo.',
'exige autorização judicial para o ministério exercer a supervisão legalmente atribuída.'
], 'Autonomia autárquica não equivale a soberania ou imunidade à supervisão prevista em lei. A vinculação admite controle finalístico sem estabelecer hierarquia geral entre pessoas jurídicas. O caso delimita exigência legal de prestação de contas.',[
'Personalidade própria não elimina supervisão legal.',
'Não há poder geral de substituição diária.',
'Autarquia não adquire autonomia federativa.',
'O controle legal não depende dessa autorização.'
]);
add(59,'Definição repetida na 16; distinguir órgão composto e personalidade.','Organização administrativa; classificação estrutural dos órgãos',
'Unidade administrativa possui, na mesma pessoa jurídica, departamentos e divisões subordinados. Na classificação pela estrutura, sua composição interna permite tratá-la como órgão composto. Isso significa que:',[
'abrange outros órgãos em sua estrutura, sem adquirir por esse motivo personalidade jurídica própria.',
'reúne pessoas jurídicas diferentes que se fundem em nova entidade por ato interno.',
'se torna sociedade estatal porque os departamentos possuem atribuições próprias.',
'deve decidir por votação, pois composição estrutural equivale a colegialidade decisória.',
'passa a pertencer à administração indireta pela existência de unidades subordinadas.'
], 'A composição estrutural indica presença de outros órgãos na organização interna. Não se confunde com personalidade, administração indireta ou colegialidade. Um órgão composto pode ter chefia singular; sua estrutura não cria nova pessoa jurídica.',[
'Órgãos internos não são pessoas fundidas.',
'Competências não criam forma societária.',
'Estrutura e forma de decisão são critérios distintos.',
'Subunidades não determinam administração indireta.'
]);
add(60,'Imputação apenas nominal; aplicar continuidade da atuação institucional.','Teoria do órgão; imputação à pessoa jurídica',
'Chefe de órgão pratica ato válido em suas atribuições. Após sua exoneração, sucessor sustenta que o ato perde efeitos por ter sido vontade pessoal do antecessor. Sem causa própria de retirada, a teoria do órgão indica que:',[
'a atuação é imputada à pessoa jurídica e não desaparece apenas pela mudança do titular do órgão.',
'a exoneração do chefe equivale à revogação dos atos válidos que ele assinou.',
'o sucessor precisa ratificar cada ato para que continue imputado ao Estado.',
'o ato passa a gerar obrigação privada do ex-chefe quando ele deixa o cargo.',
'o órgão adquire personalidade durante a transição para conservar os atos anteriores.'
], 'A imputação institucional explica que atos funcionais válidos são atribuídos à pessoa jurídica. Mudança do agente não constitui, isoladamente, causa de extinção desses atos. Não há necessidade geral de ratificação por cada sucessor nem criação de personalidade temporária.',[
'Exoneração e retirada de outros atos são distintas.',
'Não há essa ratificação geral por sucessão.',
'A imputação não migra para patrimônio privado.',
'A transição não cria pessoa jurídica nova.'
]);
add(61,'Comando perguntava nome, mas alternativas eram descrições.','Organização administrativa; descentralização',
'Ente público atribui execução especializada a nova pessoa jurídica administrativa, dotada de patrimônio próprio, em vez de criar apenas departamento interno. A técnica organizacional descrita é:',[
'descentralização administrativa, pois a execução passa a pessoa distinta do ente instituidor.',
'desconcentração administrativa, pois patrimônio próprio torna a entidade unidade interna.',
'avocação hierárquica, pois instituir pessoa jurídica significa reunir atribuições na chefia.',
'delegação de competência interna, pois a personalidade nova equivale a assinatura autorizada.',
'concentração administrativa, pois a existência de patrimônio identifica estrutura única.'
], 'A descentralização envolve pessoa distinta; a desconcentração reparte atribuições na mesma pessoa. Patrimônio e personalidade próprios reforçam a distinção entre as pessoas. Não se confunde criar entidade com repartir atribuições na estrutura de um órgão.',[
'Nova pessoa não é departamento interno.',
'Não se reúne atribuição no superior hierárquico.',
'Personalidade nova não equivale a delegação interna.',
'Patrimônios próprios indicam distinção entre pessoas.'
]);
add(62,'Exemplo isolado repetia desconcentração; comparar duas reorganizações.','Organização administrativa: entidade e órgão',
'Município cria secretaria interna e, por outra lei, autarquia com personalidade própria. Um parecer classifica ambas as medidas como desconcentração por partirem do mesmo ente. A classificação:',[
'deve distinguir repartição interna na secretaria e descentralização pela entidade autárquica.',
'é correta porque origem municipal impede descentralização administrativa.',
'deve chamar ambas de descentralização, pois criação de unidade exige personalidade.',
'deve tratar a secretaria como entidade indireta e a autarquia como órgão interno.',
'é correta se a autarquia tiver o mesmo endereço da secretaria, reunindo suas personalidades.'
], 'O critério é a presença de outra pessoa jurídica, não o ente de origem ou o endereço. Secretaria integra a pessoa municipal; autarquia é entidade distinta. Duas medidas do mesmo instituidor podem representar técnicas organizacionais diferentes.',[
'Municípios também podem descentralizar atividades.',
'Unidade interna não exige personalidade própria.',
'A proposta inverte órgão e entidade.',
'Endereço não funde personalidades jurídicas.'
]);
add(63,'Outorga apenas conceitual; evitar confusão com autonomia política.','Organização administrativa; outorga legal',
'Lei atribui atividade administrativa a autarquia. Seu dirigente afirma que a outorga também transfere competência política constitucional do ente, autorizando a autarquia a legislar como ente federativo. A afirmação:',[
'confunde atribuição administrativa legal com autonomia política constitucional, que não é transferida à autarquia.',
'é correta porque personalidade pública coloca autarquia no mesmo plano federativo do instituidor.',
'é correta se a autarquia arrecadar receitas próprias para financiar suas atividades.',
'é incorreta porque outorga exige que a autarquia permaneça órgão sem personalidade.',
'é correta após contrato de gestão, instrumento que converte entidade administrativa em ente político.'
], 'A outorga distribui atividade administrativa nos limites legais e não cria ente federativo. Personalidade pública e receitas próprias não conferem poder legislativo político. Autarquia integra a administração indireta, permanecendo distinta da pessoa política instituidora.',[
'Personalidade pública não é autonomia federativa.',
'Receita própria não confere competência política.',
'Autarquia tem personalidade jurídica própria.',
'Contrato de gestão não cria ente federativo.'
]);
add(64,'Delegação repetida na 255; aplicar risco e prazo determinado da concessão.','Lei 8.987/1995, art. 2º, II',
'Edital pretende conceder serviço a empresa por prazo indeterminado, alegando que a assunção dos riscos pela concessionária dispensa termo final. Na definição legal de concessão:',[
'a prestação ocorre por conta e risco da concessionária e por prazo determinado, não sendo uma condição substituta da outra.',
'a assunção dos riscos autoriza prazo indeterminado como elemento da concessão.',
'o prazo é determinado somente se o concessionário for pessoa física, não empresa.',
'o risco deve pertencer integralmente ao concedente para permitir prazo determinado.',
'o edital pode substituir o prazo por mera autorização de uso dos bens do serviço.'
], 'A definição legal combina delegação por conta e risco com prazo determinado. Uma condição não elimina a outra. A concessão não se confunde com simples autorização de uso de bens nem tem seu prazo definido pela forma empresarial do delegado.',[
'Risco não dispensa prazo determinado.',
'A definição não depende dessa distinção.',
'A proposta inverte o elemento legal de risco.',
'Uso de bens não substitui prazo da concessão.'
]);
add(65,'Centralização era rótulo; distinguir execução direta e desconcentrada.','Organização administrativa: centralização',
'Ente executa serviço por seus próprios departamentos regionais, sem delegá-lo ou criar entidade. Parecer nega centralização porque há órgãos distribuídos territorialmente. A análise correta é:',[
'a execução pode ser centralizada e simultaneamente desconcentrada entre órgãos da mesma pessoa.',
'órgãos regionais tornam a execução descentralizada independentemente de personalidade.',
'centralização exige que o chefe execute pessoalmente o serviço sem unidades internas.',
'a distribuição territorial cria concessão mesmo sem particular ou contrato.',
'centralização e desconcentração são conceitos incompatíveis em uma estrutura administrativa.'
], 'Centralização considera execução pela própria pessoa política; desconcentração considera distribuição interna. Os conceitos podem coexistir. Regionalização não cria pessoa jurídica, concessão ou obrigação de execução pessoal pelo chefe do ente.',[
'Território não substitui o critério de personalidade.',
'O ente pode agir por órgãos internos.',
'Não há particular ou concessão no caso.',
'Os critérios organizacionais são diferentes.'
]);
add(69,'Qualificação de OS apenas nominal; aplicar dever de prestação de contas.','Lei 9.637/1998, art. 8º',
'Organização social recebe recursos pelo contrato de gestão e recusa apresentar relatório de execução, por ser pessoa privada fora da administração indireta. A natureza privada:',[
'não afasta a fiscalização e a prestação de contas sobre execução, resultados e recursos do contrato.',
'exclui o dever de relatório porque contrato de gestão equivale a doação incondicionada.',
'converte os recursos em patrimônio sem controle público no momento da transferência.',
'impõe criação de autarquia para que o órgão possa examinar os resultados do ajuste.',
'afasta controle durante a execução, admitindo fiscalização apenas depois do fim da qualificação.'
], 'A OS permanece privada, mas o contrato de gestão envolve fiscalização de execução e relatórios com resultados e prestação de contas. A qualificação não cria entidade indireta nem imunidade ao controle dos recursos públicos.',[
'O contrato possui obrigações de execução e controle.',
'Transferência não elimina fiscalização dos recursos.',
'Controle não exige conversão em autarquia.',
'A fiscalização não se limita ao fim do vínculo.'
]);
add(70,'Natureza privada apenas identificada; testar concurso no serviço social autônomo.','STF, Tema 569, RE 789874',
'Serviço social autônomo integrante do Sistema S contrata pessoal por seleção própria. Fiscal exige concurso do art. 37, II, somente por receber contribuições parafiscais. Segundo o Tema 569:',[
'esses serviços sociais autônomos não estão submetidos à exigência constitucional de concurso para contratar pessoal.',
'o recebimento de contribuição transforma o serviço em autarquia para efeito de concurso.',
'a personalidade privada permite preencher cargos efetivos da União sem concurso por esse serviço.',
'o concurso se exige porque cada empregado do Sistema S se torna servidor estatutário federal.',
'a seleção própria converte o serviço em empresa pública e impõe regime de cargos políticos.'
], 'O Tema 569 afasta a exigência de concurso do art. 37, II, para serviços sociais autônomos do Sistema S. Isso não os transforma em órgãos públicos nem autoriza prover cargos estatais por sua seleção; o caso não afasta controles próprios de suas contratações.',[
'Fonte de custeio não cria autarquia.',
'A seleção não provê cargos da União.',
'O vínculo não se torna estatutário federal.',
'Procedimento seletivo não muda a personalidade.'
]);
add(71,'Supervisão repetida na 58; aplicar especialidade e alteração de finalidade.','DL 200/1967, art. 26; especialidade administrativa',
'Autarquia criada para fiscalização técnica decide abandonar essa finalidade e explorar atividade comercial estranha à lei, invocando autonomia e receita própria. No controle finalístico, cabe:',[
'verificar a aderência à finalidade legal, que não pode ser substituída só por decisão do dirigente.',
'aceitar a mudança porque autonomia autoriza redefinir a especialidade atribuída por lei.',
'considerar a receita própria suficiente para afastar o objeto da lei de criação.',
'transformar a autarquia em empresa pública sem outro ato, a partir da primeira venda.',
'limitar o controle ao saldo financeiro, sem examinar a atividade legalmente atribuída.'
], 'Especialidade vincula a entidade à finalidade para a qual foi instituída. Autonomia permite gestão nos limites legais, não substituição unilateral dessa finalidade. Controle finalístico não se reduz a resultado financeiro nem opera transformação automática de pessoa jurídica.',[
'Autonomia não altera a finalidade legal.',
'Receita própria não amplia o objeto autorizado.',
'Venda isolada não transforma a entidade.',
'A finalidade integra o controle previsto.'
]);
add(73,'Indelegabilidade normativa já coberta na 298; aplicar identificação do delegado.','Lei 9.784/1999, art. 14, § 3º',
'Autoridade exerce regularmente competência delegada. Na decisão, pretende omitir a delegação e atribuir formalmente o ato ao delegante, embora tenha decidido como delegada. A lei determina que as decisões:',[
'mencionem explicitamente a delegação e sejam consideradas editadas pelo delegado.',
'sejam consideradas editadas pelo delegante, dispensada menção ao exercício delegado.',
'dependam de nova assinatura do delegante para existir como decisões administrativas.',
'sejam atribuídas ao interessado beneficiado, por ser quem requereu o ato.',
'percam caráter administrativo durante a delegação por faltar competência originária.'
], 'O art. 14, § 3º, exige menção explícita e considera a decisão editada pelo delegado. A delegação válida desloca o exercício dentro de limites próprios; não exige ratificação geral nem retira a natureza administrativa do ato.',[
'A regra atribui a edição ao delegado.',
'Não se exige essa assinatura adicional geral.',
'O interessado não se torna autor do ato.',
'Competência delegada pode ser validamente exercida.'
]);
add(76,'Natureza da fundação apresentada de forma vaga; aplicar regime legal público.','DL 200/1967, art. 5º, IV; regime das fundações estatais',
'Fundação estatal de direito privado regularmente instituída recebe receita pública. Parecer sustenta que o simples ingresso de verba orçamentária a converte em fundação de direito público. A conclusão:',[
'não decorre desse fato isolado; deve-se examinar a disciplina de instituição e o regime jurídico da fundação.',
'é correta porque personalidade muda a cada transferência orçamentária recebida.',
'é correta se a receita pública superar a receita própria em um mês de execução.',
'é incorreta porque fundação estatal não pode ter personalidade de direito privado.',
'é correta porque fonte de custeio substitui a lei na definição do modelo jurídico.'
], 'A fonte de recursos não transforma por si a personalidade de fundação estatal. A análise exige o modelo e o regime legal de instituição. Fundações privadas estatais podem receber recursos públicos sem se converter automaticamente em pessoas de direito público.',[
'Transferência não altera automaticamente personalidade.',
'A proporção mensal não é esse critério.',
'O modelo privado estatal é admitido.',
'Custeio não substitui o regime de instituição.'
]);
add(78,'Legalidade repetida em 79; aplicar dever legal frente à liberdade privada.','Lei 9.784/1999, art. 2º; legalidade administrativa',
'Lei impõe ao órgão cadastrar de ofício situações comprovadas. A chefia omite o cadastro, alegando que pode escolher não agir porque não existe proibição literal de permanecer inerte. A alegação:',[
'ignora o dever legal de atuação; a liberdade geral do particular não elimina competência administrativa vinculada.',
'procede porque a ausência de proibição específica de omissão torna facultativo o dever descrito.',
'procede se a chefia publicar sua preferência por não executar o cadastro.',
'converte o dever em competência do interessado, que deve praticar o ato em nome do órgão.',
'permite afastar a lei mediante costume interno de não cadastrar situações semelhantes.'
], 'Legalidade administrativa compreende deveres positivos de atuação. A lei já impôs o cadastro de ofício; não precisa proibir separadamente cada modo de descumpri-lo. Publicidade de preferência ou costume contrário não afastam o comando legal.',[
'O dever positivo já vincula o órgão.',
'Publicar a omissão não a legitima.',
'O interessado não assume a competência estatal.',
'Costume interno não revoga a lei.'
]);
add(79,'Nome de princípio com resposta evidente; aplicar proibição de despesas processuais sem lei.','Lei 9.784/1999, art. 2º, parágrafo único, XI',
'Órgão federal cria cobrança para tramitar processo administrativo, sem previsão legal da despesa. Justifica-a pelo custo operacional efetivamente apurado. Na disciplina geral da Lei 9.784:',[
'a cobrança de despesas processuais é vedada, ressalvadas as previstas em lei.',
'o custo apurado autoriza a cobrança por simples instrução interna.',
'a cobrança é válida se o valor for igual para os interessados, dispensada previsão legal.',
'a cobrança passa a ser contratual quando o requerente protocola o pedido.',
'a natureza administrativa do processo afasta controle da legalidade do valor.'
], 'A Lei 9.784 prevê proibição de cobrança de despesas processuais, ressalvadas as previstas em lei. Comprovar custo ou tratar igualmente usuários não cria a autorização ausente. Protocolo do pedido também não substitui base legal por contrato.',[
'Custo não cria autorização legal.',
'Isonomia não supre a previsão exigida.',
'Protocolo não constitui esse contrato.',
'O valor permanece sujeito a legalidade.'
]);
add(81,'Identificação de moralidade por palavra sinônima; testar força normativa.','CF, art. 37, caput; moralidade administrativa',
'Em controle de ato, a defesa afirma que moralidade é apenas recomendação ética e não parâmetro jurídico, porque não foi identificada norma infraconstitucional que repita o princípio. Essa tese:',[
'desconsidera sua força normativa constitucional, sem dispensar demonstração concreta da violação alegada.',
'procede porque princípios só vinculam quando reproduzidos em regulamento do órgão.',
'procede se o ato tiver forma regular, que exclui exame da moralidade administrativa.',
'autoriza invalidar o ato pela preferência moral pessoal do controlador, sem fundamento jurídico.',
'exige transformar a crítica em condenação penal antes de examinar validade administrativa.'
], 'Moralidade é princípio constitucional vinculante, e não conselho opcional. Sua aplicação exige fundamentação jurídica e fatos, não convicção moral privada do controlador. Regularidade formal ou ausência de condenação criminal não torna o ato imune a esse exame.',[
'A Constituição já vincula a Administração.',
'Forma regular não afasta outros requisitos.',
'Preferência pessoal não substitui motivação jurídica.',
'Condenação penal não é condição geral.'
]);
add(82,'Exceção de sigilo apenas nominal; distinguir informação pessoal e classificação.','Lei 12.527/2011, art. 31, § 1º, I',
'Registro de intimidade e vida privada de pessoa identificada é solicitado a órgão público. O setor afirma que, sem classificação como secreto, fica liberado de restrição pessoal. A proteção do art. 31:',[
'independe de classificação de sigilo e segue disciplina própria de acesso a informações pessoais.',
'depende da classificação como ultrassecreto para alcançar informação de vida privada.',
'exige classificar o documento como reservado para iniciar proteção da intimidade.',
'deixa de existir quando o dado pessoal está em poder de órgão público.',
'permite acesso irrestrito a terceiros pela simples identificação do requerente.'
], 'A restrição de informação pessoal relativa à intimidade, vida privada, honra e imagem independe da classificação de sigilo. Há hipóteses legais de acesso e consentimento, mas ausência de classificação não equivale a liberação geral a terceiros.',[
'Classificação ultrassecreta não é requisito.',
'Proteção pessoal não depende dessa classificação.',
'Custódia estatal não elimina privacidade.',
'Identificação não autoriza divulgação irrestrita.'
]);
add(83,'Eficiência repetida na 5; aplicar qualidade e acesso na digitalização.','CF, art. 37, caput; eficiência e acesso',
'Órgão digitaliza atendimento e reduz seu custo, mas avaliação comprova exclusão relevante de usuários sem acesso ao canal. Há alternativa viável que preserva o ganho e o atendimento desses usuários. A eficiência exige:',[
'avaliar o resultado global e a alternativa acessível, não considerar a redução isolada de custo como resposta suficiente.',
'manter a exclusão porque menor custo financeiro encerra a avaliação de eficiência.',
'presumir eficiência pela adoção de tecnologia, sem examinar os efeitos comprovados.',
'afastar a alternativa acessível por atender menos usuários por minuto, sem outra comparação.',
'transferir aos excluídos a obrigação de renunciar ao serviço até terem acesso digital.'
], 'Eficiência envolve qualidade e resultados do serviço, compatíveis com direitos de acesso. A economia isolada não encerra a avaliação quando há prejuízo demonstrado e alternativa viável. Tecnologia é meio, não presunção suficiente de bom desempenho.',[
'Custo isolado não mede o resultado global.',
'Tecnologia não torna dispensável a avaliação.',
'Velocidade não é o único parâmetro.',
'Não há renúncia obrigatória ao atendimento.'
]);
add(84,'Desvio de finalidade apenas identificado; distinguir fim específico e interesse público genérico.','Lei 9.784/1999, art. 2º, parágrafo único, II',
'Poder instituído para proteger segurança é usado para condicionar licença a doação para obra pública sem relação legal com o risco fiscalizado. A chefia invoca o interesse coletivo da obra. A finalidade pública genérica:',[
'não substitui a finalidade específica que delimita o uso da competência fiscalizatória.',
'legitima a condição porque destinar recursos a obra pública sana o desvio do instrumento.',
'autoriza a exigência se o particular tiver capacidade financeira para doar.',
'transforma a doação em requisito técnico de segurança pela assinatura do fiscal.',
'permite afastar o fim legal se a obra for mais popular que a atividade licenciada.'
], 'A Administração deve atender ao interesse geral dentro da finalidade legal da competência. Benefício coletivo de outro projeto não autoriza usar licença como meio de exigir vantagem sem vínculo jurídico com seu regime. A finalidade específica não é disponível à chefia.',[
'Fim coletivo não sana uso desviado do poder.',
'Capacidade econômica não cria requisito legal.',
'Assinatura não converte doação em requisito técnico.',
'Popularidade não altera a finalidade da competência.'
]);
add(85,'Definição duplicada da 30; aplicar motivação na contratação direta.','Lei 9.784/1999, art. 50, IV',
'Órgão federal reconhece hipótese legal de contratação direta e decide não registrar seus fundamentos, alegando que ausência de disputa dispensa motivação. Na Lei 9.784, a decisão que dispensa ou reconhece inexigibilidade:',[
'deve ser motivada com os fatos e fundamentos jurídicos pertinentes à hipótese reconhecida.',
'fica dispensada de motivação se o contratado aceitar o preço estimado.',
'pode ser fundamentada apenas depois de integralmente executado o contrato.',
'depende de motivação somente se houver recurso de empresa concorrente.',
'pode substituir os fundamentos pela assinatura do agente que escolheu o fornecedor.'
], 'O art. 50 inclui expressamente dispensa e inexigibilidade no dever de motivação. Enquadramento legal deve ser demonstrado, não apenas afirmado. Ausência de disputa não elimina transparência, instrução e controle da contratação direta.',[
'Aceitar preço não supre fundamentos da hipótese.',
'Execução não é marco substitutivo da motivação.',
'O dever não depende de recurso de concorrente.',
'Assinatura não substitui fatos e fundamentos.'
]);
add(86,'Resposta nominal por excesso evidente; separar necessidade e proporcionalidade estrita.','Princípio da proporcionalidade',
'Medida é apta ao fim e não há alternativa igualmente eficaz menos restritiva. Mesmo assim, os sacrifícios concretos impostos são desproporcionais aos benefícios demonstrados. O ponto ainda sujeito a exame é:',[
'a proporcionalidade em sentido estrito, pela ponderação entre vantagens e sacrifícios da medida.',
'a adequação, pois ausência de alternativa prova que o meio é inapto ao objetivo.',
'a necessidade, considerada satisfeita apenas quando existir alternativa menos gravosa equivalente.',
'a competência, que se presume inexistente pelo custo elevado da medida.',
'a publicidade, que legitima o sacrifício se o ato for divulgado no diário oficial.'
], 'Adequação e necessidade não esgotam o teste de proporcionalidade. Mesmo meio apto e necessário exige relação justificável entre benefícios e custos a direitos. A publicação não substitui esse exame material nem o custo define competência.',[
'O caso já fixa aptidão do meio.',
'A necessidade foi delimitada no comando.',
'Custo não determina atribuição de competência.',
'Publicidade não sana desproporção material.'
]);
add(87,'Segurança jurídica só identificada; aplicar transição da orientação nova.','LINDB, art. 23',
'Nova orientação sobre norma indeterminada impõe dever operacional que não pode ser cumprido imediatamente sem ônus excessivo. Está demonstrada a indispensabilidade de adaptação proporcional, sem prejuízo aos interesses gerais. A decisão deve:',[
'prever regime de transição indispensável ao cumprimento proporcional, equânime e eficiente.',
'exigir cumprimento imediato porque uma interpretação nova não comporta adaptação.',
'congelar a orientação anterior definitivamente, impedindo mudanças futuras.',
'conceder dispensa permanente do dever a quem já atuava sob orientação anterior.',
'deixar a transição à escolha unilateral de cada destinatário, sem disciplina decisória.'
], 'O art. 23 exige transição quando indispensável nas condições descritas. Não se trata de impedir nova interpretação ou criar dispensa perpétua. A decisão deve compatibilizar adaptação e interesses gerais, em vez de impor ônus desproporcionais ou abandonar a disciplina.',[
'A lei prevê adaptação quando indispensável.',
'Segurança não impede mudanças futuras.',
'Transição não equivale a dispensa permanente.',
'A decisão deve disciplinar o regime devido.'
]);
add(88,'Anulação repetida; examinar medida de impugnação tomada dentro do prazo.','Lei 9.784/1999, art. 54, § 2º',
'Ato federal favorável é formalmente impugnado quanto à validade por autoridade administrativa no quarto ano. A decisão final de anulação ocorre no sexto. Sem outra causa discutida, alegar decadência apenas pela data da decisão final:',[
'ignora que medida de autoridade que impugne a validade pode configurar exercício do direito de anular.',
'é suficiente porque a lei considera apenas a data da decisão final, sem outras medidas.',
'é suficiente se o beneficiário negar ter concordado com a impugnação administrativa.',
'não procede porque atos ilegais estão fora de limite temporal de autotutela.',
'é suficiente porque impugnar validade antes de cinco anos transforma a medida em revogação.'
], 'O § 2º considera exercício do direito de anular a medida de autoridade administrativa que importe impugnação à validade do ato. O caso fixa atuação nessa natureza dentro do quinquênio. Isso não elimina os demais requisitos da anulação nem cria autotutela ilimitada.',[
'A lei também considera medida de impugnação.',
'Concordância do beneficiário não é o critério.',
'A autotutela possui limites temporais e materiais.',
'Impugnar legalidade não se torna revogação.'
]);
add(89,'Continuidade repetida; aplicar assunção na extinção da concessão.','Lei 8.987/1995, art. 35, § 2º',
'Extinta concessão regularmente, o concedente pretende aguardar meses sem assumir o serviço, até selecionar novo operador. A interrupção resulta apenas dessa espera administrativa. Na disciplina da continuidade:',[
'a extinção exige assunção imediata do serviço pelo concedente, com as providências legais cabíveis.',
'a falta de novo operador suspende o dever do concedente até a próxima licitação.',
'a extinção transfere ao usuário a responsabilidade de contratar substituto privado.',
'a continuidade só vincula a antiga concessionária, não o concedente após a extinção.',
'a espera transforma os bens reversíveis em bens livres, impedindo usá-los na prestação.'
], 'Extinta a concessão, há imediata assunção do serviço pelo poder concedente, autorizadas as providências legais de ocupação e uso de bens reversíveis. A busca de novo operador não elimina a proteção da continuidade nem entrega a organização do serviço aos usuários.',[
'A seleção futura não afasta o dever atual.',
'Usuário não assume a organização do serviço.',
'O concedente conserva deveres após a extinção.',
'Bens reversíveis não ficam livres por essa espera.'
]);
add(91,'Isonomia como rótulo; aplicar vedação a atestado geográfico.','Lei 14.133/2021, art. 67, § 2º',
'Edital exige atestado de capacidade técnica emitido apenas por serviços executados em determinado Estado, sem particularidade legal que autorize a restrição. O fato de aplicar a regra a todos os licitantes:',[
'não sana a restrição geográfica dos atestados vedada pela disciplina legal.',
'torna a exigência isonômica e dispensa verificar sua validade material.',
'supre a necessidade de pertinência com o objeto pela uniformidade de aplicação.',
'permite substituir a habilitação técnica pela localização da sede da empresa.',
'exige manter a restrição depois do edital, ainda que a ilegalidade seja reconhecida.'
], 'Isonomia não é só repetir a mesma exigência; a regra deve ser juridicamente válida. O art. 67, § 2º, veda limitações de locais específicos relativas a atestados. Vinculação ao edital não autoriza perpetuar restrição ilegal.',[
'Uniformidade não legitima critério vedado.',
'Pertinência e validade continuam exigidas.',
'Sede não substitui capacidade técnica.',
'Edital pode e deve ser corrigido legalmente.'
]);
add(92,'Alternativa absoluta facilitava resposta; distinguir interesse fiscal e obrigação legal.','CF, art. 37, caput e § 6º',
'Órgão reconhece dever legal de indenizar dano, mas propõe recusá-lo apenas para economizar recursos, qualificando a economia como interesse público superior. O argumento:',[
'confunde vantagem financeira do aparato com autorização para descumprir obrigação jurídica reconhecida.',
'legitima a recusa porque interesse financeiro elimina dever legal de reparação.',
'transforma a obrigação em liberalidade do gestor, dependente de seu acordo pessoal.',
'dispensa motivação porque a economia é presumida suficiente diante de direito individual.',
'permite revogar o direito de indenização por ato interno sem outro fundamento legal.'
], 'O interesse público é definido dentro da ordem jurídica, não como autorização genérica para negar direito reconhecido. Economia financeira não afasta por si obrigação legal. Isso não dispensa os procedimentos próprios de pagamento nem confunde dever de indenizar com liberalidade.',[
'Interesse financeiro não prevalece assim sobre a lei.',
'O dever não vira liberalidade pessoal.',
'Economia não dispensa fundamentação jurídica.',
'Ato interno não revoga direito legal.'
]);
add(93,'Promoção pessoal repetida na 3; distinguir finalidades constitucionais da publicidade.','CF, art. 37, § 1º',
'Campanha oficial informa locais e datas de serviço, sem promoção pessoal. Parecer a rejeita apenas por não ter conteúdo pedagógico, exigindo caráter educativo, informativo e de orientação social cumulativamente. O parecer:',[
'exige cumulação que o texto não impõe; a finalidade informativa pode satisfazer esse parâmetro constitucional.',
'está correto porque comunicação apenas informativa não é finalidade constitucional de publicidade.',
'está correto se as datas forem úteis ao usuário, pois utilidade transforma informação em propaganda pessoal.',
'é incorreto porque publicidade oficial dispensa finalidade quando não contém imagem de autoridade.',
'está correto porque campanhas públicas devem ter caráter partidário para orientar socialmente.'
], 'O § 1º prevê caráter educativo, informativo ou de orientação social e proíbe promoção pessoal. As finalidades não precisam estar cumulativamente presentes em cada comunicação. A ausência de imagem pessoal também não dispensa finalidade pública legítima.',[
'Informação é finalidade expressamente admitida.',
'Utilidade não caracteriza promoção pessoal.',
'A finalidade pública continua necessária.',
'Orientação social não equivale a propaganda partidária.'
]);
add(94,'Acesso associado a princípios com distratores distantes; testar custo de reprodução.','Lei 12.527/2011, art. 12',
'Pedido de informação é atendido por arquivo eletrônico já existente, enviado sem reprodução material onerosa. O órgão exige taxa de busca como condição de acesso. No art. 12 da LAI:',[
'o serviço de busca e fornecimento é gratuito; a ressalva de custo material não autoriza essa taxa de busca.',
'a busca pode ser cobrada ainda sem reprodução, pois gratuidade se limita ao protocolo.',
'o envio eletrônico exige cobrança equivalente a cópia impressa para garantir isonomia.',
'o órgão pode cobrar pelo interesse pessoal da informação, ainda sem custo material.',
'a gratuidade só vale para pessoa jurídica, não para requerente pessoa física.'
], 'A LAI estabelece gratuidade do serviço de busca e fornecimento, ressalvado ressarcimento do custo de reprodução material nas condições legais. Arquivo eletrônico sem esse custo não autoriza taxa de busca, nem a cobrança depende de interesse pessoal ou tipo de requerente.',[
'A gratuidade alcança a busca e o fornecimento.',
'Não se presume custo de impressão inexistente.',
'Interesse pessoal não cria hipótese de cobrança.',
'A regra não exclui pessoas físicas.'
]);
add(95,'Eficiência e avaliação apenas identificadas; examinar prestação de resultados.','CF, art. 37, § 16',
'Avaliação de política pública divulga apenas o total gasto, omitindo objeto avaliado e resultados alcançados. O relatório afirma que demonstrar o dispêndio satisfaz por completo a divulgação constitucional da avaliação. A conclusão:',[
'confunde dado de despesa com divulgação do objeto e dos resultados exigidos no parâmetro constitucional.',
'é correta porque gasto contabilizado equivale à comprovação do resultado da política.',
'é correta se a despesa estiver abaixo do orçamento, dispensada identificação do objeto.',
'é incorreta porque avaliações só podem divulgar resultados, sendo proibido informar despesas.',
'é correta quando o programa é novo, porque a novidade elimina dever de avaliação.'
], 'O § 16 prevê avaliação de políticas públicas com divulgação do objeto e dos resultados alcançados, na forma da lei. Informar custo é relevante, mas não substitui esses conteúdos. Resultado não se deduz automaticamente da execução financeira ou da economia orçamentária.',[
'Despesa não demonstra por si resultado.',
'Economia não dispensa identificar objeto.',
'Informar despesas não é proibido.',
'Novidade não cria essa dispensa geral.'
]);
add(96,'Nome de teoria como resposta; aplicar motivo declarado em exoneração livre.','Teoria dos motivos determinantes',
'Autoridade exonera ocupante de cargo em comissão e declara, como razão exclusiva, falta funcional comprovadamente inexistente. A defesa invoca livre exoneração para tornar irrelevante o motivo declarado. No recorte:',[
'a liberdade de exonerar não autoriza desconsiderar a falsidade do motivo expressamente adotado.',
'a falta pode ser presumida verdadeira porque exoneração livre impede exame de seus motivos.',
'a motivação transforma o cargo em efetivo, tornando a exoneração incompatível com sua natureza.',
'a falsidade só pode ser examinada se houver também condenação criminal da autoridade.',
'a assinatura basta para converter falta inexistente em fundamento legítimo do ato.'
], 'Mesmo quando o ato não exige determinada motivação, a razão expressamente invocada pode vincular sua validade. Livre exoneração não legitima motivo falso. O caso não transforma o vínculo nem autoriza inferir estabilidade; delimita o controle do motivo adotado.',[
'Liberdade não torna verdadeiro o fato falso.',
'Motivar não transforma o vínculo em efetivo.',
'Controle não depende de condenação criminal.',
'Assinatura não sana falsidade do motivo.'
]);
add(97,'Desvio de finalidade duplicado da 35; aplicar renúncia de poder sem autorização.','Lei 9.784/1999, art. 2º, parágrafo único, II',
'Órgão pactua deixar de exercer poder de fiscalização legal sobre empresa em troca de colaboração em projeto social. Não há autorização legislativa para a renúncia. O fim social alegado:',[
'não supre a autorização legal exigida para renunciar a poderes ou competências administrativas.',
'permite renúncia porque colaboração voluntária afasta o caráter público da fiscalização.',
'converte a competência fiscalizatória em direito disponível da chefia signatária.',
'dispensa base legal se a empresa publicar o acordo e prestar contas do projeto.',
'extingue a competência por acordo mesmo sem alteração do regime legal.'
], 'A lei veda renúncia total ou parcial de poderes ou competências, salvo autorização em lei. Projeto útil não torna disponível a competência de fiscalização. Publicidade e prestação de contas são distintas da autorização necessária para o acordo descrito.',[
'Colaboração não privatiza a competência.',
'A chefia não é titular de direito disponível.',
'Publicidade não supre autorização legislativa.',
'Acordo não extingue por si a competência legal.'
]);
add(98,'Lista com alternativas fantasiosas; aplicar impulso oficial e documentos públicos.','Lei 9.784/1999, arts. 2º, parágrafo único, XII, e 37',
'Interessado informa que documento necessário está em outro órgão administrativo, indicando sua localização. O instrutor recusa obtê-lo de ofício por entender que ônus da prova impede atuação administrativa na instrução. A orientação:',[
'contraria o dever de obter de ofício documento público indicado nas condições legais.',
'está correta porque ônus do interessado proíbe cooperação entre órgãos na instrução.',
'está correta salvo se o interessado transferir formalmente ao órgão a titularidade do direito.',
'permite decidir sem o documento porque sua localização pública o torna irrelevante.',
'exige encerrar o processo e abrir ação judicial para obter o documento de outro órgão.'
], 'A Lei 9.784 combina impulso oficial com dever de obter documentos existentes na Administração quando o interessado declara os dados e sua localização. Ônus da prova não impede essa cooperação. O documento não se torna dispensável apenas por sua origem pública.',[
'Ônus não exclui dever legal de obtenção.',
'Não se exige transferência da titularidade.',
'Localização não elimina relevância probatória.',
'Não há exigência de prévia ação judicial.'
]);
add(103,'Regime celetista apenas nominal; distinguir estabilidade e motivação da dispensa.','STF, Tema 1022, RE 688267',
'Empresa estatal pretende dispensar atualmente empregado concursado, sem ato formal motivado, porque ele não tem estabilidade do art. 41. No recorte do Tema 1022, essa ausência de estabilidade:',[
'não afasta o dever de motivar formalmente a dispensa, sem que isso imponha processo administrativo disciplinar.',
'dispensa motivação porque vínculo celetista torna a dispensa imune à tese.',
'exige transformar o vínculo em cargo efetivo antes de justificar a dispensa.',
'impõe provar justa causa trabalhista como única forma de motivação admitida.',
'substitui o ato motivado por aviso verbal, suficiente para empregado concursado.'
], 'O Tema 1022 exige motivação formal da dispensa de empregados concursados de estatais, com fundamento razoável, sem exigir processo administrativo ou enquadramento em justa causa trabalhista. O caso trata de dispensa atual, sem questão de modulação temporal anterior.',[
'A tese não depende de estabilidade do art. 41.',
'Não há conversão do emprego em cargo.',
'Fundamento não se limita à justa causa trabalhista.',
'O dever é de motivação em ato formal.'
]);
add(104,'Cargo definido por alternativa óbvia; aplicar provimento em carreira diversa.','STF, Súmula Vinculante 43',
'Lei permite a servidor estável ingressar sem novo concurso em carreira distinta, com atribuições e requisitos de escolaridade diferentes. O órgão chama a medida de aproveitamento. A estabilidade:',[
'não autoriza investidura em cargo de carreira diversa sem aprovação no concurso destinado ao seu provimento.',
'permite a passagem porque o concurso de origem valida ingresso em carreiras diferentes.',
'dispensa concurso se o cargo novo tiver remuneração superior, caracterizando promoção.',
'supre o requisito constitucional quando a lei usar a expressão aproveitamento.',
'autoriza ingresso se houver concordância da chefia das duas carreiras.'
], 'A SV 43 impede provimento que permita investidura, sem concurso específico, em cargo fora da carreira em que o servidor ingressou. A hipótese afasta mera reorganização de carreira equivalente. Estabilidade e rótulo legislativo não substituem o requisito constitucional.',[
'O concurso originário não habilita carreira diversa.',
'Remuneração maior não transforma o caso em promoção.',
'A denominação não sana o provimento vedado.',
'Concordância de chefias não supre concurso.'
]);
add(105,'Exclusividade de efetivo repetia 121; distinguir efetividade e estabilidade.','CF, art. 37, V; Lei 8.112/1990, art. 20, § 3º',
'Servidor federal ocupa cargo efetivo e está em estágio probatório. Pretende exercer função de confiança no órgão de origem; não há outra restrição legal no caso. A chefia nega apenas por faltar estabilidade. Quanto ao vínculo constitucional:',[
'cargo efetivo não se confunde com estabilidade, e o fundamento isolado não impede a função nas condições descritas.',
'estágio probatório torna o cargo comissionado, vedando a função até nova posse.',
'a função exige três anos de estabilidade anteriores, além do cargo efetivo.',
'o servidor deve abandonar o cargo para exercer função de confiança no órgão.',
'a função transforma o estágio em nomeação vitalícia e exige aprovação judicial.'
], 'A Constituição reserva a função ao ocupante de cargo efetivo, condição distinta da estabilidade. O art. 20, § 3º, permite ao servidor em estágio as funções descritas no órgão de lotação, sem prejuízo das limitações específicas de cessão, não discutidas aqui.',[
'Estágio não altera o cargo para comissão.',
'Não há essa exigência geral adicional.',
'Função não exige abandono do cargo efetivo.',
'Designação não cria vitaliciedade.'
]);
add(106,'Atribuições já cobertas em 278; aplicar reserva legal a servidores de carreira.','CF, art. 37, V',
'Gestor afirma que livre nomeação permite preencher cargos em comissão sem observar percentuais mínimos de ocupação por servidores de carreira previstos em lei. A liberdade de nomeação:',[
'não afasta os casos, condições e percentuais mínimos de carreira estabelecidos legalmente.',
'elimina a reserva porque ela só alcança funções de confiança, não cargos em comissão.',
'converte o percentual legal em recomendação, disponível ao gestor conforme sua preferência.',
'exige que os cargos sejam preenchidos por pessoas sem vínculo anterior, excluindo servidores.',
'permite afastar o percentual mediante ato interno de exoneração dos efetivos.'
], 'O art. 37, V, prevê preenchimento de cargos em comissão por servidores de carreira nos casos, condições e percentuais mínimos legais. Livre nomeação não é dispensa desses limites, nem exige excluir servidores da escolha.',[
'O texto também prevê reserva nos cargos em comissão.',
'Percentual legal não é recomendação facultativa.',
'Servidores de carreira podem ocupar esses cargos.',
'Exoneração não revoga o percentual legal.'
]);
add(108,'Temporariedade apenas definida; distinguir atividade permanente de necessidade excepcional.','CF, art. 37, IX; Lei 8.745/1993, art. 2º, II',
'Surto epidêmico transitório gera necessidade emergencial de pessoal federal, com previsão legal e prazo determinado. O parecer nega contratação temporária apenas porque assistência à saúde é atividade estatal permanente. A natureza da atividade:',[
'não exclui por si a contratação diante da necessidade temporária excepcional legalmente caracterizada.',
'impede a contratação mesmo que a emergência sanitária e os requisitos legais estejam comprovados.',
'dispensa previsão legal, porque assistência à saúde autoriza contratação temporária por decisão livre.',
'converte os contratados em ocupantes efetivos depois de cessar o surto.',
'torna a contratação permanente, dispensando o prazo e a contingência emergencial.'
], 'A atividade pública permanente pode enfrentar demanda temporária excepcional. A Lei 8.745 contempla assistência a emergências em saúde pública. Isso não autoriza substituir o quadro ordinário indefinidamente: permanecem os pressupostos legais e a duração delimitada.',[
'O caráter permanente da atividade não é impedimento isolado.',
'Previsão legal continua necessária.',
'Contratação temporária não gera efetivação.',
'Excepcionalidade não dispensa prazo.'
]);
add(109,'Acumulação pouco exigente; atualizar exceção de professor pela EC 138.','CF, art. 37, XVI, b, redação da EC 138/2025',
'Professor pretende acumular seu cargo com cargo administrativo de outra natureza. Há horários compatíveis e os demais requisitos constitucionais são observados. A comissão exige que o segundo cargo seja técnico ou científico. Na redação vigente:',[
'a exceção admite cargo de professor com outro de qualquer natureza, sem a antiga restrição técnica ou científica.',
'a exigência permanece porque cargo administrativo só pode ser acumulado se tiver conteúdo científico.',
'a exceção foi eliminada, permitindo-se apenas dois cargos de professor.',
'a compatibilidade autoriza acumular três cargos, incluindo o de professor.',
'a mudança dispensa verificar horários porque o segundo cargo não é docente.'
], 'A EC 138/2025 alterou a alínea b para permitir um cargo de professor com outro de qualquer natureza. Isso não elimina compatibilidade de horários e demais requisitos, nem amplia a exceção para três vínculos. A questão distingue a regra atual da redação anterior.',[
'A restrição anterior foi alterada.',
'A hipótese de professor com outro cargo permanece.',
'A exceção não autoriza três cargos.',
'Compatibilidade de horários continua exigida.'
]);
add(110,'Estágio associado a respostas sem relação; aplicar avaliação especial para estabilidade.','CF, art. 41, § 4º',
'Servidor efetivo completa três anos. O órgão sustenta que o tempo, isoladamente, dispensa avaliação especial de desempenho para adquirir estabilidade. Pelo art. 41, § 4º:',[
'a avaliação especial por comissão instituída para essa finalidade é condição obrigatória de aquisição.',
'o tempo substitui a comissão, tornando a avaliação mera recomendação.',
'a avaliação é exigida apenas para cargo em comissão, não para efetivo.',
'o interessado pode escolher entre avaliação e pagamento de taxa equivalente.',
'a avaliação transforma cargo efetivo em mandato político pelo prazo de exercício.'
], 'O texto constitucional exige avaliação especial de desempenho por comissão como condição para aquisição da estabilidade. Tempo e avaliação são elementos distintos; a questão não trata de omissão administrativa e seus efeitos jurisprudenciais, mas da alegada dispensa do requisito.',[
'O tempo não elimina a condição constitucional.',
'A regra se refere à aquisição de estabilidade.',
'Não existe substituição por taxa.',
'Avaliação não altera a natureza do cargo.'
]);
add(112,'Independência de instâncias repetida; aplicar prova emprestada ao PAD.','STJ, Súmula 591',
'PAD utiliza prova de processo judicial, com autorização do juízo competente e oportunidade de contraditório e defesa na apuração disciplinar. A defesa impugna apenas por ser prova emprestada. Segundo a Súmula 591:',[
'a origem judicial não impede seu uso nessas condições, sem dispensar valoração e garantias no PAD.',
'a prova é inadmissível porque cada esfera deve reproduzir integralmente a produção original.',
'a autorização dispensa contraditório no PAD e torna o conteúdo imune a contestação.',
'o empréstimo transfere ao juiz a competência de aplicar a penalidade administrativa.',
'a prova só pode ser usada se o servidor renunciar expressamente à defesa disciplinar.'
], 'A Súmula 591 admite prova emprestada no PAD quando autorizada pelo juízo competente e respeitados contraditório e ampla defesa. Admissibilidade não significa condenação automática, imunidade da prova ou deslocamento da competência disciplinar.',[
'Não há proibição geral do empréstimo.',
'As garantias continuam exigidas.',
'Competência disciplinar não é transferida.',
'Renúncia à defesa não é requisito.'
]);
add(113,'Acesso apenas remetia à lei; aplicar momento de comprovação de habilitação.','STJ, Súmula 266',
'Concurso civil sem regra especial válida exige diploma de habilitação para exercer o cargo. Candidato pretende apresentá-lo na posse, mas é excluído na inscrição apenas por ainda não tê-lo. Pela Súmula 266:',[
'o diploma ou habilitação legal deve ser exigido na posse, e não na inscrição, no recorte descrito.',
'a aprovação dispensa diploma também na posse, por comprovar conhecimento suficiente.',
'a exigência na inscrição prevalece por constar do edital, mesmo contrária ao regime aplicável.',
'o diploma deve ser apresentado depois do estágio probatório, não no ingresso.',
'a data depende exclusivamente da vontade da banca, sem parâmetro jurídico.'
], 'A Súmula 266 estabelece comprovação de diploma ou habilitação legal na posse, não na inscrição. O caso afasta regime especial que altere o exame. Isso não permite exercer o cargo sem habilitação nem torna o edital fonte capaz de afastar o requisito jurídico aplicável.',[
'A aprovação não substitui a habilitação na posse.',
'Edital não supera o parâmetro jurídico.',
'O prazo não é posterior ao estágio.',
'A banca deve observar os limites legais.'
]);
add(116,'Colaboração privada só definida; distinguir delegatário de cargo efetivo.','CF, art. 236, caput e § 3º',
'Aprovado em concurso recebe delegação de serviço notarial. Sustenta que o concurso o tornou titular de cargo efetivo da administração direta. No modelo constitucional:',[
'o serviço é exercido em caráter privado por delegação, e o concurso não transforma o delegatário em ocupante desse cargo.',
'o concurso torna a serventia órgão da União e seu titular servidor efetivo federal.',
'a delegação elimina a fiscalização judicial por caracterizar atividade privada.',
'a aprovação transfere a titularidade estatal do serviço ao patrimônio pessoal do delegado.',
'o ingresso depende de livre nomeação e não admite concurso no regime constitucional.'
], 'O art. 236 prevê exercício privado por delegação do Poder Público, com concurso de provas e títulos para ingresso na atividade. Concurso é requisito desse modelo, mas não o converte em provimento de cargo efetivo nem elimina fiscalização ou transfere titularidade estatal.',[
'Não há conversão da serventia em órgão federal.',
'O modelo preserva fiscalização judicial.',
'Delegação não privatiza a titularidade estatal.',
'A Constituição exige concurso para ingresso.'
]);
add(117,'Teoria da aparência como rótulo; separar proteção do terceiro e investidura.','Agente de fato; teoria da aparência',
'Terceiro de boa-fé recebe ato de pessoa que atua publicamente como agente, sob aparência institucional legítima. Depois se descobre irregularidade na investidura. A eventual proteção da confiança:',[
'pode preservar efeitos perante o terceiro sem tornar regular a investidura defeituosa do agente.',
'efetiva o agente no cargo porque boa-fé do destinatário substitui concurso ou nomeação válida.',
'elimina a possibilidade de apurar responsabilidade de quem produziu a irregularidade.',
'impede examinar as circunstâncias concretas, bastando o próprio agente afirmar legitimidade.',
'transforma o ato em contrato privado entre agente e destinatário, fora da imputação institucional.'
], 'A proteção da aparência institucional e da boa-fé pode justificar preservar efeitos em favor do terceiro. Não convalida por si investidura inválida, não efetiva o agente nem impede controle e responsabilização. A análise depende das circunstâncias efetivas de confiança.',[
'Boa-fé alheia não regulariza investidura.',
'Proteção do terceiro não cria imunidade.',
'Aparência exige exame do contexto institucional.',
'Não há conversão automática em contrato privado.'
]);
add(118,'A comparação com a 41 detectou repetição; aplicar medida ressarcitória e vedar acréscimo punitivo sem base.','CF, art. 37, § 6º; Código Civil, art. 944',
'Estado paga R$ 100 mil à vítima e prova responsabilidade dolosa do agente. Sem outros prejuízos, encargos acessórios ou fundamento sancionatório, pede R$ 200 mil no regresso para puni-lo. No recorte ressarcitório:',[
'o dolo permite o regresso, mas não justifica duplicar a reparação além do prejuízo de R$ 100 mil delimitado.',
'o dolo impõe duplicação do valor, independentemente da extensão do prejuízo ressarcido.',
'o pagamento à vítima elimina a responsabilidade regressiva, mesmo com dolo do agente comprovado.',
'o valor deve ser repartido ao meio com a vítima, que conserva obrigação regressiva de R$ 50 mil.',
'o regresso exige cobrar também da vítima a quantia que recebeu antes de alcançar o agente.'
], 'Regresso busca ressarcir o prejuízo suportado pelo Estado quando presentes seus pressupostos. A indenização mede-se pela extensão do dano. Dolo não cria, sem base própria, multa civil arbitrária. O enunciado afasta outras parcelas para delimitar a diferença entre reparação e punição.',[
'Dolo não cria a duplicação sugerida.',
'O pagamento é compatível com o regresso.',
'A vítima não deve suportar essa repartição.',
'Não se exige devolver a indenização ao Estado.'
]);

add(119,'Probidade apenas descrita por sinônimos; aplicar comunicação de irregularidade da chefia.','Lei 8.112/1990, art. 116, VI',
'Servidor toma conhecimento funcional de irregularidade com suspeita de participação da chefia imediata. Ela exige que nenhuma outra autoridade seja informada. Segundo o dever estatutário:',[
'a suspeita autoriza levar o fato a outra autoridade competente para apuração, na forma legal.',
'a chefia suspeita pode impedir a comunicação porque o dever de lealdade é pessoal ao superior.',
'o fato só pode ser comunicado depois de condenação penal da chefia.',
'o servidor deve manter silêncio se ainda não puder aplicar pessoalmente uma sanção.',
'a comunicação a autoridade competente depende de autorização escrita do suspeito.'
], 'O art. 116, VI, prevê ciência ao superior e, havendo suspeita de envolvimento deste, a outra autoridade competente para apuração. Lealdade institucional não impõe ocultar irregularidade nem confere ao suspeito poder de impedir a notícia.',[
'A lealdade institucional não é silêncio ao superior.',
'A notícia antecede a apuração e condenação.',
'Noticiar não exige competência para sancionar.',
'Não se exige autorização do suspeito.'
]);
add(251,'Distrator genérico e fiscalização já definida; cobrar acesso fiscal a dados.','Lei 8.987/1995, art. 30, caput',
'Concessionária recusa acesso fiscal do concedente a dados de administração e contabilidade ligados ao serviço. Invoca natureza privada para impedir a verificação. Na fiscalização legal:',[
'o concedente pode acessar os dados previstos em lei, sem que a personalidade privada crie imunidade fiscalizatória.',
'o acesso se limita aos anúncios públicos, excluídos dados contábeis do serviço.',
'a concessionária escolhe unilateralmente quais dados legais de fiscalização serão disponibilizados.',
'o concedente deve adquirir participação societária antes de examinar dados do serviço.',
'o contrato elimina a fiscalização durante a execução, deixando-a para depois da extinção.'
], 'O art. 30 assegura ao concedente acesso a dados de administração, contabilidade, recursos técnicos, econômicos e financeiros da concessionária. Personalidade privada não exclui esse controle, que deve observar finalidade e regime legal de acesso.',[
'A lei prevê acesso além de anúncios.',
'Não há escolha unilateral contra a fiscalização legal.',
'Participação societária não é requisito.',
'O controle também ocorre durante a execução.'
]);
add(252,'Opção sem relação com encampação; aplicar requisito de indenização prévia.','Lei 8.987/1995, art. 37',
'Lei específica autoriza encampação por interesse público durante a concessão. O concedente decide retomar o serviço antes de pagar a indenização cabível, prometendo defini-la depois. Quanto à sequência legal:',[
'a autorização não dispensa o prévio pagamento da indenização cabível à encampação.',
'a indenização é posterior porque lei autorizativa substitui o pagamento prévio.',
'a promessa de negociar equivale ao pagamento para os efeitos da retomada.',
'o interesse público dispensa indenização se não houver falta da concessionária.',
'a falta de pagamento converte automaticamente a encampação em caducidade.'
], 'A encampação exige lei autorizativa específica e prévio pagamento da indenização na forma legal. A retomada por interesse público não se confunde com caducidade por inadimplemento. Autorização legislativa e promessa de pagamento não substituem a condição patrimonial prévia.',[
'São exigências distintas e cumulativas.',
'Prometer negociar não é pagar previamente.',
'Interesse público não elimina a indenização cabível.',
'Não há conversão automática em outro instituto.'
]);
add(253,'Nome do instituto apenas reconhecido; aplicar chance de correção das falhas.','Lei 8.987/1995, art. 38, § 3º',
'Concedente pretende instaurar processo de inadimplência para caducidade sem comunicar detalhadamente as falhas e sem dar prazo para correção. Alega que bastará defesa depois. O § 3º exige:',[
'comunicação detalhada dos descumprimentos e prazo para corrigir falhas antes da instauração indicada.',
'apenas defesa na decisão final, que substitui a oportunidade prévia de correção.',
'indenização prévia como única condição para instaurar a inadimplência.',
'prévia sentença penal contra os dirigentes para comunicar as falhas.',
'retificar o contrato para retirar todas as obrigações descumpridas antes do processo.'
], 'A lei veda instaurar esse processo sem comunicação detalhada e prazo para corrigir as falhas e enquadrar-se nos termos contratuais. A defesa no procedimento não substitui essa providência antecedente. Não se importam requisitos de encampação ou de responsabilidade criminal.',[
'Defesa posterior não substitui a etapa exigida.',
'Indenização prévia é questão de outro instituto.',
'Sentença criminal não é condição dessa comunicação.',
'A lei exige correção, não eliminação das obrigações.'
]);
add(254,'Reversão só identificada; aplicar parcela de investimento não amortizada.','Lei 8.987/1995, art. 36',
'Investimento de R$ 1 milhão em bem reversível, feito para continuidade do serviço, está 40% amortizado no termo da concessão. Considerando apenas esse investimento e a regra do art. 36, a base remanescente é:',[
'R$ 600 mil, referentes à parcela ainda não amortizada do investimento considerado.',
'R$ 1 milhão, correspondente ao investimento integral sem desconto da amortização.',
'R$ 400 mil, correspondentes à parcela já amortizada durante a concessão.',
'R$ 1,4 milhão, pela soma do investimento com a parcela já amortizada.',
'zero, porque o término do prazo elimina a parcela não amortizada do bem reversível.'
], 'A reversão no termo contratual envolve indenização das parcelas de investimentos vinculados a bens reversíveis ainda não amortizadas ou depreciadas, nas condições legais. No recorte, 60% de R$ 1 milhão permanecem não amortizados: R$ 600 mil. Não se inclui dupla remuneração da parcela já recuperada.',[
'Desconsidera a recuperação parcial já ocorrida.',
'Indeniza a parte recuperada, não a remanescente.',
'Soma parcela recuperada em vez de descontá-la.',
'O término não elimina a regra indenizatória.'
]);
add(255,'Titularidade repetida na 50; distinguir destinatários de concessão e permissão.','Lei 8.987/1995, art. 2º, II e IV',
'Edital de concessão comum de serviço público admite pessoa física individual, invocando previsão de pessoa física na permissão. No regime das duas figuras:',[
'a concessão é delegada a pessoa jurídica ou consórcio de empresas; a previsão da permissão não altera esse requisito.',
'a permissão amplia o rol da concessão, permitindo pessoa física pelo mesmo edital.',
'a concessão exige pessoa física, ficando pessoa jurídica restrita à permissão.',
'a forma do delegado é irrelevante se o interessado pagar a tarifa inicial.',
'a pessoa física passa a ter personalidade jurídica ao apresentar proposta na concessão.'
], 'A lei distingue concessão a pessoa jurídica ou consórcio de empresas e permissão a pessoa física ou jurídica nas condições próprias. Não se transporta o rol de uma figura para outra. Participar do certame ou pagar valor não cria pessoa jurídica.',[
'Os requisitos das figuras não se confundem.',
'A proposta inverte os destinatários legais.',
'Pagamento não afasta requisito de elegibilidade.',
'Proposta não cria personalidade jurídica.'
]);
add(257,'Proporcionalidade repetida e opção genérica; aplicar não reconhecimento tácito dos fatos.','Lei 9.784/1999, art. 27',
'Interessado não atende intimação administrativa. A autoridade considera esse silêncio confissão dos fatos e renúncia ao direito discutido, sem outra previsão específica. Pela Lei 9.784:',[
'o desatendimento não importa reconhecimento da verdade dos fatos nem renúncia a direito.',
'o silêncio equivale a confissão e dispensa avaliar as provas disponíveis.',
'a ausência elimina a possibilidade de defesa nas etapas subsequentes do processo.',
'a intimação transfere ao interessado o dever de redigir a decisão final.',
'o órgão deve deferir automaticamente o pedido, mesmo com requisitos ausentes.'
], 'O art. 27 afasta reconhecimento dos fatos e renúncia a direito pelo desatendimento à intimação. No prosseguimento, devem ser garantidos contraditório e ampla defesa. Isso não significa deferimento automático nem dispensa de apreciar os elementos do processo.',[
'A lei afasta essa confissão automática.',
'Garantias permanecem no prosseguimento.',
'O dever de decidir continua administrativo.',
'Não há aprovação automática pelo silêncio.'
]);
add(258,'Direito de vista apenas repetido; examinar manifestação final após instrução.','Lei 9.784/1999, art. 44',
'Concluída instrução de processo federal, a autoridade recusa manifestação do interessado antes de decidir, porque ele já participou da produção das provas. Sem regra especial diversa, o art. 44:',[
'assegura direito de manifestação após a instrução, no prazo legal aplicável.',
'considera a participação nas provas substitutiva da manifestação final.',
'exige que o interessado recorra antes de conhecer a decisão para poder manifestar-se.',
'limita o direito de manifestação ao advogado do órgão, excluindo o interessado.',
'converte a manifestação final em audiência pública com participação obrigatória de terceiros.'
], 'O art. 44 assegura ao interessado manifestação após a instrução, em prazo máximo de dez dias, salvo outro legalmente fixado. Participação na prova e oportunidade final são garantias diferentes. Não se exige recurso antecipado nem audiência pública para exercê-la.',[
'As duas oportunidades não são equivalentes.',
'Recurso anterior à decisão não é requisito.',
'O direito pertence ao interessado.',
'Não se confunde com audiência pública.'
]);
add(259,'Dever de decidir com distratores óbvios; distinguir perda de objeto e silêncio.','Lei 9.784/1999, arts. 48 e 52',
'Fato superveniente torna impossível o objeto de requerimento. O órgão pretende apenas deixar o processo sem decisão porque não há mais utilidade no mérito. A providência legal é:',[
'examinar e declarar a extinção cabível de forma expressa, em vez de usar a perda de objeto como justificativa de silêncio.',
'presumir deferimento do objeto impossível pela falta de decisão.',
'dispensar registro da extinção, pois o fato superveniente substitui o ato decisório.',
'transferir o processo ao requerente para que ele pratique decisão em nome do órgão.',
'manter o processo indefinidamente aberto porque impossibilidade de objeto impede extinção administrativa.'
], 'A Lei 9.784 prevê dever de decidir e possibilidade de declarar extinto o processo quando seu objeto se tornar impossível, inútil ou prejudicado por fato superveniente. A hipótese permite decisão terminativa fundamentada, não abandono silencioso do expediente.',[
'Não há deferimento presumido nessa hipótese.',
'O fato não substitui o ato de extinção.',
'O requerente não assume a competência decisória.',
'A lei admite extinção por impossibilidade.'
]);
add(260,'Motivação genérica com preenchimento; aplicar consequências práticas e alternativas.','LINDB, art. 20 e parágrafo único',
'Decisão restritiva invoca apenas valor abstrato de interesse público, sem considerar consequências práticas ou justificar adequação e necessidade diante das alternativas. Na LINDB:',[
'a fundamentação deve enfrentar essas consequências e justificar a medida conforme as alternativas pertinentes.',
'o valor abstrato torna dispensável examinar consequências da escolha administrativa.',
'a previsão de consequência desfavorável proíbe adotar medida restritiva em cada caso.',
'a autoridade pode substituir o exame por sua preferência técnica não explicitada.',
'a indicação de interesse público transfere ao interessado o dever exclusivo de motivar a decisão.'
], 'O art. 20 impede decidir com base em valores abstratos sem considerar consequências práticas. Sua motivação deve demonstrar necessidade e adequação, inclusive diante de alternativas. Não há proibição geral de medidas restritivas, mas dever de justificar juridicamente a escolha.',[
'O valor abstrato não dispensa o exame.',
'Consequência desfavorável não é veto universal.',
'Preferência oculta não é fundamentação.',
'Motivar é dever da autoridade decisora.'
]);
add(261,'Conceito de polícia já coberto; aplicar atuação preventiva sem infração prévia.','CTN, art. 78; polícia administrativa preventiva',
'Norma válida exige inspeção sanitária antes do início de atividade de risco. O interessado sustenta que só pode haver polícia administrativa depois de cometida infração. No recorte:',[
'a fiscalização pode ser preventiva; não depende de infração já consumada para controlar as condições legais.',
'a polícia administrativa se limita à punição posterior, vedada inspeção anterior ao funcionamento.',
'a inspeção prévia converte o estabelecimento em concessionária do órgão fiscalizador.',
'a prevenção só pode ser exercida por juiz criminal, não por autoridade administrativa competente.',
'o controle deixa de ser polícia se a atividade não tiver contrato com o poder público.'
], 'A polícia administrativa inclui condicionamento e prevenção de riscos, além de fiscalização e sanção cabíveis. A norma e a competência da hipótese autorizam controle prévio, sem contrato especial ou infração consumada. Não se trata de investigar crime.',[
'A atuação não é apenas sancionatória posterior.',
'Inspeção não cria concessão de serviço.',
'Prevenção administrativa não é competência exclusiva judicial.',
'Contrato não é requisito da sujeição geral.'
]);
add(262,'A comparação com a 26 detectou repetição; separar dispensa de ordem prévia e controle posterior.','CF, art. 5º, XXXV; autoexecutoriedade',
'Medida de polícia pode ser materialmente executada sem ordem judicial prévia nas condições legais do caso. A autoridade conclui que essa autoexecutoriedade também impede exame judicial posterior do alegado excesso na execução. A conclusão:',[
'amplia indevidamente o atributo: execução direta não exclui controle judicial de legalidade e dos excessos alegados.',
'está correta porque a dispensa de ordem prévia elimina a jurisdição sobre a execução.',
'está correta se houver decisão administrativa interna, que substitui o controle judicial.',
'é incorreta porque autoexecutoriedade exige sentença judicial autorizadora para existir.',
'está correta enquanto o particular não obtiver consentimento do fiscal para questionar o excesso.'
], 'Autoexecutoriedade permite execução administrativa direta em hipóteses próprias; não é imunidade à jurisdição. A ausência de ordem prévia não impede controle posterior de legalidade, proporcionalidade ou responsabilidade. Também não se pode redefinir o atributo exigindo sentença prévia em cada hipótese.',[
'Execução direta não elimina acesso à jurisdição.',
'Decisão interna não substitui controle judicial.',
'Ordem judicial prévia não define o atributo.',
'O fiscal não autoriza o acesso ao Judiciário.'
]);

add(263,'Coercibilidade confundida com ausência de limites; aplicar resistência e força necessária.','Poder de polícia; coercibilidade e proporcionalidade',
'Medida de polícia tem execução direta legalmente autorizada, com necessidade demonstrada. O destinatário resiste e a equipe usa apenas força estritamente necessária, sob controle posterior. A falta de concordância do destinatário:',[
'não impede por si a imposição coercitiva, preservados os pressupostos e limites indicados.',
'elimina a competência de execução direta mesmo quando autorizada e necessária.',
'exige converter a medida administrativa em condenação criminal antes da execução.',
'autoriza ampliar a força além da necessidade como punição pela resistência.',
'faz a medida deixar de ser estatal e tornar-se ajuste privado entre as partes.'
], 'Coercibilidade permite imposição nos limites legais mesmo sem concordância. O caso fixa autorização de execução e uso necessário de força, sem eliminar motivação, proporcionalidade ou controle. Resistência não é licença para punição informal ou excesso.',[
'Concordância não é requisito universal.',
'Não se exige essa conversão criminal.',
'Resistência não autoriza excesso punitivo.',
'A natureza da medida não se torna privada.'
]);
add(266,'Controle interno só identificado; aplicar avaliação de metas e resultados.','CF, art. 74, I e II',
'Unidade federal de controle interno limita seu trabalho à conferência formal de assinaturas e recusa avaliar metas do plano plurianual e resultados de eficácia e eficiência. Pela Constituição, esse recorte:',[
'é insuficiente diante das funções de avaliação e de controle de resultados previstas no art. 74.',
'é completo porque resultados são matéria exclusiva de preferência política sem controle interno.',
'é completo se as assinaturas forem autênticas, pois autenticidade prova eficácia do programa.',
'é insuficiente porque controle interno deve substituir o Congresso no julgamento das contas presidenciais.',
'é completo quando existe TCU, pois controle externo exclui avaliação interna de resultados.'
], 'O art. 74 inclui avaliação de metas do PPA, execução de programas e orçamentos, legalidade e resultados quanto a eficácia e eficiência. Controle formal não esgota essas funções. A coexistência de TCU não elimina controle interno nem transfere competências de julgamento.',[
'Resultados também integram o controle interno.',
'Assinatura não prova eficácia ou eficiência.',
'Não há essa substituição do Congresso.',
'Os controles coexistem constitucionalmente.'
]);
add(267,'Órgãos de controle já conhecidos; distinguir sustação de contrato.','CF, art. 71, §§ 1º e 2º',
'TCU identifica irregularidade contratual que exige a sustação, e o procedimento constitucional segue sua fase inicial própria. Sem ainda haver inércia dos órgãos constitucionalmente acionados, o ato de sustação do contrato:',[
'é adotado diretamente pelo Congresso Nacional, que solicita de imediato as medidas cabíveis ao Executivo.',
'é adotado pelo TCU pelo mesmo rito inicial de sustação de ato administrativo, sem distinção para contrato.',
'depende de decisão prévia do juiz criminal sobre o contratado.',
'é praticado exclusivamente pela empresa contratada como revisão de sua proposta.',
'é atribuído ao Ministério Público, que substitui o Congresso nessa providência.'
], 'A Constituição distingue o contrato: a sustação é adotada diretamente pelo Congresso, com solicitação imediata ao Executivo. Há disciplina posterior para inércia por noventa dias, não configurada no comando. Não se deve transportar sem ressalva o rito de sustação de atos.',[
'A Constituição diferencia a hipótese contratual.',
'Condenação criminal não é condição do rito.',
'O contratado não exerce essa competência.',
'O Ministério Público não substitui o Congresso.'
]);
add(269,'Controle social com resposta nominal; aplicar ausência de exigência de motivo no acesso.','Lei 12.527/2011, art. 10, § 3º',
'Cidadão identificado pede informação pública delimitada para acompanhar execução de programa. Órgão exige que demonstre os motivos pessoais do pedido antes de analisá-lo. Sem sigilo incidente, essa exigência:',[
'contraria a vedação de exigir os motivos determinantes da solicitação de informação de interesse público.',
'é necessária porque controle social exige comprovar lesão individual prévia.',
'é válida se o órgão discordar da crítica que o cidadão pretende formular.',
'substitui a identificação do requerente e permite exigir justificativa ideológica.',
'é obrigatória quando o pedido trata de execução de programa financiado por tributos.'
], 'A LAI veda exigências relativas aos motivos determinantes do pedido de informação de interesse público. Identificação e especificação do objeto são questões diferentes. Controle social não pressupõe lesão individual nem aprovação da intenção crítica do requerente.',[
'Lesão pessoal não é requisito de acesso.',
'Discordância não legitima a barreira.',
'Motivos não substituem identificação e objeto.',
'Financiamento tributário não cria a exigência.'
]);
add(270,'Autotutela repetida em 38; distinguir revisão própria e acesso à jurisdição.','CF, art. 5º, XXXV; STF, Súmula 473',
'Particular questiona lesão causada por ato administrativo. O ente afirma que sua autotutela reserva a revisão à própria Administração e impede ação judicial antes de esgotar recursos, sem hipótese constitucional ou legal especial no caso. A tese:',[
'não procede; a autotutela não cria reserva exclusiva de controle nem exigência geral de esgotamento administrativo.',
'procede porque o poder de rever atos próprios elimina jurisdição sobre esses atos.',
'procede se houver duas instâncias administrativas, que substituem o acesso judicial.',
'não procede porque a ação judicial converte os recursos administrativos em decisões judiciais.',
'procede se o ato estiver publicado, momento em que sua legalidade se torna imutável.'
], 'Autotutela e controle judicial coexistem. A Administração pode rever seus atos nos limites legais, mas isso não exclui apreciação judicial da lesão ou ameaça nem cria exigência geral de esgotamento administrativo. A hipótese afasta regimes especiais que demandariam outro exame.',[
'Revisão própria não exclui jurisdição.',
'Instâncias administrativas não substituem a garantia.',
'Não há conversão de natureza dos recursos.',
'Publicação não torna o ato imutável.'
]);
add(272,'Regresso repetido em 118; aplicar prescritibilidade do ilícito civil.','STF, Tema 666, RE 669069',
'Estado busca ressarcimento por dano decorrente de ilícito civil culposo, sem ato doloso tipificado de improbidade. Alega que a titularidade pública do crédito torna a pretensão imprescritível. Quanto a essa razão:',[
'ela não procede: reparação por ilícito civil contra a Fazenda é prescritível, sem definir aqui o prazo concreto.',
'ela procede porque crédito público de reparação não se submete a prescrição.',
'ela procede se o causador for servidor, pois o cargo elimina o prazo.',
'ela não procede porque pretensão estatal deve ser julgada somente no juízo criminal.',
'ela procede se a ação receber o nome de regressiva, independentemente da natureza do ilícito.'
], 'O Tema 666 afirma prescritibilidade da ação de reparação de danos à Fazenda decorrente de ilícito civil. Isso se distingue do ressarcimento fundado em ato doloso tipificado de improbidade. A questão afasta essa hipótese e não fixa prazo sem examinar o regime pertinente.',[
'Titularidade pública não cria essa imunidade.',
'O vínculo funcional não afasta a tese.',
'Ilícito civil não exige julgamento criminal exclusivo.',
'O nome da ação não muda a natureza da pretensão.'
]);
add(273,'Dano ausente apenas repetia requisito; distinguir cronologia e causalidade.','CF, art. 37, § 6º; nexo causal',
'Autor prova prejuízo e ato estatal anterior, mas não demonstra ligação entre ambos além da sequência temporal. Sustenta que a responsabilidade objetiva transforma anterioridade em nexo causal. A conclusão:',[
'não procede; a sucessão temporal isolada não substitui a ligação causal exigida para imputar o prejuízo.',
'procede porque objetividade converte atos anteriores em causas jurídicas do dano posterior.',
'procede se o autor não souber identificar outro causador, dispensada conexão demonstrada.',
'não procede porque responsabilidade objetiva impede indenizar dano material.',
'procede se o ato anterior for administrativo, mesmo alheio ao resultado provado.'
], 'Responsabilidade objetiva dispensa culpa nos pressupostos próprios, não nexo causal. Demonstrar que um ato precedeu o prejuízo não prova, isoladamente, que o causou. A falta de explicação alternativa do autor tampouco cria automaticamente a imputação.',[
'Objetividade não equivale a causalidade presumida por data.',
'Ignorar outra causa não prova a ligação exigida.',
'Dano material pode ser reparável.',
'Natureza administrativa não supre conexão causal.'
]);
add(274,'Culpa exclusiva da vítima repetida em 192; testar fortuito interno da prestação.','Lei 8.987/1995, art. 25; fortuito interno',
'Falha mecânica inerente à operação de ônibus concedido causa dano a passageiro, com nexo comprovado. A concessionária a chama de fortuito interno e afirma que a imprevisibilidade basta para excluir sua responsabilidade. Nesse recorte:',[
'o caráter interno ao risco da prestação não afasta por si a responsabilidade objetiva perante o passageiro.',
'a imprevisibilidade exclui o nexo mesmo quando o evento integra o risco próprio da operação.',
'o defeito transfere automaticamente o dever de indenizar ao passageiro transportado.',
'a falha interna extingue a concessão e elimina a responsabilidade pelos danos anteriores.',
'a responsabilidade depende de provar dolo da direção da concessionária na falha mecânica.'
], 'Fortuito interno é evento ligado ao risco da atividade e não se equipara, por sua mera imprevisibilidade, a causa externa que rompa o nexo. O caso fixa conexão com a prestação e dano ao passageiro. O regime objetivo não exige dolo da direção para essa reparação.',[
'Imprevisibilidade não basta para romper o nexo interno.',
'O passageiro não assume esse dever por sofrer o dano.',
'Não há extinção automática nem apagamento dos danos.',
'O regime não exige dolo da direção.'
]);
add(56,'Alternativa com palavra absoluta e classificação muito simples; aplicar forma societária da empresa pública.','DL 200/1967, art. 5º, II; Lei 13.303/2016, art. 3º',
'Empresa pública de capital integralmente público adota forma societária admitida em direito, diferente de sociedade anônima, respeitada a disciplina de sua instituição. Parecer a rejeita apenas por exigir a mesma forma da sociedade de economia mista. A exigência:',[
'não decorre dessa equiparação; a empresa pública não está submetida à exigência geral de forma anônima própria da sociedade de economia mista.',
'é correta porque personalidade privada impõe forma anônima a empresa pública e sociedade de economia mista.',
'é correta porque capital integralmente público transforma a empresa em autarquia societária.',
'é incorreta porque empresa pública não depende de autorização legal para sua instituição.',
'é correta se houver mais de um titular público do capital, situação que impõe participação privada.'
], 'A empresa pública possui personalidade privada e capital público e pode assumir forma admitida em direito compatível com sua disciplina. A sociedade de economia mista exige sociedade anônima. Isso não dispensa autorização legal nem transforma pluralidade de participantes públicos em capital privado.',[
'Personalidade privada não impõe essa forma geral.',
'Capital público não cria personalidade autárquica.',
'A autorização legislativa continua exigida.',
'Pluralidade de titulares públicos não exige capital privado.'
]);

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Administrativo_Ajustes_2026-12-11.json'));
const target=plan.provisionalPreservationChecks,expected=new Set(target.map(x=>x.number));
const preservedReasons=new Map([
[35,'Contrasta finalidade e competência, com opções jurídicas relacionadas; mantém-se como item fundamental.'],
[46,'Compara modalidades legais, regimes anteriores e procedimentos auxiliares; lista de revisão válida.'],
[51,'Distingue órgãos diretos, entidades indiretas e colaboradores; preservado como base de classificação.'],
[54,'Verifica personalidade autárquica, em nível fundamental, com distinção de regime jurídico.'],
[56,'Compara capital e personalidade da empresa pública; base conceitual mantida.'],
[66,'Identifica os modelos público e privado do consórcio sem generalizar sua personalidade.'],
[67,'Identifica o regime autárquico especial das agências federais; referência fundamental mantida.'],
[68,'Associa agência executiva a contrato de gestão e demais requisitos, sem afirmar suficiência isolada.'],
[72,'Distingue titularidade irrenunciável e exercício delegado/avocado; base conceitual válida.'],
[75,'Exige autorização legislativa para subsidiária sem afirmar que cada operação exige lei individual.'],
[77,'Delimita atividade econômica e ressalvas legais do regime privado; útil para distinguir prerrogativas estatais.'],
[101,'Identifica Ministro como agente político, sem estender essa classificação a todo comissionado.'],
[102,'Distingue regime estatutário e contratual como conceito introdutório do tema.'],
[107,'Mantém concurso como regra constitucional e esclarece ressalva de cargos em comissão.']
]);
preservedReasons.delete(56);preservedReasons.delete(77);
if(rows.length!==86||new Set(rows.map(r=>r.n)).size!==86||rows.some(r=>!expected.has(r.n)))throw Error('Seleção de reescritas divergente');
if(target.some(x=>!rows.some(r=>r.n===x.number)&&!preservedReasons.has(x.number)&&![77,114].includes(x.number)))throw Error('Item sem decisão');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-administrativo').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Opções inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'administrativo-fechamento-20261212'},decision:'rewrite_after_individual_reading',finding:r.finding,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);
 const keys=new Map(items.map(x=>[x.question.number,x.question.answer]));
 const selected=target.map(x=>({n:x.number,a:keys.get(x.number)||previous.get(x.number).answer})).sort((a,b)=>a.n-b.n).map(x=>x.a);
 if(counts.every(n=>n>=14&&n<=20)&&maxRun(answers)<=3&&maxRun(selected)<=3)break;items=null;
}
if(!items)throw Error('Falha de distribuição');
const old114=previous.get(114),q114={...old114,options:old114.options.map(o=>o.letter==='C'?{...o,text:'Tribunal Superior Eleitoral.'}:o),contentVersion:'administrativo-fechamento-20261212'};
items.push({question:q114,decision:'repair_distractor_only',finding:'A alternativa Congresso Nacional sugeria Ministros do Congresso, categoria institucional inexistente; substituída por tribunal comparável.',legalBasis:'CF, art. 37, XI',rationales:q114.options.map(o=>({letter:o.letter,correct:o.letter===q114.answer,reason:o.letter===q114.answer?q114.explanation:'O teto geral constitucional não adota como parâmetro o subsídio desse órgão.'}))});
const old77=previous.get(77),q77={...old77,options:old77.options.map(o=>o.letter==='A'?{...o,text:'ao regime de precatórios, por bastar o controle estatal da empresa.'}:o),contentVersion:'administrativo-fechamento-20261212'};
items.push({question:q77,decision:'repair_distractor_only',finding:'Substituída formulação absoluta por hipótese jurídica precisa sobre controle estatal e precatórios, sem mudar o gabarito ou a regra central.',legalBasis:'CF, arts. 100 e 173, § 1º, II',rationales:q77.options.map(o=>({letter:o.letter,correct:o.letter===q77.answer,reason:o.letter===q77.answer?q77.explanation:'A prerrogativa ou dispensa alegada não decorre por si da participação estatal no regime da hipótese.'}))});
const decisions=target.map(x=>{const item=items.find(r=>r.question.number===x.number);return{id:x.id,number:x.number,decision:item?.decision||'preserve_foundational_item',reason:item?.finding||preservedReasons.get(x.number),legalBasis:item?.legalBasis||({35:'Lei 9.784/1999, art. 2º',46:'Lei 14.133/2021, art. 28',51:'DL 200/1967, art. 4º',54:'DL 200/1967, art. 5º, I',56:'Lei 13.303/2016, art. 3º',66:'Lei 11.107/2005, arts. 1º e 6º',67:'Lei 13.848/2019, art. 3º',68:'Lei 9.649/1998, art. 51',72:'Lei 9.784/1999, art. 11',75:'CF, art. 37, XX',77:'CF, art. 173, § 1º, II',101:'CF, arts. 76 e 87',102:'Lei 8.112/1990, arts. 1º a 3º',107:'CF, art. 37, II'})[x.number]};});
const sources=[
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc138.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm',
'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm',
'https://www.stf.jus.br/arquivo/informativo/documento/informativo1084.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13303.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8987compilada.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11107.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13848.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9649cons.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l9637.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8745cons.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del0200.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4245763&numeroTema=1022',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4511459&numeroProcesso=789874&numeroTema=569',
'https://portal.stf.jus.br/processos/detalhe.asp?incidente=4312969',
'https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4189164&numeroProcesso=669069&numeroTema=666',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?b=SUMU&livre=591',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?b=SUMU&livre=266',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=17%2F04%2F2024&num_registro=202303161671',
"https://www2.camara.leg.br/legin/fed/lei/2005/lei-11107-6-abril-2005-536328-publicacaooriginal-26791-pl.html",
"https://scon.stj.jus.br/SCON/sumstj/toc.jsp?livre=%27266%27.num."
];
fs.writeFileSync('dist/assets/administrativo-fechamento-20261212.js','// Fechamento dos 100 provisórios: 86 reescritas e dois distratores reparados.\nexport const administrativoFechamento20261212 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Administrativo_Fechamento_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,audited:100,rewritten:86,distractorRepairs:2,preserved:12,method:"Leitura integral dos 100 originais; decisão individual sobre precisão normativa, coerência sintática, força dos distratores, repetição e aplicação. Comparação textual com os demais 200, leitura dirigida de pares próximos e conferência dos relatórios anteriores. Reescritas resolvidas com razões específicas de descarte.",sources,decisions,items,limits:'Itens fundamentais foram preservados como base do conjunto; não se exige dificuldade idêntica. Auditoria editorial e normativa, sem calibração psicométrica ou garantia de erro zero. A confirmação de publicação fica em relatório próprio.'},null,2)+'\n');
console.log(JSON.stringify({audited:100,rewritten:86,distractorRepairs:2,preserved:12,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
