import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='e1b7e17',temp='dist/assets/.administrativo-l4-baseline.mjs';
if(fs.existsSync(temp))throw Error('Temporário existente');fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons,classification)=>rows.push({n,basis,finding,stem,options,explanation,reasons,classification});
add(232,'Lei 14.133/2021, art. 64, I e § 1º','Diligência era genérica e continha opção sem relação sintática; testar prova de condição preexistente e decisão de saneamento.',
'Na habilitação, documento entregue contém erro material de identificação. Diligência confirma que se refere ao licitante e comprova condição existente na abertura do certame; a correção não altera sua substância nem validade jurídica. Segundo o art. 64, o saneamento:',[
'pode ser admitido por decisão fundamentada, registrada e acessível aos licitantes, sem criar condição nova de habilitação.',
'deve ser recusado porque diligência se limita a renovar documento que venceu depois da apresentação das propostas.',
'pode ser admitido mediante reserva da fundamentação até a assinatura, para preservar a estabilidade da classificação.',
'deve ser recusado porque erro material de identificação equivale a aquisição posterior do requisito de habilitação.',
'pode ser admitido desde que se reabra prazo para o licitante adquirir requisito ainda ausente na abertura.'
], 'O art. 64 permite esclarecer documentos e apurar fatos existentes na abertura, além de sanar erros que não alterem substância e validade jurídica. A decisão deve ser fundamentada, registrada e acessível. O caso fixa condição preexistente; saneamento não autoriza constituir requisito depois do marco devido.',[
'A lei também admite complementação sobre fatos preexistentes, não só atualização por vencimento.',
'A fundamentação e a acessibilidade integram o saneamento, não podem ser adiadas por esse motivo.',
'O caso afasta alteração substancial e aquisição posterior do requisito.',
'Adquirir requisito ausente difere de esclarecer a prova de condição já existente.'
]);
add(233,'Lei 14.133/2021, art. 59, II e V','Substituir contraste com alternativas absurdas por distinção entre falha formal sanável e desconformidade técnica essencial.',
'Equipamento ofertado não possui capacidade mínima exigida no edital. Parecer demonstra que atingir esse desempenho exigiria substituir o modelo e alterar substancialmente a proposta; não há erro de transcrição. Mantida a validade da exigência técnica, cabe:',[
'desclassificar a proposta por desconformidade técnica, sem tratar substituição substancial como saneamento formal.',
'habilitar o fornecedor e considerar a capacidade requisito exclusivo da fase de execução do contrato.',
'permitir a troca de modelo depois do julgamento, utilizando a diligência como reabertura individual da proposta.',
'reduzir a capacidade exigida apenas para a oferta examinada, preservando o edital para os outros participantes.',
'aceitar a oferta com desconto compensatório, convertendo requisito mínimo em preferência de preço.'
], 'A lei prevê desclassificação de propostas que desobedeçam especificações técnicas do edital. O enunciado afasta falha sanável e fixa exigência válida e essencial. Trocar o objeto ofertado, flexibilizar o edital individualmente ou compensar desempenho com preço altera as bases do julgamento.',[
'A aptidão do fornecedor não supre desconformidade técnica do objeto proposto.',
'Diligência não serve à reformulação substancial individual da oferta.',
'Flexibilização individual viola vinculação e igualdade de julgamento.',
'Preço menor não substitui capacidade técnica mínima válida.'
]);
add(234,'Lei 9.784/1999, art. 50, § 2º; Lei 14.133/2021, art. 5º','Comparação com a 100 exigiu afastar repetição da motivação por remissão; testar meio mecânico em assuntos da mesma natureza e garantia individual.',
'Em licitação federal, recursos de mesma natureza são decididos por modelo eletrônico que reproduz fundamentos comuns. Um recorrente apresenta argumento técnico específico e pertinente, não examinado no modelo. Sobre o uso do meio mecânico e a resposta desse recurso:',[
'a técnica é admitida se não prejudicar direitos ou garantias; o argumento específico não enfrentado impede considerar suficiente o modelo neste caso.',
'o meio mecânico é vedado pela identidade dos fundamentos, ainda que preserve exame individual e garantias dos recorrentes.',
'o modelo basta porque a maioria dos recursos tem fundamento comum, dispensando examinar a particularidade técnica indicada.',
'o argumento deve ser apresentado em ação judicial, pois usar modelo desloca para o Judiciário a análise das peculiaridades.',
'a ferramenta transfere a competência decisória ao responsável pelo sistema, que passa a responder pelo mérito do recurso.'
], 'O § 2º admite meio mecânico para reproduzir fundamentos em assuntos da mesma natureza, desde que não prejudique direitos ou garantias. Uniformização de redação não autoriza ignorar argumento pertinente que diferencia o recurso. O defeito é de suficiência da motivação no caso, não proibição geral de tecnologia.',[
'A lei permite a técnica quando as garantias são preservadas.',
'Fundamento comum não responde à particularidade técnica ainda não examinada.',
'A ferramenta não desloca o dever de decisão administrativa para a via judicial.',
'Instrumento de apoio não transfere automaticamente competência decisória.'
]);

