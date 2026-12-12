import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='bf68fb9',temp='dist/assets/.administrativo-l2-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons)=>rows.push({n,basis,finding,stem,options,explanation,reasons});
add(131,'Tipicidade dos atos administrativos; legalidade','Definição nominal com distratores pessoais; examinar sanção unilateral inventada.',
'Gestor cria, por despacho, sanção unilateral sem correspondência com as figuras sancionatórias previstas no regime aplicável. Alega que a tipicidade só interessa ao Direito Penal. No plano dos atos administrativos restritivos:',[
'a necessidade de correspondência jurídica da figura impede inventar essa sanção apenas por conveniência do gestor.',
'a tipicidade é dispensável porque a finalidade pública transforma o despacho em fonte suficiente de nova sanção.',
'a tipicidade só é exigida para contratos, ficando atos unilaterais restritivos sujeitos à vontade da autoridade.',
'a publicação do despacho cria o tipo sancionatório, mesmo sem fundamento no regime legal da atividade.',
'a concordância de parte dos fiscalizados torna a sanção típica para os demais, independentemente de previsão jurídica.'
], 'Tipicidade vincula a atuação unilateral restritiva às figuras e aos efeitos admitidos pelo ordenamento. No caso de sanção, não basta invocar conveniência ou finalidade pública para criar consequência punitiva sem base jurídica. Isso não implica proibir negócios administrativos admitidos em seu regime próprio.',[
'Finalidade não cria competência normativa sancionadora ausente.',
'Inverte o campo de incidência da tipicidade cobrada.',
'Publicação não substitui fundamento jurídico da sanção.',
'Anuência de alguns não autoriza impor sanção nova aos demais.'
]);
add(132,'Atos vinculados; Lei 9.784/1999, art. 2º','A lei manda era repetido sem distinguir análise de requisitos e escolha de mérito.',
'Lei determina deferimento quando preenchidos requisitos objetivos. A instrução confirma todos eles, mas a autoridade indefere por considerar inconveniente ampliar o número de beneficiários, sem outra hipótese legal de recusa. A decisão:',[
'introduz escolha de mérito não conferida pela lei, que vinculou o deferimento ao preenchimento dos requisitos.',
'é válida porque a competência para verificar os requisitos inclui poder para recusar mesmo após reconhecê-los.',
'é válida se motivada, pois fundamentação de conveniência transforma competência vinculada em discricionária.',
'é válida pelo princípio da eficiência, que permite substituir requisito legal por limite quantitativo não previsto.',
'é inválida apenas se faltar assinatura, pois o preenchimento dos requisitos não interfere no conteúdo da decisão.'
], 'Competência vinculada exige a consequência definida em lei quando presentes os pressupostos. Verificar requisitos não cria liberdade para afastá-los por conveniência. Motivação, eficiência e competência formal devem operar dentro da vinculação legal, não como autorização para inventar motivo de recusa.',[
'Verificar os pressupostos não autoriza negar sua consequência vinculada.',
'Motivação não amplia o espaço de decisão conferido em lei.',
'Eficiência não cria a limitação quantitativa proposta.',
'O defeito é material e não se reduz à assinatura.'
]);
add(133,'Controle de legalidade e discricionariedade; CF, art. 5º, XXXV','Definição vinha acompanhada de arbitrariedades evidentes; delimitar controle sem substituir escolha válida.',
'Ato discricionário é questionado porque sua motivação contém contradição com a finalidade legal. A Administração sustenta que o Judiciário não pode examinar essa alegação por envolver mérito. Nesse recorte:',[
'o controle pode examinar finalidade e coerência jurídica da motivação, sem escolher entre opções administrativas igualmente válidas.',
'o controle fica afastado pela discricionariedade, inclusive quanto à competência e à finalidade prevista na lei.',
'o controle exige substituir a escolha administrativa pela preferência pessoal do juiz antes de examinar o vício alegado.',
'o controle só é possível depois que a Administração declarar a própria decisão vinculada, por ato interno.',
'o controle depende da concordância do gestor, pois a indicação de motivo torna facultativo o exame de legalidade.'
], 'Discricionariedade não imuniza competência, finalidade e motivos ao controle jurídico. Examinar o vício alegado não equivale a substituir juízo legítimo de conveniência por preferência judicial. O pedido delimitado envolve legalidade e coerência da fundamentação, não escolha livre entre soluções válidas.',[
'Os limites jurídicos também vinculam atos discricionários.',
'Não se exige nem se autoriza essa substituição de preferência para controlar o vício.',
'A natureza do ato não é alterada por declaração interna para viabilizar controle.',
'Acesso ao controle não depende de anuência do gestor.'
]);
add(134,'Lei 9.784/1999, art. 54','Anulação era identificada pela palavra ilegal; acrescentar decadência em hipótese delimitada.',
'Órgão federal pretende anular ato favorável praticado há seis anos. Não houve medida anterior de impugnação da validade, má-fé comprovada, efeitos patrimoniais contínuos ou hipótese excepcional que afaste o art. 54. O parecer afirma que ilegalidade autoriza anular sem limite temporal. A tese:',[
'desconsidera a decadência de cinco anos prevista para a hipótese delimitada, mesmo diante de vício de legalidade.',
'é correta porque o art. 54 limita revogação por conveniência, sem alcançar anulação de ato favorável.',
'é correta porque a boa-fé permite anular depois de cinco anos, enquanto a má-fé reduz o prazo para dois.',
'só é incorreta se o interessado já tiver recorrido, pois o prazo decadencial depende de sua provocação.',
'é correta se a autoridade chamar o ato de nulo, pois essa denominação afasta o regime legal de decadência.'
], 'O art. 54 limita a cinco anos o direito de anular atos favoráveis, salvo comprovada má-fé. O caso exclui particularidades de contagem e exceções para concentrar a cobrança nessa limitação. A constatação de ilegalidade ou o rótulo nulo não dispensam o regime temporal aplicável.',[
'O dispositivo trata expressamente do direito de anular.',
'A alternativa inverte a ressalva de má-fé e inventa prazo de dois anos.',
'A decadência não depende de recurso do beneficiário.',
'Denominação atribuída ao vício não afasta por si o art. 54.'
]);
add(135,'Lei 9.784/1999, art. 53; STF, Súmula 473','Revogação era mero reconhecimento de conveniência; examinar efeitos temporais sem supor ilegalidade.',
'Administração revoga validamente ato discricionário por mudança de conveniência. Não existe vício originário, direito adquirido contrário à retirada nem regra especial de efeitos. Pretende, só por essa razão, tratar como ilegítimos os efeitos regularmente produzidos antes da revogação. A pretensão:',[
'confunde retirada por mérito com invalidação: a revogação opera para o futuro e não torna ilícitos os efeitos anteriores válidos.',
'é consequência necessária da revogação, que reconhece ilegalidade retroativa mesmo quando fundada em conveniência.',
'é válida se a mudança de conveniência for motivada, pois a motivação converte a retirada em anulação.',
'decorre da presunção de legitimidade do novo ato, que elimina retroativamente a validade do ato anterior.',
'depende apenas de renomear o ato revogatório como correção material, mantendo a mesma causa de conveniência.'
], 'Revogação incide sobre ato válido por razões de mérito e, como regra, produz efeitos prospectivos. Não equivale a declarar vício originário nem apaga efeitos anteriores legítimos. A hipótese exclui regras especiais e direitos adquiridos para separar os fundamentos e os efeitos das duas retiradas.',[
'Revogação não reconhece ilegalidade originária por definição.',
'Motivar conveniência não transforma a causa em ilegalidade.',
'A presunção do novo ato não cria retroatividade invalidante.',
'O rótulo não altera a causa jurídica da retirada.'
]);
add(136,'Lei 9.784/1999, art. 55; efeitos da convalidação','Defeito sanável repetia item posterior; dar objetivo temporal próprio ao saneamento.',
'Ato tem vício sanável de competência não exclusiva, sem lesão ao interesse público ou prejuízo a terceiros. A autoridade competente o convalida validamente. Sem regime especial de efeitos, a consequência temporal própria do saneamento é:',[
'retroagir à prática do ato para sanar o defeito, distinguindo-se de apenas editar novo ato com efeitos futuros.',
'produzir apenas efeitos futuros, pois a convalidação mantém o vício anterior e equivale à revogação por mérito.',
'declarar ilegítimos os efeitos anteriores por conveniência, pois sanar competência significa retirar o ato válido.',
'exigir revogação prévia e repetição integral da prestação, pois convalidação não pode preservar efeitos já produzidos.',
'equivaler à anulação do ato desde a origem, com desfazimento dos efeitos como finalidade necessária do saneamento.'
], 'Convalidação válida, em regra, sana o defeito com efeitos retroativos, preservando o ato corrigido. Não se confunde com anulação, revogação ou simples edição de ato novo para o futuro. A hipótese delimita vício sanável e afasta lesão ou prejuízo que obstariam o saneamento.',[
'Convalidação não é revogação e não se limita por regra a efeitos prospectivos.',
'Saneamento por competência não é retirada por conveniência.',
'Não se exige essa cadeia de revogação e repetição para convalidar validamente.',
'O objetivo é sanar e preservar, não anular o ato e desfazer por isso seus efeitos.'
]);
add(137,'Cassação de atos favoráveis; CF, art. 5º, LV','Cassação era só nome ligado a descumprir condição; diferenciar vício anterior e conduta superveniente.',
'Ato favorável foi validamente expedido. Depois, beneficiário descumpre condição legal indispensável à sua manutenção. A Administração apura o fato em procedimento com defesa e retira o ato por essa causa, sem mudança de conveniência ou de lei. A retirada corresponde:',[
'à cassação, fundada no descumprimento superveniente da condição pelo beneficiário.',
'à anulação, porque a conduta posterior demonstra que o ato já era ilegal quando expedido.',
'à revogação por conveniência, pois a violação da condição não tem relevância própria para a retirada.',
'à caducidade, mesmo sem alteração normativa, pois ela decorre da conduta superveniente do beneficiário.',
'à convalidação, pois retirar o ato é o modo de corrigir o cumprimento das condições de sua manutenção.'
], 'Cassação recai sobre ato favorável diante de descumprimento posterior de condição necessária. O ato nasceu válido; a causa está na conduta superveniente do beneficiário, devidamente apurada. Não se confunde com anulação originária, revogação por mérito ou incompatibilidade normativa posterior.',[
'O fato posterior não prova vício originário do ato.',
'A causa descrita é descumprimento de condição, não simples escolha de mérito.',
'Caducidade pressupõe incompatibilidade normativa superveniente, afastada no caso.',
'Retirada por descumprimento não sana o ato por convalidação.'
]);
add(138,'Caducidade dos atos administrativos; distinção terminológica da Lei 8.987/1995','Definição de caducidade não delimitava seu sentido; separar alteração normativa e inadimplemento de concessão.',
'Em estudo sobre extinção de atos, caducidade designa incompatibilidade com norma superveniente que validamente impede a continuidade de ato antes regular, sem direito adquirido à manutenção no caso. Não se examina caducidade de concessão por inadimplemento. Nesse uso do termo:',[
'a causa da extinção é a mudança normativa, e não vício originário ou descumprimento imputado ao beneficiário.',
'a causa é a má-fé original do beneficiário, mesmo quando a norma posterior constitui o único fato novo.',
'a causa é a simples perda de conveniência da autoridade, sem necessidade de mudança no regime jurídico.',
'a causa exige infração contratual de concessionária, ainda que o estudo afaste expressamente essa acepção.',
'a causa só opera se a Administração declarar ilegal o ato desde a origem, mesmo que a incompatibilidade surja depois.'
], 'Na classificação delimitada de extinção de atos, caducidade decorre de norma superveniente incompatível com sua continuidade. O termo também aparece no regime de concessões com significado próprio, que não deve ser transportado ao caso. A hipótese afasta direito adquirido e não presume ilegalidade original.',[
'O ato foi descrito como regular e a causa é normativa superveniente.',
'Conveniência isolada caracteriza causa distinta da mudança normativa.',
'Confunde a acepção contratual excluída com a classificação de atos examinada.',
'A alteração normativa superveniente não exige declarar ilegalidade originária.'
]);
add(139,'Contraposição; extinção de atos administrativos','Enunciado antigo fornecia a definição e pedia o mesmo nome; distinguir ato posterior e invalidação.',
'Servidor foi regularmente nomeado e empossado em cargo em comissão. Depois, ato competente de exoneração encerra o vínculo, sem declarar a nomeação ilegal nem desfazê-la retroativamente. Na classificação doutrinária da extinção por efeitos opostos de ato posterior:',[
'há contraposição, pois o novo ato produz efeito incompatível com a continuidade da situação anterior.',
'há anulação da nomeação, pois encerrar o vínculo implica reconhecer vício na investidura original.',
'há caducidade normativa, porque a exoneração individual equivale a lei superveniente sobre o cargo.',
'há convalidação, pois o ato posterior confirma os efeitos futuros da nomeação sem extingui-los.',
'há cassação por infração, ainda que não exista descumprimento de condição imputado ao servidor.'
], 'Na classificação doutrinária indicada, a contraposição decorre de novo ato com efeitos opostos à continuidade da situação formada pelo anterior. Exoneração não precisa significar invalidação da nomeação. O caso não descreve infração, norma superveniente ou confirmação para efeitos futuros.',[
'Término do vínculo não equivale a vício na nomeação.',
'Ato individual de exoneração não é lei superveniente.',
'O efeito é encerrar a situação, não confirmá-la para o futuro.',
'Não foi descrita causa sancionatória de cassação.'
]);
add(140,'Teoria dos motivos determinantes; Lei 9.784/1999, art. 50','Repetia veracidade já cobrada na 126; examinar pertinência jurídica de motivo verdadeiro.',
'Ato restritivo declara como motivo fato verdadeiro. Porém, a lei aplicável não relaciona esse fato à restrição e a decisão não demonstra outra base jurídica pertinente. O órgão afirma que a mera veracidade basta para validar o ato. A tese:',[
'é insuficiente, pois o motivo deve também guardar pertinência jurídica com a medida e seus pressupostos legais.',
'é suficiente, porque a teoria dos motivos determinantes só exige que o fato tenha ocorrido, dispensando relação com o ato.',
'é suficiente se o fato for público, pois a notoriedade substitui o fundamento legal da consequência imposta.',
'é insuficiente apenas por falta de publicação, pois publicar transforma o fato em hipótese legal de restrição.',
'é suficiente se o interessado não negar o fato, pois seu silêncio cria a competência para adotar a medida.'
], 'Existência e veracidade não dispensam a adequação jurídica do motivo à medida. Um fato verdadeiro, mas sem pertinência com os pressupostos legais da restrição, não valida o ato por si. A teoria não transforma notoriedade, publicidade ou ausência de contestação em fonte autônoma de competência.',[
'A validade exige relação jurídica adequada entre fato e medida.',
'Notoriedade não cria autorização legal.',
'Publicação não converte fato em hipótese normativa inexistente.',
'Silêncio do interessado não cria competência administrativa.'
]);
add(141,'Atos gerais e atos individuais plúrimos','Definição confundia generalidade e pluralidade; cobrar destinatários determinados em um ato.',
'Ato concede vantagem a cem servidores identificados nominalmente após verificar a situação de cada um. A unidade o classifica como normativo geral apenas pelo número de destinatários. Quanto à distinção entre geral e individual:',[
'a pluralidade não basta para torná-lo geral; pode haver ato individual plúrimo com destinatários determinados.',
'o número de destinatários transforma o ato em norma abstrata, mesmo quando esgota situações individualizadas.',
'a publicação conjunta retira a determinação dos destinatários, ainda que todos estejam nominalmente relacionados.',
'a concessão só pode ser contrato, pois ato individual não pode produzir efeitos para mais de uma pessoa.',
'o conteúdo concreto afasta recurso dos beneficiários, que devem atacar a concessão por controle abstrato de normas.'
], 'Atos individuais podem ter destinatário único ou pluralidade determinada, como no ato plúrimo. Generalidade e abstração não decorrem da extensão da lista ou da publicação conjunta. O caso reúne concessões concretas a sujeitos identificados, sem criar regra abstrata por esse motivo.',[
'Quantidade não transforma concessões individualizadas em norma abstrata.',
'Publicação conjunta não apaga a identificação nominal.',
'Ato unilateral pode alcançar vários destinatários determinados.',
'Concessão individualizada não elimina impugnação do destinatário nem impõe controle abstrato.'
]);
add(142,'Licença administrativa; vinculação e permanência de pressupostos','Licença era só rótulo vinculado; testar suposta precariedade presumida de ato regular.',
'Licença vinculada é expedida com requisitos preenchidos e permanece regular, sem alteração de pressupostos, infração ou causa legal de retirada. A autoridade quer suprimi-la apenas por tratar toda licença como autorização precária. A justificativa:',[
'confunde regimes: não se presume livre retirada por mera preferência a partir da precariedade própria de outra figura.',
'é suficiente porque licença e autorização têm regime idêntico de retirada por livre conveniência.',
'é suficiente porque a vinculação só interessa ao pedido inicial, deixando de produzir limites depois do deferimento.',
'exige cassação por oportunidade, pois ela é a forma de retirar licença regular sem descumprimento de condição.',
'é suficiente se a retirada for publicada, pois a divulgação substitui a identificação de causa jurídica para extinguir o ato.'
], 'Licença vinculada não deve ser equiparada a autorização discricionária e precária. Sua permanência depende dos pressupostos e do regime aplicável, sem livre supressão apenas pelo rótulo proposto. O caso afasta causas legais específicas para concentrar a distinção sem afirmar imunidade da licença ao controle.',[
'As figuras não possuem identidade geral de regime.',
'A vinculação não desaparece pelo deferimento.',
'Cassação se relaciona a descumprimento de condição, não à livre conveniência alegada.',
'Publicar não sana a ausência de fundamento para a extinção.'
]);
add(143,'Permissão de uso de bem público e permissão de serviço; Lei 8.987/1995','Classificação tradicional não separava uso de bem e prestação de serviço.',
'Estudo compara permissão unilateral e precária de uso de espaço público, sem regime especial que a modifique, com permissão de serviço público disciplinada pela Lei 8.987/1995. É adequado afirmar que:',[
'a classificação tradicional da primeira não autoriza ignorar a formalização contratual prevista para a segunda.',
'ambas dispensam contrato pelo simples emprego do nome permissão, inclusive sob a Lei 8.987/1995.',
'a primeira transfere a propriedade do espaço, enquanto a segunda transfere a titularidade estatal do serviço.',
'a primeira é ato jurisdicional, enquanto a segunda é decisão legislativa pela existência de interesse público.',
'ambas se tornam licenças vinculadas, porque a precariedade impede estabelecer condições de uso ou prestação.'
], 'Permissão de uso de bem e permissão de serviço são figuras distintas. A primeira foi delimitada em sua classificação tradicional; a Lei 8.987/1995 prevê contrato de adesão para a segunda. Identidade de palavra não autoriza transportar sem exame o regime de uma para a outra.',[
'A Lei 8.987/1995 prevê formalização contratual da permissão de serviço.',
'Não há transferência dessas titularidades por essas permissões.',
'As figuras descritas não são funções jurisdicional e legislativa.',
'Precariedade não converte permissões em licenças vinculadas nem impede condições.'
]);
add(144,'CTN, art. 78; consentimento de polícia e atos vinculados','Licença preventiva era contrastada com atividades de outro Poder; distinguir discricionariedade e polícia.',
'Licença de polícia deve ser expedida quando verificados requisitos objetivos. A autoridade nega que exista poder de polícia por faltar escolha discricionária no deferimento. Quanto à atividade descrita:',[
'o caráter vinculado não a exclui do poder de polícia, que também se manifesta por consentimentos legalmente condicionados.',
'a falta de escolha exclui o poder de polícia, cuja configuração exige discricionariedade em cada etapa.',
'o deferimento é poder disciplinar, pois exigir requisito objetivo cria vínculo contratual especial com o requerente.',
'a licença é ato de polícia judiciária, pois a vinculação torna seu objeto a apuração de infração penal.',
'o ato se torna privado porque reconhecer direito ao deferimento retira sua sujeição ao regime administrativo.'
], 'Poder de polícia não é sinônimo de discricionariedade de toda atuação. Pode envolver atos vinculados, como licença nas condições descritas. A manifestação de consentimento integra controle administrativo de atividade, sem contrato disciplinar ou investigação criminal por esse motivo.',[
'A vinculação é compatível com a atividade de polícia.',
'Requisito legal de licença não é criação de contrato especial.',
'Vinculação não transforma controle administrativo em investigação penal.',
'Ato vinculado continua sujeito ao regime jurídico público.'
]);
add(145,'Silêncio administrativo; dever de decidir; Lei 9.784/1999, art. 48','Alternativas antigas afirmavam aprovação ou recusa universais; aplicar ficção legal expressa.',
'Lei específica válida atribui aprovação tácita ao silêncio após prazo, e todos os pressupostos dessa consequência estão comprovados no caso. A autoridade afirma que o silêncio nunca pode produzir efeito favorável por não ser decisão expressa. A alegação:',[
'ignora a consequência que a norma específica atribuiu ao silêncio, sem transformar essa regra em aprovação tácita geral.',
'é correta, pois a falta de manifestação elimina a eficácia de previsão legal expressa de aprovação tácita.',
'é correta se o pedido tiver documentos completos, pois a completude afasta a incidência do prazo previsto em lei.',
'permite substituir a aprovação legal por indeferimento tácito escolhido pela autoridade depois do prazo.',
'é correta porque aprovação tácita só pode surgir de contrato privado, mesmo que a lei regule o procedimento público.'
], 'O silêncio tem os efeitos definidos pela disciplina aplicável. O comando fixa norma específica válida e cumprimento dos seus pressupostos, impedindo rejeitar a consequência por negativa abstrata. Isso não cria deferimento tácito geral para procedimentos sem previsão nem dispensa examinar condições legais.',[
'A lei pode atribuir a consequência expressamente delimitada.',
'Completude documental não afasta o prazo quando é pressuposto já cumprido.',
'A autoridade não pode trocar a consequência legal por escolha posterior.',
'A consequência não é exclusiva de relações contratuais privadas.'
]);
add(146,'Revogação: limites em atos de efeitos exauridos','Repetia a definição da 135; cobrar limite material sobre efeitos já consumados.',
'Ato válido já exauriu integralmente seus efeitos, sem prestação futura pendente. A nova gestão quer revogá-lo por conveniência para apagar o que regularmente ocorreu, sem apontar ilegalidade. Quanto à técnica de revogação:',[
'não se presta a apagar efeitos válidos já exauridos, pois a retirada por mérito pressupõe efeitos suscetíveis de cessação futura.',
'é adequada porque a mudança de gestão reabre efeitos consumados e permite torná-los ilegítimos por mérito.',
'é obrigatória porque atos exauridos se tornam ilegais quando a Administração deixa de considerá-los úteis.',
'depende apenas de ouvir o interessado, pois o contraditório cria efeitos futuros em ato integralmente exaurido.',
'equivale a convalidação, pois a retirada de efeito consumado corrige o ato sem necessidade de identificar vício.'
], 'Revogação, em regra prospectiva, não é meio para apagar efeitos regulares integralmente consumados. O caso não apresenta efeitos futuros a cessar nem ilegalidade a examinar por outra técnica. Mudança de gestão ou realização de contraditório não muda essa limitação do instrumento.',[
'Mudança de gestão não reabre efeitos consumados por esse fundamento.',
'Perda de utilidade não cria ilegalidade originária.',
'Garantia procedimental não cria objeto futuro para a revogação.',
'Convalidação pressupõe defeito sanável e não é sinônimo de retirada por mérito.'
]);
add(147,'CF, art. 5º, LV; STF, Tema 138 e Súmula 473','Autotutela era nomeada sem procedimento; aplicar defesa ao desfazimento de ato com efeitos concretos.',
'Administração identifica possível ilegalidade em ato que já produziu efeitos favoráveis concretos. Sem urgência ou exceção processual, pretende anulá-lo imediatamente, dispensando manifestação do beneficiário por se tratar de autotutela. A posição:',[
'ignora que o desfazimento nessa hipótese deve observar processo com contraditório e ampla defesa.',
'é correta porque autotutela afasta garantias processuais quando a própria Administração identifica o possível vício.',
'é correta se o ato for favorável, pois o benefício recebido implica renúncia prévia à defesa de sua validade.',
'é incorreta apenas por falta de autorização judicial, requisito para iniciar apuração administrativa do vício.',
'é correta se a motivação for longa, pois extensão do texto substitui a oportunidade de manifestação do interessado.'
], 'Autotutela não elimina o devido processo quando o desfazimento alcança efeitos concretos favoráveis, conforme a garantia constitucional e o Tema 138. A Administração pode apurar e decidir sem autorização judicial prévia, mas deve assegurar participação no contexto delimitado.',[
'Identificar possível vício não dispensa o processo exigível.',
'Benefício não implica renúncia às garantias processuais.',
'Autorização judicial não é condição para a autotutela administrativa.',
'Motivação e contraditório são exigências distintas.'
]);
add(148,'Lei 9.784/1999, art. 55; vícios não convalidáveis','Competência sanável repetia a 136; comparar forma essencial e mera irregularidade.',
'Ato é praticado sem formalidade que a lei define como essencial à garantia de participação do interessado. O órgão quer convalidá-lo sem suprir a garantia, alegando que vícios de forma são sanáveis. A generalização:',[
'é inadequada, pois vício de forma essencial não se sana pelo simples rótulo de convalidação sem recompor a garantia.',
'é correta porque a forma é externa, tornando dispensável o conteúdo de proteção da formalidade legal.',
'é correta se a decisão final for conveniente, pois mérito favorável à Administração substitui a formalidade essencial.',
'é correta porque o art. 55 permite sanar defeito mesmo com prejuízo ao interessado, desde que publicado o saneamento.',
'é inadequada apenas se a autoridade for incompetente, pois a competência correta elimina o defeito de forma essencial.'
], 'A possibilidade de sanar forma não abrange indistintamente formalidades essenciais ou violação de garantias. O art. 55 exige defeito sanável e ausência de prejuízo. Competência correta, conveniência e publicação não recompõem por si a participação legalmente exigida.',[
'Exteriorização pode envolver garantia essencial, não mera aparência.',
'Mérito conveniente não substitui a garantia procedimental.',
'O art. 55 não autoriza saneamento com o prejuízo indicado.',
'Competência e forma são requisitos distintos.'
]);
add(149,'Lei 9.784/1999, art. 2º; impessoalidade e discricionariedade','Repetia escolha legal igual a discricionariedade; cobrar coerência de critério e diferenciação justificada.',
'Órgão fixa critério válido para escolher entre opções discricionárias e o aplica a casos equivalentes. Em novo caso materialmente idêntico, afasta o critério sem explicar distinção ou mudança de orientação. Invoca liberdade de mérito. O argumento:',[
'não dispensa motivação e tratamento impessoal; a margem de escolha não autoriza diferenciação arbitrária de casos equivalentes.',
'dispensa coerência porque critério discricionário é juridicamente irrelevante depois de utilizado pela primeira vez.',
'converte o critério anterior em lei imutável, impedindo alteração motivada para situações futuras.',
'permite a diferenciação se a autoridade mantiver o fundamento em sigilo, pois a opacidade protege o mérito.',
'transfere ao destinatário a competência para escolher, já que a ausência de motivação extingue a atribuição administrativa.'
], 'Discricionariedade convive com impessoalidade, motivação e coerência. A Administração pode rever orientação nos limites jurídicos, mas não justificar tratamento arbitrariamente desigual apenas pelo mérito. Critério administrativo não se torna lei imutável nem sua quebra transfere competência ao particular.',[
'Critério válido e aplicado tem relevância para motivação e igualdade.',
'Coerência não significa imutabilidade absoluta da orientação.',
'Sigilo sem fundamento não legitima diferenciação arbitrária.',
'Falta de motivação não transfere competência ao destinatário.'
]);
add(150,'Elementos do ato: objeto lícito; Lei 9.784/1999, arts. 2º e 55','Lista de elementos com opções desconectadas; testar independência entre motivo legítimo e objeto ilícito.',
'Autoridade competente adota a forma exigida e demonstra motivo verdadeiro e finalidade pública. O conteúdo decidido, porém, impõe consequência expressamente proibida pela lei. A defesa sustenta que os demais elementos válidos bastam. Quanto ao objeto:',[
'a ilicitude do conteúdo compromete a validade, sem ser suprida apenas pela correção de competência, forma, motivo e finalidade.',
'o conteúdo se torna lícito porque motivo verdadeiro permite superar proibição legal em favor de finalidade pública.',
'o vício é sanado pela assinatura competente, pois objeto não tem autonomia em relação à autoria do ato.',
'a proibição só afeta a eficácia, mantendo o ato válido enquanto o interessado não concordar com sua execução.',
'o defeito pode ser convalidado pela simples publicação, pois a publicidade substitui o requisito de licitude do objeto.'
], 'Objeto ou conteúdo deve ser juridicamente admissível. A validade de outros elementos não autoriza impor consequência proibida nem torna esse conteúdo convalidável por mera publicação. A análise separa validade e eficácia, sem permitir que finalidade pública genérica afaste vedação legal.',[
'Finalidade e motivo não autorizam objeto proibido.',
'Competência correta não torna lícito o conteúdo.',
'A proibição atinge validade, não apenas eficácia dependente de concordância.',
'Publicar não sana ilicitude do objeto.'
]);
add(151,'Hierarquia administrativa; independência funcional e jurisdicional; Lei 9.784/1999, art. 1º, § 1º','Distratores antigos eram criação de crimes e revogação de sentenças; delimitar função administrativa em tribunal.',
'Presidência de tribunal organiza serviços de secretaria no exercício de competência administrativa. Pretende usar esse vínculo hierárquico para impor a magistrado o resultado de processo jurisdicional sob sua condução. A distinção correta é:',[
'a hierarquia administrativa dos serviços não autoriza dirigir o conteúdo de decisão jurisdicional pela mesma via.',
'a competência de organizar a secretaria inclui substituir decisão judicial do magistrado subordinado administrativamente.',
'a autonomia jurisdicional impede também ordens administrativas legais aos servidores da secretaria.',
'a revisão administrativa da escala equivale a recurso judicial, permitindo alterar o mérito de processo pendente.',
'a existência de hierarquia transforma as decisões jurisdicionais em atos de pessoal sujeitos a revogação pela presidência.'
], 'Hierarquia organiza atividades administrativas dentro de seus limites. Ela não transmite poder de determinar conteúdo de pronunciamento jurisdicional, sujeito ao regime próprio de competências e recursos. Independência jurisdicional tampouco exclui organização administrativa regular da secretaria.',[
'Atribuição administrativa não cria competência jurisdicional revisora.',
'A independência judicial não elimina hierarquia administrativa regular dos serviços.',
'Rever escala não é julgar recurso de processo jurisdicional.',
'Decisão jurisdicional não se converte em ato de pessoal pela hierarquia.'
]);
add(152,'CF, art. 5º, LV; poder disciplinar','Opção correta antiga era garantia genérica; distinguir vínculo especial e polícia geral.',
'Particular contratado pela Administração é processado por descumprir obrigação contratual. Sustenta que poder disciplinar só alcança servidor estatutário. Sem discutir a sanção específica, o vínculo descrito:',[
'pode submetê-lo à disciplina administrativa do vínculo especial, com base legal e garantias próprias.',
'exclui poder sancionador administrativo porque a personalidade privada do contratado torna a relação exclusivamente civil.',
'exige transformá-lo em servidor antes de apurar o descumprimento, pois o contrato não tem relevância disciplinar.',
'autoriza punir sem processo porque a celebração do contrato equivale a renúncia prévia ao contraditório.',
'dispensa norma de sanção porque o vínculo especial permite ao fiscal criar livremente a consequência punitiva.'
], 'O poder disciplinar pode alcançar particulares sujeitos a vínculo especial, como o contratado, sem convertê-los em servidores. A existência do vínculo não basta para criar sanção: devem ser observados regime jurídico, competência, tipificação pertinente e garantias procedimentais.',[
'Personalidade privada não afasta o regime sancionador administrativo aplicável.',
'Não é necessário converter o contratado em servidor.',
'Contrato não elimina o direito de defesa.',
'Vínculo especial não autoriza inventar sanção sem base normativa.'
]);
add(153,'CF, art. 84, IV e VI, a','Poder regulamentar era definido entre crimes e reforma constitucional; distinguir decreto executivo e autônomo.',
'Decreto presidencial dispõe sobre organização e funcionamento da Administração federal, sem aumentar despesa nem criar ou extinguir órgãos. O parecer o rejeita apenas por não executar uma lei específica, sem examinar o art. 84, VI. A objeção:',[
'desconsidera a hipótese constitucional delimitada de decreto autônomo, distinta do regulamento de fiel execução.',
'é suficiente porque o art. 84 só admite decretos que reproduzam literalmente lei anterior.',
'é suficiente porque a Constituição exige lei específica para distribuir a rotina interna, mesmo sem as restrições indicadas.',
'é incorreta porque decreto autônomo permite também criar órgãos, desde que a despesa seja mantida.',
'é incorreta porque a organização administrativa permite ao decreto substituir a Constituição na fixação de competências.'
], 'O art. 84, VI, a, admite decreto sobre organização e funcionamento federal sem aumento de despesa nem criação ou extinção de órgãos. Essa hipótese não se confunde com o decreto executivo do inciso IV. A previsão constitucional é delimitada e não autoriza criar órgãos ou modificar a própria Constituição.',[
'O texto prevê hipótese autônoma, sem exigir reprodução literal de lei.',
'A Constituição abre justamente a hipótese condicionada apresentada.',
'Criar órgãos é limite expresso da autorização.',
'Decreto não substitui norma constitucional de competência.'
]);
add(154,'CTN, art. 78','Poder de polícia era definido com interesses pessoais; aplicar ausência de vínculo contratual.',
'Órgão limita atividade econômica nos limites legais de proteção à higiene coletiva. O fiscalizado nega poder de polícia porque nunca contratou com a Administração nem ocupa função pública. Quanto à relação necessária para essa atuação:',[
'o controle geral de direitos e atividades não depende de vínculo especial contratual ou funcional com o fiscalizado.',
'o poder de polícia exige contrato, pois restrição administrativa só pode decorrer de cláusula aceita pelo destinatário.',
'o poder de polícia exige cargo público do fiscalizado, transferindo ao particular apenas sanções civis.',
'a ausência de contrato converte a fiscalização em polícia judiciária, mesmo sem apuração de infração penal.',
'a ausência de vínculo especial impede a incidência de lei sanitária, salvo se o particular concordar com a inspeção.'
], 'Poder de polícia condiciona atividades e direitos em razão de interesses públicos legalmente tutelados, sem pressupor vínculo especial. Isso o diferencia da disciplina de relações funcionais ou contratuais específicas. A atuação continua sujeita à competência, proporcionalidade e às garantias aplicáveis.',[
'Contrato não é pressuposto da sujeição geral à polícia administrativa.',
'O destinatário pode ser particular sem vínculo funcional.',
'A natureza da atividade não muda por falta de contrato.',
'A sujeição à lei sanitária não depende dessa adesão geral do destinatário.'
]);
add(155,'Coercibilidade do poder de polícia; CTN, art. 78, parágrafo único','Coercibilidade era equiparada apenas a imposição; explorar limites de execução e força.',
'Fiscalização competente executa medida de polícia admitida no caso. A chefia invoca coercibilidade para justificar intensidade de força superior à necessária para cumpri-la, embora haja meio suficiente menos lesivo. O atributo:',[
'não legitima excesso: a imposição deve observar necessidade, proporcionalidade e limites jurídicos da execução.',
'legitima o excesso se a medida inicial for legal, pois a validade do fim dispensa controlar a intensidade dos meios.',
'dispensa a base para execução direta, porque coercibilidade e autoexecutoriedade têm idêntico alcance em cada ato.',
'impede controle posterior da força utilizada, pois a resistência do destinatário transfere ao fiscal escolha sem limites.',
'converte excesso em revogação da medida inicial, sem permitir apurar responsabilidade pelo modo de cumprimento.'
], 'Coercibilidade admite imposição da medida nos limites jurídicos, sem autorizar força excessiva. A licitude do objetivo não torna indiferentes os meios; execução direta e intensidade empregada exigem exame próprio. O CTN condiciona o exercício regular à lei, ao processo e à ausência de abuso ou desvio.',[
'A validade do objetivo não dispensa proporcionalidade dos meios.',
'Os atributos não se confundem nem criam autorização universal de execução.',
'A atuação permanece controlável e sujeita a limites.',
'Excesso de execução não se reduz a retirada por conveniência da medida.'
]);
add(156,'Abuso de poder: excesso e desvio; CTN, art. 78','Enumeração das espécies era literal; comparar vícios em dois atos.',
'No caso I, agente aplica medida que excede os limites de sua competência legal, embora vise o fim público do regime. No caso II, autoridade competente usa atribuição para favorecer interesse pessoal estranho ao fim legal. A distinção adequada é:',[
'excesso de poder no caso I e desvio de finalidade no caso II, sem que o fim alegado ou a competência isolada sane os vícios.',
'desvio no caso I e excesso no caso II, pois finalidade pública é critério de competência e vínculo pessoal é limite territorial.',
'convalidação em ambos, pois a combinação de competência em um caso e finalidade no outro compensa os defeitos.',
'excesso nos dois, pois o uso da competência para fim estranho não é espécie própria de abuso.',
'desvio nos dois, pois a falta de competência é juridicamente irrelevante quando existe finalidade pública.'
], 'Excesso se relaciona a ultrapassar a competência; desvio, a empregar competência para finalidade diversa da legal. São modos de abuso e não se compensam entre atos. Fim público não cria atribuição, assim como titularidade da competência não autoriza finalidade pessoal.',[
'Inverte os critérios e introduz limite territorial inexistente no segundo caso.',
'Não há compensação entre requisitos de atos distintos.',
'O desvio tem identificação própria ligada à finalidade.',
'Finalidade pública não torna irrelevante o limite de competência.'
]);
add(157,'Excesso de poder; competência material','Definição de ultrapassar competência não testava poder sancionador e limite legal.',
'Lei autoriza órgão a advertir e multar. Sem outra base de competência, a autoridade determina perda definitiva de licença como sanção por entender insuficiente a multa. Mesmo perseguindo a finalidade geral de fiscalização, essa escolha:',[
'ultrapassa a competência sancionadora conferida, que não se amplia pela avaliação de utilidade da medida.',
'é válida porque poder para sanção menos intensa inclui, por implicação, a competência para medida definitiva mais gravosa.',
'é válida se a autoridade motivar a insuficiência da multa, pois motivação cria nova espécie de sanção.',
'configura apenas erro de forma, sanado pela publicação da perda de licença.',
'dispensa competência própria porque a finalidade de fiscalização absorve a definição legal das sanções cabíveis.'
], 'Competência sancionadora deve respeitar os poderes conferidos pelo ordenamento. Advertir e multar não autorizam inferir sanção diversa mais grave sem base jurídica. A motivação e a finalidade geral não fornecem a atribuição faltante nem reduzem o vício a forma.',[
'Não se aplica essa ampliação implícita de poder sancionador.',
'Motivação não cria espécie sancionatória nem competência.',
'Publicação não corrige a falta material de atribuição.',
'Finalidade não substitui delimitação legal do poder.'
]);
add(158,'Desvio de finalidade e convalidação; Lei 9.784/1999, art. 55','Ato para interesse pessoal pedia apenas nome; testar ausência de saneamento por ratificação.',
'Instrução comprova que ato foi editado para favorecer interesse pessoal estranho à finalidade legal. Superior tenta convalidá-lo ratificando sua assinatura, sem mudar o conteúdo ou eliminar o desvio. Quanto ao saneamento proposto:',[
'a ratificação não sana o vício de finalidade, que não se confunde com defeito sanável de competência.',
'a ratificação sana o desvio porque a assinatura do superior substitui a finalidade pública não perseguida.',
'a ratificação dispensa examinar o interesse pessoal, pois o ato se torna vinculado depois da confirmação.',
'a publicação posterior converte a finalidade pessoal em interesse público presumido, tornando o defeito sanável.',
'a concordância do beneficiário sana o desvio, pois a finalidade legal é direito de que ele pode dispor no processo.'
], 'Convalidação não é mecanismo para legitimar desvio de finalidade. Ratificar autoria ou competência não recompõe o fim legal que o ato deixou de perseguir. Finalidade pública não pode ser substituída por presunção decorrente de publicação ou anuência do beneficiário.',[
'Assinatura competente não substitui o fim legal ausente.',
'Confirmação não transforma a natureza do ato nem dispensa análise do desvio.',
'Publicação não converte finalidade pessoal em pública.',
'A finalidade da competência não é disponível pelo beneficiário.'
]);
add(159,'Fiscalização de polícia; CTN, art. 78','Repetia licença preventiva da 144; distinguir fiscalização durante atividade e sanção.',
'Estabelecimento regularmente licenciado continua em atividade. Órgão realiza inspeção periódica para verificar manutenção das condições legais, sem aplicar penalidade nem apurar crime. O proprietário a considera repressão sancionatória por ocorrer após a abertura. A afirmação:',[
'confunde momento da inspeção com natureza punitiva; fiscalização de condições pode ocorrer durante a atividade sem ser sanção.',
'é correta porque medida posterior à abertura é penalidade, ainda que apenas verifique condições de funcionamento.',
'é correta porque a licença exclui fiscalização preventiva posterior, restando apenas sanções judiciais.',
'é incorreta porque a inspeção só pode decorrer de contrato especial, e não de poder de polícia.',
'é correta se o estabelecimento não tiver infração anterior, pois inspecionar pressupõe punição já aplicada.'
], 'Fiscalização acompanha a manutenção dos pressupostos da atividade e não é sanção pelo simples fato de ocorrer depois da licença. O momento cronológico não basta para classificar a medida como punitiva. Licenciamento tampouco elimina o poder de verificar condições nos limites legais.',[
'Verificação de condições não é penalidade por seu momento.',
'Licença não imuniza a atividade contra fiscalização legal.',
'Inspeção de polícia independe de vínculo contratual especial.',
'Não se exige penalidade anterior para fiscalizar.'
]);
add(160,'Polícia repressiva e cautela administrativa; CF, art. 5º, LV','Sanção repressiva era identificada por nome; distinguir cautela imediata de multa punitiva.',
'Órgão adota cautela motivada para conter risco iminente. Depois, sem processo de apuração da infração, aplica multa definitiva e sustenta que a urgência da cautela basta para legitimar a sanção. Quanto à multa:',[
'a urgência protetiva não dispensa o regime de apuração e defesa exigido para a consequência punitiva definitiva.',
'a urgência transfere à multa as mesmas dispensas da cautela, porque as medidas passam a ter natureza idêntica.',
'a cautela anterior prova a infração, tornando desnecessário verificar pressupostos próprios da multa.',
'a multa deixa de ser sanção quando aplicada logo após a cautela, convertendo-se em medida material sem defesa.',
'a concordância do fiscal com a medida inicial substitui a motivação da multa e a competência para punir.'
], 'Cautela de proteção e sanção administrativa têm pressupostos e funções distintos. Admitir resposta imediata ao perigo não equivale a provar infração nem eliminar garantias da multa definitiva. O poder repressivo deve ser exercido conforme base legal, competência, apuração e defesa pertinentes.',[
'A natureza da multa não se confunde com a cautela.',
'Risco pode justificar cautela sem provar os elementos de infração sancionável.',
'Proximidade temporal não muda multa punitiva em operação material.',
'Juízo do fiscal não substitui competência, motivos e procedimento.'
]);
add(161,'STF, Tema 532, RE 633.782','Regra antiga de apoio material podia sugerir vedação absoluta de delegação decisória; incorporar tese delimitada.',
'Lei atribui exercício de polícia administrativa a pessoa jurídica de direito privado da Administração indireta, com capital majoritariamente público, que presta exclusivamente serviço público de atuação própria do Estado em regime não concorrencial. A impugnação aponta apenas sua personalidade privada. Pelo Tema 532:',[
'esse fundamento isolado não afasta a delegação legal na configuração institucional delimitada pela tese.',
'a personalidade privada impede a delegação mesmo com os requisitos, restringindo a entidade a apoio material sem decisão.',
'os requisitos permitem dispensar lei, pois a participação estatal no capital substitui a atribuição normativa.',
'a tese também torna equivalente empresa privada comum contratada, independentemente dos requisitos institucionais descritos.',
'a delegação autoriza a entidade a criar por vontade própria leis de polícia e novas sanções sem competência legislativa.'
], 'O Tema 532 admite delegação por lei a entidades privadas da Administração indireta nas condições fixadas: capital majoritariamente público, serviço público próprio estatal exclusivo e regime não concorrencial. Isso não equivale a liberar indistintamente delegação a empresas privadas comuns ou a criar competência legislativa.',[
'A negativa desconsidera a configuração expressamente admitida na tese.',
'A tese exige delegação por meio de lei.',
'Os requisitos institucionais não podem ser eliminados por analogia.',
'Delegação de exercício não transfere poder legislativo por vontade da entidade.'
]);
add(162,'Discricionariedade e controle administrativo de mérito; Lei 9.784/1999, art. 53','Repetia limites abstratos da discricionariedade; distinguir revisão administrativa e controle judicial.',
'Autoridade administrativa competente reavalia ato discricionário válido que ainda produz efeitos. Pretende retirá-lo por conveniência, com motivação e respeito aos direitos e limites legais. O parecer nega a revisão porque não há ilegalidade. A objeção:',[
'confunde anulação com revogação: a revisão administrativa de mérito pode alcançar ato válido nas condições indicadas.',
'é correta porque a Administração só controla legalidade, cabendo ao Judiciário escolher a conveniência do ato válido.',
'é correta porque a motivação original torna irrevogável o ato discricionário em relação a efeitos futuros.',
'é incorreta porque a nova conveniência prova que o ato nasceu ilegal e deve ser anulado retroativamente.',
'é correta se o interessado discordar, pois a revogação depende de acordo bilateral em vez de competência administrativa.'
], 'A Administração pode revogar por mérito atos válidos dentro dos limites jurídicos, enquanto anulação pressupõe ilegalidade. O caso fixa competência, efeitos futuros e respeito aos direitos pertinentes. Isso se distingue de atribuir ao Judiciário substituição de conveniência administrativa legítima.',[
'Inverte o alcance da autotutela de mérito e do controle judicial.',
'Motivação original não cria irrevogabilidade geral.',
'Conveniência nova não demonstra vício originário.',
'A revogação regular não depende dessa concordância contratual.'
]);
add(163,'Competência vinculada e avaliação técnica','Repetia seguir a lei; distinguir complexidade da instrução e liberdade de conveniência.',
'Regime fixa requisitos objetivos para ato vinculado. Sua verificação exige perícia complexa, mas o resultado técnico conclusivo confirma o preenchimento. A autoridade afirma que a dificuldade da análise lhe permite negar por conveniência. Quanto ao espaço decisório:',[
'a complexidade da prova não cria, por si, liberdade de mérito para afastar consequência legal vinculada.',
'a perícia converte o ato em discricionário, pois requisito objetivo deixa de vincular quando exige conhecimento especializado.',
'a autoridade fica dispensada de considerar o laudo, porque a vinculação se limita a fatos que dispensam instrução.',
'a competência passa ao perito para decidir, pois dificuldade técnica extingue a atribuição da autoridade administrativa.',
'a conclusão técnica permite substituir os requisitos por juízo pessoal, mesmo sem autorização normativa para essa escolha.'
], 'Dificuldade de apuração não equivale a margem legal de conveniência. A autoridade deve apreciar os elementos e aplicar a consequência vinculada quando satisfeitos os pressupostos. A perícia não transfere automaticamente competência decisória nem autoriza afastar requisitos por preferência pessoal.',[
'Especialização da prova não muda por si a vinculação.',
'A apreciação do laudo integra a instrução do ato vinculado.',
'O perito não recebe competência de decidir apenas pela complexidade.',
'Juízo pessoal não substitui os requisitos vinculantes.'
]);
add(164,'CF, art. 5º, LV; Lei 9.784/1999, art. 55','Nomeava competência e defesa sem avaliar solução para vícios simultâneos.',
'Sanção foi aplicada por autoridade incompetente em matéria não exclusiva e sem defesa necessária do interessado. O superior ratifica a competência e mantém a decisão sem reabrir a fase de defesa. Quanto aos defeitos indicados:',[
'o eventual saneamento de competência não elimina o vício de participação, que exige tratamento próprio da garantia violada.',
'a ratificação sana os dois defeitos, pois a competência do superior substitui a manifestação que faltou ao interessado.',
'a falta de defesa torna desnecessário examinar competência, porque garantias processuais são apenas questões de mérito.',
'a publicação da ratificação equivale à defesa, pois permite ao interessado tomar ciência depois da sanção definitiva.',
'o vínculo de subordinação afasta os dois vícios, porque superior pode punir independentemente de procedimento.'
], 'Competência e devido processo são requisitos distintos. Mesmo que a competência não exclusiva admita saneamento, a ratificação não supre a defesa omitida. A forma de recompor a garantia deve ser examinada no procedimento; ciência posterior não se confunde com participação útil na formação da decisão.',[
'Competência do superior não exerce a defesa em lugar do interessado.',
'Garantias processuais são requisitos jurídicos, não simples conveniência.',
'Publicação não substitui o exercício da defesa exigida.',
'Hierarquia não elimina competência legal nem devido processo.'
]);
add(165,'Cautela de polícia; Lei 9.784/1999, art. 45; proporcionalidade','Urgência repetia a 129 do lote anterior; cobrar cessação dos pressupostos cautelares.',
'Interdição cautelar foi adotada para conter perigo iminente. Laudo posterior confiável comprova eliminação integral desse risco e ausência de outra causa cautelar. A autoridade mantém a restrição para castigar a conduta passada, sem processo de sanção. A manutenção:',[
'não se justifica apenas pela urgência original, pois cautela não pode continuar como punição sem seus pressupostos e regime próprios.',
'é obrigatória porque risco anterior torna permanente a autoexecutoriedade, mesmo cessada a causa cautelar.',
'é válida porque a interdição se transforma em pena definitiva por decurso do tempo, dispensada apuração da infração.',
'só pode ser revista após decisão judicial que confirme o laudo, pois a Administração não pode reavaliar sua cautela.',
'é válida se a autoridade tiver competência cautelar, que inclui punição definitiva sem procedimento específico.'
], 'Medida cautelar depende de seus pressupostos e deve acompanhar a evolução do risco. Cessada a causa, não pode ser mantida apenas como castigo sem o regime de sanção aplicável. Competência e urgência para proteger não são autorização permanente para restringir ou punir sem base própria.',[
'Autoexecutoriedade não torna permanente a causa da medida.',
'Tempo não converte cautela em sanção definitiva.',
'A Administração pode e deve reexaminar os pressupostos de sua própria cautela.',
'Competência cautelar não inclui dispensa geral do procedimento sancionador.'
]);
add(166,'CF, art. 84, VI, a; reserva legal de criação de órgãos','Repetia ilegalidade genérica de decreto; aplicar limite à organização autônoma.',
'Decreto presidencial invoca organização e funcionamento da Administração federal para criar novo órgão, afirmando não aumentar a despesa. A defesa utiliza o art. 84, VI, a, como autorização suficiente. Essa base:',[
'não basta, pois a autorização constitucional veda criação ou extinção de órgãos, além de exigir ausência de aumento de despesa.',
'basta, pois não aumentar despesa é o único limite, ficando autorizada criação de órgãos por decreto autônomo.',
'basta se o novo órgão tiver poucas atribuições, porque a dimensão substitui a exigência constitucional.',
'não basta apenas por faltar personalidade própria, pois dotá-lo de personalidade por decreto resolveria a criação.',
'basta se o ato for chamado regulamento executivo, pois a denominação afasta o limite do decreto autônomo.'
], 'A autorização do art. 84, VI, a, é condicionada: não pode implicar aumento de despesa nem criação ou extinção de órgãos. Ausência de custo novo não remove a segunda vedação. Denominação e dimensão da estrutura não substituem a base constitucional ou legal necessária.',[
'Os limites são cumulativos, não uma escolha entre custo e criação.',
'Número de atribuições não é exceção à vedação.',
'Personalidade criada por decreto não sana esse limite e mudaria a própria figura.',
'O nome do ato não altera sua substância nem a reserva legal.'
]);
add(167,'Avocação e competência exclusiva; Lei 9.784/1999, arts. 11 e 15','Repetia excepcionalidade e prazo já cobrados na 74; testar limite de exclusividade legal.',
'Lei atribui competência exclusiva a órgão inferior. Superior pretende avocá-la temporariamente por motivo relevante e motivado, alegando que a hierarquia permite afastar a exclusividade. Sem norma especial de alteração da atribuição, a proposta:',[
'não se legitima só por hierarquia e motivação, pois a avocação não afasta a exclusividade conferida pela lei.',
'é válida porque temporariedade permite ao superior substituir a definição legal de competência exclusiva.',
'é válida se o órgão inferior concordar, pois competência exclusiva pode ser renunciada por acordo hierárquico.',
'converte a competência em delegável, porque a motivação altera o conteúdo da norma que a reservou.',
'é válida se publicada antes da decisão, pois o conhecimento do interessado remove a reserva legal.'
], 'Hierarquia não é poder para afastar atribuição legal exclusiva. Avocação exige requisitos próprios e respeito às competências que não admitem esse deslocamento. Motivo relevante, temporariedade, concordância e publicidade não alteram por si a reserva estabelecida em lei.',[
'Temporariedade não supera a atribuição exclusiva.',
'Competência exclusiva não é livremente renunciável pelo órgão.',
'Motivação não altera a lei nem cria delegabilidade.',
'Ciência do interessado não elimina o limite legal.'
]);
add(168,'Polícia administrativa e polícia judiciária; CTN, art. 78','Separação anterior sugeria identificar a natureza apenas pelo órgão; aplicar critério da atividade.',
'Órgão de segurança fiscaliza trânsito e impõe medida administrativa nos limites de sua competência, sem investigar crime. Analista classifica a atuação como polícia judiciária apenas porque executada por agentes policiais. O critério:',[
'é inadequado, pois a natureza depende da atividade exercida; a fiscalização administrativa não se torna investigação penal pelo órgão executor.',
'é adequado porque órgão de segurança não pode exercer atividade administrativa de polícia.',
'é adequado porque medida contra condutor é pena criminal mesmo quando a norma e o procedimento são administrativos.',
'é inadequado apenas se o condutor concordar, pois a recusa do destinatário transforma a atuação em polícia judiciária.',
'é adequado se houver auto de infração, porque documento de fiscalização administrativa equivale a inquérito policial.'
], 'A distinção deve considerar função, finalidade e regime da atuação, não apenas a identidade do executor. Polícia administrativa pode fiscalizar atividades e aplicar consequências administrativas; polícia judiciária se relaciona à apuração penal. Auto de infração e resistência à fiscalização não mudam por si essa natureza.',[
'Órgãos de segurança podem exercer atribuições administrativas legalmente conferidas.',
'Consequência administrativa não se torna pena criminal por atingir condutor.',
'Concordância não é o critério de distinção entre as funções.',
'Auto administrativo não equivale a inquérito policial.'
]);
add(169,'Poder disciplinar e sanção contratual; Lei 14.133/2021, arts. 155 e 156','Nome do poder era escolhido entre funções sem relação; distinguir apuração contratual e penal.',
'Contratado deixa de cumprir obrigação administrativa sujeita a sanção prevista no regime aplicável. A empresa pede aguardar sentença criminal, embora a apuração contratual tenha base própria e garanta defesa. Sobre a competência sancionadora administrativa:',[
'não depende, em regra, de prévia condenação penal, devendo apurar seus próprios pressupostos e observar os efeitos legais entre instâncias.',
'depende da condenação penal, pois particular contratado não pode sofrer consequência administrativa antes de ser declarado criminoso.',
'fica dispensada de processo se houver contrato, porque o vínculo substitui a demonstração do descumprimento.',
'exige escolher entre sanção civil e administrativa antes de apurar, pois elas não podem ter pressupostos próprios.',
'exige ação civil prévia para comprovar o inadimplemento, pois a Administração só pode fiscalizar a execução.'
], 'A apuração de inadimplemento e de sanções administrativas contratuais possui regime próprio e garantias. Não se exige como condição geral condenação criminal pelo mesmo episódio. Isso não significa ignorar comunicações legais entre instâncias nem presumir infração pela simples existência do contrato.',[
'Qualidade de contratado não cria essa dependência penal geral.',
'Vínculo não prova a infração nem dispensa defesa.',
'As esferas podem ter fundamentos próprios nos limites legais.',
'Não há exigência geral de prévia ação civil para apurar e sancionar o inadimplemento.'
]);
add(170,'CF, art. 5º, XI; limites do poder de polícia','Negativa anterior era descarte evidente; aplicar garantia domiciliar em fiscalização ordinária.',
'Fiscalização administrativa ordinária pretende ingressar em residência sem consentimento. Não há flagrante delito, desastre, necessidade de socorro ou determinação judicial. Invoca apenas interesse público genérico de inspeção. Nesse quadro:',[
'o poder de polícia não afasta a proteção domiciliar; a finalidade genérica não supre hipótese constitucional de ingresso.',
'o interesse público autoriza o ingresso, pois a atividade administrativa prevalece por si sobre a proteção domiciliar.',
'o ingresso é permitido durante o dia sem ordem judicial, porque o horário substitui a hipótese constitucional.',
'a recusa do morador equivale a consentimento presumido, legitimando a entrada de forma imediata.',
'a competência fiscal altera a natureza do imóvel, que deixa de ser residência no momento da visita.'
], 'A inviolabilidade domiciliar limita também a fiscalização administrativa. A Constituição prevê hipóteses próprias de ingresso sem consentimento, ausentes no caso. A referência ao período diurno não é autorização autônoma para fiscalização sem ordem judicial ou outra hipótese constitucional.',[
'Interesse público genérico não é exceção constitucional suficiente.',
'Período diurno não substitui a necessidade da determinação judicial nessa hipótese.',
'Recusa não é consentimento.',
'Visita fiscal não elimina a natureza residencial do imóvel.'
]);
add(171,'Lei 9.784/1999, art. 2º, parágrafo único, XIII','Listagem de princípios não exigia segurança jurídica aplicada; cobrar nova interpretação retroativa.',
'Administração federal adota nova interpretação de norma, sem identificar ilegalidade na orientação anterior. Pretende aplicá-la retroativamente para desfavorecer situações passadas consolidadas sob o entendimento então utilizado. No critério do art. 2º, parágrafo único, XIII:',[
'a aplicação retroativa da nova interpretação é vedada no recorte apresentado, não se confundindo com corrigir ilegalidade comprovada.',
'a interpretação nova retroage por ser mais recente, independentemente de segurança jurídica e das condições da orientação anterior.',
'a interpretação nova revoga a lei anterior, dispensando distinguir mudança interpretativa de alteração legislativa.',
'a retroatividade depende apenas da publicação, pois dar publicidade ao entendimento sana os efeitos desfavoráveis anteriores.',
'a interpretação anterior impede mudança futura, tornando o significado da norma imutável para a Administração.'
], 'A lei exige interpretação que melhor garanta o fim público e veda aplicação retroativa de nova interpretação. O comando distingue mudança de entendimento de constatação de ilegalidade anterior. Segurança jurídica não significa congelar interpretação para o futuro, mas limita o alcance retroativo proposto.',[
'Posterioridade do entendimento não autoriza essa retroatividade.',
'Interpretação administrativa não equivale a revogar a lei.',
'Publicação não remove a vedação legal.',
'A proteção temporal não torna a orientação eternamente imutável.'
]);
add(172,'Lei 9.784/1999, art. 3º, IV','Direitos eram listados entre proibições; aplicar assistência facultativa por advogado.',
'Interessado em processo administrativo federal apresenta pessoalmente alegações. Não há lei que exija representação por advogado nessa hipótese. O órgão recusa recebê-las só por falta de assinatura profissional. Pelo art. 3º, IV:',[
'a assistência por advogado é facultativa nesse contexto, de modo que a exigência imposta não se sustenta.',
'a assistência é obrigatória em processo administrativo federal, ainda que a lei não estabeleça essa exigência.',
'a falta de advogado impede alegações mas não documentos, distinção expressamente adotada como regra geral pela lei.',
'a assinatura de advogado substitui a competência da autoridade, sendo condição para existir decisão administrativa válida.',
'a participação pessoal só é possível depois de indeferimento, pois antes da decisão a representação técnica é presumida.'
], 'O administrado pode fazer-se assistir facultativamente por advogado, salvo representação obrigatória por força de lei. O caso exclui essa ressalva. O órgão não pode transformar faculdade em condição geral de recebimento, nem restringir a apresentação pessoal a uma fase posterior à decisão.',[
'A regra legal é faculdade, com ressalva não presente no caso.',
'Não há essa distinção geral como fundamento para recusar as alegações.',
'Assistência técnica não cria nem substitui competência administrativa.',
'A faculdade não nasce apenas depois do indeferimento.'
]);
add(173,'Lei 9.784/1999, arts. 47 e 48','Dever de decidir repetia prazo e manifestação expressa; distinguir instrução e decisão final.',
'Órgão de instrução conclui a análise de processo federal, mas não tem competência para a decisão final. Pretende arquivar o expediente só por essa falta de atribuição decisória, embora exista autoridade competente. Nos termos dos arts. 47 e 48:',[
'deve elaborar relatório e proposta de decisão objetivamente justificada, encaminhando o processo à autoridade competente.',
'deve proferir a decisão final mesmo sem atribuição, pois concluir a instrução transfere a competência decisória.',
'deve arquivar sem encaminhamento, pois o dever de decidir autoriza encerrar o procedimento em órgão incompetente.',
'deve aguardar pedido judicial para encaminhar, porque a autoridade administrativa competente não pode receber iniciativa interna.',
'pode tornar definitivo seu relatório sem encaminhar, desde que nenhum interessado se oponha à proposta.'
], 'O art. 47 disciplina relatório e proposta justificada pelo órgão instrutor que não decide, com encaminhamento à autoridade competente. O dever de decidir não autoriza arquivamento por simples falta de competência do instrutor nem transfere automaticamente a atribuição final para ele.',[
'Instrução concluída não altera a competência para a decisão.',
'Há providência de encaminhamento, não arquivamento por esse motivo.',
'O encaminhamento administrativo não depende de provocação judicial.',
'Ausência de oposição não atribui competência decisória ao órgão instrutor.'
]);
add(174,'Lei 9.784/1999, arts. 18, III, e 19','Interesse direto era só nomeado; aplicar litígio e dever de comunicação e abstenção.',
'Autoridade que atuaria em processo administrativo federal está litigando judicialmente com o interessado. Propõe ocultar o fato e decidir apenas questões preliminares para evitar atraso. Pela disciplina de impedimento:',[
'deve comunicar o impedimento e abster-se de atuar, não bastando limitar sua decisão às preliminares.',
'pode decidir preliminares porque o litígio só gera impedimento depois do exame de mérito.',
'pode permanecer se não houver condenação no litígio, pois a existência da ação não é suficiente.',
'deve comunicar, mas a comunicação autoriza automaticamente continuar, sem necessidade de abstenção.',
'pode substituir sua assinatura por delegação informal, preservando pessoalmente a condução das decisões.'
], 'Litigar com o interessado é hipótese de impedimento do art. 18, III. Pelo art. 19, a autoridade deve comunicar e abster-se de atuar. A garantia não se limita ao mérito nem exige condenação judicial no litígio; não é recomposta por mera troca de assinatura.',[
'O impedimento abrange atuação no processo, não só a decisão de mérito.',
'A hipótese legal não exige condenação.',
'Comunicação não elimina o dever de abstenção.',
'Delegação informal de assinatura não afasta atuação impedida.'
]);
add(175,'Lei 9.784/1999, arts. 20 e 21','Suspeição era identificada entre figuras estranhas; aplicar recurso e efeito suspensivo.',
'Interessado argui suspeição de autoridade por amizade íntima com parte contrária. O pedido é indeferido e ele interpõe recurso. Sem outra decisão que atribua suspensão, o art. 21 prevê:',[
'cabimento de recurso sem efeito suspensivo, não suspendendo o procedimento apenas pela interposição.',
'irrecorribilidade do indeferimento, porque suspeição é questão de escolha pessoal da autoridade arguida.',
'efeito suspensivo decorrente da interposição, ainda que não exista determinação específica nesse sentido.',
'conversão do recurso em impedimento definitivo, dispensada análise do fundamento de amizade íntima.',
'decisão exclusiva do Judiciário antes de prosseguir, porque o indeferimento retira a competência administrativa.'
], 'A Lei 9.784/1999 prevê suspeição por amizade íntima ou inimizade notória e recurso sem efeito suspensivo do seu indeferimento. Interposição não equivale a acolhimento nem a suspensão automática. O caso afasta outra decisão de suspensão para cobrar a regra específica.',[
'O art. 21 prevê recurso, sem essa irrecorribilidade.',
'A lei estabelece recurso sem efeito suspensivo nessa hipótese.',
'Recorrer não prova nem acolhe automaticamente o fundamento.',
'Não há transferência necessária da questão ao Judiciário.'
]);
add(176,'Lei 9.784/1999, art. 50, VII','Motivação era lista de efeitos; cobrar divergência de parecer e necessidade de fundamentar.',
'Em processo federal, autoridade decide em sentido contrário a parecer oficial. Tem competência para divergir, mas não expõe razões, afirmando que o parecer é apenas consultivo. À luz do art. 50:',[
'a natureza consultiva não dispensa motivação da decisão divergente, com indicação de fatos e fundamentos jurídicos.',
'a possibilidade de divergir elimina o dever de explicar, pois motivação é exigida apenas quando o parecer vincula.',
'a divergência torna o parecer automaticamente inexistente, dispensando registrar sua análise na decisão.',
'a motivação só é exigível se o parecer tiver sido solicitado pelo interessado, e não pela própria Administração.',
'a decisão deve ser tomada pelo parecerista, pois divergir transfere a competência da autoridade para o órgão consultivo.'
], 'O art. 50 exige motivação quando o ato discrepa de pareceres, laudos, propostas e relatórios oficiais. Não se confunde liberdade jurídica de divergir com dispensa de fundamentar. A autoridade deve assumir a decisão e explicar seus fundamentos, sem transferência de competência ao consultor.',[
'Parecer não vinculante também pode gerar a exigência de justificar a divergência.',
'Divergir não elimina a existência nem a relevância instrutória do parecer.',
'A hipótese legal não depende de quem solicitou o parecer.',
'Divergência não transfere competência decisória.'
]);
add(177,'Lei 9.784/1999, art. 57','Pergunta anterior cobrava número isolado; testar ressalva legal e ato normativo inferior.',
'Procedimento federal está sujeito à regra geral do art. 57, sem lei específica diversa. Portaria pretende instituir quarta instância de tramitação recursal, contrariando o limite legal. A justificativa é que norma interna equivale à disposição legal específica ressalvada. Nesse contexto:',[
'a portaria não afasta o máximo de três instâncias administrativas fixado na regra geral por essa equiparação.',
'a portaria afasta o limite, pois a ressalva à disposição legal específica inclui a vontade interna de organizar recursos.',
'o limite só alcança processos judiciais, deixando a Administração livre para criar instâncias por portaria.',
'o limite impõe três recursos adicionais em cada órgão, podendo a portaria repetir essa sequência sem outra lei.',
'o limite é afastado por concordância do recorrente, que passa a definir a estrutura de instâncias administrativas.'
], 'O art. 57 prevê tramitação por no máximo três instâncias administrativas, salvo disposição legal diversa. O caso exclui lei específica e apresenta ato inferior que contraria o limite. Organização interna e anuência do interessado não equivalem à ressalva legal nem criam reexames adicionais ilimitados.',[
'Ato interno não pode contrariar a regra legal mediante essa equiparação.',
'O dispositivo trata de instâncias administrativas.',
'Não se institui sequência adicional a cada órgão para esvaziar o limite.',
'O interessado não fixa a estrutura legal de instâncias.'
]);
add(178,'Lei 9.784/1999, art. 65 e parágrafo único','Revisão era apenas novos fatos; distinguir proibição de agravamento da regra recursal.',
'Processo sancionador federal é revisto pelo art. 65 após surgirem circunstâncias relevantes. A autoridade identifica fundamento para aumentar a sanção e oferece manifestação prévia ao sancionado. Ele sustenta que a revisão não pode agravar. Quanto ao ponto:',[
'a manifestação prévia não afasta a proibição de agravamento própria da revisão do art. 65.',
'a manifestação permite agravar, pois a revisão segue integralmente a mesma regra de alteração no recurso administrativo.',
'a revisão exige aumento se a autoridade encontrar fundamento, porque fatos novos só podem favorecer a Administração.',
'a revisão passa a ser nova sanção autônoma pelo simples oferecimento de defesa, dispensando seus pressupostos próprios.',
'a proibição de agravar só vale se a revisão for pedida pelo interessado, desaparecendo quando instaurada de ofício.'
], 'O parágrafo único do art. 65 veda agravamento da sanção na revisão. Não basta importar a disciplina de possível alteração desfavorável em recurso mediante prévia oitiva. A revisão pode ser provocada ou de ofício, mas a vedação não depende dessa origem.',[
'Recurso e revisão não têm disciplina idêntica quanto ao agravamento.',
'Fatos novos podem demonstrar inadequação sem autorizar agravar nessa via.',
'Oferecer defesa não cria novo procedimento sancionador por mudança de nome.',
'A vedação alcança a revisão de ofício também.'
]);
add(179,'Lei 9.784/1999, art. 66','Prazo de decidir repetia a 37; cobrar contagem contínua e prorrogação do vencimento.',
'Prazo em dias de processo administrativo federal não tem regra especial de contagem. O setor pretende contar apenas dias úteis por aplicar diretamente a regra do processo judicial. Segundo o art. 66, a orientação adequada é:',[
'contar de modo contínuo, excluindo o dia inicial e incluindo o vencimento, com a prorrogação legal se não houver expediente no último dia.',
'contar apenas dias úteis, pois o regime judicial substitui o art. 66 mesmo quando não existe lacuna ou regra especial.',
'incluir o dia da ciência e excluir o vencimento, sem prorrogação quando o último dia não tiver expediente.',
'contar somente datas de movimentação dos autos, pois o prazo fica suspenso enquanto o processo permanece no setor.',
'iniciar a contagem apenas após concordância do interessado com a intimação, ainda que já exista ciência oficial válida.'
], 'Pelo art. 66, prazos em dias contam-se continuamente, excluído o começo e incluído o vencimento. Se o último dia não tiver expediente ou este terminar antes da hora normal, prorroga-se ao primeiro dia útil seguinte. O regime específico não é substituído pela regra judicial de dias úteis sem fundamento.',[
'A lei contém disciplina própria e não apresenta a lacuna invocada.',
'Inverte exclusão e inclusão e ignora a prorrogação legal.',
'Permanência no setor não suspende automaticamente o prazo.',
'Ciência oficial válida não exige concordância para iniciar o prazo.'
]);
add(180,'Lei 9.784/1999, art. 38, § 2º','Contraditório era identificado por expressão genérica; aplicar indeferimento motivado de prova.',
'Interessado requer diligência repetitiva e sem pertinência com os fatos discutidos. A autoridade demonstra motivadamente sua desnecessidade e a indefere. Não há outra razão de recusa. No regime do art. 38, § 2º:',[
'o direito de influenciar a decisão convive com recusa motivada de provas impertinentes, desnecessárias ou protelatórias.',
'o contraditório exige deferir a diligência, pois a parte determina livremente quais provas a Administração deve produzir.',
'o indeferimento só seria possível por acordo do interessado, mesmo quando a diligência é comprovadamente desnecessária.',
'o indeferimento torna a decisão de mérito vinculada ao pedido da parte, compensando a ausência da diligência.',
'a autoridade pode dispensar a motivação ao reconhecer repetição, pois a desnecessidade elimina o dever de justificar a recusa.'
], 'O art. 38, § 2º, admite recusar motivadamente provas ilícitas, impertinentes, desnecessárias ou protelatórias. Participação efetiva não equivale a deferimento irrestrito de diligências. A decisão deve justificar a recusa e continuar apreciando o mérito com base na instrução pertinente.',[
'A parte pode requerer prova, sem impor diligência desnecessária.',
'A lei não condiciona a recusa fundamentada à concordância da parte.',
'Indeferir prova não determina deferimento compensatório do mérito.',
'A motivação da recusa é exigência expressa.'
]);
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Administrativo_Ajustes_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===2).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-administrativo').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);if(!old)throw Error('Número inexistente '+r.n);return{question:{...old,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'administrativo-ajustes-20261211-l2'},decision:'rewrite_after_individual_reading',finding:r.finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:false,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=07%2F08%2F2013&num_registro=201001066003',
'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
'https://www.planalto.gov.br/ccivil_03/leis/l8987cons.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
'https://jurisprudencia.stf.jus.br/pages/search/seq-sumula473/false',
'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=1602',
'https://www.stf.jus.br/arquivo/informativo/documento/informativo996.htm',
'https://portal.stf.jus.br/processos/downloadPeca.asp?ext=.pdf&id=15368754308'
];
fs.writeFileSync('dist/assets/administrativo-ajustes-lote2.js','// Lote 2: 50 reparos após leitura e decisão individual.\nexport const administrativoAjustesLote2 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Administrativo_Ajustes_Lote_2_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline,count:50,method:'Leitura de todas as opções, comando e explicação dos 50 originais; decisão individual de reescrita, resolução fundamentada e razões específicas de descarte. Ordem de alternativas embaralhada e persistida, sem preenchimento automático.',sources,normativeCutoff:'2026-12-11',scope:'Lote 2: atos, poderes e processo; decisões individuais dos 50 itens 131–180. Acrescenta condições e consequências aplicadas, distinguindo os objetivos próximos do lote anterior.',limits:'Lote parcial: 100 candidatos e 100 provisórios ainda não conferidos nesta rodada. Não declara encerramento de Administrativo nem dificuldade psicometricamente uniforme.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
