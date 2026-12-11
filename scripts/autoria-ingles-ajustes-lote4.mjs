import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,area,topic,stem,options,explanation,reasons)=>rows.push({n,area,topic,stem,options,explanation,reasons});
// Passagens hipotéticas originais. Cada questão contém todo o contexto necessário.
// Correta inicialmente na posição zero; razões dos distratores acompanham sua ordem.
add(142,'Leitura e inferência','Horizontes temporais e prioridades',`"The city can install temporary shade before summer. Replacing the heat-absorbing paving will take several years. The plan funds both, describing the first as an interim response rather than an alternative to the second." Which statement captures the intended relationship?`,[
'Temporary shade addresses the immediate need while the longer replacement project proceeds.',
'The paving project becomes unnecessary once the temporary shade has been installed.',
'The temporary measure will be installed after the paving project establishes its effectiveness.',
'Both measures are expected to be completed before the coming summer begins.',
'Funding for the paving project has been transferred to the temporary-shade programme.'
], 'Interim response designa resposta provisória durante a preparação da solução demorada. Both e rather than an alternative mantêm as duas frentes, com horizontes distintos.', ['Transforma complemento provisório em substituto definitivo.','Inverte a ordem prática explicitada pelo prazo.','Ignora os vários anos exigidos pelo projeto de pavimentação.','Não se relata transferência de recursos; ambos são financiados.']);
add(143,'Vocabulário contextual','Offset e efeito compensatório',`"New trees increased shade along the road, but a simultaneous widening of paved areas offset much of the cooling benefit. The assessment distinguished the trees' contribution from the net result of the redesign." In context, "offset" means:`,[
'counteracted part of the cooling improvement attributed to the trees.',
'made the tree-related cooling improvement easier to measure.',
'spread the cooling improvement over a wider geographical area.',
'delayed the planting until the paved areas had been widened.',
'accounted for the entire cooling improvement observed after redesign.'
], 'Offset tem sentido compensatório: a expansão de pavimento reduz parte do benefício obtido com árvores. Não informa medição mais fácil, difusão, atraso ou causa integral do resfriamento.', ['Não se trata de melhorar a medição.','O efeito descrito é compensação, não dispersão do benefício.','A intervenção é simultânea, não plantio adiado.','A contribuição das árvores é contraposta ao pavimento, não atribuída a ele.']);
add(144,'Sintaxe e escopo','Only e posição do foco',`Original: "Only residents of the designated zone may apply for the grant." Which rewrite preserves the restriction on who may apply, without restricting the purpose for which residents may use their time or the number of grants they may seek?`,[
'Eligibility to apply for the grant is limited to residents of the designated zone.',
'Residents of the designated zone may apply only for this grant.',
'Residents may apply for the grant only while they are physically within the designated zone.',
'Residents of the designated zone may only apply for the grant, rather than receive it.',
'Applications from the designated zone may be approved without checking residence.'
], 'Only modifica residents e restringe a classe de requerentes. Deslocá-lo para grant, ação de aplicar ou localização momentânea cria restrições diferentes; elegibilidade não dispensa verificar residência.', ['Restringe o objeto da candidatura a uma única bolsa.','Troca residência por presença física no momento.','Limita a ação permitida a candidatar-se, criando contraste com receber.','Introduz dispensa de conferência que o texto não concede.']);
add(145,'Coesão e organização textual','Concessão e argumento principal',`"Sea walls can protect the area behind them. Nevertheless, the review recommends keeping evacuation planning in place, since a barrier may be overtopped under conditions beyond its design range." What role does the first sentence play?`,[
'It acknowledges a benefit before the text explains why that benefit does not remove a separate precaution.',
'It states the review’s final recommendation and makes the following precaution a temporary exception.',
'It rejects the usefulness of barriers before replacing them with a wholly different protective approach.',
'It presents overtopping as an observed event that caused the review to abandon evacuation planning.',
'It defines the design range as the area that would no longer need evacuation arrangements.'
], 'O primeiro período concede utilidade à barreira. Nevertheless e since sustentam a manutenção de precaução complementar diante de limite de projeto, não abandono da barreira ou da evacuação.', ['Manter evacuação é a recomendação, sem caráter temporário expresso.','A utilidade da barreira é reconhecida.','Overtopping é possibilidade; a recomendação mantém a evacuação.','Design range diz respeito a condições de operação, não definição de área dispensada.']);
add(146,'Leitura e inferência','Conformidade de processo e resultado',`"The laboratory followed the documented procedure, yet its control result fell outside the acceptance range. The reviewer asked whether the procedure remained suitable rather than assuming that compliance guaranteed a satisfactory result." Which distinction is central?`,[
'Following a procedure and obtaining a result that meets its acceptance criterion are separate questions.',
'An unsatisfactory control result demonstrates that staff departed from the documented procedure.',
'Procedural compliance was rejected as irrelevant because a control result had been recorded.',
'The laboratory changed the acceptance range before following the documented procedure.',
'The reviewer accepted the result because the procedure was documented and followed.'
], 'Yet contrasta cumprimento do procedimento e resultado fora do intervalo. A revisão questiona adequação do método, sem converter resultado insatisfatório em prova de desvio dos profissionais.', ['A primeira oração afirma cumprimento, não desvio demonstrado.','Distinguir questões não torna conformidade irrelevante.','Não se relatou mudança prévia do critério.','A satisfação não é presumida; é justamente problematizada.']);
add(147,'Vocabulário contextual','Deemed e juízo atribuído',`"The first batch was deemed acceptable under the criteria in force at the time. A later review introduced tighter limits but did not reassess the earlier batch." Which paraphrase preserves "deemed" and the temporal qualification?`,[
'The batch was considered acceptable by the earlier criteria, without a new judgment under the tighter limits.',
'The batch was proved to meet the tighter limits because it had passed the earlier assessment.',
'The batch was rejected under the earlier criteria before the later review reconsidered that rejection.',
'The later review treated the earlier batch as unacceptable and withdrew the initial decision.',
'The initial criteria were tightened specifically to make the first batch qualify as acceptable.'
], 'Deemed atribui um juízo de aceitabilidade, condicionado aos critérios então vigentes. Não prova conformidade com padrão posterior nem implica reavaliação que o texto expressamente nega.', ['Aprovação anterior não comprova atendimento aos novos limites.','O lote foi considerado aceitável, não rejeitado.','Não houve reexame da primeira avaliação.','Limites mais exigentes não são apresentados como mecanismo para aprovar o lote.']);
add(148,'Pronomes e referência','This e ligação entre versões',`"The laboratory preserved both the raw instrument file and the corrected export, linking each correction to the corresponding raw entry. This allowed reviewers to reconstruct the changes." What does "This" most directly refer to?`,[
'preserving the two versions together with a record of the links between original entries and corrections.',
'replacing the raw file with the corrected export after removing the original entries.',
'accepting the corrected export as an independent source unrelated to the instrument file.',
'asking reviewers to correct the raw data before an export had been created.',
'discarding corrections that could be linked to entries in the raw instrument file.'
], 'This encapsula a preservação das versões e o vínculo registrado entre elas. Reconstruir alterações depende dessa relação, não de substituição, independência artificial ou eliminação de correções.', ['O original foi preservado, não substituído e removido.','Os arquivos são ligados por correspondências, não tratados como não relacionados.','Não se atribui aos revisores a realização das correções antes da exportação.','O vínculo documenta correções; não as descarta.']);
add(149,'Sintaxe e reescrita','Rather than e objeto da recomendação',`"The reviewer recommended investigating the unexpected result rather than repeating the measurement until an acceptable value appeared." Which rewrite preserves the recommendation?`,[
'The recommendation favoured examining why the result occurred over repeating the test in search of an acceptable value.',
'The recommendation favoured repeating the test until an acceptable value made investigation unnecessary.',
'The recommendation required an acceptable repeat result before an investigation could begin.',
'The recommendation treated repeated measurements and investigation as interchangeable responses.',
'The recommendation opposed investigating a result once an acceptable value had been recorded.'
], 'Rather than contrasta a investigação recomendada com repetição orientada a encontrar valor aceitável. Não fixa nova condição de início nem equipara as duas práticas.', ['Inverte a preferência expressa.','Transforma a prática rejeitada em requisito prévio.','O contraste não trata as respostas como intercambiáveis.','Generaliza oposição a investigar, quando investigar é o recomendado.']);
add(150,'Leitura e inferência','Achado não localizado e documentação',`"No training record was found in the folder examined. The auditor noted that a central training register had not been searched and left the employee's training status unresolved." Which statement accurately reports the finding?`,[
'The examined folder lacked a record, but the audit did not establish whether the employee had received training.',
'The employee was found not to have received training because the folder contained no record.',
'The central register confirmed training after the auditor failed to find a record in the folder.',
'The employee’s training was accepted as complete because another register existed.',
'The auditor found a record but could not decide whether it belonged to the employee.'
], 'O alcance da busca é limitado a uma pasta e o status é explicitamente deixado em aberto. Registro não encontrado ali não confirma falta de formação nem prova positiva em outra fonte.', ['Confunde ausência localizada de documento com ausência da formação.','O registro central não foi consultado.','Existência de outra fonte não comprova formação concluída.','Nenhum registro foi encontrado na pasta examinada.']);
add(151,'Leitura e inferência','Priorização e decisão final',`"The screening tool orders applications for review; it does not determine eligibility. An application placed low on the list can still be approved after assessment." Which summary preserves the tool's stated function?`,[
'It affects the sequence of assessment without itself deciding whether an application qualifies.',
'It decides eligibility provisionally, and assessment confirms the decisions already made.',
'It places approved applications at the top and rejected applications at the bottom.',
'It replaces assessment for low-ranked applications while preserving it for high-ranked ones.',
'It assigns approval according to review time rather than the eligibility criteria.'
], 'Ordenar a fila e decidir elegibilidade são funções diferentes. O exemplo de candidatura mal classificada ainda aprovável reforça que a posição não é decisão antecipada.', ['A regra nega determinação de elegibilidade, inclusive a provisionalidade presumida.','A lista não separa decisões de aprovação e rejeição já tomadas.','Não há dispensa de avaliação para parte da fila.','Não se afirma que tempo de revisão substitui critérios de elegibilidade.']);
add(152,'Vocabulário contextual','Flagged e sinalização para análise',`"The system flagged thirty entries for manual review. After examination, nine were confirmed as errors; the others reflected unusual but valid cases." In this context, "flagged" means:`,[
'identified entries as requiring examination, without classifying every one as an error.',
'removed entries from the source database after confirming they were invalid.',
'certified unusual entries as valid before sending the confirmed errors for review.',
'corrected the entries automatically and requested manual approval of the corrections.',
'merged unusual entries with the nine errors to produce a single corrected record.'
], 'Flagged indica sinalização ou seleção para exame. A revisão posterior distingue nove erros de casos válidos; marcar não é corrigir, remover, certificar ou fundir registros.', ['A marcação antecede confirmação e não informa remoção.','A validade foi estabelecida depois do exame.','Não se relatam correções automáticas anteriores à revisão.','Não há fusão de entradas.']);
add(153,'Coesão e organização textual','Cadeia causal e finalidade da revisão',`"Records from one region omitted a field used by the model. The team therefore checked whether the omission, rather than a difference in applicants' needs, explained the lower scores there." What question motivates the check?`,[
'Whether a difference in data recording could account for a regional scoring difference.',
'Whether applicants in the region had deliberately provided false information in the omitted field.',
'Whether the lower scores proved that the model no longer used the missing field.',
'Whether higher needs in the other regions had already been confirmed by a separate study.',
'Whether the field should be omitted from the other regions so that their scores would fall too.'
], 'Therefore liga omissão regional e investigação de explicação alternativa para notas menores. O texto não acusa fraude nem afirma necessidade de reduzir notas de outros grupos.', ['Omissão de registro não é atribuída a falsidade deliberada dos requerentes.','O campo é usado pelo modelo; não se conclui abandono dessa variável.','Não se informa estudo separado ou necessidades já confirmadas.','A finalidade é explicar a diferença, não reproduzir a omissão.']);
add(154,'Sintaxe e escopo','Restrições por oração relativa',`Compare I. "Applications that lacked evidence were returned." II. "Applications were returned because they lacked evidence." In I, unlike a statement about every application received, the relative clause primarily:`,[
'selects the applications being discussed by specifying which ones lacked evidence.',
'adds a comment that all applications received lacked evidence.',
'states that returning the applications caused the evidence to go missing.',
'places the absence of evidence after the applications had been returned.',
'indicates that the evidence itself was returned instead of the applications.'
], 'A relativa restritiva sem vírgulas delimita o conjunto de candidaturas ao qual se atribui devolução. Não afirma que todo pedido recebido tinha a falta nem inverte sujeito, causa ou sequência.', ['Transforma restrição de subconjunto em afirmação sobre todos os recebidos.','A relativa descreve característica, não efeito da devolução.','Não há marcador de falta posterior à devolução.','O sujeito paciente continua sendo applications.']);
add(155,'Leitura e inferência','Implantação gradual e propósito',`"The agency retained manual assessment in two districts while the new tool was introduced elsewhere. The aim was to compare processing and appeal patterns before extending the tool to those districts." Why was the old process retained there?`,[
'To provide a comparison during the initial rollout rather than make immediate expansion universal.',
'To exempt those districts permanently because their applications were ineligible for automated screening.',
'To validate an expansion already completed across every district in the agency.',
'To process appeals through the new tool while keeping initial applications outside the study.',
'To avoid collecting information about processing times in districts using manual assessment.'
], 'O objetivo é criar comparação durante implantação parcial, antes de extensão futura. While e before especificam coexistência de processos e sequência de decisão; não exclusão definitiva.', ['A retenção tem finalidade comparativa, não isenção permanente por inelegibilidade.','A expansão ainda não abrange os dois distritos.','A comparação inclui processamento e recursos, sem essa divisão.','A agência pretende comparar padrões, não evitar registros do grupo manual.']);
add(156,'Leitura e inferência','Alerta e instrução ao público',`"The notice asked residents to check the next bulletin for updated advice. It did not announce restrictions, although testing had been intensified after an unusual reading." Which statement reflects the notice as described?`,[
'It directed readers to follow later advice without announcing restrictions at that stage.',
'It required readers to stop using the supply until an unchanged routine testing cycle ended.',
'It confirmed restrictions already published in the next bulletin.',
'It announced that the unusual reading had been traced to a reporting error.',
'It told residents that later bulletins would repeat the same advice without revision.'
], 'A instrução é acompanhar boletim seguinte; a ausência de restrições é expressa. Testagem intensificada não equivale a proibição já imposta, erro confirmado ou garantia de conselho invariável.', ['Contraria a ausência de restrição e a intensificação dos testes.','O boletim seguinte é futuro e não confirma restrição já anunciada.','A origem da leitura não foi estabelecida no trecho.','Updated advice admite alteração, não promete repetição idêntica.']);
add(157,'Vocabulário contextual','Pending e condição ainda aberta',`"The initial finding was retained in the log pending confirmatory analysis. The final classification would be entered after that analysis had been reviewed." What does "pending" indicate here?`,[
'The finding remained recorded while a further analytical step was awaited.',
'The finding was removed because the additional analysis had already contradicted it.',
'The classification had been finalised before the analysis was reviewed.',
'The additional analysis was cancelled once the initial finding entered the log.',
'The initial finding was accepted as definitive because it had been recorded.'
], 'Pending marca período de espera por etapa ainda não concluída, sem apagar o achado do registro. A classificação final depende da revisão posterior da análise, não do simples registro.', ['O achado permanece no log e não se relata contradição concluída.','A classificação final vem depois da revisão.','A etapa é aguardada, não cancelada.','Registrar não torna definitiva a classificação.']);
add(158,'Pronomes e referência','Which e comparação entre métodos',`"The laboratory compared a rapid screen with a slower confirmatory procedure, which was intended to verify the initial signal. The screen was used to decide which samples needed that additional examination." In the first sentence, "which" introduces information about:`,[
'the slower confirmatory procedure and its purpose of checking the initial signal.',
'the rapid screen and its role in supplying the final classification.',
'the laboratory’s decision to avoid comparing the two procedures.',
'the additional samples that had already received a final classification.',
'the initial signal and its purpose of replacing confirmatory examination.'
], 'A relativa explicativa se liga a slower confirmatory procedure, antecedente imediato. A segunda frase diferencia triagem e confirmação; a triagem seleciona amostras para exame adicional.', ['O antecedente é o procedimento confirmatório, e a triagem não finaliza a classificação.','O laboratório realizou comparação, não a evitou.','Não há classificação final já atribuída a novas amostras.','Signal é objeto a verificar, não agente destinado a substituir exame.']);
add(159,'Leitura e inferência','Comparabilidade de amostras',`"The two reports used samples collected at different points in the network and at different times. Their numerical difference was therefore not treated as a direct measure of change at one fixed location." Which limitation is identified?`,[
'Both place and time vary, so the difference does not isolate change at a single site.',
'Both reports measured the same sample twice and therefore could not produce different values.',
'The sampling points were fixed, leaving timing as the sole explanation of the difference.',
'The reports excluded numerical measurements and compared descriptions instead.',
'The network had changed its location between collections, invalidating the instruments.'
], 'O texto aponta dois eixos de diferença, local e momento. O contraste entre relatórios não é série temporal diretamente comparável de um ponto fixo; não se invalida equipamento.', ['Não é a mesma amostra medida duas vezes.','Os locais também diferem.','As diferenças são explicitamente numéricas.','Não se relata deslocamento da rede ou instrumento inválido.']);
add(160,'Coesão e organização textual','Despite e concessão',`"Despite repeated public requests for a final answer, the laboratory described the evidence as preliminary and specified when further results were expected." Which rewrite preserves the concessive relation?`,[
'Although the public repeatedly requested a final answer, the laboratory kept its description provisional and gave a timetable.',
'Because the public requested a final answer, the laboratory declared that the evidence had become conclusive.',
'The laboratory described the evidence as preliminary so that the public would request a final answer repeatedly.',
'The public requested a final answer after the laboratory had withdrawn its timetable for further results.',
'The laboratory postponed further analysis until public requests for a final answer had stopped.'
], 'Despite + sintagma nominal pode ser reexpresso por although + oração: a pressão é reconhecida, mas não altera o caráter preliminar. O prazo de resultados adicionais é fornecido, não retirado.', ['Converte concessão em causa e muda evidência preliminar para conclusiva.','Transforma a descrição em finalidade de provocar pedidos.','Inventa retirada do cronograma.','Não se condiciona a análise ao fim dos pedidos.']);
add(161,'Leitura e inferência','Integridade da cópia e interpretação do conteúdo',`"The comparison showed that the working copy matched the preserved source at the time of copying. The report treated that match as evidence of copying integrity, not as a finding about the truth of messages stored on the device." Which distinction is made?`,[
'Faithful reproduction of stored material is distinguished from the factual accuracy of what that material says.',
'The truth of the messages establishes whether the copying process was performed correctly.',
'A matching copy proves that each message accurately describes the events mentioned in it.',
'The source was found unreliable because the working copy reproduced the messages faithfully.',
'The comparison rejected the working copy and substituted the messages for the original device.'
], 'O confronto verifica correspondência entre cópia e fonte no momento indicado. Integridade da reprodução não decide veracidade das afirmações no conteúdo; são objetos de análise distintos.', ['Inverte o critério técnico e toma veracidade como teste de cópia.','Confunde correspondência digital com verdade das mensagens.','Não se atribui falta de confiabilidade à fidelidade.','O confronto constatou correspondência, não rejeição e substituição da fonte.']);
add(162,'Vocabulário contextual','Preserve e finalidade futura',`"The examiner preserved the original file and worked on a duplicate. Preservation was intended to make later comparison possible; the report did not claim that another comparison had already occurred." Which paraphrase fits?`,[
'The source was kept available for possible later checking while examination used a copy.',
'The source was corrected to match the duplicate after a later comparison had been completed.',
'The duplicate replaced the source because preserving both would prevent later checking.',
'The examiner confirmed the findings through a second comparison before making the duplicate.',
'The file was kept because later examination of duplicates had been prohibited.'
], 'Preserve significa conservar, com finalidade de possibilitar conferência futura. Intended to descreve propósito; não declara revisão já realizada nem proíbe exame de cópias.', ['Conservar a fonte não é corrigi-la, e a comparação posterior não foi relatada.','A fonte foi mantida para comparação, não descartada por incompatibilidade.','Inventa comparação anterior e inverte a produção da cópia.','Não há proibição de examinar duplicatas; isso foi feito.']);
add(163,'Sintaxe e escopo','Before e conjunto de ações',`"Before examining the contents, the examiner recorded the device's condition, disconnected its network access and produced a working copy." Which event is explicitly placed after all three listed actions?`,[
'Examining the device’s contents.',
'Recording the condition before disconnection.',
'Producing the working copy before recording the condition.',
'Disconnecting network access after examining the contents.',
'Comparing the findings with a second examiner’s conclusions.'
], 'A oração inicial com before enquadra as três ações coordenadas como anteriores ao exame de conteúdo. A enumeração não menciona segundo examinador e não autoriza inverter o marco principal.', ['É uma das ações prévias, não o evento posterior às três.','Também é ação prévia; a ordem proposta não é o que o comando pede.','Contradiz a posição temporal da desconexão antes do exame.','Não se menciona confronto com outro examinador.']);
add(164,'Leitura e inferência','Lacuna de registro e certeza',`"The log identifies the file received at 08:00 and the version examined at 10:00. No entry explains a difference between them. The reviewer requested an account of the intervening handling rather than attributing the difference to a named person." What remains to be established?`,[
'How the file changed during the interval and whether the available handling information explains it.',
'Whether the reviewer had already established that the recipient deliberately changed the file.',
'Whether the two recorded times refer to a single version that contains no difference.',
'Whether naming a person removes the need to explain the handling interval.',
'Whether the version examined at 10:00 was received before the 08:00 entry.'
], 'O pedido visa explicar diferença e manuseio entre os registros, sem imputação já demonstrada. As datas delimitam a lacuna; ausência de anotação não identifica automaticamente uma pessoa.', ['A atribuição deliberada foi evitada, não estabelecida.','A diferença entre versões é explicitamente constatada.','O texto pede explicação em vez de substituir evidência por nome.','A sequência não apresenta recebimento da versão de 10h antes de 8h.']);
add(165,'Coesão e organização textual','So that e propósito sem garantia',`"A second examiner received the copy so that the interpretation could be checked independently. The account stops at the transfer and gives no outcome of the proposed check." Which statement is supported?`,[
'The transfer enabled an intended independent check, but its result is not reported.',
'The independent check confirmed the first interpretation before the transfer took place.',
'The second examiner rejected the interpretation after comparing it with the original.',
'The copy was transferred because an independent check had already found an error.',
'Independence was established by agreement between the two examiners’ conclusions.'
], 'So that indica finalidade da transferência; could be checked exprime possibilidade criada. O texto limita o relato à transferência e não informa execução, conclusão ou concordância.', ['Inverte a cronologia e inventa confirmação.','Acrescenta rejeição e confronto não narrados.','Cria um resultado anterior como causa da transferência.','Não se relata acordo; independência não é definida como concordância.']);
add(166,'Leitura e inferência','População observada e alvo da política',`"The pilot recruited volunteers already seeking work. The proposed expansion would include people who had not applied for assistance. The report asks whether the same participation pattern would be observed in that wider population." Which difference motivates the question?`,[
'The expansion would reach a population not selected through the same initial act of volunteering.',
'The expansion would exclude everyone who had previously sought work or assistance.',
'The pilot recruited people without an interest in work, unlike the wider population.',
'The participation pattern had been measured in the wider population before the pilot began.',
'The proposed expansion would change the programme’s objective from employment to volunteering.'
], 'O piloto depende de adesão de pessoas já procurando trabalho; a expansão alcançaria também quem não pediu assistência. O texto questiona transportabilidade do padrão, sem afirmar exclusão dos voluntários ou objetivo diferente.', ['Incluir outro grupo não significa excluir todos os anteriores.','Contradiz a busca de trabalho já presente nos voluntários.','A evidência sobre a população ampliada é pergunta, não medida prévia.','Volunteering descreve recrutamento, não objetivo final do programa.']);
add(167,'Coesão e organização textual','Not because... but because',`"The city extended the pilot, not because its impact had been established, but because the preliminary results justified collecting evidence from a larger group." Which account gives the reason the writer endorses?`,[
'Preliminary results warranted further investigation through a broader pilot.',
'An established impact required the city to replace investigation with permanent adoption.',
'Collecting evidence had become unnecessary after the preliminary results were released.',
'The extension was intended to establish that earlier results had been collected incorrectly.',
'The city had found a negative impact and extended the pilot to reverse that finding.'
], 'Not because rejeita impacto estabelecido como motivo; but because afirma justificativa para investigar em grupo maior. Extender piloto não equivale a adotar permanentemente ou constatar resultado negativo.', ['O motivo é explicitamente negado e não se relata adoção permanente.','Coletar mais evidência é a finalidade, não tarefa dispensada.','Não há erro anterior demonstrado como objeto da extensão.','Não se relata impacto negativo nem intenção de revertê-lo.']);
add(168,'Semântica e reescrita','Unless e manutenção de comparador',`"Unless the comparison group is retained, the next assessment will be unable to distinguish programme effects from changes affecting both groups." Which rewrite preserves the warning?`,[
'Removing the comparison group would prevent the next assessment from separating the two sources of change.',
'Keeping the comparison group would make it impossible to identify changes affecting both groups.',
'Removing the comparison group would establish that the programme caused the changes observed next.',
'The comparison group must experience different background changes before programme effects can be assessed.',
'The next assessment can distinguish the causes of change whether or not the comparison group is retained.'
], 'Unless equivale a if... not: sem manter o grupo, a distinção fica inviável segundo o aviso. A paráfrase preserva a negativa e seu alcance, sem prometer resultado causal com ou sem comparador.', ['Inverte o efeito de manter o grupo.','A retirada prejudica a distinção, não estabelece causalidade.','Não se exige exposição a mudanças de fundo distintas.','Apaga a condição apontada como necessária.']);
add(169,'Vocabulário contextual','Purported e distanciamento',`"The briefing described the purported benefits of the scheme, then asked which of them had been supported by an independent evaluation." Why does the writer use "purported" rather than simply "proven"?`,[
'To present the benefits as claims whose evidential support still needs to be examined.',
'To identify the benefits as independently established before the scheme began.',
'To show that the briefing had disproved the benefits through a completed evaluation.',
'To distinguish financial benefits already measured from social benefits already confirmed.',
'To indicate that the scheme had been renamed after an independent evaluation.'
], 'Purported marca benefício alegado ou apresentado como tal, sem endosso automático. O pedido de examinar apoio independente reforça distância entre alegação e comprovação, sem dizer que toda alegação seja falsa.', ['A palavra não confere comprovação prévia.','Distância diante de alegação não é refutação concluída.','Não se introduz classificação entre financeiro e social.','Não há relação com nomeação ou renomeação do programa.']);
add(170,'Sintaxe e escopo','Merely e limite do indicador',`"The figures show that participants completed the course; they do not, merely by showing completion, establish improved employment prospects." Which reading preserves the scope of "merely"?`,[
'Course completion by itself is insufficient to establish improved employment prospects.',
'Course completion is irrelevant to evaluating any aspect of the programme.',
'The figures establish improved employment prospects for participants who completed more than one course.',
'The figures show that participants were employed before they completed the course.',
'Employment prospects cannot be investigated once course completion has been measured.'
], 'Merely by limita o poder de uma evidência específica tomada isoladamente. Não declara irrelevância da conclusão de curso, impossibilidade de avaliar emprego ou condição de múltiplos cursos.', ['Insuficiência isolada não é irrelevância para toda avaliação.','Não existe distinção por número de cursos concluídos.','Não se afirma emprego anterior.','Medir conclusão não impede investigar emprego posteriormente.']);
add(171,'Vocabulário contextual','Threshold e critério de decisão',`"The validation plan set an acceptance threshold before testing began. Results just below it were not rounded upward to secure a pass." In this passage, "threshold" denotes:`,[
'a predefined boundary used to decide whether the test met the acceptance requirement.',
'the average of the results obtained after unsuccessful tests were excluded.',
'a target changed during testing to match the highest result achieved.',
'the number of samples that could be rounded upward without review.',
'a description of uncertainty that replaced the acceptance decision.'
], 'Threshold é limiar ou fronteira decisória previamente fixada. O segundo período informa que resultados inferiores não foram artificialmente elevados; não redefine o limiar como média ou incerteza.', ['O critério precede resultados e não é média selecionada a posteriori.','O texto não relata alteração para ajustar aprovação.','O arredondamento é de resultados, não contagem de amostras autorizadas.','O limiar orienta a decisão, não a substitui por descrição.']);
add(172,'Leitura e inferência','Uso pretendido e extrapolação de validação',`"The method met the criteria in clear-water samples. Before accepting it for sediment-rich samples, the laboratory required further work, since that material had not been included in the trial." Which statement would go beyond the evidence?`,[
'The method has already been shown to meet the criteria in sediment-rich samples.',
'Clear-water samples were included in the work already completed.',
'Acceptance for sediment-rich samples was not based solely on the existing trial.',
'The laboratory distinguished the tested material from a proposed additional use.',
'Further work was required before the proposed use would be accepted.'
], 'A afirmação de conformidade já demonstrada em material rico em sedimento contradiz sua ausência no ensaio. As outras opções mantêm o recorte testado e a necessidade de trabalho adicional.', ['O texto informa resultados em amostras de água clara.','A aceitação adicional depende de novo trabalho, não só do ensaio existente.','A distinção entre materiais é explícita.','Preserva a condição anterior à aceitação.']);
add(173,'Pronomes e referência','Those e recuperação de substantivo',`"The team compared results obtained under laboratory conditions with those obtained during field deployment. The latter were more variable, although the same instrument model was used." What do "those" and "the latter" refer to?`,[
'Those refers to results; the latter identifies the results obtained in the field.',
'Those refers to instruments; the latter identifies the model used in the laboratory.',
'Those refers to conditions; the latter identifies the laboratory conditions.',
'Those refers to the team members; the latter identifies the field technicians.',
'Those refers to deployments; the latter identifies a later change of instrument model.'
], 'Those evita repetir results; the latter seleciona o segundo termo da comparação, resultados em campo. O texto mantém o modelo do instrumento e não apresenta técnicos como termos comparados.', ['O objeto comparado são resultados, não instrumentos.','Those substitui results, e latter aponta para campo, não laboratório.','Não há comparação de pessoas como antecedente disponível.','Não se relata modelo posterior diferente.']);
add(174,'Sintaxe e escopo','Except where e domínio da exceção',`"The procedure applies to all submitted samples except where the accompanying record identifies a different authorised method." Which sample falls within the stated exception?`,[
'A submitted sample whose accompanying record specifies another authorised method.',
'A submitted sample whose accompanying record is complete but specifies this procedure.',
'A submitted sample for which an analyst prefers an unlisted method.',
'A submitted sample with no accompanying record identifying an alternative.',
'A submitted sample for which another method exists but is not identified in its record.'
], 'A exceção exige método diferente, autorizado e identificado no registro acompanhante. Existência abstrata, preferência ou ausência documental não satisfazem a condição descrita.', ['O registro indica o próprio procedimento, não método diferente.','Preferência não equivale a método autorizado documentado.','A ausência de identificação não aciona a exceção.','Existência de alternativa não basta sem sua identificação no registro.']);
add(175,'Semântica e reescrita','Not until e conclusão de etapa',`"Not until the interference study had been reviewed was the method approved for routine use." Which statement is consistent with the timing expressed?`,[
'Review of the interference study was completed before approval for routine use was granted.',
'Approval was granted before the interference study had been reviewed.',
'The interference study began after the method had already entered approved routine use.',
'The review was postponed because the method’s approval had made it unnecessary.',
'Routine approval and the start of the interference study were described as the same event.'
], 'Not until com past perfect estabelece revisão concluída como marco anterior à aprovação. A inversão was the method approved não modifica essa ordem, apenas enfatiza a restrição temporal.', ['Inverte revisão e aprovação.','Também coloca estudo depois de uso já aprovado.','A revisão é requisito temporal, não etapa dispensada.','O trecho distingue eventos e explicita anterioridade da revisão.']);
add(176,'Leitura e inferência','Projeção e pressuposto condicional',`"Under the high-emissions assumption, the model projects greater warming than under the lower-emissions assumption. The bulletin presents both as conditional projections, not as a statement of which path will occur." Which claim preserves this distinction?`,[
'The projected outcomes differ with the assumptions, without the bulletin selecting the future path.',
'The bulletin predicts that the high-emissions path will occur because its projected warming is greater.',
'The lower-emissions projection is an observation of warming already measured.',
'The model produces the same outcome under both assumptions but assigns them different names.',
'The existence of two projections means the bulletin reports no relationship between assumptions and outcomes.'
], 'As projeções são condicionadas aos pressupostos. Comparar resultados não escolhe qual trajetória se realizará; não se trata de observação passada ou ausência de relação entre hipótese e saída.', ['Resultado mais intenso não identifica a trajetória futura que ocorrerá.','Projeção condicional não é medição passada.','O texto declara resultados diferentes.','A comparação informa justamente a dependência dos resultados em relação às hipóteses.']);
add(177,'Vocabulário contextual','Range e estimativa pontual',`"The report gives a range of plausible outcomes rather than a single point estimate. Readers are asked not to present the upper end as the report's central forecast." Which practice conflicts with that instruction?`,[
'Reporting the upper endpoint as the central forecast without retaining the range.',
'Identifying the upper endpoint as one boundary of the reported range.',
'Describing the report as presenting more than one plausible outcome.',
'Distinguishing an interval of outcomes from a single central value.',
'Retaining the authors’ warning about how the upper endpoint should be described.'
], 'A orientação impede transformar a borda superior em previsão central. Descrevê-la como limite, conservar o intervalo e reproduzir a ressalva respeitam a distinção requerida.', ['Chamar a borda de limite preserva sua função.','O relatório apresenta pluralidade de resultados plausíveis.','É a distinção explicitada no trecho.','Manter a ressalva não viola a instrução.']);
add(178,'Conectores e coesão','Albeit e concessão reduzida',`"The updated estimate remains above the earlier baseline, albeit by a smaller margin than first reported." Which rewrite preserves both comparisons?`,[
'It is still higher than the earlier baseline, although the difference is smaller than initially reported.',
'It is now below the earlier baseline because the initially reported difference was too small.',
'It equals the earlier baseline, even though the initial report placed it above that level.',
'It exceeds the initial estimate by a larger margin than it exceeds the baseline.',
'It is higher than the baseline only because the earlier baseline has been raised.'
], 'Albeit introduz concessão: a estimativa continua acima da base, mas a distância é menor que a inicialmente relatada. Não transforma diferença menor em nível inferior ou igual.', ['Confunde redução da margem positiva com queda abaixo da base.','Continua above, não igual.','O trecho compara margem atual e margem relatada, sem esse excesso adicional.','Não há alteração da base como causa da diferença.']);
add(179,'Semântica e reescrita','Would otherwise e cenário alternativo',`"The assessment estimates that the new shading reduced exposure compared with what would otherwise have occurred during the same hot period." What does "otherwise" introduce?`,[
'An estimated alternative without the shading against which the observed intervention is compared.',
'An earlier period whose temperatures were measured before the shading was installed.',
'A second shading design that was installed at the same site during the assessment.',
'A forecast that exposure will increase after the shading has been removed.',
'A statement that the hot period itself would not have occurred without the shading.'
], 'Would otherwise have occurred introduz desfecho contrafactual estimado sem a intervenção, no mesmo período. Não é necessariamente medição de outro ano, projeto alternativo instalado ou previsão futura.', ['O comparador é cenário alternativo no mesmo período, não período anterior identificado.','Não se menciona um segundo projeto executado.','A forma refere-se à alternativa passada, não futuro após remoção.','O contrafactual diz respeito à exposição, não à existência do período quente.']);
add(180,'Coesão e organização textual','Not so much... as e ênfase',`"The disagreement is not so much about whether temperatures changed as about how much confidence to place in the estimated rate." What does the construction emphasise?`,[
'The main dispute concerns confidence in the rate estimate rather than the occurrence of change itself.',
'The parties agree that the rate is certain but disagree over whether any change occurred.',
'The estimated rate is presented as a substitute for measuring whether temperatures changed.',
'The construction assigns exactly equal weight to both subjects of disagreement.',
'The parties reject the existence of a rate estimate because they agree that temperatures changed.'
], 'Not so much... as desloca a ênfase para o segundo termo, grau de confiança na taxa. Não exige ausência total de debate sobre o primeiro, nem distribui peso igual entre ambos.', ['Inverte a ênfase e inventa certeza consensual da taxa.','Não se descreve substituição de uma medida por outra.','A construção marca diferença de peso, não igualdade exata.','A estimativa existe e sua confiança está em discussão.']);
add(181,'Leitura e inferência','Critério prévio e explicação posterior',`"The agency published its scoring criteria before receiving proposals. After selecting a supplier, it issued a separate account of how those criteria had been applied. The report distinguishes advance notice from justification of a completed decision." Which document serves the latter function?`,[
'The account issued after selection explaining the application of the criteria.',
'The criteria published before any proposal was received.',
'The supplier’s original proposal containing its own preferred scoring method.',
'The notice announcing that proposals would be accepted in a later round.',
'The unpublished draft that first proposed creating a scoring system.'
], 'The latter function é a segunda função contrastada: justificar decisão concluída. O relato posterior explica a aplicação dos critérios; a divulgação anterior atende à primeira função, aviso prévio.', ['Corresponde à primeira função, não à justificativa posterior.','Não se relata documento do fornecedor definindo método próprio.','Rodada futura não explica a decisão já concluída.','Rascunho inédito não é o relato posterior mencionado.']);
add(182,'Vocabulário contextual','Redacted e divulgação parcial',`"The published contract was redacted to remove bank details, but its price, duration and service obligations remained visible." Which interpretation fits "redacted"?`,[
'Selected information was concealed while the rest of the document was made available.',
'The entire contract was withdrawn so that none of its terms remained public.',
'The bank details were rewritten as new contractual payment obligations.',
'The price and duration were replaced with estimated figures before publication.',
'The document was translated into another language without omitting any content.'
], 'Redacted significa expurgado ou ocultado em trechos selecionados. O período especifica retirada dos dados bancários e preservação de termos visíveis; não tradução ou alteração substantiva do contrato.', ['Preço, prazo e obrigações continuam visíveis.','Ocultação de informação não cria obrigação contratual diferente.','Não se informa substituição dos valores ou datas.','A operação envolve omissão de conteúdo, não tradução integral.']);
add(183,'Pronomes e referência','Former e latter em categorias documentais',`"Reviewers requested both the evaluation criteria and the reasons for individual scores. The former were already public; the latter were supplied in the agency's response." Which information was supplied in the response?`,[
'The reasons for the individual scores.',
'The evaluation criteria already in public circulation.',
'The reviewers’ reasons for requesting the criteria.',
'The individual proposals submitted by every supplier.',
'The list of reviewers who had assigned the scores.'
], 'Former retoma o primeiro membro, critérios; latter retoma o segundo, motivos das notas individuais. A resposta fornece estes últimos, sem mudar o par comparado.', ['São o primeiro termo e já estavam públicos.','Troca motivos das notas por motivos do pedido.','Propostas não são o segundo termo do par inicial.','Não se relata lista de avaliadores como objeto solicitado.']);
add(184,'Leitura e inferência','Confronto entre afirmação e registro',`"The summary said that price had determined the ranking. The evaluation sheet, however, showed that service quality carried more weight and changed the order that price alone would have produced." What is the point of the contrast?`,[
'The detailed record challenges the summary’s description of what determined the ranking.',
'The evaluation sheet confirms that service quality and price produced the same order.',
'The summary gives a more detailed account of weighting than the evaluation sheet.',
'Price was omitted from the ranking because the sheet assigned greater weight to quality.',
'The change in order demonstrates that the quality scores were assigned after the ranking was published.'
], 'However introduz evidência que tensiona a síntese de preço determinante: qualidade mais pesada alterou a ordem. Peso maior não significa exclusão de preço ou manipulação temporal.', ['O registro mostra mudança de ordem em relação a preço isolado.','A síntese é mais redutiva, não mais detalhada.','Preço continuou sendo considerado, embora não sozinho.','Não há cronologia que demonstre atribuição posterior de notas.']);
add(185,'Sintaxe e escopo','Without e preservação de condições',`"The agency explained the scoring process without disclosing protected design details." Which paraphrase preserves both the action and the limitation, without deciding whether that limitation was legally required?`,[
'The scoring process was explained, while protected design details were not disclosed.',
'Protected design details were disclosed before the scoring process could be explained.',
'The scoring process was withheld because the agency disclosed the protected details instead.',
'The explanation established that the design details were not entitled to protection.',
'The agency explained that withholding details made any explanation of scoring impossible.'
], 'Without disclosing limita o que foi divulgado sem negar a explicação. A paráfrase conserva os dois fatos e evita adicionar conclusão jurídica sobre a necessidade ou validade da proteção.', ['Inverte a limitação expressa.','Nega a explicação afirmada e divulga o que foi retido.','Não se decide que a proteção seja indevida.','O próprio relato diz que houve explicação apesar da limitação.']);
add(186,'Leitura e inferência','Finalidade inicial e novo uso',`"The survey collected contact details to arrange interviews. A later proposal sought to use them for promotional messages. The review treated this as a new purpose requiring separate consideration, not as part of arranging interviews." Which reading is accurate?`,[
'The later proposal would use the same details for an objective distinct from the one described at collection.',
'Promotional messages were already included in the stated interview-arrangement purpose.',
'The proposal required new contact details because the original ones had been destroyed.',
'The review approved the messages because arranging interviews and promotion are identical purposes.',
'The contact details were collected after the proposal for promotional messages had been assessed.'
], 'O texto distingue uso inicial para entrevistas e objetivo promocional posterior. Reutilizar o mesmo dado não torna a finalidade a mesma; não se relata destruição, aprovação ou coleta posterior à proposta.', ['A revisão expressamente separa promoção e agendamento.','Não há destruição ou exigência de nova coleta narradas.','Não se aprovou equivalência das finalidades.','Inverte coleta inicial e proposta posterior.']);
add(187,'Vocabulário contextual','Retention e duração de guarda',`"The schedule distinguishes collection from retention: a field may be necessary when participants enrol but need not remain identifiable after follow-up ends." Which interpretation of "retention" fits the contrast?`,[
'Keeping information over time, as distinct from obtaining it at enrolment.',
'Checking whether participants accurately remember their enrolment answers.',
'Recruiting additional participants after the original follow-up period.',
'Transferring the collected fields to a different organisation for verification.',
'Replacing identifying fields with new questions before enrolment begins.'
], 'Retention é guarda ao longo do tempo. A frase distingue necessidade na coleta e manutenção posterior identificável; não fala de memória, novo recrutamento, transferência ou novas perguntas.', ['Escolhe sentido de memória em vez de guarda dos dados no contexto.','Não significa recrutamento posterior.','Transferir pode envolver guarda, mas não define retention e não é relatado.','Não se trata de redesenho do questionário antes da coleta.']);
add(188,'Pronomes e referência','Their e antecedente plural',`"Researchers asked the coordinators to remove identifiers from the files once their follow-up function had ended. In this instruction, it is the identifiers whose function is time-limited." Which revision makes that reference explicit?`,[
'Remove the identifiers once the identifiers’ follow-up function has ended.',
'Remove the identifiers once the coordinators’ follow-up function has ended.',
'Remove the files once the researchers’ follow-up function has ended.',
'Remove the coordinators once the files’ research function has ended.',
'Remove the identifiers so that the researchers’ follow-up function can begin.'
], 'A segunda frase fixa identifiers como referente de their. Repeti-lo torna explícita a função que deve terminar antes da retirada, sem trocar objeto removido ou motivo temporal.', ['Transfere a função limitada aos coordenadores.','Muda referente e objeto de remoção para os arquivos.','Muda objeto removido para pessoas e função para arquivos.','Troca condição de término por finalidade de início da função dos pesquisadores.']);
add(189,'Sintaxe e escopo','No longer e mudança de estado',`"Identifiers must be removed when they are no longer needed for the approved follow-up." Which statement preserves the temporal force of "no longer"?`,[
'Removal becomes required when a previously existing need for identifiers has ended.',
'Removal is required before any need for identifiers has arisen.',
'The instruction states that identifiers were never needed at any stage of the follow-up.',
'The instruction requires identifiers to remain until a different research purpose is proposed.',
'The need for identifiers begins only after their removal has been completed.'
], 'No longer indica cessação de estado anterior: deixaram de ser necessários. A condição não é ausência de necessidade em todos os momentos, fim de outra pesquisa ou começo posterior à remoção.', ['Antecipa a retirada a uma necessidade ainda não surgida.','Converte cessação de necessidade em necessidade nunca existente.','O marco é o fim da necessidade aprovada, não proposta de outra finalidade.','Inverte a dependência temporal descrita.']);
add(190,'Coesão e organização textual','Justificação por categoria e propósito',`"The review asked teams to justify each category of personal data separately. A general statement that the project was valuable would not explain why a particular field was necessary." What is the purpose of the second sentence?`,[
'To clarify why support for the project as a whole does not answer a field-specific question.',
'To establish that a valuable project cannot make necessary use of personal data.',
'To replace category-level justifications with a general statement about project value.',
'To require a separate project to be created for every field in the existing dataset.',
'To show that the review had already found each field unnecessary.'
], 'O segundo período explicita a granularidade da justificativa exigida: valor global do projeto não responde à necessidade de cada campo. Não presume desnecessidade de todos ou proíbe dado pessoal.', ['O texto não nega possibilidade de necessidade em projeto valioso.','É justamente a substituição que o texto recusa.','Separar justificativas não é criar projetos distintos.','O pedido de justificar não equivale a achado prévio sobre todos os campos.']);
add(191,'Leitura e inferência','Indicadores distintos e hipótese concorrente',`"Notifications rose after a reporting portal was simplified, while admissions for the same syndrome remained stable. The bulletin said that improved reporting might explain part of the rise, but it called for further investigation of other causes." Which summary preserves the bulletin's position?`,[
'A reporting change is considered a partial explanation, while other explanations remain open.',
'Stable admissions establish that the entire notification rise was caused by the new portal.',
'The notification rise establishes increased admissions despite the recorded stable figures.',
'The portal is excluded as an explanation because reports and admissions are different indicators.',
'Further investigation was rejected after the bulletin accepted the reporting change as the final cause.'
], 'Might e part limitam força e extensão da hipótese. Internações estáveis não convertem essa possibilidade em explicação integral; o boletim mantém investigação de outras causas.', ['Transforma possibilidade parcial em atribuição integral comprovada.','Contradiz estabilidade das internações.','A diferença entre indicadores não exclui a hipótese proposta.','O boletim pede investigação adicional, não a rejeita.']);

const expected=Array.from({length:50},(_,i)=>i+142);
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(n=>!rows.some(r=>r.n===n)))throw Error('Manifesto inválido');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='ingles').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Opções/razões inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{question:{...previous.get(r.n),area:r.area,topic:r.topic,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'ingles-ajustes-20261210-l4'},decision:'replace',rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=7&&n<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=['https://dictionary.cambridge.org/us/grammar/british-grammar/only','https://dictionary.cambridge.org/grammar/british-grammar/no-longer-not-any-longer','https://dictionary.cambridge.org/grammar/british-grammar/although-or-though','https://dictionary.cambridge.org/dictionary/english/albeit'];
fs.writeFileSync('dist/assets/ingles-ajustes-lote4.js','// Inglês: lote 4, IDs e números 142–191 preservados.\nexport const inglesAjustesLote4 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Ingles_Ajustes_Lote_4_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'f752511',count:50,numbers:expected,method:'50 substituições completas. Passagens hipotéticas autorais e independentes; leitura de inferência, escopo, contraste, retomada e vocabulário efetivamente presente no texto. Quatro razões específicas por item; sem exigir conhecimento jurídico, clínico ou técnico externo e sem preencher opções automaticamente.',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
