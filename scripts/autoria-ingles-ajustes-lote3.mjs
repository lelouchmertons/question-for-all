import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,area,topic,stem,options,explanation,reasons)=>rows.push({n,area,topic,stem,options,explanation,reasons});
// Textos de avaliação originais e hipotéticos; a resposta depende do próprio item.
// A primeira opção é a correta antes do embaralhamento; quatro razões seguem a ordem dos distratores.
add(92,'Question tags','Hardly any e polaridade',`Use an ordinary opposite-polarity confirmation tag, not an echo expressing surprise: "Hardly any of the participants had read the revised instructions, ___?" Which completion reflects the clause's meaning and auxiliary?`,[
'had they', 'hadn’t they', 'did they', 'had it', 'were they'
], 'Hardly any confere sentido quase negativo à declaração, pedindo tag afirmativa no padrão solicitado. O auxiliar finito é had e o grupo humano plural é retomado por they.', ['A tag negativa não corresponde à polaridade oposta pedida após hardly any.','Did não retoma o auxiliar had do past perfect.','It não retoma adequadamente o grupo plural de participantes.','Were não corresponde ao auxiliar da oração principal.']);
add(93,'Tempos e aspecto','Since e oração passiva',`An investigation began when the evidence was collected and is still active today. Choose the sentence that expresses this continuing activity and preserves the evidence as the object collected.`,[
'The team has been investigating the case since the evidence was collected.',
'The team had investigated the case before the evidence was collected.',
'The team has been investigating the case since the evidence collected the team.',
'The team investigated the case until the evidence was collected.',
'The team will investigate the case once the evidence has been collected.'
], 'Has been investigating liga início passado e atividade atual; since introduz o marco. Was collected conserva a evidência como paciente da coleta. Outras formas podem ser gramaticais, mas mudam o fato ou sua cronologia.', ['Coloca investigação concluída antes do início especificado.','Transforma a evidência em agente que coleta a equipe.','Until converte o marco inicial em limite final da investigação.','Desloca investigação atual para evento futuro ainda condicionado.']);
add(94,'Tempos e aspecto','Sequência relatada e anterioridade',`"When the preliminary report was released, the technical review had already ended. A separate legal review began the next day." Which statement preserves the distinctions between the two reviews?`,[
'The technical review ended before release, whereas the legal review began after release.',
'Both reviews ended before release, although the legal findings were published later.',
'The report was released during the technical review and before the legal review began.',
'The legal review began before release and prompted the technical review to end.',
'The preliminary report was released after the legal review had confirmed the technical findings.'
], 'Had already ended situa o fim da revisão técnica antes da publicação. The next day situa o início da jurídica depois dela. Não se informam achados jurídicos, confirmação ou causa entre revisões.', ['A revisão jurídica começou depois; seu término e achados não são informados.','A revisão técnica já havia terminado, não estava em curso.','Inverte o início jurídico e inventa causalidade.','Acrescenta confirmação jurídica anterior, contrariando a sequência.']);
add(95,'Tempos e aspecto','Futuro perfeito e duração no marco',`The agency expects the project to end on 30 June. Its report must state that the project will already be complete when an audit begins on 1 July, without claiming completion now. Which wording meets that requirement?`,[
'By the start of the July audit, the agency will have completed the project.',
'At the start of the July audit, the agency will be completing the project.',
'Since the start of the July audit, the agency has completed the project.',
'Before the July audit begins, the agency has already completed the project today.',
'After the July audit begins, the agency will start completing the project.'
], 'Will have completed localiza conclusão até o marco futuro. O comando afasta conclusão atual e atividade ainda em curso no início da auditoria; by the start conserva essa distinção.', ['O progressivo deixa a conclusão em andamento no início da auditoria.','Since com present perfect não estabelece esse marco futuro.','Afirma conclusão hoje, expressamente afastada.','Coloca o início da conclusão depois da auditoria já iniciada.']);
add(96,'Tempos e aspecto','Used to e be used to',`"The analyst was used to checking paper files, so adapting to the digital system took time." Which interpretation of "was used to checking" fits the sentence?`,[
'Checking paper files was familiar to the analyst, making the new system an adjustment.',
'The analyst was assigned a single paper-file check before being allowed to use the new system.',
'The analyst stopped checking paper files because the phrase reports a discontinued habit.',
'The analyst was being used by another worker to check paper files during the transition.',
'The analyst intended to check paper files after completing training in the new system.'
], 'Be used to + gerúndio expressa familiaridade. Não se confunde com used to + infinitivo, que descreve hábito passado. A oração seguinte relaciona essa familiaridade à adaptação necessária.', ['Não significa designação para uma tarefa única ou autorização.','A leitura de hábito descontinuado pertence a used to check, não was used to checking.','A estrutura não é passiva de usar a pessoa como instrumento.','Não expressa intenção futura de conferir papel.']);
add(97,'Condicionais','But for e contrafactual passado',`"But for the backup copy, the team would have lost the records." In this account of a past incident, which paraphrase preserves the counterfactual relationship?`,[
'Without the backup copy, the team would have lost the records; the copy prevented that loss.',
'The backup copy was lost, but the team expects to recover the records in a future operation.',
'The records were lost because the team relied on a backup copy rather than the originals.',
'Even with the backup copy, the team lost the records and then changed its procedure.',
'The team would have made a backup copy if it had known that the records might be lost.'
], 'But for equivale aqui a without ou if it had not been for. O desfecho hipotético de perda depende da ausência da cópia, que, no relato, evitou a perda dos registros.', ['Muda o que foi perdido e introduz recuperação futura.','Inverte a relação entre cópia e perda.','Even with contradiz a exceção expressa por but for.','Troca condição de perda por hipótese sobre produção de cópia.']);
add(98,'Voz e foco informacional','Passiva de relato e atribuição',`"The documents are believed to have been removed before the inspection." Which active reporting structure preserves both the attribution and the relative timing?`,[
'People believe that the documents were removed before the inspection.',
'People know that the inspectors removed the documents during the inspection.',
'People believed that the documents would be removed after the inspection.',
'The documents are thought to remove evidence before inspectors can examine it.',
'People believe that the inspection was removed from the documents beforehand.'
], 'Are believed atribui uma crença atual, sem convertê-la em conhecimento comprovado. To have been removed situa a remoção anterior; before preserva sua relação com a inspeção.', ['Eleva crença a conhecimento, identifica agente e muda o momento.','Muda crença atual para passada e remoção para futuro posterior.','Transforma documentos pacientes em agentes e altera o objeto removido.','Inverte os papéis de documentos e inspeção.']);
add(99,'Condicionais','Inversão condicional com should',`A notice states: "Should the documents arrive before noon, the clerk will review them that afternoon." In this sentence, how should "Should the documents arrive" be understood?`,[
'As a formal way to introduce the possible condition that the documents arrive before noon.',
'As advice requiring the documents to be delivered before noon regardless of the review schedule.',
'As a statement that the documents have arrived and are awaiting an afternoon review.',
'As a past counterfactual in which the documents failed to arrive before noon.',
'As a prediction that arrival before noon is more certain than the review itself.'
], 'Should + sujeito + infinitivo, em inversão inicial, pode equivaler a if... should e introduzir condição possível. Não é, nesse uso, conselho ao sujeito, fato consumado ou contrafactual passado.', ['Interpreta should de forma deôntica, ignorando a inversão condicional.','A condição não declara que a chegada ocorreu.','Não há past perfect nem consequência passada contrafactual.','A forma não compara graus de certeza de chegada e revisão.']);
add(100,'Vocabulário contextual','Set up e set out',`"The agency set up a review panel and set out the panel's terms of reference in a public notice. The panel had not yet held its first meeting." Which summary preserves the two phrasal verbs?`,[
'The panel was established and its remit described, although it had not yet met.',
'The panel was postponed and its remit withdrawn before members could meet.',
'The panel met to establish its remit, which the agency later published.',
'The agency dissolved the panel after its first meeting and restated its remit.',
'The agency described an existing panel but deferred formally establishing it.'
], 'Set up significa instituir; set out, expor ou descrever. A instituição e a divulgação das atribuições antecedem a reunião ainda não realizada; não se trata de adiamento ou dissolução.', ['Atribui sentidos de adiar e retirar a verbos que indicam criar e expor.','A primeira reunião ainda não ocorreu e não definiu o mandato no trecho.','Acrescenta reunião realizada e dissolução.','A constituição já ocorreu, não foi adiada.']);
add(101,'Leitura e inferência','Comparação entre grupos',`"Staff working remotely submitted more completed cases per month than office-based staff. However, managers had assigned the remote group shorter cases. The review did not adjust for this difference." What limits the productivity comparison?`,[
'The groups handled different case workloads, so raw completion counts do not isolate the effect of work location.',
'The office-based group completed shorter cases, so its lower count understates the benefit of remote work.',
'The adjustment showed that location mattered less than managers had expected when assigning cases.',
'The monthly count measured the time spent on each case rather than the number completed.',
'Managers assigned cases after observing the completed monthly totals used in the review.'
], 'A comparação bruta mistura localização e complexidade ou extensão dos casos. A ressalva explicita a ausência de ajuste; não estabelece o efeito isolado do trabalho remoto.', ['Inverte o grupo que recebeu casos mais curtos.','O ajuste não foi realizado.','A medida informada é quantidade concluída, não tempo por caso.','Não há cronologia de atribuição posterior aos totais.']);
add(102,'Vocabulário contextual','Trade-off e escolhas de organização',`"Reducing compulsory online meetings gave remote staff longer uninterrupted periods, but it also slowed the resolution of urgent queries. The team therefore retained a short daily meeting." The passage presents the decision as:`,[
'a compromise between protecting focused work and maintaining timely communication.',
'a reversal prompted by evidence that uninterrupted work reduced staff productivity.',
'a transfer of urgent queries to office-based staff who no longer attended meetings.',
'a plan to extend meetings because urgent queries had increased in number.',
'a response to staff requests for more meetings, despite faster query resolution.'
], 'O relato contrapõe ganho de tempo concentrado e custo na resposta urgente. Manter encontro curto concilia as duas necessidades; não há queda geral de produtividade ou contagem crescente de consultas.', ['Não se relata perda de produtividade por concentração.','Não há transferência a grupo presencial.','O problema é demora, não quantidade, e a reunião mantida é curta.','Não há pedidos da equipe; a resposta havia ficado mais lenta.']);
add(103,'Pronomes e referência','Them e posição sintática',`"Managers asked remote staff to document decisions in a shared log. This allowed colleagues in other time zones to review them without arranging a live meeting." In the second sentence, "them" refers to:`,[
'the decisions recorded in the shared log.',
'the managers who issued the documentation request.',
'the colleagues working in other time zones.',
'the live meetings that had already been arranged.',
'the time zones covered by the remote team.'
], 'Review them retoma decisions, objeto que pode ser revisto no registro. This encapsula o registro de decisões, mas them designa as próprias decisões, não pessoas, fusos ou reuniões.', ['Os gestores não são o conteúdo documentado para revisão.','Colleagues é sujeito de review, não seu objeto referido.','O texto dispensa organizar reuniões; não relata reuniões já marcadas.','Fusos contextualizam o uso assíncrono, não o objeto da revisão.']);
add(104,'Leitura e inferência','Exceção e acesso seguro',`"Remote access was restored for routine files. Files containing restricted identifiers remained available only through supervised terminals at headquarters. The restoration notice referred to these two categories separately." Which user could rely on the restoration alone?`,[
'A user consulting routine files remotely, without seeking the restricted-identifier files.',
'A user consulting restricted identifiers remotely after ordinary access had been restored.',
'A user treating supervised headquarters terminals as optional for restricted identifiers.',
'A user downloading both categories because the same restoration notice mentioned them.',
'A user transferring restricted files into the routine category by changing their filenames.'
], 'A restauração vale para arquivos rotineiros; a exceção conserva acesso supervisionado aos identificadores restritos. A pergunta é de leitura da autorização descrita, sem exigir conhecimento externo de segurança.', ['Estende a restauração à categoria expressamente restringida.','Os terminais continuam exigidos nessa categoria.','Menção conjunta não significa regime de acesso igual.','Nome do arquivo não é critério de reclassificação autorizado.']);
add(105,'Coesão e organização textual','Função de ressalva avaliativa',`"Several teams requested permanent remote work after the pilot. Satisfaction scores were high. Yet the evaluation had collected no evidence on service quality, so the board extended the pilot instead of adopting a permanent policy." Why is the third sentence important to the argument?`,[
'It identifies a gap between favourable participant reactions and evidence needed for the broader policy decision.',
'It establishes that service quality declined despite high satisfaction among the participating teams.',
'It explains why the board rejected further remote work and returned all teams to headquarters.',
'It shows that satisfaction was measured before the pilot rather than after teams had experienced it.',
'It demonstrates that a permanent policy would have prevented collection of service-quality evidence.'
], 'A ressalva separa satisfação favorável de informação ausente sobre qualidade. Esse vazio sustenta prolongar o piloto, sem declarar piora, retorno obrigatório ou impossibilidade de avaliar depois.', ['Ausência de evidência não equivale a piora demonstrada.','O piloto foi estendido, não encerrado.','Não altera o momento da medição informado no contexto.','Não se afirma impossibilidade de avaliar uma política permanente.']);
add(106,'Leitura e inferência','Denominador e interpretação de percentuais',`"The district reported 900 vaccinations in both years. Its coverage estimate nevertheless fell after the population register was updated to include previously unlisted residents. The report attributed the change in the estimate to that update." Which explanation matches the passage?`,[
'The recorded number vaccinated stayed constant while the population used in the coverage calculation grew.',
'The number vaccinated fell because previously unlisted residents were removed from the register.',
'The register update increased the number of vaccinations while leaving the target population unchanged.',
'Coverage fell because the vaccination count was revised downward after a storage failure.',
'The estimate fell because the same residents were vaccinated twice and counted once.'
], 'O numerador registrado permanece em 900; a atualização inclui moradores no denominador e reduz a proporção estimada. Não há revisão de doses, retirada de moradores ou falha de armazenamento.', ['Inverte inclusão e exclusão, além de negar a contagem constante.','Quem aumentou foi a população cadastrada, não as vacinações.','Não há revisão da contagem nem falha de armazenamento.','Dupla vacinação e deduplicação não são relatadas.']);
add(107,'Vocabulário contextual','Uptake e disponibilidade',`"The clinic received enough doses for its catchment population, but uptake remained lower than expected. Interviews suggested that appointment hours conflicted with many residents' working hours." In this context, "uptake" concerns:`,[
'the extent to which residents actually received the offered vaccination.',
'the quantity of doses delivered from the warehouse to the clinic.',
'the physical space required to store the clinic’s available doses.',
'the number of working hours assigned to the staff delivering supplies.',
'the speed at which the warehouse replenished the clinic’s stock.'
], 'Uptake designa adesão ou utilização da oferta, contrastada com doses disponíveis. O horário é apresentado como barreira potencial ao uso, não ao transporte ou armazenamento.', ['Confunde provisão de doses com uso pelos moradores.','O texto não mede espaço físico de armazenamento.','Não se refere à jornada dos trabalhadores de logística.','Reposição de estoque não é o comportamento descrito por uptake.']);
add(108,'Leitura e inferência','Temporalidade e causalidade',`"Attendance increased after evening sessions were introduced. A publicity campaign began during the same week, and the clinic did not record which change prompted each visit." Which conclusion best reflects the evidence?`,[
'Attendance rose after two concurrent changes, so the contribution of evening hours cannot be separated from publicity here.',
'Evening sessions caused the increase because the publicity campaign started after the first additional visit.',
'The campaign caused the increase because publicity reaches residents before appointment hours affect them.',
'Neither change influenced attendance, since individual reasons for visiting were not recorded.',
'The clinic compared visits prompted by publicity with visits prompted by evening hours and found equal effects.'
], 'As duas mudanças coincidem e não há informação que separe suas contribuições. A falta de identificação causal não demonstra ausência de efeito nem igualdade de efeitos.', ['Acrescenta ordem entre campanha e primeira visita ausente.','Impõe uma prioridade causal não demonstrada no texto.','Incerteza sobre contribuição não prova efeito nulo.','A comparação individual não foi feita.']);
add(109,'Conectores e coesão','Provided e requisito cumulativo',`"Mobile sessions can be scheduled provided that transport and trained staff are available. Transport has been secured for next week; staff availability is still being confirmed." What remains unresolved under the stated condition?`,[
'Whether the staffing requirement will be satisfied alongside the transport already secured.',
'Whether transport must be secured after rather than before the sessions have taken place.',
'Whether confirmed staffing would remove the requirement to provide transport.',
'Whether transport alone makes next week’s sessions mandatory under the notice.',
'Whether the sessions have already taken place with staff borrowed from another clinic.'
], 'Provided that introduz condição conjunta: transporte e pessoal treinado. Um requisito está satisfeito, o outro em confirmação. A permissão para agendar não cria obrigação ou dispensa.', ['Não existe exigência de transporte obtido depois da sessão.','Os requisitos são cumulativos, não substituíveis.','Transporte isolado não satisfaz tudo nem torna a sessão obrigatória.','Não há relato de realização ou empréstimo de profissionais.']);
add(110,'Coesão e organização textual','However e mudança do foco avaliativo',`"The programme met its target for doses delivered to clinics. However, the evaluation focused on the proportion of residents who completed the scheduled course, rather than deliveries." The contrast distinguishes:`,[
'a distribution output from the outcome measure used in the evaluation.',
'two estimates of the same delivery total obtained from different warehouses.',
'the number of residents eligible for vaccination from the number living outside the district.',
'the programme’s stated delivery target from a later decision to cancel scheduled courses.',
'completed courses from deliveries that the report found had never reached clinics.'
], 'O primeiro resultado é logístico, doses entregues. A avaliação usa outro indicador, conclusão do curso pelos moradores. Não são duas contagens do mesmo objeto e não há cancelamento ou falta de entrega.', ['O objeto medido muda; não são estimativas concorrentes da mesma entrega.','Não há comparação entre residentes de dentro e fora.','Não se anunciou cancelamento dos cursos.','O texto afirma cumprimento da meta de entrega.']);
add(111,'Leitura e inferência','Ausência de registros e conclusão negativa',`"The online register contains contracts signed from July onward. Earlier contracts are held in a separate archive that has not been digitised. A search of the online register returned no contracts with the supplier." Which conclusion is justified?`,[
'The search found no matching contract in the period and collection covered by the online register.',
'The supplier had no contract with the agency before or after July.',
'The supplier’s earlier contracts were removed when the online register was created.',
'The separate archive contains the supplier’s contracts because the online search returned none.',
'The online register is incomplete for contracts signed after July because no match was found.'
], 'A busca negativa está limitada à coleção e ao período cobertos. A existência de arquivo anterior não prova que nele haja contrato desse fornecedor; tampouco autoriza negação para todos os períodos.', ['Generaliza para contratos anteriores fora da busca.','Não há relato de remoção dos registros.','A existência de outra coleção não garante um resultado positivo nela.','Nenhuma correspondência não prova falha de cobertura após julho.']);
add(112,'Coesão e organização textual','Retificação e confiabilidade',`"The agency corrected three totals after users identified duplicated entries. It retained the original release alongside a dated explanation of the changes. This made the correction process traceable." What does the final sentence evaluate positively?`,[
'The ability to follow what changed and when, rather than the absence of errors in the original release.',
'The removal of the original figures so users would not compare them with corrected totals.',
'The fact that users identified duplicates before the original release reached the public.',
'The decision to treat duplicated entries as valid observations in the revised totals.',
'The proof that every other total in the original release had been independently verified.'
], 'Traceable diz respeito à rastreabilidade da alteração: versão original e explicação datada. O elogio não transforma o original em isento de erros nem certifica os demais valores.', ['O original foi preservado para comparação.','A identificação levou à correção após a divulgação original.','A duplicação foi corrigida, não validada.','Não se relata verificação independente de todos os outros totais.']);
add(113,'Vocabulário contextual','Withheld e razão da retenção',`"Names were withheld from the public dataset, while aggregate totals were released. The notice explained that the omitted fields could identify individual applicants." In context, "withheld" means that the names were:`,[
'not made publicly available in that dataset, although other information was disclosed.',
'deleted from the agency’s source records before the totals could be calculated.',
'replaced by the names of officials responsible for reviewing the applications.',
'published later than the totals under a timetable specified in the notice.',
'declared inaccurate because they did not correspond to individual applicants.'
], 'Withheld significa retidos da divulgação naquele conjunto público. Isso não implica destruição da fonte, troca de nomes, divulgação futura agendada ou inexatidão.', ['Não divulgar em conjunto público não exige eliminar registros de origem.','Não há substituição por nomes de servidores.','A palavra não estabelece publicação futura ou cronograma.','A justificativa é identificabilidade, não informação falsa.']);
add(114,'Leitura e inferência','Método alterado e série histórica',`"Processing times appear shorter in the latest dashboard. Unlike earlier editions, it counts time from acceptance of a complete application, not from the applicant's first submission." What should a reader consider before attributing the change to faster work?`,[
'The measurement starts at a different event, which can shorten the recorded interval without proving faster processing.',
'The latest dashboard begins counting earlier, so the shorter interval understates a demonstrated efficiency gain.',
'The first submission and acceptance are equivalent events because both concern the same application.',
'Earlier editions excluded incomplete applications, whereas the latest edition now includes all waiting time.',
'The dashboard confirms that applicants now submit complete forms at their first attempt.'
], 'Mudar o início da contagem altera a duração medida. Aceitação de pedido completo pode ocorrer depois da primeira submissão; a comparação não isola melhora no trabalho.', ['Aceitação pode ser posterior, não início mais cedo.','Mesmo processo não torna eventos de início idênticos.','Inverte a inclusão do tempo anterior à completude.','A definição nova não prova mudança no comportamento dos requerentes.']);
add(115,'Leitura e inferência','Publicado e utilizável',`"All expenditure tables were uploaded, but many were scanned images with no searchable text. A review praised the extent of disclosure while questioning how easily users could analyse it." Which distinction structures the review?`,[
'The breadth of information disclosed versus its practical usability for analysis.',
'The accuracy of published expenditure versus the legality of the underlying payments.',
'The number of tables withheld versus the number released as searchable files.',
'The amount spent on scanning versus the amount spent on creating expenditure records.',
'The preference for paper archives over disclosure through online systems.'
], 'O elogio recai na abrangência da divulgação; a crítica, na possibilidade de usar e analisar imagens não pesquisáveis. Não se avaliam legalidade, exatidão ou custo de digitalização.', ['Não há juízo sobre acurácia ou legalidade de pagamentos.','As tabelas foram todas enviadas; a ressalva é de formato.','Não há dados de custos comparativos.','O argumento não recomenda substituir a divulgação por papel.']);
add(116,'Leitura e inferência','Escopo de média e experiência do usuário',`"Average bus journey time fell after a route redesign. Passengers from two outer districts, however, now needed an additional transfer and reported longer journeys. The city published both findings." Which statement reconciles them?`,[
'An improvement in the overall average can coexist with worse journeys for particular passenger groups.',
'The longer outer-district journeys mean the reported average cannot have fallen.',
'The average fell because every passenger now makes an additional transfer.',
'The city excluded the outer districts from the published findings on journey time.',
'The reports concern different transport systems and therefore cannot describe the same redesign.'
], 'A média agregada não impõe melhora a cada componente ou grupo. A ressalva fornece um efeito distributivo distinto, compatível com queda média; não é contradição aritmética.', ['Confunde efeito médio e efeito em todos os grupos.','A transferência adicional é dos dois distritos, não de todos.','As duas conclusões foram publicadas, sem exclusão afirmada.','Ambas são apresentadas como resultados do mesmo redesenho.']);
add(117,'Vocabulário contextual','Displaced e mudança espacial',`"Traffic fell on the redesigned avenue but rose on parallel residential streets. The report warned that some congestion had been displaced rather than resolved." Which paraphrase best captures "displaced"?`,[
'Shifted to other streets instead of being removed from the local network.',
'Reduced across the network by redistributing the available road capacity.',
'Measured on different dates so that the apparent increase could not be compared.',
'Reclassified as pedestrian movement rather than vehicle congestion.',
'Moved from peak periods to quieter times on the same avenue.'
], 'Displaced descreve deslocamento espacial apoiado pelo aumento em ruas paralelas. O contraste rather than resolved distingue transferência do problema e sua solução.', ['Transforma redistribuição do congestionamento em redução geral não demonstrada.','Não há diferença de datas no relato.','Não se alterou a categoria para pedestres.','O deslocamento informado é entre ruas, não horários da avenida.']);
add(118,'Pronomes e referência','Former, latter e contraste',`"The transport office compared dedicated bus lanes with reduced fares. The former shortened journey times on the pilot corridor; the latter attracted new riders but did not change those times." What does "the latter" refer to?`,[
'The reduced fares, which increased ridership without changing the reported journey times.',
'The dedicated bus lanes, which attracted riders after shortening journey times.',
'The pilot corridor, where both measures were introduced before comparison.',
'The new riders, whose journey times were longer than those of existing passengers.',
'The reported journey times, which caused the office to introduce reduced fares.'
], 'Former retoma o primeiro termo comparado, faixas exclusivas; latter, o segundo, tarifas reduzidas. Those times retoma a duração dos trajetos, não cria outro antecedente para latter.', ['Troca o segundo termo pelo primeiro.','Corridor não é o segundo membro do par contrastado.','New riders aparece como efeito, não antecedente de latter.','Journey times não é o segundo termo inicial e não se afirma causalidade para adoção.']);
add(119,'Coesão e organização textual','Critério de avaliação e propósito',`"Counting passengers served is useful, but it tells us little about journeys that residents cannot make because routes are unavailable. The next review will therefore map unmet travel needs as well as existing use." What is the purpose of the proposed addition?`,[
'To capture needs that an indicator based on observed service use may miss.',
'To replace passenger counts with a claim that current services have no users.',
'To identify passengers whose recorded journeys should be removed from the figures.',
'To show that unused routes already provide enough capacity for all unmet needs.',
'To stop measuring existing use because the current passenger counts are inaccurate.'
], 'A adição amplia o campo de avaliação para demanda não atendida, invisível na contagem de viagens feitas. As well as mantém a medição do uso existente em vez de eliminá-la.', ['O texto reconhece utilidade da contagem e propõe complemento.','Necessidade não atendida não é remoção de passageiros registrados.','Rotas indisponíveis não demonstram capacidade suficiente já ofertada.','Não se afirma inexatidão das contagens nem abandono da métrica.']);
add(120,'Semântica e reescrita','Not until e condição temporal',`"Not until the new interchange opened did the operator withdraw the temporary shuttle." Which sentence preserves this sequence?`,[
'The operator kept the temporary shuttle in service until the new interchange opened.',
'The operator withdrew the shuttle before the new interchange opened.',
'The operator opened the interchange after withdrawing the temporary shuttle.',
'The shuttle was introduced when the new interchange opened and remains temporary.',
'The interchange opened only after the operator had permanently replaced the shuttle.'
], 'Not until anteposto com inversão enfatiza que retirada ocorreu apenas quando o novo terminal abriu. A paráfrase conserva permanência do serviço provisório até esse marco.', ['Antecipa a retirada ao marco que a condiciona.','Também situa abertura depois da retirada, invertendo a ordem.','Troca retirada por introdução no marco e afirma continuidade.','Coloca substituição anterior à abertura, incompatível com a sequência.']);
add(121,'Leitura e inferência','Perda absoluta e percentual',`"The utility cut recorded leakage from 20 to 15 units a day while increasing total supply from 100 to 150. The report distinguishes the fall in leakage volume from the change in leakage as a share of supply." Which statement is correct?`,[
'Leakage volume fell by one quarter, while its share of supply fell from one fifth to one tenth.',
'Leakage volume fell by one tenth, while its share of supply stayed at one fifth.',
'Leakage volume fell by one half, while its share of supply fell from one fifth to one tenth.',
'Leakage volume fell by one quarter, while its share rose because total supply increased.',
'Leakage volume remained stable, while a larger supply alone reduced its percentage.'
], 'A redução absoluta é 5 sobre 20, um quarto. A proporção muda de 20/100 = um quinto para 15/150 = um décimo. O texto exige distinguir volume e participação, não conhecimentos externos de abastecimento.', ['Confunde redução de 25% no volume com dez pontos percentuais na participação.','A metade é a queda relativa da participação, não do volume.','Denominador maior e volume menor reduzem a participação.','O volume também caiu, de 20 para 15.']);
add(122,'Vocabulário contextual','Account for e explicação parcial',`"Pipe leaks account for part of the water loss. Metering errors explain another part, and the remaining difference has not been allocated to a cause." What does "account for" mean here?`,[
'Explain a portion of the loss, without exhausting the possible causes.',
'Record a payment covering the financial cost of replacing the pipes.',
'Calculate the entire loss after excluding errors in the water meters.',
'Identify the authority legally responsible for each unallocated difference.',
'Demonstrate that the remaining difference arose from the same pipe leaks.'
], 'Account for tem sentido de explicar ou responder por uma parcela. O texto distingue vazamento, medição e diferença ainda sem causa atribuída; não é prestação de contas financeira ou imputação jurídica.', ['Seleciona sentido financeiro inadequado ao objeto water loss.','A explicação é parcial e erros de medição também contam.','Não se trata de responsabilidade legal.','A parcela restante continua sem causa atribuída.']);
add(123,'Leitura e inferência','Uso total e eficiência específica',`"Water use per tonne of produce decreased after irrigation changes. Total agricultural water use nevertheless rose because cultivated output expanded faster than water use per tonne fell." Which interpretation fits?`,[
'An improvement in water use per unit of output coincided with an increase in total use.',
'Total water use fell because improved irrigation offset the expansion in cultivated output.',
'Water use per tonne increased even though farmers reported more efficient irrigation.',
'Cultivated output decreased, making the lower use per tonne a result of reduced production.',
'The rise in total use proves that the reported decrease per tonne is arithmetically impossible.'
], 'O texto distingue intensidade, água por tonelada, de consumo total. Produção maior pode elevar o total mesmo com intensidade menor; nevertheless destaca o contraste, sem invalidar os dois achados.', ['O texto afirma aumento total, não compensação suficiente.','A medida por tonelada diminuiu.','A produção expandiu, não diminuiu.','Taxa e total podem variar em direções distintas.']);
add(124,'Leitura e inferência','Comparação contrafactual em política pública',`"After repairs, supply interruptions fell from twelve days a month to eight. Nearby unrepaired systems improved from twelve to ten after heavy rain. The evaluation used the nearby systems as a comparison." Why include them?`,[
'To examine how much improvement might reflect shared conditions rather than repairs alone.',
'To establish that rain affected the repaired system but not the nearby systems.',
'To prove that repairs made supply less reliable than leaving the systems unrepaired.',
'To replace the repaired system’s eight-day figure with the comparison systems’ ten-day figure.',
'To show that every repaired and unrepaired system now has an identical interruption rate.'
], 'O grupo sem reparo também melhora sob condição comum, a chuva. Sua inclusão ajuda a avaliar explicações compartilhadas para parte da mudança, sem provar causalidade isoladamente ou substituir medidas.', ['As comparações são usadas justamente por condições compartilhadas.','O reparado melhorou mais nos números informados; não há piora afirmada.','Comparar não é trocar o dado de um sistema pelo de outro.','Oito e dez não são taxas finais idênticas.']);
add(125,'Coesão e organização textual','Even where e alcance da concessão',`"Treating water at the plant is necessary, but distribution failures can compromise supply even where treatment standards are met. The review therefore examined the network as well as the plant." What does "even where" emphasise?`,[
'Meeting treatment standards does not by itself rule out problems elsewhere in the supply system.',
'Distribution failures occur because treatment standards have been relaxed at the plant.',
'The network review was limited to locations where the plant failed treatment standards.',
'Treatment standards and network condition are alternative measures of the same failure.',
'Plant compliance makes examination of the distribution network unnecessary.'
], 'Even where inclui a situação de tratamento conforme como ainda compatível com falha de distribuição. A conclusão amplia a análise para rede e estação, não as trata como alternativas.', ['Não se atribui falha a relaxamento do padrão; o caso pode ser conforme.','O texto inclui locais conformes, não limita a não conformes.','São dimensões complementares, não medidas intercambiáveis da mesma falha.','É a conclusão oposta à inclusão da rede no exame.']);
add(126,'Leitura e inferência','Replicação e contexto do resultado',`"A replication obtained a smaller effect using a broader sample than the original study. The authors noted that both the sample composition and the measurement procedure differed, preventing them from attributing the difference to either change separately." Which claim exceeds the report?`,[
'Broadening the sample caused the reduction in the effect.',
'The replication produced a smaller effect than the original study.',
'More than one feature differed between the two studies.',
'The measurement procedure changed alongside sample composition.',
'The authors did not isolate the contribution of each change.'
], 'O comando pede extrapolação. Atribuir causa exclusivamente ao alargamento da amostra ultrapassa a impossibilidade expressa de separar as mudanças. As outras alternativas retomam achados ou limites afirmados.', ['Reproduz a diferença de magnitude observada.','O texto nomeia composição e procedimento como mudanças.','As duas diferenças são declaradas no relato.','Preserva a limitação explícita dos autores.']);
add(127,'Vocabulário contextual','Robust e condições testadas',`"The estimate was robust to excluding one unusually large site, but its sensitivity to alternative measurement instruments was not tested." Which paraphrase best preserves "robust" in context?`,[
'The estimate remained comparatively stable under the specified exclusion, without a test of instrument changes.',
'The estimate was confirmed under every available instrument after the large site was excluded.',
'The large site was excluded because its instrument had already produced an unstable estimate.',
'The estimate became larger when the site was excluded, showing improved instrument sensitivity.',
'The estimate was unstable after exclusion but reliable before the sensitivity analysis began.'
], 'Robust to delimita estabilidade em face de uma alteração específica, excluir o local grande. Não generaliza robustez a instrumentos não testados nem informa direção de aumento do efeito.', ['Generaliza para testes de instrumentos expressamente ausentes.','Inventa motivo instrumental para excluir o local.','Não se informa aumento do valor ou sensibilidade melhorada.','Nega a estabilidade indicada por robust to.']);
add(128,'Pronomes e referência','Which e comentário sobre resultado',`"The replication used the original protocol but recruited participants from several new regions, which made the comparison informative about geographical variation." In this context, the contribution highlighted by "which" is most directly associated with:`,[
'extending recruitment to several new regions while retaining the protocol.',
'discarding the original protocol in order to simplify participant recruitment.',
'comparing regions whose participants had all joined the original study.',
'reducing geographical variation by restricting recruitment to one region.',
'proving the original findings correct before new participants were recruited.'
], 'A relativa comenta a ampliação regional descrita, num estudo que mantém o protocolo. Sua função é relacionar essa variação de recrutamento à utilidade da comparação geográfica, sem prova de validade original.', ['O protocolo original foi mantido.','Os participantes foram recrutados em novas regiões.','Several new regions amplia, não restringe a uma.','Não há prova prévia dos achados.']);
add(129,'Leitura e inferência','Incerteza e efeito ausente',`"The replication estimate was close to zero, but its wide uncertainty interval included effects considered important by the original authors. The report described the result as inconclusive about such effects." Why is the conclusion qualified?`,[
'The estimate’s uncertainty leaves important effects compatible with the result despite its near-zero central value.',
'A near-zero estimate proves the original effect absent, regardless of the reported uncertainty.',
'The interval excludes important effects even though the original authors expected them.',
'The original effect was reproduced with the same magnitude and substantially less uncertainty.',
'The report treated the width of the interval as evidence that participants had been selected incorrectly.'
], 'O valor central perto de zero não esgota a informação: o intervalo largo ainda inclui efeitos importantes. Por isso, o relato não declara ausência nem reprodução precisa do efeito.', ['Ignora a incerteza e transforma valor central em prova de ausência.','Contradiz a inclusão expressa de efeitos importantes.','Não há igualdade de magnitude ou precisão aumentada.','Largura não é atribuída a erro de seleção no texto.']);
add(130,'Coesão e organização textual','Independência e propósito da replicação',`"A second analysis of the same dataset can reveal coding errors. It cannot, however, show whether the finding survives in newly collected data. For that purpose, the team planned an independent replication." What does "For that purpose" refer to?`,[
'Assessing whether the finding also appears in data collected anew.',
'Finding coding errors by rerunning the same analysis on the original dataset.',
'Combining the two analyses so the original dataset contains more observations.',
'Replacing the original code before checking whether any error had occurred.',
'Establishing that a second analysis of existing data cannot be useful.'
], 'O demonstrativo retoma o objetivo imediatamente contrastado: sobrevivência do achado em dados novos. A análise do mesmo conjunto é reconhecida como útil para erros, mas insuficiente para esse outro objetivo.', ['Esse é o propósito da reanálise já mencionada, não da coleta independente.','Reanalisar não aumenta o número de observações do conjunto.','Não se anuncia troca preventiva de código.','O texto reconhece utilidade da reanálise, embora limitada.']);
add(131,'Leitura e inferência','Permissão revogada e acesso residual',`"The account was disabled at noon. Sessions authenticated earlier remained active until the system revoked their tokens at 12:20. The audit distinguishes disabling the account from terminating existing sessions." Which event closed the stated window for those sessions?`,[
'The revocation of their tokens at 12:20.',
'The disabling of the account at noon.',
'The earlier authentication of the sessions.',
'The later publication of the audit findings.',
'The distinction drawn by the audit itself.'
], 'O texto explicita permanência das sessões já autenticadas até revogação dos tokens às 12h20. Desativar a conta e terminar sessões são eventos distintos no sistema descrito.', ['O texto diz que as sessões permaneceram ativas após o meio-dia.','A autenticação abriu a sessão; não fechou a janela posterior.','Não se atribui encerramento à divulgação do relatório.','Uma distinção descritiva não é o evento técnico de encerramento.']);
add(132,'Leitura e inferência','Amostra selecionada e generalização',`"The phishing exercise involved staff who had recently completed security training. Their low click rate was reported as evidence about that group, not about the workforce as a whole." Which change would exceed the original scope?`,[
'Describing the low click rate as the rate for the agency’s entire workforce.',
'Identifying recent training as a characteristic of the participating group.',
'Reporting the low click rate for those who took part in the exercise.',
'Noting that the report did not estimate a workforce-wide click rate.',
'Separating the participants from employees whose training status was different.'
], 'O recorte limita o achado aos participantes recentemente treinados. Generalizar a taxa a todos os trabalhadores excede o relatório; identificar e preservar o grupo respeita o alcance descrito.', ['A formação recente é característica explícita da amostra.','Conserva a população efetivamente observada.','Retoma a limitação informada.','Distinguir grupos não generaliza o resultado para os demais.']);
add(133,'Vocabulário contextual','Compromised e acesso indevido',`"The credentials were compromised, although the investigation found no evidence that the attackers changed the underlying records." Which reading preserves the distinction?`,[
'The credentials were exposed to misuse, while alteration of the records was not established.',
'The credentials were voluntarily shared as part of an agreed compromise with investigators.',
'The credentials remained secure because investigators found no changed records.',
'The records were changed, but the credentials used to access them were not identified.',
'The lack of changed records proved that no unauthorised access had occurred.'
], 'Compromised no contexto de credenciais indica segurança comprometida. O achado negativo diz respeito à alteração de registros, não garante credenciais seguras ou ausência de acesso.', ['Escolhe sentido de acordo negociado inadequado ao contexto.','Integridade dos registros não demonstra segurança das credenciais.','Afirma alteração que não foi estabelecida e muda o objeto da investigação.','Ausência de alteração não prova ausência de acesso indevido.']);
add(134,'Coesão e organização textual','Rather than e objetivo do ensaio',`"Rather than ranking products by the number of threats advertised, the evaluation tested how each handled the same set of simulated attacks. It reported the conditions under which each test was run." The evaluation is presented as prioritising:`,[
'comparable observed performance over the breadth of promotional claims.',
'the variety of advertised threats over performance under shared conditions.',
'actual attacks against deployed users over controlled simulated tests.',
'a single final ranking instead of describing the conditions of testing.',
'the cost of products over how they responded to the simulated attacks.'
], 'Rather than contrasta critério rejeitado, extensão das alegações promocionais, com desempenho observado num conjunto comum. Não há testes em usuários reais, custos ou omissão de condições.', ['Inverte a prioridade indicada.','O texto especifica ataques simulados.','As condições são explicitamente relatadas.','Não se inclui custo como critério.']);
add(135,'Semântica e reescrita','Unless e atualização condicionada',`"The device will not install the update unless the operator confirms that a backup is available." Which paraphrase preserves the logical restriction without adding an instruction to proceed?`,[
'Installation requires the operator’s confirmation of an available backup.',
'Confirmation of an available backup requires the update to be installed first.',
'Installation is required as soon as the operator confirms an available backup.',
'Installation may proceed without confirmation if the operator expects a backup to exist.',
'The operator must create a new backup after installation to satisfy the restriction.'
], 'A confirmação é condição necessária para instalação. A regra não obriga instalar após confirmar nem afirma criação posterior de cópia; confirmar disponibilidade e realizar instalação não são equivalentes.', ['Inverte a dependência entre confirmação e instalação.','Transforma condição necessária em obrigação suficiente para proceder.','Expectation não satisfaz a confirmação exigida.','Troca confirmação prévia de disponibilidade por criação posterior.']);
add(136,'Leitura e inferência','Transferência de aprendizagem',`"Trainees performed well on exercises identical to those used in class. When presented with unfamiliar cases requiring the same principle, many struggled. The evaluator distinguished successful rehearsal from transfer." What does "transfer" concern here?`,[
'Applying a learned principle to cases that differ from the practised examples.',
'Moving trainees to another classroom while repeating the familiar exercises.',
'Recalling the wording of examples that trainees had already completed in class.',
'Changing the principle taught because trainees performed well on identical exercises.',
'Replacing unfamiliar cases with exercises whose answers had been rehearsed.'
], 'Transfer no trecho é uso do princípio em casos novos. O contraste com rehearsal delimita aplicação flexível em vez de reprodução de exemplo conhecido ou deslocamento físico.', ['Escolhe sentido físico, não a habilidade contrastada.','Reprodução de texto ensaiado é justamente rehearsal.','Não se relata mudança do princípio por bom desempenho.','Retirar o caso novo evita avaliar transferência.']);
add(137,'Vocabulário contextual','Feedback e revisão de desempenho',`"Participants received feedback after an initial task and then attempted a comparable task. The final report separates their first attempts from their revised performance." Which information would most directly illustrate the role of that feedback?`,[
'A comparison of the types of errors before the comments and on the subsequent comparable task.',
'A comparison of the comments received by different participants without linking them to either task performance.',
'A comparison of participants’ satisfaction with feedback and their preferred topics for future training.',
'A comparison of the number of feedback messages delivered and the number of tasks planned for the course.',
'A comparison of scores on non-equivalent tasks without distinguishing attempts before and after feedback.'
], 'O desenho narrado permite examinar desempenho antes e depois dos comentários em tarefas comparáveis. Esse confronto ilustra relação com feedback, embora sozinho não prove causalidade exclusiva.', ['Compara conteúdo dos comentários sem vinculá-los à mudança de desempenho.','Satisfação e preferência não medem a aplicação posterior na tarefa.','Volume de mensagens e tarefas planejadas não mostra como os participantes atuaram.','Tarefas não equivalentes e ordem indeterminada prejudicam a interpretação da mudança.']);
add(138,'Leitura e inferência','Presença, habilidade e evidência',`"The course recorded full attendance. In a follow-up task, however, only half the group correctly applied the required procedure. The report retained both measures rather than treating one as a substitute for the other." Which distinction is maintained?`,[
'Participation in training versus demonstrated application of the procedure.',
'The number attending the course versus the number invited to enrol.',
'Correct application before training versus correct application during enrolment.',
'The group’s satisfaction with the course versus its preference for a different procedure.',
'The accuracy of attendance records versus the accuracy of the follow-up task’s wording.'
], 'A presença integral é medida de participação; a execução posterior é evidência de aplicação da habilidade. A ressalva impede inferir competência de todos a partir da frequência.', ['Não há comparação com convidados a se matricular.','O momento avaliado é posterior, sem teste prévio informado.','Não foram relatadas satisfação ou preferência.','Não se questiona exatidão dos registros ou clareza da redação do teste.']);
add(139,'Coesão e organização textual','Follow-up e persistência do resultado',`"Scores rose immediately after training. Six months later, performance had returned close to its earlier level. The authors therefore recommended testing retention before describing the gains as lasting." What motivates the recommendation?`,[
'The immediate improvement was not maintained to the same extent at the later assessment.',
'The later test showed that training had never produced an immediate improvement.',
'The authors had assessed attendance but had not measured performance at either time.',
'The six-month assessment was conducted before the training programme began.',
'The authors considered short-term gains irrelevant to any evaluation of training.'
], 'A comparação temporal separa ganho imediato e persistência. O resultado posterior próximo ao nível inicial fundamenta cautela ao chamá-lo duradouro, sem apagar a melhora inicial.', ['O primeiro período afirma melhora imediata.','Há medidas de desempenho antes e depois, não apenas presença.','A avaliação ocorreu seis meses depois.','A recomendação restringe alegação de duração, não elimina utilidade do ganho imediato.']);
add(140,'Leitura e inferência','Mudança de tarefa e comparabilidade',`"The second cohort achieved higher test scores than the first. Its test, however, contained fewer complex cases. The evaluator recommended a common task before comparing the cohorts’ proficiency." Why is a common task proposed?`,[
'To reduce differences in assessment demands that could affect the score comparison.',
'To ensure that the second cohort receives the same higher scores on its easier test.',
'To confirm that the first cohort had received less instruction before taking its test.',
'To remove complex cases from both tests so attendance could serve as the proficiency measure.',
'To demonstrate that all score differences must result from test design rather than learning.'
], 'A tarefa comum melhora comparabilidade da exigência dos testes. O texto identifica uma fonte possível de diferença, sem determinar a causa integral ou comparar quantidade de instrução.', ['A finalidade não é assegurar o mesmo resultado superior.','Não se informa quantidade de ensino diferente.','Não se propõe substituir prova por presença.','Melhorar comparação não prova que design explica toda diferença.']);
add(141,'Leitura e inferência','Complementaridade e função de políticas',`"The city expanded shaded public areas to reduce present heat exposure while also supporting measures intended to limit future warming. The report warned that adapting to impacts should not be treated as a reason to abandon those longer-term measures." Which summary preserves the relationship?`,[
'Responses to current impacts and efforts to limit future warming are presented as complementary.',
'The reduction of present heat exposure is presented as a substitute for limiting future warming.',
'Longer-term measures were abandoned because shaded areas had already eliminated present heat exposure.',
'The city delayed action on current impacts until the longer-term measures produced results.',
'The report treated shading as evidence that future warming could no longer be influenced.'
], 'While also e a advertência final articulam adaptação ao impacto presente e limitação da mudança futura. Complementaridade não implica substituição, eliminação do risco ou espera para agir.', ['Contradiz a advertência contra substituição.','Inventa abandono e eliminação da exposição.','A cidade atua nas duas frentes, sem espera declarada.','Não se afirma irreversibilidade nem ausência de influência futura.']);