add(235,'Lei 14.133/2021, arts. 165, § 1º, I e II, e 168','Recurso era definição aberta; cobrar manifestação imediata de intenção e fase única.',
'Em licitação regida pela Lei 14.133, participante manifesta imediatamente intenção de recorrer do julgamento e, depois, apresenta razões no prazo legal. A comissão determina que ele repita o recurso em cada etapa subsequente, sob pena de perda do já interposto. Na disciplina legal:',[
'a intenção imediata evita a preclusão pertinente e a apreciação se dá em fase única, sem essa repetição sucessiva.',
'a apresentação posterior das razões torna dispensável a intenção imediata, mesmo quando exigida sob pena de preclusão.',
'a intenção imediata encerra o recurso, dispensando apresentação de razões e oportunidade de contrarrazões.',
'a repetição por etapa é exigida porque julgamento e habilitação devem ter apreciações recursais separadas.',
'a comissão pode exigir repetição para retirar o efeito suspensivo antes da decisão final do recurso.'
], 'Nos recursos de julgamento e habilitação, o art. 165 disciplina intenção imediata e apreciação em fase única. Há prazo para razões e contrarrazões. O art. 168 prevê efeito suspensivo até decisão final da autoridade competente; repetição inventada por etapa não substitui esse regime.',[
'Razões tempestivas não afastam a exigência legal de intenção imediata.',
'Intenção não elimina os atos de fundamentação e contraditório recursal.',
'A lei determina apreciação em fase única nas hipóteses indicadas.',
'Exigência criada pela comissão não afasta o efeito suspensivo legal.'
]);
add(236,'Lei 14.133/2021, art. 124, II, d','Equilíbrio só definicional; delimitar evento extraordinário e ônus de demonstração sem repetir matriz de riscos da 228.',
'Em contrato de fornecimento, o contratado pede recomposição alegando evento imprevisível que inviabilizou a execução nas condições pactuadas. O evento não lhe foi alocado. Apresenta notícia jornalística, mas não demonstra seu impacto nos custos do contrato. Para decidir o pedido:',[
'é necessário demonstrar repercussão causal na equação contratual, não bastando a notícia da ocorrência do evento.',
'basta comprovar que o evento ocorreu no país, aplicando ao contrato o percentual de aumento divulgado na imprensa.',
'deve-se aguardar a data anual de reajuste, pois evento extraordinário é tratado pelo mesmo marco temporal do índice.',
'deve-se recompor pela margem de lucro pretendida na data do pedido, substituindo a relação originalmente pactuada.',
'é suficiente demonstrar aumento em produto semelhante, dispensando sua ligação com os encargos da execução.'
], 'A recomposição extraordinária depende dos pressupostos legais e de demonstração do desequilíbrio causado no contrato. A existência do evento não prova sua repercussão econômica específica. Não se confunde com reajuste anual nem garante margem nova escolhida pelo fornecedor.',[
'Percentual genérico de imprensa não demonstra o desequilíbrio específico.',
'Recomposição extraordinária e reajuste por índice têm pressupostos diferentes.',
'Protege-se a equação inicial, não rentabilidade redefinida no requerimento.',
'Produto semelhante sem ligação causal com o contrato não basta.'
]);
add(237,'Lei 14.133/2021, arts. 125 e 126','Alteração genérica; aplicar base de cálculo e limite específico de reforma de equipamento.',
'Contrato de reforma de equipamento tem valor inicial atualizado de R$ 200 mil. Pretende-se acréscimo unilateral de R$ 80 mil, tecnicamente justificado, sem transfiguração do objeto ou outra alteração. Quanto ao limite quantitativo do art. 125:',[
'o acréscimo corresponde a 40% e se situa no limite especial de 50% previsto para reforma de equipamento.',
'o acréscimo ultrapassa o limite porque o percentual de 50% alcança apenas reforma de edifício, não de equipamento.',
'o acréscimo corresponde a aproximadamente 28,6%, calculado sobre o valor resultante de R$ 280 mil.',
'o acréscimo exige anuência por superar 25%, pois o limite especial de reforma se aplica às supressões.',
'o acréscimo pode ser exigido até 50% da parcela ainda não executada, sem referência ao valor inicial atualizado.'
], 'A base do art. 125 é o valor inicial atualizado. R$ 80 mil representam 40% de R$ 200 mil. O limite de acréscimos em reforma de edifício ou equipamento é 50%; a hipótese fixa justificativa e ausência de transfiguração, sem dispensar as demais exigências do procedimento.',[
'A regra especial menciona expressamente edifício ou equipamento.',
'O valor após o acréscimo não é a base legal de cálculo.',
'O limite especial de 50% diz respeito aos acréscimos em reforma.',
'A base não é o saldo de execução, mas o valor inicial atualizado.'
]);
add(238,'Lei 14.133/2021, art. 96, § 1º','Garantia apenas finalidade; distinguir opção do contratado e modalidades legais.',
'Edital exige garantia de execução e limita a escolha à caução em dinheiro, embora a contratação não tenha particularidade que imponha seguro-garantia. O contratado pretende apresentar fiança bancária emitida na forma legal. À luz do art. 96:',[
'cabe ao contratado optar entre as modalidades legais, não sendo válida essa restrição sem amparo no regime aplicável.',
'cabe ao fiscal escolher a modalidade após a assinatura, pois exigir garantia transfere a ele a opção do contratado.',
'a fiança é admissível para habilitação, mas não pode ser usada como garantia de execução contratual.',
'o contratado deve depositar dinheiro e apresentar fiança cumulativamente para exercer a opção prevista em lei.',
'a escolha da modalidade depende de autorização dos demais licitantes, por afetar o resultado do julgamento.'
], 'O art. 96, § 1º, atribui ao contratado a opção entre modalidades legais de garantia. A hipótese afasta regime específico de seguro-garantia. A Administração pode exigir a garantia nas condições legais, mas não confundir essa exigência com escolha unilateral da modalidade.',[
'O fiscal acompanha a execução, mas não recebe por isso a opção legal do contratado.',
'Fiança bancária é modalidade prevista para garantia contratual.',
'Optar por uma modalidade não exige cumulação de caução e fiança.',
'Participantes do certame não são titulares dessa autorização.'
]);
add(239,'Lei 14.133/2021, art. 140, §§ 2º e 6º','Vício oculto genérico; especificar responsabilidade quinquenal de obra sem generalizar a serviços comuns.',
'Obra pública é recebida definitivamente. Três anos depois, defeito de execução comprovado compromete sua solidez; o contrato não prevê garantia maior que a legal. A construtora alega que o termo de recebimento encerrou a responsabilidade. Pelo art. 140:',[
'o recebimento não afasta a responsabilidade mínima quinquenal, nem o dever de corrigir os vícios identificados.',
'o recebimento inicia garantia de um ano, encerrada antes do defeito narrado, salvo cláusula contratual mais extensa.',
'o recebimento transfere à fiscalização o dever exclusivo de reparar, preservada apenas eventual responsabilidade penal da construtora.',
'o prazo de cinco anos abrange somente equipamentos incorporados, excluindo a solidez da obra recebida.',
'o dever de corrigir depende de recusa do recebimento provisório, pois a aceitação definitiva sana defeitos de execução.'
], 'Para obras, o art. 140, § 6º, prevê responsabilidade objetiva por prazo mínimo de cinco anos pela solidez, segurança e funcionalidade, incluindo materiais e serviços. O recebimento definitivo não exonera a contratada, que deve reparar, corrigir, reconstruir ou substituir no caso de vício.',[
'O prazo mínimo legal da hipótese não é de um ano.',
'Fiscalização e recebimento não transferem essa responsabilidade da construtora.',
'A lei abrange solidez, segurança e funcionalidade da obra.',
'A aceitação definitiva não convalida vícios nem extingue o dever legal.'
]);
add(240,'Lei 14.133/2021, art. 107','Prorrogação simplista; distinguir limite total decenal e duração de cada renovação.',
'Contrato de serviço contínuo, com previsão editalícia de prorrogações, completará nove anos de vigência. A autoridade atesta condições e preços vantajosos e propõe prorrogar por mais três anos, sem outro regime legal especial. No art. 107:',[
'a soma de doze anos excede a vigência máxima decenal, apesar da vantajosidade atestada.',
'a proposta é admissível porque cada prorrogação inferior a cinco anos reinicia a contagem do limite decenal.',
'a proposta é admissível porque a vantajosidade afasta o limite de duração previsto para serviços contínuos.',
'a proposta é inviável porque serviço contínuo admite apenas uma prorrogação, ainda que dentro dos dez anos.',
'a soma deve excluir a vigência inicial, computando-se no limite decenal apenas os períodos prorrogados.'
], 'O art. 107 permite prorrogações sucessivas de serviços e fornecimentos contínuos até a vigência máxima decenal, nas condições legais. Vantajosidade e previsão não eliminam o limite total. No caso, nove anos somados a três ultrapassam dez; isso não significa proibição de prorrogação menor admissível.',[
'Prorrogar não reinicia a contagem da duração total do contrato.',
'A vantajosidade é requisito, não autorização para superar o limite.',
'A lei admite prorrogações sucessivas, não apenas uma.',
'O limite se refere à vigência contratual total, incluindo o período inicial.'
]);
add(241,'Lei 14.133/2021, arts. 157 e 158','Defesa genérica; distinguir multa e rito de responsabilização para impedimento e inidoneidade.',
'Órgão federal com servidores estatutários pretende aplicar impedimento de licitar após infração contratual. Designa um único fiscal para decidir e concede cinco dias úteis para defesa. Pelo rito do art. 158, a correção necessária é:',[
'instaurar processo conduzido por comissão de ao menos dois servidores estáveis, com quinze dias úteis para defesa escrita e indicação de provas.',
'manter o fiscal como julgador único e ampliar a defesa para quinze dias corridos, pois estabilidade é requisito da autoridade superior.',
'designar dois servidores estáveis e manter cinco dias úteis, prazo próprio da defesa em impedimento de licitar.',
'conceder quinze dias úteis, dispensando comissão porque essa composição se limita à declaração de inidoneidade.',
'substituir a defesa prévia por recurso posterior de quinze dias úteis, preservando a decisão inicial do fiscal.'
], 'O art. 158 exige processo de responsabilização para impedimento e inidoneidade, conduzido por comissão de dois ou mais servidores estáveis no quadro indicado. O interessado dispõe de quinze dias úteis para defesa escrita e especificação de provas. Recurso posterior não substitui essas garantias.',[
'Erra tanto a condução colegiada quanto a contagem em dias úteis.',
'O prazo da defesa previsto no artigo é de quinze dias úteis.',
'O rito também abrange impedimento, não só inidoneidade.',
'A oportunidade recursal não substitui defesa e instrução prévias.'
]);
add(242,'Lei 14.133/2021, art. 156, § 1º, V','Dosimetria apenas identificava proporcionalidade; aplicar consideração de programa de integridade sem imunidade.',
'Em processo sancionador contratual, empresa comprova aperfeiçoamento de programa de integridade conforme orientações do controle. Pede que isso seja considerado na dosimetria e que a sanção seja afastada por esse motivo isolado. A lei determina:',[
'considerar a implantação ou o aperfeiçoamento do programa na aplicação da sanção, sem convertê-lo em imunidade à infração apurada.',
'considerar o programa apenas na habilitação, vedada sua apreciação na dosimetria de sanção por infração contratual.',
'afastar a sanção quando o programa for documentado, mesmo que a infração e seus demais pressupostos estejam comprovados.',
'considerar o programa apenas se já existia na proposta, excluindo aperfeiçoamentos posteriores examinados pelo processo.',
'trocar a motivação sobre gravidade e dano pela certificação do programa, que passa a definir a penalidade cabível.'
], 'O art. 156, § 1º, inclui implantação ou aperfeiçoamento de programa de integridade entre fatores de aplicação das sanções. O fator deve ser apreciado com natureza e gravidade, peculiaridades, circunstâncias e dano. Não elimina automaticamente a infração nem substitui a motivação da dosimetria.',[
'A lei o inclui expressamente entre os fatores da aplicação sancionatória.',
'Programa de integridade não é causa isolada de imunidade sancionatória.',
'O texto abrange aperfeiçoamento, não apenas programa anterior à proposta.',
'O programa não substitui os demais fatores legais nem a motivação.'
]);
add(243,'Lei 14.133/2021, art. 156, § 4º','Alcance e prazo antes não eram efetivamente cobrados; diferenciar impedimento e inidoneidade.',
'Após processo regular, secretaria estadual aplica impedimento de licitar e contratar por dois anos. Sem decisão adicional de inidoneidade, outra secretaria do mesmo Estado e um órgão de município distinto avaliam seus efeitos. O alcance legal dessa sanção:',[
'abrange a Administração direta e indireta do ente estadual sancionador, não se estendendo por esse título ao município.',
'limita-se à secretaria que aplicou a penalidade, permitindo contratação com outra secretaria do mesmo Estado.',
'abrange o Estado e seus municípios, porque o impedimento acompanha a extensão territorial estadual.',
'alcança os entes federativos em âmbito nacional, pois dois anos já autorizam efeitos próprios da inidoneidade.',
'abrange a administração direta estadual, excluindo as entidades indiretas por terem personalidade própria.'
], 'O impedimento tem prazo máximo de três anos e alcança a Administração direta e indireta do ente federativo que o aplicou. Não se restringe ao órgão nem se expande aos municípios situados no território estadual. A declaração de inidoneidade possui alcance e duração próprios.',[
'A sanção se refere ao ente federativo, não apenas à secretaria.',
'Municípios não integram a Administração do Estado sancionador.',
'Prazo de dois anos não converte impedimento em inidoneidade nacional.',
'O § 4º abrange expressamente a Administração indireta do ente.'
]);
add(244,'Lei 14.133/2021, art. 156, § 6º, I','Inidoneidade genérica; cobrar competência exclusiva e análise jurídica no Executivo autárquico.',
'No Executivo federal, autarquia instrui declaração de inidoneidade contra fornecedor. O agente de contratação pretende aplicá-la por delegação recebida do presidente, sem análise jurídica prévia. No regime do art. 156, § 6º:',[
'a aplicação exige análise jurídica e é competência exclusiva da autoridade máxima da autarquia, não suprida pela delegação narrada.',
'a delegação supre a competência e permite dispensar análise jurídica quando o agente participou da licitação.',
'a competência pertence exclusivamente ao ministro supervisor, ainda que a contratante seja autarquia com autoridade máxima própria.',
'a análise jurídica é necessária apenas depois do recurso, pois a decisão inicial cabe ao agente de contratação por delegação.',
'a competência da autoridade máxima se limita ao impedimento, ficando a inidoneidade com o fiscal do contrato.'
], 'A declaração de inidoneidade é precedida de análise jurídica. No Executivo, quando aplicada por autarquia ou fundação, compete exclusivamente à autoridade máxima da entidade. A regra não desloca a decisão ao ministro supervisor nem admite substituição por delegação ao agente de contratação.',[
'A exclusividade não é suprida pela delegação, nem experiência dispensa análise jurídica.',
'A lei reserva a decisão à autoridade máxima da entidade nesse caso.',
'A análise jurídica é requisito anterior à aplicação da sanção.',
'Inverte a competência especial estabelecida para inidoneidade.'
]);
add(245,'Lei 14.133/2021, arts. 166 a 168','Recurso sem prazos ou contraste; comparar vias de impedimento e inidoneidade.',
'Fornecedor recebe, em processos distintos, impedimento e declaração de inidoneidade. Pretende impugná-los administrativamente nos termos da Lei 14.133. A associação correta entre sanção, via e prazo de apresentação é:',[
'impedimento: recurso em quinze dias úteis; inidoneidade: pedido de reconsideração em quinze dias úteis, ambos com efeito suspensivo legal.',
'impedimento: recurso em três dias úteis; inidoneidade: reconsideração em quinze dias corridos, ambos sem efeito suspensivo legal.',
'impedimento: reconsideração em quinze dias úteis; inidoneidade: recurso em quinze dias úteis dirigido à autoridade superior.',
'impedimento: recurso em quinze dias úteis; inidoneidade: recurso em três dias úteis, com suspensão dependente de garantia financeira.',
'impedimento: recurso em cinco dias úteis; inidoneidade: reconsideração em vinte dias úteis, prazos contados da intimação.'
], 'O art. 166 prevê recurso de quinze dias úteis para advertência, multa e impedimento; o art. 167 prevê apenas reconsideração de quinze dias úteis para inidoneidade. O art. 168 atribui efeito suspensivo até decisão final. Prazos de reconsideração pela autoridade e de julgamento não são prazos de apresentação.',[
'Importa prazo do recurso licitatório e troca dias úteis por corridos.',
'Inverte as vias cabíveis às duas sanções.',
'Inidoneidade não segue esse recurso de três dias nem exige garantia para o efeito legal.',
'Confunde prazos de atuação da autoridade com os do interessado.'
]);
add(246,'Lei 13.460/2017, arts. 6º e 7º','Direito do usuário era definição evidente; aplicar dever de Carta de Serviços existente sem expandir rubrica histórica.',
'Órgão publica Carta de Serviços com nomes e endereços de atendimento, mas omite requisitos, documentos, etapas e previsão de prazo máximo. Sustenta que essas informações só devem ser prestadas depois de o cidadão protocolar o pedido. A avaliação adequada é:',[
'a Carta está incompleta, pois deve divulgar informações de acesso e compromissos de atendimento, inclusive requisitos, etapas e prazo máximo previsto.',
'a Carta cumpre sua finalidade com o endereço, ficando requisitos e etapas reservados ao processo individual já iniciado.',
'a Carta deve informar os documentos, mas a previsão de prazo máximo é matéria interna que não integra seu conteúdo.',
'a Carta pode omitir requisitos se a ouvidoria oferecer canal para reclamação posterior sobre o atendimento.',
'a Carta só precisa detalhar serviços tarifados, não alcançando atendimento administrativo gratuito ao cidadão.'
], 'A Carta de Serviços informa os serviços prestados, formas de acesso e compromissos com padrões de qualidade. A Lei 13.460 exige requisitos, documentos, etapas, previsão de prazo máximo e outros dados. Atendimento individual e ouvidoria não substituem a divulgação desses elementos.',[
'Endereço isolado não satisfaz o conteúdo mínimo da Carta.',
'A previsão de prazo máximo consta do conteúdo legal.',
'Canal de reclamação não substitui informação prévia de acesso.',
'A disciplina não se limita aos serviços remunerados por tarifa.'
]);
add(247,'Lei 8.987/1995, art. 6º, §§ 3º, II, e 4º','Continuidade sem exceções; aplicar restrição de dia para corte por inadimplemento.',
'Concessionária anuncia corte por inadimplemento do usuário para uma sexta-feira que não é feriado, após aviso e sem emergência técnica. Mesmo que atendidos os demais requisitos do corte, a data escolhida:',[
'não é admitida para iniciar essa interrupção, pois a lei veda o início na sexta-feira e nos demais dias que especifica.',
'é admitida porque o aviso prévio afasta a restrição de dia aplicável ao corte por inadimplemento.',
'é admitida desde que a sexta-feira não seja feriado, pois a restrição legal alcança apenas feriados e fins de semana.',
'só é vedada se o usuário quitar o débito no dia, porque a restrição de calendário depende de pagamento.',
'é vedada por exigir decisão judicial prévia, sendo a data da semana irrelevante para a disciplina legal.'
], 'O art. 6º permite interrupção por inadimplemento nas condições legais, mas o § 4º proíbe iniciá-la na sexta-feira, sábado, domingo, feriado ou dia anterior a feriado. Aviso e débito não afastam essa limitação. A hipótese não envolve interrupção emergencial por problema técnico.',[
'Aviso prévio não elimina a vedação específica de início na sexta-feira.',
'Sexta-feira está expressamente incluída, ainda que não seja feriado.',
'A restrição não depende de quitação no dia escolhido.',
'O ponto determinante aqui é a vedação legal de calendário, não ordem judicial prévia geral.'
]);
add(248,'Lei 8.987/1995, art. 11 e parágrafo único','Modicidade repetia conceito; examinar receita acessória e equação inicial.',
'Edital de concessão prevê exploração de publicidade como receita acessória para favorecer a modicidade tarifária. Na formação do equilíbrio inicial, a concessionária propõe desconsiderar essa receita e computá-la apenas como ganho externo à concessão. A proposta:',[
'contraria o dever de considerar as fontes de receita previstas no art. 11 na aferição do equilíbrio econômico-financeiro inicial.',
'está correta porque receita acessória prevista no edital é independente da equação inicial e da modicidade.',
'está correta se a publicidade não for paga pelo usuário, pois a equação inicial só considera receitas tarifárias.',
'só contraria a lei se a receita já tiver sido arrecadada antes da assinatura, quando passa a integrar a tarifa.',
'é incorreta porque a exploração de publicidade pelo concessionário é vedada, ainda que prevista no edital.'
], 'O poder concedente pode prever receitas alternativas, complementares, acessórias ou de projetos associados para favorecer a modicidade. As fontes previstas no art. 11 devem ser consideradas no equilíbrio inicial. Não é necessário que a receita venha diretamente do usuário nem que esteja já arrecadada.',[
'A previsão de receita acessória deve repercutir na equação inicial.',
'O rol de fontes consideradas não se limita à tarifa paga pelo usuário.',
'A lei não condiciona a consideração à arrecadação anterior à assinatura.',
'O art. 11 admite a exploração de fontes acessórias nas condições legais.'
]);
add(249,'Lei 8.987/1995, arts. 26 e 27','Delegação apenas definicional; separar subconcessão e transferência de concessão.',
'Concessionária pretende subconceder parte do serviço. Há previsão contratual e autorização expressa do poder concedente, mas ela afirma que pode escolher diretamente o subconcessionário, por já ter vencido a licitação original. Pelo art. 26:',[
'a outorga da subconcessão deve ser precedida de concorrência, não suprida pela seleção original da concessionária.',
'a autorização expressa permite escolha direta, pois a concorrência original cobre também a identidade do subconcessionário.',
'a previsão contratual dispensa autorização do concedente, bastando publicar o ajuste entre as empresas.',
'a subconcessão transfere a titularidade do serviço ao escolhido, afastando as obrigações nos limites subconcedidos.',
'a concorrência é substituída por comprovação de capacidade financeira, suficiente para formalizar a subconcessão.'
], 'A subconcessão é admitida nos termos do contrato e com autorização expressa do poder concedente. Sua outorga exige concorrência. O subconcessionário se sub-roga nos direitos e obrigações nos limites da subconcessão; não recebe titularidade estatal nem dispensa seleção por aptidão financeira.',[
'Autorização não substitui a concorrência própria da subconcessão.',
'Previsão contratual e autorização expressa são exigências distintas.',
'Transfere-se execução nos limites pactuados, não titularidade do serviço.',
'Capacidade financeira não substitui o procedimento de seleção exigido.'
]);
add(250,'Lei 8.987/1995, art. 6º, §§ 1º e 2º','Adequação era enumeração copiada no comando; avaliar atualidade tecnológica sem revisão de matérias externas.',
'Equipamentos de concessão permanecem operantes, mas laudo identifica necessidade de modernização para melhorar o serviço. A concessionária afirma que atualidade se limita a reparar falhas, sem abranger técnicas ou instalações. O conceito legal:',[
'abrange modernidade de técnicas, equipamentos e instalações, sua conservação e melhoria e expansão do serviço.',
'restringe-se à conservação física, pois modernização é incompatível com o conceito de serviço adequado.',
'abrange apenas aquisição inicial, encerrando o dever de atualização com o recebimento dos equipamentos.',
'exige substituir imediatamente equipamentos funcionais por cada lançamento comercial, sem avaliação do serviço.',
'aplica-se a obras novas, não integrando os requisitos de adequação da prestação já em funcionamento.'
], 'A atualidade integra a adequação do serviço e compreende modernidade de técnicas, equipamento e instalações, conservação, melhoria e expansão. Não se reduz a consertar avarias nem obriga adoção irrefletida de cada novidade comercial. A necessidade deve ser examinada no regime da prestação.',[
'Modernidade também compõe a atualidade, além de conservação.',
'O dever não se encerra com aquisição ou recebimento inicial.',
'O conceito não impõe substituição automática por cada lançamento.',
'A atualidade é requisito da prestação adequada, inclusive de serviço em operação.'
]);
add(256,'Lei 9.784/1999, art. 69','Comparação com a 36 afastou repetir Judiciário administrativo; aplicar subsidiariedade em processo federal com lei própria.',
'Processo administrativo federal específico possui lei própria que disciplina determinado prazo. A unidade pretende afastá-la pela regra geral da Lei 9.784, afirmando que esta substituiu os procedimentos especiais. Pelo art. 69, a orientação é:',[
'observar a lei própria do processo específico e aplicar a Lei 9.784 subsidiariamente, sem substituir a disciplina especial existente.',
'observar a Lei 9.784 em substituição à lei própria, pois a norma geral revoga os procedimentos administrativos específicos.',
'aplicar a lei específica apenas aos fatos anteriores a 1999, convertendo os processos posteriores ao regime geral integral.',
'escolher o prazo mais conveniente ao gestor entre as duas leis, porque subsidiariedade equivale a opção administrativa.',
'aplicar subsidiariamente apenas normas judiciais, pois a Lei 9.784 não pode integrar lacunas de processo administrativo específico.'
], 'O art. 69 preserva os processos administrativos específicos regidos por lei própria e atribui aplicação subsidiária aos preceitos da Lei 9.784. A integração não autoriza trocar regra especial existente por preferência administrativa nem significa revogação geral desses procedimentos.',[
'A lei expressamente conserva a regência própria dos processos específicos.',
'Não há essa substituição temporal geral após a entrada em vigor.',
'Subsidiariedade não confere escolha discricionária entre prazos legais.',
'A Lei 9.784 pode atuar subsidiariamente no processo específico.'
]);

