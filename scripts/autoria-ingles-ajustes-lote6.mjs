import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,area,topic,stem,options,explanation,reasons)=>rows.push({n,area,topic,stem,options,explanation,reasons});
// Passagens hipotéticas originais; cada item pode ser resolvido isoladamente.
// A correta precede os quatro distratores antes do embaralhamento persistido.
add(251,'Leitura e inferência','Explicação causal e cronologia',`"The review was postponed because the report lacked the required appendices. A staff shortage also affected the office that week, but the minutes identify the missing appendices as the reason for postponement." Which account follows the explanation recorded in the minutes?`,[
'The missing appendices, rather than the concurrent staffing problem, are given as the reason for postponing the review.',
'The shortage caused the appendices to go missing and thereby caused the postponement.',
'The review was postponed because the staff shortage made a complete report impossible to examine.',
'The postponement caused the report to lose the appendices that had previously been attached.',
'The minutes attribute the postponement equally to the missing appendices and to the staff shortage.'
], 'O texto distingue simultaneidade e razão registrada: a falta de anexos fundamenta o adiamento nas atas. A escassez de pessoal coexistia, sem nexo causal adicional demonstrado.', ['Acrescenta relação causal entre pessoal e anexos que não consta do relato.','Troca o motivo documentado e supõe relatório completo.','Inverte a ordem causal e inventa anexos anteriormente presentes.','O registro não atribui pesos iguais aos dois fatores.']);
add(252,'Coesão e organização textual','Argumento central e exemplo',`"Publication is not the end of evaluation. One agency discovered errors only after outside users tried to reproduce its totals. This example shows why making a report available should be followed by a way to question and correct it." What function does the agency example serve?`,[
'It illustrates the need for scrutiny and correction after publication.',
'It establishes that reports should remain unpublished until outside users certify them.',
'It demonstrates that outside users caused the original errors by reproducing the totals.',
'It changes the topic from evaluation to the legal ownership of agency data.',
'It shows that publication by itself guarantees that errors will be found.'
], 'O exemplo sustenta a tese de continuidade da avaliação após divulgação. Descoberta posterior reforça canal de questionamento, sem defender sigilo prévio ou descoberta automática garantida.', ['Inverte a sequência defendida e cria certificação prévia obrigatória.','Reproduzir totais levou à descoberta, não é causa dos erros originais.','Não se discute titularidade jurídica dos dados.','O argumento exige mecanismo posterior, em vez de garantia pela publicação isolada.']);
add(253,'Leitura e inferência','Informação expressa e causa não atribuída',`"Three teams used the new checklist and submitted their reports earlier than in the preceding month. The note records this sequence without saying whether workload, staffing or the checklist accounts for the difference." Which proposed headline adds an unsupported causal claim?`,[
'New checklist caused the three teams to submit their reports earlier.',
'Three teams submitted earlier reports after adopting the new checklist.',
'Note leaves the reason for earlier submissions unresolved.',
'Workload and staffing remain among the explanations not separated by the note.',
'Report timing improved relative to the preceding month for the three teams described.'
], 'O comando pede a manchete que extrapola. A primeira converte sequência temporal em causalidade atribuída ao checklist; as demais mantêm comparação, sequência ou incerteza explicitadas.', ['After conserva sequência sem atribuir, por si só, causa.','A nota deixa a explicação em aberto.','A lista de causas possíveis está expressa no texto.','Retoma o adiantamento relativo do grupo observado sem atribuir causa.']);
add(254,'Pronomes e referência','Retomada de prática',`"Reviewers were instructed to separate recorded facts from their interpretations and to label assumptions explicitly. This practice made disagreements easier to trace without requiring the reviewers to reach the same conclusion." What does "This practice" encapsulate?`,[
'Distinguishing facts, interpretations and stated assumptions in the review.',
'Requiring reviewers to adopt a common conclusion before recording their reasoning.',
'Removing interpretations so that the review contains recorded facts and nothing else.',
'Treating assumptions as recorded facts when reviewers disagree.',
'Replacing the record of disagreement with a joint statement of consensus.'
], 'O demonstrativo resume a separação e rotulagem descritas. A finalidade é rastrear divergência, não impor consenso ou eliminar interpretação legítima que esteja identificada.', ['A frase explicitamente dispensa conclusão comum.','Interpretações são distinguidas, não removidas.','Inverte a exigência de marcar premissas separadamente.','O relato preserva a possibilidade de divergência rastreável.']);
add(255,'Coesão e organização textual','Título e relação entre ideias',`"The first plan reduced travel time but required more frequent transfers. The second kept direct journeys but served fewer destinations. The report recommends comparing both benefits and burdens before selecting either." Which title best reflects the whole passage?`,[
'Choosing between transport plans with different advantages and costs.',
'Why shorter travel time makes the first plan preferable in every respect.',
'How the second plan expanded direct services to more destinations.',
'The failure of both plans to offer any improvement in travel.',
'Why the report rejected comparing the plans before selecting one.'
], 'O trecho compara trocas entre vantagens e ônus em duas alternativas e recomenda avaliação conjunta. O título correto conserva esse conjunto, sem escolher plano ou inverter seus atributos.', ['O ganho de tempo convive com custo de transferências; não há superioridade em tudo.','O segundo atende menos destinos, não mais.','Cada plano oferece uma vantagem expressa.','A comparação é recomendada, não rejeitada.']);
add(256,'Leitura e inferência','Convergência entre duas passagens',`Read two comments. A: "The dashboard makes existing delays visible, but it does not itself remove their causes." B: "Publishing waiting times can guide investigation; staffing and workflow changes must still be assessed separately." On which point do the comments converge?`,[
'Making performance information visible is distinct from establishing or removing the causes of poor performance.',
'Dashboards reduce waiting times by automatically changing staff assignments.',
'Publishing waiting times is inappropriate until every delay has been eliminated.',
'Staffing is the established cause of the delays described in both comments.',
'Existing records cannot contribute to investigating delays because they do not remove them.'
], 'As duas falas distinguem informação visível e ação ou diagnóstico sobre causas. B reconhece utilidade para investigar, enquanto A nega que o instrumento por si resolva o problema.', ['Nenhuma fala atribui mudança automática de pessoal ao painel.','Não se exige eliminar atrasos antes de publicar.','B propõe avaliação de pessoal e fluxo, sem causa já estabelecida.','B reconhece a informação como guia para investigação.']);
add(257,'Leitura e inferência','Pergunta respondida e indicador',`"The review counted how many people completed the course. It did not track whether they subsequently used the skills at work." Which question can the reported measure answer directly?`,[
'How many participants finished the course?',
'How frequently did participants use the skills at work afterward?',
'Did completing the course cause better performance at work?',
'Which workplace conditions prevented participants from applying the skills?',
'How long did the improvement in workplace performance last?'
], 'O indicador é conclusão do curso e responde à contagem de concluintes. Uso posterior, causas de desempenho, barreiras e duração de efeito exigem outras observações não realizadas.', ['Acompanhamento de uso posterior é expressamente ausente.','Não há medida causal de desempenho profissional.','Não se investigaram condições de aplicação no trabalho.','Nem a existência nem a duração de melhora no trabalho foram medidas.']);
add(258,'Semântica e reescrita','Neither... nor e conjunto de negativas',`"The inspection established neither who altered the file nor when the alteration occurred." Which paraphrase preserves the two unresolved questions without denying that an alteration occurred?`,[
'The inspection did not establish the person responsible or the time of the alteration.',
'The inspection established the person responsible but not the time of the alteration.',
'The inspection established the time but did not identify the person responsible.',
'The inspection established that no alteration had taken place.',
'The inspection found that the person responsible could not have altered the file at the recorded time.'
], 'Neither... nor nega resposta às duas perguntas, autoria e momento. A construção não nega a alteração pressuposta nem fornece um dos resultados ou incompatibilidade de horário.', ['Afirma resposta para a primeira pergunta, negada no original.','Afirma resposta para a segunda pergunta, também negada.','Transforma ausência de atribuição em ausência do próprio evento.','Introduz pessoa e horário já identificados e uma conclusão de incompatibilidade.']);
add(259,'Coesão e organização textual','Ressalva e alcance de compromisso',`"The evidence suggests that the change helped, though the report stops short of calling it the main cause of improvement." What does the final clause limit?`,[
'The strength of the causal role attributed to the change.',
'The number of pages allowed for discussing the evidence.',
'The period during which the change was implemented.',
'The possibility that any improvement occurred at all.',
'The existence of evidence considered by the report.'
], 'Stops short of calling significa não chegar a qualificar daquela forma. O limite é atribuir papel de causa principal, não negar melhora, evidência ou definir prazo e extensão do documento.', ['A expressão é figurativa, não limite físico de páginas.','Não fixa duração de implementação.','A melhora é pressuposta; discute-se a centralidade da causa.','O texto menciona evidência e restringe sua interpretação.']);
add(260,'Sintaxe e escopo','Negação e quantificador universal',`At least one report is inaccurate, but the writer does not claim that all reports are inaccurate. Which sentence expresses that limited negative claim?`,[
'Not all of the reports are accurate.',
'None of the reports is accurate.',
'All of the reports are inaccurate.',
'No report contains accurate information.',
'Every report has been established as inaccurate.'
], 'Not all nega a universalidade, sem converter a frase em negativa de cada membro. As alternativas com none, all inaccurate, no ou every inaccurate fazem afirmações mais fortes sobre todo o conjunto.', ['None nega precisão em todos, além do limite pretendido.','All inaccurate também universaliza a inexatidão.','No report... nega conteúdo preciso em cada membro, extrapolando.','Afirma constatação de inexatidão para cada relatório.']);
add(261,'Tempos e aspecto','Presente simples e arranjo temporário',`"The office opens at eight on weekdays. This week the inspectors are starting at seven to complete a temporary assignment." Which contrast is expressed?`,[
'A regular opening schedule is distinguished from a temporary earlier start by the inspectors.',
'The office has permanently changed its weekday opening time to seven.',
'The inspectors usually start at seven, while eight is their exceptional start this week.',
'The temporary assignment ended before the inspectors began their earlier schedule.',
'Both times describe the office’s opening on different weekdays under its usual schedule.'
], 'O presente simples com on weekdays descreve rotina; this week com progressivo descreve arranjo temporário dos inspetores. Não se confunde o começo da equipe com mudança permanente do horário do órgão.', ['Não se declara mudança permanente da abertura.','Inverte rotina e exceção semanal.','O início temporário tem finalidade de completar tarefa ainda em execução.','Sete é início dos inspetores nessa semana, não segundo horário habitual da abertura.']);
add(262,'Tempos e aspecto','Futuro simples e futuro contínuo',`At noon today, a coordinator says: "At noon tomorrow the team will be interviewing witnesses. The final summary will be issued after the interviews." What is presented as ongoing at the future reference time?`,[
'The interviewing, with the summary to be issued at a later stage.',
'Issuing the final summary while the interviews have already ended.',
'A decision about whether interviewing should be scheduled at all.',
'The review of a summary issued before the interviews began.',
'The completion of every interview before noon tomorrow.'
], 'Will be interviewing indica atividade em curso no marco de amanhã. Will be issued marca evento posterior condicionado pela sequência after, sem fixar horário exato da emissão.', ['A emissão ocorre depois, não no marco enquanto entrevistas estariam terminadas.','A frase agenda a atividade, não uma decisão sobre agendá-la.','Não há resumo anterior às entrevistas.','Em curso no marco não equivale a todas concluídas antes dele.']);
add(263,'Tempos e aspecto','Passado contínuo e simultaneidade',`"While one analyst was checking the figures, another was verifying the source files. Both tasks were still in progress when the supervisor arrived." Which account preserves the aspect and timing?`,[
'The two checks overlapped and neither was described as complete at the supervisor’s arrival.',
'The source-file check began after the figure check had ended.',
'The supervisor arrived after both checks had been completed.',
'The two analysts completed their tasks before beginning the checks described.',
'The supervisor’s arrival was the stated cause of both analysts starting their tasks.'
], 'Os dois progressivos com while indicam sobreposição; still in progress fixa ambas as tarefas em andamento na chegada. Não há sequência de término anterior ou início provocado pela chefia.', ['Contraria simultaneidade e atividade em curso de ambas.','Contradiz still in progress when... arrived.','A conclusão anterior não é descrita e conflita com as tarefas em curso.','As atividades já estavam em andamento; não se atribui sua causa à chegada.']);
add(264,'Tempos e aspecto','Perfect presente e referência passada',`Compare I. "The unit has kept the originals since March." II. "By the audit in June, the unit had kept the originals for three months." Which temporal distinction is valid?`,[
'I relates retention to the present; II measures its duration up to a past reference point.',
'I ends retention in March; II starts it after the June audit.',
'Both sentences establish that the originals were destroyed in June.',
'I describes future retention; II gives a present instruction to keep the originals.',
'Both sentences give the date on which retention was formally authorised.'
], 'Present perfect com since liga guarda iniciada no passado ao presente de I. Past perfect com by... in June mede anterioridade ou duração até marco passado, sem anunciar destruição ou autorização.', ['Inverte os marcos iniciais e finais.','Nenhuma construção afirma descarte em junho.','As formas não são futuro nem imperativo.','O início da guarda não equivale a data de autorização formal.']);
add(265,'Voz e foco informacional','Passiva concluída e processo em curso',`"Two forms have been approved; three others are being assessed." Which summary preserves the status distinction?`,[
'Approval is complete for two forms, while assessment is ongoing for three different forms.',
'All five forms have been approved, with three undergoing an additional review after approval.',
'The same two forms are being assessed and have not yet been approved.',
'Assessment of all forms has ended, although approval has not begun for any form.',
'The three others were approved before assessment of the first two began.'
], 'Have been approved indica aprovação realizada de dois itens. Are being assessed expressa avaliação atual de outros três; others separa os conjuntos e impede trocar processo em curso por aprovação concluída.', ['Não há aprovação dos outros três ou revisão adicional pós-aprovação.','Nega a aprovação de dois já afirmada e funde grupos distintos.','Contradiz aprovação de dois e avaliação em curso de três.','Atribui aprovação e cronologia inexistentes ao segundo grupo.']);
add(266,'Modalidade e evidência','Can/could e capacidade em tempos distintos',`Compare I. "Before the accident, the operator could lift heavy containers unaided." II. "Now the operator can lift small containers with assistance." Neither statement describes a particular lifting attempt. How do the modals function?`,[
'Could describes general past ability; can describes current ability under different conditions.',
'Could grants present permission, while can reports a completed lifting attempt during the accident.',
'Both modals require the operator to work without assistance despite the accident.',
'Can states that a particular heavy container has just been lifted without assistance.',
'Could describes an ability acquired after the accident, while can places ability before it.'
], 'Could com before the accident descreve capacidade geral passada; can com now descreve capacidade atual. Os objetos e as condições de ajuda também diferem, sem ordem ou relato de sucesso num episódio específico.', ['Inverte valor modal e tempo, além de inventar tentativa individual.','Capacidade não é obrigação e II expressamente inclui ajuda.','II trata de recipientes pequenos com ajuda, não sucesso individual com recipiente pesado.','Inverte os marcos temporais das duas frases.']);
add(267,'Modalidade e evidência','May not e possibilidade negativa',`A reviewer explicitly discusses uncertainty, not permission: "The result may not apply to the second population." Which paraphrase matches that epistemic reading?`,[
'It is possible that the result does not apply to the second population.',
'Applying the result to the second population has been formally prohibited.',
'It is certain that the result cannot apply to the second population.',
'The result is required to apply to the second population.',
'The second population has refused permission for the result to be reported.'
], 'O contexto fixa leitura epistêmica de may not: possibilidade de não aplicação. A mesma sequência pode ter leitura permissiva em outro contexto, mas aqui não expressa proibição ou certeza negativa.', ['É leitura de proibição afastada pelo comando.','Eleva possibilidade a impossibilidade certa.','Converte incerteza em obrigação e inverte a negativa.','Não atribui recusa ou decisão a membros da população.']);
add(268,'Modalidade e evidência','Shall em instrução normativa',`The document uses "shall" to impose duties: "The custodian shall record each transfer." Which interpretation fits this stated drafting convention?`,[
'Recording each transfer is a duty imposed on the custodian.',
'The custodian is offering to record a transfer if another person wishes.',
'The document merely predicts that transfers will probably be recorded.',
'The custodian has already recorded every transfer described by the document.',
'The instruction gives the custodian discretion to record transfers or leave them unrecorded.'
], 'A convenção normativa foi explicitada: shall impõe dever de registrar cada transferência. O item avalia força modal no documento, sem pretender regra universal para todos os usos de shall.', ['Oferta é outro uso possível, mas não o conventionado no texto.','O contexto distingue obrigação de mera previsão.','A frase impõe conduta, não comprova seu cumprimento passado.','A obrigação não é deixada à escolha descrita.']);
add(269,'Modalidade e evidência','Must have e dedução retrospectiva',`"The records were already in the locked cabinet when I arrived; someone must have moved them earlier," the analyst inferred. Which claim is made by "must have moved"?`,[
'The analyst draws a strong inference about an earlier action from the state observed on arrival.',
'The analyst issues an instruction that someone move the records after the arrival.',
'The analyst reports having personally watched the earlier movement of the records.',
'The analyst says that moving the records earlier was an assigned duty that was not fulfilled.',
'The analyst gives permission for the records to be moved if the cabinet is later unlocked.'
], 'Must have + particípio exprime aqui dedução sobre passado. A evidência é a posição observada na chegada, não observação direta do transporte ou ordem a cumprir depois.', ['Transforma dedução passada em instrução futura.','Não houve observação pessoal do movimento declarada.','A construção está marcada como inferência, não avaliação de dever descumprido.','Não é permissão condicionada a abrir o armário.']);
add(270,'Tempos e modalidade','Would e hábito passado',`"During her years at the office, the director would review the weekly register every Friday. The passage is a description of routine, not an imagined situation." What does "would review" express?`,[
'A repeated practice within a past period.',
'A decision about a single review scheduled for next Friday.',
'A hypothetical review dependent on an unstated future condition.',
'A present request that the reader review the register.',
'A completed review that occurred before the director joined the office.'
], 'No contexto de período passado e repetição semanal, would expressa hábito. O comando afasta leitura condicional; a forma não é pedido presente ou evento antes do período descrito.', ['O trecho apresenta repetição, não um único evento futuro.','A descrição é habitual e o contexto afasta hipótese imaginada.','Não se dirige ao leitor como solicitação.','O hábito ocorre durante os anos no órgão, não antes da entrada.']);
add(271,'Classes e flexões','Plurais eruditos e concordância',`In standard formal English, complete: "The two ___ used different acceptance ___, but neither analysis ___ the issue fully."`,[
'analyses / criteria / resolves',
'analysis / criteria / resolve',
'analyses / criterion / resolve',
'analysises / criterias / resolves',
'analysis / criterions / resolving'
], 'Analyses é plural de analysis; criteria é plural de criterion. Neither analysis tem núcleo singular e exige resolves. A combinação avalia flexão nominal e verbal sem pluralizar indiscriminadamente palavras eruditas.', ['Após two exige analyses, e neither analysis pede verbo singular.','Acceptance criteria precisa do plural no recorte de critérios; resolve não concorda com neither analysis.','Analysises e criterias não são os plurais padrão dessas palavras.','Analysis após two e a forma verbal resolving não completam a oração finita; a série não atende ao padrão pedido.']);
add(272,'Classes e flexões','Sujeito complexo e flexão verbal',`Complete the finite verb in a statement about routine: "The quality of the measurements, rather than the number of repeated trials, ___ the choice of method."`,[
'determines', 'determine', 'determining', 'have determined', 'are determining'
], 'O núcleo do sujeito é quality, singular. Rather than introduz o termo contrastado, sem transformá-lo em sujeito coordenado plural. A rotina é expressa por determines, terceira pessoa singular do presente.', ['Determine não traz a concordância singular requerida.','Determining não é verbo finito suficiente nessa posição.','Have está no plural e muda o aspecto do enunciado.','Are também discorda do núcleo singular e transforma rotina em progressivo.']);
add(273,'Pronomes e relações sintáticas','Forma objetiva em coordenação',`Ana and I are the intended recipients, not the authors of the briefing. Which sentence gives those recipients using standard objective pronoun forms after the preposition?`,[
'The coordinator sent the briefing to Ana and me.',
'The coordinator sent the briefing to Ana and I.',
'The coordinator sent the briefing to she and I.',
'The coordinator sent the briefing to Ana and myself.',
'The coordinator sent the briefing to Ana and my.'
], 'Após to, a coordenação desempenha função objetiva: Ana and me. A presença de outro membro na coordenação não muda me para I; my é possessivo e myself não substitui livremente o pronome objetivo.', ['I é forma de sujeito, não a objetiva exigida após to.','As duas formas são de sujeito, inadequadas como objetos dessa preposição.','Myself não tem antecedente reflexivo licenciado pelo sujeito nessa frase.','My não é pronome objetivo para completar o destinatário.']);
add(274,'Pronomes e referência','This e these em resumo',`"The archive documented several corrections, each linked to its original entry. These allowed the team to see what had been changed. This made the review traceable." How do the demonstratives connect the ideas?`,[
'The corrections revealed the changes, and that ability made the review traceable.',
'The review made the corrections traceable, and the changes created the archive.',
'Both pronouns identify the archive as a group of reviewers.',
'These identifies a single original file, while this identifies several corrections.',
'Both pronouns announce corrections that will be documented in a future review.'
], 'These retoma o plural corrections e this encapsula o fato de poder reconstruir mudanças. O encadeamento diferencia retomada nominal e resumo de proposição, sem trocar os sujeitos das ações.', ['Inverte relações entre correções, capacidade de revisão e arquivo.','Archive não é grupo de revisores nem antecedente dos dois termos.','Inverte o número e os referentes dos demonstrativos.','Os fatos são passados, não anúncio futuro.']);
add(275,'Comparação e quantificação','As... as e alcance comparativo',`"The revised estimate is twice as high as the original estimate, but it is no more precise." Which account preserves the two comparisons?`,[
'Its estimated level doubled, without a corresponding increase in precision being claimed.',
'Its precision doubled, although the estimated level stayed unchanged.',
'It increased by twice the original value, reaching three times that value.',
'It is both twice as high and twice as precise as the original.',
'The original estimate was twice as high as the revised one, with equal precision guaranteed.'
], 'Twice as high expressa valor igual ao dobro, não aumento de duas vezes além da base. No more precise nega precisão superior, sem garantir igualdade exata: também admite precisão inferior.', ['Troca magnitude por precisão.','Confunde dobro do valor com triplo resultante de aumento de duas bases.','A segunda comparação contraria no more precise.','Inverte a direção da primeira comparação e afirma igualdade não garantida pela segunda.']);
add(276,'Phrasal verbs','Hold up: atraso ou sustentação',`"The missing signature held up the application, but the earlier evidence still held up under independent examination." How do the two uses of "held up" differ?`,[
'The signature caused a delay; the evidence remained defensible when examined.',
'The signature supported the application; the evidence delayed the examination.',
'Both uses describe physical items being lifted for inspection.',
'Both uses establish that the application and the evidence were rejected.',
'The application was completed, and the examination made the signature unnecessary.'
], 'Hold up é polissêmico: causar atraso no primeiro contexto e resistir ao escrutínio no segundo. A leitura depende dos complementos e do contraste, não de tradução única invariável.', ['Inverte os sentidos contextuais.','Não há elevação física dos documentos.','Atraso não é rejeição e resistir ao exame não é ser refutado.','Não se afirma conclusão da candidatura nem dispensa de assinatura.']);
add(277,'Phrasal verbs','Follow up e continuidade de ação',`"The office acknowledged the complaint and promised to follow it up with the supplier. Acknowledgment alone was not presented as resolution." What action does "follow it up" most naturally indicate?`,[
'Pursuing the matter further with the supplier after receiving it.',
'Treating the acknowledgment as a final decision on the complaint.',
'Withdrawing the complaint before contacting the supplier.',
'Copying the supplier’s response without asking about the complaint.',
'Transferring the complaint to the complainant as an approved resolution.'
], 'Follow up significa dar continuidade ou acompanhamento ao assunto. O texto diferencia recebimento reconhecido e providência posterior junto ao fornecedor, sem declarar solução já alcançada.', ['Contradiz a separação entre reconhecimento e resolução.','Não se anuncia retirada do caso.','Ainda se promete tratar o assunto, não copiar resposta já existente.','Não há resolução aprovada transferida ao reclamante.']);
add(278,'Phrasal verbs','Draw on e draw up',`"The team drew on earlier inspections when it drew up the new checklist." Which paraphrase preserves both expressions?`,[
'Earlier inspections provided material used in preparing the new checklist.',
'The checklist caused the team to cancel the earlier inspections.',
'The team sketched the earlier inspections and withdrew the checklist.',
'The team delayed earlier inspections until the checklist could be copied.',
'The checklist was adopted before the team obtained any information from earlier inspections.'
], 'Draw on significa recorrer a ou aproveitar; draw up significa elaborar um documento. A frase relaciona uso da experiência anterior e preparação da lista, sem cancelar inspeções ou retirar a proposta.', ['Inventa cancelamento e inverte a relação temporal.','Seleciona sentido literal de desenhar e atribui retirada ausente.','Não há adiamento até cópia.','Afirma adoção anterior à obtenção da informação usada na elaboração.']);
add(279,'Phrasal verbs','Phase out e gradualidade',`"The agency will phase out the paper form over six months, accepting both formats during the transition." Which description matches the plan?`,[
'The paper form will be discontinued gradually, with temporary coexistence of formats.',
'Paper submissions will be rejected immediately, before a transition begins.',
'The paper form will be introduced gradually as the electronic format is withdrawn.',
'Both formats will remain permanently required after the six-month period.',
'The agency will stop processing both formats while deciding whether to create a replacement.'
], 'Phase out exprime retirada gradual. Over six months e during the transition confirmam duração e coexistência temporária, não veto imediato ou manutenção permanente dos dois formatos.', ['Contradiz a aceitação de ambos na transição.','Inverte a direção da mudança, de retirada para introdução do papel.','A coexistência está limitada ao período de transição.','Não se relata paralisação dos dois formatos ou substituto ainda indefinido.']);
add(280,'Phrasal verbs','Take over e continuidade do objeto',`"A new unit took over the review from the original team. It inherited the files but did not automatically endorse the earlier conclusions." What changed through the takeover?`,[
'Responsibility for conducting the review changed, without necessarily adopting its earlier conclusions.',
'The findings became binding because inheriting the files confirmed their accuracy.',
'The review was cancelled and replaced with an unrelated set of files.',
'The original team kept conducting the review while the new unit approved its conclusions.',
'Ownership of the conclusions was transferred to the applicants who supplied the files.'
], 'Take over designa assumir uma atividade de quem a realizava. A continuidade dos arquivos é distinguida de endosso dos resultados; a troca de responsável não comprova exatidão.', ['A frase explicitamente afasta endosso automático.','O objeto review continua e seus arquivos são herdados.','A responsabilidade passa à nova unidade; não se descreve aprovação pela unidade enquanto a antiga continua.','Não há transferência a candidatos ou autores dos arquivos.']);
add(281,'Condicionais','Otherwise e condição implícita',`"Restore the saved copy before continuing; otherwise, the next calculation will use the incomplete file." What condition is implicit in "otherwise"?`,[
'If the saved copy is not restored before continuation.',
'If the saved copy has already been restored correctly.',
'Because the calculation has already been completed.',
'Although the incomplete file has been removed permanently.',
'After the next calculation proves that the saved copy is incomplete.'
], 'Otherwise retoma o não cumprimento da instrução prévia. A consequência anunciada, cálculo com arquivo incompleto, vale no cenário sem restauração anterior à continuação.', ['Inverte o cenário de não cumprimento para cumprimento.','Não é justificativa de cálculo já terminado.','Não há concessão sobre remoção definitiva.','Transforma consequência futura em prova prévia sobre a cópia.']);
add(282,'Condicionais','Condição presente e consequência passada',`The writer attributes yesterday’s extra check to an ongoing personal trait: "If the analyst were less cautious, she would not have requested the extra check yesterday." Which temporal relationship is expressed?`,[
'A hypothetical present trait is linked to a different outcome for a past action.',
'A hypothetical past trait is linked to an action scheduled for tomorrow.',
'The sentence confirms that the analyst became cautious after yesterday’s check.',
'A future request is made conditional on a trait the analyst will later acquire.',
'Both clauses describe completed past events without any hypothetical meaning.'
], 'A condicional mista usa were para traço presente hipoteticamente diferente e would not have requested para ação passada alternativa. O contexto fixa o traço como contínuo, não fato adquirido depois.', ['Inverte os marcos presente e passado e inventa amanhã.','Não se relata aquisição posterior do traço.','A consequência é de ontem, não futura.','As formas e o comando explicitam hipótese contrafactual.']);
add(283,'Condicionais','Unless otherwise e exceção documentada',`"Use the existing classification unless the review explicitly directs otherwise." The review discusses possible alternatives but gives no instruction to change classification. Which reading follows the rule?`,[
'Discussion of alternatives does not itself trigger the exception to using the existing classification.',
'Mentioning an alternative automatically requires replacing the existing classification.',
'The rule prohibits the review from ever directing a different classification.',
'The review must select whichever alternative is discussed last.',
'The absence of an explicit direction makes the existing classification inapplicable.'
], 'A exceção depende de orientação explícita, não mera discussão. Unless conserva a regra na falta dessa condição e ao mesmo tempo admite mudança se ela for formalmente dirigida.', ['Confunde cogitação com instrução que o texto exige.','A regra admite a exceção explicitamente.','Não existe critério de última alternativa mencionada.','Sem orientação diversa mantém-se a classificação existente.']);
add(284,'Condicionais','Were to com inversão e hipótese futura',`"Were the archive to close next month, the team would need another source." The writer is considering a hypothetical closure, not announcing it. Which paraphrase preserves that status?`,[
'If the archive were to close next month, another source would be needed.',
'The archive closed last month, so the team needed another source.',
'The archive will close next month, and another source has already been selected.',
'The archive remains open because the team found another source last month.',
'The team has been ordered to close the archive before selecting another source.'
], 'Were + sujeito + to-infinitive é inversão condicional, equivalente à oração com if. A hipótese de fechamento futuro não constitui anúncio, ordem ou relato de evento já ocorrido.', ['Troca hipótese futura por fato passado.','Converte possibilidade em anúncio e acrescenta fonte já escolhida.','Inventa causa para permanência e busca passada.','A construção não é ordem dirigida à equipe.']);
add(285,'Condicionais','Even if passado e resultado invariável',`"Even if the inspection had finished on Monday, release would still have been postponed because approval was missing." Which conclusion matches this past hypothetical?`,[
'Earlier completion of inspection would not have removed the separate obstacle of missing approval.',
'Completing the inspection on Monday would have guaranteed release without approval.',
'Approval was missing because the inspection was completed earlier than planned.',
'The inspection is scheduled for next Monday, when approval will become unnecessary.',
'The sentence establishes that inspection and approval were the same procedural step.'
], 'Even if introduz condição passada alternativa sem mudar a consequência, reforçada por still. Falta de aprovação é obstáculo distinto que persistiria mesmo com inspeção concluída antes.', ['Contradiz a persistência do adiamento.','Inverte causa e condição hipotética sem suporte.','Muda o passado contrafactual para agenda futura.','O argumento depende justamente da separação das etapas.']);
add(286,'Vocabulário contextual','Cognato e pertinência',`A bilingual editor is translating "relevant records" as "registros relevantes" in a review about a specific incident. The English sentence continues: "Include records bearing on this incident, even when they were created elsewhere." Which sense must the cognate preserve?`,[
'Pertinent to the incident under review, rather than necessarily created at its location.',
'Created recently, rather than pertinent to the subject of the review.',
'Legally decisive in proving the incident, regardless of what they contain.',
'Stored in the same building, rather than related to the incident itself.',
'Previously approved as accurate by every person who handled them.'
], 'O cognato relevante preserva pertinência, explicitada por bearing on this incident. O complemento admite documentos de outro local e não lhes atribui certeza, recência ou validação unânime.', ['Relevant não significa recente; a frase exige relação com o incidente.','Pertinência não equivale a força probatória decisiva.','O texto admite criação em outro local.','Não se exige aprovação unânime ou acurácia já certificada.']);
add(287,'Vocabulário contextual','Falso cognato sensible',`"The reviewer considered postponement a sensible response to the missing evidence." A Portuguese-speaking reader interprets "sensible" as "sensível" in the sense of emotionally affected. Which correction fits the sentence?`,[
'Here it means reasonable or prudent, not emotionally sensitive.',
'Here it means difficult to perceive, not capable of being postponed.',
'Here it means strictly compulsory, not open to any exercise of judgment.',
'Here it means dependent on touch, not dependent on documentary evidence.',
'Here it means already completed, not merely proposed for discussion.'
], 'Sensible é falso cognato frequente e significa sensato ou razoável nesse contexto. O objeto da avaliação é a adequação da resposta; não sensibilidade emocional, tato, obrigatoriedade ou tempo concluído.', ['Não se trata de percepção difícil ou possibilidade de adiamento.','Prudência não torna a resposta obrigatória por definição.','Seleciona um campo sensorial que não explica sensible response.','Não indica etapa temporal de execução.']);
add(288,'Vocabulário contextual','Antônimo de tentative no contexto',`"The classification remains tentative until the panel completes its review." Which replacement for "tentative" would most directly reverse the status expressed, while keeping a meaningful sentence?`,[
'definitive', 'provisional', 'preliminary', 'subject to revision', 'not yet settled'
], 'Tentative indica classificação provisória ou não definitiva. Definitive é o contraste de status; provisional, preliminary, subject to revision e not yet settled mantêm seu caráter aberto.', ['Provisional é próximo do sentido original, não seu contrário.','Preliminary também mantém caráter inicial ou não final.','Subject to revision preserva abertura à mudança.','Not yet settled explicita a ausência de definição final.']);
add(289,'Vocabulário contextual','Feasible e desirable',`"The option is feasible within the available budget, though the report does not recommend it over the alternatives." Which paraphrase preserves "feasible" without adding a preference?`,[
'The option can be carried out within the budget, without being presented as the preferred choice.',
'The option is the best choice because its costs are lower than every alternative.',
'The option has already been carried out and its expenditure has been approved.',
'The option is desirable even though the budget makes implementation impossible.',
'The option must be selected because feasibility removes the need to compare alternatives.'
], 'Feasible significa viável, passível de execução nas condições indicadas. Não garante melhor escolha, execução passada ou necessidade de selecioná-la; a ressalva recusa preferência já estabelecida.', ['Viabilidade não prova menor custo ou superioridade.','Can be carried out não significa execução ou aprovação passada.','Troca viabilidade afirmada por impossibilidade e acrescenta desejabilidade.','Viabilidade não elimina comparação nem impõe escolha.']);
add(290,'Vocabulário contextual','Falso cognato pretend',`"During the exercise, participants had to pretend that the usual database was unavailable." Which Portuguese rendering preserves the verb's meaning in this simulated situation?`,[
'Fingir ou agir como se o banco habitual estivesse indisponível.',
'Pretender tornar o banco habitual indisponível depois do exercício.',
'Comprovar que o banco habitual esteve indisponível antes do exercício.',
'Pedir autorização para usar o banco habitual fora do exercício.',
'Restaurar o acesso ao banco habitual antes de iniciar o exercício.'
], 'Pretend no cenário simulado significa fingir ou agir como se, não pretender no sentido de intenção futura. A indisponibilidade é assumida para o exercício, sem prova de falha real ou ordem de causá-la.', ['Confunde o falso cognato com intenção e transforma simulação em propósito de interromper.','Não se exige comprovar falha passada.','Não significa solicitar autorização de acesso.','Não descreve restauração técnica prévia.']);
add(291,'Discurso relatado','Deny doing e conteúdo da negativa',`"The officer denied having authorised the change." Which report preserves the speech act without treating the denial as independently verified?`,[
'The officer said that they had not authorised the change.',
'The investigation proved that the officer had not authorised the change.',
'The officer admitted authorising the change but regretted it.',
'The officer refused to authorise a change proposed for next week.',
'The officer confirmed that another named person had authorised the change.'
], 'Denied having authorised relata negativa de autorização anterior. A paráfrase conserva o conteúdo atribuído ao falante, sem converter a fala em prova, admissão ou decisão futura.', ['Acrescenta verificação independente ausente.','Admitted inverte o ato de negar.','Muda negativa de ato passado para recusa de pedido futuro.','A negativa não identifica outro responsável.']);
add(292,'Discurso relatado','Pergunta indireta com whether',`A supervisor asked, "Has the original file been altered?" Which indirect report keeps this as a yes-or-no question, with standard backshift and declarative order in the reported clause?`,[
'The supervisor asked whether the original file had been altered.',
'The supervisor asked whether had the original file been altered.',
'The supervisor stated that the original file had been altered.',
'The supervisor asked why the original file had been altered.',
'The supervisor asked whether the original file would be altered tomorrow.'
], 'Whether introduz pergunta indireta polar, com sujeito antes de had e present perfect recuado a past perfect. Stated vira afirmação; why pede motivo, e futuro muda a ocorrência perguntada.', ['Mantém inversão de pergunta direta dentro da subordinada.','Converte pergunta em declaração afirmativa.','Troca confirmação do fato por pergunta de razão que o pressupõe.','Muda alteração anterior para alteração futura.']);
add(293,'Sintaxe e ordem','Oração participial e agente compartilhado',`The analyst checked the figures and then signed the report. Which sentence uses an initial participial clause without incorrectly making the report the person who checked the figures?`,[
'Having checked the figures, the analyst signed the report.',
'Having checked the figures, the report was signed by the analyst.',
'Having been checked by the figures, the analyst signed the report.',
'Having signed the report, the analyst then began checking the figures.',
'Having checked the analyst, the figures were signed as the report.'
], 'O sujeito implícito de having checked é o sujeito da oração principal, the analyst. A primeira opção conserva agente e anterioridade; as outras criam modificador sem agente adequado ou alteram papéis e sequência.', ['O sujeito principal report não é agente capaz de conferir números; a construção fica pendente.','Torna os números agentes de uma verificação sobre a pessoa.','Inverte a ordem entre conferir e assinar.','Troca agentes e objetos por relação sem correspondência com os fatos.']);
add(294,'Coesão e organização textual','Encadeamento e natureza do desacordo',`Choose the sentence that best completes the argument: "The specialists agreed on the measurements but used the term 'validation' differently. ___. Clarifying definitions was therefore necessary before treating the disagreement as one about results."`,[
'The apparent dispute might concern terminology rather than the observations themselves.',
'The specialists had obtained different measurements under a definition they shared.',
'Clarifying the measurements would prove that the term had been used with the same meaning.',
'Agreement on the measurements established that their definitions were already identical.',
'The specialists disagreed because they had not yet collected observations.'
], 'A lacuna precisa ligar acordo nos dados, diferença de significado e necessidade de esclarecer termos. O argumento distingue desacordo terminológico de discordância sobre resultados, sem inventar medições distintas.', ['Contradiz acordo nas medidas e diferença de uso do termo.','Não decorre de esclarecer números que os sentidos usados tenham sido iguais.','Acordo numérico não elimina a divergência terminológica explicitada.','Os especialistas já têm medições sobre as quais concordam.']);
add(295,'Pronomes e referência','So did e did so',`"Unit A checked the source files, and so did Unit B. Unit C did so only after requesting the originals." What is shared across the three units?`,[
'Each checked the source files, while the timing condition is specifically attached to Unit C.',
'Each requested the originals before any source-file check could begin.',
'Unit A checked files, whereas so did means Unit B declined to check them.',
'Unit C requested the originals but did so states that no checking followed.',
'The source-file check was performed by one joint unit rather than by the three named units.'
], 'So did Unit B confirma a mesma ação afirmativa de A; did so retoma check the source files em C. Only after acrescenta uma condição temporal especificamente à terceira unidade.', ['Generaliza o pedido de originais às três unidades sem suporte.','So did não é negativa da ação anterior.','Did so retoma realização da checagem, não ausência dela.','O relato atribui a ação a cada unidade, sem fundi-las.']);
add(296,'Leitura e inferência','Critério prévio e justificação posterior',`"The panel explained its decision in detail, but the explanation relied on a criterion announced after submissions closed. The reviewer distinguished clarity of explanation from advance notice of the rules." Which issue remains despite the detailed explanation?`,[
'Whether applicants had the opportunity to know the criterion before making their submissions.',
'Whether the panel had provided any explanation at all after selecting a proposal.',
'Whether submissions had closed before the panel issued the original invitation.',
'Whether a detailed explanation necessarily contained fewer criteria than a brief one.',
'Whether the reviewer had rejected publication of rules before submissions were made.'
], 'O texto contrapõe explicação clara posterior e ciência prévia de critério divulgado tardiamente. O detalhe não resolve oportunidade de conhecê-lo antes da candidatura; não se formula juízo jurídico externo.', ['A explicação detalhada está afirmada, não ausente.','Não se informa cronologia do convite inicial.','Não há comparação do número de critérios por tamanho da explicação.','O revisor distingue ciência prévia, sem rejeitar divulgação antecipada.']);
add(297,'Leitura e inferência','Documento comprobatório e pergunta específica',`"The register shows that the package reached the office on Tuesday. The acknowledgment identifies no person who opened it. The inquiry asked who first examined the enclosed records." Which question does the register answer directly?`,[
'On which day the package reached the office identified in the register.',
'Who first examined the records inside the package.',
'Whether the first examination found the records complete.',
'Why the person who opened the package was absent from the acknowledgment.',
'Whether the enclosed records were created before the package was sent.'
], 'O registro responde à chegada na terça-feira, não à identidade de quem examinou ou ao conteúdo de sua análise. A pergunta da investigação e o alcance efetivo do documento são distintos.', ['O registro não identifica a pessoa que abriu ou examinou.','Não há resultado de avaliação da completude.','A ausência de nome não traz sua própria explicação.','Não se informam datas de produção dos registros internos.']);
add(298,'Leitura e inferência','Composição e mudança de média',`"Average response time fell. The report notes, however, that more of the new requests were routine cases requiring shorter handling, while complex cases took as long as before." Which conclusion is consistent with both observations?`,[
'A change in the mix of requests can accompany a lower average without faster handling of complex cases.',
'Every category of request was processed faster because the overall average fell.',
'Complex requests were excluded from the average because their handling time was unchanged.',
'Routine cases became more complex and thereby reduced the overall handling time.',
'The report established that the number of complex cases fell to zero.'
], 'A média pode cair com maior participação de casos de tratamento curto, mesmo sem melhora nos complexos. O texto não elimina os casos complexos nem afirma ganho uniforme em cada categoria.', ['Confunde média geral com mudança em cada grupo.','Tempo inalterado não implica exclusão do cálculo.','Rotina de menor duração não se tornou maior complexidade no relato.','Não há afirmação de desaparecimento dos casos complexos.']);
add(299,'Coesão e organização textual','Condição da recomendação e decisão',`"The report recommends extending the trial if the next review confirms acceptable performance. It does not recommend an extension before that review." Which summary keeps the recommendation's condition?`,[
'An extension is recommended subject to a favourable next review, rather than immediately.',
'An immediate extension is recommended so the next review can later justify it.',
'The next review has confirmed acceptable performance and the extension is already approved.',
'The report rejects an extension even if the next review finds performance acceptable.',
'The recommendation requires cancellation of the next review before the trial is extended.'
], 'If fixa condição futura para a recomendação; o segundo período afasta extensão anterior à revisão. Não se deve converter recomendação contingente em aprovação atual ou rejeição em qualquer cenário.', ['Inverte a precedência expressamente delimitada.','Transforma revisão futura em confirmação passada e acrescenta aprovação.','Nega o cenário em que a extensão é recomendada.','Cancelar a revisão impediria a condição prevista, não a cumpriria.']);
add(300,'Leitura e inferência','Síntese de informação e limites',`"The agency reduced the queue by reallocating staff. Complaints about access to the service did not fall, and the review will investigate whether shorter waiting time addressed the difficulties reported by users." Which synthesis preserves the whole passage?`,[
'The queue improved, but a separate user concern persisted and its relation to waiting time remains under investigation.',
'Fewer complaints proved that reallocating staff resolved users’ difficulties with accessing the service.',
'The queue grew because the agency shifted staff before investigating the complaints.',
'The review established that waiting time had no relationship to access difficulties.',
'The staff reallocation was withdrawn after the investigation found the queue reduction unreliable.'
], 'A síntese precisa manter melhora da fila, reclamações sem queda e investigação futura da relação entre demora e dificuldade de acesso. Não pode antecipar conclusão causal ou inventar retirada da medida.', ['As reclamações não diminuíram e não há solução comprovada.','A fila foi reduzida, não ampliada.','A relação é objeto de investigação ainda, não ausência estabelecida.','Não se relatam retirada ou resultado da investigação.']);

