import fs from 'node:fs';
import {randomInt,createHash} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const plan=JSON.parse(fs.readFileSync('relatorios/Analise_Medicina_Legal_2026-12-05.json'));
const ids=plan.lots[3].ids,old=questionBank.questions.filter(q=>ids.includes(q.id));
if(ids.length!==33||old.length!==33||new Set(old.map(q=>q.id)).size!==33)throw new Error('Lote 4 deve corresponder aos 33 IDs previstos.');
const c=(text,reason,correct=false)=>({text,reason,correct});
const make=(n,choices,explanation)=>({n,choices,explanation});
const rows=[
make(305,[
c('obstrução das vias aéreas por meio externo aplicado à boca e ao nariz.','A oclusão externa das aberturas respiratórias caracteriza mecanismo de sufocação direta.',true),
c('impacto torácico que impede os movimentos ventilatórios sem obstruir as aberturas respiratórias.','Descreve compressão torácica, mecanismo distinto de oclusão direta da boca e do nariz.'),
c('aspiração de conteúdo para a árvore brônquica após perda dos reflexos protetores.','Corresponde a obstrução interna por aspiração, não à oclusão externa dos orifícios respiratórios.'),
c('redução do oxigênio ambiental em recinto fechado com atmosfera irrespirável.','Indica mecanismo de confinamento ou atmosfera deficiente, sem oclusão externa da boca e do nariz.'),
c('compressão cervical que reduz o fluxo sanguíneo e pode comprometer a ventilação.','Refere-se a constrição cervical, mecanismo diverso da sufocação direta.')
],'Na sufocação direta, um agente externo impede a entrada de ar pela boca e pelo nariz. Obstrução interna, compressão torácica, confinamento e constrição cervical são mecanismos diferentes.'),
make(306,[
c('compressão do tórax, obstrução das vias aéreas por material e condições do soterramento, isoladas ou combinadas.','Recobrimento pode limitar a ventilação e obstruir a via aérea; a causa concreta depende do cenário e dos achados.',true),
c('aspiração de água como mecanismo necessário sempre que há material particulado.','Soterramento não implica submersão nem torna afogamento requisito.'),
c('hipóxia por ambiente fechado, independentemente da profundidade e da posição do corpo.','Confinamento não explica todos os soterramentos; compressão e obstrução também podem atuar.'),
c('asfixia por compressão torácica, demonstrada apenas pela presença de marcas externas.','Marcas externas não demonstram sozinhas compressão fatal ou excluem obstrução.'),
c('obstrução por partículas, que permite concluir a causa sem avaliar ventilação e lesões associadas.','Obstrução pode contribuir, mas não dispensa avaliação de compressão, ambiente e outros fatores.')
],'No soterramento, mais de um mecanismo pode comprometer a respiração. A interpretação exige integrar material, posição, sinais de compressão, obstrução e condições ambientais.'),
make(308,[
c('a ventilação é insuficiente para a ocupação e a atmosfera pode sofrer deficiência de oxigênio ou acúmulo de contaminantes.','Risco decorre das condições atmosféricas e de renovação do ar, não da aparência ou iluminação do recinto.',true),
c('o volume do recinto é pequeno, mesmo com renovação de ar adequada e composição atmosférica preservada.','Dimensão isolada não demonstra risco asfíxico sem avaliar ventilação e composição do ar.'),
c('a concentração de qualquer gás inerte supera a do oxigênio, ainda que a pressão parcial permaneça adequada.','Proporção de um gás isolada não basta; é necessário considerar a fração e a pressão parcial de oxigênio.'),
c('a pessoa apresenta lesão externa, ainda que a avaliação do ambiente não indique alteração respiratória.','Lesão externa não caracteriza, por si, mecanismo asfíxico por confinamento.'),
c('o ambiente está fechado, independentemente de ocupação, duração e troca gasosa.','Fechamento não é suficiente sem considerar renovação do ar, ocupação e tempo de exposição.')
],'Confinamento é avaliado pelas condições de ventilação, ocupação, duração e composição atmosférica. O fato de o local estar fechado ou ser pequeno não basta para caracterizar risco.'),
make(311,[
c('trajeto, direção, continuidade, largura, profundidade, aspecto das bordas e alterações dos tecidos adjacentes.','Esses dados descrevem o achado observado e permitem posterior confronto com os demais vestígios.',true),
c('a hipótese de intenção, a posição final do corpo e o tipo penal sugerido pela investigação.','São inferências ou dados contextuais, não características morfológicas do sulco.'),
c('a identificação do material do laço a partir da largura e da coloração da marca.','Largura e cor não identificam univocamente o material que produziu o sulco.'),
c('a classificação entre enforcamento e estrangulamento apenas pela orientação do sulco.','Orientação pode ser informativa, mas não classifica sozinha o mecanismo.'),
c('o intervalo pós-morte calculado pela profundidade, sem correlação com outros achados.','Profundidade não fornece cronologia exata e não substitui a avaliação tanatológica.')
],'A descrição do sulco deve separar observações morfológicas de inferências sobre mecanismo, intenção ou cronologia. A conclusão depende da correlação com laço, corpo, necropsia e local.'),
make(313,[
c('correlacionar morfologia externa, dissecção cervical, achados internos e vestígios do local antes de classificar o mecanismo.','Uma marca isolada pode ter diferentes causas; a distinção requer exame interno e contexto.',true),
c('classificá-la como enforcamento quando o sulco ascende, mesmo sem examinar o ponto de suspensão.','A direção é sugestiva, mas não suficiente para classificar a dinâmica sem avaliar laço e local.'),
c('defini-la como esganadura quando há equimose adjacente, independentemente da dissecção.','Equimose não é específica de compressão manual nem exclui outros mecanismos.'),
c('considerá-la pós-morte se não houver fratura do hioide, sem avaliar tecidos moles.','Ausência de fratura não estabelece produção post mortem; tecidos moles e outros dados também importam.'),
c('usar a fotografia da marca como substituto do exame cervical e da documentação do contexto.','Fotografia complementa, mas não substitui dissecção e análise circunstancial.')
],'Morfologia externa não resolve isoladamente a natureza de uma marca cervical. A avaliação integra dissecção, estruturas profundas, laço e elementos do local.'),
make(314,[
c('estudo dos fenômenos relacionados à morte, das transformações cadavéricas e de sua interpretação pericial.','Tanatologia médico-legal examina a morte e alterações do cadáver relevantes à perícia.',true),
c('análise exclusiva da causa jurídica da morte e da responsabilidade de terceiros.','Essas são conclusões jurídico-investigativas, não o objeto exclusivo da Tanatologia.'),
c('identificação humana por comparação genética, sem considerar fenômenos cadavéricos.','Identificação é domínio relacionado, mas não esgota o campo tanatológico.'),
c('classificação de lesões traumáticas em pessoas vivas, com exclusão dos fenômenos pós-morte.','Traumatologia é área distinta, e Tanatologia inclui alterações cadavéricas.'),
c('determinação do horário exato do óbito por um sinal isolado observado na necropsia.','A estimativa temporal é aproximada e integrada; não há sinal universal que fixe hora exata.')
],'Tanatologia Forense estuda fenômenos da morte, alterações cadavéricas e seu valor pericial. A estimativa do intervalo pós-morte é apenas uma parte e não determina horário exato por um achado isolado.'),
make(316,[
c('livores, resfriamento e rigidez cadavéricos, considerados conforme a fase e as condições ambientais.','São fenômenos abióticos consecutivos clássicos, embora sua expressão e evolução variem.',true),
c('autólise, putrefação e esqueletização, que correspondem a transformações destrutivas progressivas.','Essas alterações são fenômenos transformativos, não o conjunto abiótico consecutivo.'),
c('espasmo cadavérico, rigidez e reação inflamatória vital, todos de início simultâneo.','Espasmo é fenômeno distinto; reação inflamatória é vital e não fenômeno abiótico consecutivo.'),
c('desidratação, mumificação e adipocera, independentemente da causa e do ambiente.','Mumificação e adipocera são transformações conservadoras, não a classificação abiótica consecutiva.'),
c('resfriamento e putrefação, que se instalam com a mesma origem fisiopatológica.','Resfriamento é fenômeno abiótico; putrefação é transformação destrutiva por processos autolíticos e microbianos.')
],'Resfriamento, rigidez e livores são fenômenos abióticos consecutivos. Putrefação e mumificação pertencem a processos transformativos e não devem ser agrupados sob o mesmo critério.'),
make(317,[
c('combinar temperatura corporal e ambiental com vestes, massa, superfície de contato e condições do local, reportando uma faixa estimada.','O resfriamento depende de múltiplas variáveis e deve ser interpretado como estimativa, não como relógio exato.',true),
c('aplicar uma taxa fixa de queda térmica sem ajustar ambiente ou características corporais.','Taxa constante não se aplica universalmente porque troca térmica depende do corpo e do ambiente.'),
c('usar somente a temperatura ambiente, pois a temperatura corporal deixa de ser mensurável após a morte.','A temperatura corporal continua sendo dado relevante, embora exija correlação ambiental.'),
c('converter a temperatura retal em hora do óbito sem estimar incerteza ou condições prévias.','Uma medida isolada não determina horário e requer contexto e método apropriado.'),
c('desconsiderar vestes e superfície de apoio para evitar variáveis subjetivas no cálculo.','Vestes e contato alteram a perda de calor e devem ser registrados quando relevantes.')
],'A perda de calor é influenciada por fatores ambientais e individuais. A temperatura auxilia a estimar um intervalo quando integrada a outras informações, com incerteza explicitada.'),
make(318,[
c('sedimentação gravitacional de sangue em regiões declivosas após a cessação da circulação, com distribuição dependente da posição.','A estase gravitacional explica a formação e a localização dos livores cadavéricos.',true),
c('extravasamento vital de sangue causado por ruptura de vasos no tecido traumatizado.','Isso descreve equimose ou hemorragia traumática, não livores por sedimentação.'),
c('contração de fibras musculares que desloca sangue para os planos superficiais.','A rigidez muscular não é o mecanismo de formação dos livores.'),
c('transformação química da hemoglobina em pigmento de putrefação antes da cessação da circulação.','Livores se relacionam à estase sanguínea pós-morte e não exigem putrefação prévia.'),
c('pressão do solo que produz infiltração hemorrágica localizada em todos os pontos de contato.','Áreas de pressão podem apresentar palidez de contato; isso não explica a sedimentação gravitacional geral.')
],'Livores decorrem de estase e sedimentação gravitacional do sangue após cessar a circulação. Sua distribuição pode sugerir posição, mas deve ser correlacionada com outros dados.'),
make(319,[
c('enrijecimento muscular post mortem associado ao esgotamento de ATP e à persistência temporária das pontes actina-miosina.','A depleção de ATP participa da manutenção da contração até a decomposição das estruturas musculares.',true),
c('contração voluntária mantida por atividade neural residual que persiste por horas.','Rigidez cadavérica não depende de comando neural voluntário persistente.'),
c('encurtamento muscular causado por hemorragia e infiltração vital nos membros.','Hemorragia vital é fenômeno distinto e não explica a rigidez generalizada.'),
c('deposição mineral em fibras musculares provocada pelo resfriamento do corpo.','Resfriamento não causa mineralização muscular como mecanismo de rigor.'),
c('espasmo localizado produzido necessariamente no instante do óbito e preservado em todos os músculos.','Espasmo cadavérico é fenômeno diferente e não explica a rigidez progressiva generalizada.')
],'A rigidez decorre de alterações bioquímicas após a morte, particularmente da depleção de ATP e da persistência da interação contrátil. Seu início e resolução variam.'),
make(320,[
c('decomposição progressiva dos tecidos por autólise e ação microbiana, modulada pelo ambiente e pelas condições do corpo.','Putrefação resulta de processos autolíticos e microbianos cuja velocidade depende de condições externas e individuais.',true),
c('reação inflamatória vital que organiza a reparação tecidual após uma lesão.','Inflamação é resposta biológica em vida, não decomposição cadavérica.'),
c('transformação conservadora por dessecação que produz mumificação sem atividade microbiana.','Mumificação é processo conservador e distinto da putrefação.'),
c('coagulação sanguínea localizada que ocorre exclusivamente em regiões declivosas.','Coágulos e livores não explicam a decomposição dos tecidos.'),
c('processo que depende apenas da temperatura, sem influência de umidade, oxigênio ou insetos.','Temperatura é relevante, mas não é o único fator ambiental que condiciona a decomposição.')
],'Putrefação envolve autólise e atividade microbiana, com velocidade influenciada por temperatura, umidade, acesso de insetos e características do corpo.'),
make(321,[
c('integração de fenômenos cadavéricos com ambiente, achados da necropsia, histórico e incerteza própria de cada método.','Cronotanatognose é estimativa inferencial que exige convergência de dados e explicitação dos limites.',true),
c('determinação por um sinal isolado escolhido conforme sua aparência mais evidente.','Fenômeno isolado sofre variações e não sustenta sozinho estimativa precisa.'),
c('uso do relato testemunhal como substituto dos fenômenos observados no corpo.','Relatos são contexto importante, mas não substituem a análise dos achados cadavéricos.'),
c('cálculo baseado exclusivamente em rigidez, sem examinar temperatura e ambiente.','A rigidez não deve ser empregada isoladamente e também varia com condições individuais.'),
c('conversão direta da idade da vítima em velocidade de instalação dos fenômenos.','Idade pode ser contextual, mas não determina diretamente a cronologia cadavérica.')
],'A estimativa do intervalo pós-morte é construída pela convergência de fenômenos, ambiente e circunstâncias. Deve ser apresentada como intervalo ou faixa compatível com os limites técnicos.'),
make(322,[
c('confrontar sinais macroscópicos e histológicos, se indicados, com cronologia, distribuição e alterações post mortem do tecido.','A vitalidade pode exigir integração de morfologia, histologia e contexto temporal.',true),
c('classificar a lesão pela cor, sem considerar profundidade ou distribuição.','Cor isolada não distingue com segurança reação vital de alteração post mortem.'),
c('usar a posição do corpo como critério suficiente para determinar vitalidade.','Posição pode contextualizar, mas não demonstra resposta orgânica no local da lesão.'),
c('considerar qualquer hemorragia como infiltração vital, mesmo sem avaliar o tecido.','Sangue pode migrar ou se acumular após a morte; infiltração e contexto devem ser avaliados.'),
c('inferir vitalidade pela categoria penal atribuída ao evento.','Enquadramento jurídico não constitui critério anatomopatológico.')
],'A distinção entre lesão vital e alteração post mortem requer exame morfológico e, quando pertinente, histologia. Cronologia e condições do cadáver limitam a interpretação.'),
make(323,[
c('mudança de posição após a sedimentação dos livores é uma hipótese, a ser ponderada com fixação, distribuição, pressão e cenário.','A discrepância pode indicar mudança de posição, mas não é conclusiva sem avaliar fixação e fatores locais.',true),
c('o horário exato da morte, pois a distribuição estabelece uma escala cronológica fixa.','Livores não fornecem horário exato e sua evolução varia.'),
c('a causa do óbito, já que posição e tonalidade são específicas de cada mecanismo.','Distribuição de livores não identifica causa de morte.'),
c('a ausência de circulação no momento da morte, sem necessidade de outros achados.','Livores são fenômeno post mortem, mas a discrepância não permite inferir isoladamente circunstância ou momento.'),
c('a manipulação criminosa do corpo, independentemente da documentação do local.','Mudança de posição pode ter explicações diversas e não prova manipulação criminosa.')
],'Livores incompatíveis com a posição final podem sugerir mudança de posição, mas dependem da fase de fixação, das áreas de pressão e do exame do local.'),
make(324,[
c('comparar características individualizantes com referência confiável, por método adequado e com limites explicitados.','Identificação exige elementos individualizantes e comparação apropriada ao estado dos vestígios.',true),
c('atribuir nome civil a partir de qualquer objeto pessoal encontrado junto ao corpo.','Objeto pode ter sido deslocado ou pertencer a terceiro; não prova identidade sozinho.'),
c('determinar a causa da morte por correspondência entre sinais e dados cadastrais.','Identidade e causa da morte são questões periciais distintas.'),
c('substituir necropsia e cadeia de custódia quando há reconhecimento por familiar.','Reconhecimento pode orientar, mas não elimina procedimentos técnicos e documentação.'),
c('definir a responsabilidade penal de pessoa identificada no exame.','Identificação não determina autoria ou responsabilidade penal.')
],'Identificação humana busca estabelecer identidade por comparação tecnicamente sustentada. Ela não se confunde com causa de morte, reconhecimento informal ou atribuição de responsabilidade.'),
make(325,[
c('conjunto de atributos que individualiza uma pessoa e permite distingui-la de outras, cuja comprovação depende de dados comparativos.','Identidade é individualização; a conclusão exige evidência adequada e não apenas um nome informado.',true),
c('o nome civil constante de um documento, ainda que não se demonstre que o documento pertença ao corpo.','O nome não comprova por si só que o documento corresponde à pessoa examinada.'),
c('o perfil biológico estimado por sexo, idade e estatura, suficiente para individualização nominal.','Perfil biológico auxilia a busca, mas não equivale automaticamente à identidade civil.'),
c('a aparência facial reconhecida por conhecido, independentemente da condição do cadáver.','Reconhecimento visual tem limitações e pode exigir confirmação técnica.'),
c('a causa e a circunstância da morte, consideradas atributos únicos do indivíduo.','Causa e circunstância não definem identidade individual.')
],'Identidade corresponde à individualização da pessoa. Perfil biológico, documento ou reconhecimento podem contribuir, mas a confirmação depende de correspondência e confiabilidade.'),
make(326,[
c('padrões de cristas papilares podem ser individualizantes e comparados com impressões de referência, conforme qualidade e adequação técnica.','A comparação de padrões papilares pode contribuir à identificação quando há material suficiente e referência confiável.',true),
c('a cor e a forma geral dos dedos permitem atribuir identidade sem impressão de referência.','Características gerais não oferecem individualização comparativa suficiente.'),
c('qualquer impressão parcial possibilita identificação conclusiva, mesmo com distorção ou contaminação.','Qualidade, quantidade de detalhes e distorção afetam a conclusão.'),
c('o método se aplica apenas a pessoa viva, pois a pele cadavérica não preserva cristas papilares.','Em certas condições, impressões podem ser obtidas de cadáveres; a viabilidade depende do estado dos tecidos.'),
c('um registro papilar elimina a necessidade de documentar coleta, origem e cadeia de custódia.','A rastreabilidade permanece essencial para garantir que a impressão pertence ao vestígio examinado.')
],'Papiloscopia compara características das cristas papilares com material de referência. A força da conclusão depende da qualidade do vestígio e da documentação do processo.'),
make(327,[
c('confronto de características dentárias observadas com registros ante mortem confiáveis, considerando tratamentos e variações documentadas.','A comparação odontológica depende de dados individualizantes registrados antes da morte e de achados post mortem.',true),
c('estimativa de grupo sanguíneo a partir da forma das arcadas, sem material comparativo.','Morfologia dentária não determina grupo sanguíneo nem substitui confronto.'),
c('reconhecimento por fotografia do sorriso, considerado definitivo sem exame odontológico.','Imagem pode orientar, mas não substitui análise e comparação de registros.'),
c('atribuição de profissão pela presença de desgaste dentário compatível com determinada atividade.','Desgaste não identifica profissão de modo individualizante.'),
c('comparação com ficha odontológica sem conferir origem, qualidade ou período do registro.','Registros precisam ser autênticos, legíveis e contextualizados para uma comparação confiável.')
],'A identificação odontológica depende do confronto entre achados e documentação ante mortem. Autenticidade, qualidade e particularidades dos registros influenciam a conclusão.'),
make(328,[
c('haver material questionado adequado e amostra de referência cuja origem e relação sejam documentadas.','Identificação genética compara perfis e requer vestígio e referência confiáveis, com rastreabilidade.',true),
c('o DNA questionado ser suficiente, mesmo sem referência ou banco de comparação pertinente.','Perfil sem referência pode não individualizar uma pessoa específica.'),
c('o laudo estabelecer simultaneamente identidade, causa da morte e circunstância jurídica.','O exame genético pode responder à identidade, mas não resolve automaticamente causa ou natureza jurídica.'),
c('a amostra ser coletada sem controle de contaminação, pois a análise detecta qualquer mistura.','Mistura e contaminação podem dificultar ou comprometer a interpretação.'),
c('qualquer correspondência genética indicar parentesco exato, sem considerar hipótese e população de referência.','A força estatística da correspondência depende da hipótese comparativa e do tratamento populacional adequado.')
],'O DNA pode apoiar identificação quando há amostra adequada e referência comparativa. A inferência depende de hipótese, qualidade, controles e cadeia de custódia.'),
make(329,[
c('analisar restos humanos e estimar componentes do perfil biológico, com métodos e margens de incerteza explicitados.','Antropologia forense contribui para caracterização de restos e estimativas, sem converter perfil em nome civil.',true),
c('atribuir identidade civil e causa de morte apenas pela estimativa de sexo e estatura.','Perfil biológico não individualiza nominalmente nem determina causa de morte.'),
c('determinar ancestralidade como categoria fixa e suficiente para identificar uma pessoa.','Estimativas populacionais não são categorias determinísticas nem substituem comparação individual.'),
c('concluir autoria penal a partir de lesões ósseas sem integrar outras evidências.','Lesões podem informar trauma, mas não identificam por si sós autor.'),
c('substituir análise genética em todos os casos de restos esqueletizados.','Antropologia e genética são métodos complementares; nenhum substitui universalmente o outro.')
],'Antropologia forense caracteriza restos humanos e estima aspectos do perfil biológico dentro dos limites dos métodos. Estimativas não equivalem a identificação civil nem a atribuição de causa ou autoria.'),
make(330,[
c('dado orientador cuja confiabilidade depende das condições do corpo e que pode exigir confirmação por método identificatório apropriado.','Alterações faciais e condições de observação limitam o reconhecimento visual; confirmação pode ser necessária.',true),
c('prova identificatória definitiva mesmo em decomposição, trauma facial ou intervalo prolongado.','Essas condições podem comprometer a confiabilidade do reconhecimento.'),
c('método que substitui necessariamente impressões, odontologia ou genética sempre que há familiar presente.','A presença de familiar não torna o reconhecimento superior ou substitutivo dos métodos técnicos.'),
c('procedimento que dispensa registro de quem reconheceu e das condições da observação.','A documentação das circunstâncias do reconhecimento permite avaliar seus limites.'),
c('critério para determinar causa da morte quando o reconhecedor conhece a vítima.','Conhecimento da identidade não fornece conclusão sobre causa da morte.')
],'Reconhecimento visual pode orientar a investigação, mas sua confiabilidade varia com a condição do cadáver e o contexto. O procedimento e eventuais confirmações devem ser documentados.'),
make(331,[
c('combinar métodos viáveis, como odontologia, genética e papiloscopia se preservada, conforme o estado dos restos e referências disponíveis.','A estratégia deve adequar métodos às estruturas preservadas e aos dados comparativos disponíveis.',true),
c('priorizar reconhecimento facial, ainda que a carbonização tenha destruído traços identificadores.','Carbonização pode inviabilizar ou reduzir a confiabilidade do reconhecimento visual.'),
c('usar exclusivamente impressões digitais, independentemente da preservação cutânea.','A disponibilidade de papilas depende do estado dos tecidos; outros métodos podem ser necessários.'),
c('identificar a pessoa pelo local do incêndio e por objetos próximos, sem comparação técnica.','Local e objetos são indícios contextuais, não prova individualizante por si sós.'),
c('inferir a identidade pela causa do incêndio e pela posição do corpo.','Dinâmica do incêndio e posição não estabelecem identidade.')
],'Em corpo carbonizado, a identificação depende do que foi preservado. Odontologia, DNA e impressões podem ser úteis conforme o caso, associados a referências confiáveis.'),
make(332,[
c('indícios contextuais que orientam a investigação, mas devem ser confrontados com método identificatório e cadeia de custódia.','Documentos próximos podem pertencer a terceiro ou ter sido deslocados; confronto técnico evita identificação prematura.',true),
c('prova conclusiva de identidade quando o nome coincide com a hipótese investigativa.','Coincidência de nome não demonstra que o documento pertence ao corpo.'),
c('material sem valor pericial, pois documentos nunca contribuem para identificar cadáveres.','Documentos podem orientar hipóteses, embora não sejam conclusivos sem confirmação.'),
c('substitutos de confronto odontológico ou genético sempre que estiverem legíveis.','Legibilidade não transforma documento em método individualizante suficiente.'),
c('elementos que demonstram causa de morte quando encontrados junto ao corpo.','Documento de identidade não informa necessariamente a causa do óbito.')
],'Documentos e objetos pessoais orientam a investigação, mas sua associação ao corpo precisa ser confirmada. A presença no local não assegura pertencimento ou identidade.'),
make(333,[
c('rastrear coleta, acondicionamento, transferências, processamento e vínculo entre vestígio, referência e resultado.','Cadeia de custódia documenta o percurso do vestígio e sustenta sua rastreabilidade.',true),
c('aumentar a quantidade de material genético disponível para amplificação.','Rastreabilidade não altera a quantidade de DNA nem substitui controle analítico.'),
c('dispensar controles de contaminação porque todas as transferências foram registradas.','Registro de custódia não substitui controles laboratoriais.'),
c('demonstrar parentesco sem definir a hipótese comparativa ou a origem da referência.','A cadeia registra o percurso, mas não substitui a análise estatística e a hipótese genética.'),
c('garantir por si só que a conclusão laboratorial esteja tecnicamente correta.','Cadeia de custódia protege identidade do vestígio, mas não garante validade analítica por si.')
],'A cadeia de custódia permite acompanhar e documentar o vestígio em cada etapa. Ela não substitui validação do método, controles laboratoriais ou interpretação estatística.'),
make(334,[
c('comparação documentada entre vestígio questionado e referência confiável, com método adequado e limites explicitados.','Identificação robusta depende de confronto tecnicamente válido e de dados individualizantes.',true),
c('semelhança geral entre idade aparente, estatura e descrição de uma pessoa desaparecida.','Características gerais podem orientar, mas não individualizam de forma suficiente.'),
c('impressão subjetiva do examinador, desde que compatível com a hipótese inicial.','A hipótese não substitui método comparativo reproduzível e documentado.'),
c('coincidência entre local de encontro e último local conhecido da pessoa.','Proximidade geográfica pode orientar, mas não comprova identidade.'),
c('relato familiar não registrado, mesmo sem dados comparativos ou material biológico.','Relato pode apoiar a busca, mas precisa ser avaliado junto a evidências verificáveis.')
],'A conclusão identificatória deve apoiar-se em método comparativo, referência confiável e registro auditável. Semelhanças contextuais ajudam a orientar, mas não bastam para confirmar identidade.'),
make(337,[
c('à qualidade e quantidade dos vestígios, à adequação do método comparativo e à incerteza reconhecida.','A conclusão deve refletir o alcance real do material e do método, não a urgência do caso.',true),
c('à urgência administrativa para encerrar a investigação, mesmo com material incompleto.','Urgência não aumenta a força identificatória da evidência.'),
c('ao reconhecimento de pessoa próxima, sem avaliar condições ou confirmação independente.','Reconhecimento é suscetível a limitações e pode exigir confirmação.'),
c('à hipótese de identidade formulada antes da análise, que orienta a leitura do resultado.','A hipótese não deve enviesar a interpretação dos dados.'),
c('ao número de métodos usados, mesmo quando todos dependem da mesma referência inadequada.','Quantidade de exames não corrige referência deficiente ou dependência entre métodos.')
],'O alcance da conclusão depende da qualidade do vestígio, do método, da referência e das incertezas. Multiplicar exames sem referência adequada não torna o resultado robusto.'),
make(341,[
c('temperatura e umidade do ambiente, vestes, posição, superfície de contato e condições observadas na chegada.','Essas variáveis influenciam a interpretação dos fenômenos cadavéricos e devem ser registradas.',true),
c('apenas a estimativa de hora do óbito, sem descrição das condições do local.','A estimativa não substitui dados ambientais que podem explicá-la ou limitá-la.'),
c('somente a temperatura corporal, considerada independente de vestes e ambiente.','Temperatura corporal deve ser relacionada a variáveis ambientais e corporais.'),
c('a causa jurídica provável, pois ela determina a evolução das alterações.','Classificação jurídica não substitui observação das condições ambientais.'),
c('a conclusão final antes de registrar os achados, para evitar alteração da hipótese.','A documentação deve anteceder inferências e preservar observações originais.')
],'A interpretação de fenômenos cadavéricos depende de dados ambientais e da posição do corpo. Registrar essas condições permite contextualizar alterações e limites de estimativa.'),
make(342,[
c('temperatura, umidade, ventilação, acesso de insetos, vestes, massa corporal e condições do local.','Decomposição resulta da interação de fatores ambientais e características do corpo.',true),
c('somente a temperatura, pois os demais fatores não alteram atividade microbiana.','Umidade, ventilação, insetos e condições do corpo também podem modificar a decomposição.'),
c('a idade cronológica, que determina de modo uniforme a velocidade de putrefação.','Idade isolada não fixa velocidade de decomposição.'),
c('a posição de encontro, que define o estágio independentemente do ambiente.','Posição pode afetar exposição e contato, mas não determina sozinha o estágio.'),
c('a quantidade de testemunhas e o tempo até a requisição pericial.','Esses dados não substituem fatores ambientais e biológicos que influenciam a decomposição.')
],'A intensidade da putrefação varia conforme ambiente e características do cadáver. Por isso, estágio de decomposição não funciona como marcador cronológico rígido.'),
make(343,[
c('fichas clínicas, odontogramas, radiografias e registros de tratamentos cuja origem e temporalidade possam ser verificadas.','Documentos odontológicos comparáveis fornecem características individualizantes ante mortem.',true),
c('relato oral de familiar sobre extrações e restaurações, sem documentação ou confronto.','Relato pode orientar a busca, mas não substitui dados comparativos verificáveis.'),
c('fotografia do local do óbito sem visualização detalhada das estruturas dentárias.','Imagem de cenário não oferece registro odontológico comparável.'),
c('radiografia post mortem isolada, sem dados ante mortem ou hipótese comparativa.','Achado post mortem sem referência não estabelece correspondência individual.'),
c('causa presumida da morte e descrição de vestuário, sem registros dentários.','Causa e vestuário não substituem o confronto odontológico.')
],'A comparação odontológica exige dados ante mortem que possam ser relacionados aos achados post mortem. Origem, legibilidade e período do registro precisam ser avaliados.'),
make(344,[
c('avaliar controles, possibilidade de mistura, origem e percurso da amostra antes de interpretar o perfil genético.','Contaminação pode introduzir material exógeno e exige revisar controles e cadeia de custódia.',true),
c('considerar a mistura como confirmação automática de parentesco entre os contribuidores.','Mistura não estabelece parentesco sem análise de perfis e hipóteses comparativas.'),
c('atribuir o perfil minoritário à pessoa investigada por corresponder à expectativa do caso.','Atribuição não pode ser guiada pela hipótese; precisa de critérios analíticos e controles.'),
c('repetir a mesma amplificação sem revisar coleta, controles e possibilidade de contaminação.','Repetição sem investigar a fonte pode reproduzir o problema.'),
c('descartar toda a evidência sem documentar a não conformidade ou as limitações.','A limitação deve ser registrada e seu impacto técnico avaliado.')
],'Contaminação pode produzir perfis mistos ou atribuição indevida. O laboratório deve revisar controles, origem e cadeia de custódia e explicitar o efeito sobre a interpretação.'),
make(345,[
c('como intervalo ou faixa estimada, indicando método, elementos observados e limitações relacionados à preservação.','Métodos antropológicos fornecem estimativas com incerteza que deve acompanhar a conclusão.',true),
c('como idade cronológica exata, desde que se use mais de um marcador ósseo.','Vários marcadores não eliminam variabilidade nem garantem idade exata.'),
c('como identidade civil provável, quando a faixa coincide com uma pessoa desaparecida.','Faixa etária não individualiza nominalmente uma pessoa.'),
c('sem menção ao estado de preservação, porque a técnica corrige toda perda de informação.','Preservação condiciona os elementos disponíveis e deve ser informada.'),
c('como valor único, sem incerteza, para facilitar confronto com cadastros.','Precisão artificial pode induzir identificação equivocada; a incerteza deve ser explicitada.')
],'Estimativas de idade em restos esqueléticos variam conforme método, preservação e população de referência. É necessário apresentar intervalo ou faixa e explicitar limitações.'),
make(346,[
c('selecionar métodos compatíveis com a preservação, obter referências comparativas e documentar limites e cadeia de custódia.','A estratégia deve partir do estado do vestígio e da disponibilidade de material comparativo confiável.',true),
c('adotar documentos encontrados junto aos restos como confirmação, sem confronto com familiares ou registros.','Documentos são indícios contextuais, não confirmação independente.'),
c('escolher um método único antes de avaliar preservação e materiais de referência.','A viabilidade depende do estado dos vestígios e das referências disponíveis.'),
c('usar a hipótese policial como padrão comparativo quando não há material ante mortem.','Hipótese investigativa não é referência identificatória.'),
c('definir identidade pela causa presumida do evento e pelo local onde os restos foram encontrados.','Causa e localização não individualizam por si só os restos humanos.')
],'Restos sem identificação visual demandam métodos escolhidos conforme preservação e referências. Hipótese investigativa, local e objetos próximos não substituem comparação técnica.'),
make(349,[
c('distintas: a identificação estabelece quem é a pessoa; a causa de morte explica o processo que levou ao óbito.','São perguntas periciais diferentes, respondidas por evidências e métodos que podem se complementar.',true),
c('equivalentes, pois estabelecer identidade determina automaticamente a causa do óbito.','Conhecer a identidade não determina o mecanismo ou a causa da morte.'),
c('dependentes do mesmo método, de modo que DNA resolve ambas as conclusões.','DNA pode auxiliar na identidade, mas não estabelece por si só causa de morte.'),
c('dispensáveis quando o corpo é reconhecido por familiar ou encontrado em endereço conhecido.','Reconhecimento e localização não substituem as conclusões médico-legais pertinentes.'),
c('definidas em conjunto por qualquer documento pessoal encontrado com o cadáver.','Documento pode orientar a identidade, mas não resolve causa da morte e exige confirmação.')
],'Identificação e causa de morte são conclusões distintas. Podem compartilhar informações do caso, mas cada uma exige evidências e método compatíveis com a pergunta pericial.')
];
if(rows.length!==33||new Set(rows.map(x=>x.n)).size!==33)throw new Error('Lote 4 incompleto ou duplicado.');
for(const r of rows)if(r.choices.length!==5||r.choices.filter(x=>x.correct).length!==1||r.choices.some(x=>x.reason.length<20))throw new Error(`Questão ${r.n} contém alternativa ou justificativa inválida.`);
const byN=new Map(old.map(q=>[q.number,q]));let mix;
for(let trial=0;trial<3000;trial++){
 mix=rows.map(r=>{const q=byN.get(r.n),opts=r.choices.map(x=>({...x}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{q,r,opts};});
 const ans=mix.map(x=>'ABCDE'[x.opts.findIndex(y=>y.correct)]),counts=Object.fromEntries([...'ABCDE'].map(a=>[a,ans.filter(k=>k===a).length]));let run=1,max=1;for(let i=1;i<ans.length;i++){run=ans[i]===ans[i-1]?run+1:1;max=Math.max(max,run);}if(Object.values(counts).every(n=>n>=4&&n<=9)&&max<=3)break;mix=null;
}
if(!mix)throw new Error('Distribuição de gabarito não balanceada.');
const authored=mix.map(({q,r,opts})=>({question:{...q,options:opts.map((x,i)=>({letter:'ABCDE'[i],text:x.text})),answer:'ABCDE'[opts.findIndex(x=>x.correct)],explanation:r.explanation,contentVersion:'medicina-legal-ajustes-20261210-l4'},decision:'adjusted',changes:{stem:false,options:true,explanation:r.explanation!==q.explanation},reason:plan.decisions.find(d=>d.id===q.id).reason,rationales:opts.map((x,i)=>({letter:'ABCDE'[i],correct:x.correct,reason:x.reason})),sources:q.number<314?['https://goias.gov.br/policiacientifica/wp-content/uploads/sites/63/2017/06/Manual.pop_.iml_.pdf','https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/analise-e-pesquisa/pop/pops-pericia-criminal-2024-medicina-legal-vol-7-pdf.pdf']:['https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/analise-e-pesquisa/pop/pops-pericia-criminal-2024-medicina-legal-vol-7-pdf.pdf','https://goias.gov.br/policiacientifica/wp-content/uploads/sites/63/2017/06/Manual.pop_.iml_.pdf']}));
const hash=createHash('sha256').update(JSON.stringify(old)).digest('hex');
const report={date:'2026-12-10',baseline:'a7b2466',sourceHash:hash,count:33,items:authored};
fs.writeFileSync('relatorios/Autoria_Medicina_Legal_Ajustes_Lote_4_2026-12-10.json',JSON.stringify(report,null,2)+'\n');
fs.writeFileSync('dist/assets/medicina-legal-ajustes-lote4.js','// Medicina Legal: quarto lote de ajustes; identidade e numeração preservadas.\nexport const medicinaLegalAjustesLote4 = '+JSON.stringify(authored.map(x=>x.question),null,2)+';\n');
console.log({count:33,sourceHash:hash,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,authored.filter(x=>x.question.answer===l).length])),preservedStems:33});