add(264,'STF, Tema 532, RE 633.782','A nova comparação com a 161 exigiu testar condição ausente da tese, em vez de repetir sua admissão integral.',
'Sociedade de economia mista de capital majoritariamente público explora atividade econômica em concorrência com empresas privadas. Pretende receber por lei poder de polícia sobre seus concorrentes, invocando apenas a maioria estatal do capital e o Tema 532. A invocação:',[
'é insuficiente, pois a tese exige configuração de serviço público próprio estatal exclusivo e regime não concorrencial, não demonstrada no caso.',
'é suficiente porque maioria estatal e lei de delegação dispensam examinar a atividade e o regime concorrencial da entidade.',
'é insuficiente apenas por haver acionistas privados, pois o Tema 532 exige capital integralmente pertencente ao poder público.',
'é suficiente se os concorrentes forem notificados, pois a ciência deles supre os requisitos institucionais da tese.',
'é insuficiente apenas por ser sociedade anônima, forma societária que o Tema 532 exclui independentemente da atividade prestada.'
], 'O Tema 532 não toma maioria estatal como critério único. Exige entidade indireta nas condições de serviço público próprio do Estado prestado exclusivamente e regime não concorrencial. Atividade econômica concorrencial não se equipara a essa configuração. A tese também não exige capital integralmente público ou exclui sociedade anônima por sua forma.',[
'A lei e a maioria de capital não dispensam os demais requisitos da tese.',
'A tese fala em capital majoritariamente público, não integralmente público.',
'Ciência de concorrentes não substitui configuração institucional exigida.',
'A forma de sociedade anônima não é o fundamento impeditivo indicado na tese.'
]);

