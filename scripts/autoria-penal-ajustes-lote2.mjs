import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='467f7b7',temp='dist/assets/.penal-autoria-l2-baseline.mjs';
if(fs.existsSync(temp))throw Error('Arquivo temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons,classification)=>rows.push({n,basis,finding,stem,options,explanation,reasons,classification});
add(83,'CP, art. 155, caput e § 3º','A resposta alheia e móvel aparecia entre alternativas sobre imóvel e propriedade federal exclusiva.',
'Mediante ligação clandestina, agente subtrai energia elétrica economicamente valorável de fornecimento alheio. A defesa sustenta faltar coisa móvel corpórea. Considerando especificamente o objeto material do furto:',[
'a energia elétrica integra a equiparação legal a coisa móvel para o objeto material do furto descrito.',
'a energia só pode ser objeto de furto se previamente armazenada em equipamento transportável.',
'a ausência de corpo físico restringe o fato à responsabilidade civil, mesmo com subtração dolosa comprovada.',
'a equiparação exige que a empresa fornecedora pertença ao poder público, excluídas concessionárias privadas.',
'a energia caracteriza documento representativo de crédito, exigindo tratar a subtração como falsidade documental.'
], 'O § 3º do art. 155 equipara a coisa móvel a energia elétrica ou qualquer outra que tenha valor econômico. Não se exige armazenamento físico nem propriedade estatal do fornecedor. A análise dos demais elementos do furto continua necessária; o argumento de incorporeidade, isoladamente, não afasta o objeto material legalmente equiparado.',[
'A equiparação não exige prévio armazenamento em objeto transportável.',
'A previsão legal impede afastar a esfera penal apenas por ausência de corporeidade.',
'O § 3º não estabelece essa limitação quanto ao proprietário da energia.',
'Energia subtraída não se torna documento de crédito pela equiparação legal.'
]);
add(95,'CP, art. 157, caput','A natureza complexa do roubo era reconhecida entre bens jurídicos sem contato com o delito.',
'Para subtrair relógio, agente imobiliza e agride a vítima, superando sua resistência. A defesa quer afastar roubo porque a finalidade era exclusivamente patrimonial. No exame da natureza complexa desse delito:',[
'a violência pessoal instrumental integra a estrutura do roubo, apesar de a finalidade do agente ser patrimonial.',
'a finalidade patrimonial transforma a violência em fato irrelevante, impondo enquadramento em furto.',
'a violência só integra roubo quando a finalidade principal é lesionar, ainda que não exista intenção patrimonial.',
'a combinação exige dois processos autônomos, pois a estrutura típica não reúne subtração e violência pessoal.',
'a violência só qualifica o furto se causar lesão grave, mantendo-se furto simples nos demais resultados.'
], 'O roubo combina subtração patrimonial com violência, grave ameaça ou redução da resistência da pessoa. É justamente a utilização da violência como meio de subtrair que integra sua estrutura complexa. Finalidade patrimonial não dispensa considerar a ofensa à liberdade ou integridade pessoal nem converte o fato automaticamente em furto.',[
'A finalidade patrimonial não neutraliza a violência pessoal instrumental.',
'O roubo exige finalidade patrimonial; não se define por finalidade exclusivamente lesiva.',
'O tipo reúne os elementos em uma estrutura delitiva própria.',
'Violência pessoal não é simples qualificadora de furto condicionada a lesão grave.'
]);
add(100,'CP, arts. 155, 168 e 171','A síntese só trocava nomes e definições, com correta muito mais extensa.',
'Pessoa recebe legitimamente um equipamento para guardá-lo e devolvê-lo, sem fraude inicial. Dias depois, decide vendê-lo como se fosse seu e efetiva a venda. A inversão posterior de sua relação com o bem distingue o caso porque:',[
'a posse ou detenção inicialmente legítima seguida da inversão do ânimo caracteriza a dinâmica de apropriação indébita descrita.',
'a venda posterior deve ser tratada como furto, pois a decisão de ficar com o bem transforma a entrega inicial em subtração.',
'a falta de fraude inicial torna o episódio mero descumprimento contratual, apesar da venda consciente da coisa alheia.',
'a decisão posterior prova fraude anterior à entrega, configurando estelionato sem necessidade de outros elementos.',
'a venda configura receptação, pois a coisa passa a ser produto de crime praticado pelo próprio guardião.'
], 'A apropriação indébita pressupõe coisa alheia móvel de que o agente já tinha posse ou detenção e posterior inversão do comportamento para agir como dono. A ausência de fraude inicial e de subtração na origem distingue a hipótese delimitada de estelionato e furto. Não se presume retroativamente um meio fraudulento pela decisão posterior.',[
'A entrega legítima inicial não se transforma em subtração pelo simples ato posterior.',
'Posse legítima na origem não autoriza posterior apropriação da coisa alheia.',
'A decisão posterior não demonstra por si fraude antecedente.',
'Não se trata da recepção de produto de crime antecedente de outro agente.'
]);
add(102,'CP, art. 155, § 2º','Distratores confundiam privilégio com absolvição de forma evidente.',
'Primário pratica furto de coisa de pequeno valor. A decisão reconhece os pressupostos do § 2º do art. 155, mas rejeita insignificância pelas circunstâncias concretas. Quanto às consequências do privilégio, o juiz:',[
'pode aplicar uma das soluções legais: substituir reclusão por detenção, reduzir a pena de um a dois terços ou aplicar somente multa.',
'deve absolver pela insignificância, pois os dois requisitos do privilégio já fornecem fundamento suficiente para a atipicidade material.',
'deve substituir a reclusão por detenção e acumular obrigatoriamente redução de dois terços com multa isolada.',
'pode apenas substituir a reclusão por pena restritiva de direitos, pois o § 2º não admite multa como solução própria.',
'deve extinguir a punibilidade se a coisa tiver pequeno valor, ainda que o agente não a tenha restituído.'
], 'O furto privilegiado do art. 155, § 2º, não se confunde com atipicidade material por insignificância. A norma oferece consequências alternativas: substituição da reclusão por detenção, diminuição de um a dois terços ou aplicação somente de multa. Primariedade e pequeno valor não produzem absolvição ou extinção automática da punibilidade.',[
'Privilégio e insignificância são institutos distintos.',
'As soluções legais não devem ser somadas obrigatoriamente nessa forma.',
'A multa isolada consta expressamente da disciplina do privilégio.',
'Pequeno valor não constitui por si causa de extinção da punibilidade.'
]);
add(105,'CP, art. 157, § 1º','A questão repetia a definição geral de roubo e a de crime complexo da 95.',
'Logo depois de subtrair objeto sem violência, agente é surpreendido e emprega violência contra a pessoa que tenta recuperá-lo, para assegurar a detenção da coisa. A unidade do episódio e essa finalidade estão comprovadas. O caso corresponde a:',[
'roubo impróprio, porque a violência imediatamente posterior serve para assegurar a detenção da coisa subtraída.',
'furto em concurso com o delito de violência, porque a anterioridade da subtração impede valorar a agressão como roubo no episódio.',
'extorsão, porque conservar a coisa subtraída equivale a obter prestação indispensável da vítima.',
'roubo próprio, pois o § 1º exige que a violência anteceda a primeira movimentação do bem.',
'apropriação indébita, porque a posse obtida na subtração já era legítima quando a violência ocorreu.'
], 'O § 1º do art. 157 alcança quem, logo depois da subtração, emprega violência ou grave ameaça para assegurar a impunidade do crime ou a detenção da coisa. O caso fixa a continuidade imediata e a finalidade de conservar a coisa. Não há posse legítima inicial nem prestação patrimonial indispensável exigida da vítima.',[
'A violência posterior pode integrar expressamente o roubo impróprio.',
'A conservação mediante violência não descreve, por si, a dinâmica de extorsão.',
'A violência posterior distingue justamente a figura do § 1º.',
'Posse decorrente de subtração não é a posse legítima inicial da apropriação indébita.'
]);
add(109,'CP, art. 163, parágrafo único, I e cominação final','A chave condicionava indevidamente a pena correspondente à violência à existência de crime mais grave.',
'Para destruir bem particular alheio, agente emprega violência contra seu proprietário e causa lesão corporal típica comprovada. A violência qualifica o dano e não há hipótese especial de absorção. Pela cominação do art. 163, parágrafo único:',[
'a pena do dano qualificado é aplicada além da pena correspondente à violência, sem exigir que a lesão seja delito mais grave que o dano.',
'a pena da lesão é absorvida pelo dano qualificado, porque a violência já foi considerada para definir essa forma de dano.',
'a pena da violência só pode ser aplicada se a lesão tiver pena abstrata superior à do dano qualificado.',
'a violência determina enquadramento em roubo, pois o prejuízo patrimonial e a agressão substituem a finalidade de subtração.',
'a pena da lesão substitui a do dano, porque a ofensa à pessoa prevalece e absorve a destruição patrimonial delimitada.'
], 'A cominação do dano qualificado prevê pena além da correspondente à violência. A norma não limita essa cumulação à violência que constitua crime mais grave. A hipótese fixa lesão típica e afasta absorção especial, permitindo aplicar o comando sem presumir finalidade de subtração própria de roubo.',[
'A lei prevê expressamente a pena correspondente à violência além da do dano.',
'Essa superioridade de pena não é requisito escrito da cominação.',
'A violência para destruir não demonstra a finalidade de subtração exigida no roubo.',
'A proteção pessoal não elimina o dano patrimonial descrito e a cominação cumulativa.'
]);
add(110,'CP, art. 164','O tipo era copiado e havia opções de crimes sem elementos próximos.',
'Sem consentimento de quem de direito, agente introduz animais em terreno alheio. Eles são retirados antes de causar qualquer prejuízo. Não há outra infração demonstrada. Para a consumação da figura do art. 164:',[
'falta o prejuízo exigido expressamente pelo tipo, não bastando a introdução não consentida para considerá-lo consumado.',
'basta a introdução sem consentimento, pois o prejuízo aparece apenas como causa de aumento da pena.',
'o prejuízo deve ser presumido pela entrada dos animais, sem admitir prova de retirada antes de dano.',
'a ausência de dano permite considerar consumado o delito, desde que os animais tenham valor econômico.',
'a consumação depende de abandono definitivo dos animais, pois a introdução temporária não é conduta prevista.'
], 'O art. 164 pune introduzir ou deixar animais em propriedade alheia, sem consentimento, desde que do fato resulte prejuízo. A ausência de prejuízo impede afirmar consumação dessa figura nos termos delimitados. O enunciado não pede decidir tentativa ou outro ilícito sem seus pressupostos, mas reconhecer a exigência típica do resultado.',[
'O prejuízo integra o tipo, e não apenas uma majorante.',
'Não há presunção irrefutável de prejuízo pela entrada.',
'Valor dos animais não substitui o prejuízo resultante para a propriedade alheia.',
'Introduzir animais também é verbo típico; não se exige abandono definitivo em toda hipótese.'
]);
add(114,'CP, art. 171, caput e § 2º-A','A fraude eletrônica era escolhida entre crimes sem relação com a obtenção patrimonial.',
'Falso atendente aborda vítima em rede social, obtém informações que ela fornece por erro induzido e as usa para consumar vantagem ilícita em prejuízo dela. Estão provados os elementos do estelionato. Para a incidência do § 2º-A:',[
'o mecanismo descrito realiza fraude eletrônica do § 2º-A, pelo uso dos dados fornecidos em erro para obter a vantagem ilícita.',
'o uso de rede social impõe furto eletrônico, ainda que a obtenção das informações resulte de erro induzido na vítima.',
'a forma eletrônica exige invasão prévia de dispositivo, sendo insuficiente a obtenção fraudulenta dos dados fornecidos.',
'o fornecimento voluntário de dados torna lícita a vantagem, mesmo quando a vontade foi formada pelo engano comprovado.',
'a forma qualificada exige que a vítima conheça a falsidade do atendimento, afastando sua aplicação ao erro induzido.'
], 'O § 2º-A contempla fraude com utilização de informações fornecidas pela vítima ou terceiro induzido a erro por redes sociais, contatos telefônicos ou meios fraudulentos análogos. A hipótese não se resolve pelo simples uso da internet: especifica o mecanismo fraudulento e a utilização dos dados. Invasão técnica de dispositivo não é requisito cumulativo dessa figura.',[
'O meio eletrônico não elimina a dinâmica fraudulenta do estelionato descrita.',
'O dispositivo não exige invasão de aparelho além do fornecimento fraudulento de informações.',
'Consentimento formado pelo engano não legitima a vantagem ilícita.',
'A indução a erro, e não a ciência da fraude pela vítima, integra o mecanismo indicado.'
]);
add(115,'CP, art. 171, caput e § 2º, VI','O tipo nominal não examinava a necessidade de fraude na emissão de cheque.',
'Cheque é devolvido por insuficiência de fundos. A investigação ainda não esclareceu se havia intenção fraudulenta no negócio ou simples inadimplemento superveniente. Para concluir por fraude no pagamento por cheque, deve-se considerar que:',[
'é necessário demonstrar a fraude no negócio, que não se prova exclusivamente pela devolução por insuficiência de fundos.',
'a devolução comprova por presunção absoluta o dolo de obter vantagem ilícita no momento do negócio.',
'a falta de fundos torna o crime culposo, dispensada a demonstração de fraude e de obtenção de vantagem.',
'a boa-fé na origem deve ser reservada à dosimetria, permanecendo a tipicidade demonstrada pelo inadimplemento do emitente.',
'a apresentação do cheque substitui a necessidade de prejuízo e de nexo entre fraude e disposição patrimonial.'
], 'O art. 171, § 2º, VI, é figura de estelionato e exige examinar os elementos do delito, inclusive a fraude. A insuficiência de fundos não transforma por si inadimplemento em crime nem cria modalidade culposa. É necessário esclarecer a dinâmica do negócio e o elemento subjetivo, sem presumir fraude apenas pelo retorno bancário.',[
'O resultado bancário não prova de maneira irrefutável o dolo antecedente.',
'Não há essa conversão geral do estelionato em crime culposo.',
'Boa-fé e ausência de fraude podem impedir a própria tipicidade, não apenas reduzir pena.',
'A apresentação do título não dispensa os elementos patrimoniais exigidos.'
]);
add(116,'CP, art. 172','A resposta era o nome do crime já reproduzido no enunciado.',
'Empresa vende efetivamente cem unidades de mercadoria. Com ciência da falsidade, o responsável emite duplicata correspondente a duzentas unidades para cobrança. Para o art. 172, a existência de parte real da operação:',[
'não afasta a figura, porque o tipo também abrange falta de correspondência da mercadoria em quantidade ou qualidade.',
'afasta o tipo, pois duplicata simulada pressupõe inexistência integral de venda ou prestação de serviço.',
'converte o fato em mero erro civil, mesmo comprovada a emissão dolosa pelo dobro da quantidade vendida.',
'exige falsidade ideológica genérica, pois a quantidade é dado de conteúdo documental e não hipótese própria do art. 172.',
'afasta o tipo se a assinatura do emitente for autêntica, ainda que os dados comerciais sejam deliberadamente falsos.'
], 'O art. 172 inclui emissão de fatura, duplicata ou nota de venda sem correspondência com a mercadoria em quantidade ou qualidade ou com o serviço prestado. Não é necessário que toda a operação seja fictícia. Autenticidade da assinatura não legitima conteúdo comercial deliberadamente incompatível com a operação.',[
'A divergência dolosa de quantidade também integra a descrição legal.',
'A emissão dolosa comprovada não se reduz a erro civil pela existência de venda parcial.',
'Duplicata está expressamente incluída no art. 172.',
'Assinatura autêntica não supre a correspondência exigida dos dados comerciais.'
]);
add(117,'CP, art. 180, §§ 1º e 2º','Opções não exploravam o alcance de atividade comercial irregular.',
'Em comércio clandestino mantido em residência, agente adquire e expõe à venda, em proveito próprio, bens que sabe serem produto de crime. Não participou dos crimes de origem. Para a receptação qualificada:',[
'o comércio clandestino residencial está abrangido pela equiparação do § 2º e permite a forma comercial qualificada descrita.',
'a ausência de registro empresarial impõe receptação simples, pois o § 1º exige empresa formalmente constituída.',
'o endereço residencial impede considerar atividade comercial, mesmo demonstrada venda habitual com finalidade de lucro.',
'o conhecimento efetivo da origem afasta a qualificadora, que pune apenas quem suspeita da procedência criminosa.',
'a venda habitual transforma o agente em autor dos furtos antecedentes, dispensada prova de participação neles.'
], 'O § 2º do art. 180 equipara à atividade comercial qualquer forma de comércio irregular ou clandestino, inclusive em residência. A hipótese prova atividade comercial e ciência da origem criminosa, sem participação no delito antecedente. Formalização empresarial não é requisito da qualificadora, e maior conhecimento da origem não constitui benefício para o receptor.',[
'O § 2º abrange comércio irregular, sem exigir registro formal.',
'Comércio residencial é expressamente contemplado pela equiparação.',
'Saber da origem criminosa não afasta a figura qualificada em favor do simples suspeitante.',
'A receptação não permite presumir participação nos delitos antecedentes.'
]);
add(118,'CP, art. 180, caput e § 4º','A ciência da origem era contraposta a nacionalidade e imóveis, sem testar autonomia do delito.',
'Objeto é comprovadamente produto de furto, embora não se tenha identificado o autor da subtração. Terceiro, sem participação no furto, o adquire em proveito próprio sabendo da origem criminosa. A ausência de identificação do autor antecedente:',[
'não impede a receptação dolosa delimitada, pois a origem criminosa e a ciência do adquirente foram provadas.',
'impede a receptação até haver condenação definitiva pelo furto e identificação nominal de seu autor.',
'impõe receptação culposa, pois o dolo dependeria de conhecer também a identidade do autor da subtração.',
'afasta a tipicidade porque o § 4º exige que o autor antecedente também seja punível e tenha sido denunciado.',
'torna o adquirente autor do furto por substituição, mesmo provada sua não participação na subtração.'
], 'O art. 180, § 4º, permite punir receptação ainda que desconhecido ou isento de pena o autor do crime de origem. Isso não dispensa provar a origem criminosa da coisa e os requisitos subjetivos da modalidade imputada. Autonomia da receptação não autoriza presumir que o receptor praticou a subtração.',[
'Condenação definitiva antecedente e identificação nominal não são exigências do § 4º.',
'É possível conhecer a origem criminosa sem conhecer a identidade do autor.',
'O § 4º contempla justamente autor desconhecido ou isento de pena.',
'Não há substituição automática da autoria do furto pela condição de adquirente.'
]);
add(119,'CP, art. 171, § 2º, I','O tipo de disposição de coisa alheia era contraposto a crimes sem relação com a venda.',
'Sabendo que o objeto pertence a terceiro e sem poder dele dispor, agente o oferece em locação como se fosse proprietário. Engana o contratante e obtém vantagem ilícita com prejuízo demonstrado. Para a figura do art. 171, § 2º, I:',[
'a locação fraudulenta descrita integra a disposição de coisa alheia como própria prevista no inciso.',
'a ausência de venda afasta a figura, pois locação não integra as formas de disposição equiparadas ao estelionato.',
'a propriedade alheia impõe furto, mesmo sem subtração descrita e com obtenção fraudulenta da vantagem.',
'a existência de contrato torna o fato atípico, pois nenhuma disposição contratual pode constituir crime patrimonial.',
'a assinatura autêntica das partes exclui fraude, ainda que o agente tenha falseado sua condição de proprietário.'
], 'O § 2º, I, inclui vender, permutar, dar em pagamento, em locação ou em garantia coisa alheia como própria. A locação fraudulenta delimitada, com vantagem e prejuízo, não exige transferência definitiva da propriedade. A existência formal de contrato ou de assinaturas verdadeiras não elimina o engano sobre a titularidade e o poder de disposição.',[
'Locação consta expressamente do inciso.',
'A coisa ser alheia não permite ignorar o modo fraudulento de obtenção descrito.',
'O uso de contrato não neutraliza uma fraude penalmente típica.',
'A fraude pode recair sobre os fatos declarados, sem falsificação de assinaturas.'
]);
add(123,'CP, arts. 155 e 163','A comparação abstrata não exigia resolver um caso de dano sem assenhoramento.',
'Por vingança, agente destrói no local o equipamento particular de um desafeto. Desde o início quer inutilizá-lo, sem tomá-lo para si ou para terceiro; não há outra circunstância qualificadora. Para distinguir dano de furto:',[
'a destruição dolosa de coisa alheia sem finalidade de assenhoramento caracteriza o dano simples delimitado.',
'a perda econômica da vítima basta para furto, independentemente de subtração e intenção de apropriação.',
'a vingança afasta o dolo de dano, pois o art. 163 exige finalidade de enriquecimento do autor.',
'a ausência de retirada do local afasta o dano consumado, que dependeria da perda da posse antes da inutilização.',
'a intenção de destruir determina apropriação indébita, ainda que não houvesse posse ou detenção prévia legítima.'
], 'O dano do art. 163 envolve destruir, inutilizar ou deteriorar coisa alheia. A hipótese fixa vontade de destruir, sem finalidade de assenhoramento, distinguindo-se do furto. Prejuízo patrimonial não é sinônimo de subtração, e enriquecimento do agente não é requisito geral do dano.',[
'Furto não se define apenas por prejuízo da vítima.',
'Finalidade de enriquecimento não é elementar do dano simples.',
'O dano pode consumar-se sem deslocamento físico do bem.',
'Apropriação indébita tem pressupostos possessórios e de apropriação ausentes.'
]);
add(124,'CP, arts. 155 e 171','O comando dava uma recomendação genérica de estudo e não um problema para resolver.',
'Comprador, convencido por fraude anterior ao negócio, transfere voluntariamente valor ao agente, que obtém vantagem ilícita em prejuízo dele. A transferência é o meio necessário escolhido para obter a vantagem; não houve tomada clandestina do dinheiro. A distinção central aponta para:',[
'estelionato, pela disposição patrimonial da vítima determinada pelo erro fraudulentamente provocado.',
'furto mediante fraude, porque o engano deve ser considerado meio de subtração mesmo nessa transferência determinada pelo erro.',
'apropriação indébita, porque o recebimento do pagamento transfere posse legítima que exclui a relevância da fraude anterior.',
'receptação dolosa, porque a transferência faz o valor tornar-se produto de crime anterior praticado por terceiro.',
'extorsão, pois o erro provocado equivale à grave ameaça exigida para a prestação patrimonial constrangida.'
], 'No estelionato, a fraude induz ou mantém a vítima em erro e determina disposição patrimonial que gera vantagem ilícita e prejuízo. A hipótese afasta subtração clandestina e fixa a transferência como resultado do engano. Isso difere da fraude que apenas reduz vigilância para uma subtração e da posse inicialmente legítima sem fraude antecedente.',[
'A fraude deve ser analisada em sua função concreta, não torna toda obtenção em furto.',
'A entrega foi provocada por fraude antecedente, afastando o pressuposto apresentado.',
'Não há aquisição de produto de crime antecedente de terceiro.',
'Erro e ameaça são mecanismos distintos; a hipótese não descreve coação.'
]);
add(125,'CP, arts. 157 e 158','O próprio comando fornecia a distinção e pedia julgá-la entre negativas artificiais.',
'Sob grave ameaça, vítima realiza operação bancária que depende de senha exclusivamente conhecida por ela. Sua colaboração é indispensável à vantagem econômica pretendida, que não chega a ser recebida. Na distinção com roubo:',[
'a colaboração patrimonial indispensável sob coação aponta para extorsão, sem exigir o efetivo recebimento da vantagem para sua consumação.',
'a falta de recebimento impõe furto tentado, porque a grave ameaça deixa de ser relevante sem vantagem obtida.',
'a senha exclusiva transforma o fato em estelionato, ainda que a vítima conheça a coação e não esteja em erro.',
'a presença de grave ameaça determina roubo, pois o caráter indispensável da operação bancária não altera essa classificação.',
'a operação bancária determina apropriação indébita, porque o agente passa a ter posse legítima antes do recebimento.'
], 'A extorsão envolve constranger a vítima, com finalidade de vantagem econômica indevida, a fazer, tolerar ou deixar de fazer algo. No caso, a atuação indispensável da vítima diferencia a dinâmica da subtração do roubo. Conforme a Súmula 96 do STJ, a consumação da extorsão independe da obtenção da vantagem indevida, mantidos os demais pressupostos.',[
'A ausência de recebimento não elimina a coação nem impõe furto.',
'Não há disposição por erro, mas por coação conhecida pela vítima.',
'Grave ameaça também pode integrar extorsão; é preciso analisar a dinâmica de obtenção.',
'Não foi demonstrada posse legítima prévia do agente sobre a coisa alheia.'
]);
add(130,'CP, arts. 103, 107, IV, e 167','Era a terceira síntese de trocas nominais patrimoniais; substituída por objetivo próprio de punibilidade previsto no plano.',
'Vítima maior e capaz conhece desde o fato a identidade do autor de dano simples, sujeito à queixa. Registra boletim de ocorrência, mas deixa transcorrer mais de seis meses sem exercer o direito de queixa. Não há suspensão, impedimento ou regra especial de prazo. A consequência é:',[
'decadência do direito de queixa, com extinção da punibilidade; o boletim, isoladamente, não equivale ao exercício desse direito.',
'interrupção do prazo decadencial pelo boletim, recomeçando a contagem após o relatório policial.',
'prescrição pela pena em abstrato, pois o prazo de seis meses é contado conforme o art. 109.',
'possibilidade de apresentar a queixa depois do inquérito, porque o boletim preservou o direito durante a investigação.',
'renúncia que admite retratação por manifestação posterior da vítima, antes de decisão judicial sobre a falta de queixa.'
], 'O art. 167 sujeita o dano simples à queixa. Pelo art. 103, o prazo comum de seis meses conta-se do conhecimento de quem é o autor. A inércia delimitada gera decadência, causa de extinção da punibilidade do art. 107, IV. Boletim de ocorrência não substitui o exercício da queixa nem cria, por si, interrupção desse prazo.',[
'O boletim não estabelece a interrupção e o reinício propostos.',
'Decadência e prescrição têm fundamentos e critérios de contagem distintos.',
'Comunicar à polícia não preserva indefinidamente o direito de queixa.',
'Decadência não se confunde com renúncia retratável dependente de confirmação.'
],{topic:'Punibilidade',area:'Decadência na ação penal privada'});
add(131,'CP, art. 289, caput','O núcleo de moeda falsa era transcrito e a resposta consistia em repeti-lo.',
'Agente fabrica cédulas estrangeiras que ainda têm curso legal no país emissor, com aptidão comprovada para enganar. A falsificação é descoberta antes de sua colocação em circulação. Para o caput do art. 289:',[
'a fabricação descrita consumou moeda falsa, por envolver cédulas aptas e de curso legal no estrangeiro.',
'a moeda estrangeira fica fora do tipo, pois ele protege apenas cédulas de curso legal no Brasil.',
'a ausência de circulação impede consumação, mesmo com a fabricação completa de cédulas aptas.',
'a aptidão para enganar dispensa verificar curso legal, sendo indiferente que a moeda já não circule legitimamente.',
'a descoberta antes da circulação converte a fabricação em estelionato consumado contra o Estado brasileiro.'
], 'O art. 289 pune falsificar, fabricando ou alterando moeda de curso legal no País ou no estrangeiro. A fabricação completa e apta não depende de colocação em circulação para consumar o caput. Curso legal e aptidão são dados distintos; não se presume estelionato consumado apenas pela descoberta das cédulas.',[
'O caput inclui expressamente moeda de curso legal no estrangeiro.',
'Colocação em circulação não é requisito adicional da fabricação consumada.',
'A aptidão não elimina a referência legal ao curso da moeda.',
'Não foi descrita obtenção de vantagem por fraude contra vítima determinada.'
]);
add(132,'CP, art. 289, §§ 1º e 2º','Não diferenciava o recebimento de boa-fé seguido de circulação consciente.',
'Pessoa recebe cédula de boa-fé. Depois descobre com segurança que é falsa e, para evitar o prejuízo, a restitui conscientemente à circulação. Não participou da fabricação. A situação tem disciplina:',[
'específica no § 2º do art. 289, que considera o recebimento de boa-fé seguido da circulação após ciência da falsidade.',
'atípica, pois a boa-fé no recebimento deve continuar a reger a responsabilidade pelo repasse posterior da mesma cédula.',
'de fabricação de moeda falsa, porque a decisão de repassar equivale a ter produzido a cédula desde a origem.',
'culposa, pois a ausência de conhecimento no recebimento impede atribuir dolo ao repasse posterior.',
'idêntica à de quem já recebeu a cédula sabendo da falsidade, sem relevância da condição inicial prevista na lei.'
], 'O § 2º prevê figura própria para quem recebe a moeda de boa-fé e, após conhecer sua falsidade, a restitui à circulação. A boa-fé inicial não legitima o repasse consciente posterior; também não se pode ignorá-la para equiparar sem ressalvas o caso ao recebimento originariamente doloso do § 1º.',[
'O elemento subjetivo deve ser avaliado também no ato posterior de circulação.',
'Repassar cédula não equivale a fabricá-la.',
'A ciência antes do repasse torna inadequada a classificação necessária como culpa.',
'O § 2º atribui relevância expressa à boa-fé inicial.'
]);
add(133,'CP, art. 297, caput','A falsificação material era contraposta a receptação e segredo profissional.',
'Particular altera, sem autorização, a data constante de certidão pública verdadeira, preservando os demais elementos do documento e sua aparência de autenticidade. O dado alterado tem relevância jurídica e o agente age dolosamente. O fato descreve:',[
'falsificação material de documento público, pois o art. 297 também alcança alteração parcial de documento verdadeiro.',
'falsidade ideológica apenas, porque a data é informação e sua modificação física não interfere na integridade documental.',
'uso de documento falso apenas, mesmo sem apresentação do documento a terceiro e já demonstrada a adulteração.',
'falsificação de documento particular, pois a atuação de particular muda a natureza do documento público.',
'fato atípico quanto à falsificação, porque a assinatura original continuou autêntica após a mudança da data.'
], 'O art. 297 inclui falsificar no todo ou em parte e alterar documento público verdadeiro. A alteração física dolosa de campo relevante caracteriza falsidade material, ainda que outros elementos, inclusive a assinatura, sejam verdadeiros. A qualidade particular do autor não altera automaticamente a natureza pública do documento.',[
'Modificar materialmente campo de documento verdadeiro não é simples inserção ideológica em documento íntegro.',
'Falsificar e usar são condutas distintas; aqui houve adulteração demonstrada.',
'A natureza documental não depende apenas de o falsificador ser particular.',
'Assinatura autêntica não impede alteração material de outros campos relevantes.'
]);
add(134,'CP, art. 298, caput e parágrafo único','Pergunta nominal com distratores como peculato, desacato e lesão corporal.',
'Agente fabrica cartão de crédito falso, materialmente apto ao uso, sem adulterar qualquer documento emitido pelo poder público. Para a equiparação expressa aplicável à falsificação:',[
'o cartão de crédito ou débito se equipara a documento particular para o efeito do art. 298.',
'o cartão deve receber a tutela da moeda falsa, pois sua função de pagamento o inclui no objeto do art. 289.',
'o cartão recebe equiparação a documento público, pela função exercida nas operações do sistema financeiro.',
'a falsificação só se torna típica após prejuízo em compra, pois não há equiparação documental antes do uso.',
'a fabricação deve ser valorada como falsidade ideológica, por a informação financeira constituir o conteúdo essencial do cartão.'
], 'O parágrafo único do art. 298 equipara a documento particular o cartão de crédito ou débito para os efeitos da falsificação. Isso não o transforma em moeda de curso legal ou documento público. A consumação da falsificação apta não exige compra efetiva ou prejuízo posterior como requisito adicional geral.',[
'Instrumento de pagamento não se converte em moeda de curso legal por essa equiparação.',
'A equiparação legal indicada é a documento particular.',
'A norma não condiciona a equiparação ou a falsificação à realização de compra.',
'A fabricação de suporte falso é precisamente compatível com falsidade material.'
]);
add(135,'CP, art. 299, caput','O comando fornecia todos os elementos e só pedia completar relevância jurídica.',
'Em documento particular formalmente autêntico, responsável insere dolosamente declaração falsa para criar obrigação contra outra pessoa. A obrigação ainda não foi cobrada. Estão presentes aptidão documental e relevância jurídica. Quanto à falsidade ideológica:',[
'a finalidade de criar obrigação integra uma das alternativas legais, sem exigir cobrança ou prejuízo efetivo para consumar o falso.',
'a falta de cobrança impede consumação, pois criar obrigação só tem relevância penal depois de dano patrimonial efetivo.',
'a autenticidade formal afasta o tipo, pois o art. 299 exige assinatura ou suporte material falsificado.',
'a falsidade exige cumular criação de obrigação com prejuízo de direito e alteração da verdade, como três finalidades simultâneas.',
'a natureza particular do documento impede falsidade ideológica, reservada às declarações emitidas por autoridade pública.'
], 'O art. 299 abrange documentos públicos ou particulares e exige a finalidade de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante. Essas finalidades não são cumulativas. A falsidade ideológica atinge o conteúdo de documento formalmente autêntico e não depende de posterior cobrança para consumar-se.',[
'A cobrança e o dano efetivo não são requisitos adicionais do falso delimitado.',
'Documento formalmente autêntico pode conter declaração ideologicamente falsa.',
'As finalidades do caput são alternativas, e não exigências simultâneas.',
'Documentos particulares estão expressamente abrangidos pelo art. 299.'
]);
add(136,'CP, arts. 297 e 299','Definição abstrata com distratores de nacionalidade e local do documento.',
'Perícia confirma que um documento foi efetivamente emitido por quem o assinou, sem adulteração do suporte. A acusação, porém, aponta declaração deliberadamente falsa sobre fato juridicamente relevante e com finalidade típica. O resultado pericial:',[
'demonstra a autenticidade material, mas deixa em aberto a apuração da falsidade ideológica do conteúdo documentado.',
'afasta a imputação do art. 299, porque a emissão autêntica comprova também a veracidade das declarações documentadas.',
'comprova falsidade material por si só, porque documentos autênticos não podem conter afirmações deliberadamente falsas.',
'dispensa provar a finalidade específica, pois a divergência relevante entre declaração e realidade já basta para o art. 299.',
'transforma a imputação em uso de documento alheio, independentemente de quem apresentou o documento ou de sua titularidade.'
], 'Autenticidade de autoria e integridade material não equivalem a veracidade de conteúdo. A perícia pode afastar adulteração material sem eliminar a necessidade de investigar falsidade ideológica. O art. 299 conserva seus pressupostos próprios, como relevância jurídica, dolo e finalidade típica, que não são presumidos pela simples divergência.',[
'Assinatura verdadeira não certifica a verdade integral do conteúdo.',
'O laudo não demonstra fabricação ou alteração material.',
'A finalidade típica continua exigida, sem responsabilidade automática por inexatidão.',
'A hipótese não descreve uso como próprio de documento de identidade alheia.'
]);
add(137,'CP, art. 304','A apresentação do documento era apenas nomeada entre crimes patrimoniais desconexos.',
'Sem ter participado da falsificação, pessoa recebe certidão pública falsa, sabe da falsidade e a apresenta em procedimento para produzir prova. A certidão é apta a enganar e o uso é demonstrado. Para o art. 304:',[
'a ciência da falsidade e a apresentação probatória realizam o uso descrito, sem exigir autoria da fabricação.',
'a falta de participação na falsificação impede o uso típico, pois o art. 304 só pune o próprio falsificador.',
'a apresentação exige condenação definitiva do falsificador antes de se examinar a responsabilidade do usuário.',
'a finalidade de produzir prova transforma o fato em falso testemunho, ainda que não tenha havido depoimento.',
'o uso só é punível se a autoridade aceitar definitivamente a prova e deferir a pretensão fundada no documento.'
], 'O art. 304 tipifica fazer uso dos papéis falsificados ou alterados referidos nos arts. 297 a 302. O usuário não precisa ser o falsificador, mas deve agir com ciência da falsidade e efetivamente utilizar o documento. Não se exige condenação antecedente do falsificador nem sucesso definitivo do pedido formulado.',[
'O usuário pode ser pessoa diferente do autor do falso.',
'Não existe essa condição geral de condenação definitiva prévia do falsificador.',
'Apresentar papel falso não equivale a prestar depoimento falso como testemunha.',
'O êxito definitivo da pretensão não é requisito do uso documental típico descrito.'
]);
add(138,'CP, art. 305','A transcrição do tipo dispensava distinguir documento verdadeiro de documento falsificado.',
'Para impedir a cobrança de obrigação, agente oculta deliberadamente documento particular verdadeiro, de que é detentor, mas do qual não podia dispor. Sua finalidade de beneficiar-se e a relevância probatória estão demonstradas. No exame do art. 305:',[
'a ocultação para benefício próprio do documento verdadeiro indisponível realiza a figura descrita no art. 305.',
'a autenticidade do documento impede o tipo, pois supressão documental só tem por objeto papel previamente falsificado.',
'a detenção física autoriza dispor do documento, afastando o crime mesmo sem poder jurídico para suprimi-lo.',
'a falta de destruição material impede o tipo, porque ocultar não integra os verbos do art. 305.',
'o objetivo de impedir cobrança torna o documento ideologicamente falso, ainda que seu conteúdo permaneça verdadeiro.'
], 'O art. 305 abrange destruir, suprimir ou ocultar documento público ou particular verdadeiro, de que não se podia dispor, em benefício próprio ou alheio ou em prejuízo de terceiro. Ter a posse física não é o mesmo que poder dispor juridicamente do documento. Sua autenticidade é compatível com o tipo, não causa de exclusão.',[
'O objeto do art. 305 é documento verdadeiro, não necessariamente falsificado.',
'Detenção física não implica poder de disposição jurídica.',
'Ocultar é verbo expressamente previsto.',
'A finalidade de impedir cobrança não altera a verdade do conteúdo documental.'
]);
add(139,'CP, art. 307; STJ, Súmula 522','Definição literal não tratava da alegação de autodefesa em falsa identidade.',
'Abordado por autoridade policial, agente se atribui verbalmente identidade falsa para ocultar antecedentes e evitar consequências pessoais. Não utiliza documento. A defesa invoca o direito de não se autoincriminar. Segundo a Súmula 522 do STJ:',[
'a alegação de autodefesa não torna atípica a falsa identidade, e a figura não exige necessariamente documento falso.',
'a autodefesa autoriza atribuir identidade falsa, porque se equipara ao exercício do silêncio perante a polícia.',
'a falta de documento torna a conduta atípica, pois o art. 307 pune apenas a fabricação física de identificação.',
'a responsabilidade depende de a identidade pertencer a pessoa falecida, não bastando falsa identificação de pessoa viva.',
'a identidade falsa só seria típica se a autoridade acreditasse definitivamente nela e encerrasse a apuração.'
], 'A Súmula 522 do STJ reconhece tipicidade da atribuição de falsa identidade perante autoridade policial ainda que alegada autodefesa. Permanecer em silêncio não se confunde com atribuir identidade falsa. O art. 307 pode ser realizado verbalmente, sem exigir documento falsificado ou que o engano produza o resultado definitivo pretendido.',[
'O direito ao silêncio não se equipara à permissão de atribuir falsa identidade.',
'Documento falso não é requisito universal da falsa identidade verbal.',
'Não há essa condição ligada ao falecimento da pessoa identificada.',
'O sucesso definitivo do engano não é condição estabelecida no enunciado sumular.'
]);
add(140,'CP, arts. 304 e 308','O nome do crime era a repetição do comportamento descrito.',
'Com autorização do titular, agente usa como próprio passaporte verdadeiro de outra pessoa para identificar-se. Não houve fabricação ou alteração material do documento. Para distinguir as figuras penais indicadas:',[
'o uso de identidade documental alheia tem previsão no art. 308, e a autorização do titular não transforma o documento em identidade própria.',
'o consentimento do titular legitima o uso descrito, pois o titular pode autorizar outra pessoa a se identificar por seu documento.',
'o fato se enquadra no art. 304, pois a apresentação indevida deve ser equiparada à falsificação material do passaporte.',
'a ausência de alteração física torna atípica a apresentação, porque o passaporte permanece autêntico e foi cedido pelo titular.',
'o fato exige enquadrar o usuário como falsificador do passaporte, embora se tenha provado sua autenticidade material.'
], 'O art. 308 prevê usar como próprio documento de identidade alheia e também sua cessão para esse uso. A hipótese distingue documento autêntico pertencente a terceiro de documento falsificado. A autorização do titular não afasta a tutela da fé pública nem converte identidade alheia em própria.',[
'O tipo também alcança a cessão; consentimento do titular não basta para legitimar o uso como próprio.',
'Uso indevido de documento verdadeiro não é o mesmo que uso de papel falsificado do art. 304.',
'O art. 308 não exige adulteração do documento autêntico alheio.',
'Não se pode imputar fabricação afastada pelas premissas do caso.'
]);
add(141,'CP, art. 309, caput e parágrafo único','O original fundia o nome usado pelo estrangeiro com atribuição de falsa qualidade e omitia a qualidade do sujeito.',
'Estrangeiro, sem apresentar documento falso, usa conscientemente nome que não é o seu para permanecer no território nacional. Quanto à figura específica do caput do art. 309, são relevantes:',[
'a condição de estrangeiro e a finalidade de entrar ou permanecer no País, além do uso de nome que não é o seu.',
'a condição de funcionário público e a finalidade de exercer cargo, como elementos determinantes da falsa identificação descrita.',
'a fabricação de documento como requisito indispensável, porque a declaração verbal não pode realizar o caput.',
'a atribuição de falsa qualidade a terceiro estrangeiro como única conduta, sem previsão de uso do próprio nome falso.',
'o prejuízo patrimonial efetivo como resultado necessário, sem o qual a permanência sob nome falso é atípica.'
], 'O caput do art. 309 descreve o estrangeiro que usa nome que não é o seu para entrar ou permanecer no território nacional. Seu parágrafo único trata de atribuir a estrangeiro falsa qualidade para promover-lhe a entrada, figura distinta. Não se exige, no caput, fabricação documental ou prejuízo patrimonial como elementos gerais.',[
'A figura não tem a condição de funcionário público como elementar.',
'O caput não exige documento materialmente falso.',
'Confunde a conduta do parágrafo único com a do caput.',
'Prejuízo patrimonial efetivo não é resultado típico necessário dessa figura.'
]);
add(142,'CP, art. 300','O tipo era reconhecido por repetição do seu título, sem posição funcional ou objeto.',
'Agente que exerce função pública de reconhecimento declara dolosamente verdadeira uma assinatura que sabe não pertencer à pessoa indicada. Não está apenas repetindo opinião privada nem fabricando outro suporte. No recorte dos crimes documentais, o caso indica:',[
'falso reconhecimento de firma ou letra, considerando a declaração de autenticidade feita no exercício da função pública.',
'falsidade ideológica genérica, porque o reconhecimento de assinatura deve ser tratado como simples declaração documental do art. 299.',
'falsificação de documento particular pela pessoa a quem a assinatura foi atribuída, ainda que ela não tenha participado.',
'falsa identidade do reconhecedor, pois a falsidade sobre a assinatura equivale a ele atribuir a si o nome do titular.',
'atipicidade, pois reconhecimento de firma só pode gerar responsabilidade civil ou disciplinar.'
], 'O art. 300 tipifica reconhecer como verdadeira, no exercício de função pública, firma ou letra que não o seja. O caso fixa conhecimento da falsidade e atuação funcional, distinguindo o tipo específico de uma afirmação privada e da autoria da própria assinatura falsa. Não se pode imputar o fato ao titular inocente do nome.',[
'Há previsão específica para a declaração funcional de reconhecimento falso.',
'A atribuição documental não prova participação penal do titular do nome.',
'A conduta não foi atribuir identidade falsa ao próprio reconhecedor.',
'O reconhecimento dolosamente falso tem previsão penal expressa.'
]);
add(143,'CP, art. 301, caput e § 1º','A distinção entre atestado ideologicamente falso e fabricação material não era examinada.',
'Funcionário competente emite certidão formalmente autêntica, mas certifica dolosamente fato inexistente em razão da função para habilitar beneficiário a obter isenção de serviço de caráter público. A falsidade recai no conteúdo certificado. A figura específica é:',[
'certidão ou atestado ideologicamente falso do caput do art. 301, diante da emissão funcional com conteúdo falso e finalidade indicada.',
'falsificação material do § 1º, porque a declaração falsa deve ser equiparada à fabricação da própria certidão funcional.',
'atestado médico falso do art. 302, independentemente da profissão do emitente e da natureza da certificação.',
'uso de documento falso pelo beneficiário como único crime possível, ainda que a emissão dolosa do funcionário esteja provada.',
'falsa identidade do funcionário, embora tenha emitido a certidão sob sua identidade verdadeira e dentro de competência formal.'
], 'O caput do art. 301 cuida de atestar ou certificar falsamente em razão de função pública para habilitar vantagem legalmente indicada. O § 1º trata de falsificação ou alteração material de certidão ou atestado. A autenticidade formal da emissão não afasta o conteúdo ideologicamente falso nem exige recorrer a tipo médico sem seus requisitos.',[
'Conteúdo falso não significa necessariamente falsificação da assinatura ou do suporte.',
'O art. 302 exige médico no exercício profissional, não qualquer certificação pública.',
'A emissão funcional falsa possui tipificação própria, sem depender de reduzir tudo ao uso pelo beneficiário.',
'A identidade do emitente não foi falsamente atribuída.'
]);
add(144,'CP, art. 302, caput e parágrafo único','Reconhecimento nominal sem examinar o efeito da finalidade lucrativa.',
'Médico emite dolosamente, no exercício profissional e com fim de lucro comprovado, atestado falso. Não se discute figura funcional especial ou outro crime. Na disciplina do art. 302, o fim de lucro:',[
'determina aplicação de multa além da pena privativa de liberdade prevista, sem ser requisito de toda forma básica do delito.',
'integra a forma básica, devendo ser demonstrado também para a emissão dolosa de atestado que não gerou pagamento.',
'substitui a pena privativa de liberdade por multa, porque a vantagem econômica afasta o caráter documental da infração.',
'determina estelionato consumado, pois a finalidade lucrativa supre a demonstração de vantagem e prejuízo no tipo patrimonial.',
'apenas agrava a pena em fração de um terço, inexistindo previsão de multa para essa hipótese.'
], 'O art. 302 pune o médico que, no exercício profissional, dá atestado falso. Seu parágrafo único acrescenta multa se o crime é cometido com fim de lucro. Esse fim não é requisito universal da figura básica nem elimina a pena privativa de liberdade; também não permite presumir todos os elementos de estelionato.',[
'O caput não exige finalidade lucrativa para toda emissão típica.',
'A norma prevê multa também, e não em substituição necessária à pena do caput.',
'Estelionato exige elementos patrimoniais próprios, não presumidos apenas pelo fim de lucro.',
'O parágrafo único prevê multa adicional, não essa fração de aumento.'
]);
add(145,'CP, art. 17; aptidão lesiva da falsificação documental','Item filatélico periférico com quatro distratores desconexos foi realocado para requisito central da falsidade documental.',
'Agente fabrica e apresenta imitação de documento público tão grosseira que a perícia, em conjunto com as circunstâncias normais de apresentação, comprova incapacidade absoluta de enganar pessoa comum. Na análise da falsificação:',[
'a inaptidão absoluta para enganar caracteriza crime impossível, diferentemente de documento apto cujo falso é descoberto.',
'a falsificação se consumou, pois fabricar a imitação basta, ficando sua inaptidão para enganar reservada à fixação da pena.',
'a descoberta da imitação caracteriza desistência voluntária, mesmo sem decisão do autor de interromper a execução.',
'a inaptidão só afasta a forma consumada, impondo tentativa punível mesmo quando o meio é absolutamente ineficaz.',
'a apresentação configura o art. 304, pois a ineficácia absoluta do objeto deve ser examinada no fabrico, sem alcançar seu uso posterior.'
], 'A falsificação documental exige aptidão para ofender a fé pública. Inaptidão absoluta do meio, fixada na hipótese, permite examinar crime impossível pelo art. 17. Isso não se confunde com documento apto cujo falso foi descoberto por perícia ou pela atenção concreta do destinatário: descoberta não prova, isoladamente, ineficácia absoluta.',[
'Imitação absolutamente inábil não satisfaz automaticamente a aptidão lesiva exigida.',
'Descoberta por terceiros não equivale a desistência escolhida pelo autor.',
'Ineficácia absoluta é justamente hipótese de não punição da tentativa pelo art. 17.',
'A inaptidão absoluta para enganar não é superada apenas por apresentar a mesma imitação absolutamente inábil.'
],{topic:'Crimes contra a fé pública',area:'Aptidão lesiva da falsificação documental'});
add(146,'CP, arts. 297 e 299; tutela da fé pública','A pergunta valorativa tinha apenas uma palavra plausível, sem consequência jurídica.',
'Documento falsificado é apto a enganar e tem relevância jurídica, mas a descoberta rápida impede prejuízo patrimonial efetivo. A defesa pede atipicidade exclusivamente pela inexistência de perda econômica. Na tutela da fé pública, esse argumento:',[
'não basta por si só, porque a confiança documental pode ser ofendida sem prejuízo patrimonial efetivamente consumado.',
'é suficiente para a atipicidade, pois a falta de perda econômica impede reconhecer ofensa penal à confiança no documento.',
'impõe a forma tentada, pois o uso de documento apto sem prejuízo econômico não encerra a consumação da falsificação.',
'dispensa verificar aptidão e dolo, porque a ausência de perda torna irrelevantes todos os demais elementos.',
'reduz o episódio à responsabilidade civil, pois a descoberta rápida retira relevância penal à fabricação já praticada.'
], 'A fé pública protege a confiança social em instrumentos juridicamente relevantes. Prejuízo patrimonial efetivo não é requisito geral de toda falsidade documental. Devem-se apurar aptidão, dolo e demais elementos do tipo concreto; descoberta rápida não apaga automaticamente falsificação já apta e consumada.',[
'A tutela não se reduz à perda econômica individual.',
'Nem toda falsidade tem dano patrimonial como resultado exigido para consumação.',
'Aptidão e dolo continuam relevantes à correta subsunção.',
'Descoberta posterior não elimina retroativamente a conduta típica já consumada.'
]);
add(147,'CP, art. 297, § 1º','A questão perguntava maior gravidade de modo abstrato, com opções sobre impossibilidade e atipicidade.',
'Dois agentes falsificam documento público. Um é funcionário público, mas atua em episódio privado sem valer-se do cargo; o outro se prevalece de sua posição funcional para executar o falso. Para o aumento do art. 297, § 1º, é necessário considerar:',[
'a qualidade funcional acompanhada do uso do cargo na prática do crime, não bastando ser funcionário em qualquer contexto.',
'a qualidade funcional isolada, considerando suficiente o vínculo de funcionário no episódio privado delimitado.',
'a natureza pública do documento isolada, considerando-a fundamento bastante para majorar também a pena do particular.',
'a efetiva obtenção de vantagem econômica, pois prevalecer-se do cargo não é o requisito escrito da majorante.',
'a prévia demissão do agente, pois o aumento só se aplica após o encerramento de seu vínculo funcional.'
], 'O § 1º do art. 297 exige que o agente seja funcionário público e cometa o crime prevalecendo-se do cargo, prevendo aumento de sexta parte. O vínculo funcional isolado não dispensa o segundo requisito. A natureza pública do documento já integra o tipo e não substitui a condição específica dessa majorante.',[
'A lei exige também que o agente se prevaleça do cargo.',
'O falsificador particular não satisfaz a condição funcional da majorante.',
'Vantagem econômica efetiva não substitui os requisitos previstos no § 1º.',
'A norma não condiciona o aumento à prévia demissão.'
]);
add(148,'CP, arts. 297 e 304; STJ, AgRg no REsp 2.183.481/RS; ressalva de autonomia concreta','A formulação genérica pedia escolher autonomia ou absorção sem fornecer fatos.',
'No caso concreto, provou-se que o próprio autor falsificou documento público e depois o utilizou como mero exaurimento do mesmo falso, sem desvalor autônomo do uso. Considerando essa premissa e a orientação do STJ sobre consunção:',[
'o uso é absorvido pela falsificação no caso delimitado de mero exaurimento, sem punição duplicada desse desvalor.',
'o uso deve ser punido em concurso material nesse caso, pois a previsão em artigos separados prevalece sobre o exaurimento demonstrado.',
'a falsificação se torna atípica desde o primeiro uso, pois a apresentação autentica retroativamente o documento.',
'a identidade do autor impõe absolvição pelos dois tipos, porque impede distinguir fabricação e utilização.',
'a absorção depende apenas do valor econômico do documento, sem relação com o exaurimento ou autonomia das condutas.'
], 'A orientação do STJ admite absorver o uso pela falsificação quando o uso pelo próprio falsificador é mero exaurimento do falso. A hipótese fixa essa relação, sem afirmar regra universal para todo uso posterior. Havendo autonomia relevante ou premissas diferentes, o enquadramento deve ser reavaliado; dois dispositivos, por si, não tornam obrigatório o concurso.',[
'Artigos distintos não afastam a aplicação de consunção quando seus pressupostos estão presentes.',
'O uso não autentica o falso nem apaga a fabricação típica.',
'A identidade do agente não torna ambas as condutas automaticamente atípicas.',
'A relação de dependência e a autonomia importam mais que um valor econômico fixo.'
]);
add(149,'CP, arts. 171 e 298; STJ, Súmula 17','A síntese documental repetia definições; na segunda leitura, recebeu objetivo distinto de adulteração material: consunção entre falso e estelionato.',
'Agente falsifica documento particular para obter uma vantagem mediante estelionato, que se consuma. A prova fixa que o papel serviu apenas àquela fraude e não conservou aptidão lesiva autônoma depois dela. Conforme a Súmula 17 do STJ:',[
'o falso é absorvido pelo estelionato nesse caso de esgotamento na fraude sem potencialidade lesiva autônoma.',
'o falso deve ser punido em concurso material nesse episódio, por tutelar bem jurídico diverso do patrimônio.',
'o estelionato é absorvido pelo falso, pois a anterioridade da falsificação lhe confere prevalência sobre a vantagem posterior.',
'a consunção depende apenas de o prejuízo econômico superar valor fixo, sem relação com a autonomia lesiva do documento.',
'a absorção decorre da utilização em estelionato, sendo irrelevante verificar se o papel conserva aptidão para outras fraudes.'
], 'A Súmula 17 admite absorção do falso pelo estelionato quando ele se exaure na fraude sem mais potencialidade lesiva. A hipótese fixa essa dependência e ausência de autonomia, sem estabelecer que todo documento usado em fraude deva ser absorvido. Havendo potencialidade residual ou outros fatos, a análise pode ser diferente.',[
'Diversidade de bens jurídicos não impede, por si só, a consunção nas condições do enunciado sumular.',
'Anterioridade cronológica do falso não determina absorção do estelionato por ele.',
'A súmula não usa um valor econômico fixo como critério suficiente.',
'Potencialidade lesiva autônoma pode impedir a absorção; ela não é universal.'
]);
add(150,'CP, arts. 109, III, e 298','O item motivacional sobre confiança não avaliava conhecimento; realocado para cálculo de prazo prescricional, prioridade do plano.',
'Na apuração de falsificação de documento particular, considere a pena máxima abstrata de cinco anos. Ainda não há sentença nem hipótese de aumento, redução ou regime especial de prescrição. Para selecionar o prazo ordinário do art. 109, o critério e o prazo são:',[
'máximo da pena cominada, resultando em doze anos para a faixa superior a quatro e não excedente a oito anos.',
'máximo da pena cominada, resultando em oito anos porque a faixa desse prazo alcançaria o máximo de cinco anos.',
'mínimo da pena cominada, resultando em quatro anos mesmo que o máximo abstrato alcance cinco anos.',
'pena considerada provável na sentença futura, resultando em três anos se a estimativa não superar um ano.',
'a própria pena máxima de cinco anos, pois o prazo prescricional coincide numericamente com a sanção máxima.'
], 'Antes da sentença, no recorte apresentado, o art. 109 usa o máximo da pena privativa de liberdade cominada. Cinco anos se situam na faixa superior a quatro e não excedente a oito, cujo prazo é de doze anos. Isso apenas seleciona o prazo: reconhecer prescrição concreta exigiria também marcos temporais e demais dados, não fornecidos para esse fim.',[
'A faixa de oito anos exige máximo superior a dois e não excedente a quatro; cinco anos pertencem à faixa seguinte.',
'O critério delimitado não é o mínimo da pena abstrata.',
'A estimativa de pena futura não substitui a pena abstrata para esse enquadramento.',
'A tabela legal não faz o prazo coincidir automaticamente com o número de anos da pena máxima.'
],{topic:'Punibilidade',area:'Prescrição pela pena em abstrato'});
add(151,'CP, arts. 293 e 294','A referência genérica a papéis públicos podia sugerir todo documento público, sem o recorte do art. 293.',
'Agente guarda conscientemente objeto especialmente destinado à falsificação de selos de controle tributário abrangidos pelo art. 293. Nenhum selo chegou a ser fabricado. Não se trata de equipamento de uso comum sem destinação demonstrada. Para o art. 294:',[
'a guarda com destinação especial realiza o delito autônomo de petrechos, sem exigir fabricação já iniciada dos selos.',
'a ausência de selo fabricado torna impunível a guarda descrita, que deveria ser tratada como preparação da futura falsificação.',
'a guarda exige comprovar circulação dos selos falsos, pois petrechos só são puníveis depois do uso do produto.',
'a aptidão genérica de impressora comum é suficiente, sem demonstração de sua destinação específica aos papéis protegidos.',
'a remissão do art. 294 pode ser preenchida pela natureza pública de uma certidão comum, sem considerar o rol do art. 293.'
], 'O art. 294 incrimina fabricar, adquirir, fornecer, possuir ou guardar objeto especialmente destinado a falsificar os papéis referidos no art. 293. Há tutela autônoma, sem necessidade de falsificação já iniciada ou circulação. A especial destinação e o recorte dos papéis protegidos não podem ser substituídos pela mera aptidão genérica de equipamento comum.',[
'A guarda tipificada tem autonomia em relação à tentativa de produzir o papel falso.',
'Circulação posterior do produto não é requisito do art. 294.',
'A destinação especial não pode ser presumida de qualquer impressora.',
'O art. 294 remete especificamente aos papéis do artigo anterior.'
]);
add(152,'CP, art. 296, caput e § 1º, I','A falsificação do sinal era identificada entre delitos sem relação com autenticação.',
'Sem fabricar o objeto, agente usa conscientemente selo público falsificado destinado a autenticar atos oficiais municipais. A falsidade e a aptidão do selo estão provadas. Pela disciplina do art. 296:',[
'o uso do selo ou sinal falsificado é expressamente abrangido, mesmo que o usuário não tenha sido seu fabricante.',
'a ausência de fabricação pessoal impede o delito, porque o art. 296 pune apenas quem produz materialmente o selo.',
'a esfera municipal afasta a figura, reservada aos sinais de autenticação de atos da União.',
'a responsabilidade exige dano patrimonial consumado, pois o uso do sinal não basta para ofender a fé pública.',
'a aplicação depende de o selo representar moeda, porque autenticação oficial sem valor monetário fica fora do tipo.'
], 'O art. 296 protege selos e sinais públicos de autenticação, incluindo atos oficiais da União, Estado ou Município. Seu § 1º, I, pune também fazer uso do selo ou sinal falsificado. O caso exige ciência e aptidão, sem pressupor fabricação pelo usuário nem dano patrimonial consumado como condição universal.',[
'A lei também incrimina uso, não apenas fabricação.',
'A autenticação de atos municipais está expressamente contemplada.',
'Não há essa condição geral de perda patrimonial efetiva.',
'Sinal oficial de autenticação não precisa representar moeda.'
]);
add(153,'CP, art. 297, § 2º','O original fundia título ao portador e título transmissível por endosso em uma única categoria cumulativa.',
'Título emitido por ente privado é transmissível por endosso, sem ser título ao portador. A perícia aponta falsificação material relevante. Para o efeito do art. 297, § 2º, a natureza privada do emissor:',[
'não afasta a equiparação expressa do título transmissível por endosso a documento público para a falsificação.',
'impede a equiparação, porque o título precisa ser simultaneamente ao portador e transmissível por endosso.',
'impede a equiparação, pois o § 2º se limita a documentos originariamente emitidos por repartição pública.',
'converte a falsificação em simples inexatidão civil, porque títulos privados não recebem tutela penal documental.',
'impõe falsidade ideológica, porque a origem privada do título prevalece sobre a intervenção material demonstrada.'
], 'O § 2º do art. 297 equipara a documento público, entre outros, o título ao portador ou transmissível por endosso. São categorias alternativas, não qualidades cumulativas. A equiparação é para efeitos penais da falsificação e não torna público o emissor privado nem muda adulteração material em falsidade ideológica.',[
'O texto usa categorias alternativas, e não requisitos cumulativos.',
'A equiparação alcança documentos que não são originariamente reparticionais.',
'A tutela penal também pode alcançar títulos de origem privada.',
'A origem privada não altera a natureza material da falsificação comprovada.'
]);
add(154,'CP, art. 299, caput','Outra pergunta de completar relevância jurídica repetia a 135 sem objetivo próprio.',
'Pessoa omite dolosamente em documento particular declaração que devia constar, para prejudicar direito de terceiro. O suporte e as assinaturas são autênticos. A defesa sustenta que só inserções positivas de frases falsas configuram o art. 299. A tese:',[
'desconsidera a modalidade omissiva expressa, desde que a declaração fosse devida e estivessem presentes finalidade e relevância jurídica.',
'procede, porque o art. 299 só pune acréscimo material de palavras falsas em documento público.',
'procede pela autenticidade da assinatura, que impediria valorar a omissão como falsidade no conteúdo documentado.',
'impõe tentativa de falsificação material, porque a falta de declaração escrita impediria consumar a modalidade ideológica.',
'deve ser substituída por presunção de culpa, pois a omissão dolosa não integra a estrutura dos crimes de falsidade.'
], 'O art. 299 prevê omitir declaração que devia constar, além de inserir ou fazer inserir declaração falsa ou diversa. A omissão precisa satisfazer os requisitos do tipo, inclusive o dever de declaração e a finalidade específica. Assinaturas verdadeiras e ausência de adição física não afastam por si a falsidade ideológica omissiva.',[
'A modalidade omissiva e os documentos particulares estão abrangidos pelo caput.',
'Omissão de declaração devida pode falsear o conteúdo mesmo com assinatura autêntica.',
'A omissão típica não é necessariamente tentativa nem falsidade material.',
'O tipo é doloso; não se converte em presunção de culpa pela forma omissiva.'
]);
add(155,'CP, art. 304; STJ, REsp 2.175.887','A pergunta explicava o fundamento da fé pública sem testar a necessidade de uso efetivo.',
'Em fiscalização, documento falso guardado na carteira do condutor é encontrado durante busca. Ele não o havia apresentado, invocado ou utilizado como prova, e não se demonstram falsificação por ele ou outra infração. No recorte do art. 304:',[
'a mera posse encontrada na busca não substitui a demonstração de efetivo uso do documento pelo agente.',
'a guarda já realiza o uso típico, porque manter o papel na carteira deve ser equiparado à sua apresentação probatória.',
'o uso se consuma pelo exame feito pelo policial, ainda que o agente não tenha empregado o documento.',
'a falta de apresentação torna o agente autor da falsificação por presunção, dispensada prova de fabricação.',
'a descoberta determina tentativa punível de uso em todos os casos, sem necessidade de ato executório próprio.'
], 'O art. 304 exige fazer uso do documento, não descrevendo mera posse como equivalente universal. O STJ, no REsp 2.175.887, distinguiu portar documento falso de efetivamente apresentá-lo ou utilizá-lo. A hipótese fixa descoberta em busca, sem uso pelo agente e sem outra autoria demonstrada; não cabe presumir fabricação ou tentativa por esse único dado.',[
'Guardar documento não equivale a apresentá-lo como prova.',
'O exame realizado pelo policial não é, por si, uso praticado pelo investigado.',
'Ausência de uso não constitui prova automática da fabricação.',
'Tentativa também exige seus pressupostos, não decorrendo de qualquer posse.'
]);
add(160,'CP, arts. 313-A e 313-B','Copiava o nome da modificação não autorizada entre tipos sem relação informática.',
'Funcionário altera dolosamente o programa de informática de órgão público sem autorização ou solicitação da autoridade competente. Não insere dados falsos, não pretende vantagem indevida e a alteração não causa dano. Ao distinguir os arts. 313-A e 313-B:',[
'a alteração descrita realiza o caput do art. 313-B; dano efetivo tem disciplina adicional como causa de aumento.',
'a ausência de vantagem afasta o art. 313-B, pois a finalidade especial do art. 313-A é requisito comum obrigatório dos dois tipos.',
'a ausência de dano impede consumação do art. 313-B, cujo caput exige prejuízo efetivo ao órgão público.',
'a alteração de programa exige aplicar o art. 313-A, mesmo sem inserção ou alteração indevida de dados com a finalidade desse tipo.',
'a qualidade funcional exclui os dois tipos, que se destinam apenas a invasores externos sem vínculo com a Administração.'
], 'O art. 313-B descreve a modificação ou alteração funcional não autorizada de sistema ou programa. Não reproduz como requisito do caput a finalidade específica do art. 313-A. Dano à Administração ou ao administrado é tratado no parágrafo único como causa de aumento, não resultado necessário de toda consumação básica.',[
'A finalidade especial do art. 313-A não pode ser transplantada automaticamente para o art. 313-B.',
'O dano é previsto no parágrafo único para aumento, não como requisito do caput.',
'Alterar programa sem os pressupostos do art. 313-A não impõe esse enquadramento.',
'Os dispositivos contemplam atuação de funcionário, não apenas invasor externo.'
]);
add(170,'CP, art. 322; STF, RHC 95.617/MG','O original repetia o tipo entre respostas de legítima defesa automática e furto.',
'Ao analisar a redação do art. 322 do Código Penal, parecer sustenta que qualquer violência praticada por alguém que tenha cargo público já satisfaz o vínculo funcional do tipo, mesmo em conflito estritamente privado sem uso ou pretexto da função. Esse parecer:',[
'amplia indevidamente o elemento funcional: a previsão exige violência no exercício da função ou a pretexto de exercê-la.',
'está correto no conflito privado descrito, porque a qualidade pessoal de funcionário já fornece o nexo exigido.',
'deve excluir a hipótese de pretexto, pois o tipo exige que o agente esteja cumprindo ato funcional legítimo.',
'deve exigir vantagem econômica efetivamente recebida, pois o art. 322 é modalidade de corrupção passiva.',
'deve considerar a pena da lesão absorvida pela do art. 322, por já ter valorado a violência como seu núcleo típico.'
], 'O art. 322 exige violência no exercício da função ou a pretexto de exercê-la; não basta a qualidade pessoal de funcionário em briga estritamente privada sem esse nexo. Sua cominação prevê pena além da correspondente à violência. O recorte examina os elementos do dispositivo, sem equiparar automaticamente toda violência funcional aos demais tipos de abuso de autoridade.',[
'Condição funcional e nexo com o exercício ou seu pretexto são dados distintos.',
'O pretexto funcional também está expressamente previsto.',
'O tipo não se define por recebimento de vantagem econômica.',
'A cominação não estabelece absorção universal e ressalva a pena correspondente à violência.'
]);
add(175,'CP, arts. 324 e 328','A pergunta usurpar exercício de função era respondida com usurpação de função.',
'Sem investidura e sabendo não possuir autorização pública, particular passa a praticar atos próprios de fiscal estatal perante terceiros, sem obter vantagem econômica. Não se limita a dizer que ocupa cargo. A distinção entre os arts. 324 e 328 indica:',[
'usurpação de função pública consumada, pelo exercício indevido sem investidura; vantagem econômica não integra a forma básica.',
'exercício funcional antecipado do art. 324, porque a execução dos atos substitui a ausência de investidura nesse enquadramento.',
'usurpação tentada, porque a falta de vantagem econômica impediria consumar a forma básica.',
'falsa identidade, pois a execução dos atos deve ser tratada como simples afirmação de qualidade funcional inexistente.',
'prevaricação, porque os atos do particular se tornam funcionalmente próprios a partir do momento em que ele os pratica.'
], 'O art. 328 pune usurpar o exercício da função pública, distinguindo-se da simples alegação de qualidade e do exercício funcional antecipado ou prolongado do art. 324. A obtenção de vantagem tem previsão própria no parágrafo único do art. 328; não é requisito universal do caput. A hipótese fixa prática de atos e ausência de investidura.',[
'O art. 324 não substitui indistintamente a usurpação praticada por particular não investido.',
'A vantagem não é condição necessária da forma básica.',
'O enunciado descreve exercício efetivo, além de afirmação verbal.',
'Prevaricação exige pressupostos funcionais próprios, não criados pela usurpação.'
]);
add(190,'CP, art. 327, caput e § 1º','Completava função pública entre ocupações privadas evidentemente estranhas.',
'Pessoa exerce temporariamente função pública sem remuneração. Em outro caso, empregado de empresa contratada executa atividade típica da Administração Pública na forma do § 1º do art. 327. Para a qualidade funcional penal:',[
'transitoriedade e gratuidade não afastam o caput, e o vínculo privado do segundo caso não elimina a equiparação legal delimitada.',
'ambos ficam excluídos, porque o conceito penal exige cargo efetivo remunerado mediante vencimento estatal.',
'o primeiro se inclui, mas o segundo fica excluído por seu vínculo de emprego privado, apesar da atividade típica contratada.',
'o segundo se inclui, mas o primeiro depende de estabilidade, pois função temporária não integra o caput.',
'ambos se incluem apenas após decisão administrativa que transforme seus vínculos em cargos estatutários.'
], 'O caput do art. 327 abrange cargo, emprego ou função pública, inclusive transitória ou não remunerada. O § 1º prevê equiparações, entre elas trabalho para empresa prestadora contratada ou conveniada na execução de atividade típica da Administração. Isso não abrange automaticamente qualquer fornecedor: a hipótese fixou a condição legal específica.',[
'Efetividade e remuneração estatal não são requisitos universais do conceito penal.',
'O § 1º admite a equiparação nas condições indicadas.',
'O caput não exige estabilidade e menciona transitoriedade.',
'A definição penal não depende de converter o vínculo em cargo estatutário.'
]);
add(192,'CP, art. 327, § 2º','A função de direção aparecia isoladamente entre alternativas sem vínculo estatal.',
'Autor de corrupção passiva ocupa função de assessoramento em órgão da administração direta e pratica o crime nesse contexto funcional. A acusação invoca o art. 327, § 2º. No recorte dessa causa de aumento:',[
'incide o aumento de um terço pela função de assessoramento na administração direta e pelo crime do capítulo pertinente.',
'a função é insuficiente porque o § 2º se limita a ocupantes de cargo efetivo, excluindo assessoramento.',
'o aumento é de metade, pois o assessoramento teria fração própria, distinta da prevista para cargo de direção.',
'o aumento depende de hierarquia sobre a vítima, condição que substitui a referência legal ao cargo ou função.',
'o aumento só se aplica a quem já deixou a função, pois o exercício atual está absorvido pelo tipo básico.'
], 'O § 2º prevê aumento de terça parte para autores dos crimes previstos no capítulo que ocupem cargo em comissão ou função de direção ou assessoramento nas estruturas ali indicadas. A hipótese usa assessoramento na administração direta e corrupção passiva. Não se deve estender a regra a todo crime comum nem criar condição de hierarquia sobre a vítima.',[
'Assessoramento está expressamente mencionado no § 2º.',
'O § 2º prevê terça parte, sem estabelecer essa fração distinta de metade para assessoramento.',
'Hierarquia sobre a vítima não é o requisito descrito no dispositivo.',
'A regra não exige prévia saída do cargo ou função.'
]);
add(194,'CP, art. 317, caput e § 1º','O original fazia generalização sobre corrupção e prevaricação sem fixar verbo típico ou fase.',
'Funcionário pede vantagem indevida em razão do cargo para favorecer interessado em ato de sua competência. O particular recusa, nenhum valor é entregue e o ato funcional não é praticado. Quanto à modalidade solicitar de corrupção passiva:',[
'a solicitação consumou a modalidade do caput, sem depender de aceitação do particular, recebimento ou prática do ato.',
'a recusa do particular torna a solicitação atípica, pois corrupção passiva exige acordo bilateral concluído.',
'a ausência de entrega mantém a solicitação como ato preparatório, que só adquiriria tipicidade com o recebimento.',
'a não realização do ato impede o caput nessa hipótese, pois a infração funcional efetiva completaria o núcleo solicitar.',
'a competência para o ato torna o pedido mera prevaricação, ainda que a finalidade seja obter vantagem indevida solicitada.'
], 'O art. 317 contém modalidades distintas: solicitar, receber ou aceitar promessa de vantagem indevida em razão da função. A solicitação típica não exige que o particular concorde, pague ou que o ato seja efetivamente praticado. A execução do ato em consequência da vantagem pode ter disciplina própria no § 1º, sem ser requisito de toda forma do caput.',[
'A solicitação não exige acordo bilateral aceito pelo particular.',
'Solicitar é núcleo autônomo, não mero preparo obrigatório do recebimento.',
'A efetiva prática funcional não é requisito de toda consumação do caput.',
'A finalidade de vantagem solicitada não se confunde com o núcleo e a finalidade da prevaricação.'
]);
add(195,'CP, arts. 29, 30 e 312','A lista antiga sugeria exclusão absoluta do particular dos crimes funcionais, sem distinguir concurso de pessoas.',
'Particular, sabendo que seu comparsa é funcionário com posse do bem em razão do cargo, ajusta com ele a apropriação e contribui dolosamente para sua execução. No exame do concurso em peculato, a falta de cargo do particular:',[
'não o exclui do peculato em concurso: ele conhece as elementares funcionais e contribui dolosamente para o fato descrito.',
'impede o concurso em peculato, pois a condição funcional deveria estar pessoalmente presente em ambos os agentes.',
'obriga enquadrá-lo em furto, mesmo que tenha aderido conscientemente ao mesmo peculato e à posse funcional do comparsa.',
'torna sua contribuição atípica, pois apenas quem detém pessoalmente o bem em razão do cargo pode concorrer para o crime.',
'permite imputação objetiva apenas por amizade com o funcionário, dispensada a contribuição dolosa para o fato.'
], 'O art. 30 ressalva a comunicação de condições pessoais quando são elementares do crime. A qualidade funcional e a posse em razão do cargo, conhecidas pelo particular, permitem examinar sua participação no peculato com os demais pressupostos dos arts. 29 e 312. Não há exclusão automática do extraneus nem responsabilidade pelo mero vínculo pessoal.',[
'Elementares do crime estão ressalvadas na regra de incomunicabilidade.',
'A ausência de cargo não impõe furto quando o particular concorre conscientemente para o peculato.',
'Contribuir para o crime não exige que todo concorrente detenha pessoalmente a posse funcional.',
'Amizade não substitui contribuição e vínculo subjetivo exigidos pelo concurso.'
]);
add(200,'CP, art. 312, §§ 2º e 3º','A síntese genérica de verbos já era repetida; substituída por consequência específica de reparação e punibilidade.',
'Em dois casos de peculato culposo, a reparação integral do dano é comprovada. No primeiro, ela precede a sentença irrecorrível; no segundo, ocorre depois desse marco. Aplicando especificamente o art. 312, § 3º:',[
'no primeiro caso extingue a punibilidade; no segundo, reduz de metade a pena imposta.',
'nos dois casos extingue a punibilidade, pois a reparação integral tem o mesmo efeito independentemente do marco.',
'nos dois casos reduz a pena de um a dois terços, por aplicação indistinta do arrependimento posterior.',
'no primeiro caso reduz a pena à metade; no segundo, não pode produzir nenhum efeito penal.',
'no primeiro caso afasta a tipicidade desde a origem; no segundo, converte o crime culposo em ilícito civil.'
], 'A regra especial do § 3º refere-se ao peculato culposo do parágrafo anterior. Reparação anterior à sentença irrecorrível extingue a punibilidade; posterior reduz de metade a pena imposta. Não se deve transplantar esses efeitos a todo peculato doloso, nem trocar essa disciplina pela redução genérica do art. 16 ou por atipicidade retroativa.',[
'O dispositivo distingue expressamente os efeitos antes e depois do marco.',
'A regra especial prevê consequências e frações distintas da disciplina genérica invocada.',
'Inverte o efeito anterior e ignora a redução posterior expressamente prevista.',
'Reparar não apaga a tipicidade originária nem converte automaticamente crime em ilícito civil.'
],{topic:'Crimes contra a Administração Pública',area:'Peculato culposo e reparação'});

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Penal_Ajustes_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===2).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Divergência dos 50 itens previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-penal').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,...r.classification,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'penal-ajustes-20261211-l2'},decision:'rewrite_after_individual_reading',finding:r.finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:!!r.classification,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=8&&n<=12)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
fs.writeFileSync('dist/assets/penal-ajustes-lote2.js','// Segundo lote de Direito Penal: 50 revisões com decisões e fundamentos individuais.\nexport const penalAjustesLote2 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?livre=%40NUM%3D%2796%27',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?livre=%40NUM%3D%2717%27',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?b=SUMU&livre=%40NUM%3D%27522%27&p=true&thesaurus=JURIDICO',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=08%2F09%2F2025&num_registro=202404396401',
'https://scon.stj.jus.br/SCON/GetInteiroTeorDoAcordao?dt_publicacao=26%2F05%2F2026&num_registro=202503593600',
'https://processo.stj.jus.br/jurisprudencia/externo/informativo/?livre=%40CNOT%3D021147',
'https://www.stf.jus.br/arquivo/cms/publicacaoRTJ/anexo/210_2.pdf'
];
fs.writeFileSync('relatorios/Autoria_Penal_Ajustes_Lote_2_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline,count:50,method:'Leitura integral dos 50 originais; resolução e decisão individual. Reescrita com casos autossuficientes, quatro razões específicas de incorreção e fonte legal por item. Embaralhamento persistido, sem preenchimento automático. Conferência de jurisprudência nos pontos que a exigem.',normativeCutoff:'2026-12-11',sources,classificationChanges:[{number:130,reason:'Trocar síntese patrimonial repetida por decadência contextualizada em dano, atendendo à prioridade de punibilidade.'},{number:145,reason:'Substituir nicho filatélico e distratores desconexos por aptidão lesiva da falsificação documental, de aplicação mais abrangente.'},{number:150,reason:'Trocar enunciado valorativo sobre confiança por seleção do prazo prescricional em falsificação particular.'},{number:200,reason:'Dar objetivo próprio à síntese funcional: reparação no peculato culposo e efeitos sobre punibilidade.'}],limits:'Não encerra os outros 150 itens da matéria. Os 100 provisoriamente preservados continuam sujeitos à conferência documentada. Aptidão e resolução legal não são certificação psicométrica de dificuldade uniforme.',items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
