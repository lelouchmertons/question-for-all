import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
// Em cada registro: número, habilidade, enunciado independente, correta, quatro
// distratores, explicação e quatro razões específicas na mesma ordem dos distratores.
const rows=[];
const add=(n,area,topic,stem,options,explanation,reasons)=>rows.push({n,area,topic,stem,options,explanation,reasons});
add(1,'Vocabulário contextual','Approval e alcance da decisão',`Read the notice: "The board approved the trial in principle, subject to an independent safety assessment. Recruitment may begin once the assessment has been accepted." Which interpretation preserves the scope of the board's approval?`,[
'The board supported the proposal but made recruitment conditional on acceptance of a safety assessment.',
'The board accepted the safety assessment and left the timing of recruitment to the research team.',
'The board authorized recruitment while an independent body completed its assessment of the trial.',
'The board approved recruitment in principle but required a second proposal before assessing safety.',
'The board postponed consideration of the proposal until recruitment produced initial safety data.'
], '“In principle” sinaliza apoio condicionado; “subject to” e “once” especificam a condição anterior ao recrutamento. Aprovar a proposta não equivale a aprovar a avaliação de segurança.', ['A aceitação da avaliação ainda não ocorreu.','Inverte a precedência: a avaliação aceita vem antes do recrutamento.','O aviso exige avaliação, não uma segunda proposta.','A proposta já recebeu apoio em princípio; o recrutamento não fornece a avaliação prévia.']);
add(2,'Vocabulário contextual','Assistance e distinção de obrigações',`A guidance note states: "Applicants may seek assistance in completing the form. Such assistance does not transfer responsibility for the accuracy of the information supplied." Which statement follows?`,[
'Applicants can obtain help while remaining accountable for the information entered in the form.',
'The person helping an applicant becomes accountable for checking the information entered in the form.',
'Applicants must arrange professional representation before submitting information through the form.',
'The assistance offered concerns checking submitted information rather than completing the form.',
'Applicants receive help after accepting responsibility for mistakes previously identified in the form.'
], '“Assistance” significa ajuda. O demonstrativo retoma a ajuda no preenchimento; a ressalva mantém a responsabilidade do requerente e não exige representação profissional.', ['Contraria a manutenção da responsabilidade do requerente.','Transforma faculdade de pedir ajuda em obrigação de contratar representação.','Troca preenchimento por conferência posterior.','Acrescenta uma sequência de erros e aceite que o texto não estabelece.']);
add(3,'Vocabulário contextual','Efficient e effective',`A report distinguishes two outcomes: "The new route is more efficient: the same number of deliveries now requires fewer staff hours. Whether it is more effective in reaching vulnerable households remains uncertain." Why are the two adjectives distinguished?`,[
'Resource use improved, whereas success in reaching the intended population has not been established.',
'The number of deliveries increased, whereas the time needed to reach each household remained stable.',
'The intended population was reached more successfully, whereas staffing requirements are still uncertain.',
'The route became less costly because fewer deliveries were made to households outside the target group.',
'Staff performance improved, whereas the report found that vulnerable households received fewer deliveries.'
], 'Eficiência compara recursos e produção: mesma quantidade com menos horas. Efetividade no alcance da população é uma pergunta distinta, ainda sem conclusão no relato.', ['A quantidade é a mesma; horas de trabalho caíram.','Inverte o resultado conhecido e a incerteza.','Não houve redução informada das entregas nem análise de custo por grupo.','Incerteza sobre alcance não é constatação de queda.']);
add(4,'Vocabulário contextual','Significant: relevância e inferência',`"The reduction was statistically significant, but its size was too small to justify changing clinical practice." Which reading is most consistent with the contrast?`,[
'Evidence of a difference did not make the observed reduction large enough to warrant a change in practice.',
'The observed reduction was large enough to change practice, although the statistical evidence was weak.',
'The reduction was clinically important, but the researchers had not assessed its statistical significance.',
'Changing practice was recommended because the size of the reduction supported the statistical result.',
'The statistical result was rejected because a small reduction cannot differ meaningfully from zero.'
], 'O contraste separa significância estatística e magnitude relevante para uma decisão clínica. “But” não invalida o resultado estatístico; restringe sua implicação prática.', ['Inverte as duas avaliações.','Ambas as avaliações estão explicitadas, com relevância clínica insuficiente.','A mudança é recusada no trecho.','Pequena magnitude não torna a significância estatística impossível.']);
add(5,'Leitura e inferência','Status de um documento',`"The document posted on Monday supersedes the draft circulated in March. Procedures already completed under the draft need not be repeated, but future submissions must follow the posted version." Which submission complies?`,[
'A submission prepared in March but filed next week follows the version posted on Monday.',
'A submission prepared in March but filed next week follows the draft because its preparation predates Monday.',
'A completed procedure is repeated under the posted version before its earlier results can be retained.',
'A submission filed next week may choose either version if it identifies which document it followed.',
'A procedure completed under the draft is retrospectively assessed as noncompliant with the posted version.'
], '“Supersedes” indica substituição. A exceção protege procedimentos já concluídos; não protege uma submissão futura simplesmente porque foi preparada antes.', ['Confunde data de preparação com submissão futura.','O texto dispensa a repetição de procedimentos concluídos.','Não oferece escolha de versão para novas submissões.','Aplica retroativamente uma exigência que o aviso excepciona.']);
add(6,'Vocabulário contextual','Eventually e sequência temporal',`"Several early tests were inconclusive. The team eventually identified the source of the interference, although the initial schedule could not be recovered." In context, "eventually" indicates that the identification:`,[
'occurred after a period of unsuccessful investigation, without implying that the original schedule was restored.',
'occurred occasionally during testing, without producing a stable explanation for the interference.',
'was expected to occur after the report, provided that the original testing schedule could be restored.',
'occurred at the beginning of testing, although its significance became apparent later in the investigation.',
'was a hypothetical possibility considered when the team first established its original testing schedule.'
], '“Eventually” marca um desfecho após demora ou etapas anteriores. Aqui o fato ocorreu; não significa ocasionalmente, eventualmente em português, nem possibilidade futura.', ['Confunde finally com occasionally.','Transforma passado realizado em expectativa condicionada.','Contraria a sequência de testes inicialmente inconclusivos.','Não é hipótese: o texto relata a identificação.']);
add(7,'Vocabulário contextual','Actually e correção de expectativa',`"The device was advertised as a low-cost replacement. Actually, once maintenance was included, its three-year cost exceeded that of the existing model." What does "Actually" do here?`,[
'It introduces evidence that corrects the expectation created by the advertising claim.',
'It marks the current date as distinct from the three-year period used in the comparison.',
'It confirms that the advertising claim accurately represented the full cost of ownership.',
'It presents a possible future outcome that depends on maintenance becoming more expensive.',
'It signals agreement with the replacement decision before giving further reasons in its favour.'
], '“Actually” introduz retificação ou contraste com a expectativa: o custo total excede o do modelo atual. Não equivale a atualmente nem indica futuro hipotético.', ['A função é discursiva, não datação.','Os custos contradizem a promessa de baixo custo total.','O cálculo é apresentado como resultado, não hipótese futura.','O custo maior não é razão a favor da substituição no trecho.']);
add(8,'Vocabulário contextual','Attend to e attend',`Read the instructions: "Before attending the briefing, analysts must attend to any discrepancies in the sample log." Which paraphrase preserves both uses of "attend"?`,[
'Analysts must deal with discrepancies in the log before being present at the briefing.',
'Analysts must be present at the briefing before dealing with discrepancies in the log.',
'Analysts must send discrepancies to the briefing instead of checking the sample log.',
'Analysts must wait for discrepancies to be discussed by those conducting the briefing.',
'Analysts must monitor attendance records before registering samples for the briefing.'
], '“Attend to” significa cuidar de ou tratar de; “attend the briefing” é comparecer. “Before” fixa a ordem entre resolver divergências e participar da reunião.', ['Inverte a ordem.','Troca a obrigação de tratar divergências por encaminhá-las.','O texto exige atuação prévia dos analistas.','Introduz registros de presença e cadastro de amostras ausentes.']);
add(9,'Vocabulário contextual','Library em contexto técnico',`"The software compares each spectrum with entries in a reference library; a close match suggests a candidate substance but does not establish identity." In this passage, "reference library" refers to:`,[
'an organized collection of comparison data whose matches guide further identification work.',
'a physical store of certified samples from which the software retrieves the tested substance.',
'a list of confirmed identities assigned to substances before their spectra are measured.',
'a set of analytical instruments used to reproduce the spectrum of a candidate substance.',
'a collection of published conclusions that turns spectral similarity into confirmed identity.'
], 'O contexto define library como coleção de dados espectrais de referência. O confronto sugere candidato; não retira amostra física nem certifica identidade por semelhança.', ['Entries são dados, sem referência a retirada de material.','A correspondência sugere candidato ainda não confirmado.','Não é conjunto de equipamentos.','Excede a ressalva explícita sobre identidade.']);
add(10,'Vocabulário contextual','Comprehensive e compreensível',`An editor comments: "The report is comprehensive but not accessible to non-specialists." Which revision addresses the weakness without abandoning the strength identified?`,[
'Retain the coverage of the investigation while explaining technical terms and making the argument easier to follow.',
'Reduce the range of findings reported so that the investigation appears more focused to specialist readers.',
'Keep the specialist terminology unchanged while adding further technical detail to each section of the report.',
'Replace the account of the investigation with a short conclusion designed to omit the technical reasoning.',
'Retain the present wording because comprehensive coverage already makes a report accessible to its readers.'
], '“Comprehensive” indica abrangência; “accessible” trata da compreensão pelo público. A revisão deve conservar cobertura e melhorar clareza, não presumir que uma garante a outra.', ['Reduz a qualidade elogiada e muda o público.','Aumentar densidade técnica não enfrenta a dificuldade de acesso.','Eliminar fundamentação sacrifica abrangência.','Confunde abrangência e inteligibilidade.']);
add(11,'Vocabulário contextual','Aim e resultado atingido',`"The programme aims to reduce waiting times, but the evaluation measured staff satisfaction rather than service delays." Which conclusion is warranted?`,[
'The reported evaluation does not establish whether the programme achieved its stated aim.',
'The evaluation establishes that reduced waiting times improved the satisfaction of the staff.',
'The programme changed its aim from reducing delays to measuring staff satisfaction.',
'The stated aim was achieved because staff satisfaction was selected as an evaluation measure.',
'The evaluation found that the programme increased waiting times while improving staff satisfaction.'
], 'Uma finalidade anunciada não é um resultado demonstrado. O indicador medido é diferente; o texto não informa mudança do objetivo nem efeito sobre espera.', ['Pressupõe redução e relação causal não medidas.','Mudar o indicador não prova mudança de finalidade.','Escolher indicador distinto não demonstra alcance da meta.','Não há resultado informado sobre atrasos.']);
add(12,'Vocabulário contextual','Sufficient e escopo probatório',`"The available evidence was sufficient to justify a further inspection, though not to attribute responsibility." Which paraphrase preserves the distinction?`,[
'The evidence supported another inspection while leaving the attribution of responsibility unresolved.',
'The evidence established responsibility, but an inspection was needed to determine the appropriate response.',
'The inspection was justified because the evidence had ruled out the responsibility of the inspected party.',
'The evidence was unsuitable for inspection but could be used to determine who was responsible.',
'The decision to inspect postponed the use of evidence that already identified the responsible party.'
], '“Sufficient” depende do propósito: basta para inspecionar, não para atribuir responsabilidade. A negativa limita a inferência, sem absolver nem condenar alguém.', ['Atribuição não foi estabelecida.','Não atribuir não é excluir responsabilidade.','Inverte os dois limiares.','A evidência não identificou previamente o responsável.']);
add(13,'Vocabulário contextual','Mandatory e recommended',`"External review is mandatory for high-risk projects and recommended for the remaining projects. A low-risk project may proceed without it if the internal assessment is complete." Which interpretation is accurate?`,[
'A completed internal assessment can permit a low-risk project to proceed without external review.',
'External review becomes mandatory for a low-risk project as soon as its internal assessment is complete.',
'A high-risk project can replace external review with a recommendation from its internal assessment team.',
'The recommendation allows a low-risk project to proceed before completing its internal assessment.',
'The distinction concerns the timing of external review rather than whether it is required for a project.'
], 'Obrigatoriedade e recomendação não são equivalentes. O terceiro período fixa uma condição de dispensa para baixo risco; não a transfere aos projetos de alto risco.', ['Transforma condição permissiva em gatilho de obrigação.','A exceção é para baixo risco.','A avaliação interna deve estar completa.','A diferença é de exigibilidade, não simplesmente de momento.']);
add(14,'Vocabulário contextual','Relevant e compatible',`"The witness's account was relevant to the sequence of events, although it was inconsistent with the timestamp on the recording." Which statement preserves the meaning of "relevant"?`,[
'The account bears on the sequence under investigation, even though it conflicts with another item of evidence.',
'The account agrees with the recorded sequence, although it offers a different description of the timestamp.',
'The account is reliable because its connection with the events outweighs the discrepancy in the recording.',
'The account concerns a different sequence and therefore explains why its timestamp differs from the recording.',
'The account was accepted as decisive after the recording was found irrelevant to the investigation.'
], 'Pertinência não equivale a consistência ou confiabilidade. O relato tem relação com a sequência, mas diverge do registro temporal; não há decisão de prevalência.', ['Elimina a inconsistência declarada.','Pertinência não resolve credibilidade.','Não há duas sequências independentes descritas.','Não se declarou o registro irrelevante nem o relato decisivo.']);
add(15,'Vocabulário contextual','Accuracy e precision',`"Repeated readings were tightly clustered, yet their average differed substantially from the certified reference value." Which description best captures the distinction between precision and accuracy?`,[
'The readings showed high precision but a discrepancy that calls their accuracy into question.',
'The readings showed high accuracy but a wide dispersion that calls their precision into question.',
'The average established accuracy because the repeated readings were close to one another.',
'The certified value established poor precision because the average was different from it.',
'The tight cluster showed that repeating the measurement would remove the observed systematic difference.'
], 'Agrupamento estreito caracteriza precisão; proximidade do valor de referência fundamenta exatidão. Repetição por si só não elimina uma diferença sistemática.', ['Inverte dispersão e referência.','Proximidade entre leituras não garante proximidade do valor certificado.','Desvio da referência diz respeito à exatidão, não à dispersão.','A repetição não assegura correção de viés sistemático.']);
add(16,'Semântica e reescrita','Increase: valor e taxa',`"The number of applications continued to increase, but at a slower rate than in the previous year." Which alternative contradicts the passage?`,[
'The number of applications fell compared with the previous year.',
'Applications rose, although their rate of growth decreased.',
'The increase in applications became less rapid than before.',
'More applications were received despite a slowdown in growth.',
'Application numbers grew while the pace of growth weakened.'
], 'Diminuir a taxa positiva de crescimento não é diminuir o número. O comando pede a alternativa incompatível; as outras quatro preservam aumento com desaceleração.', ['Expressa aumento com queda da taxa, conforme o trecho.','Less rapid mantém crescimento.','More applications não contradiz slowdown.','Distingue corretamente quantidade e ritmo.']);
add(17,'Semântica e reescrita','Restricted e condições de acesso',`"Access is restricted to researchers whose applications have been approved; approval does not permit onward disclosure." Which case violates the restriction?`,[
'An approved researcher sends the records to a colleague whose application is still pending.',
'A researcher waits for approval before consulting the records in the designated facility.',
'An approved researcher consults the records without distributing them to other people.',
'A colleague with a pending application asks to be informed when a decision has been made.',
'A researcher submits an application before requesting permission to consult the records.'
], 'Há duas restrições: acesso exige aprovação e esta não autoriza repasse. A primeira situação viola ambas; as outras não descrevem consulta sem aprovação ou distribuição.', ['A espera respeita a condição de aprovação.','Consulta autorizada sem divulgação respeita o aviso.','Pedir informação sobre decisão não é acesso aos registros.','Apresentar pedido não equivale a consultar dados.']);
add(18,'Semântica e reescrita','Consistent with e força da inferência',`"The findings are consistent with contamination during transport, but they do not distinguish that explanation from contamination during storage." What can be inferred?`,[
'Transport contamination remains a possible explanation, rather than a uniquely established one.',
'The findings favour transport contamination because storage contamination produces a different pattern.',
'Storage contamination has been rejected because the findings match the transport explanation.',
'Both stages have been established as sources of contamination affecting the same samples.',
'The findings show that transport and storage procedures were equally effective at preventing contamination.'
], 'Compatibilidade sustenta uma possibilidade sem identificar uma explicação única. “Do not distinguish” impede preferência probatória entre as duas causas descritas.', ['O texto diz que os achados não distinguem as hipóteses.','Compatibilidade com uma não refuta a outra.','Duas causas possíveis não significam duas causas comprovadas.','Não há avaliação comparativa de eficácia preventiva.']);
add(19,'Semântica e reescrita','Temporary e duração',`"The suspension is temporary, pending completion of the review; no date for resumption has been fixed." Which statement preserves the temporal meaning?`,[
'The suspension is intended to end, but the notice does not specify when activity will resume.',
'The notice fixes the resumption date at the end of the current reporting period.',
'The suspension will become permanent if the review does not meet the original schedule.',
'The review has been completed, but a separate decision is needed to authorize the suspension.',
'The suspension has expired because its description as temporary sets a short duration.'
], 'Temporário contrasta com permanente, mas não fixa uma duração curta ou uma data. “Pending completion” indica revisão ainda pendente.', ['Não há período de referência ou data fixada.','Acrescenta consequência e cronograma não informados.','A revisão ainda não terminou.','Temporário não determina vencimento imediato.']);
add(20,'Semântica e reescrita','Suitable: finalidade e condições',`"The assay is suitable for screening but requires confirmatory testing before a positive result can support a final diagnosis." Which proposed use is consistent with the passage?`,[
'Use the assay to identify candidates for further testing and confirm positive findings before diagnosis.',
'Use a positive screening result as the final diagnosis when the assay has been used routinely.',
'Use confirmatory testing to replace screening because the assay has no suitable diagnostic role.',
'Use the assay to confirm a diagnosis already established by an unverified positive screening result.',
'Use screening positives as diagnoses while reserving confirmation for cases with negative screening results.'
], 'Adequação ao rastreio não torna o exame confirmatório. A condição incide sobre resultados positivos antes de fundamentar diagnóstico final.', ['Rotina de uso não dispensa a confirmação exigida.','Rastreio tem papel explícito e não foi recusado.','Inverte a ordem e pressupõe diagnóstico sem confirmação.','Troca os resultados aos quais a condição se aplica.']);
add(21,'Classes e relações sintáticas','Advérbio e escopo',`Compare: I. "The analyst carefully recorded the measurements." II. "The analyst recorded carefully selected measurements." How does the scope of "carefully" differ?`,[
'In I it modifies the recording; in II it modifies the selection of the measurements.',
'In I it modifies the analyst; in II it modifies the number of measurements recorded.',
'In I it modifies the measurements; in II it modifies the act of recording them.',
'In both it modifies recording, but II places greater emphasis on the analyst.',
'In both it modifies selection, but I leaves the selected measurements implicit.'
], 'A posição e a estrutura delimitam o escopo: em I o advérbio modifica recorded; em II integra carefully selected, qualificando a seleção, não o registro.', ['Advérbio não qualifica diretamente analyst nem quantifica measurements.','Inverte os escopos.','Em II modifica selected, não recorded.','Em I não há seleção expressa modificada pelo advérbio.']);
add(22,'Classes e relações sintáticas','Adjetivo, advérbio e complemento',`Complete the report with the forms that fit each syntactic position: "The readings remained ___ stable; their ___ made the comparison possible."`,[
'remarkably / reliability',
'remarkable / reliable',
'remarkably / reliable',
'remarkable / reliability',
'remarkability / reliably'
], 'Stable é adjetivo e recebe o advérbio remarkably. Depois do possessivo their, o sujeito de made exige o substantivo reliability. As outras combinações deixam adjetivo onde se pede advérbio ou substantivo.', ['Remarkable e reliable são adjetivos, inadequados nas duas posições.','A primeira forma serve, mas reliable não constitui o sujeito nominal requerido.','A segunda forma serve, mas remarkable não modifica stable como advérbio.','Remarkability é substantivo; reliably é advérbio, invertendo as classes exigidas.']);
add(23,'Classes e relações sintáticas','Nominalização e autoria',`"The inspector rejected the application because it lacked supporting records." Which nominalization preserves both the agent and the stated reason?`,[
'The rejection of the application by the inspector was due to the absence of supporting records.',
'The rejection of the inspector by the applicant was due to the absence of supporting records.',
'The rejection of supporting records by the inspector resulted from the application being incomplete.',
'The inspector rejected the absence of supporting records because the application had been approved.',
'The application lacked supporting records because of its rejection by the inspector.'
], 'Rejection nominaliza rejected; of the application conserva o objeto e by the inspector conserva o agente. Due to mantém a causa sem invertê-la.', ['Troca agente e objeto.','Transforma documentos em objeto rejeitado.','Altera o objeto e acrescenta aprovação.','Inverte causa e consequência.']);
add(24,'Tempos e modalidade','Will: previsão e condição',`"If the appeal succeeds, the agency will reimburse the fee. Until a decision is issued, reimbursement remains uncertain." What does "will reimburse" express in this context?`,[
'A future consequence dependent on the appeal succeeding, rather than an unconditional payment.',
'A present obligation to pay the fee before the decision on the appeal has been issued.',
'A habitual practice that continues regardless of the outcome of the pending appeal.',
'A completed payment whose validity depends on the outcome of a later appeal.',
'A prediction that the appeal will succeed because reimbursement has been promised.'
], 'A oração com if condiciona a consequência futura. Will na oração principal não declara êxito do recurso, pagamento passado ou obrigação anterior à decisão.', ['O pagamento depende do êxito, não antecede a decisão.','Não é hábito independente do resultado.','O reembolso é futuro e incerto.','A consequência condicional não prova a realização da condição.']);
add(25,'Conectores e coesão','Because, although e causalidade',`Original: "Because the archive was incomplete, the team could not verify the sequence." Which rewrite preserves the causal relation?`,[
'The team could not verify the sequence owing to gaps in the archive.',
'The archive was incomplete even though the team could not verify the sequence.',
'The team could not verify the sequence so that the archive would remain incomplete.',
'The archive became incomplete as a result of the team failing to verify the sequence.',
'The team could not verify the sequence unless gaps had already been removed from the archive.'
], 'Owing to introduz a causa: lacunas impediram verificação. Concessão, finalidade, inversão causal e condição negativa modificam o vínculo do original.', ['Even though substitui causa por concessão.','So that apresenta finalidade.','Inverte a direção causal.','Introduz condição sobre remoção das lacunas que não existe no original.']);
add(26,'Pronomes e referência','Referente ambíguo',`"The analyst told the supervisor that her report contained an error." The writer means that the analyst's report contained the error. Which revision makes that ownership explicit?`,[
'The analyst told the supervisor that the analyst\'s report contained an error.',
'The analyst told the supervisor that her own report contained an error.',
'The analyst told her supervisor that the report contained an error.',
'The analyst told the supervisor about an error in her report.',
'The analyst told the supervisor that the report she had written contained an error.'
], 'Repetir o nome funcional resolve a ambiguidade. Her own e she ainda podem referir-se às duas mulheres sem contexto que fixe autoria. O comando pede identificação explícita da proprietária.', ['Own não fixa, por si só, qual das duas mulheres é o referente.','Her modifica supervisor, sem esclarecer autoria do relatório.','Mantém a ambiguidade de her.','She pode retomar analyst ou supervisor.']);
add(27,'Pronomes e referência','Their e referência ao grupo',`"The researchers gave the trainees access to their notes. The notes had been produced by the researchers during the pilot." Which revision removes the ownership ambiguity without changing that information?`,[
'The researchers gave the trainees access to notes produced by the researchers during the pilot.',
'The researchers gave the trainees access to notes that the trainees had produced during the pilot.',
'The researchers gave their trainees access to their notes from the pilot.',
'The researchers gave the trainees access to notes produced jointly by the two groups during the pilot.',
'The researchers gave the trainees access to notes that they had produced during the pilot.'
], 'A segunda frase fixa os pesquisadores como autores. A primeira opção explicita esse referente; pronomes plurais mantêm ambiguidade e autoria conjunta acrescenta informação.', ['Transfere autoria aos trainees.','Mantém their notes ambíguo.','Acrescenta produção conjunta.','They pode retomar ambos os grupos.']);
add(28,'Pronomes e relações sintáticas','Orações relativas e restrição',`Compare: I. "The devices that failed the test were withdrawn." II. "The devices, which failed the test, were withdrawn." Which distinction is justified by the punctuation?`,[
'I restricts withdrawal to the devices that failed; II presents failure as additional information about the devices referred to.',
'I states that every device failed; II restricts withdrawal to devices selected after testing.',
'I leaves the cause of withdrawal unspecified; II makes failure a condition for future withdrawal.',
'I refers to a completed withdrawal; II changes the withdrawal into a hypothetical event.',
'I attributes failure to the withdrawn devices; II attributes failure to the test rather than to the devices.'
], 'Sem vírgulas a relativa seleciona o subconjunto reprovado; com vírgulas comenta o conjunto já referido. Não altera tempo verbal, realidade do evento ou sujeito de failed.', ['Inverte as leituras restritiva e explicativa.','Não há condição futura; ambas relatam passado.','Ambas usam were withdrawn como fato passado.','Which retoma devices, não o teste.']);
add(29,'Pronomes e referência','Singular they e identidade não especificada',`An inclusive style guide accepts singular "they" for a person whose gender is not specified. Complete: "Each applicant must certify that ___ has reviewed ___ own submission."`,[
'the applicant / their',
'they / their',
'the applicant / theirs',
'them / their',
'the applicant / themselves'
], 'Has concorda com the applicant. O guia admite their como possessivo singular inclusivo. Com they, mesmo singular de referência, a forma verbal é have; theirs é pronome independente, não determinante antes de own submission.', ['They exige have, embora possa referir-se a uma pessoa.','Theirs não determina own submission.','Them é forma objetiva, inadequada como sujeito de has.','Themselves é reflexivo, não possessivo determinante.']);
add(30,'Pronomes e quantificação','Neither e extensão da negativa',`"Neither of the two proposals was approved, although both were considered technically feasible." Which statement follows?`,[
'Technical feasibility did not result in approval for either proposal.',
'One proposal was approved after both had been judged technically feasible.',
'Both proposals were approved despite doubts about their technical feasibility.',
'The proposals were rejected because neither was technically feasible.',
'Approval of the second proposal remains undecided because the first was rejected.'
], 'Neither nega aprovação das duas propostas; both afirma viabilidade técnica de ambas. A concessão mostra que viabilidade não bastou, sem especificar a causa da não aprovação.', ['Contraria neither.','Contraria a negativa de aprovação e a viabilidade afirmada.','Viabilidade é afirmada, não negada.','A frase relata ausência de aprovação para ambas, não uma decisão em aberto sobre a segunda.']);
add(31,'Comparação e quantificação','Comparação: linha de base',`"Method A produced 12 errors and Method B produced 8 in tests of equal size. Method B was less error-prone, but neither met the preset limit of 5 errors." Which conclusion matches the report?`,[
'Method B performed better than A on error count, but it still failed the acceptance criterion.',
'Method B met the criterion because its error count was lower than that of Method A.',
'Method A performed better because it exceeded Method B by four errors in an equally sized test.',
'Both methods met the criterion once their difference of four errors was taken into account.',
'Neither method can be compared because both exceeded the preset error limit.'
], 'O comparativo menos propenso a erro é relativo; o limite é absoluto. Oito é menor que doze, mas maior que cinco. Reprovação não impede comparação.', ['Confunde melhora relativa e atendimento ao limite.','Mais erros não é melhor desempenho nessa métrica.','A diferença não é a métrica de aprovação.','Mesmo testes reprovados podem ser comparados.']);
add(32,'Comparação e quantificação','Superlativo e universo de comparação',`"Among the procedures evaluated in this study, Procedure C was the most accurate. Several procedures used elsewhere were not assessed." Which claim would exceed the evidence?`,[
'Procedure C was more accurate than every procedure available for this purpose.',
'Procedure C had the highest accuracy within the group evaluated in this study.',
'The study ranked Procedure C above the other procedures it assessed for accuracy.',
'The evaluated group did not include several procedures used in other settings.',
'The ranking reported for Procedure C applies to the procedures included in the comparison.'
], 'O universo do superlativo é among the procedures evaluated. Generalizar para cada procedimento disponível extrapola a amostra de métodos. As demais opções respeitam essa restrição.', ['Conserva o universo avaliado.','Relata a classificação interna do estudo.','Reproduz a ressalva sobre não avaliados.','Limita corretamente o alcance da classificação.']);
add(33,'Comparação e quantificação','Fewer e less em estruturas paralelas',`Complete using standard count and mass noun distinctions: "The revised workflow required ___ repeated tests but ___ time per test than the previous workflow." The report specifies a decrease in test count and an increase in time per test.`,[
'fewer / more',
'less / fewer',
'fewer / less',
'more / less',
'less / more'
], 'Tests é contável plural e sua redução exige fewer; time por teste é massa e aumentou, portanto more. A frase não permite inferir economia total de tempo sem dados adicionais.', ['Less tests não é a distinção normativa pedida; fewer não quantifica time.','Acerta quantidade, mas inverte o aumento de tempo.','Inverte os dois resultados especificados.','Acerta o segundo resultado, mas usa less com testes contáveis no recorte pedido.']);
add(34,'Comparação e quantificação','No more than e limite',`"No more than twelve samples may be stored in each container; a container holding fewer samples is acceptable." Which interpretation preserves the limit?`,[
'Twelve is the maximum permitted number, and containers need not be filled to that maximum.',
'Twelve is the minimum permitted number, although larger containers may hold fewer samples.',
'Twelve is the preferred average, so individual containers may exceed that number.',
'Fewer than twelve is required, so a container holding twelve samples must be rejected.',
'The number twelve applies to the batch rather than to each individual container.'
], 'No more than exprime teto inclusivo: até doze por recipiente. A segunda oração dispensa lotação máxima, sem converter teto em média, mínimo ou limite exclusivo.', ['Inverte teto e piso.','Transforma limite por recipiente em média.','Exclui indevidamente o próprio limite doze.','Contraria each container.']);
add(35,'Comparação e quantificação','Comparativo correlativo e associação',`"The longer records remained unverified, the more discrepancies were found at final review." This sentence reports an association. Which paraphrase preserves it without adding a causal claim?`,[
'Longer periods without verification were associated with larger numbers of discrepancies at final review.',
'Postponing verification caused discrepancies that would otherwise not have occurred in the records.',
'Final review took longer because the records contained more discrepancies than expected.',
'Records with fewer discrepancies required longer intervals between successive verification stages.',
'Verification removed more discrepancies when the records had remained unchecked for longer periods.'
], 'The longer... the more... correlaciona duração sem verificação e número encontrado. O comando explicita associação; não autoriza causa, duração da revisão ou quantidade removida.', ['Acrescenta causalidade e contrafactual.','Troca duração sem verificação por duração da revisão.','Inverte a relação observada.','Encontrar não significa remover discrepâncias.']);
add(36,'Preposições e complementação','Depend on e whether',`A procedure is conditional on documentary support. Choose the grammatical wording that states this dependency without changing it.`,[
'Whether the claim can be verified depends on the records supplied.',
'Whether the claim can be verified depends of the records supplied.',
'Whether the claim can be verified depends from the records supplied.',
'The records supplied depend on whether the claim can be verified.',
'The claim can be verified despite the absence of the records supplied.'
], 'O complemento de depend é introduzido por on. A oração com whether funciona como sujeito. Inverter sujeito e complemento muda a dependência; despite introduz concessão contrária ao comando.', ['Depend of não é a regência padrão.','Depend from não é a regência padrão.','Inverte o que depende do quê.','Elimina a condição documental expressa no comando.']);
add(37,'Preposições e complementação','Responsible for e responsible to',`Complete to distinguish task responsibility from reporting accountability: "The officer is responsible ___ maintaining the register and responsible ___ the department head."`,[
'for / to',
'to / for',
'of / to',
'for / of',
'with / for'
], 'Responsible for + tarefa atribui encargo; responsible to + pessoa estabelece perante quem se responde. O paralelismo não implica a mesma preposição em ambas as posições.', ['Inverte as duas relações.','Of não introduz a tarefa nessa construção.','Of não indica a autoridade perante a qual se responde.','With e for não expressam as relações fixadas pelo comando.']);
add(38,'Preposições e complementação','At, within e by',`A storage instruction sets a target temperature of 4°C, an acceptable range of 2–6°C and a delivery deadline of noon. Complete: "Store ___ 4°C, keep the temperature ___ the stated range, and deliver ___ noon."`,[
'at / within / by',
'in / between / until',
'at / within / until',
'on / among / by',
'at / beyond / before'
], 'At acompanha o ponto de temperatura; within indica permanência no intervalo; by noon fixa prazo até o meio-dia. Until indicaria continuidade até o momento, inadequada para o ato pontual de entregar.', ['In não marca o ponto; between pede limites e until não fixa esse prazo de entrega.','Acerta temperatura e faixa, mas until é inadequado ao prazo do ato.','On e among não correspondem ao ponto e à faixa indicados.','Beyond manda ultrapassar a faixa; before exclui o próprio meio-dia permitido.']);
add(39,'Preposições e complementação','Refer to e referência documental',`A report mentions an earlier finding but does not endorse it. Which sentence uses the required verb pattern and preserves that limited relationship?`,[
'The report refers to the earlier finding without adopting its conclusion.',
'The report refers the earlier finding without adopting its conclusion.',
'The report refers about the earlier finding without adopting its conclusion.',
'The report relies on the earlier finding as the basis for its conclusion.',
'The report refers to the earlier finding and thereby confirms its conclusion.'
], 'Refer to significa fazer referência a. A expressão não implica endosso; rely on e thereby confirms alteram a relação probatória definida no comando.', ['Falta to na acepção de mencionar.','Refers about não é a complementação desse verbo.','Rely on afirma dependência, não simples menção.','Mencionar não implica confirmar.']);
add(40,'Conectores e relações sintáticas','Finalidade e resultado',`"The agency introduced a second check to prevent transcription errors. The evaluation has not yet established whether errors decreased." Which statement preserves the distinction?`,[
'Preventing errors was the purpose of the second check, but its effectiveness has not yet been demonstrated.',
'The second check was introduced because the evaluation had established that transcription errors decreased.',
'The evaluation showed that the second check prevented errors, although its purpose was not specified.',
'The second check was introduced after transcription errors had been eliminated from the records.',
'Preventing errors was an unintended result of the check rather than the reason for introducing it.'
], 'O infinitivo com to indica finalidade. O segundo período mantém incerto o resultado; intenção preventiva não é eficácia comprovada nem consequência não planejada.', ['Inverte cronologia e inventa resultado da avaliação.','O propósito é explícito e o efeito é incerto.','Não há eliminação anterior de erros.','O resultado não é informado, e prevenir era finalidade expressa.']);
add(41,'Conectores e coesão','Therefore e inferência',`"The records available for 2024 used a different case definition. Therefore, the apparent increase cannot be attributed to a change in incidence without further analysis." Which function does "Therefore" perform?`,[
'It introduces a limitation on the inference that can be drawn from the observed increase.',
'It introduces evidence that the change in case definition caused the whole observed increase.',
'It contrasts the observed increase with a previously established decline in incidence.',
'It restates the case definition in terms that make the two years directly comparable.',
'It introduces the purpose for which the researchers decided to alter the case definition.'
], 'Therefore liga a diferença metodológica à cautela inferencial. A definição diferente pode afetar a série; o texto não quantifica esse efeito nem conclui sobre incidência real.', ['Transforma cautela em atribuição causal integral.','Não há queda previamente estabelecida.','Não restabelece comparabilidade nem redefine casos.','Não expressa finalidade da mudança.']);
add(221,'Concordância e variação','Coletivo e inglês britânico',`A British English editor treats "committee" as individual members. Which version consistently uses notional plural agreement and plural reference?`,[
'The committee have submitted their individual comments, but they have not agreed on a joint recommendation.',
'The committee has submitted their individual comments, but they have not agreed on a joint recommendation.',
'The committee have submitted its individual comments, but it has not agreed on a joint recommendation.',
'The committee has submitted its individual comments, but it has not agreed on a joint recommendation.',
'The committee have submitted their individual comments, but they has not agreed on a joint recommendation.'
], 'O comando fixa inglês britânico e leitura dos membros como indivíduos: have, their e they have são coerentes. A leitura unitária também existe, mas não responde ao recorte explicitamente pedido.', ['Has não satisfaz a concordância plural nocional pedida.','Mistura plural com referência singular its/it.','É concordância singular, fora do recorte plural.','They exige have, não has.']);
add(222,'Concordância e variação','Each e núcleo do sujeito',`Use formal written English and agreement with "each" as the singular head. Complete: "Each of the revised protocols ___ a section explaining why the earlier results ___ inconclusive."`,[
'contains / were',
'contain / were',
'contains / was',
'contain / was',
'are containing / were'
], 'Each é núcleo singular e exige contains; results é núcleo plural da subordinada e exige were. A proximidade de protocols não muda a concordância da oração principal.', ['Contain concorda indevidamente com o complemento plural.','Was não concorda com results.','As duas concordâncias estão invertidas.','Are não concorda com each, além de mudar o aspecto.']);
add(223,'Concordância e variação','A number of e the number of',`Complete in standard written English: "A number of discrepancies ___ been resolved, but the number of unresolved cases ___ still substantial."`,[
'have / is',
'has / is',
'have / are',
'has / are',
'are / has'
], 'A number of + plural tem sentido de vários e exige have. The number of focaliza a quantidade singular e exige is. A mesma palavra number não determina a mesma concordância nas duas expressões.', ['A number of discrepancies pede concordância plural.','The number é singular, não are.','Inverte ambas as concordâncias.','Are been e has still substantial não formam as locuções requeridas.']);
add(225,'Concordância e variação','Coletivo unitário e inglês americano',`An American English house style requires singular agreement when a committee acts as one body. Which sentence meets that instruction throughout?`,[
'The committee has issued its report and is awaiting a response to its recommendation.',
'The committee have issued their report and are awaiting a response to their recommendation.',
'The committee has issued their report and are awaiting a response to its recommendation.',
'The committee have issued its report and is awaiting a response to its recommendation.',
'The committee has issued its report and are awaiting a response to their recommendation.'
], 'A variante e a leitura unitária foram explicitadas: has, its e is mantêm a concordância singular. A forma plural pode ser admissível em outro recorte, mas não no estilo solicitado.', ['É plural coerente, mas contraria a instrução unitária singular.','Mistura has com their e are.','Have é plural na oração inicial.','Are e their rompem a referência singular.']);
add(241,'Condicionais','Condição futura aberta',`The review is scheduled for tomorrow and its outcome is still open. Complete a first conditional expressing a possible future result: "If the panel ___ the evidence sufficient, the case ___ to the next stage."`,[
'finds / will proceed',
'found / would proceed',
'had found / would have proceeded',
'will find / proceeds',
'finds / would have proceeded'
], 'O comando pede primeira condicional com futuro aberto: presente simples na condição e will na consequência. Outras estruturas podem ser gramaticais, mas alteram o tempo ou a hipótese especificada.', ['Expressa hipótese remota, não o recorte pedido.','Refere-se a passado contrafactual.','Will não é o presente simples da condição factual futura pedida.','Mistura condição aberta com consequência passada contrafactual.']);
add(242,'Condicionais','Hipótese remota presente',`The laboratory lacks the required licence and cannot currently accept the samples. Complete a second conditional imagining a different present situation: "If the laboratory ___ the required licence, it ___ the samples now."`,[
'held / could accept',
'holds / can accept',
'had held / could have accepted',
'will hold / could accept',
'held / could have accepted'
], 'Held marca a hipótese remota no presente; could accept exprime a capacidade hipotética agora. A situação é contrária ao estado atual explicitado, não uma condição aberta ou evento passado.', ['É condição aberta no presente, não a hipótese remota solicitada.','Desloca condição e consequência para o passado.','Will hold não estabelece a segunda condicional pedida.','Coloca a consequência no passado, apesar de now.']);
add(243,'Condicionais','Passado contrafactual',`The records were not backed up, and the team lost them during yesterday's failure. Complete a third conditional expressing an unreal past alternative: "If the records ___ backed up, the team ___ them during the failure."`,[
'had been / would not have lost',
'were / would not lose',
'have been / will not lose',
'had been / would not lose',
'would have been / had not lost'
], 'A terceira condicional usa past perfect na condição e would have + particípio na consequência. Os dois eventos são passados e contrafactuais; não se pede consequência presente de passado diferente.', ['Desloca para hipótese presente ou futura.','Present perfect e will não exprimem a alternativa passada encerrada.','Mistura condição passada com consequência não passada.','Inverte as formas esperadas entre condição e consequência.']);
add(244,'Condicionais','Zero conditional e procedimento habitual',`A manual describes a standing procedure, rather than a particular future incident. Complete a zero conditional: "If a sample ___ without a readable label, the receiving team ___ it for clarification."`,[
'arrives / returns',
'arrives / will return',
'arrived / would return',
'had arrived / would have returned',
'will arrive / returns'
], 'O presente em ambas as orações exprime a regra habitual solicitada. Will return poderia anunciar resposta futura, mas o comando delimita uma zero conditional e procedimento permanente.', ['É primeira condicional, possível em outro recorte, mas não zero conditional.','Expressa hipótese remota.','Exprime hipótese passada contrafactual.','Will arrive não corresponde à condição habitual no presente simples.']);
add(245,'Condicionais','Condicional mista e referência temporal',`The analyst did not retain a copy yesterday and consequently cannot compare the versions now. Which sentence preserves both facts in a mixed conditional?`,[
'If the analyst had retained a copy yesterday, she would be able to compare the versions now.',
'If the analyst retained a copy tomorrow, she would have compared the versions yesterday.',
'If the analyst had retained a copy yesterday, she would have compared the versions yesterday.',
'If the analyst retains a copy now, she will be able to compare the versions tomorrow.',
'If the analyst were able to compare the versions now, she would have retained a copy yesterday.'
], 'A condição passada não realizada usa had retained; a capacidade presente resultante usa would be able. A condicional mista mantém ontem como antecedente e agora como consequência.', ['Inverte a ordem temporal e formula consequência passada de condição futura.','Muda a consequência de capacidade atual para ação passada.','É condição futura aberta, com datas e fatos diferentes.','Inverte a direção da dependência entre cópia passada e capacidade atual.']);

