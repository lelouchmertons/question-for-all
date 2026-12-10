import fs from 'node:fs';
import {randomInt,createHash} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';

const planPath='relatorios/Analise_Medicina_Legal_2026-12-05.json';
const plan=JSON.parse(fs.readFileSync(planPath));
const targets=plan.lots[2].ids;
const before=questionBank.questions.filter(q=>targets.includes(q.id));
if(before.length!==50||new Set(before.map(q=>q.id)).size!==50)throw new Error('Lote 3 deve conter os 50 IDs do plano.');
const byId=new Map(before.map(q=>[q.id,q]));
const item=(n,stem,choices,explanation)=>({n,stem,choices,explanation});
const c=(text,reason,correct=false)=>({text,reason,correct});
const edits=[
item(152,'Na perícia de possível intoxicação, a classificação de uma substância como tóxica deve ser compreendida como:',[
c('capacidade de produzir efeito nocivo em condições de exposição, considerando dose, via, duração e suscetibilidade.','Integra as variáveis que condicionam a toxicidade; a designação não significa que qualquer contato produza dano.',true),
c('propriedade fixa que permite prever a gravidade clínica sem conhecer a quantidade absorvida.','Confunde perigo intrínseco com risco concreto e ignora a dose efetivamente absorvida.'),
c('efeito que depende sobretudo da concentração no recipiente, mesmo sem contato com o organismo.','A concentração externa, isolada, não demonstra exposição nem dose interna.'),
c('característica determinada pelo resultado positivo em qualquer matriz biológica.','Detecção analítica não basta para demonstrar efeito nocivo ou nexo causal.'),
c('atributo que se aplica apenas a substâncias sem uso terapêutico autorizado.','Substâncias de uso legítimo também podem causar toxicidade conforme as condições de exposição.')
],'Toxicidade é uma propriedade dependente da exposição e do organismo. A detecção ou a classificação de perigo, isoladamente, não prova intoxicação nem causalidade.'),
item(153,'Dois indivíduos recebem doses externas semelhantes de um agente, mas apresentam respostas diferentes. Na interpretação dose–efeito, deve-se considerar que:',[
c('a dose externa pode não corresponder à dose interna, e fatores como via, absorção, metabolismo e suscetibilidade alteram a resposta.','Relaciona a dose efetivamente disponível ao organismo com fatores toxicocinéticos e individuais.',true),
c('a diferença demonstra erro analítico, pois doses semelhantes devem produzir respostas clínicas equivalentes.','Uma resposta distinta pode decorrer de variabilidade biológica e não demonstra, sozinha, falha de laboratório.'),
c('a concentração sanguínea substitui a avaliação temporal, independentemente do agente e da matriz.','A concentração isolada não elimina a relevância da cronologia, da matriz e das propriedades do composto.'),
c('o efeito deve ser atribuído ao indivíduo com maior resposta, mesmo sem avaliar exposições concomitantes.','A maior resposta não identifica por si só a causa; coexposições e condições clínicas também precisam ser examinadas.'),
c('a relação dose–efeito é necessariamente linear em toda faixa de exposição.','A curva pode variar por mecanismo, faixa, saturação e limiar; não se presume linearidade universal.')
],'A dose administrada ou ambiental não é sinônimo de dose interna. Toxicocinética, características individuais e coexposições explicam respostas diferentes; a relação dose–efeito não precisa ser linear.'),
item(154,'Em dois casos com o mesmo agente químico e dose nominal, a via de exposição pode modificar a interpretação porque:',[
c('altera absorção e biodisponibilidade; em certas vias, metabolismo de primeira passagem também modifica a fração que alcança a circulação.','A via condiciona a entrada e a disponibilidade sistêmica do agente, sem determinar isoladamente o desfecho.',true),
c('define diretamente a toxicidade intrínseca da molécula, que passa a ser outra conforme o ponto de entrada.','A via pode mudar exposição e cinética, mas não transforma a identidade química do agente.'),
c('permite inferir a quantidade absorvida apenas pelo local em que o resíduo foi encontrado.','Resíduo no local de contato não quantifica a dose absorvida nem sua distribuição.'),
c('torna comparáveis as concentrações de matrizes distintas sem considerar o momento da coleta.','Matrizes e tempos de coleta têm perfis diferentes e não são diretamente intercambiáveis.'),
c('afeta somente a velocidade de início, sem alterar distribuição ou metabolismo.','A via pode influenciar biodisponibilidade, metabolismo e distribuição, além do início de ação.')
],'A via de exposição interfere na absorção e na biodisponibilidade e pode alterar etapas posteriores. Ela não muda a identidade do agente nem permite estimar a dose interna apenas pelo resíduo externo.'),
item(156,'Na necropsia de suspeita de intoxicação por composto de distribuição desigual e possível redistribuição post mortem, a seleção de amostras deve:',[
c('ser orientada pela hipótese analítica e incluir matrizes pertinentes, com coleta, identificação e acondicionamento documentados.','A escolha depende do agente, da pergunta pericial e das limitações de cada matriz; a documentação assegura rastreabilidade.',true),
c('priorizar apenas sangue cardíaco, por representar em qualquer situação a concentração circulante em vida.','Sangue central pode sofrer redistribuição e não representa universalmente a concentração ante mortem.'),
c('usar uma matriz única para todos os agentes, a fim de padronizar a comparação com valores terapêuticos.','A matriz adequada varia por substância e contexto; valores de referência não são transferíveis de modo automático.'),
c('combinar amostras de locais anatômicos distintos antes da análise para reduzir variações entre elas.','A mistura elimina informação espacial e pode impedir a avaliação de diferenças entre sítios de coleta.'),
c('ser definida somente após o resultado da triagem, sem preservar material para análises complementares.','A coleta deve antecipar a hipótese e preservar material apropriado para confirmação ou reanálise.')
],'A estratégia de coleta deve ser definida pelo objetivo pericial e pelas características do agente. Matrizes distintas podem fornecer informações complementares, e sua origem precisa permanecer rastreável.'),
item(158,'Em amostra biológica destinada à análise de substância instável, qual medida pré-analítica é mais relevante?',[
c('usar recipiente compatível, acondicionamento indicado ao analito, identificação inequívoca e registro das condições de conservação.','Compatibilidade, conservação e rastreabilidade reduzem alterações antes da análise.',true),
c('manter todas as amostras à temperatura ambiente para que o laboratório controle qualquer degradação.','A temperatura ambiente não é adequada universalmente; a estabilidade depende do composto e da matriz.'),
c('transferir o material para um único frasco após a coleta, mesmo quando vier de matrizes distintas.','A reunião de matrizes diferentes pode contaminar ou descaracterizar a amostra e comprometer a interpretação.'),
c('adicionar conservante padrão sem verificar compatibilidade com o método e com a substância pesquisada.','Conservantes podem interferir na análise ou ser inadequados para determinados analitos.'),
c('priorizar o volume coletado, deixando a identificação do sítio anatômico para a etapa de laudo.','Volume não substitui identificação de origem, que é essencial para interpretar o resultado.')
],'A estabilidade depende do analito, da matriz, do recipiente, da temperatura e do método. Procedimentos de conservação e identificação devem ser compatíveis e documentados.'),
item(159,'Um imunoensaio de triagem para fármaco apresenta resultado presumivelmente positivo em amostra forense. A conclusão mais defensável é:',[
c('registrar o achado como presuntivo e avaliar confirmação por método analítico mais específico, conforme a finalidade e o protocolo.','Triagens orientam a investigação; reação cruzada e limites de especificidade justificam confirmação quando necessária.',true),
c('considerar identificada a molécula, pois a resposta imunológica é específica para cada composto.','Imunoensaios podem reagir com substâncias relacionadas e não identificam necessariamente uma molécula única.'),
c('converter o sinal de triagem em concentração quantitativa sem curva de calibração apropriada.','O sinal de triagem não equivale automaticamente a quantificação validada.'),
c('descartar a amostra remanescente, pois a repetição não acrescenta informação pericial.','A preservação permite confirmação, controle e eventual reanálise.'),
c('inferir intoxicação clínica e nexo com o óbito a partir da positividade isolada.','Positividade demonstra, no máximo, detecção presumida; não estabelece efeito, dose ou causalidade.')
],'Resultado de triagem é presuntivo e deve ser interpretado segundo as limitações do método. Identificação confirmatória, quando indicada, não se confunde com diagnóstico de intoxicação ou conclusão causal.'),
item(160,'Em cadáver com intervalo post mortem prolongado, a concentração de um fármaco no sangue central supera a encontrada no sangue periférico. Essa diferença:',[
c('pode refletir redistribuição post mortem e diferenças entre sítios; deve ser interpretada com matriz, agente, conservação e demais achados.','Variação entre sítios é compatível com fenômenos post mortem e não representa automaticamente a concentração em vida.',true),
c('demonstra que a concentração central corresponde à dose circulante no momento da morte.','A concentração central pode ser afetada por redistribuição e não reproduz necessariamente o estado ante mortem.'),
c('permite escolher o maior valor como estimativa mais conservadora da dose ingerida.','O maior valor não constitui estimativa confiável da dose sem considerar absorção, tempo e redistribuição.'),
c('indica necessariamente contaminação, pois uma substância deve ter concentração idêntica em todos os sítios.','Diferenças entre sítios podem ocorrer por distribuição e fenômenos post mortem, sem que haja contaminação.'),
c('autoriza comparar diretamente o resultado central com faixa terapêutica de sangue periférico.','Sítios de coleta e contexto post mortem limitam a comparação direta com faixas clínicas ante mortem.')
],'Concentrações post mortem podem variar entre sítios e sofrer redistribuição. A interpretação não deve tratar o sangue central como equivalente a uma amostra ante mortem.'),
item(161,'Em termos gerais, a diferença morfológica clássica entre lesão por ácido forte e por base forte decorre de que:',[
c('ácidos tendem a produzir necrose de coagulação e bases, necrose de liquefação, embora concentração, tecido e tempo alterem o padrão.','A distinção descreve tendências gerais e inclui a ressalva de que o padrão real depende das condições de contato.',true),
c('ambos produzem exclusivamente necrose de coagulação, sendo a extensão determinada apenas pelo volume.','Bases fortes podem promover necrose de liquefação; volume não é o único fator relevante.'),
c('bases tendem a formar escara que impede penetração, enquanto ácidos liquefazem profundamente os tecidos.','A alternativa inverte a tendência clássica entre coagulação por ácidos e liquefação por bases.'),
c('a morfologia identifica o agente químico com certeza, dispensando análise do resíduo e do contexto.','A aparência pode orientar, mas não identifica de modo conclusivo a substância nem substitui investigação.'),
c('a profundidade da lesão depende somente do pH, sem relação com concentração ou duração.','Concentração, quantidade, duração e tecido exposto também influenciam a lesão.')
],'A distinção clássica é coagulação mais frequente com ácidos e liquefação com bases. Trata-se de tendência, não de regra capaz de identificar sozinha o agente ou prever a extensão.'),
item(162,'Após ingestão de produto cáustico, os achados orais são discretos, mas há dor retroesternal e disfagia. Para a perícia, essa combinação indica que:',[
c('a gravidade interna não pode ser estimada apenas pela inspeção oral; a avaliação deve integrar evolução clínica, exame apropriado e identificação do produto.','A lesão visível na boca não representa necessariamente a extensão esofagogástrica; o caso demanda correlação clínica e química.',true),
c('a ausência de queimadura oral torna improvável lesão esofágica clinicamente relevante.','A extensão interna não pode ser excluída pela ausência de lesão oral evidente.'),
c('a intensidade da dor permite calcular a concentração ingerida sem análise complementar.','Dor não fornece medida quantitativa confiável da concentração ou dose.'),
c('o pH do produto, isoladamente, determina a extensão anatômica da lesão.','pH é relevante, mas quantidade, concentração, tempo de contato e características do tecido também importam.'),
c('a classificação médico-legal deve aguardar a identificação de intenção antes de descrever lesões.','Descrição e avaliação técnica não dependem de estabelecer previamente intenção ou natureza jurídica do evento.')
],'A intensidade das lesões externas não prediz necessariamente o acometimento interno. História, sintomas, produto e avaliação clínica apropriada devem ser integrados.'),
item(163,'Em um caso com substância detectada em amostra biológica, mas sem evidência de efeito nocivo, a conclusão técnico-toxicológica deve distinguir:',[
c('exposição ou detecção analítica de intoxicação e de nexo causal, que exigem dados adicionais.','Detecção não demonstra por si só efeito nocivo nem relação causal com lesão ou morte.',true),
c('presença de substância de causa jurídica, que são categorias equivalentes quando o método é confirmatório.','Identificação química não determina natureza jurídica do evento.'),
c('resultado qualitativo de dose absorvida, porque qualquer método confirmatório quantifica a exposição.','Métodos qualitativos não fornecem necessariamente concentração ou dose absorvida.'),
c('exposição de dependência, pois detecção em matriz biológica comprova padrão de uso crônico.','Uma detecção isolada não estabelece padrão temporal nem diagnóstico de dependência.'),
c('intoxicação de reação adversa, que não podem coexistir no mesmo caso.','Os conceitos não são mutuamente exclusivos; a classificação depende da circunstância e dos dados clínicos.')
],'Exposição, detecção, intoxicação e causalidade são etapas conceituais diferentes. Um resultado analítico precisa ser interpretado com dados clínicos, temporais e circunstanciais.'),
item(164,'Paciente em uso prolongado de determinada substância necessita de dose maior para obter resposta semelhante à inicial. Esse dado é compatível com tolerância, que:',[
c('corresponde à redução da resposta a uma dose previamente eficaz, sem permitir concluir que a substância se tornou segura.','Tolerância descreve adaptação da resposta e não elimina toxicidade ou risco.',true),
c('demonstra que a concentração medida deixa de ter valor analítico em qualquer contexto.','Tolerância modifica resposta clínica, mas não invalida a análise laboratorial.'),
c('prova dependência e síndrome de abstinência, mesmo sem outros critérios.','Tolerância pode ocorrer sem demonstrar todos os elementos de dependência ou abstinência.'),
c('significa aumento da sensibilidade após exposição repetida e exige dose menor.','A descrição corresponde ao sentido oposto da tolerância.'),
c('estabelece que uma eventual intoxicação não poderia decorrer da substância habitual.','Tolerância não exclui toxicidade, interação ou overdose.')
],'Tolerância é redução da resposta após exposição repetida. Não equivale automaticamente a dependência, não apaga a relevância do exame e não protege contra toxicidade.'),
item(165,'Em avaliação pericial, a hipótese de dependência de substância deve ser fundamentada principalmente:',[
c('em padrão clínico e comportamental ao longo do tempo, sem inferi-la apenas de detecção laboratorial ou tolerância.','Dependência demanda avaliação de conjunto e temporalidade; exame positivo isolado não basta.',true),
c('na concentração encontrada em uma única amostra, independentemente da substância e da cronologia.','Concentração isolada não demonstra padrão de uso ou síndrome clínica.'),
c('na presença simultânea de tolerância, considerada suficiente em qualquer caso.','Tolerância é um fenômeno possível, mas isoladamente não estabelece dependência.'),
c('na existência de repercussão penal associada ao uso, sem avaliação de saúde.','Classificação jurídica não substitui avaliação clínica da dependência.'),
c('na ocorrência de abstinência após qualquer intervalo sem uso, mesmo sem sintomas.','Abstinência exige manifestações compatíveis e relação com adaptação fisiológica, não mera interrupção.')
],'Dependência é uma condição clínica que requer avaliação de padrão e consequências ao longo do tempo. Um resultado laboratorial, tolerância ou enquadramento penal não a comprova isoladamente.'),
item(166,'Após interrupção abrupta de uso crônico de substância depressora do sistema nervoso central, surgem manifestações compatíveis com abstinência. A análise médico-legal deve:',[
c('correlacionar sintomas, cronologia, histórico de uso e diagnósticos diferenciais, considerando riscos próprios da substância.','A síndrome depende do agente e do padrão de uso e precisa ser diferenciada de outras causas clínicas.',true),
c('atribuir o quadro à abstinência sempre que houve interrupção, ainda que a cronologia seja incompatível.','A associação temporal precisa ser avaliada; interrupção, sozinha, não prova causalidade.'),
c('descartar abstinência se a substância não for detectada em amostra coletada após a interrupção.','A ausência pode decorrer de janela de detecção e não exclui exposição prévia.'),
c('considerar tolerância e abstinência como sinônimos para fins de laudo.','São fenômenos distintos, embora possam coexistir em alguns padrões de uso.'),
c('inferir dependência exclusivamente pela gravidade de um sintoma inespecífico.','Sintomas isolados podem ter várias causas e não bastam para caracterizar dependência.')
],'Abstinência é avaliada com base em quadro clínico, cronologia e agente envolvido. A interrupção ou um sintoma isolado não estabelece diagnóstico sem considerar alternativas.'),
item(168,'Duas substâncias sedativas produzem depressão respiratória maior quando associadas do que quando administradas isoladamente em doses equivalentes. O fenômeno é mais bem analisado como:',[
c('interação farmacodinâmica com possível potencialização de efeito, cuja contribuição deve ser integrada à dose, ao tempo e ao quadro clínico.','Efeitos sobre o mesmo sistema podem se potencializar; a conclusão causal requer contexto e quantificação adequada.',true),
c('redistribuição post mortem, pois a associação altera a distribuição anatômica após a morte.','O caso descreve interação de efeitos, não necessariamente redistribuição entre tecidos.'),
c('tolerância cruzada obrigatória, que permite excluir toxicidade aguda.','A associação não demonstra tolerância cruzada nem exclui depressão tóxica.'),
c('sinergismo analítico, demonstrado pela simples detecção das duas substâncias.','Detecção conjunta não demonstra por si só interação clínica ou sinergismo.'),
c('antagonismo competitivo, porque dois fármacos atuam simultaneamente no organismo.','A coexistência não implica antagonismo; o dado descrito aponta aumento de depressão respiratória.')
],'Interação farmacodinâmica pode amplificar efeitos sobre a mesma função fisiológica. A detecção conjunta é apenas um dado; dose, cronologia e contexto são necessários para avaliar sua relevância.'),
item(169,'Em investigação de alcoolemia post mortem, qual aspecto pré-analítico pode comprometer a interpretação do etanol?',[
c('fermentação microbiana em amostra alterada, exigindo consideração do estado do corpo, matriz, conservação e resultados correlatos.','Etanol pode ser produzido post mortem em certas condições; o contexto da amostra é essencial.',true),
c('a coleta de sangue periférico, que sempre gera resultado inferior ao sangue central e deve ser descartada.','Diferenças entre sítios não autorizam regra universal nem descarte automático de amostras periféricas.'),
c('a análise em mais de uma matriz, pois qualquer comparação invalida o resultado.','Matrizes complementares podem ser úteis quando interpretadas segundo suas limitações.'),
c('a ausência de relato testemunhal, que impede toda conclusão laboratorial.','A análise laboratorial pode ser interpretada sem testemunho, embora contexto adicional seja útil.'),
c('a estabilidade do etanol, que torna desnecessário documentar o acondicionamento.','Conservação e integridade da amostra permanecem relevantes para avaliar possível alteração post mortem.')
],'Etanol pode surgir ou se alterar por processos post mortem, sobretudo em material degradado. Coleta, conservação, matriz e dados correlatos ajudam a diferenciar ingestão ante mortem de formação após a morte.'),
item(170,'Em suspeita de exposição a monóxido de carbono, a carboxi-hemoglobina é relevante porque:',[
c('a ligação do CO à hemoglobina reduz a capacidade de transporte e liberação de oxigênio, devendo o valor ser contextualizado.','A formação de carboxi-hemoglobina compromete o transporte de oxigênio; a concentração não define sozinha causa ou momento.',true),
c('indica diretamente a concentração de oxigênio dissolvido em todos os tecidos no instante do óbito.','COHb não mede diretamente oxigênio tecidual nem fornece uma leitura temporal exata.'),
c('é marcador específico de incêndio em ambiente fechado, sem outras fontes possíveis de exposição.','A exposição a CO pode ocorrer em diferentes cenários, não apenas em incêndio fechado.'),
c('permite estimar a dose inalada com precisão a partir do valor, sem dados clínicos ou ambientais.','O valor depende de tempo, ventilação, tabagismo e outras variáveis, não permitindo cálculo isolado preciso.'),
c('demonstra hipóxia histotóxica pelo mesmo mecanismo do cianeto.','CO compromete principalmente o transporte/liberação de oxigênio; não é o mecanismo típico de inibição mitocondrial pelo cianeto.')
],'CO liga-se à hemoglobina e prejudica o transporte e a liberação de oxigênio. A interpretação médico-legal também considera o cenário, a amostra e outras possíveis fontes de exposição.'),
item(171,'A concentração post mortem de determinado fármaco difere entre sangue cardíaco e femoral. O fenômeno de redistribuição post mortem:',[
c('pode alterar concentrações após a morte e varia conforme substância, sítio de coleta, intervalo e condições do cadáver.','Redistribuição é variável e impede tratar qualquer concentração post mortem como reprodução direta da concentração em vida.',true),
c('ocorre apenas quando há decomposição avançada, não sendo relevante em cadáver recente.','Redistribuição pode ocorrer sem decomposição avançada; são fenômenos relacionados, mas distintos.'),
c('produz sempre aumento uniforme em todas as matrizes e em todo composto.','A direção e a magnitude variam segundo agente e matriz.'),
c('demonstra que o laboratório trocou as amostras quando os sítios apresentam valores diferentes.','Diferenças entre sítios podem decorrer de fenômenos biológicos post mortem e não provam troca.'),
c('permite converter a concentração periférica em concentração ante mortem por fator fixo.','Não existe fator único aplicável a todos os compostos e circunstâncias.')
],'Redistribuição post mortem pode modificar concentrações e produzir diferenças entre sítios. Sua magnitude depende de fatores próprios do fármaco, do corpo e do intervalo.'),
item(172,'Em suspeita de ingestão, o conteúdo gástrico contém resíduo de fármaco, mas a concentração sanguínea é baixa. A interpretação mais adequada é:',[
c('o achado pode apoiar ingestão recente, mas não quantifica sozinho a fração absorvida nem estabelece dose sistêmica ou causalidade.','Conteúdo gástrico demonstra material presente no estômago, não a quantidade absorvida ou o efeito sistêmico.',true),
c('a concentração gástrica permite calcular com exatidão a dose que alcançou a circulação.','A quantidade no estômago não informa diretamente absorção, biodisponibilidade ou metabolismo.'),
c('a baixa concentração sanguínea exclui que o fármaco tenha sido ingerido.','A concentração depende de tempo, absorção, metabolismo, amostra e sensibilidade analítica.'),
c('o resíduo prova que o fármaco causou o óbito, ainda que não haja correlação com outros dados.','Detecção gástrica não demonstra causalidade sem integrar concentração sistêmica e circunstâncias.'),
c('a coleta do conteúdo torna desnecessária a análise de outras matrizes.','Outras matrizes podem oferecer informação complementar sobre absorção e distribuição.')
],'Conteúdo gástrico pode auxiliar na identificação de material ingerido. Não permite, isoladamente, reconstruir dose absorvida ou atribuir causalidade; deve ser correlacionado a outras amostras.'),
item(173,'Em cadáver com sangue alterado por decomposição, a coleta de humor vítreo pode ser considerada porque:',[
c('essa matriz pode sofrer menor contaminação local e ser útil para determinados analitos, sem substituir automaticamente outras amostras.','O humor vítreo apresenta utilidades específicas e limitações próprias; sua escolha depende do analito e da hipótese.',true),
c('sua composição representa de modo invariável a concentração sanguínea ante mortem de qualquer substância.','A matriz não reproduz universalmente a concentração sanguínea nem é adequada a todo analito.'),
c('a coleta exclui a necessidade de documentar origem e acondicionamento.','Toda amostra deve ser identificada e preservada com rastreabilidade.'),
c('o resultado positivo nessa matriz prova que a substância causou a morte.','Detecção não basta para estabelecer dose, efeito ou nexo causal.'),
c('sua análise é imune a alterações post mortem e a limitações metodológicas.','A matriz pode apresentar alterações e limitações; não é imune a fenômenos post mortem.')
],'O humor vítreo pode ser uma matriz complementar em circunstâncias selecionadas. Não é substituto universal do sangue nem fornece, sozinho, diagnóstico de intoxicação.'),
item(174,'Não há amostras biológicas preservadas, mas há prontuário, prescrições e registros de administração de medicamentos. A perícia indireta deve:',[
c('avaliar autenticidade, cronologia e consistência dos documentos, diferenciando registros de administração comprovada de prescrição ou hipótese.','Documentos têm pesos probatórios distintos; a análise deve explicitar origem, temporalidade e limites.',true),
c('tratar cada prescrição como prova de que o fármaco foi efetivamente administrado.','Prescrição não comprova, por si só, administração ou absorção.'),
c('calcular concentração post mortem a partir da dose prescrita, sem considerar adesão ou farmacocinética.','Dose prescrita não determina concentração sem dados de administração, absorção, metabolismo e tempo.'),
c('substituir a análise técnica por depoimentos de familiares sobre o tratamento.','Relatos podem ser considerados, mas não substituem exame crítico de documentos e demais evidências.'),
c('concluir causalidade sempre que a última medicação precede o óbito.','Sequência temporal isolada não estabelece relação causal.')
],'Na perícia indireta, documentos precisam ser avaliados quanto a origem e significado. Prescrição, registro de administração e evidência de absorção são informações diferentes.'),
item(176,'Em oficina fechada, pessoa é encontrada inconsciente próximo a motor a combustão. Há COHb elevada e ventilação inadequada. Qual inferência é mais consistente?',[
c('os dados sustentam exposição a CO; ainda se devem documentar a fonte, o ambiente, a cronologia e hipóteses concorrentes.','Achados laboratoriais e ambientais convergem para exposição, mas a reconstrução completa exige verificar fonte e circunstâncias.',true),
c('a fonte está definitivamente identificada como o motor apenas pela COHb, dispensando exame do ambiente.','COHb demonstra exposição, mas não identifica sozinha a fonte emissora.'),
c('a hipóxia decorreu necessariamente de deslocamento de oxigênio pelo gás, sem contribuição da ligação à hemoglobina.','O mecanismo de CO inclui ligação à hemoglobina e prejuízo de transporte/liberação de oxigênio.'),
c('a COHb elevada permite determinar o horário exato em que a pessoa perdeu a consciência.','O valor não permite datar com precisão o início da incapacidade.'),
c('a ausência de lesão externa exclui exposição tóxica clinicamente relevante.','Exposição a CO pode não deixar lesões externas específicas.')
],'A combinação de COHb elevada com motor e ventilação deficiente sustenta exposição a CO. A perícia ainda precisa documentar fonte e ambiente e ponderar hipóteses alternativas.'),
item(177,'Em cadáver putrefeito, resultado elevado para um fármaco é obtido em uma única amostra, sem confirmação em matriz adicional. A conclusão deve:',[
c('considerar instabilidade, redistribuição e qualidade da amostra, buscando dados analíticos e circunstanciais que apoiem ou limitem a interpretação.','Decomposição e fenômenos post mortem podem afetar resultados; uma medição isolada não define causalidade.',true),
c('classificar o caso como intoxicação fatal, pois valores elevados têm o mesmo significado em qualquer condição.','O significado depende da substância, matriz, conservação, método e circunstâncias.'),
c('desconsiderar o resultado sem examinar método, amostra ou dados do caso.','A alteração do cadáver impõe cautela, não descarte automático do resultado.'),
c('usar faixa terapêutica de amostra clínica como limiar conclusivo post mortem.','Faixas clínicas não funcionam como limiares universais para amostras post mortem.'),
c('atribuir a diferença à redistribuição como explicação certa, sem testar outras hipóteses.','Redistribuição é hipótese possível, mas precisa ser avaliada diante de outras causas de alteração ou erro.')
],'A decomposição limita a inferência, mas não invalida automaticamente o exame. Método, conservação, matriz, confirmação e circunstâncias precisam ser ponderados.'),
item(179,'Em óbito com duas substâncias depressoras detectadas, cada qual em concentração que isoladamente não permite conclusão fatal, a perícia deve:',[
c('avaliar efeitos combinados e temporalidade, sem presumir que concentrações isoladas expliquem integralmente o desfecho.','Interação pode ser relevante, mas a causalidade depende de exposição, quadro e hipóteses concorrentes.',true),
c('somar numericamente as concentrações e compará-las com o limite de uma das substâncias.','Concentrações de agentes distintos não são somadas como se fossem uma mesma substância.'),
c('atribuir o óbito à substância com maior concentração, ignorando a outra.','Maior concentração não identifica necessariamente maior contribuição clínica.'),
c('considerar que a presença simultânea prova sinergismo farmacológico.','Coexistência não demonstra mecanismo ou magnitude da interação.'),
c('excluir contribuição farmacológica se nenhuma concentração isolada superar uma faixa fatal.','Efeitos combinados podem ocorrer mesmo sem cada concentração isolada alcançar um limiar presumido.')
],'Substâncias depressoras podem interagir, e concentrações isoladas não descrevem necessariamente o efeito conjunto. A conclusão requer análise farmacológica e médico-legal integrada.'),
item(181,'Um teste imunológico de triagem reage com fármaco estruturalmente relacionado ao analito pesquisado. O risco interpretativo principal é:',[
c('reação cruzada, que torna necessária confirmação adequada antes de afirmar identidade molecular.','Anticorpos podem reconhecer compostos semelhantes; o resultado de triagem é presumível e requer cautela.',true),
c('redistribuição post mortem, que modifica a afinidade do anticorpo pelo analito.','Redistribuição altera concentrações no corpo, não a especificidade intrínseca do anticorpo.'),
c('falso negativo obrigatório, pois compostos relacionados bloqueiam toda reação imunológica.','Reação cruzada tende a produzir sinal por reconhecimento de substâncias relacionadas, não necessariamente falso negativo.'),
c('quantificação superestimada que pode ser corrigida por leitura visual do teste.','Sinal qualitativo ou semiquantitativo não permite correção quantitativa sem método apropriado.'),
c('prova de que houve intoxicação, mesmo quando a concentração não foi determinada.','Reação de triagem não estabelece dose, efeito clínico ou causalidade.')
],'Reação cruzada pode gerar sinal positivo para substância relacionada sem identificar univocamente o analito. A conclusão exige método confirmatório apropriado.'),
item(183,'Uma amostra coletada dias após possível exposição resulta negativa para substância de curta janela de detecção. Esse resultado:',[
c('não exclui exposição: janela de detecção, matriz, metabolismo e limite do método condicionam o resultado.','Resultado negativo deve ser interpretado à luz da janela de detecção e das características do ensaio.',true),
c('demonstra ausência de exposição em qualquer momento anterior à coleta.','Uma substância pode ter sido eliminada ou metabolizada antes da coleta.'),
c('é conclusivo se o método for confirmatório, independentemente da amostra escolhida.','Especificidade não elimina limitações temporais ou de matriz.'),
c('indica que o laboratório necessariamente analisou a substância errada.','Resultado negativo pode refletir cronologia, sensibilidade ou matriz, sem demonstrar erro.'),
c('permite concluir que não houve efeito tóxico durante o evento investigado.','A ausência analítica tardia não exclui efeito anterior à coleta.')
],'A capacidade de detecção depende do tempo, da matriz e do método. Resultado negativo tardio não exclui necessariamente uma exposição anterior.'),
item(184,'Em usuário crônico, uma concentração de fármaco associada a sedação intensa em outros pacientes produz efeito discreto. A tolerância:',[
c('pode contribuir para a diferença de resposta, mas não permite presumir ausência de toxicidade ou risco em outras circunstâncias.','A resposta pode se modificar com exposição repetida, sem que a tolerância elimine risco ou interação.',true),
c('torna a concentração irrelevante para a análise pericial.','Concentração continua sendo dado útil, embora não determine isoladamente o efeito.'),
c('comprova que o indivíduo não poderia morrer por interação com outra substância.','Tolerância a um agente não exclui interação ou contribuição de outro.'),
c('é equivalente à metabolização acelerada em todos os pacientes.','Tolerância pode ter mecanismos distintos e não equivale sempre a aumento de metabolismo.'),
c('pode ser inferida exclusivamente pelo resultado positivo do exame toxicológico.','Detecção não demonstra frequência ou duração de uso necessária para inferir tolerância.')
],'Tolerância pode reduzir a resposta observada a determinada concentração, mas não assegura proteção contra toxicidade nem permite inferir causa sem considerar coexposições.'),
item(185,'Um exame detecta substância em usuário habitual, sem elementos sobre prejuízo funcional, perda de controle ou abstinência. O laudo deve evitar:',[
c('diagnosticar dependência apenas pela detecção, distinguindo exposição, tolerância e síndrome clínica.','Detecção é evidência de exposição, mas não substitui avaliação clínica e comportamental.',true),
c('registrar a substância identificada e os limites da interpretação analítica.','A identificação e a delimitação do alcance do resultado são adequadas.'),
c('correlacionar achados com registros clínicos e cronologia quando disponíveis.','A integração de dados clínicos e temporais pode aprimorar a interpretação.'),
c('diferenciar diagnóstico clínico de conclusão sobre causa médico-legal.','Separar as questões evita extrapolar o alcance do laudo.'),
c('explicitar se o método foi de triagem ou confirmação.','Indicar método e limitações é necessário para avaliar o resultado.')
],'Detecção laboratorial não estabelece por si só dependência. O laudo deve separar a conclusão analítica de diagnósticos clínicos e de inferências causais.'),
item(186,'Em investigação de exposição a cáustico, o frasco encontrado no local apresenta rótulo parcialmente removido e resíduo. Seu valor pericial depende principalmente de:',[
c('preservação, identificação, cadeia de custódia e análise compatível, seguida de correlação com lesões e circunstâncias.','O resíduo pode auxiliar a identificar o agente, desde que preservado e vinculado de modo confiável ao caso.',true),
c('compatibilidade visual entre a cor do líquido e a cor de uma lesão.','Cor isolada não identifica com segurança a substância nem estabelece vínculo causal.'),
c('presunção de que o conteúdo foi ingerido por quem estava no local.','Presença no cenário não demonstra quem manipulou ou ingeriu o produto.'),
c('conclusão baseada apenas no texto residual do rótulo, sem exame do conteúdo.','Rótulo incompleto pode orientar, mas não substitui identificação analítica.'),
c('mistura do resíduo com material biológico para produzir uma única amostra comparativa.','Misturar vestígios distintos compromete a análise e a rastreabilidade.')
],'Frasco e resíduo podem orientar a investigação, mas seu valor depende da preservação, da cadeia de custódia e da análise do conteúdo. A presença no local não prova ingestão ou autoria.'),
item(192,'Uma amostra destinada a pesquisa de composto volátil chega ao laboratório em recipiente inadequado e com lacre íntegro. O perito deve considerar que:',[
c('lacre íntegro não descarta perda anterior; recipiente e transporte também afetam a confiabilidade.','Integridade do lacre documenta o estado desde a lacração, mas não garante acondicionamento químico adequado antes dela.',true),
c('a cadeia de custódia torna irrelevante qualquer limitação do recipiente usado.','Rastreabilidade não impede volatilização ou interação com material incompatível.'),
c('a concentração medida representa necessariamente a condição no momento da coleta.','Perda de voláteis durante o transporte pode modificar a concentração.'),
c('a amostra deve ser descartada sem registrar a não conformidade ou seu possível efeito.','A limitação deve ser documentada e avaliada quanto ao impacto analítico.'),
c('o resultado negativo exclui a presença inicial do composto.','Perda antes da análise pode contribuir para resultado reduzido ou negativo.')
],'Lacre íntegro não demonstra que o recipiente e o transporte eram apropriados ao analito. Eventual perda deve ser registrada e considerada na interpretação.'),
item(193,'Um inibidor enzimático reduz o metabolismo de um fármaco administrado concomitantemente e eleva sua concentração plasmática. Esse tipo de interação é predominantemente:',[
c('farmacocinético, pois altera o metabolismo e pode modificar exposição sistêmica ao fármaco.','A alteração de metabolismo interfere na concentração disponível e caracteriza interação farmacocinética.',true),
c('farmacodinâmico, porque depende exclusivamente da resposta do receptor ao mesmo nível de concentração.','A situação descrita altera o metabolismo e a exposição, não apenas a resposta no receptor.'),
c('analítico, pois a presença de dois compostos invalida qualquer dosagem laboratorial.','A interação clínica não torna a dosagem inválida por definição.'),
c('post mortem, pois a concentração se eleva apenas após a morte.','O enunciado descreve interação durante tratamento, não redistribuição post mortem.'),
c('antagônico, pois uma substância reduz a atividade metabólica da outra.','A inibição metabólica pode elevar a exposição ao substrato, não configura necessariamente antagonismo clínico.')
],'Interações farmacocinéticas alteram absorção, distribuição, metabolismo ou eliminação. A inibição metabólica pode elevar a exposição, embora o efeito clínico dependa também de outros fatores.'),
item(196,'Prontuário registra horário de administração, resposta clínica, intervenções e coleta de amostras após um evento suspeito. Na perícia indireta, esse conjunto é útil para:',[
c('reconstruir cronologia e confrontar registros clínicos com exposição e tratamento, sem equiparar registro a confirmação.','Cronologia documentada permite integrar a evolução clínica, mas não transforma registro terapêutico em prova de concentração.',true),
c('determinar a concentração sanguínea exata quando a amostra não foi preservada.','Registro clínico não substitui quantificação laboratorial.'),
c('substituir cadeia de custódia de amostras coletadas fora do hospital.','Prontuário não documenta automaticamente a cadeia de custódia de vestígios externos.'),
c('estabelecer intenção de ingestão a partir do horário da primeira intervenção.','Horário de atendimento não permite inferir intenção.'),
c('converter resposta clínica em identificação inequívoca de uma substância.','Manifestações clínicas podem ser inespecíficas e não identificam necessariamente um agente.')
],'Registros clínicos ajudam a reconstruir cronologia e evolução, mas não substituem análise química nem provam intenção. O alcance de cada documento deve ser explicitado.'),
item(197,'Em exame toxicológico com resultado controverso, a preservação de alíquota apropriada da amostra permite:',[
c('eventual repetição, confirmação ou contraprova, desde que armazenamento, identificação e cadeia de custódia sejam mantidos.','Material remanescente pode viabilizar revisão técnica se sua integridade e rastreabilidade forem preservadas.',true),
c('corrigir retrospectivamente qualquer falha de coleta ou acondicionamento ocorrida antes da divisão.','Alíquota preservada não reverte falhas pré-analíticas anteriores.'),
c('dispensar o registro do método original porque o novo exame substitui o primeiro.','A interpretação requer transparência sobre o método e os resultados anteriores.'),
c('assegurar que dois laboratórios chegarão ao mesmo valor em toda circunstância.','Diferenças podem decorrer de método, matriz, incerteza e estabilidade.'),
c('transformar resultado de triagem em confirmação sem novo procedimento analítico.','A alíquota permite novo exame, mas a confirmação depende de método adequado.')
],'A alíquota preservada favorece reanálise e contraditório técnico, mas não corrige falhas anteriores nem garante resultados idênticos entre métodos.'),
item(263,'Em vítima politraumatizada, a radiografia mostra fratura cominutiva e há lesões de partes moles adjacentes. A descrição médico-legal deve:',[
c('localizar e caracterizar a fratura, registrar estruturas associadas e integrar imagem, exame e contexto antes de inferir mecanismo.','A descrição morfológica e a correlação entre métodos fundamentam eventual inferência biomecânica.',true),
c('nomear o instrumento que produziu a fratura com base apenas no padrão radiológico.','Padrão de fratura raramente identifica sozinho um instrumento específico.'),
c('classificar a causa jurídica do evento a partir do número de fragmentos ósseos.','A morfologia não estabelece por si só natureza jurídica ou intenção.'),
c('limitar o laudo à imagem, pois o exame de partes moles não acrescenta informação.','Lesões associadas podem contribuir para compreender o mecanismo e a extensão.'),
c('concluir que a fratura ocorreu em vida apenas porque há edema em imagem.','Vitalidade exige correlação temporal e morfológica; edema isolado pode ter limites interpretativos.')
],'Fraturas devem ser descritas quanto a localização, padrão e lesões associadas. A inferência sobre mecanismo precisa considerar o conjunto de dados, não apenas a imagem.'),
item(264,'Em lesão com hemorragia nos tecidos e reação inflamatória identificável, esses achados podem apoiar a interpretação de vitalidade porque:',[
c('sugerem resposta orgânica, mas precisam ser interpretados com intervalo, local, estado do corpo e limitações do método.','Reações teciduais podem apoiar vitalidade, sem fornecer automaticamente momento exato ou dinâmica.',true),
c('estabelecem o intervalo exato entre lesão e morte, independentemente de fatores individuais.','A reação varia e não fornece cronologia exata universal.'),
c('demonstram que todas as lesões observadas foram produzidas pelo mesmo mecanismo.','Vitalidade não determina identidade de mecanismo entre lesões.'),
c('excluem que alterações post mortem tenham modificado o aspecto dos tecidos.','Achados devem ser analisados considerando mudanças post mortem e condições da amostra.'),
c('identificam a autoria do trauma quando a reação é intensa.','Reação orgânica não permite identificar autor.')
],'Hemorragia e resposta inflamatória podem contribuir para distinguir lesão vital de alteração post mortem. A interpretação depende da cronologia e do conjunto anatomopatológico.'),
item(265,'Na comparação entre lesão vital e alteração produzida após a morte, qual abordagem é mais consistente?',[
c('avaliar conjuntamente infiltração hemorrágica, reação tecidual, distribuição e condições post mortem, reconhecendo limites de cada sinal.','Nenhum sinal isolado resolve todos os casos; a conclusão exige integração de dados.',true),
c('usar a coloração como critério único, pois alterações post mortem têm aspecto uniforme.','Cor varia com região, tempo e condições e não basta isoladamente.'),
c('considerar toda hemorragia como prova conclusiva de vitalidade, mesmo sem infiltração tecidual.','Sangue pode se deslocar ou extravasar após a morte; contexto e reação precisam ser avaliados.'),
c('atribuir vitalidade somente pela presença de fratura, independentemente dos tecidos.','Fratura não demonstra, por si só, resposta orgânica vital.'),
c('estimar cronologia exata por comparação visual com imagens de referência.','A aparência não fornece datação precisa sem método e contexto compatíveis.')
],'A distinção entre lesão vital e post mortem pode ser complexa e depende de múltiplos achados. Sinais isolados ou a cor não fornecem certeza ou datação precisa.'),
item(266,'Ao descrever ferida em exame médico-legal, qual registro permite melhor revisão independente do laudo?',[
c('local anatômico, orientação, dimensões, forma, bordas, profundidade acessível e relação com estruturas vizinhas.','Descrição reprodutível registra características observáveis sem antecipar a conclusão sobre instrumento ou dinâmica.',true),
c('classificação jurídica, provável autoria e instrumento presumido como elementos centrais.','Essas inferências não substituem a descrição objetiva do achado.'),
c('uma medida global e uma fotografia sem escala, pois a imagem conserva todos os detalhes.','Fotografia sem escala e sem descrição pode limitar a mensuração e a revisão.'),
c('somente o maior diâmetro, que determina formato e mecanismo da ferida.','Uma medida não representa forma, orientação, profundidade ou estruturas envolvidas.'),
c('relato de terceiros sobre o mecanismo, dispensando a descrição direta.','Relato pode integrar o contexto, mas não substitui exame e documentação do achado.')
],'Um laudo revisável diferencia observação de inferência e registra localização, dimensões e morfologia. Fotografias e relatos complementam, mas não substituem essa descrição.'),
item(267,'Uma fotografia de equimose será mais útil para documentação médico-legal quando:',[
c('for obtida com escala no mesmo plano da lesão, identificação do registro e enquadramento que preserve referências anatômicas.','Escala coplanar reduz distorção dimensional; identificação e referências permitem contextualizar a imagem.',true),
c('a escala for posicionada vários centímetros acima da pele para não tocar a lesão.','Planos diferentes podem produzir erro de perspectiva na estimativa de dimensões.'),
c('a imagem for editada para aumentar contraste sem preservar o arquivo original.','Processamento sem preservação do original pode alterar a percepção do achado.'),
c('substituir a descrição escrita, já que a fotografia contém informação suficiente.','Imagem não registra necessariamente todos os aspectos percebidos no exame.'),
c('ser tomada apenas em grande aproximação, sem mostrar localização corporal.','Sem referência anatômica, perde-se contexto sobre a localização da lesão.')
],'Escala no mesmo plano e referência anatômica favorecem comparação. A fotografia deve ser preservada e usada junto da descrição, sem edição que altere o achado.'),
item(271,'Lesões em mãos e antebraços de pessoa que relata ter se defendido podem ser compatíveis com reação defensiva. A conclusão pericial deve:',[
c('descrever localização e morfologia e avaliar compatibilidade com defesa junto aos demais vestígios, sem considerar o padrão exclusivo.','Distribuição pode apoiar hipótese, mas não é específica nem substitui a análise integrada.',true),
c('classificar automaticamente todas as lesões nesses segmentos como defensivas.','Lesões em mãos e antebraços podem decorrer de diferentes mecanismos.'),
c('inferir que a pessoa praticou agressão, pois lesões nessas áreas decorrem de contato com a vítima.','A localização não determina o papel da pessoa no evento.'),
c('excluir acidente quando há lesões bilaterais nos membros superiores.','Bilateralidade não é critério suficiente para excluir acidente.'),
c('estabelecer a sequência exata do confronto pela intensidade das equimoses.','Intensidade não determina sequência temporal precisa.')
],'Lesões defensivas são uma hipótese baseada em localização, morfologia e circunstâncias. O padrão não é exclusivo e não define, isoladamente, a dinâmica.'),
item(276,'Vítima com osteoporose sofre fratura após trauma de baixa energia. Na análise médico-legal, a doença preexistente:',[
c('pode atuar como condição predisponente ou concausa, sem eliminar a análise do trauma e de sua contribuição para o dano.','A condição prévia pode modificar o resultado, mas sua presença não apaga automaticamente a contribuição causal do trauma.',true),
c('rompe necessariamente o nexo causal entre trauma e fratura.','Condição predisponente não exclui, por si só, relação causal concomitante.'),
c('torna dispensável a descrição do mecanismo e da fratura.','A condição clínica não substitui a caracterização do trauma.'),
c('prova que a fratura ocorreria no mesmo momento sem qualquer evento externo.','Predisposição não demonstra contrafactual com certeza.'),
c('permite atribuir toda a lesão à doença, sem avaliar energia e cronologia.','A contribuição relativa exige examinar circunstâncias e achados, não presumir causalidade exclusiva.')
],'Condições preexistentes podem predispor ou modificar a evolução do dano. O exame deve avaliar sua contribuição em conjunto com o trauma, sem excluir automaticamente o nexo.'),
item(278,'Um laudo estima que uma equimose foi produzida em horário específico apenas pela tonalidade observada. Essa conclusão é vulnerável porque:',[
c('a evolução cromática varia entre indivíduos e regiões e não permite, isoladamente, datar com precisão uma lesão.','A cor não oferece relógio confiável; a estimativa temporal deve reconhecer variação e limites.',true),
c('equimoses não sofrem qualquer mudança de aparência após sua formação.','A aparência muda com o tempo, mas a variação não permite cronologia exata universal.'),
c('a tonalidade é determinada exclusivamente pelo instrumento causador.','Cor depende de vários fatores biológicos e não identifica sozinha o instrumento.'),
c('a datação só é possível por exame radiológico, que fornece hora exata.','Radiologia não fornece horário exato de produção de uma equimose.'),
c('o local anatômico não interfere na evolução da cor.','Região corporal e características individuais podem influenciar a evolução observada.')
],'A evolução de equimoses é variável. A cor pode integrar a descrição, mas não deve ser usada isoladamente para estabelecer hora ou dia exato da lesão.'),
item(279,'Para comparar dimensões de lesão entre registros fotográficos feitos em momentos distintos, a escala métrica deve:',[
c('ser posicionada no plano da superfície examinada e acompanhada de enquadramento e identificação que permitam reconhecer o local.','Coplanaridade reduz distorções e o contexto anatômico permite comparação válida.',true),
c('ser colocada mais próxima da câmera que a lesão, para permanecer legível na imagem.','Diferença de distância cria distorção e pode falsear a dimensão relativa.'),
c('ser usada apenas na primeira imagem, presumindo distância e ampliação idênticas nas seguintes.','Cada imagem pode ter perspectiva e escala próprias.'),
c('substituir a mensuração direta em exame sempre que houver fotografias.','A escala fotográfica é complementar e não substitui todas as medidas do exame.'),
c('permitir inferir o instrumento causal a partir do comprimento registrado.','Dimensão não identifica, isoladamente, o instrumento.')
],'A escala deve compartilhar o plano da lesão e cada registro precisa ser contextualizado. Fotografias feitas com perspectivas distintas não são diretamente comparáveis sem controle.'),
item(280,'Após trauma de alta energia, há dor abdominal e sinais clínicos sugestivos, embora a inspeção externa revele poucas marcas. A conduta médico-legal adequada é:',[
c('considerar possível lesão interna e integrar exame clínico, imagem e demais métodos indicados ao contexto.','A magnitude do dano interno pode não acompanhar a aparência externa; a investigação deve ser proporcional aos sinais.',true),
c('afastar lesão interna pela ausência de equimose extensa na parede abdominal.','Ausência de marca externa não exclui dano interno.'),
c('inferir o órgão lesado exclusivamente pela energia presumida do evento.','Energia ajuda a formular hipótese, mas não localiza sozinha a lesão.'),
c('limitar a análise a fotografias externas para evitar interferência clínica.','Exame clínico e métodos complementares podem ser essenciais para caracterizar o dano.'),
c('descrever apenas a dor, sem correlacioná-la com achados ou cronologia.','Sintoma precisa ser documentado e relacionado ao exame e às circunstâncias.')
],'A inspeção externa pode subestimar lesões internas. Sinais e mecanismo justificam integrar avaliação clínica e métodos complementares, sem inferir órgão ou gravidade apenas pela aparência.'),
item(281,'Em cadáver com sulco compressivo em região corporal e lesões profundas subjacentes, a reconstrução do mecanismo deve considerar:',[
c('intensidade e duração da força, área de contato, posição corporal e achados internos e externos.','A compressão depende de múltiplas variáveis biomecânicas e deve ser reconstruída por convergência de vestígios.',true),
c('a largura do sulco como medida direta da força aplicada e de sua duração.','Largura isolada não quantifica pressão nem tempo de aplicação.'),
c('apenas a posição final do corpo, pois lesões internas são inespecíficas.','Posição final é um dado entre vários; lesões internas podem ser relevantes.'),
c('a presença de uma marca cutânea como prova suficiente de compressão fatal.','Marca externa não prova por si só intensidade, duração ou causalidade.'),
c('o nome do objeto presumido, mesmo sem correspondência morfológica ou vestigial.','A inferência deve decorrer de achados, não de objeto presumido sem sustentação.')
],'A lesão compressiva resulta da interação entre força, duração, área e região atingida. O mecanismo não pode ser quantificado apenas pela largura ou pela presença do sulco.'),
item(283,'Uma escoriação contígua a ferida contusa pode ajudar a reconstruir a dinâmica porque:',[
c('pode indicar atrito associado; orientação e padrão devem ser confrontados com outras lesões e vestígios.','A escoriação oferece informação sobre contato e movimento, sem definir sozinha a dinâmica.',true),
c('determina por si só a direção do movimento e o instrumento utilizado.','A forma isolada raramente identifica direção e instrumento com segurança.'),
c('exclui queda quando está próxima de uma ferida contusa.','Escoriação associada pode ocorrer em diferentes mecanismos, inclusive queda.'),
c('substitui a descrição da ferida contusa principal.','Cada lesão deve ser documentada; a associação não elimina a descrição individual.'),
c('prova que ambas as lesões foram produzidas simultaneamente.','Proximidade anatômica não estabelece simultaneidade.')
],'Escoriação periférica pode indicar componente de atrito, mas não identifica sozinha instrumento, direção ou simultaneidade. Deve ser interpretada junto às demais lesões.'),
item(286,'Após colisão de alta energia, a vítima apresenta pequena escoriação externa, mas alteração hemodinâmica. A avaliação pericial deve:',[
c('evitar usar a extensão cutânea como medida da gravidade e buscar correlação com sinais clínicos e possível lesão interna.','Lesão externa discreta pode coexistir com dano interno relevante.',true),
c('classificar o evento como trauma leve com base na dimensão da escoriação.','Dimensão da escoriação não representa a energia transferida nem a lesão interna.'),
c('presumir simulação porque os sinais clínicos excedem a marca visível.','Desproporção aparente não demonstra simulação.'),
c('dispensar exame complementar se a pele não apresentar solução de continuidade extensa.','A necessidade de investigação depende do quadro e do mecanismo, não do tamanho da marca.'),
c('atribuir a alteração hemodinâmica ao trauma sem investigar causas alternativas.','A correlação causal exige avaliar outras fontes de instabilidade e dados clínicos.')
],'A extensão da lesão cutânea não mede diretamente a energia nem exclui lesão profunda. A conclusão exige correlação com quadro clínico e investigação adequada.'),
item(287,'Um laudo registra apenas “ferimento no braço”, sem medidas, orientação, morfologia ou localização anatômica precisa. A principal limitação é:',[
c('não permitir revisão suficiente da observação nem análise fundamentada de compatibilidade com hipóteses de mecanismo.','Sem descrição objetiva, leitores posteriores não conseguem reavaliar o achado ou confrontá-lo com hipóteses.',true),
c('impedir a classificação jurídica, que deveria ter sido feita pelo perito examinador.','A limitação central é documental e técnica, não a ausência de classificação jurídica.'),
c('tornar inválida qualquer fotografia produzida durante o exame.','Fotografias podem continuar úteis, embora não substituam a descrição.'),
c('provar que a lesão foi produzida por instrumento cortante.','A descrição insuficiente não identifica o mecanismo.'),
c('demonstrar que o exame foi realizado depois da alta hospitalar.','O texto não permite inferir a cronologia do exame.')
],'Descrição incompleta reduz a reprodutibilidade e dificulta a revisão técnico-pericial. Deve-se registrar características observáveis antes de inferir mecanismo.'),
item(288,'Em pessoa com equimoses de diferentes regiões, fotografias mostram tonalidades distintas. Para discutir a cronologia, o perito deve:',[
c('descrever localização e aspecto, considerar variabilidade individual e evitar atribuir idades precisas apenas pela cor.','Tonalidade não permite datação exata; distribuição e contexto podem apoiar uma avaliação cautelosa.',true),
c('ordenar as lesões da mais antiga à mais recente exclusivamente pela sequência de cores.','A sequência cromática não constitui método seguro de ordenação temporal.'),
c('concluir que todas as lesões ocorreram em momentos diferentes porque têm cores distintas.','Diferença de cor pode decorrer de fatores locais e individuais.'),
c('usar a maior equimose como referência cronológica para todas as demais.','Dimensão não padroniza a evolução temporal das outras lesões.'),
c('desconsiderar a distribuição corporal, pois ela não tem utilidade descritiva.','Distribuição deve ser registrada e pode contribuir com a análise contextual.')
],'Cor e dimensão isoladas não datam equimoses com precisão. O laudo deve descrever localização e aspecto e explicitar os limites da inferência cronológica.'),
item(297,'Em ferimento atribuído a projétil, o aspecto de uma lesão isolada é insuficiente para classificá-la como orifício de saída porque:',[
c('morfologia varia com região e dinâmica; correlacione trajeto, tecidos, vestes e contexto.','Não há uma regra visual única aplicável a todos os casos; a classificação deve ser integrada.',true),
c('o orifício de saída é sempre menor e mais regular que o de entrada.','Dimensões e bordas variam conforme trajetória, deformação, suporte e local anatômico.'),
c('a presença de bordas evertidas estabelece saída independentemente do trajeto.','Eversão pode ser sugestiva, mas não é critério isolado universal.'),
c('a direção do trajeto não pode contribuir para diferenciar entrada e saída.','Trajeto e outros achados contribuem para a interpretação, embora não sejam isoladamente decisivos.'),
c('a roupa não pode apresentar vestígios relevantes para essa classificação.','Vestes podem oferecer vestígios complementares e devem ser correlacionadas ao corpo.')
],'A morfologia cutânea varia e não deve ser tratada como regra absoluta. A classificação considera trajeto, tecidos, vestes, suporte e contexto.'),
item(298,'Em investigação de ferimento, a roupa apresenta ruptura e resíduo compatíveis com contato traumático. A análise médico-legal deve:',[
c('documentar e preservar a peça, registrar posição e orientação e correlacionar seus danos com a lesão corporal e os vestígios do local.','A roupa pode esclarecer alinhamento e transferência de vestígios, desde que preservada e comparada ao corpo.',true),
c('considerar a ruptura prova suficiente de que o ferimento ocorreu naquela posição do corpo.','Ruptura isolada não define posição nem estabelece vínculo unívoco com a lesão.'),
c('lavar a peça antes da comparação para remover contaminantes ambientais.','Lavagem pode remover vestígios e comprometer análises posteriores.'),
c('usar o dano na roupa para identificar automaticamente o instrumento.','Morfologia e resíduo podem orientar, mas raramente identificam sozinhos o instrumento.'),
c('dispensar cadeia de custódia porque a roupa pertence à vítima.','Pertencimento não elimina a necessidade de preservação e rastreabilidade.')
],'Roupas podem conter danos e vestígios complementares. Preservação, registro de orientação e correlação com o corpo são necessários; a peça não determina sozinha a dinâmica.'),
item(299,'Em ferimento penetrante, a direção do trajeto interno diverge da posição final do corpo. A inferência pericial deve:',[
c('considerar posições possíveis durante o evento, mobilidade tecidual e limites dos vestígios antes de propor a dinâmica.','Trajeto anatômico e posição final podem divergir; a reconstrução deve reconhecer mudanças de posição e incerteza.',true),
c('adotar a posição final como posição obrigatória no momento da lesão.','O corpo pode mudar de posição entre o trauma e sua localização.'),
c('interpretar a divergência como prova de manipulação posterior do cadáver.','A divergência pode ter outras explicações e não demonstra manipulação por si só.'),
c('corrigir a direção do trajeto para que coincida com a narrativa inicial.','Narrativa não deve prevalecer sobre achados nem orientar alteração da descrição.'),
c('determinar a posição exata do agressor pela direção anatômica isolada.','Direção isolada não estabelece posição exata de quem produziu a lesão.')
],'A trajetória anatômica precisa ser descrita antes de se reconstruir posições. Mobilidade corporal, flexão, rotação e mudanças posteriores limitam inferências categóricas.')
];

