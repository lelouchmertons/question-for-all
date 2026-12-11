import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,area,topic,stem,options,explanation,reasons)=>rows.push({n,area,topic,stem,options,explanation,reasons});
// Correta na posição inicial antes do embaralhamento; nenhuma opção recebe preenchimento automático.
add(42,'Conectores e coesão','Concessão e limitação de alcance',`"Although the survey covered fewer districts than planned, the responses revealed a recurring difficulty in accessing services. The authors caution against estimating national prevalence from these responses." Which statement preserves both the concession and the caution?`,[
'A recurring difficulty was identified despite limited coverage, but its national frequency was not established.',
'Limited coverage prevented identification of a recurring difficulty, although national frequency could be estimated.',
'The recurrence established national prevalence, although fewer districts were covered than originally planned.',
'The authors reduced district coverage because a recurring difficulty had already been identified nationally.',
'The surveyed districts were representative because responses described the same difficulty in accessing services.'
], 'Although admite uma limitação sem negar o achado. A recorrência no conjunto observado não estabelece frequência nacional; a segunda frase restringe expressamente essa generalização.', ['Nega o achado e permite a inferência que o texto desaconselha.','Confunde repetição no conjunto observado com prevalência nacional.','Inventa causa e anterioridade para a redução da cobertura.','Semelhança de relatos não demonstra representatividade da seleção.']);
add(43,'Conectores e coesão','Finalidade e resultado comprovado',`"The team anonymised the records so that external reviewers could examine them without receiving direct identifiers. Whether the remaining variables permit re-identification has not been assessed." Which claim is supported?`,[
'Removing direct identifiers was intended to enable external review, but the residual identification risk remains unassessed.',
'The assessment established that removing direct identifiers prevented identification through the remaining variables.',
'External reviewers anonymised the records after assessing whether the remaining variables identified participants.',
'The records were anonymised because external reviewers had already identified participants from indirect variables.',
'External review was postponed until the team established that the remaining variables could identify participants.'
], 'So that apresenta a finalidade da anonimização. A ressalva mantém desconhecido o risco pelas outras variáveis; retirar identificadores diretos não prova anonimato irreversível.', ['Converte avaliação não realizada em garantia comprovada.','Troca o agente e afirma avaliação ausente.','Acrescenta identificação prévia e causa não relatadas.','Não há notícia de adiamento ou risco já demonstrado.']);
add(44,'Conectores e coesão','Whereas e contraste',`"Whereas the earlier guidance required paper originals, the revised guidance accepts authenticated digital copies. The retention period is unchanged." Which paraphrase preserves the contrast?`,[
'The accepted format changed, while the duration for which records must be retained remained the same.',
'The retention period changed, while paper originals continued to be the accepted format.',
'Digital copies became acceptable because the revised guidance shortened the retention period.',
'The revised guidance accepts paper originals after digital copies have been retained for a new period.',
'Authenticated copies were accepted under the earlier guidance but excluded under the revised guidance.'
], 'Whereas contrapõe a exigência antiga de original em papel à aceitação atual de cópia digital autenticada. A última frase preserva o prazo de guarda; não o relaciona causalmente à mudança.', ['Inverte a dimensão alterada e a preservada.','O prazo não foi reduzido e não há causa afirmada.','Acrescenta sequência e novo prazo ausentes.','Inverte a direção da alteração normativa.']);
add(45,'Conectores e coesão','Unless e condição negativa',`A rule states: "Do not release the dataset unless the ethics panel has authorised disclosure." A manager paraphrases it as "If authorisation is obtained, release is compulsory." What is wrong with the paraphrase?`,[
'It turns a necessary condition for release into a condition that requires release to occur.',
'It treats lack of authorisation as a reason to withhold release, contrary to the rule.',
'It makes authorisation depend on release, as the original rule expressly requires.',
'It replaces a rule permitting disclosure without authorisation with a rule requiring authorisation.',
'It assumes that the ethics panel can authorise disclosure, although the rule gives that power to the manager.'
], 'Unless impõe autorização como condição necessária para liberar. A regra não determina que toda autorização obrigue a liberação; podem existir outros requisitos ou razões para não divulgar.', ['Reter sem autorização está de acordo com a regra, não contra ela.','O original não condiciona autorização à liberação anterior.','O original já veda divulgar sem autorização.','A competência para autorizar pertence ao painel nas duas formulações.']);
add(46,'Conectores e coesão','Coesão referencial entre achados',`"The specimens were collected before the storage fault occurred. The fault may therefore explain their deterioration, but it cannot explain their initial selection." What does "their" refer to in both occurrences?`,[
'The specimens, whose deterioration and initial selection are being distinguished.',
'The storage faults, whose deterioration preceded the collection of specimens.',
'The collection procedures, whose selection resulted from the storage fault.',
'The initial selections, which deteriorated when the fault occurred.',
'The explanations, which were selected before specimens were collected.'
], 'Their retoma specimens nas duas ocorrências. A cronologia separa uma alteração posterior possível da seleção inicial anterior, sem mudar o referente do possessivo.', ['Fault é singular e não é o objeto que se deteriora.','Collection procedures não aparece como referente plural disponível.','Selection é propriedade atribuída às amostras, não o referente de their.','Explanations não constitui o referente no trecho.']);
add(47,'Conectores e coesão','Consequência e grau de certeza',`"The seal was found broken on arrival. Consequently, the receiving laboratory could not certify that the container had remained unopened throughout transport." Which conclusion follows?`,[
'The broken seal prevented certification of continuous closure, without itself establishing when the container was opened.',
'The broken seal established that the receiving laboratory opened the container before documenting its arrival.',
'The laboratory certified that the container had been opened during transport because the seal was broken.',
'The container remained unopened during transport because the damage was first recorded on arrival.',
'The laboratory determined that the seal had been broken before the container was dispatched.'
], 'A consequência é impossibilidade de certificar fechamento contínuo. O registro do lacre rompido não identifica autor ou momento; “could not certify” não significa certificar o oposto.', ['Atribui autoria e momento sem suporte.','Converte impossibilidade de certificar em confirmação de abertura no transporte.','Momento de detecção não prova fechamento anterior.','Acrescenta determinação de momento anterior ao despacho.']);
add(48,'Conectores e coesão','This e retomada de proposição',`"Two sites used a revised definition, whereas the other sites retained the old one. This made the pooled estimate difficult to interpret." In the second sentence, "This" most directly refers to:`,[
'the use of different definitions across sites within the same pooled estimate.',
'the fact that two sites contributed more records than the remaining sites.',
'the decision to exclude the old definition from the pooled estimate.',
'the use of a revised definition by every site participating in the study.',
'the difficulty in interpreting an estimate that had already been validated.'
], 'O demonstrativo encapsula a situação anterior: definições heterogêneas entre locais. Não retoma quantidade de registros, exclusão, uniformidade ou validação, fatos não afirmados.', ['Não há comparação de quantidade de registros.','A definição antiga continuou sendo usada.','O contraste afirma heterogeneidade, não revisão em todos os locais.','Repete o resultado e acrescenta validação inexistente.']);
add(49,'Sintaxe e ordem','Inversão após expressão negativa',`A report emphasises that access was granted only after the records had been checked. Which sentence uses standard subject–auxiliary inversion after the fronted expression while preserving that sequence?`,[
'Only after the records had been checked was access granted to the reviewers.',
'Only after had the records been checked access was granted to the reviewers.',
'Only after the records had been checked access was granted to the reviewers.',
'Only after access had been granted were the records checked by the reviewers.',
'Only after the records had been checked did access granted to the reviewers.'
], 'A expressão restritiva anteposta provoca inversão na oração principal: was access granted. A subordinada mantém ordem declarativa; a alternativa com acesso anterior é gramatical, mas inverte os fatos.', ['Inverte indevidamente a subordinada e deixa a principal sem a inversão requerida.','Falta inversão na principal após only after anteposto.','Inverte a sequência de verificação e acesso.','Did não pode auxiliar granted nessa passiva; seria was access granted.']);
add(50,'Conectores e coesão','Nevertheless e mudança de expectativa',`"Every required field had been completed. Nevertheless, the audit found that several entries were inaccurate." What expectation does "Nevertheless" counter?`,[
'The expectation that formal completeness would be accompanied by accurate information.',
'The expectation that inaccurate entries would prevent the required fields from being filled.',
'The expectation that the audit would find required fields left blank rather than inaccurate.',
'The expectation that completing fields would require an audit to occur beforehand.',
'The expectation that every inaccurate entry would concern a field outside the required set.'
], 'A completude formal pode sugerir qualidade, mas o segundo período contrasta preenchimento e exatidão. Não afirma impossibilidade de preencher errado nem especifica campos adicionais ou auditoria prévia.', ['Troca uma expectativa contrariada por uma impossibilidade causal não enunciada.','O primeiro período já afasta campos obrigatórios em branco.','Não existe exigência de auditoria anterior ao preenchimento.','Não há distinção entre entradas obrigatórias e adicionais.']);
add(51,'Tempos e aspecto','Presente habitual e mudança temporária',`"The laboratory normally processes samples on site, but this month it is sending them to a partner while its equipment is replaced." Which interpretation follows from the tense and aspect contrast?`,[
'On-site processing is the usual practice, whereas outsourcing is a temporary arrangement during replacement.',
'Outsourcing is the usual practice, whereas on-site processing is a temporary response to replacement.',
'On-site processing has ended permanently because the present continuous indicates a lasting change.',
'The partner has finished processing the samples, and the laboratory is now replacing its own staff.',
'The laboratory processes samples on site and sends the same samples away as simultaneous routine stages.'
], 'Normally com presente simples descreve hábito; this month com progressivo marca situação temporária. While vincula o arranjo à substituição de equipamentos, sem afirmar mudança permanente ou duplicação de etapas.', ['Inverte hábito e arranjo temporário.','O aspecto não estabelece permanência e o contexto indica transitoriedade.','Não há processamento concluído nem substituição de pessoal.','O contraste não descreve duas etapas rotineiras simultâneas.']);
add(52,'Tempos e aspecto','Progressivo e conclusão',`A status message at 10:00 reads: "The technicians are checking the revised files; no file has yet been cleared for publication." What is established at 10:00?`,[
'Checking is in progress, and clearance for publication has not yet been granted for any file.',
'Checking has been completed, but clearance is being withheld for reasons outside the checking process.',
'Checking is scheduled to begin later, after the revised files receive publication clearance.',
'Some files have been cleared, while the technicians are checking the remaining files.',
'The technicians checked earlier versions and are now publishing the revised files.'
], 'Are checking indica atividade em curso; no file has yet been cleared nega liberação até o momento. Não informa término, agendamento futuro ou publicação já iniciada.', ['Converte processo em curso em conclusão e acrescenta motivo da retenção.','Desloca a atividade ao futuro e inverte a precedência.','Contradiz a negativa de liberação de qualquer arquivo.','Troca revisão atual por revisão passada e publicação presente.']);
add(53,'Tempos e aspecto','Passado fechado e relevância atual',`A report dated 2026 compares completed reporting periods: "In 2024, the agency ___ its procedures; the review of that revision ___ in 2025." Choose the pair that presents both as completed events in the stated past years.`,[
'revised / ended',
'has revised / has ended',
'revises / ends',
'will revise / will end',
'is revising / is ending'
], 'Os dois anos são períodos passados encerrados em relação ao relatório de 2026. O passado simples localiza eventos concluídos nessas datas; relevância atual não permite usar present perfect com esse recorte fechado.', ['Present perfect não acompanha esses marcadores de passado fechado no uso padrão pedido.','Presente não apresenta os dois eventos como passado encerrado.','Futuro contraria as datas anteriores a 2026.','Progressivo presente contraria conclusão nos anos especificados.']);
add(54,'Tempos e aspecto','Present perfect e limite da inferência',`"The team has reviewed twenty files this week; five remain unchecked." The week is still in progress. Which statement is supported?`,[
'Twenty reviews have been completed within the current week, but the whole set is not yet finished.',
'The twenty reviews belonged to the previous week, and five new files arrived this week.',
'All files assigned for the current week have been reviewed, although five await publication.',
'The team is reviewing twenty files simultaneously and has not completed any of them this week.',
'The week has ended, with twenty files reviewed and five transferred to the next reporting period.'
], 'Present perfect com this week em período aberto acumula revisões concluídas até agora. Five remain unchecked impede afirmar término do conjunto; não se fala de publicação ou transferência de semana.', ['Desloca os vinte para a semana anterior e inventa novas chegadas.','Unchecked significa não verificados, não apenas não publicados.','Has reviewed registra conclusão das vinte revisões.','A semana está explicitamente em andamento.']);
add(55,'Tempos e aspecto','Past perfect e anterioridade',`"By the time the inspector arrived, the staff had sealed the containers. She then photographed the seals." Which sequence is established?`,[
'The staff sealed the containers, the inspector arrived, and she subsequently photographed the seals.',
'The inspector arrived, the staff sealed the containers, and she subsequently photographed the seals.',
'The inspector photographed the seals before arriving and before the staff sealed the containers.',
'The staff sealed the containers while the inspector photographed them, before her arrival was recorded.',
'The inspector arrived and photographed the containers before the staff finished sealing them.'
], 'Had sealed com by the time fixa selagem concluída antes da chegada. Then coloca a fotografia depois da chegada; a ordem vem da combinação do aspecto com os marcadores temporais.', ['Coloca a selagem após a chegada.','Fotografia não antecede a chegada no relato.','Acrescenta simultaneidade e registro de chegada inexistentes.','A selagem já estava concluída quando ela chegou.']);
add(56,'Tempos e aspecto','Futuro concluído e prazo de referência',`The writer must state that calibration will be complete by the time the inspection begins at 09:00 tomorrow. Which sentence expresses completion by that future reference point?`,[
'By 09:00 tomorrow, the technicians will have completed the calibration.',
'At 09:00 tomorrow, the technicians will be starting the calibration.',
'By 09:00 tomorrow, the technicians had completed the calibration.',
'Since 09:00 tomorrow, the technicians have completed the calibration.',
'At 09:00 tomorrow, the technicians will still be completing the calibration.'
], 'Will have completed é futuro perfeito: conclusão até um marco futuro. As alternativas com início ou tarefa ainda em curso contrariam o requisito de conclusão antes da inspeção.', ['Starting coloca o início no horário da inspeção.','Had completed situa anterioridade em relação a passado, incompatível com tomorrow nesse contexto.','Since e present perfect não localizam dessa forma um marco futuro.','Still be completing deixa a tarefa em andamento no marco.']);
add(57,'Tempos e aspecto','Perfect continuous e duração',`"The unit has been monitoring the river since January and is continuing the programme. The report does not state whether measurements were taken without interruption." Which conclusion is justified?`,[
'Monitoring began in January and extends to the present, without proving uninterrupted measurement.',
'Monitoring began and ended in January, and the present programme concerns a different river.',
'The unit has completed the monitoring programme and is now analysing the final measurements.',
'The river has been measured continuously at every instant since January because the progressive is used.',
'The monitoring programme is planned for next January, although preliminary measurements exist now.'
], 'Has been monitoring since liga início passado e continuidade atual. O progressivo pode descrever atividade reiterada ou programa contínuo, sem garantir medição em cada instante; o próprio texto ressalva isso.', ['Contraria a continuidade declarada e inventa outro rio.','O programa continua, não foi concluído.','Aspecto contínuo não prova coleta ininterrupta.','January é início passado, não planejamento futuro.']);
add(58,'Tempos e aspecto','Passado contínuo e evento interruptor',`"The technician was calibrating the device when the power failed. The log contains no later calibration entry." Which reading avoids claiming more than the record supports?`,[
'Calibration was in progress at the failure, and its eventual completion is not established by the log.',
'Calibration had been completed before the failure, and the missing later entry confirms that completion.',
'The failure occurred before calibration began, leaving no reason to create a later calibration entry.',
'Calibration continued to completion despite the failure because the past continuous implies duration.',
'The missing entry proves that the technician abandoned calibration permanently after the failure.'
], 'Was calibrating fornece atividade em curso no momento da falha. Nem o aspecto nem a ausência de anotação posterior asseguram conclusão ou abandono definitivo.', ['Transforma tarefa em curso em concluída antes da falha.','Inverte a relação temporal explicitada por when.','Duração em curso não garante conclusão posterior.','Ausência de registro não demonstra abandono permanente.']);
add(59,'Tempos e aspecto','Futuro contínuo e momento de observação',`At 14:00 today the auditor says: "At this time tomorrow, I will be examining the archived files." Which event is presented as in progress at the future reference time?`,[
'The auditor’s examination of archived files at 14:00 tomorrow.',
'The auditor’s completion of all archived-file examinations before 14:00 tomorrow.',
'The auditor’s decision at 14:00 tomorrow about whether to schedule an examination.',
'The auditor’s examination of archived files that ended before 14:00 today.',
'The auditor’s recurring daily examination, with its first occurrence at 14:00 tomorrow.'
], 'Will be examining apresenta exame em curso no horário correspondente do dia seguinte. Não é futuro perfeito, decisão sobre agendar ou hábito diário estabelecido.', ['In progress não implica que tudo esteja concluído antes do marco.','O verbo descreve examinar, não decidir se examinará.','Contraria a referência futura de tomorrow.','Um momento futuro não estabelece repetição diária.']);
add(60,'Discurso relatado','Futuro do passado e realização',`On Monday, the director said, "We will discuss the issue tomorrow." A historian reports this on Friday, using standard backshift and preserving the original date reference. Which sentence does that?`,[
'On Monday, the director said that they would discuss the issue the following day.',
'On Monday, the director said that they would discuss the issue the day before.',
'On Monday, the director said that they had discussed the issue the following day.',
'On Monday, the director said that they will have discussed the issue by the previous day.',
'On Monday, the director said that they were discussing the issue the day before.'
], 'Sob o backshift solicitado, will torna-se would; tomorrow referido a segunda-feira torna-se the following day. Relatar a promessa não confirma que a discussão realmente ocorreu.', ['The day before aponta para domingo, não terça-feira.','Had discussed transforma futuro anunciado em passado anterior.','Combina futuro perfeito com referência temporal anterior incoerente.','Muda tempo, aspecto e dia do fato anunciado.']);
add(61,'Modalidade e evidência','Obrigação e dedução com must',`Compare: I. "Staff must wear badges in the archive." II. "The light is on; someone must be working in the archive." How does "must" differ?`,[
'I imposes an obligation; II presents an inference based on an observed sign.',
'I expresses a prediction; II gives permission to continue working in the archive.',
'I reports a completed duty; II establishes an obligation to leave the light on.',
'I gives advice; II states a directly observed fact about the person working.',
'I describes habitual behaviour; II orders someone to work because the light is on.'
], 'O primeiro must é deôntico, obrigação de usar identificação. O segundo é epistêmico, inferência a partir da luz. A força da dedução não a transforma em observação direta ou ordem.', ['Não são previsão e permissão.','Must wear não relata cumprimento; o segundo não ordena iluminar.','Obrigação não é simples conselho, e a pessoa não foi observada diretamente.','O primeiro exige conduta e o segundo interpreta indício.']);
add(62,'Modalidade e evidência','Should e ought: recomendação',`A reviewer writes: "The discrepancy should be investigated before release." The editorial note explicitly treats this as a recommendation, not a binding rule. Which paraphrase matches that intended force?`,[
'Investigating the discrepancy before release is advisable under the reviewer’s recommendation.',
'The release is legally prohibited until the discrepancy has been investigated.',
'The investigation has probably occurred already, given that release is approaching.',
'The reviewer grants permission to investigate after the report has been released.',
'The discrepancy would have been investigated if the reviewer had imposed a rule.'
], 'Should pode ter usos distintos, mas o comando fixa recomendação: advisable. Não converte o conselho em proibição jurídica, dedução sobre passado, permissão tardia ou contrafactual.', ['Acrescenta obrigatoriedade legal afastada pelo comando.','Interpreta should como probabilidade de fato passado.','Troca recomendação prévia por permissão posterior.','Inventa condição contrafactual e investigação não realizada.']);
add(63,'Modalidade e evidência','Ausência de obrigação e proibição',`"You do not have to submit the form today; submissions are accepted today and tomorrow." Which instruction would change the permission conveyed?`,[
'You must not submit the form today; wait until tomorrow.',
'Submitting the form today is optional; tomorrow is also within the accepted period.',
'You may submit today, although there is no requirement to do so today.',
'You can wait until tomorrow without missing the submission period.',
'There is no obligation to submit today rather than tomorrow.'
], 'Do not have to nega obrigação de entregar hoje, sem proibir entrega hoje. Must not introduz proibição incompatível com a aceitação nos dois dias; as outras paráfrases mantêm a escolha.', ['Expressa corretamente a faculdade entre os dois dias.','Mantém permissão e ausência de obrigação hoje.','Aguardar amanhã é permitido pelo prazo.','Nega a necessidade de escolher hoje, sem proibir.']);
add(64,'Modalidade e evidência','Possibilidade e inferência passada',`"The discrepancy may have arisen during data transfer. The original records have not been checked." Which statement preserves the modal meaning?`,[
'Data transfer is a possible source of the past discrepancy, pending further checking.',
'The discrepancy is expected to arise in a future transfer after the originals are checked.',
'The records establish that transfer caused the discrepancy already identified.',
'The original records were checked and thereby ruled out transfer as the source.',
'The statement gives the transfer team permission to create the discrepancy retrospectively.'
], 'May have arisen combina possibilidade epistêmica e referência passada. A ausência de verificação mantém a hipótese aberta, sem comprovação causal ou leitura de permissão.', ['Muda a referência de passado possível para futuro esperado.','May não estabelece causa comprovada.','A verificação ainda não ocorreu.','É possibilidade sobre ocorrência passada, não autorização.']);
add(65,'Modalidade e evidência','Needn’t have e ação realizada',`"We needn't have repeated the test: the first run was valid, but we discovered that only after the repeat." Which reading is entailed?`,[
'The test was repeated, although repeating it turned out to have been unnecessary.',
'The test was not repeated because its first run had already been accepted as valid.',
'Repeating the test was prohibited after the team discovered that the first run was valid.',
'The first run was invalid, so the test still needs to be repeated before acceptance.',
'The team is uncertain whether a repeat occurred, but considers it unnecessary now.'
], 'Needn’t have + particípio indica ação passada efetivamente realizada, depois considerada desnecessária. Distingue-se de didn’t need to, que isoladamente não determina realização.', ['Contradiz a repetição realizada.','Ausência de necessidade não significa proibição.','O texto declara a primeira execução válida.','A construção e a menção ao repeat afirmam realização.']);
add(66,'Voz e foco informacional','Passiva e preservação de agente',`Original: "An independent laboratory analysed the samples after the receiving unit logged them." Which passive rewrite preserves the agents and order?`,[
'The samples were analysed by an independent laboratory after they had been logged by the receiving unit.',
'The samples were logged by an independent laboratory after being analysed by the receiving unit.',
'The receiving unit was analysed by an independent laboratory after the samples had been logged.',
'The samples were analysed by the receiving unit after an independent laboratory had logged them.',
'The samples had been analysed by an independent laboratory before the receiving unit logged them.'
], 'A passiva promove samples a sujeito sem trocar quem analisou ou registrou. After mantém registro anterior; past perfect explicita essa anterioridade.', ['Troca os agentes das duas ações.','Transforma a unidade em objeto analisado.','Atribui análise à unidade receptora e registro ao laboratório.','Inverte a ordem temporal do original.']);
add(67,'Voz e foco informacional','Passiva progressiva e estágio',`"A replacement policy is being drafted, but it has not yet been adopted." Which statement follows from the passive constructions?`,[
'Drafting is under way, whereas adoption has not occurred up to the reporting time.',
'Drafting has ended, whereas the policy is now being implemented by the adoption team.',
'The policy has been adopted, although its authors are still deciding how to implement it.',
'The policy will be drafted after its adoption is formally recorded.',
'The drafting team has been named, because the passive voice identifies the agent.'
], 'Is being drafted é passiva progressiva presente. Has not yet been adopted nega adoção até agora. A passiva sem by não identifica o agente nem anuncia implementação.', ['Converte processo em conclusão e acrescenta implementação.','Contraria a negativa de adoção.','Inverte a sequência e torna futura uma redação já em curso.','O agente foi omitido, não identificado pela passiva.']);
add(68,'Voz e foco informacional','Passiva e cronologia documental',`"The forms had been checked before the meeting began, but the signatures were verified during the meeting." Which statement is consistent with the sentence?`,[
'Checking the forms preceded the meeting, while signature verification took place after it began.',
'Both checking the forms and verifying signatures were completed before the meeting began.',
'The signatures were verified before the forms were checked during the meeting.',
'The forms were first checked after the meeting, although their signatures had been verified earlier.',
'The meeting began before any checking of forms, and both actions were then completed together.'
], 'Had been checked com before fixa conferência anterior. Were verified during localiza a verificação de assinaturas dentro da reunião. As tarefas não recebem a mesma posição temporal.', ['Desloca assinatura para antes da reunião.','Troca as tarefas e sua ordem.','Desloca conferência dos formulários para depois da reunião.','Contradiz conferência concluída antes do início.']);
add(69,'Voz e foco informacional','Passiva, objeto e sujeito',`"The agency sent each participant a copy of the revised instructions." Which sentence preserves the recipient and the item sent while making the recipient the passive subject?`,[
'Each participant was sent a copy of the revised instructions by the agency.',
'A copy of the revised instructions was sent to each participant by the agency.',
'The agency was sent a copy of the revised instructions by each participant.',
'Each participant was sent to the agency with a copy of the revised instructions.',
'The revised instructions sent each participant a copy of the agency’s response.'
], 'O verbo send admite passiva com o destinatário promovido a sujeito: each participant was sent a copy. A passiva cujo sujeito é a copy conserva o evento, mas não cumpre a focalização pedida.', ['É passiva válida, porém promove o item, não o destinatário.','Inverte remetente e destinatário.','Transforma a pessoa em entidade enviada fisicamente.','Atribui agência às instruções e inventa resposta.']);
add(70,'Voz e foco informacional','Omissão de agente e evidência',`"The report was altered after approval." No other sentence identifies the person responsible. Which conclusion about the passive voice is justified?`,[
'It foregrounds the alteration without identifying who made it.',
'It attributes the alteration to the person who approved the report.',
'It indicates that the report altered itself after approval.',
'It establishes that the alteration was authorised by the approving body.',
'It implies that nobody can subsequently investigate the identity of the person involved.'
], 'A passiva sem agente destaca o evento e o paciente. Depois da aprovação é uma relação temporal, não identificação de autor ou autorização; omissão textual não torna investigação impossível.', ['Quem aprovou não é necessariamente quem alterou.','Passiva não é reflexiva.','After approval não autoriza a alteração posterior.','Agente omitido no texto pode ser investigado por outros meios.']);
add(71,'Instruções e escopo','Imperativo e condição de execução',`A manual states: "Before opening the housing, disconnect the device and verify that the power indicator is off." Which sequence complies with both instructions?`,[
'Disconnect the device, check that the indicator is off, and then open the housing.',
'Check that the indicator is off, open the housing, and then disconnect the device.',
'Open the housing, disconnect the device, and then check the indicator.',
'Disconnect the device and open the housing before checking whether the indicator is off.',
'Check that the indicator is off and open the housing while the device remains connected.'
], 'Before opening abrange os dois imperativos coordenados: desconectar e verificar o indicador. Ambos devem preceder a abertura; um só não substitui o outro.', ['Deixa desconexão para depois da abertura.','Abre antes das duas medidas exigidas.','Adia a verificação para depois de abrir.','Omite a desconexão, apesar da checagem do indicador.']);
add(72,'Instruções e escopo','Negação e coordenação',`The writer must prohibit starting the pump before the valve is open and instruct staff to check the gauge after starting. Which wording expresses these requirements clearly?`,[
'Do not start the pump until the valve is open; after starting it, check the gauge.',
'Do not open the valve until the pump is started; after opening it, check the gauge.',
'Start the pump before opening the valve; after starting it, check the gauge.',
'Do not start the pump after opening the valve; check the gauge before opening it.',
'Check the gauge after opening the valve, and start the pump while the valve remains closed.'
], 'Do not... until bloqueia o início antes da abertura, sem proibir o início depois. After starting it fixa a verificação do manômetro após ligar a bomba.', ['Inverte a condição prévia entre válvula e bomba.','Manda executar o início proibido antes da abertura.','Proíbe justamente o início na condição permitida e muda o momento da checagem.','Mantém válvula fechada durante a partida.']);
add(73,'Instruções e escopo','By e until em instruções',`Compare: I. "Submit the application by Friday." II. "Keep the supporting records until Friday." Which distinction is correct?`,[
'I sets a deadline for a submission; II sets the endpoint of a period of retention.',
'I requires continuous submission throughout Friday; II sets the first day on which records may be kept.',
'I requires submission after Friday; II requires records to be discarded before Friday.',
'I prohibits submission before Friday; II requires retention to begin after submission.',
'I and II both require the described action to begin on Friday and continue afterward.'
], 'By delimita prazo para ato de entregar; until delimita continuidade de guardar. O segundo enunciado não informa, por si só, descarte obrigatório no instante final.', ['Submit é ato com prazo; until não indica início da guarda.','Inverte as relações temporais.','By permite entrega anterior e não relaciona guarda à submissão.','Os dois marcadores não fixam início na sexta-feira.']);
add(74,'Instruções e escopo','Unless e exceção autorizada',`"Do not use the emergency exit for routine access unless a supervisor directs you to do so." Which situation falls within the stated exception?`,[
'A supervisor instructs a worker to use that exit for routine access on a specified occasion.',
'A worker uses that exit routinely because the usual entrance is further from the workstation.',
'A colleague recommends that workers use that exit to reduce queues at the main entrance.',
'A worker notices that the exit is unlocked and treats this as permission for routine access.',
'A supervisor’s absence is taken as approval for workers to choose the most convenient entrance.'
], 'A exceção depende de instrução do supervisor para o uso em questão. Conveniência, recomendação de colega, porta destrancada e ausência da chefia não satisfazem a condição expressa.', ['Conveniência não substitui instrução da autoridade indicada.','Colega não é o supervisor exigido na regra.','Destrancamento não equivale à orientação especificada.','Ausência não constitui instrução de uso.']);
add(75,'Instruções e escopo','Imperativo e foco da informação',`"Report any malfunction immediately, even if the device appears to be working normally again." What does the final clause establish?`,[
'Apparent recovery does not remove the instruction to report the malfunction promptly.',
'Reporting is required after the device has been shown to remain faulty despite repairs.',
'A malfunction should be reported if normal operation cannot be restored immediately.',
'The instruction concerns reporting a successful repair rather than reporting the malfunction.',
'A device that resumes normal operation should be observed before a report is submitted.'
], 'Even if inclui o caso que poderia parecer exceção: recuperação aparente. A obrigação de relatar imediatamente continua; não se exige prova de persistência da falha.', ['Adiciona reparo e prova de falha persistente como condições.','Torna ausência de recuperação condição para relatar.','Troca o objeto do relato de falha para reparo.','Introduz espera incompatível com immediately.']);
add(76,'Condicionais','Regra habitual e aplicação ao caso',`A manual states: "If a label is unreadable, the receiving unit requests clarification and retains the sample pending a reply." A sample arrives with an unreadable label. Which action follows the stated rule?`,[
'Request clarification and hold the sample while awaiting the reply.',
'Request clarification after analysing the sample under its provisional label.',
'Return the sample before asking whether the sender can clarify the label.',
'Release the sample when clarification has been requested, without awaiting the reply.',
'Replace the unreadable label with a likely identity inferred from the delivery date.'
], 'A zero conditional enuncia procedimento: condição de rótulo ilegível leva a pedir esclarecimento e reter aguardando resposta. Request e retain são obrigações cumulativas.', ['Analisar com rótulo provisório não é a retenção indicada.','Devolução antes do pedido não consta da regra.','Pending a reply mantém retenção durante a espera.','Não há autorização de inferência de identidade.']);
add(77,'Condicionais','First conditional e requisito adicional',`"If the validation succeeds, the method will be eligible for routine use, subject to approval by the technical board." Validation has succeeded, but board approval is still pending. Which conclusion follows?`,[
'Validation has met one requirement, but the statement does not yet authorise routine use.',
'Routine use is now authorised because the condition introduced by if has been satisfied.',
'Board approval is no longer required once the validation has produced a successful result.',
'The method must be used routinely because eligible expresses an immediate obligation.',
'Validation cannot be described as successful until the board has approved routine use.'
], 'A consequência é elegibilidade sujeita a outra condição, não autorização automática. Subject to preserva o papel da aprovação; eligible não equivale a obrigatório.', ['Ignora a ressalva de aprovação ainda pendente.','Elimina requisito que o texto mantém.','Elegibilidade não obriga uso.','O texto distingue êxito da validação e aprovação, sem redefinir o primeiro.']);
add(78,'Condicionais','Would e distância hipotética',`"If the archive were digitised, remote access would be easier." The writer is considering a hypothetical present alternative, not announcing a scheduled project. Which interpretation fits?`,[
'Digitisation is imagined as a condition that would improve remote access in the alternative situation.',
'Digitisation has been completed and remote access is currently easier as a result.',
'The writer announces that digitisation will begin because remote access has already improved.',
'Remote access was easier in the past because the archive had previously been digitised.',
'The sentence establishes that digitisation is impossible and cannot be considered in future planning.'
], 'Were e would marcam distância hipotética no recorte presente especificado. Não narram conclusão nem cronograma; hipótese remota também não significa impossibilidade absoluta.', ['Converte hipótese em fato realizado.','Acrescenta anúncio e causa invertida.','Muda a referência para fato passado.','Distância hipotética não prova impossibilidade de realização.']);
add(79,'Condicionais','Contrafactual e interpretação de fatos',`"Had the team retained the originals, it could have checked the disputed entries." Read this as a counterfactual assessment of a completed past event. Which interpretation is warranted?`,[
'The team did not retain the originals; retaining them would have made checking possible.',
'The team retained the originals but chose not to check the disputed entries.',
'The team may retain the originals later and then check the entries in the future.',
'The team checked the entries and consequently decided to retain the originals.',
'Retaining the originals would have guaranteed that every disputed entry was incorrect.'
], 'Had the team retained equivale a if the team had retained. No contrafactual passado pedido, a retenção não ocorreu e could have indica capacidade alternativa, sem garantir resultado da conferência.', ['Contraria a leitura contrafactual explicitada.','Transfere hipótese passada encerrada para futuro aberto.','Inventa conferência realizada e inverte a relação causal.','Possibilidade de conferir não determina o resultado da conferência.']);
add(80,'Condicionais','Provided that e condição conjunta',`"The pilot may continue provided that the safety review is complete and the funding extension is approved." The review is complete, but the extension was refused. Which reading respects the condition?`,[
'The stated condition for continuation has not been met because one of its two parts failed.',
'The pilot may continue because completing the safety review satisfies the condition by itself.',
'The funding refusal is irrelevant because and introduces two alternative ways of continuing.',
'The refusal cancels the completed safety review and makes it necessary to repeat that review.',
'The pilot must continue because may changes into an obligation once the safety review is complete.'
], 'Provided that introduz condição com duas partes ligadas por and. A aprovação financeira recusada impede satisfazer a condição conjunta, sem desfazer revisão já concluída ou criar obrigação.', ['Ignora a segunda condição cumulativa.','And não exprime alternativa entre requisitos.','A condição falha não anula a realização da outra parte.','May expressa permissão, não obrigação criada pelo primeiro requisito.']);
add(81,'Vocabulário contextual','Put off e adiamento',`"The hearing was put off until Thursday, not called off. The parties were asked to keep their documents ready." Which account preserves the distinction?`,[
'The hearing was postponed to a later date while preparations for it remained relevant.',
'The hearing was cancelled, and Thursday was the deadline for collecting unused documents.',
'The hearing began earlier than planned because the documents were already ready.',
'The hearing was suspended after starting and resumed on Thursday with different parties.',
'The parties were excused from attending because put off means that no hearing will take place.'
], 'Put off significa adiar; called off seria cancelar. A nova data e a manutenção dos documentos prontos reforçam continuidade do planejamento sem indicar início prévio.', ['Confunde adiamento e cancelamento.','Inverte adiamento em antecipação.','Acrescenta início, suspensão e substituição de partes.','O texto nega cancelamento e mantém audiência prevista.']);
add(82,'Vocabulário contextual','Look into e estágio investigativo',`"The regulator is looking into the complaints; it has not yet determined whether a breach occurred." Which statement is supported?`,[
'The complaints are being investigated, and the occurrence of a breach remains undecided.',
'The regulator has confirmed a breach and is deciding the penalty attached to it.',
'The complaints have been dismissed because the regulator has not identified a breach.',
'The regulator is searching for the complainants after losing the documents they submitted.',
'Looking into the complaints means the regulator has already accepted their allegations as proven.'
], 'Looking into corresponde a investigar. O progressivo e a ressalva situam o processo antes de uma decisão sobre infração; não se trata de penalidade, improcedência ou perda documental.', ['Antecipação de infração confirmada e fase sancionatória.','Ausência de decisão não é arquivamento por improcedência.','Troca investigação do conteúdo por procura de pessoas e documentos.','Investigar alegações não equivale a considerá-las provadas.']);
add(83,'Vocabulário contextual','Break down e decomposição de dados',`"The table breaks down expenditure by district. It does not show which individual projects account for the differences." In this context, "breaks down" means:`,[
'separates the expenditure figures into district-level categories.',
'records a failure in each district’s expenditure-control system.',
'reduces expenditure to the same amount in the different districts.',
'identifies the projects responsible for each district’s expenditure.',
'excludes district expenditure from the total shown in the table.'
], 'Break down é polissêmico. Com objeto expenditure e by district significa discriminar por categorias, não avaria, redução, exclusão ou identificação de projetos individuais.', ['Seleciona indevidamente o sentido de falhar mecanicamente.','Discriminar não modifica os valores.','Contraria a ressalva sobre ausência de detalhamento por projeto.','Não há exclusão dos gastos, mas sua apresentação por distrito.']);
add(84,'Vocabulário contextual','Carry out e carry over',`"The team carried out the planned inspection, but several corrective actions were carried over to the next quarter." Which interpretation preserves both phrasal verbs?`,[
'The inspection was performed, while some corrective work remained for the following quarter.',
'The inspection was postponed, while all corrective work was completed in the current quarter.',
'The team cancelled the inspection and transferred responsibility for corrections to another team.',
'The corrective work caused the inspection to be repeated in the following quarter.',
'The inspection and the corrective actions were both completed before the next quarter began.'
], 'Carry out é executar; carry over é transferir ou deixar para período seguinte. O texto distingue inspeção realizada e parte das correções ainda pendentes, sem nova equipe ou repetição.', ['Inverte execução da inspeção e pendência das ações.','Não houve cancelamento nem transferência de equipe.','Acrescenta causa e repetição não relatadas.','Apaga o adiamento de várias correções.']);
add(85,'Vocabulário contextual','Point out e rule out',`"The reviewer pointed out a possible recording error but did not rule out a genuine change in the underlying phenomenon." Which reading is accurate?`,[
'A recording error was highlighted as a possibility while a real change remained an alternative explanation.',
'A recording error was excluded, leaving a genuine change as the established explanation.',
'The reviewer demonstrated a recording error and thereby rejected any genuine change.',
'The reviewer introduced a real change as evidence that the recording system had been corrected.',
'Pointed out means that the reviewer removed the error before evaluating the underlying phenomenon.'
], 'Point out significa assinalar, não provar ou corrigir. Did not rule out mantém a outra hipótese possível. Não se conclui exclusividade causal a partir do destaque de uma possibilidade.', ['Inverte o tratamento dado ao erro e estabelece a outra hipótese.','Possibilidade assinalada não é demonstração nem exclusão.','Não há sistema corrigido ou relação probatória descrita.','Assinalar não significa eliminar o erro.']);
add(86,'Discurso relatado','Pergunta indireta e ordem declarativa',`On Tuesday Ana asked, "Why has the laboratory withdrawn the report?" A later account uses standard backshift to report her question. Which sentence preserves the question without claiming to know its answer?`,[
'Ana asked why the laboratory had withdrawn the report.',
'Ana asked why had the laboratory withdrawn the report.',
'Ana explained why the laboratory had withdrawn the report.',
'Ana asked whether the laboratory had withdrawn the report.',
'Ana asked why the report had withdrawn the laboratory.'
], 'Pergunta indireta tem ordem declarativa: why the laboratory had withdrawn. Asked mantém a pergunta; explained afirma uma explicação; whether troca pergunta de motivo por sim/não.', ['Mantém indevidamente inversão de pergunta direta.','Troca pedido de motivo por fornecimento de explicação.','Troca a informação perguntada de razão para confirmação do fato.','Inverte sujeito e objeto do verbo withdraw.']);
add(87,'Discurso relatado','Ordem negativa e destinatário',`The manager told the analysts, "Do not release the figures until I have checked them." Which report preserves the negative instruction and identifies who must check the figures?`,[
'The manager told the analysts not to release the figures until the manager had checked them.',
'The manager told the analysts to release the figures before the manager had checked them.',
'The manager asked whether the analysts had released the figures after checking them themselves.',
'The manager told the analysts not to check the figures until the analysts had released them.',
'The manager told the analysts that the manager had checked and released the figures.'
], 'Tell someone not to + infinitivo relata ordem negativa. A oração com until mantém checagem do gestor anterior à liberação; repetir the manager elimina dúvida sobre quem realiza a checagem.', ['Afirma a conduta proibida e inverte a sequência.','Transforma ordem em pergunta e transfere checagem aos analistas.','Muda a ação proibida de liberar para conferir.','Troca instrução pendente por relato de ações concluídas.']);
add(88,'Question tags','Auxiliar da passiva e sujeito',`Use the ordinary opposite-polarity confirmation tag: "The samples had been relabelled before dispatch, ___?" Which completion agrees with the subject and the finite auxiliary?`,[
'hadn’t they',
'weren’t they',
'hadn’t it',
'didn’t they',
'haven’t they'
], 'O auxiliar finito é had; been integra a passiva, mas não governa a tag. A declaração é afirmativa e samples exige they, resultando em hadn’t they na confirmação de polaridade oposta pedida.', ['Were não é o auxiliar finito da oração.','It não retoma o sujeito plural samples.','Did não substitui o auxiliar já presente had.','Have muda o tempo do auxiliar.']);
add(89,'Question tags','Never e polaridade',`Use a standard opposite-polarity confirmation tag: "The auditors have never examined this archive, ___?" Which completion reflects the negative meaning of the main clause?`,[
'have they',
'haven’t they',
'did they',
'has it',
'aren’t they'
], 'Never torna a declaração semanticamente negativa; a tag correspondente é afirmativa. O auxiliar é have e o sujeito plural auditors é retomado por they.', ['Produz tag negativa após declaração já negativa no padrão solicitado.','Did não corresponde ao present perfect have examined.','Has e it discordam do sujeito plural.','Are não é o auxiliar da estrutura verbal.']);
add(90,'Question tags','Nobody e referência pronominal',`In a standard opposite-polarity tag, complete: "Nobody notified the receiving office, ___?" The tag should confirm the negative statement rather than introduce a new event.`,[
'did they',
'didn’t they',
'did it',
'were they',
'have they'
], 'Nobody confere sentido negativo, exigindo tag afirmativa. O passado simples usa did e a referência humana indefinida admite they, embora nobody seja singular na oração principal.', ['Não respeita a polaridade oposta ao conteúdo negativo.','It não é a retomada humana indefinida adequada.','Were não auxilia notified no passado simples.','Have muda o tempo e a estrutura do enunciado.']);
add(91,'Question tags','Let’s e sugestão inclusiva',`A chair invites the group to defer a decision: "Let’s not vote until the revised figures arrive, ___?" Which conventional tag matches this inclusive suggestion?`,[
'shall we',
'will you',
'do we',
'aren’t we',
'haven’t we'
], 'Sugestões com let’s usam convencionalmente shall we, inclusive quando a sugestão é negativa. A forma se dirige ao grupo que inclui o falante; não é ordem dirigida a you.', ['Will you costuma acompanhar pedidos ou ordens ao interlocutor, não a sugestão inclusiva com let’s.','Do we não é a tag convencional de let’s.','Aren’t we não corresponde à construção de sugestão.','Haven’t we introduz auxiliar sem base na oração principal.']);