const expected=Array.from({length:50},(_,i)=>i+92);
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(n=>!rows.some(r=>r.n===n)))throw Error('Manifesto inválido');
const before=new Map(questionBank.questions.filter(q=>q.subjectId==='ingles').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Opções/razões inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{question:{...before.get(r.n),area:r.area,topic:r.topic,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'ingles-ajustes-20261210-l3'},decision:'replace',rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const a=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>a.filter(x=>x===l).length);let run=1,max=1;for(let i=1;i<a.length;i++){run=a[i]===a[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(v=>v>=7&&v<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=['https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/question-tags','https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-conditionals','https://dictionary.cambridge.org/grammar/british-grammar/used-to','https://dictionary.cambridge.org/grammar/british-grammar/phrasal-verbs-and-multi-word-verbs'];
fs.writeFileSync('dist/assets/ingles-ajustes-lote3.js','// Inglês: lote 3, IDs e números 92–141 preservados.\nexport const inglesAjustesLote3 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Ingles_Ajustes_Lote_3_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'8889637',count:50,numbers:expected,method:'50 substituições completas. Cada item contém seu próprio texto, dados e comando. Passagens originais e hipotéticas para avaliação de inglês; nenhuma conclusão depende de outro item ou de saber técnico externo. Quatro razões específicas por questão, sem preenchimento automático das alternativas.',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