if(edits.length!==50||new Set(edits.map(x=>x.n)).size!==50)throw new Error('Autoria do lote 3 incompleta ou duplicada.');
const ids=new Set(targets),editedIds=new Set(edits.map(x=>`medicina-legal-${String(x.n).padStart(3,'0')}`));
if(ids.size!==editedIds.size||[...ids].some(id=>!editedIds.has(id)))throw new Error('IDs da autoria não correspondem ao plano.');
for(const e of edits){if(e.choices.length!==5||e.choices.filter(x=>x.correct).length!==1||new Set(e.choices.map(x=>x.text)).size!==5)throw new Error(`Alternativas inválidas na questão ${e.n}.`);}
let output;
for(let attempt=0;attempt<2000;attempt++){
 output=edits.map(e=>{const old=byId.get(`medicina-legal-${String(e.n).padStart(3,'0')}`),opts=e.choices.map(x=>({...x}));for(let i=opts.length-1;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{old,e,opts};});
 const ans=output.map(x=>'ABCDE'[x.opts.findIndex(o=>o.correct)]);const counts=Object.fromEntries([...'ABCDE'].map(a=>[a,ans.filter(x=>x===a).length]));let run=1,max=1;for(let i=1;i<ans.length;i++){run=ans[i]===ans[i-1]?run+1:1;max=Math.max(max,run);}if(Object.values(counts).every(x=>x>=6&&x<=14)&&max<=3)break;output=null;
}
if(!output)throw new Error('Não foi possível equilibrar o gabarito aleatório.');
const authored=output.map(({old,e,opts})=>({question:{...old,stem:e.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:e.explanation,contentVersion:'medicina-legal-ajustes-20261210-l3'},decision:'adjusted',changes:{stem:e.stem!==old.stem,options:true,explanation:true},reason:plan.decisions.find(d=>d.id===old.id).reason,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason})),sources:[plan.refs.toxicology,plan.refs.imlGoias,plan.refs.pop]}));
const sourceHash=createHash('sha256').update(JSON.stringify(before)).digest('hex');
const report={date:'2026-12-10',baseline:'a65bbb3',sourceHash,count:50,items:authored};
fs.writeFileSync('relatorios/Autoria_Medicina_Legal_Ajustes_Lote_3_2026-12-10.json',JSON.stringify(report,null,2)+'\n');
fs.writeFileSync('dist/assets/medicina-legal-ajustes-lote3.js','// Medicina Legal: terceiro lote de ajustes; identidade e numeração preservadas.\nexport const medicinaLegalAjustesLote3 = '+JSON.stringify(authored.map(x=>x.question),null,2)+';\n');
console.log(JSON.stringify({count:50,sourceHash,answerDistribution:Object.fromEntries([...'ABCDE'].map(l=>[l,authored.filter(x=>x.question.answer===l).length])),stemAdjusted:authored.filter(x=>x.changes.stem).length},null,2));