add(265,'Lei 9.873/1999, art. 1º, § 1º; poder de polícia federal','A comparação com a 160 identificou repetição da cautela versus multa; testar prescrição intercorrente da ação punitiva de polícia.',
'Procedimento punitivo de polícia de autarquia federal fica paralisado por quatro anos, pendente de julgamento, sem ato que afaste a paralisação ou causa impeditiva. Não se trata de infração funcional, tributária ou fato que constitua crime. Pelo art. 1º, § 1º, da Lei 9.873:',[
'incide a prescrição do procedimento paralisado por mais de três anos, cabendo arquivamento sem excluir apuração da responsabilidade funcional pela paralisação.',
'não incide prescrição porque o prazo de cinco anos da ação punitiva impede reconhecer a hipótese específica de paralisação trienal.',
'incide prescrição apenas depois de cinco anos de paralisação, contados da data em que o interessado pedir o arquivamento.',
'não incide prescrição porque a instauração conserva indefinidamente o procedimento enquanto não houver julgamento.',
'incide a prescrição e fica vedado apurar a conduta de quem deu causa à paralisação, por extensão do arquivamento.'
], 'A Lei 9.873 prevê prescrição em procedimento administrativo paralisado por mais de três anos, pendente de julgamento ou despacho. O arquivamento não afasta apuração de responsabilidade funcional pela paralisação. A hipótese delimita poder de polícia federal e afasta matérias excluídas ou regra penal diversa.',[
'A lei contém hipótese específica de prescrição pela paralisação superior a três anos.',
'O marco não é pedido do interessado nem o prazo de cinco anos de paralisação.',
'Instaurar processo não impede a prescrição intercorrente prevista.',
'A própria lei ressalva apuração da responsabilidade funcional pela paralisação.'
]);

add(268,'STF, Tema 485; CF, art. 5º, XXXV','A primeira redação repetia motivos falsos da 126; substituir pelo limite de revisão de critérios de banca e exceção de ilegalidade.',
'Candidato pede que o juiz substitua o critério técnico da banca por outro que considera melhor, sem demonstrar ilegalidade ou inconstitucionalidade. Em pedido distinto, aponta questão fora do conteúdo delimitado no edital. À luz do Tema 485, o Judiciário:',[
'não substitui a banca na preferência técnica, mas pode examinar a alegação de incompatibilidade com o edital como questão de legalidade.',
'deve adotar o critério técnico preferido pelo candidato, pois o controle de legalidade compreende reavaliar livremente a correção.',
'não pode apreciar nenhum dos pedidos, pois a competência da banca exclui o controle de legalidade sobre o conteúdo do edital.',
'deve reexaminar a prova inteira se houver alegação de matéria fora do edital, mesmo sem vínculo com as questões impugnadas.',
'só pode examinar o edital após autorização da banca, que define o alcance da jurisdição sobre o concurso.'
], 'O Tema 485 veda substituição da banca para reexaminar conteúdo e critérios de correção, ressalvadas ilegalidade ou inconstitucionalidade. Alegar incompatibilidade com o conteúdo programático permite exame de legalidade; não garante acolhimento nem autoriza substituir preferências técnicas ou revisar indiscriminadamente a prova.',[
'Controle de legalidade não equivale a livre recorreção por preferência do candidato.',
'A tese preserva controle de ilegalidade e de inconstitucionalidade.',
'A impugnação delimitada não autoriza revisão geral sem objeto demonstrado.',
'Banca não autoriza nem define a competência constitucional da jurisdição.'
]);

add(271,'CF, art. 37, § 6º; atuação do agente nessa qualidade','A primeira redação repetia dispensa de culpa da 7; aplicar vínculo funcional como requisito, sem uso de instrumento ou aparência estatal.',
'Servidor, fora do serviço, causa dano em discussão exclusivamente privada, sem exercer atribuições, usar meios públicos ou invocar autoridade funcional. A vítima pede responsabilização do ente apenas porque o causador ocupa cargo público. Nesses fatos delimitados:',[
'a condição de servidor não basta, pois falta ligação da conduta com atuação nessa qualidade para a imputação estatal pretendida.',
'o vínculo de cargo basta para responsabilizar o ente, mesmo que a conduta não tenha relação com atuação funcional.',
'a ausência de expediente é o único fator relevante, pois dano fora do horário dispensa examinar atuação funcional.',
'a responsabilidade estatal depende de a vítima pedir também demissão do servidor na mesma ação de indenização.',
'a condição de servidor converte a discussão privada em serviço público, independentemente do contexto demonstrado.'
], 'A responsabilidade do art. 37, § 6º, exige que o agente atue nessa qualidade. A hipótese exclui nexo funcional, instrumentos e invocação de autoridade, não usando só o relógio como critério. O cargo, isoladamente, não transfere ao ente a responsabilidade por conduta puramente privada.',[
'O vínculo funcional não torna estatal cada conduta privada do servidor.',
'Fora do horário pode haver atuação funcional; o caso exige analisar a qualidade da atuação.',
'Pedido de demissão não é requisito de imputação civil ao ente.',
'A natureza privada demonstrada não muda apenas pela ocupação de cargo.'
]);