const expected=Array.from({length:50},(_,i)=>i+42);
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(n=>!rows.some(r=>r.n===n)))throw Error('Manifesto inválido');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='ingles').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Opções/razões inválidas '+r.n);const options=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[options[i],options[j]]=[options[j],options[i]];}return{question:{...previous.get(r.n),area:r.area,topic:r.topic,stem:r.stem,options:options.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[options.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'ingles-ajustes-20261210-l2'},decision:'replace',rationales:options.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const a=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>a.filter(x=>x===l).length);let run=1,max=1;for(let i=1;i<a.length;i++){run=a[i]===a[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=7&&n<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=['https://dictionary.cambridge.org/grammar/british-grammar/reported-speech-indirect-speech','https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/question-tags','https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past','https://dictionary.cambridge.org/us/grammar/british-grammar/conditionals-if'];
fs.writeFileSync('dist/assets/ingles-ajustes-lote2.js','// Inglês: lote 2, IDs 42–91 preservados; textos e opções autorais.\nexport const inglesAjustesLote2 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Ingles_Ajustes_Lote_2_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'90d0ee2',count:50,numbers:expected,method:'50 substituições completas. Revisão individual de semântica, cronologia, modalidade, escopo e concorrência das cinco alternativas. Formas gramaticais válidas em outro recorte não são rotuladas como universalmente erradas. Sem preenchimento automático de opções.',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