const expected=Array.from({length:50},(_,i)=>i+251);
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(n=>!rows.some(r=>r.n===n)))throw Error('Manifesto inválido');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='ingles').map(q=>[Number(q.id.replace('ingles-','')),q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Opções/razões inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{question:{...previous.get(r.n),area:r.area,topic:r.topic,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'ingles-ajustes-20261210-l6'},decision:'replace',rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const a=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>a.filter(x=>x===l).length);let run=1,max=1;for(let i=1;i<a.length;i++){run=a[i]===a[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=7&&n<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=['https://learnenglish.britishcouncil.org/free-resources/grammar/c1/inversion-conditionals','https://dictionary.cambridge.org/us/grammar/british-grammar/conditionals-if','https://dictionary.cambridge.org/uk/grammar/british-grammar/personal-pronouns','https://dictionary.cambridge.org/grammar/british-grammar/modal-verbs'];
fs.writeFileSync('dist/assets/ingles-ajustes-lote6.js','// Inglês: lote 6; numeração de origem 251–300, IDs preservados.\nexport const inglesAjustesLote6 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Ingles_Ajustes_Lote_6_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'61ab171',count:50,sourceNumbers:expected,method:'50 substituições completas, com textos independentes, resolução de escopo, interpretação contextual e gramática. Quatro razões específicas de descarte por item. As passagens são hipotéticas e originais. A organização final muda números de exibição e rótulos, preservando IDs, conteúdo e respostas dos lotes anteriores.',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