add(275,'CF, art. 37, § 6º; Lei 8.987/1995, art. 25','Prestador repetia responsabilidade básica; aplicar terceirização sem alterar identidade do responsável.',
'Concessionária terceiriza manutenção de seus veículos. Falha do serviço, atribuída a trabalho da terceirizada, causa dano a passageiro durante o transporte concedido. Provados dano e nexo, a concessionária invoca o contrato privado para excluir sua responsabilidade perante o usuário. Essa cláusula:',[
'não afasta por si a responsabilidade da concessionária perante o usuário, sem prejuízo das relações de regresso cabíveis.',
'exonera a concessionária porque a terceirização transfere ao contratado sua posição de prestador do serviço público.',
'exige que a vítima obtenha antes condenação da terceirizada, como condição para demandar a concessionária.',
'converte a responsabilidade da concessionária em subjetiva, impondo à vítima provar culpa de seus administradores.',
'transfere a responsabilidade primária ao concedente, pois fiscalização estatal substitui o dever de execução da concessionária.'
], 'A concessionária responde pelos prejuízos ligados à execução do serviço, sem que fiscalização ou contratação de terceiros excluam essa responsabilidade. O ajuste privado regula relações internas e eventual regresso; não transfere automaticamente a posição jurídica perante o passageiro lesado.',[
'Terceirização não equivale à transferência da concessão.',
'Não há essa ordem necessária de condenações para o caso.',
'O contrato privado não altera o regime objetivo perante a vítima.',
'Fiscalização do concedente não substitui a responsabilidade da concessionária.'
]);
add(276,'CF, art. 37, II e V; Lei 8.112/1990, art. 3º','Cargo como rótulo; distinguir atribuição permanente e função de confiança no arranjo estatutário.',
'Autarquia federal possui cargo efetivo de analista criado por lei. A um de seus ocupantes atribui função de confiança de chefia, prevista na estrutura. Cessada a designação, sem outra mudança no vínculo, a consequência é:',[
'o servidor deixa a função de chefia, mas conserva o cargo efetivo de analista do qual é titular.',
'a dispensa da chefia extingue o cargo efetivo, pois cargo e função se fundem durante a designação.',
'o servidor deve prestar novo concurso para retornar às atribuições do cargo, porque a chefia suspende sua titularidade.',
'a função de confiança se converte em cargo efetivo de chefia pelo exercício continuado, independentemente de provimento próprio.',
'a designação transforma o vínculo estatutário em emprego público enquanto durar o exercício da chefia.'
], 'A função de confiança corresponde a atribuições de direção, chefia ou assessoramento exercidas por ocupante de cargo efetivo. A dispensa dessa função não extingue a titularidade do cargo, não cria provimento efetivo em chefia e não altera o regime jurídico pelo simples exercício.',[
'A dispensa da função não extingue por si o cargo de origem.',
'O servidor conserva a titularidade e não precisa de novo concurso por isso.',
'Exercício de função não produz efetivação em outro cargo.',
'Designação de chefia não converte o regime estatutário em celetista.'
]);
add(277,'CF, arts. 37, II, e 41; TST, Súmula 390, II','Emprego antes só identificação; separar concurso de estabilidade constitucional.',
'Trabalhador admitido por concurso em sociedade de economia mista, sob regime celetista, completa três anos. Sustenta que o concurso e o tempo lhe conferem, por si, a estabilidade do art. 41 reservada ao cargo efetivo. A tese:',[
'confunde exigência de concurso para emprego público com a estabilidade constitucional de servidor nomeado para cargo efetivo.',
'é correta porque o art. 41 alcança vínculos celetistas e estatutários indistintamente após três anos de exercício.',
'é correta se o capital votante for majoritariamente estatal, critério que transforma emprego em cargo efetivo.',
'é incorreta porque empregados de sociedade de economia mista são contratados sem a exigência constitucional de concurso.',
'é correta porque o contrato trabalhista se transforma em regime estatutário ao completar o prazo mencionado.'
], 'Concurso é exigência constitucional de ingresso tanto em cargo quanto em emprego, ressalvadas exceções. Isso não equipara os regimes. O art. 41 se refere a servidores nomeados para cargo de provimento efetivo; a hipótese celetista de sociedade de economia mista não se converte em cargo pelo decurso do tempo.',[
'O art. 41 não confere essa estabilidade ao vínculo celetista descrito.',
'Controle acionário não altera a natureza do vínculo por esse motivo.',
'A estatal está sujeita à exigência constitucional de concurso para empregos.',
'O transcurso de três anos não opera transformação de regime.'
]);
add(278,'CF, art. 37, V','A comparação com a 121 recomendou trocar requisito de ocupante pela natureza das atribuições da função.',
'Órgão reserva a servidores efetivos função de confiança cujas atribuições legais são exclusivamente execução rotineira de protocolo, sem direção, chefia ou assessoramento. A reserva a efetivos é invocada para validar o desenho. Quanto ao art. 37, V:',[
'a reserva de ocupantes não supre a inadequação das atribuições, pois a função de confiança tem destinação constitucional própria.',
'a reserva basta para validar a função, porque a Constituição disciplina os ocupantes e não a natureza das atribuições.',
'a função é válida se o protocolo exigir experiência, critério que converte atividade rotineira em assessoramento de confiança.',
'a atribuição pode ser mantida desde que se nomeie pessoa sem cargo efetivo, alterando o requisito pessoal em vez do objeto.',
'a função dispensa exame das tarefas se a gratificação for inferior à remuneração do cargo de origem do servidor.'
], 'O art. 37, V, vincula funções de confiança a direção, chefia e assessoramento, além de reservar seu exercício a servidores ocupantes de cargo efetivo. Cumprir o requisito pessoal não sana desenho com atribuições exclusivamente rotineiras. Experiência ou valor da gratificação não modificam a natureza demonstrada.',[
'O texto constitucional também delimita as atribuições dessas funções.',
'Experiência não transforma protocolo rotineiro em assessoramento.',
'A mudança proposta violaria ainda o requisito de ocupação de cargo efetivo.',
'Valor da gratificação não afasta o limite material de atribuições.'
]);

add(279,'CF, art. 37, XVI, c, e XVII','Acumulação genérica; testar extensão a emprego em estatal e exceção de saúde com horários compatíveis.',
'Farmacêutica ocupa cargo municipal privativo da profissão regulamentada e é aprovada para emprego também privativo de farmacêutico em empresa pública estadual. Há horários compatíveis. A comissão nega a acumulação apenas porque um vínculo é emprego de estatal. Essa razão:',[
'não procede: a proibição alcança empregos, mas a exceção constitucional para dois vínculos privativos de profissionais de saúde pode abranger a situação.',
'procede porque a exceção de saúde se limita a dois cargos estatutários pertencentes ao mesmo ente federativo.',
'não procede porque empregos de empresas públicas estão fora da proibição, sendo irrelevante verificar a exceção de saúde.',
'procede porque vínculos em entes diferentes não admitem acumulação mesmo com profissão regulamentada e horários compatíveis.',
'não procede porque o concurso para o segundo vínculo substitui a verificação das condições constitucionais da acumulação.'
], 'A Constituição admite dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas, havendo compatibilidade de horários e observados os demais requisitos. O inciso XVII estende a proibição às estatais, mas isso não elimina as exceções. Concurso não autoriza acumulação fora delas.',[
'A exceção inclui empregos e não exige o mesmo ente federativo.',
'Empregos de estatais também entram no regime constitucional de acumulação.',
'Diversidade de entes não é impedimento isolado à exceção descrita.',
'A aprovação não substitui a análise da acumulação constitucional.'
]);
add(280,'Lei 8.112/1990, arts. 125 e 126; STF, Súmula 18','Leitura comparada com a 8 motivou trocar negativa de autoria por absolvição de atipicidade com infração disciplinar residual.',
'Servidor federal é absolvido definitivamente porque a conduta comprovada não constitui o crime imputado, sem negativa do fato ou de autoria. A Administração apura infração disciplinar residual prevista no estatuto, com prova própria e defesa. A absolvição:',[
'não impede por esse fundamento a apuração da infração disciplinar residual, preservados seus pressupostos e garantias.',
'afasta a responsabilidade disciplinar porque atipicidade penal equivale à inexistência material do fato administrativo.',
'obriga a manter sanção disciplinar previamente aplicada, mesmo que o processo administrativo também careça de prova.',
'converte a apuração em ação judicial civil, impedindo o exercício do poder disciplinar administrativo.',
'autoriza a punição sem defesa, pois o processo penal já apreciou o acontecimento e substitui o procedimento estatutário.'
], 'Independência de instâncias permite examinar falta disciplinar residual quando a absolvição não nega fato ou autoria. Atipicidade penal não equivale à inexistência de infração funcional. A responsabilidade administrativa continua dependente de norma própria, prova e defesa; não é condenação automática.',[
'A ausência de tipo penal não apaga o fato nem elimina tipo disciplinar próprio.',
'A absolvição não supre deficiência probatória do processo administrativo.',
'A falta residual pode ser apurada administrativamente no regime estatutário.',
'Processo criminal não dispensa garantias do processo disciplinar.'
]);

add(281,'Lei 9.784/1999, art. 61; presunção relativa e efeito de recurso','A primeira redação repetia a 25 sobre prova contrária; testar presunção versus suspensão automática por recurso.',
'Destinatário de ato administrativo federal interpõe recurso. Não há regra especial suspensiva, e a autoridade não atribuiu esse efeito. Ele afirma que a impugnação extingue a presunção inicial do ato e suspende de imediato seus efeitos. Na regra do art. 61:',[
'a interposição, por si, não tem efeito suspensivo; a autoridade competente pode atribuí-lo nas condições legais.',
'a impugnação retira a eficácia inicial porque a presunção só existe enquanto o interessado não apresentar recurso.',
'o recurso mantém a eficácia apenas se a autoridade publicar novo ato confirmatório dentro do prazo de defesa.',
'a presunção impede a autoridade de suspender efeitos, ainda que haja justo receio de prejuízo de difícil reparação.',
'o recurso converte o ato em proposta sem efeito, dependendo de concordância posterior do recorrente para produzir obrigações.'
], 'Em regra, recurso administrativo não tem efeito suspensivo, salvo disposição legal. Havendo justo receio de prejuízo de difícil ou incerta reparação, a autoridade recorrida ou imediatamente superior pode atribuí-lo de ofício ou a pedido. Presunção relativa não significa suspensão automática nem impossibilidade de cautela.',[
'Questionar o ato não elimina automaticamente seus efeitos.',
'A lei não exige esse novo ato confirmatório para manter a regra geral.',
'A autoridade pode atribuir efeito suspensivo na situação legal.',
'Impugnação não transforma ato unilateral em proposta dependente de aceite.'
]);

add(282,'Atos administrativos: imperatividade; distinção de atos enunciativos','Comparação com a 130 exigiu abandonar a definição repetida; aplicar ausência de imperatividade em certidão enunciativa.',
'Órgão expede certidão que apenas atesta tempo de serviço existente em seus registros, sem impor obrigação ou restrição nova ao interessado. Parecer afirma que, por ser administrativo, esse ato necessariamente ordena conduta unilateral. A conclusão:',[
'generaliza a imperatividade, atributo que não caracteriza a certidão meramente enunciativa descrita.',
'está correta porque certidão é ordem administrativa de prestação de serviço pelo destinatário.',
'é incorreta porque a ausência de imperatividade transforma a certidão em contrato de direito privado.',
'está correta porque a existência de assinatura competente equivale à imposição de uma obrigação nova.',
'é incorreta porque atos sem imperatividade não podem ser emitidos por órgãos integrantes da Administração.'
], 'Nem todo ato administrativo impõe obrigação unilateral. Certidão meramente enunciativa atesta informação; não ganha imperatividade apenas por origem pública, assinatura ou competência do emissor. A ausência do atributo não altera por si sua natureza nem impede a prática administrativa regular.',[
'Atestar tempo registrado não é ordenar prestação ao destinatário.',
'A ausência do atributo não cria relação contratual privada.',
'Assinatura e competência não equivalem à constituição de obrigação.',
'A Administração também pratica atos enunciativos e negociais sem esse atributo.'
]);