const expected=[...Array.from({length:41},(_,i)=>i+1),221,222,223,225,241,242,243,244,245];
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(n=>!rows.some(r=>r.n===n)))throw Error('Manifesto inválido');
const before=new Map(questionBank.questions.filter(q=>q.subjectId==='ingles').map(q=>[q.number,q]));
// Embaralha só a posição das cinco opções; textos e razões são autorais e não recebem preenchimento automático.
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Opções/razões inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){let j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const question={...before.get(r.n),area:r.area,topic:r.topic,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'ingles-ajustes-20261210-l1'};return{question,decision:'replace',rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const a=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>a.filter(x=>x===l).length);let run=1,max=1;for(let i=1;i<a.length;i++){run=a[i]===a[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(x=>x>=7&&x<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=['https://dictionary.cambridge.org/us/grammar/british-grammar/conditionals-if','https://dictionary.cambridge.org/grammar/british-grammar/collective-nouns','https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-third-mixed','https://www.cambridge.org/elt/blog/2020/11/16/singular-they-teaching-a-changing-language/'];
fs.writeFileSync('dist/assets/ingles-ajustes-lote1.js','// Lote 1 de Inglês: autoria independente, sem alteração de IDs.\nexport const inglesAjustesLote1 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Ingles_Ajustes_Lote_1_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'75f39c1',count:50,numbers:expected,method:'50 substituições completas; textos originais; correta e quatro razões específicas; escopo explícito de variante e tempo; sem preenchimento automático das opções.',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
