import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='aa927e1',temp='dist/assets/.penal-autoria-l5-baseline.mjs';
if(fs.existsSync(temp))throw Error('Arquivo temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,stem,options,explanation,reasons,classification)=>rows.push({n,basis,stem,options,explanation,reasons,classification});
add(111,'CP, art. 168, § 1º, III',
'Profissional de oficina privada recebe equipamento para reparo, sem intenção inicial de obtê-lo por fraude. Posteriormente, vende-o como seu e retém o preço. Provada a inversão dolosa da posse, a origem profissional do recebimento:',[
'fundamenta o aumento de um terço da apropriação indébita, pois a coisa foi recebida em razão da profissão.',
'converte o fato em peculato, pois o exercício de profissão privada equivale ao cargo público para esse efeito.',
'afasta a apropriação indébita, pois a entrega para reparo transfere a propriedade ao profissional até a restituição.',
'conduz ao furto qualificado, pois a intenção surgida após o recebimento elimina a posse legitimamente constituída.',
'exige estelionato, pois a venda posterior torna fraudulenta a contratação desde sua origem, sem prova adicional.'
], 'A posse inicial legítima seguida de apropriação dolosa caracteriza o art. 168. O recebimento em razão de ofício, emprego ou profissão atrai o aumento de um terço do § 1º, III. Não se presume fraude antecedente nem vínculo funcional público pela prestação privada de reparo.',[
'A profissão privada do caso não é equiparação penal a função pública.',
'A entrega para reparo confere posse ou detenção, sem transferir a propriedade.',
'A intenção posterior é compatível com apropriação, não apaga a posse inicial.',
'A fraude antecedente não decorre retroativamente da decisão posterior de vender.'
]);
add(113,'CP, art. 171, caput; distinção do art. 155',
'Em encontro presencial, comprador apresenta comprovante bancário que sabe falso. Convencido de que recebeu o preço, o vendedor entrega definitivamente a mercadoria ao comprador, que obtém vantagem em prejuízo do primeiro. O dado que diferencia essa dinâmica da subtração mediante fraude é:',[
'a disposição patrimonial realizada pelo vendedor em consequência do erro provocado pelo comprovante.',
'a simples existência de documento falso, suficiente para converter a subtração em estelionato mesmo sem disposição da vítima.',
'a presença física do vendedor, que faz prevalecer furto mediante fraude sobre o engano que determinou a entrega.',
'a entrega material, que afasta o prejuízo patrimonial por equivaler a consentimento informado sobre o não pagamento.',
'a posse obtida ao final, que transforma o fato em apropriação indébita mesmo com fraude anterior à entrega.'
], 'O vendedor dispõe do bem por acreditar no pagamento: o erro induz a entrega patrimonial e integra o estelionato. Na subtração mediante fraude, o ardil permite ao autor retirar o bem, em vez de determinar uma disposição da vítima. O consentimento viciado pelo engano não afasta o prejuízo.',[
'O documento é o meio do engano; a distinção depende da dinâmica da disposição.',
'Presença física não define furto quando a vítima entrega o bem por erro.',
'O vendedor desconhecia o não pagamento; não houve consentimento informado.',
'Fraude antecedente e entrega viciada não são posse inicialmente legítima seguida de apropriação.'
]);
add(126,'STF, ADPFs 1.185 e 1.241, conclusão em 18/11/2026; CP, arts. 181 e 182',
'Em dezembro de 2026, filho adulto pratica furto contra o pai, sem violência ou grave ameaça. Invoca exclusivamente o parentesco para obter a isenção prevista na redação do art. 181, II, do Código Penal. Considerada a decisão do STF nas ADPFs 1.185 e 1.241 e sua eficácia temporal:',[
'o vínculo familiar não assegura a isenção invocada, pois o fato é posterior ao marco do afastamento da regra pelo STF.',
'a isenção permanece aplicável ao filho, porque o julgamento se limitou aos crimes cometidos contra mulheres.',
'o fato depende de representação pelo parentesco, porque o STF afastou o art. 181 e preservou integralmente o art. 182.',
'a isenção subsiste enquanto o legislador não retirar o artigo do texto compilado, apesar da decisão de não recepção.',
'a modulação preserva a isenção para fatos futuros, pois a eficácia prospectiva impede alterações após o julgamento.'
], 'O STF declarou não recepcionados os arts. 181 e 182, com eficácia prospectiva a partir da conclusão do julgamento em 18/11/2026. O fato de dezembro está após esse marco. A decisão final não ficou restrita à violência contra mulheres; a modulação não perpetua imunidade familiar para fatos posteriores.',[
'A proclamação final alcançou a integralidade dos arts. 181 e 182, não só vítimas mulheres.',
'O art. 182 também foi afastado por arrastamento; não subsiste essa condição por parentesco.',
'A eficácia do controle constitucional não depende da retirada editorial do dispositivo.',
'Prospectividade faz a decisão incidir para o futuro a partir do marco fixado, não o contrário.'
]);
add(127,'CP, arts. 100 e 171; Lei 15.397/2026, arts. 3º e 4º',
'Estelionato é praticado em dezembro de 2026 contra adulto capaz, sem parentesco com o autor. A defesa exige representação com base no antigo § 5º do art. 171. Considerando a Lei 15.397/2026, qual regime incide sobre esse fato posterior à sua vigência?',[
'ação pública incondicionada, pois a lei revogou o § 5º e incide a regra geral do art. 100.',
'ação pública condicionada, pois o § 5º continua aplicável aos fatos novos até manifestação expressa da vítima.',
'ação privada exclusiva, pois a revogação da representação transfere a titularidade da ação ao ofendido.',
'ação pública condicionada à requisição ministerial, pois esta substituiu a representação no art. 171.',
'ação privada subsidiária como via originária, pois a revogação retirou do Ministério Público a iniciativa.'
], 'A Lei 15.397/2026 revogou o § 5º do art. 171 e entrou em vigor com a publicação. Para o fato posterior indicado, sem outro regime especial, aplica-se a ação pública incondicionada do art. 100. O caso não exige resolver retroatividade de mudança desfavorável sobre fatos anteriores.',[
'O dispositivo revogado não rege o fato novo indicado.',
'A revogação não criou previsão de queixa exclusiva.',
'Não foi instituída essa requisição substitutiva no tipo.',
'A ação subsidiária pressupõe inércia nos termos legais, não substitui a iniciativa pública originária.'
]);
add(128,'CP, art. 157; STJ, Súmula 582',
'Após grave ameaça, agente toma a carteira da vítima e passa a controlá-la por poucos instantes. Policiais que acompanhavam a cena o perseguem e recuperam o bem imediatamente. Sem discutir causas de aumento, a recuperação nessas condições:',[
'não impede a consumação do roubo, pois houve inversão da posse, embora breve e seguida de perseguição.',
'impõe reconhecer tentativa, pois a consumação exige que a posse deixe de ser vigiada pela vítima ou pela polícia.',
'impõe reconhecer tentativa, pois a recuperação anterior à divisão do produto impede a obtenção da vantagem.',
'caracteriza desistência voluntária, pois a restituição decorrente da prisão equivale à renúncia do autor à execução.',
'caracteriza arrependimento eficaz, pois a atuação policial que recupera a carteira é imputada ao autor do roubo.'
], 'A Súmula 582 do STJ considera consumado o roubo com a inversão da posse, mesmo breve, com perseguição imediata e recuperação da coisa. Não se exige posse tranquila ou desvigiada. A recuperação pela polícia não é desistência nem ato do autor que impeça o resultado.',[
'Posse desvigiada não é requisito segundo a súmula.',
'Divisão ou aproveitamento do produto não é condição da consumação.',
'Prisão e recuperação forçada não configuram desistência voluntária.',
'O impedimento por terceiros não é arrependimento eficaz do autor.'
]);
add(129,'CP, arts. 14, II, e 155',
'Para subtrair notebook, agente começa a serrar a trava que o prende ao balcão. Antes de romper o último segmento, é contido pelo segurança; o equipamento não chega a sair da posse do proprietário. A perícia confirma que a serra poderia cortar a trava. Quanto ao iter criminis:',[
'há tentativa de furto, pois a execução foi iniciada e a contenção externa impediu a inversão da posse.',
'há furto consumado, pois o primeiro dano à trava basta para consumar a subtração do equipamento.',
'há crime impossível, pois a intervenção do segurança torna absolutamente ineficaz uma serra apta ao corte.',
'há desistência voluntária, pois a contenção física demonstra que o agente deixou de executar os cortes restantes.',
'há mero ato preparatório, pois o início do corte de trava destinada a proteger o bem não integra a execução.'
], 'A conduta já se dirige imediatamente à retirada do equipamento, mediante corte da trava, mas é interrompida antes da inversão da posse. Isso configura tentativa pelo art. 14, II. A contenção externa não é desistência; a aptidão da serra e a possibilidade de conclusão afastam ineficácia absoluta.',[
'Dano ao obstáculo não equivale à inversão da posse do notebook.',
'Intervenção concreta de segurança não torna o meio absolutamente ineficaz.',
'A interrupção foi imposta, sem decisão voluntária de abandonar a execução.',
'O corte do obstáculo diretamente voltado à retirada ultrapassa a preparação.'
]);
add(158,'CP, art. 312, §§ 2º e 3º',
'Dois servidores respondem por fatos distintos: A por peculato culposo e B por peculato doloso. Ambos reparam integralmente o dano antes da sentença irrecorrível. A defesa de B pede a mesma extinção de punibilidade prevista no art. 312, § 3º. Esse pedido:',[
'não se sustenta nesse dispositivo, cujo efeito extintivo se refere ao peculato culposo, sem excluir outros efeitos legais cabíveis.',
'deve ser acolhido porque a reparação anterior ao trânsito estende a extinção a ambas as formas do peculato.',
'deve ser acolhido se B for primário, pois a primariedade amplia a incidência do § 3º ao peculato doloso.',
'deve ser negado também para A, pois o § 3º prevê redução pela metade mesmo quando a reparação precede o trânsito.',
'depende da aceitação do órgão lesado, pois o § 3º transforma a ação pública em privada após o ressarcimento.'
], 'O § 3º refere-se à hipótese culposa do parágrafo anterior: reparação antes da sentença irrecorrível extingue a punibilidade; depois, reduz a pena pela metade. Esse benefício específico não se estende ao peculato doloso. A reparação de B pode ser examinada por outras regras, sem produzir a extinção aqui invocada.',[
'A referência ao parágrafo anterior delimita a hipótese culposa.',
'A primariedade não cria essa extensão do § 3º.',
'Para A, a reparação anterior ao marco indicado tem efeito extintivo, não só redutor.',
'O ressarcimento não altera a titularidade da ação penal.'
]);
add(161,'CP, art. 314',
'Servidor encarregado da guarda de processo administrativo retira dolosamente uma peça original e a inutiliza parcialmente para impedir sua consulta. A peça é particular, mas integra o processo sob sua guarda funcional. Quanto ao objeto do art. 314:',[
'a origem particular da peça não afasta o tipo, que abrange documento sob guarda em razão do cargo e inutilização parcial.',
'a origem particular afasta o tipo, que alcança somente documentos produzidos pelo próprio servidor responsável pela guarda.',
'a inutilização parcial afasta o tipo, que exige destruição integral do processo administrativo em que a peça foi juntada.',
'a ausência de vantagem econômica afasta o tipo, que exige apropriação do valor patrimonial representado pelo documento.',
'a existência de guarda funcional afasta o tipo, que se limita a documentos encontrados casualmente pelo servidor.'
], 'O art. 314 alcança livro oficial ou documento de que o funcionário tem a guarda em razão do cargo. Prevê inutilização total ou parcial, sem exigir autoria pública da peça ou vantagem econômica. A guarda funcional do documento particular incorporado ao processo satisfaz o nexo descrito.',[
'A lei não restringe documentos aos produzidos pelo próprio guardião.',
'Inutilização parcial é expressamente abrangida.',
'Vantagem econômica não é elemento exigido pelo art. 314.',
'A guarda em razão do cargo é requisito da figura, não causa de exclusão.'
],{topic:'Crimes contra a Administração Pública',area:'Inutilização de documento sob guarda funcional'});
add(164,'CP, art. 317, caput',
'Após nomeação e antes da posse, agente solicita por intermediário vantagem indevida para favorecer interessado em atribuição que exercerá ao assumir o cargo. A solicitação é feita em razão dessa função, sem exigência coercitiva. O fato de ainda não estar em exercício:',[
'não exclui a corrupção passiva, pois a solicitação indireta anterior à assunção é abrangida quando ligada à função.',
'exclui a corrupção passiva, pois a nomeação só permite imputação após a primeira remuneração recebida pelo agente.',
'exclui a corrupção passiva, pois o recebimento pessoal da vantagem é necessário para consumar a solicitação indireta.',
'converte a conduta em corrupção ativa, pois quem ainda não tomou posse ocupa a posição de particular oferente.',
'converte a solicitação em concussão, pois a referência à atribuição futura substitui a necessidade de exigência.'
], 'O art. 317 contempla solicitação direta ou indireta, inclusive antes de assumir a função, desde que em razão dela. O caso fixa essa vinculação e a solicitação de vantagem, sem necessidade de recebimento. Referir-se ao cargo futuro não transforma solicitação em exigência coercitiva.',[
'Remuneração e primeiro exercício não são esses marcos de exclusão no caput.',
'A solicitação não depende do recebimento para sua consumação.',
'Quem solicita em razão da função não se torna oferente por ainda não ter tomado posse.',
'A concussão exige a modalidade de exigência, não provada pelo mero nexo funcional.'
]);
add(166,'CP, art. 316, § 1º',
'Fiscal cobra tributo efetivamente devido. Para forçar o pagamento, emprega conscientemente meio vexatório e gravoso que a lei não autoriza, sem desviar o valor para si ou para terceiro. A existência da obrigação tributária:',[
'não afasta o excesso de exação, que também abrange cobrança de tributo devido por meio legalmente não autorizado.',
'afasta o excesso de exação, pois esse crime exige tributo inexistente e desvio do produto arrecadado para o fiscal.',
'impõe concussão do caput, pois a cobrança de tributo devido equivale à exigência de vantagem particular indevida.',
'impõe peculato-apropriação, pois o emprego do meio vexatório transfere ao fiscal a posse particular do tributo.',
'reduz o fato a infração administrativa, pois o dolo só tem relevância penal quando recai sobre tributo indevido.'
], 'O § 1º do art. 316 contém duas hipóteses: exigência de tributo indevido e cobrança de tributo devido por meio vexatório ou gravoso não autorizado. O caso está na segunda. Não há exigência de destinação particular do produto para essa figura, nem apropriação descrita nos fatos.',[
'O tipo também prevê a cobrança abusiva de tributo devido, sem exigir desvio.',
'A vantagem tributária devida ao Estado não se confunde com a vantagem indevida do caput.',
'Meio abusivo de cobrança não prova apropriação pelo fiscal.',
'A modalidade descrita é penalmente prevista mesmo com tributo devido.'
],{topic:'Crimes contra a Administração Pública',area:'Excesso de exação: tributo devido'});
add(167,'CP, art. 319',
'Auditoria comprova atraso indevido de ato de ofício, decorrente de desorganização do setor. Não identifica vantagem indevida nem propósito de satisfazer interesse ou sentimento pessoal do servidor. Para concluir pela prevaricação com esses dados:',[
'falta demonstrar a finalidade pessoal exigida pelo tipo; a irregularidade e o atraso não a substituem.',
'basta demonstrar que o prazo foi perdido, porque a finalidade pessoal é presumida do descumprimento administrativo.',
'basta demonstrar negligência organizacional, porque o art. 319 prevê prevaricação culposa por falta de eficiência.',
'é necessário aguardar dano financeiro, porque o prejuízo patrimonial converte a negligência em finalidade pessoal.',
'é necessário identificar pedido da vítima, porque sua representação supre o elemento subjetivo não demonstrado.'
], 'A prevaricação exige retardamento, omissão ou prática indevida de ato de ofício com finalidade de satisfazer interesse ou sentimento pessoal. O atraso administrativo não prova esse especial fim de agir. Não há modalidade culposa no art. 319; eventual responsabilidade administrativa exige exame próprio.',[
'A finalidade não pode ser presumida da perda de prazo.',
'O art. 319 não contém modalidade culposa.',
'Prejuízo financeiro não substitui o elemento subjetivo específico.',
'Manifestação da vítima não supre finalidade típica do agente.'
]);
add(168,'CP, art. 320; relação de subordinação',
'Servidor conhece infração funcional de agente de outro órgão, que não lhe é subordinado. Por indulgência, deixa de comunicá-la. A acusação sustenta condescendência criminosa apenas com base no conhecimento e na benevolência. No recorte do art. 320:',[
'falta a relação de subordinação exigida nessa figura; conhecimento e indulgência não suprem essa condição.',
'a qualidade funcional de ambos supre a subordinação, pois o tipo abrange infração de agente público de outro órgão.',
'a falta de competência sancionadora cria a subordinação penal, que nasce da obrigação de comunicar a infração.',
'a ausência de hierarquia só afasta o tipo se a infração for disciplinar, mas não se o fato também constituir crime.',
'o caráter formal do delito dispensa a relação de subordinação, bastando a omissão consciente por indulgência.'
], 'O art. 320 se refere à infração de subordinado. A previsão de comunicar o fato quando falta competência para responsabilizar não elimina essa relação: distingue o poder de sancionar do vínculo exigido. Sem subordinação no caso, não se configura essa figura apenas por conhecimento e indulgência, sem prejuízo de examinar outros deveres legalmente existentes.',[
'A condição de funcionário dos dois agentes não cria hierarquia entre eles.',
'Falta de competência sancionadora não constitui por si vínculo de subordinação.',
'A exigência de subordinação não é dispensada conforme a natureza penal ou disciplinar da infração.',
'Crime formal dispensa resultado naturalístico específico, não uma condição prevista no tipo.'
]);
add(171,'CP, art. 323',
'Servidor sai do setor por vinte minutos, sem autorização, para resolver uma urgência pessoal. Retorna ainda no mesmo expediente e retoma suas tarefas. A chefia pede condenação por abandono de função apoiada exclusivamente nessa ausência. Para o art. 323, o episódio descrito:',[
'não basta para afirmar abandono de função; a infração disciplinar não dispensa os elementos objetivos e subjetivos do art. 323.',
'basta para afirmar abandono de função, pois a falta de autorização supre a demonstração da intenção de abandonar o cargo.',
'configura abandono culposo, pois o art. 323 permite condenação por negligência no controle do horário de retorno.',
'configura prevaricação, pois o atraso faz presumir o propósito de satisfazer interesse pessoal exigido pelo art. 319.',
'configura abandono qualificado, pois a mera possibilidade de prejuízo substitui a demonstração do abandono básico.'
], 'Abandono penal não se identifica com uma ausência episódica ou com a simples irregularidade de horário. Exige a conduta de abandonar o cargo fora das hipóteses legais e seu elemento subjetivo. O caso não fornece esses elementos, embora a ausência possa demandar apuração disciplinar; não se cria prazo penal fixo por analogia ao regime administrativo.',[
'A falta de autorização não substitui o exame da conduta de abandonar.',
'Não há modalidade culposa prevista no art. 323.',
'A finalidade de prevaricação também não é presumida do atraso.',
'A forma qualificada não dispensa a configuração do abandono básico.'
]);
add(173,'CP, art. 325, caput e § 1º, I',
'Servidor fornece conscientemente a pessoa não autorizada sua senha funcional para permitir acesso a informação sigilosa de sistema da Administração. Sabe que a informação deve permanecer restrita; não há autorização legal para o repasse. Ele alega não ter enviado pessoalmente os documentos. A alegação:',[
'não afasta a figura do art. 325, § 1º, I, que abrange facilitar o acesso não autorizado mediante fornecimento de senha.',
'afasta o sigilo funcional, pois o art. 325 exige envio pessoal do conteúdo secreto em documento produzido pelo autor.',
'afasta o sigilo funcional, pois o compartilhamento de senha só é relevante depois que o servidor obtém vantagem econômica.',
'conduz à falsidade ideológica, pois ceder a senha equivale a inserir declaração falsa no conteúdo de documento público.',
'conduz à prevaricação, pois a facilitação do acesso substitui a finalidade de satisfazer interesse ou sentimento pessoal.'
], 'O art. 325, § 1º, I, alcança permitir ou facilitar acesso de não autorizados a sistema ou banco de dados público mediante senha ou outra forma. O caso fixa repasse consciente para acesso indevido a informação sigilosa. Não se exige envio pessoal de documentos nem vantagem econômica para essa modalidade.',[
'O dispositivo contempla a facilitação de acesso mediante senha.',
'A obtenção de vantagem econômica não é requisito dessa modalidade.',
'Ceder senha, sem declaração falsa descrita, não configura por isso falsidade ideológica.',
'A facilitação típica não prova nem substitui o especial fim de agir do art. 319.'
]);
add(177,'CP, art. 330',
'Autoridade competente dirige ordem legal, pessoal e clara a destinatário ciente dela. Antes do cumprimento, evento imprevisível torna a prestação materialmente impossível, sem contribuição ou manobra do destinatário, que comunica o impedimento. Para o art. 330, o não atendimento nessas condições:',[
'não basta para a desobediência, pois a impossibilidade concreta de cumprir impede equiparar o resultado a recusa dolosa.',
'configura desobediência consumada, pois a legalidade da ordem torna irrelevante a possibilidade material de execução.',
'configura desobediência culposa, pois comunicar o impedimento equivale a admitir negligência no cumprimento da ordem.',
'configura resistência, pois o impedimento material é equiparado à violência dirigida contra a autoridade ordenadora.',
'configura tentativa de desobediência, pois a ciência da ordem basta para iniciar execução de descumprimento deliberado.'
], 'O art. 330 não estabelece responsabilidade pelo simples resultado de não cumprimento. A imputação demanda desatendimento doloso a ordem legal em condições de atendimento. O impedimento material superveniente, sem criação pelo destinatário, não se confunde com recusa; não há modalidade culposa nem violência descrita.',[
'Ordem válida não elimina a necessidade de examinar possibilidade de cumprimento e dolo.',
'A lei não prevê modalidade culposa; a comunicação tampouco prova negligência.',
'A resistência demanda violência ou ameaça, ausentes no caso.',
'A mera ciência da ordem não é execução de descumprimento deliberado.'
]);
add(178,'CP, art. 331',
'Fora do expediente, servidor é abordado pessoalmente por usuário que o humilha de modo deliberado com expressões depreciativas dirigidas à sua condição funcional e ao atendimento que realizou. Não há ordem em execução, violência ou ameaça. Quanto ao nexo com a função:',[
'o horário fora do expediente não exclui o desacato, pois a ofensa presencial foi praticada em razão da função.',
'o horário exclui o desacato, pois a expressão em razão da função exige que o agente esteja cumprindo jornada.',
'a ausência de ordem em execução exclui o desacato, pois ele depende do mesmo ato legal exigido para resistência.',
'a falta de violência exclui o desacato, pois a depreciação verbal só integra esse tipo se acompanhada de força física.',
'a referência ao atendimento impõe calúnia, pois depreciar a atuação funcional equivale a imputar um fato criminoso determinado.'
], 'O art. 331 abrange ofensa ao funcionário no exercício da função ou em razão dela. O caso fixa humilhação presencial vinculada à função, sem reduzir o fato a crítica ou reclamação sobre o serviço. Não se exige jornada em curso, ordem em execução ou violência para o desacato.',[
'A hipótese em razão da função permite nexo funcional fora do expediente.',
'Ato legal em execução é elemento de outra figura, não requisito do desacato.',
'O desacato pode ser verbal e não exige violência física.',
'Expressões depreciativas não equivalem, por si, à imputação de fato definido como crime.'
]);
add(180,'CP, art. 334-A, caput',
'Comerciante exporta conscientemente mercadoria cuja saída do Brasil é juridicamente proibida. A defesa demonstra o recolhimento de todos os tributos incidentes e sustenta que isso impede o contrabando. Quanto à relação entre proibição e tributação:',[
'o pagamento não afasta o contrabando, pois a proibição da exportação não é suprida pelo cumprimento tributário.',
'o pagamento afasta o contrabando, pois a quitação converte a mercadoria proibida em objeto de livre exportação.',
'o fato configura descaminho em lugar de contrabando, pois a ilicitude aduaneira depende da destinação comercial.',
'o fato é atípico por ser exportação, pois o art. 334-A se restringe à entrada de mercadoria no território nacional.',
'o fato exige receptação, pois a proibição de saída demonstra que a mercadoria era produto de crime antecedente.'
], 'O art. 334-A contempla importar ou exportar mercadoria proibida. O fundamento da tipificação não é a falta de pagamento de tributo, mas a operação com objeto cuja importação ou exportação é proibida. Recolher tributos não elimina a proibição jurídica nem demonstra crime antecedente de receptação.',[
'O recolhimento não autoriza operação juridicamente proibida.',
'A finalidade comercial não converte proibição em ilusão de tributo.',
'O caput inclui expressamente exportação.',
'Proibição de saída não prova origem criminosa da mercadoria.'
]);
add(181,'CP, art. 334, caput',
'Importador declara apenas parte de lote de mercadorias de importação permitida, ocultando dolosamente o restante para pagar menos imposto devido pela entrada. Não falta licença exigível para o objeto. Considerando a parcela tributária iludida:',[
'o descaminho pode incidir, pois o tipo abrange iludir parcialmente o pagamento devido, sem exigir mercadoria proibida.',
'o descaminho não incide, pois pagar parte do imposto exclui a modalidade que exige ausência integral de recolhimento.',
'o contrabando substitui o descaminho, pois a ocultação de parte do lote torna juridicamente proibido o próprio objeto.',
'a receptação substitui o descaminho, pois a parcela não declarada passa a ser produto de crime antes da importação.',
'o dolo é afastado pelo recolhimento parcial, pois declarar parte da operação impede intenção de iludir o restante.'
], 'O art. 334 alcança ilusão total ou parcial de direito ou imposto devido. A importação permitida com ocultação dolosa de parte da base tributável pode configurar descaminho. Pagamento parcial não elimina o dolo sobre a diferença; ocultação fiscal não muda, por si, o regime jurídico do objeto.',[
'O tipo prevê expressamente ilusão parcial.',
'A ocultação tributária não transforma o objeto permitido em mercadoria proibida.',
'Não se prova produto de crime antecedente por omissão de declaração aduaneira.',
'O pagamento da parcela declarada não exclui o dolo de ocultar a restante.'
]);
add(182,'CP, art. 334-A, § 1º, II',
'Produto pode ingressar no Brasil mediante autorização específica do órgão competente. Importador conhece essa exigência, mas realiza clandestinamente a operação sem obter a autorização, ainda que recolha o imposto. Pela modalidade equiparada do art. 334-A:',[
'pode haver contrabando, pois importar clandestinamente mercadoria dependente de autorização se enquadra na previsão específica.',
'só pode haver descaminho, pois a possibilidade abstrata de autorização impede tratar a operação como contrabando.',
'não há figura aduaneira, pois o recolhimento tributário substitui a autorização administrativa exigida para o produto.',
'o contrabando exige proibição absoluta do produto, sendo insuficiente a exigência legal de autorização para importar.',
'o contrabando exige falsificação da autorização, não alcançando a entrada clandestina realizada sem documento algum.'
], 'O § 1º, II, do art. 334-A inclui importar ou exportar clandestinamente mercadoria que dependa de registro, análise ou autorização do órgão público competente. Não é preciso que a mercadoria seja absolutamente proibida. A exigência regulatória específica e a clandestinidade fixadas no caso não são substituídas pelo imposto pago.',[
'A figura equiparada abrange a dependência de autorização, mesmo que obtenível em tese.',
'Recolhimento de imposto não supre a autorização específica.',
'A proibição absoluta não é requisito dessa modalidade equiparada.',
'A lei não exige falsificação documental para essa hipótese.'
]);
add(186,'CP, art. 313; distinção do art. 312',
'No exercício do cargo, servidor recebe quantia que um usuário lhe entrega por erro espontâneo, sem induzimento do agente. Ele percebe o equívoco e se apropria do valor, em vez de restituí-lo. A origem do recebimento orienta a aplicação de:',[
'peculato mediante erro de outrem, pois o dinheiro foi recebido no exercício do cargo em razão de erro não provocado pelo servidor.',
'peculato-furto, pois o erro do usuário equivale à subtração praticada pelo servidor sem posse prévia do dinheiro.',
'corrupção passiva, pois a entrega equivocada equivale a vantagem oferecida ao servidor para favorecer o usuário.',
'concussão, pois o exercício do cargo faz presumir a exigência que teria levado o usuário a entregar a quantia.',
'estelionato, pois a percepção posterior do erro equivale a artifício anterior empregado para obter o recebimento.'
], 'O art. 313 pune apropriar-se de dinheiro ou utilidade recebida, no exercício do cargo, por erro de outrem. O caso diferencia esse recebimento equivocado de posse funcional ordinária e de erro provocado por fraude. A percepção seguida de apropriação não cria retroativamente subtração, solicitação ou exigência.',[
'A entrega por erro espontâneo não é subtração pelo servidor.',
'Não há finalidade de favorecer o usuário em troca de vantagem indevida.',
'O exercício do cargo não prova exigência de quantia.',
'O erro não foi induzido por ardil anterior do servidor.'
],{topic:'Crimes contra a Administração Pública',area:'Peculato mediante erro de outrem'});
add(188,'CP, art. 329, caput',
'Durante execução de ato legal por oficial competente, pessoa ameaça de forma idônea o particular que auxilia o oficial, para impedir a diligência. A defesa sustenta que a ameaça deveria ter sido dirigida ao próprio funcionário. Quanto ao sujeito atingido:',[
'a resistência abrange ameaça a quem auxilia o funcionário na execução, não exigindo que ele próprio seja o ameaçado.',
'a resistência é afastada porque o auxiliar particular não integra o quadro funcional, restando só desobediência ao oficial.',
'a resistência é afastada porque o oficial não foi ameaçado, mesmo que o particular o auxilie diretamente na diligência.',
'o desacato substitui a resistência, pois a ameaça ao auxiliar é equiparada a expressão de desprestígio ao servidor.',
'a resistência exige lesão corporal do auxiliar, porque ameaça só é prevista quando dirigida ao funcionário competente.'
], 'O art. 329 abrange oposição a ato legal mediante violência ou ameaça ao funcionário competente ou a quem o esteja auxiliando. A ameaça idônea dirigida ao auxiliar para impedir a diligência pode realizar a figura. Não se exige vínculo funcional do auxiliar nem lesão corporal.',[
'A lei também protege quem auxilia o funcionário, mesmo particular.',
'A alternativa legal inclui o auxiliar como destinatário da violência ou ameaça.',
'A finalidade de obstar o ato por ameaça não é mera ofensa à dignidade funcional.',
'A ameaça é meio típico também quando dirigida ao auxiliar.'
]);
add(189,'CP, art. 325, caput',
'Servidor divulga, pelo canal oficial e conforme o procedimento de transparência, informação já pública que não tem restrição legal de acesso. Não expõe dado reservado nem facilita acesso a sistema restrito. A chefia o acusa de violação de sigilo funcional só por conhecer o dado em razão do cargo. Nesse recorte:',[
'falta o caráter sigiloso exigido pelo tipo; origem funcional do conhecimento não torna secreta uma informação pública.',
'basta a origem funcional para o crime, pois o art. 325 torna sigiloso o conteúdo conhecido no serviço até ordem judicial.',
'basta contrariar a preferência da chefia, pois a vontade do superior substitui a necessidade jurídica de segredo.',
'há tentativa do crime, pois a ausência de sigilo apenas impede o resultado patrimonial da divulgação funcional.',
'há modalidade culposa do crime, pois cumprir a transparência sem autorização pessoal da chefia revela negligência penal.'
], 'O caput do art. 325 exige fato que deva permanecer em segredo, além do nexo funcional. Informação legitimamente pública divulgada nos termos do procedimento não atende a esse elemento. A origem no serviço e a preferência da chefia não criam, isoladamente, dever jurídico de segredo; tampouco há modalidade culposa prevista.',[
'A lei não estabelece essa presunção geral de segredo funcional.',
'A preferência pessoal da chefia não substitui a exigência de sigilo juridicamente devido.',
'Não se configura tentativa de revelar segredo por divulgar informação legitimamente pública.',
'O art. 325 não prevê essa modalidade culposa, e o procedimento legal foi seguido.'
]);
add(191,'CP, art. 327, § 1º',
'Agente exerce emprego em entidade paraestatal. Ao apurar delito funcional, a defesa sustenta que a equiparação penal depende de cargo estatutário e remuneração direta pelo Tesouro. À luz do art. 327, § 1º, o vínculo indicado:',[
'pode fundamentar a equiparação, pois emprego em entidade paraestatal está previsto sem esses requisitos adicionais.',
'não permite equiparação, pois o § 1º inclui a entidade paraestatal somente se o empregado já ocupar cargo estatutário.',
'não permite equiparação, pois a remuneração recebida da entidade rompe o nexo penal com atividade administrativa.',
'exige decreto individual de equiparação, pois a norma penal apenas autoriza que o Executivo escolha os empregados.',
'exige concurso específico da Administração direta, pois o modo de ingresso substitui a hipótese legal de emprego na entidade.'
], 'O art. 327, § 1º, equipara quem exerce cargo, emprego ou função em entidade paraestatal. A hipótese não exige converter o vínculo em cargo estatutário, remuneração direta do Tesouro ou decreto individual. A equiparação não prova, por si, os demais elementos do delito funcional investigado.',[
'A lei inclui emprego e função, sem limitar a cargo estatutário.',
'A origem do pagamento não elimina a hipótese legal do vínculo.',
'A equiparação decorre da previsão penal, não de escolha individual do Executivo.',
'O § 1º não condiciona essa hipótese a concurso da Administração direta.'
]);
add(193,'CP, art. 312, caput; sujeitos passivos do peculato',
'Servidor apropria-se dolosamente de bem particular que estava sob sua guarda em razão do cargo. A defesa afirma que apenas o proprietário é vítima, pois não houve diminuição de patrimônio estatal. Quanto aos sujeitos passivos e ao bem jurídico:',[
'a Administração é ofendida em sua probidade e regularidade, e o particular também é atingido em seu patrimônio.',
'apenas o particular é sujeito passivo, pois a natureza privada do objeto retira a tutela penal da Administração.',
'apenas a Administração pode ser sujeito passivo, pois a guarda funcional transfere ao Estado a propriedade do bem.',
'não há sujeito passivo de peculato, pois o tipo exige simultaneamente dano ao erário e propriedade estatal do objeto.',
'o servidor é o sujeito passivo principal, pois a violação de seu dever funcional faz recair sobre ele a lesão típica.'
], 'O peculato alcança bem público ou particular sob posse em razão do cargo. A Administração é ofendida pela violação à probidade e à regularidade funcionais; sendo particular o bem, seu titular também sofre a lesão patrimonial. A ausência de diminuição do erário não elimina essa tutela nem transfere a propriedade do objeto ao Estado.',[
'A titularidade privada do objeto não retira a Administração do polo passivo.',
'A guarda funcional não transfere a propriedade do particular ao Estado.',
'O art. 312 abrange bem particular e não exige esse dano simultâneo ao erário.',
'O servidor autor da apropriação é sujeito ativo, não titular do bem jurídico violado por sua conduta.'
],{topic:'Crimes contra a Administração Pública',area:'Sujeitos passivos e bem jurídico'});
add(196,'CP, art. 316, caput; distinção do art. 158',
'Servidor e vizinho mantêm disputa estritamente privada. Para obter dinheiro indevido, o servidor ameaça gravemente o vizinho, sem invocar o cargo nem usar poder, facilidade ou influência funcional. A acusação sustenta concussão apenas porque o autor ocupa cargo público. Esse fundamento:',[
'é insuficiente para concussão, pois falta o nexo da exigência com a função, devendo ser examinada a extorsão descrita.',
'é suficiente para concussão, pois a qualidade de servidor substitui o nexo entre a vantagem exigida e a função.',
'é suficiente para corrupção passiva, pois a ameaça em cobrança privada equivale a solicitação em razão do cargo.',
'é insuficiente para extorsão, pois a condição funcional impede que o servidor seja autor de crime patrimonial comum.',
'impõe concurso de concussão e extorsão, pois a qualidade pessoal faz incidir o primeiro tipo sobre a mesma exigência privada.'
], 'Concussão exige vantagem indevida exigida em razão da função, ainda que fora dela. A condição de servidor, sozinha, não fornece esse nexo. No caso, a ameaça para obter vantagem econômica indevida em disputa privada deve ser examinada sob a extorsão, sem acrescentar concussão apenas pela qualidade pessoal.',[
'A condição funcional não substitui o nexo exigido pelo art. 316.',
'Faltam solicitação e nexo funcional para essa conclusão pelo art. 317.',
'Funcionário também pode ser sujeito ativo de crime patrimonial comum.',
'Não se acumula concussão sem a elementar em razão da função.'
],{topic:'Crimes contra a Administração Pública',area:'Concussão e extorsão: nexo funcional'});
add(98,'STF, ADPFs 1.185 e 1.241, julgamento concluído em 18/11/2026',
'Ao atualizar um material de estudo em dezembro de 2026, revisor encontra a afirmação de que os arts. 181 e 182 asseguram imunidade ou representação por vínculo familiar para novos crimes patrimoniais. Considerada a decisão final do STF nas ADPFs 1.185 e 1.241, a atualização deve registrar:',[
'o afastamento integral de ambos os artigos, com eficácia prospectiva a partir da conclusão do julgamento e observância da modulação.',
'o afastamento exclusivo do art. 181, mantendo a representação do art. 182 para os crimes patrimoniais futuros entre parentes.',
'a limitação do afastamento a vítimas mulheres, preservando a imunidade para crimes futuros contra familiares do sexo masculino.',
'a preservação dos dois artigos para fatos futuros, pois a eficácia prospectiva da decisão protege o parentesco após o julgamento.',
'a reabertura das condenações definitivas para aplicar imunidade, pois a decisão tornou o parentesco causa geral de absolvição.'
], 'A decisão final afastou a integralidade do art. 181 e, por arrastamento, o art. 182. A eficácia foi fixada para a partir da conclusão do julgamento, em 18/11/2026, com as ressalvas da modulação para situações anteriores. O resultado não ficou limitado à proposta inicial relativa a vítimas mulheres nem criou imunidade para novos fatos.',[
'O art. 182 também foi afastado por arrastamento.',
'A decisão final foi mais ampla que a proposta inicial limitada a mulheres.',
'A prospectividade marca o início dos efeitos, sem perpetuar imunidades para o futuro.',
'A decisão afastou imunidades, não criou causa de absolvição por parentesco.'
],{topic:'Crimes contra o patrimônio',area:'Imunidades familiares e atualização jurisprudencial'});
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Penal_Ajustes_2026-12-11.json'));
const expected=[...plan.lots.find(l=>l.lot===5).items,{id:'direito-penal-098',number:98,finding:'Correção incidental: decisão final do STF nas ADPFs 1.185 e 1.241, de 18/11/2026, afasta integralmente arts. 181 e 182; item antes preservado apresentava as imunidades como atuais.'}];
if(rows.length!==26||new Set(rows.map(r=>r.n)).size!==26||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Divergência dos 25 previstos e um incidental');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-penal').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,...r.classification,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'penal-ajustes-20261211-l5'},decision:r.n===98?'incidental_normative_repair':'repair_after_preservation_review',finding:expected.find(x=>x.number===r.n).finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:!!r.classification,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=4&&n<=6)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
'https://www.tjdft.jus.br/institucional/imprensa/campanhas-e-produtos/direito-facil/edicao-semanal/corrupcao-ativa-corrupcao-passiva-peculato-e-concussao',
'https://www.stj.jus.br/websecstj/cgi/revista/REJ.cgi/ATC?dt=20110908&formato=HTML&nreg=200300518676&salvar=false&seq=15844800&tipo=91',
'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15397.htm',
'https://portal.stf.jus.br/processos/listarProcessos.asp?classe=ADPF&numeroProcesso=1185',
'https://noticias.stf.jus.br/postsnoticias/fim-da-isencao-de-pena-em-crimes-patrimoniais-entre-familiares-vale-a-partir-do-julgamento-decide-stf/',
'https://www.stf.jus.br/arquivo/cms/informativoSTF/anexo/Informativo_PDF/Informativo_stf_1239.pdf',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?livre=%27582%27.num.'
];
fs.writeFileSync('dist/assets/penal-ajustes-lote5.js','// Fechamento: 25 reparos previstos e correção normativa incidental da questão 98.\nexport const penalAjustesLote5 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Penal_Ajustes_Lote_5_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline,count:26,planned:25,incidental:1,sourceReview:'Conferencia_Penal_Preservados_2026-12-11.json',method:'Leitura individual, nova resolução e quatro razões de descarte por questão; gabarito embaralhado e persistido. Correção normativa incidental identificada na consulta atual ao STF.',sources,normativeCutoff:'2026-12-11',classificationChanges:items.filter(i=>i.classificationChanged).map(i=>({number:i.question.number,previous:i.previousClassification,current:{topic:i.question.topic,area:i.question.area}})),incidentalCorrection:{number:98,originalDecision:'preserve_as_foundational',cause:'Julgamento final das ADPFs 1.185 e 1.241; não perpetuar imunidades dos arts. 181 e 182 para fatos novos.',effectOnReview:'O retrato inicial de 25 preservados passa a 24 preservados e uma correção incidental, sem alterar retroativamente o relatório inicial.'},limits:'Encerra a execução dos reparos identificados, sujeito às verificações de fechamento e publicação. Não certifica equivalência psicométrica de dificuldade nem ausência absoluta de erros.',items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