add(283,'Lei 14.133/2021, art. 71, §§ 1º e 3º','A primeira redação repetia a 171 sobre interpretação; aplicar anulação licitatória, aproveitamento e manifestação prévia.',
'No encerramento de licitação, autoridade identifica ilegalidade insanável em ato de uma fase. Propõe anular, indicar expressamente o ato viciado e tornar sem efeito os subsequentes que dele dependam. Não há situação excepcional que afaste a manifestação prévia dos interessados. O procedimento:',[
'deve assegurar manifestação prévia e delimitar a invalidação segundo a dependência dos atos atingidos.',
'deve prescindir de manifestação porque anulação por ilegalidade não se submete ao contraditório previsto para esse encerramento.',
'deve atingir os atos anteriores e posteriores sem exame de dependência, pois o vício se comunica ao processo inteiro.',
'deve ser substituído por revogação, pois só o Judiciário pode anular licitação por ilegalidade insanável.',
'deve manter os atos dependentes porque sua prática posterior torna sanado o vício da fase antecedente.'
], 'O art. 71 exige indicar atos com vícios insanáveis, tornando sem efeito os subsequentes que deles dependam. Na anulação e na revogação, assegura manifestação prévia dos interessados. O comando afasta circunstância excepcional; não autoriza invalidação indiscriminada nem troca de ilegalidade por mérito.',[
'A manifestação prévia também está prevista para anulação.',
'O alcance deve considerar quais atos dependem do viciado.',
'A autoridade administrativa pode anular nas condições legais.',
'A prática de atos dependentes não sana vício insanável anterior.'
]);

add(284,'Lei 9.784/1999, art. 53; limites da revogação de atos vinculados','Revogação repetia conceito já trabalhado; aplicar ausência de mérito em ato vinculado.',
'Certidão é expedida com todos os pressupostos legais, reproduzindo fielmente os registros. A autoridade pretende revogá-la porque passou a considerar inconveniente disponibilizar aquela informação, sem sigilo legal ou alteração dos fatos. A revogação por mérito:',[
'não se ajusta ao ato vinculado descrito, cuja emissão regular não comporta essa retirada por conveniência.',
'é cabível porque a autotutela acrescenta juízo de oportunidade a atos vinculados depois de sua emissão.',
'é cabível se o gestor preservar uma cópia interna, substituindo o direito à certidão por acesso ao arquivo.',
'deve ser chamada de anulação, pois inconveniência posterior revela inexatidão dos registros certificados.',
'depende da concordância de outro órgão, que transforma a certidão vinculada em ato discricionário.'
], 'A revogação pressupõe espaço legítimo de mérito administrativo. Certidão vinculada, fiel aos registros e legalmente devida, não pode ser retirada pela simples preferência narrada. Ausência de sigilo e de alteração fática afasta justificativas distintas; inconveniência não equivale a ilegalidade originária.',[
'Autotutela não cria discricionariedade onde a lei vincula a atuação.',
'Guardar cópia não legitima a retirada indevida da certidão.',
'A mudança de preferência não demonstra inexatidão dos registros.',
'Concordância interorgânica não altera a natureza vinculada do ato.'
]);
add(285,'Lei 9.784/1999, arts. 13, III, e 55','Convalidação repetia vício sanável; testar competência exclusiva como limite ao saneamento.',
'Lei reserva exclusivamente ao dirigente máximo uma decisão. Subordinado a pratica sem atribuição, e o órgão pretende convalidá-la apenas pela ratificação do superior, alegando ausência de prejuízo. Mantida a exclusividade legal, o defeito:',[
'não se torna sanável só pela ausência de prejuízo, pois o ato foi praticado em matéria de competência exclusiva.',
'pode ser convalidado porque ausência de prejuízo converte competência exclusiva em competência delegável.',
'pode ser convalidado desde que a ratificação receba o nome de homologação, sem nova decisão própria do competente.',
'fica sanado pelo decurso do prazo recursal, pois exclusividade é requisito disponível à autoridade superior.',
'fica sanado se o subordinado tiver capacidade técnica, que equivale à investidura na competência reservada.'
], 'A convalidação alcança defeitos sanáveis. Vício de competência exclusiva não é equiparável ao exercício por agente diverso de competência delegável. A ausência de prejuízo é insuficiente para sanar defeito insanável; isso não impede examinar nova decisão válida pelo competente, com seus próprios pressupostos.',[
'A ausência de prejuízo não altera a reserva legal exclusiva.',
'Mudar o nome da ratificação não sana o vício apontado.',
'Prazo recursal não torna disponível a competência exclusiva.',
'Qualificação técnica não equivale à competência jurídica exigida.'
]);
add(286,'CF, arts. 37, XIX, e 84, VI, a; paralelismo de formas','A redação preliminar repetia a criação da 10; testar extinção de entidade versus competência de organização por decreto.',
'Autarquia federal criada por lei específica possui poucos servidores e baixo custo. Propõe-se extinguir a pessoa jurídica por decreto presidencial, invocando competência de organização administrativa sem aumento de despesa. Nessa hipótese:',[
'a competência de organização por decreto não substitui a lei necessária à extinção da autarquia criada por lei.',
'o baixo custo autoriza extinguir a entidade por decreto, pois a reserva legal cessa quando não há aumento de despesa.',
'o decreto pode extinguir a autarquia se seus cargos estiverem vagos, aplicando à pessoa jurídica a regra de extinção de cargos vagos.',
'a lei de criação se torna mera autorização depois de instalada a entidade, permitindo sua retirada por decreto.',
'a competência presidencial permite extinguir a pessoa jurídica desde que sua finalidade seja mantida em outro órgão.'
], 'A extinção da entidade criada por lei exige atuação legislativa, observada a reserva e o paralelismo de formas. A competência do art. 84, VI, para organização por decreto não autoriza eliminar a autarquia. Baixo custo, cargos vagos ou redistribuição das atribuições não substituem a lei.',[
'A ausência de aumento de despesa não afasta a reserva de lei sobre a entidade.',
'A regra de cargos vagos não equivale a autorização para extinguir pessoas jurídicas.',
'A instalação não muda retroativamente a natureza da lei de criação.',
'Manter a finalidade em outro órgão não supre o instrumento legal necessário.'
]);

add(287,'Lei 14.133/2021, art. 1º, § 1º; Lei 13.303/2016','A redação preliminar repetia composição de capital da 11; aplicar regime jurídico de contratação da empresa pública.',
'Empresa pública federal exploradora de atividade econômica prepara compra ordinária de insumos. Parecer sustenta que o capital integralmente público basta para submetê-la à Lei 14.133 como regime geral, em vez da disciplina das estatais. O enquadramento:',[
'ignora a exclusão expressa de empresas públicas e sociedades de economia mista do âmbito geral da Lei 14.133, ressalvada a hipótese legal específica.',
'está correto porque capital integralmente público torna a empresa parte da Administração direta para fins de licitação.',
'está correto se a compra não envolver obra, pois a Lei 13.303 se restringe aos contratos de engenharia da estatal.',
'ignora que empresas públicas exploradoras de atividade econômica não se submetem a regime legal de licitação.',
'está correto porque a Lei 14.133 revogou o regime das estatais para compras iniciadas depois de sua entrada em vigor.'
], 'A Lei 14.133 exclui empresas públicas, sociedades de economia mista e subsidiárias, regidas pela Lei 13.303, ressalvado seu art. 178. Capital público não as converte em órgãos da administração direta. A compra ordinária de insumos da hipótese deve ser enquadrada no regime próprio aplicável às estatais.',[
'Personalidade e posição na administração indireta não mudam pelo capital público.',
'A disciplina da Lei 13.303 não se limita a engenharia.',
'A exploração econômica não elimina a disciplina legal das contratações.',
'A Lei 14.133 não revogou genericamente a Lei 13.303.'
]);

add(288,'Lei 13.303/2016, art. 4º','Sociedade mista só definição; distinguir capital total e ações votantes.',
'Sociedade anônima autorizada por lei possui 40% do capital total em mãos do Estado, que detém 60% das ações com direito a voto. Os demais investidores são privados. Mantidos os outros requisitos, a participação total inferior à metade:',[
'não afasta por si a natureza de sociedade de economia mista, pois o critério legal considera a maioria das ações com direito a voto.',
'afasta essa natureza porque o Estado deve deter mais da metade do capital total, ainda que controle as ações votantes.',
'converte a entidade em empresa pública, pois a maioria votante pública equivale à exclusividade de capital estatal.',
'torna a entidade órgão da administração direta, pois participação privada minoritária no voto elimina sua personalidade.',
'impõe substituir a sociedade anônima por sociedade limitada para conservar o controle público com 40% do capital.'
], 'A sociedade de economia mista é pessoa jurídica de direito privado sob forma de sociedade anônima, com maioria das ações com direito a voto pertencente ao ente ou entidade legalmente indicada. O capital total e o votante não são critérios intercambiáveis. Capital privado afasta a exclusividade própria da empresa pública.',[
'O critério legal de controle é a maioria das ações com voto.',
'Maioria de votos não significa capital exclusivamente público.',
'A composição acionária não elimina a personalidade da sociedade.',
'A forma exigida para sociedade de economia mista é a sociedade anônima.'
]);
add(289,'Lei 9.784/1999, art. 50, § 3º','Leitura comparada com a 16 recomendou abandonar personalidade do órgão; trabalhar forma da decisão colegiada.',
'Colegiado administrativo federal decide pedido de sua competência por deliberação oral. A ata registra apenas o resultado dos votos, sem razões; a presidência sustenta que a natureza colegiada dispensa documentar a motivação. Pelo art. 50, § 3º:',[
'a motivação da decisão colegiada ou oral deve constar da ata ou de termo escrito, não bastando registrar o placar.',
'o resultado dos votos substitui os fundamentos, pois motivação escrita se exige apenas de autoridade singular.',
'a motivação só será documentada se houver unanimidade, pois divergência de votos impede razão institucional.',
'a forma oral exige que o interessado grave a sessão e assuma o dever de reconstruir a fundamentação do colegiado.',
'a competência colegiada torna desnecessário motivar decisão sobre pedido individual, desde que haja quórum de votação.'
], 'A Lei 9.784 prevê que a motivação de decisões de colegiados e comissões, ou de decisões orais, conste de ata ou termo escrito. Registrar votação não equivale a registrar razões. Competência, quórum ou diversidade de votos não afastam o dever de permitir compreensão e controle da decisão.',[
'A origem colegiada não substitui a fundamentação por simples contagem.',
'Não há essa condição de unanimidade para documentar motivos.',
'O dever é administrativo, não encargo de gravação imposto ao interessado.',
'Quórum válido não dispensa motivação quando exigida.'
]);

add(290,'Organização administrativa: concentração e desconcentração','A redação preliminar repetia diretorias autárquicas da 13; aplicar movimento inverso de concentração interna.',
'Dentro da mesma pessoa jurídica, norma válida extingue competências de diretorias regionais e reúne sua execução em unidade central já existente. Não há transferência entre entidades nem criação de pessoa jurídica. Considerando o sentido da reorganização:',[
'ocorre concentração administrativa, movimento inverso à repartição interna característica da desconcentração.',
'ocorre descentralização por outorga, pois reunir competências pressupõe criar entidade distinta da anterior.',
'ocorre desconcentração porque o número de unidades competentes diminui dentro da mesma pessoa jurídica.',
'ocorre delegação de serviço a particular, pois a unidade central passa a executar atribuições antes regionais.',
'ocorre centralização política, porque a reunião interna de atribuições altera a autonomia constitucional dos entes.'
], 'Desconcentrar reparte competências internamente; concentrar reúne atribuições antes distribuídas. O caso fixa o movimento de reunião dentro da mesma pessoa jurídica, sem deslocamento a outra entidade ou particular. Isso não se confunde com centralização política nem implica mudança de autonomia federativa.',[
'A hipótese afasta criação ou participação de outra pessoa jurídica.',
'Reduzir a distribuição por reunião é concentração, não desconcentração.',
'Unidade interna central não se torna particular delegado.',
'A reorganização não altera a repartição constitucional federativa.'
]);

add(291,'Lei 8.429/1992, arts. 1º, §§ 2º e 3º, e 17-C, I','Dolo antes apenas contraposto à ilegalidade; distinguir voluntariedade do ato e finalidade ilícita tipificada.',
'Em ação de improbidade, a acusação comprova que o gestor assinou conscientemente o ato ilegal, mas sustenta que esse fato dispensa demonstrar vontade de alcançar o resultado ilícito tipificado. A prova da simples voluntariedade:',[
'não basta para o dolo exigido, devendo ser demonstrada vontade livre e consciente de alcançar o resultado ilícito tipificado.',
'basta se a ilegalidade estiver documentada, pois a consciência da assinatura equivale ao dolo do tipo imputado.',
'basta quando o gestor ocupa cargo de direção, cuja posição substitui a demonstração do elemento subjetivo.',
'dispensa a tipicidade se a decisão causar controvérsia pública, cabendo ao réu provar que o resultado não foi ilícito.',
'basta para improbidade, ficando a finalidade ilícita reservada à responsabilização criminal por fato semelhante.'
], 'A LIA distingue voluntariedade e dolo: exige vontade livre e consciente de alcançar resultado ilícito tipificado, não bastando exercer a função ou praticar voluntariamente o ato. A fundamentação deve demonstrar os elementos do tipo, que não se presumem da assinatura, posição funcional ou repercussão.',[
'Consciência de assinar não prova por si a finalidade ilícita tipificada.',
'Posição hierárquica não substitui prova do elemento subjetivo.',
'Repercussão não elimina tipicidade nem autoriza a presunção proposta.',
'O requisito subjetivo integra a própria improbidade, não só a esfera penal.'
]);
add(292,'Lei 8.429/1992, art. 9º, caput e VIII','Comparação com a 202 afastou repetir ausência de dano; testar consultoria privada para interessado em atribuição funcional.',
'Agente em atividade recebe vantagem patrimonial indevida para prestar consultoria a empresa cujo interesse pode ser amparado por decisão de sua atribuição pública. O vínculo funcional, a vantagem e o dolo estão provados. A defesa sustenta que só haveria art. 9º depois de uma decisão efetiva favorável à empresa. A tese:',[
'desconsidera a hipótese de consultoria a interessado suscetível de ser atingido ou amparado pelas atribuições, sem exigir a decisão favorável já consumada.',
'está correta porque a consultoria remunerada só se torna funcionalmente indevida depois de decisão formal que beneficie o contratante.',
'está correta se a consultoria for contratada fora do expediente, pois o horário elimina o vínculo com a função pública.',
'desconsidera que a consultoria cria improbidade objetiva, dispensando o dolo e a vantagem indevida que a hipótese descreve.',
'está correta se a empresa chamar o ajuste de assessoramento, modalidade não abrangida pelo inciso VIII.'
], 'O art. 9º, VIII, contempla emprego, comissão, consultoria ou assessoramento para pessoa com interesse suscetível de ser atingido ou amparado por atribuições do agente durante a atividade. O caso prova os elementos do caput e não exige aguardar uma decisão favorável consumada. Horário ou nome contratual não elimina a situação.',[
'O texto alcança interesse suscetível de ser afetado pelas atribuições.',
'Atividade fora do expediente não afasta o nexo funcional demonstrado.',
'Não se dispensa o elemento subjetivo exigido pela LIA.',
'O inciso VIII também menciona expressamente assessoramento.'
]);

add(293,'Lei 8.429/1992, art. 10, caput e I','Lesão ao erário antes nominal; diferenciar proveito pessoal do agente e favorecimento patrimonial a terceiro.',
'Gestor, com dolo demonstrado, libera verba pública para incorporação indevida ao patrimônio de empresa, causando perda efetiva comprovada. Não recebe vantagem pessoal. A defesa afirma que isso exclui improbidade por dano ao erário. A tese:',[
'não procede, pois a lesão dolosa efetiva ao erário pode ocorrer em benefício de terceiro sem enriquecimento pessoal do gestor.',
'procede, pois o art. 10 exige acréscimo patrimonial do agente além da perda efetiva suportada pelo poder público.',
'não procede porque a responsabilidade do art. 10 é objetiva quando uma empresa recebe os recursos desviados.',
'procede se a empresa for privada, pois incorporação a patrimônio particular só se examina como enriquecimento do servidor.',
'não procede porque benefício a terceiro dispensa identificar a conduta e o nexo entre a liberação e a perda.'
], 'O art. 10 alcança conduta dolosa causadora de perda patrimonial efetiva, incluindo facilitação de incorporação indevida ao patrimônio particular. Não exige proveito pessoal do gestor. Também não elimina prova do dolo, da conduta causal e do dano pelo simples recebimento por terceiro.',[
'Proveito pessoal não é elemento geral do art. 10.',
'A hipótese exige dolo; benefício empresarial não cria responsabilidade objetiva.',
'Patrimônio de empresa privada pode ser destino da incorporação indevida.',
'Benefício a terceiro não dispensa conduta causal e perda comprovada.'
]);
add(294,'Lei 8.429/1992, art. 20, caput e §§ 1º e 2º','Ação sancionatória apenas distinguia via judicial; separar afastamento cautelar e perda definitiva da função.',
'Em ação de improbidade, o juiz determina afastamento temporário do agente, necessário à instrução, sem prejuízo da remuneração e dentro do prazo legal. A defesa invoca a regra de que perda da função só se efetiva com trânsito em julgado. Na hipótese:',[
'o afastamento cautelar não equivale à sanção de perda da função, devendo observar seus próprios pressupostos e limites.',
'a cautela antecipa a perda definitiva e, por isso, exige suspender também os direitos políticos do agente.',
'a medida deve ser convertida em perda da função para ter fundamento, pois a LIA não prevê afastamento para instrução.',
'a remuneração deve ser cortada durante a cautela, como requisito de validade do afastamento anterior à condenação.',
'a decisão cautelar dispensa demonstrar necessidade quando a ação já tiver sido recebida pelo juízo competente.'
], 'O art. 20 distingue efetivação de perda da função e suspensão de direitos políticos, dependentes do trânsito, e afastamento cautelar judicial sem prejuízo remuneratório. A medida deve atender à necessidade legal e ao prazo próprio; recebimento da ação não substitui esses requisitos.',[
'Cautela não produz antecipação automática das sanções pessoais definitivas.',
'A lei prevê afastamento necessário à instrução ou à prevenção indicada.',
'A cautela descrita preserva a remuneração nos termos da lei.',
'Necessidade concreta não se presume apenas do recebimento da ação.'
]);
add(295,'Lei 8.429/1992, art. 17-C, V','Precisão normativa: substituir solidariedade com remissão à ADI por regra de dosimetria sobre sanções anteriores pelo mesmo fato.',
'Ao fixar sanção em ação de improbidade, o juiz verifica penalidade já aplicada ao agente pelo mesmo fato em outra apuração. Afirma que a independência de instâncias autoriza ignorar essa dosimetria anterior. No art. 17-C, V:',[
'deve considerar a dosimetria das sanções relativas ao mesmo fato já aplicadas, sem presumir por isso extinção automática da pretensão.',
'deve ignorar a sanção anterior porque cumulação de responsabilidades impede examinar penalidades de outra apuração.',
'deve extinguir a ação pelo simples registro de penalidade prévia, sem analisar o regime e os pressupostos da imputação.',
'deve substituir sua fundamentação pela decisão anterior, que vincula integralmente a sanção de improbidade.',
'deve aplicar diferença aritmética entre máximos abstratos, dispensando individualização da gravidade e das circunstâncias.'
], 'O art. 17-C, V, exige considerar, na aplicação das sanções, a dosimetria das relativas ao mesmo fato já aplicadas ao agente. Isso não produz extinção automática da ação, vinculação integral à decisão anterior ou fórmula aritmética universal. A individualização continua necessária.',[
'A independência não afasta o comando legal de consideração.',
'Penalidade prévia não extingue por si a pretensão de improbidade.',
'Considerar a dosimetria não é substituir a fundamentação própria.',
'A lei não estabelece a fórmula automática sugerida.'
]);

add(296,'Lei 14.133/2021, art. 169, caput e § 3º, I','Governança só rótulo; aplicar tratamento preventivo de impropriedade formal sem converter achado em pena.',
'Controle de contratação identifica impropriedade formal sem dano e sem indício de infração sancionável no caso. Propõe saneamento e medida para evitar repetição. A chefia exige substituir essa resposta por punição automática do responsável. No art. 169:',[
'o saneamento e o aperfeiçoamento dos controles preventivos são pertinentes, sem dispensar apuração se surgirem indícios de responsabilidade.',
'o achado formal exige sanção imediata, pois a atividade de controle preventivo só começa depois da punição.',
'a inexistência de dano determina encerrar o registro e impede recomendar aperfeiçoamento de controles internos.',
'o saneamento depende de ação judicial, pois as linhas de defesa não podem corrigir impropriedades durante a contratação.',
'a correção formal dispensa capacitação e ajuste dos fluxos, porque o controle deve limitar-se ao processo examinado.'
], 'O art. 169 exige práticas permanentes de risco e controle preventivo. Diante de simples impropriedade formal, prevê saneamento e mitigação do risco de recorrência, preferencialmente com aperfeiçoamento de controles e capacitação. Não há punição automática nem vedação de apurar responsabilidade quando presentes indícios.',[
'Prevenção e saneamento não dependem de prévia punição.',
'Ausência de dano não elimina o dever de aperfeiçoar o controle.',
'O saneamento administrativo não exige ação judicial como regra.',
'Evitar recorrência inclui fluxos, capacitação e melhoria de controles.'
]);
add(297,'Lei 12.527/2011, art. 24, § 1º, III','Comparação com a 4 afastou repetir acesso parcial; aplicar marco inicial do prazo máximo de informação reservada.',
'Informação produzida em 10 de janeiro de 2022 é classificada como reservada em 2025. A decisão fixa sigilo até janeiro de 2030, contando cinco anos da classificação. Não incide outro fundamento autônomo de proteção. Pelo art. 24:',[
'o prazo máximo de cinco anos conta da produção, de modo que a classificação posterior não autoriza prorrogá-lo até 2030.',
'o prazo conta da classificação, permitindo cinco anos integrais a partir de 2025 mesmo para documento produzido antes.',
'o prazo máximo da categoria reservada é quinze anos, tornando válida a decisão independentemente do marco de produção.',
'o prazo se inicia no primeiro pedido de acesso, permanecendo indefinido enquanto ninguém requerer o documento.',
'o prazo só conta depois do término do programa público a que o documento se refere, não da produção ou classificação.'
], 'A LAI estabelece prazos máximos contados da produção: cinco anos para reservada, quinze para secreta e vinte e cinco para ultrassecreta. Classificar posteriormente não reinicia o prazo. No caso, o teto da categoria se alcança em janeiro de 2027, afastado outro fundamento autônomo de proteção.',[
'O marco legal é a produção da informação, não a classificação posterior.',
'Quinze anos correspondem à categoria secreta, não reservada.',
'Pedido de acesso não determina o início desse prazo legal.',
'Término do programa não é o marco inicial previsto no artigo.'
]);

add(298,'Lei 9.784/1999, arts. 11 a 13, I','Comparação com a 124 afastou repetir remoção punitiva; aplicar limite material de delegação de atos normativos.',
'Órgão federal com competência para editar atos normativos pretende delegar essa edição a unidade subordinada por ato publicado, invocando especialização técnica e ganho de eficiência. Não há lei especial que afaste a Lei 9.784. Quanto ao objeto proposto:',[
'a edição de atos de caráter normativo não pode ser delegada pelo regime geral, ainda que haja hierarquia, motivação e publicação.',
'a subordinação permite delegar essa edição porque a vedação de delegação alcança apenas decisão de recurso administrativo.',
'a publicação supre a restrição material, transformando competência normativa em atribuição delegável da unidade.',
'a especialização técnica autoriza a delegação se a unidade usar a assinatura do órgão original sem assumir formalmente a decisão.',
'a eficiência permite delegar a edição normativa desde que o destinatário não seja órgão externo à mesma pessoa jurídica.'
], 'A Lei 9.784 admite delegações em hipóteses próprias, mas o art. 13 veda delegar edição de atos normativos, decisão de recursos e matérias de competência exclusiva. Hierarquia, conveniência técnica e publicação não removem essa proibição material. Apoio técnico é distinto de delegação da edição.',[
'A vedação legal inclui atos normativos, além dos recursos.',
'Publicidade é requisito que não altera a matéria indelegável.',
'Assinatura em nome alheio não sana a transferência vedada da decisão.',
'Inserção na mesma pessoa jurídica não afasta o art. 13.'
]);

add(299,'LINDB, art. 21 e parágrafo único','Leitura comparada com a 176 exigiu trocar divergência de parecer por consequências da invalidação.',
'Decisão administrativa invalida ajuste e se limita a declarar a nulidade em nome da legalidade. A execução já produziu efeitos, e há condições concretas de regularização proporcional a examinar. No art. 21 da LINDB, a fundamentação deve:',[
'indicar expressamente consequências jurídicas e administrativas e, quando cabível, condições de regularização proporcionais e equânimes.',
'limitar-se à identificação do vício, pois consequências administrativas pertencem exclusivamente à fase posterior de execução.',
'preservar o ajuste apesar do vício, pois considerar consequências impede a invalidação de relação que já produziu efeitos.',
'transferir ao interessado a definição das consequências, dispensando a autoridade de tratá-las na decisão de invalidação.',
'substituir a análise jurídica por cálculo de custos, tornando válida a alternativa financeiramente mais barata.'
], 'O art. 21 exige que a decisão de invalidação indique expressamente suas consequências jurídicas e administrativas. O parágrafo único trata de condições de regularização, quando cabíveis, sem ônus anormais ou excessivos nas circunstâncias. A norma qualifica a decisão; não imuniza o vício nem reduz legalidade a custo.',[
'A lei exige indicar consequências na própria decisão.',
'Consideração de efeitos não é proibição geral de invalidar.',
'A autoridade não pode delegar ao interessado seu dever de fundamentar.',
'Consequências econômicas não substituem o exame jurídico de validade.'
]);

add(300,'Lei 9.784/1999, arts. 18, I, e 19','Conflito apenas rótulo; aplicar interesse indireto e dever de comunicar sem necessidade de impugnação.',
'Integrante de comissão de processo federal possui interesse econômico indireto no resultado. Ainda não foi arguido por interessado e propõe votar, alegando que só interesse direto gera impedimento. Pelos arts. 18 e 19:',[
'deve comunicar o impedimento à autoridade competente e abster-se de atuar, pois a lei também alcança interesse indireto.',
'pode atuar até ser impugnado, pois o impedimento depende de iniciativa de parte com demonstração de dano consumado.',
'pode votar se registrar o interesse em ata, pois a transparência substitui o dever de abstenção do impedido.',
'deve apenas aguardar decisão final da comissão, pois interesse indireto só gera impedimento na fase recursal.',
'pode atuar se renunciar à remuneração pela comissão, eliminando o interesse indireto no resultado material do processo.'
], 'Interesse direto ou indireto na matéria é causa de impedimento. Quem incorre na situação deve comunicá-la à autoridade competente e abster-se de atuar. Não é preciso aguardar impugnação; registro em ata, estágio processual e remuneração da comissão não eliminam o interesse econômico descrito.',[
'O dever de comunicar e abster-se existe sem provocação de parte.',
'Transparência não substitui afastamento exigido por impedimento.',
'A causa não se limita à fase recursal do processo.',
'Remuneração pela comissão é distinta do interesse econômico na matéria.'
]);
const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Administrativo_Ajustes_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===4).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Seleção divergente');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-administrativo').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);if(!old)throw Error('Número inexistente '+r.n);return{question:{...old,...r.classification,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'administrativo-ajustes-20261212-l4'},decision:'rewrite_after_individual_reading',finding:r.finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:!!r.classification,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=["https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm","https://www.planalto.gov.br/ccivil_03/leis/l9784.htm","https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm","https://www.planalto.gov.br/ccivil_03/leis/l8429.htm","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm","https://www.planalto.gov.br/ccivil_03/leis/l8987cons.htm","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13303.htm","https://www.planalto.gov.br/ccivil_03/decreto-lei/del0200.htm","https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm","https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm","https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=3992645&numeroTema=485","https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4005451&numeroProcesso=633782&numeroTema=532","https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=2096","https://www.tst.jus.br/documents/10157/cc23ec94-9e08-47e3-8ed6-2e662cee7690","https://www.planalto.gov.br/ccivil_03/leis/l9873.htm"];
fs.writeFileSync('dist/assets/administrativo-ajustes-lote4.js','// Lote 4: 50 reparos após leitura e decisão individual.\nexport const administrativoAjustesLote4 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Administrativo_Ajustes_Lote_4_2026-12-12.json',JSON.stringify({date:'2026-12-12',baseline,count:50,method:'Leitura de todas as opções, comando e explicação dos 50 originais; decisão individual de reescrita, resolução fundamentada e razões específicas de descarte. Ordem de alternativas embaralhada e persistida, sem preenchimento automático.',sources,normativeCutoff:'2026-12-12',scope:'Lote 4: 50 candidatos remanescentes, com leitura individual, casos próprios e preservação de IDs, números, temas e áreas. Cinco itens históricos de serviços públicos melhorados sem expansão da rubrica.',limits:'Conclui os 200 candidatos do roteiro, não o fechamento da matéria. Restam 100 itens preservados provisoriamente para conferência. Variação de dificuldade admitida, sem calibração psicométrica ou garantia de erro zero.',items},null,2)+'\n');
console.log(JSON.stringify({count:50,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
