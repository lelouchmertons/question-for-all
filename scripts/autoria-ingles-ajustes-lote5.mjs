import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {questionBank} from '../dist/assets/questions.js';
const rows=[];
const add=(n,area,topic,stem,options,explanation,reasons)=>rows.push({n,area,topic,stem,options,explanation,reasons});
// Passagens originais e hipotéticas; correta na posição zero antes do embaralhamento.
add(192,'Leitura e inferência','Atraso de registro e período de referência',`"The March bulletin included notifications entered late for events that had occurred in January. The unit therefore separated the date of entry from the date of occurrence before comparing monthly totals." Which comparison would fail to respect that distinction?`,[
'Treating every notification entered in March as an event that occurred in March.',
'Grouping events by occurrence date even when their notifications were entered later.',
'Identifying the January events among notifications added to the register in March.',
'Reporting delayed entries separately from events first occurring in March.',
'Explaining why the month of entry need not identify the month of occurrence.'
], 'O atraso torna mês de entrada e mês de ocorrência distintos. A opção incorreta para o comando atribui ocorrência de março a todas as entradas desse mês, incluindo eventos de janeiro; as demais preservam a separação.', ['Agrupar pela ocorrência mantém o critério temporal indicado.','Identificar entradas tardias é compatível com a separação.','Distingue registros atrasados de ocorrências novas.','Explicita corretamente a razão para não confundir os meses.']);
add(193,'Pronomes e referência','One of them e grupo antecedente',`"The two districts differed in population and reporting arrangements. One of them had recently changed its notification form; the other retained the existing form. The comparison of districts was adjusted accordingly." What does "one of them" identify?`,[
'One of the two districts, whose notification form had changed.',
'One of the analysts, who had replaced a personal notification form.',
'One of the forms, which had changed the reporting systems.',
'One of the notifications, which was retained in its original form.',
'One of the comparisons, whose system had been checked twice.'
], 'O par retomado por one... the other é o dos distritos, caracterizados pelo formulário usado. Its notification form descreve atributo do distrito; não se atribui mudança de formulário a analista ou notificação.', ['Analysts não é o par contrastado na sequência district versus district.','Forms são objetos alterados, não agentes com formulário próprio.','Uma notificação não possui sistema ou formulário distrital.','A comparação é resultado do trabalho, não membro do par inicial.']);
add(194,'Vocabulário contextual','Widespread e distribuição',`"The increase was concentrated in two neighbourhoods. The bulletin did not describe it as widespread, since records from the remaining neighbourhoods showed little change." In context, "widespread" would describe an increase that:`,[
'extended across a larger part of the area rather than remaining locally concentrated.',
'became more severe within the same two neighbourhoods without affecting other places.',
'was recorded later than expected because notification forms had changed.',
'lasted for a longer period in the same locations regardless of its geographical reach.',
'produced more detailed records without changing the number or location of events.'
], 'Widespread expressa disseminação espacial no contraste apresentado. A oposição é alcance amplo versus concentração em dois bairros, não gravidade, duração, atraso ou detalhe documental.', ['Confunde extensão geográfica com intensidade local.','O trecho não define o termo por atraso de entrada.','Duração e alcance espacial são dimensões distintas.','Detalhamento dos registros não define distribuição territorial.']);
add(195,'Coesão e organização textual','Yet e ressalva após convergência',`"The notification series and the admission series both rose. Yet they covered different populations, so the authors cautioned against comparing their percentage increases directly." What is the function of the second sentence?`,[
'It qualifies how the two increases may be compared without denying that both occurred.',
'It withdraws the first sentence by stating that neither series actually rose.',
'It explains why the same percentage increase must appear in both series.',
'It states that admissions caused the notification increase in the population studied.',
'It replaces a comparison of populations with a comparison of identical percentage changes.'
], 'Yet introduz ressalva de comparabilidade: crescimento nas duas séries não garante bases populacionais equivalentes. A limitação não retira os aumentos nem estabelece causalidade entre indicadores.', ['A ressalva não nega os dois aumentos.','Populações distintas não obrigam igualdade de percentuais.','Não se informa direção causal entre internação e notificação.','O texto desaconselha comparação direta e não afirma igualdade de mudanças.']);
add(196,'Leitura e inferência','Escopo de instrução em aviso',`"The recall notice applies to units bearing batch codes K41 or K42. Other units of the same model are not included in this notice. Consumers are instructed to check the code before arranging a return." Which action follows the scope given?`,[
'Check the batch code rather than treating every unit of the model as covered by this notice.',
'Return every unit of the model because the two codes identify the whole product range.',
'Treat a unit with a missing code as confirmed to be outside the notice.',
'Conclude that an excluded batch has been separately certified as free of defects.',
'Arrange a return on the basis of the model name without checking the batch code.'
], 'A inclusão depende de K41 ou K42, não apenas do modelo. O aviso não determina status de código ilegível ou certifica ausência de defeito em lotes não incluídos.', ['O texto exclui outras unidades do mesmo modelo desse aviso.','Código ausente não permite estabelecer sua categoria no aviso.','Fora do aviso não equivale a certificação positiva de ausência de defeito.','Ignora a instrução expressa de conferir o lote.']);
add(197,'Vocabulário contextual','Reassure e reconhecer incerteza',`"The spokesperson sought to reassure customers by explaining the checks under way, while acknowledging that the investigation had not yet identified the cause." Which description matches this communication?`,[
'It aimed to reduce concern through information about ongoing work without announcing a cause already established.',
'It assured customers that the cause had been identified and that further checks were unnecessary.',
'It withdrew information about ongoing checks because reassurance required avoiding any mention of uncertainty.',
'It treated customers’ concern as proof of the cause being investigated.',
'It announced completion of the investigation but postponed publication of its confirmed cause.'
], 'Reassure é procurar tranquilizar. A combinação com acknowledging conserva a incerteza causal e indica ações em curso, sem garantia de causa estabelecida ou investigação concluída.', ['A causa ainda não foi identificada e os exames continuam.','O texto diz que o trabalho foi explicado e a incerteza reconhecida.','Preocupação não é apresentada como evidência de causa.','O processo ainda não foi concluído no relato.']);
add(198,'Sintaxe e reescrita','Atribuição de relato e fato confirmado',`Original: "The notice states that customers have reported unusual odours." Which rewrite preserves the distinction between reporting an observation and confirming its cause?`,[
'According to the notice, customers have described unusual odours.',
'The notice confirms that a product defect caused the odours described by customers.',
'Customers have confirmed the technical explanation that the notice gives for the odours.',
'The notice identifies which ingredient produced every odour reported by customers.',
'The notice establishes that the reported odours were unrelated to the product.'
], 'States that... have reported atribui aos clientes relatos de observação. A paráfrase conserva fonte e conteúdo sem acrescentar confirmação técnica, causa ou exclusão do produto.', ['Acrescenta defeito e causalidade comprovada.','Introduz explicação técnica não apresentada.','Não há ingrediente identificado ou atribuição de todas as ocorrências.','Também adiciona conclusão causal, agora de ausência de relação.']);
add(199,'Conectores e coesão','Whether... or e alternativas',`"The advice will be updated whether the investigation confirms the suspected cause or identifies a different one. The update will explain the finding in either case." What remains the same across the alternatives?`,[
'An explanatory update is planned under either possible investigative finding.',
'The suspected cause will be reported as confirmed under either finding.',
'The current advice will remain unchanged if a different cause is identified.',
'A different cause must be excluded before an update can be issued.',
'The investigation will stop once the update has repeated the initial suspicion.'
], 'Whether... or torna a atualização independente de qual das duas causas seja encontrada. O que permanece é comunicar o resultado, não confirmar sempre a suspeita inicial.', ['Atualizar em ambos os casos não significa confirmar a mesma hipótese.','O texto prevê atualização também se outra causa for identificada.','Identificar outra causa é uma alternativa incluída, não impedimento.','Não se define parada da investigação por repetição da suspeita.']);
add(200,'Leitura e inferência','Risco individual e informação insuficiente',`"The notice described the circumstances in the reports received. It did not estimate the probability of an outcome for a particular user, because exposure details were missing from many reports." Which missing information is linked to that limit?`,[
'Details needed to connect the reported circumstances with an individual user’s exposure.',
'Evidence that no user had ever encountered the circumstances described.',
'The publication date of earlier notices that had already assigned individual probabilities.',
'A list proving that every report concerned the same level of exposure.',
'Confirmation that the absence of details itself established a low individual probability.'
], 'Because explica a limitação pela falta de dados de exposição. A ausência não é prova de risco baixo, exposição igual ou inexistência de eventos; apenas impede estimativa individual no relato.', ['Não se nega que usuários tenham encontrado as circunstâncias.','Não há probabilidades anteriores ou datas apontadas como informação faltante.','A homogeneidade de exposição não foi estabelecida.','Falta de dados não determina o valor da probabilidade.']);
add(201,'Artigos e referência','Introdução e retomada de referente',`A single reviewer, not otherwise identifiable to the reader, is introduced for the first time. The second mention must refer back to that person: "___ reviewer examined the file. ___ reviewer then requested a second copy." Which pair marks that progression?`,[
'A / The', 'The / A', 'A / A', 'An / The', 'The / An'
], 'A introduz referente singular contável ainda não identificado; the faz a retomada definida da mesma pessoa. A reviewer começa por som consonantal, portanto an não serve nessa posição.', ['Começa definido sem antecedente e passa a uma referência indefinida.','O segundo a não marca explicitamente a retomada da mesma pessoa pedida.','An não antecede o som consonantal de reviewer.','An é inadequado e a progressão definida-indefinida não cumpre o comando.']);
add(202,'Artigos e referência','Indefinido e identidade não estabelecida',`"An auditor contacted the laboratory, but the note does not say whether this was the auditor appointed to the case." What does the initial indefinite article allow the writer to do?`,[
'Introduce a member of the auditor category without identifying that person as the appointed auditor.',
'Identify the person as the appointed auditor through the article alone.',
'State that several auditors jointly contacted the laboratory.',
'Exclude the possibility that the person was the auditor appointed to the case.',
'Show that the same auditor had already been introduced earlier in this note.'
], 'An auditor introduz um indivíduo da categoria sem identificação definida pelo artigo. A ressalva mantém aberta sua correspondência com o designado, sem afirmá-la ou excluí-la.', ['O artigo indefinido não estabelece essa identidade.','An auditor é singular, não um grupo de pessoas.','Falta de identificação não exclui que seja o designado.','Não há retomada anterior estabelecida pelo artigo indefinido.']);
add(203,'Artigos e referência','Referência específica e substantivo de massa',`An inspection log has already identified one set of equipment stored in Room B. Which sentence refers back to that specific equipment while treating "equipment" as an uncountable noun in standard English?`,[
'The equipment in Room B has been inspected.',
'An equipment in Room B has been inspected.',
'The equipments in Room B have been inspected.',
'A set of equipment in another room has been inspected.',
'The equipment in Room B have been inspected.'
], 'Equipment é normalmente não contável e pede concordância singular. The mais a localização retoma o conjunto específico previamente identificado; não se usam an equipment ou equipments nesse recorte.', ['Não se usa an diretamente com equipment de massa.','Equipments não é o plural padrão do substantivo nesse uso.','Muda o referente para conjunto em outra sala.','Have não concorda com o núcleo singular equipment.']);
add(204,'Artigos e referência','A/an e som inicial',`Complete the description using standard articles before the pronounced words: "The study was coordinated by ___ European university and reviewed by ___ independent assessor."`,[
'a / an', 'an / an', 'a / a', 'an / a', 'the / a'
], 'European começa pelo som consonantal /j/, como university, e exige a; independent começa por vogal e exige an. A escolha entre a e an segue som, não apenas a primeira letra escrita.', ['European exige a, apesar de começar por letra de vogal.','Independent exige an nesse emprego indefinido.','As duas escolhas de a/an estão invertidas.','A segunda posição é a incorreta antes de independent; the não repara isso.']);
add(205,'Artigos e referência','Informação genérica e informação delimitada',`Compare I. "Information improves decisions when it is reliable." II. "The information supplied with this application is incomplete." How does the article in II affect reference?`,[
'It identifies a particular body of information, whereas I makes a general statement about information.',
'It turns information into a countable singular object that must have a plural form in I.',
'It implies that the information in II is reliable because a definite article precedes it.',
'It indicates that II concerns every possible source of information, while I concerns one application.',
'It changes the time of the statement from a general present in I to a completed past in II.'
], 'The com supplied with this application delimita informação específica. A ausência de artigo em I permite leitura genérica de substantivo de massa, sem implicar confiabilidade, contabilidade ou tempo passado.', ['Artigo definido não torna o substantivo contável.','Definitude não prova confiabilidade; II ainda afirma incompletude.','Inverte a referência geral e a delimitada.','Artigos não efetuam mudança de tempo verbal.']);
add(206,'Quantificação e substantivos','Few e a few: orientação do enunciado',`Compare I. "Few records survived, so reconstruction was difficult." II. "A few records survived, allowing part of the sequence to be recovered." Which distinction is supported by the contexts?`,[
'I emphasises scarcity as a limitation; II emphasises the existence of some usable records.',
'I means that no records survived; II means that a large proportion survived.',
'I concerns uncountable material; II changes records into a countable noun.',
'I states that records were reconstructed; II states that no recovery was possible.',
'I and II give exact numerical totals that differ by one record.'
], 'Few tem orientação negativa de escassez; a few tem orientação positiva de existência de alguns. Os contextos confirmam limitação versus recuperação parcial, sem fixar quantidade ou proporção exatas.', ['Few não equivale a zero e a few não implica grande proporção.','Records permanece contável plural nas duas frases.','Inverte as consequências expressas.','Os quantificadores não determinam totais exatos ou diferença de uma unidade.']);
add(207,'Quantificação e substantivos','Little e a little com evidência',`"There was little evidence for the first account, but a little evidence for the alternative, enough to justify a targeted check." Which interpretation best preserves the contrast?`,[
'Support for the first account was scarce; some support for the alternative was sufficient for a further limited check.',
'The first account had a large evidence base, whereas the alternative had no evidence at all.',
'Both accounts were proved because little and a little express the same positive conclusion.',
'The alternative was disproved because a little evidence is necessarily less than none.',
'The first account was confirmed before the alternative was checked because little indicates earlier timing.'
], 'Little realça escassez; a little realça algum apoio, aqui explicitamente bastante para checagem dirigida. Isso não equivale a confirmação das hipóteses ou ordenação temporal dos fatos.', ['Inverte os sentidos e transforma a little em ausência.','Existência de apoio para verificar não é prova conclusiva.','A little indica quantidade positiva, não inferior a zero.','Little é quantificador, não marcador de anterioridade.']);
add(208,'Quantificação e substantivos','Much/many e partes contáveis',`Complete using standard countability: "There was too ___ equipment for the available space, although only three ___ of it needed replacement."`,[
'much / pieces', 'many / pieces', 'much / equipments', 'many / equipment', 'few / pieces'
], 'Equipment é não contável, quantificado por much. Para contar unidades usa-se pieces of equipment; o partitivo permanece possível quando of it retoma equipment. Three pede pieces no plural.', ['Many quantifica substantivos contáveis plurais, não equipment de massa.','Equipments não é a unidade de contagem padrão nesse uso.','As duas posições deixam de respeitar a construção partitiva exigida.','Too few equipment é incompatível com o substantivo e com a forma quantificadora.']);
add(209,'Quantificação e substantivos','No fewer than e limite inclusivo',`"No fewer than eighteen records were missing from the file." Which paraphrase preserves the numerical limit without adding an exact total?`,[
'At least eighteen records were missing.',
'At most eighteen records were missing.',
'Exactly eighteen records were missing.',
'Fewer than eighteen records were missing.',
'Eighteen more records were missing than in the previous file.'
], 'No fewer than fixa limite inferior inclusivo, equivalente a at least. A expressão admite dezoito ou mais, sem declarar total exato ou comparação com outro arquivo.', ['At most estabelece teto, não piso.','Exactly exclui quantidades superiores admitidas pelo original.','Fewer than estabelece quantidade inferior à mínima informada.','O original não compara o número com outro arquivo.']);
add(210,'Quantificação e substantivos','Advice e número de recomendações',`An editor wants to retain two distinct recommendations without using "advice" as a countable noun. Which sentence does that in standard English?`,[
'The team received two pieces of advice, each addressing a different stage.',
'The team received two advices, each addressing a different stage.',
'The team received an advice addressing both stages as a single recommendation.',
'The team received much advice, which establishes exactly two distinct recommendations.',
'The team received two pieces of advice, both addressing the same stage instead.'
], 'Advice é não contável; pieces permite contar recomendações. Two e each addressing a different stage conservam a distinção contextual. Much não fixa número exato, e a última frase altera o alvo das recomendações.', ['Advices não é o plural padrão na acepção de orientação.','An advice viola o recorte não contável e troca duas recomendações por uma.','Much não estabelece quantidade exatamente igual a dois.','A construção nominal é válida, mas a frase muda estágios distintos para o mesmo estágio.']);
add(211,'Orações relativas','Pontuação e seleção de subconjunto',`The instruction concerns only the subset of reports that contain personal identifiers; other reports may be published. Which sentence most clearly preserves that restriction without adding that every report contains identifiers?`,[
'Reports that contain personal identifiers must be reviewed before publication.',
'Reports, which contain personal identifiers, must be reviewed before publication.',
'Reports must be reviewed because every report contains personal identifiers.',
'Reports that do not contain personal identifiers must be withheld from publication.',
'Reports must contain personal identifiers before they can be reviewed for publication.'
], 'A relativa restritiva sem vírgulas seleciona o subconjunto com identificadores. A explicativa com vírgulas comenta os relatórios como conjunto já referido; outras opções universalizam ou invertem a condição.', ['A oração explicativa apresenta o atributo como comentário sobre o conjunto referido.','Afirma presença em todos os relatórios, afastada pelo comando.','Desloca restrição para os relatórios sem identificadores.','Transforma atributo que aciona revisão em requisito para que revisão seja possível.']);
add(212,'Orações relativas','Preposição anteposta e whom',`Use a formal relative clause with the preposition kept immediately before the relative pronoun: "The officer ___ the complaint was addressed requested clarification."`,[
'to whom', 'to who', 'to which', 'whom to', 'whose'
], 'Com preposição imediatamente anteposta e antecedente humano, a construção formal é to whom. A oração equivale a the complaint was addressed to the officer, sem confundir papel de destinatário e posse.', ['Who não é a forma formal padrão diretamente após essa preposição.','Which não retoma a pessoa indicada por officer nesse uso.','Não mantém a ordem de preposição imediatamente anterior ao relativo.','Whose marca posse e deixa faltar a relação de destinatário expressa por to.']);
add(213,'Orações relativas','Where e função locativa',`The second clause must say that the tests took place in the laboratory: "The laboratory ___ the tests were conducted has moved to another building." Which completion supplies that locative relation without repeating a pronoun inside the clause?`,[
'where', 'which', 'whose', 'where they', 'that in'
], 'Where equivale a in which e introduz o local de realização. A subordinada já tem sujeito the tests; adding they duplica esse papel. Which sozinho não fornece a preposição locativa nessa estrutura.', ['Which sozinho não supre in para o local em que ocorreram testes.','Whose pede relação possessiva e não completa essa estrutura.','They duplica o sujeito já expresso por the tests.','That in não constitui a ordem de uma relativa locativa padrão.']);
add(214,'Orações relativas','Comentário sobre uma oração inteira',`"The archive closed before the team arrived, which delayed the review." In the most natural reading, the relative clause comments on:`,[
'the fact that the archive closed before the team’s arrival.',
'the team’s arrival as the event that closed the archive.',
'the review as the cause of the archive’s earlier closure.',
'a previously named building called the Review.',
'the team as the group that deliberately caused a delay.'
], 'Which pode retomar o fato expresso pela oração anterior como um todo. O fechamento anterior à chegada provoca atraso no relato; não se atribui intenção à equipe nem se inverte a causalidade.', ['A chegada não é apresentada como causa do fechamento.','A revisão é o que atrasa, não a causa do fechamento.','Não há nome próprio de edifício nesse uso.','Não se declara propósito deliberado de atrasar.']);
add(215,'Orações relativas','Whose com antecedente não humano',`Combine the facts into a relative clause: "The dataset's source could not be verified. The dataset was excluded." Which sentence preserves the relationship between the source and the excluded dataset?`,[
'The dataset whose source could not be verified was excluded.',
'The dataset which source could not be verified was excluded.',
'The source whose dataset could be verified was excluded.',
'The dataset was excluded because its source had been verified.',
'The dataset whose source could not be verified excluded the review.'
], 'Whose expressa posse ou relação equivalente também com antecedente não humano em uso formal. A construção preserva fonte não verificável e dataset paciente da exclusão, sem alterar a negativa.', ['Which sozinho não forma o determinante possessivo antes de source.','Troca o excluído e transforma impossibilidade de verificar em possibilidade.','Afirma verificação positiva, contrariando o primeiro fato.','Converte dataset de paciente em agente e inventa objeto da exclusão.']);
add(216,'Infinitivo e gerúndio','Remember e ação anterior',`"The technician remembered locking the cabinet, but the log contained no entry confirming when it happened." What does "remembered locking" report?`,[
'A recollection of performing the locking action, without documentary confirmation of its timing.',
'A reminder to lock the cabinet later, before making an entry in the log.',
'An intention to lock the cabinet that the technician had not yet acted on.',
'Documentary proof that the cabinet had been locked at the time recorded in the log.',
'A failure to recall whether locking the cabinet was part of the assigned duties.'
], 'Remember + gerúndio se refere à memória de ação anterior. A recordação pessoal não fornece a confirmação documental de horário que o próprio texto informa ausente.', ['A construção de lembrar de cumprir tarefa futura seria remember to lock.','Não expressa mera intenção ainda pendente.','O log não confirma o horário; lembrança não é prova documental.','A frase afirma lembrança da ação, não dúvida sobre as atribuições.']);
add(217,'Infinitivo e gerúndio','Stop to e stop doing',`Compare I. "The inspector stopped to examine the seal." II. "The inspector stopped examining the seal." Which distinction follows from the verb patterns?`,[
'I describes a pause in another activity in order to examine; II describes ending the examination activity.',
'I describes ending the examination; II describes a pause before beginning the examination.',
'Both describe completion of the examination followed by a new examination of the same seal.',
'Both establish that the seal could not be examined because the inspector was interrupted.',
'I states that the seal was intact; II states that the examination found it broken.'
], 'Stop + to-infinitive introduz a finalidade de uma pausa; stop + gerúndio identifica a atividade interrompida ou encerrada. Nenhuma forma informa resultado do exame ou estado do lacre.', ['Inverte os sentidos das duas construções.','Não se afirma segunda inspeção nem conclusão bem-sucedida.','I introduz a realização do exame como finalidade, não sua impossibilidade.','O estado do lacre não decorre da escolha de infinitivo ou gerúndio.']);
add(218,'Infinitivo e gerúndio','Try doing e estratégia experimental',`"The technician tried restarting the application before seeking further assistance. The note does not say whether this solved the fault." Which reading fits "tried restarting"?`,[
'Restarting was attempted as a possible way of dealing with the fault, without a reported successful outcome.',
'The technician decided that restarting was impossible and therefore did not attempt it.',
'The note confirms that the fault was solved before the technician sought assistance.',
'Restarting was prescribed as a mandatory task unrelated to the fault being investigated.',
'The technician had already received further assistance before attempting to restart.'
], 'Try + gerúndio apresenta ação como estratégia a experimentar. O relato informa tentativa de reinício antes de procurar ajuda e deixa o resultado aberto, sem dever obrigatório ou sucesso garantido.', ['Contradiz a tentativa narrada.','A nota explicitamente não informa resolução.','A construção não expressa imposição de tarefa desligada da falha.','Inverte a ordem fixada por before.']);
add(219,'Infinitivo e gerúndio','Regret doing e regret to inform',`Compare I. "We regret disclosing the draft." II. "We regret to inform you that the draft was disclosed." What is the principal difference?`,[
'I expresses regret about an earlier disclosure; II introduces an unwelcome piece of information being communicated.',
'I announces an intended future disclosure; II denies that disclosure occurred.',
'I regrets receiving a draft; II regrets refusing to send a draft.',
'Both promise that the draft will remain undisclosed until permission is obtained.',
'Both state that the person addressed personally disclosed the draft.'
], 'Regret + gerúndio olha para ação já praticada; regret to inform é fórmula para comunicar notícia lamentável. II não necessariamente atribui a divulgação a we ou ao destinatário.', ['I refere-se à divulgação lamentada e II afirma, não nega, sua ocorrência.','Muda ações e objetos que não aparecem nas frases.','Nenhuma frase promete sigilo futuro.','A identidade de quem divulgou não é atribuída ao destinatário.']);
add(220,'Infinitivo e gerúndio','To preposicional e voz passiva',`Participants objected to the agency recording their interviews without permission. Choose the completion that makes participants the subjects undergoing the recording: "Participants objected to ___ without permission."`,[
'being recorded by the agency', 'be recorded by the agency', 'have recorded the agency', 'recording themselves for the agency', 'having recorded the agency'
], 'To em object to é preposição, seguida por forma em -ing. Being recorded é gerúndio passivo e conserva os participantes como pacientes da gravação, sem transformá-los nos agentes.', ['Be recorded não é a forma exigida após to preposicional.','Have recorded não é gerúndio e sugere agência dos participantes.','Recording themselves transforma os participantes em quem grava.','Inverte quem grava e quem é gravado.']);
add(224,'Concordância e quantificação','Neither e escopo de both',`"Neither proposal meets both requirements, although each meets one of them." Which conclusion preserves the quantifier scope?`,[
'Each proposal falls short of meeting the two requirements together.',
'Each proposal fails to meet either requirement at all.',
'One proposal meets the two requirements and the other meets one.',
'Both proposals meet both requirements when assessed separately.',
'The sentence establishes that each proposal meets a different requirement from the other.'
], 'Neither nega que alguma proposta satisfaça os dois requisitos conjuntamente. Each meets one impede leitura de fracasso em todos; não se especifica se o requisito atendido é igual ou diferente entre propostas.', ['Contradiz each meets one.','Contradiz neither proposal meets both.','Também contradiz a negativa de atendimento conjunto.','O texto não identifica qual requisito cada proposta atende.']);
add(226,'Adjetivos e advérbios','Hard e hardly',`"The team worked hard on the revision, but the final score hardly changed." Which paraphrase preserves the two uses?`,[
'The team put substantial effort into the revision, yet the final score changed very little.',
'The team did little work, and the final score changed substantially.',
'The team found the revision difficult, so the final score improved by a large amount.',
'The team’s effort was low, although its final score remained unusually high.',
'The final score changed only after the team stopped working on the revision.'
], 'Work hard significa trabalhar com empenho; hardly changed significa quase não mudou. Hardly não é o advérbio de hard com o mesmo sentido, nem o trecho fornece sequência causal após parar.', ['Inverte o empenho e a magnitude da mudança.','Confunde esforço com dificuldade e inventa grande melhora causal.','O esforço é substancial; o nível absoluto da nota não é informado.','Não se relata parada como marco temporal da mudança.']);
add(227,'Adjetivos e advérbios','Escopo de nearly',`Compare I. "Nearly all applications were reviewed." II. "All applications were nearly reviewed." Which statement captures the ordinary scope difference?`,[
'I concerns the proportion reviewed; II places every application close to, but short of, being reviewed.',
'I and II both state that every review was completed, with no difference in scope.',
'I concerns reviews completed slowly; II concerns reviews completed quickly.',
'I says the applications were incomplete; II says the reviewers lacked qualifications.',
'I states that none was reviewed; II states that almost every review was complete.'
], 'Em I, nearly modifica all e reduz a totalidade do conjunto concluído. Em II, modifica reviewed e situa cada item aquém da realização do exame na leitura comum, sem afirmar conclusão.', ['Apaga a diferença de posição e afirma totalidade concluída não expressa.','Nearly não é marcador de velocidade nessas construções.','Não descreve completude dos pedidos ou qualificação profissional.','Inverte os alcances e converte quase todos em nenhum.']);
add(228,'Adjetivos e advérbios','Likely e construção de probabilidade',`Complete both positions in standard written English: "The revised protocol is ___ likely to detect small deviations, but its practical value has not yet been ___ assessed."`,[
'highly / fully', 'high / fully', 'highly / full', 'high / full', 'height / fullness'
], 'Likely é modificado por highly; assessed recebe o advérbio fully. As posições exigem modificação de adjetivo e de particípio verbal, não adjetivos high/full ou substantivos height/fullness.', ['High não modifica likely nessa construção padrão.','Full não é o advérbio requerido para assessed.','Usa adjetivos nas duas posições de modificação adverbial.','Height e fullness são substantivos e não preenchem essas funções.']);
add(229,'Adjetivos e advérbios','Late e lately',`"The contractor has lately submitted several reports late." Which paraphrase preserves the temporal contribution of both "lately" and "late"?`,[
'Recently, several reports from the contractor have arrived after their deadlines.',
'The contractor submitted reports after deadlines long ago but has not done so recently.',
'The contractor’s most recent report arrived earlier than the reports submitted before it.',
'The contractor expects to submit several reports soon, before their deadlines.',
'The contractor submitted all reports on time, but the reviewers read them later.'
], 'Lately significa recentemente; late modifica submitted com sentido de atraso. A frase descreve submissões recentes tardias, não relatos antigos, previsão futura ou atraso apenas da leitura.', ['Nega a referência recente de lately.','Confunde late com comparação de anterioridade.','Muda passado recente para intenção futura e atraso para antecedência.','O atraso é de submissão, não de leitura pelo revisor.']);
add(230,'Adjetivos e advérbios','Partially e escopo da verificação',`The intended claim is that verification was incomplete, not that a fully verified set contained incomplete records. Which sentence expresses the intended scope?`,[
'The records were partially verified.',
'The partial records were fully verified.',
'The records were verified to be incomplete.',
'The verification established that every record was partial.',
'The verified records were divided into parts after checking.'
], 'Partially modifica verified e limita extensão da verificação. Partial records ou verified to be incomplete deslocam a incompletude para os próprios registros, mudando o objeto da afirmação.', ['Afirma verificação completa de registros parciais, interpretação afastada.','A incompletude passa a ser resultado do exame sobre os registros.','Também atribui parcialidade a cada registro, não à verificação.','Introduz divisão física ou lógica posterior, não verificação incompleta.']);
add(231,'Conectores e coesão','Although e even if',`Compare I. "Although the figures are provisional, the report will be released." II. "Even if the figures are provisional, the report will be released." Which distinction is justified?`,[
'I presents provisional status as a fact; II allows that status as a possibility that will not prevent release.',
'I treats provisional status as hypothetical; II establishes it as an already verified fact.',
'I says provisional status prevents release; II says it is the purpose of release.',
'Both state that release has already occurred because the figures were provisional.',
'Both state that the figures must become final before release can occur.'
], 'Although introduz concessão factual; even if inclui condição hipotética sem alterar a consequência. Ambas permitem liberação, mas não assumem o mesmo compromisso com a provisoriedade dos números.', ['Inverte factualidade e hipótese.','Nenhuma construção torna a provisoriedade impedimento ou finalidade.','Will be released não é liberação passada realizada.','Contraria a liberação apesar da provisoriedade factual ou possível.']);
add(232,'Conectores e coesão','Therefore e premissa implícita',`"The form lacked a signature. Therefore, it was returned for completion." Which unstated assumption most directly connects the stated reason to the action?`,[
'A signature was required for the form to be treated as complete.',
'Returning a form establishes that its other contents are false.',
'The person who submitted the form was not entitled to sign it.',
'A returned form can never be completed and resubmitted.',
'The signature was removed by the receiving office after submission.'
], 'A consequência de devolver para completar liga-se à premissa de que assinatura integra a completude exigida. Não se presume falsidade dos demais campos, incapacidade de assinar ou remoção pelo órgão.', ['Incompletude não estabelece falsidade de conteúdo.','Falta de assinatura não prova falta de legitimidade para assiná-lo.','Returned for completion pressupõe possibilidade de completar, sem vedação absoluta de reenvio.','Não há informação sobre retirada posterior da assinatura.']);
add(233,'Conectores e coesão','Since causal e since temporal',`Compare I. "Since the records are incomplete, the estimate is provisional." II. "The records have been stored here since the archive opened." How is "since" used?`,[
'It introduces a reason in I and a starting point in time in II.',
'It introduces a starting point in I and a reason in II.',
'It introduces a contrast in I and an exception in II.',
'It introduces a future condition in both sentences.',
'It introduces a completed past duration in I and a purpose in II.'
], 'Em I, since equivale a because e fundamenta a provisoriedade. Em II, acompanha present perfect e localiza início da guarda na abertura do arquivo. O mesmo conector desempenha funções distintas.', ['Inverte os dois usos contextuais.','Não são contraste e exceção.','Nenhum enunciado apresenta condição futura.','O primeiro é causal e o segundo temporal, não final.']);
add(234,'Conectores e coesão','Nevertheless e evidência contrária à expectativa',`"The source records were accurate. Nevertheless, the summary was misleading because it combined categories with different definitions." What is the force of "Nevertheless"?`,[
'Accurate source data did not prevent a misleading summary when categories were combined improperly.',
'The summary was misleading because the source records were shown to be inaccurate.',
'The accuracy of source records was established by the misleading summary itself.',
'Combining categories made the source records accurate and the summary reliable.',
'The summary would have been misleading even if no categories had been combined.'
], 'Nevertheless contrasta qualidade da fonte e problema na síntese. A causa apontada para a síntese enganosa é combinação de categorias definidas de modo diverso, não inexatidão dos dados de origem.', ['Nega a acurácia afirmada no primeiro período.','Inverte a base probatória e cria validação pela síntese.','Converte o procedimento problemático em garantia de acurácia e confiabilidade.','Introduz contrafactual não demonstrado; o texto indica a combinação como causa.']);
add(235,'Coesão e organização textual','In addition e passo argumentativo',`"The team checked whether totals matched the entries. In addition, it examined whether the entries belonged to the stated reporting period." What does the second check add?`,[
'A check of temporal classification beyond the arithmetic consistency already examined.',
'A repetition of the same arithmetic check using the same totals and no new criterion.',
'A correction of the first check because the totals had already been found incorrect.',
'A reason to stop comparing totals with the entries in the final report.',
'A replacement of recorded entries with estimated totals from another period.'
], 'In addition acrescenta outro critério: pertencimento ao período, além da soma correta. Não informa erro já constatado, substituição de entradas ou abandono da primeira checagem.', ['O segundo critério é temporal, não repetição aritmética.','Não se relatou resultado negativo da primeira etapa.','Adição não equivale a cancelar a conferência anterior.','Não há troca de registros por estimativas.']);
add(236,'Voz e foco informacional','Passiva com modal e perfect',`"The samples should have been stored separately, but the log shows they were placed together." Which statement captures the relation between the passive construction and the log?`,[
'Separate storage is presented as the expected past practice, and the log indicates a departure from it.',
'Separate storage is confirmed as having occurred, while the log records a later combination.',
'The sentence gives permission to combine samples because separate storage remains optional.',
'The samples will be stored separately once the log has been updated.',
'The construction states that storing separately was impossible in the past.'
], 'Should have been stored é avaliação normativa ou expectativa de ação passada; o contraste com placed together mostra descumprimento dessa expectativa. Não é relato positivo da armazenagem ideal.', ['Converte a prática esperada em fato realizado sem suporte.','O contraste não concede permissão para juntar.','Muda avaliação passada para plano futuro.','Should have não expressa impossibilidade de realização.']);
add(237,'Voz e foco informacional','Passiva e aspecto progressivo',`A committee is carrying out a policy review. Its update reads: "The policy is being reviewed this week. Its revised version has not yet been adopted." Which active sentence describes the same ongoing work without claiming completion?`,[
'The committee is reviewing the policy this week.',
'The committee has completed its review of the policy this week.',
'The policy is reviewing the committee this week.',
'The committee will begin the review only after the revised policy has been adopted.',
'The committee reviewed and adopted the revised policy before this week.'
], 'Is being reviewed indica passiva progressiva em curso e corresponde a is reviewing na ativa. O contexto identifica o comitê como responsável pela revisão; a mudança de voz conserva esse agente e não afirma conclusão.', ['Acrescenta conclusão não afirmada.','Inverte agente e paciente da revisão.','Impõe início posterior à adoção, não atividade atual.','Muda tempo e afirma adoção expressamente ainda não ocorrida.']);
add(238,'Voz e foco informacional','Futuro perfeito passivo e referência',`The writer expects the checks to be finished by Friday, with the files remaining the grammatical subject. Which sentence uses the future perfect passive to express that?`,[
'The files will have been checked by Friday.',
'The files will have checked the reviewers by Friday.',
'The files will be checking the reviewers on Friday.',
'The files had been checked by the previous Friday.',
'The files are being checked, with completion expected after Friday.'
], 'Will have been checked combina futuro perfeito e voz passiva, mantendo files como paciente sujeito. By Friday marca conclusão até o prazo; outras formas mudam agência, tempo ou término.', ['É ativa e transforma os arquivos em quem verifica pessoas.','Também torna arquivos agentes de atividade progressiva.','É past perfect com marco passado, não futuro perfeito.','Não é futuro perfeito e coloca conclusão depois do limite exigido.']);
add(239,'Voz e foco informacional','Agente explícito e informação omitida',`"A new system was introduced last year." A writer proposes: "The central office introduced a new system last year." What additional commitment does the proposal make?`,[
'It names the central office as the agent, which the original leaves unspecified.',
'It removes information about the introducing agent that was specified by the original.',
'It presents the introduction as ongoing rather than completed in the stated year.',
'It dates the introduction later than the year identified by the original sentence.',
'It makes the new system the introducing agent rather than the thing introduced.'
], 'A passagem à ativa mantém evento e data, mas acrescenta identidade do agente. A passiva original sem by não autoriza saber que o responsável foi especificamente o órgão central.', ['O original omite a identidade de quem introduziu, portanto não há informação de agente a remover.','O passado simples conserva o evento concluído.','A referência temporal permanece last year.','Na proposta, system continua sendo objeto introduzido.']);
add(240,'Voz e foco informacional','Perfect infinitive passivo e relato',`"The files are reported to have been copied before the server failed." Which paraphrase preserves both the reporting status and the temporal relation?`,[
'It is reported that the files were copied before the server failure.',
'It has been proved that the server failed because the files were copied.',
'It was reported that the files would be copied after the server failure.',
'The files report that they copied the server before it failed.',
'The server is reported to have copied the files after the failure.'
], 'Are reported conserva informação atribuída a relato, não prova direta. To have been copied situa cópia anterior, e before estabelece anterioridade em relação à falha, sem atribuir causa ou agente.', ['Transforma relato em prova e sequência em causalidade.','Muda cópia anterior para cópia futura posterior.','Os arquivos são pacientes da cópia, não relatores ou agentes.','Atribui agente e inverte o momento da cópia.']);
add(246,'Vocabulário contextual','Baseline e referência comparativa',`"The evaluation used the January measurement as its baseline. Later results were expressed as changes from that value, not as comparisons with the national average." What is the baseline in this account?`,[
'The January value serving as the reference for subsequent change.',
'The national average used to replace the January measurement.',
'The highest result recorded after the programme began.',
'The final measurement against which January was retrospectively adjusted.',
'The minimum acceptable result set after all later measurements had been collected.'
], 'Baseline designa referência inicial de comparação. Aqui o texto identifica janeiro e diferencia expressamente média nacional; não define máximo, mínimo de aprovação ou ajuste retroativo.', ['A média nacional é explicitamente afastada como referência.','Não é o maior resultado posterior.','Janeiro fornece a base aos resultados posteriores, não o inverso.','Não há critério mínimo estabelecido depois das medidas.']);
add(247,'Vocabulário contextual','Waiver e dispensa delimitada',`"A waiver removed the fee requirement for this application; the deadline and evidence requirements remained unchanged." Which consequence is supported by "waiver" in context?`,[
'The application no longer required the fee, while the other stated requirements still applied.',
'The application could be submitted without evidence because the fee requirement had been removed.',
'The deadline was extended by the time normally needed to pay the fee.',
'The waiver cancelled consideration of the application rather than removing a charge.',
'All applicants were exempted permanently from every fee and submission deadline.'
], 'Waiver é dispensa ou renúncia de exigência no escopo indicado. O texto a restringe à taxa dessa candidatura e conserva prazo e prova, sem generalização a todos os pedidos.', ['A dispensa não alcança os requisitos probatórios mantidos.','O prazo é expressamente inalterado.','A candidatura continua sujeita a análise; não foi cancelada.','Generaliza para todos, para sempre e para outras obrigações.']);
add(248,'Vocabulário contextual','Assess e atribuição de causa',`"The reviewer assessed the strength of the association but did not determine whether the intervention caused it." Which paraphrase preserves the limit of the activity?`,[
'The association was evaluated without a causal determination being made.',
'The reviewer proved that the intervention caused the association.',
'The reviewer created the association by assigning the intervention.',
'The reviewer excluded the intervention because assessment means finding no relationship.',
'The reviewer changed the recorded association in order to make it stronger.'
], 'Assess é avaliar. O objeto é força da associação, com determinação causal explicitamente ausente. Avaliar não é produzir relação, alterá-la ou refutar causalidade por definição.', ['Afirma conclusão causal que o texto nega ter sido determinada.','Não se atribui ao revisor criação do fenômeno.','Ausência de determinação não é exclusão e assess não significa ausência de relação.','Não se descreve alteração dos registros para reforçar resultado.']);
add(249,'Vocabulário contextual','Limitation e invalidade total',`"The small sample was a limitation on the precision of the estimate, not a reason to discard the observations. The authors reported the resulting uncertainty." Which reading is justified?`,[
'Sample size restricted precision while the observations remained part of the reported evidence.',
'The authors removed the observations because every limitation makes evidence unusable.',
'The uncertainty was eliminated by describing the sample as small.',
'The sample size was changed after the estimate had been reported.',
'The estimate was precise because limitation refers to the restriction on publishing observations.'
], 'Limitation identifica restrição específica à precisão, sem invalidar integralmente observações. Relatar incerteza não a elimina, e o trecho afasta descarte por esse motivo.', ['Contraria a distinção explícita entre limitação e razão de descartar.','Descrever a limitação não remove a incerteza.','Não se relata ampliação ou mudança do tamanho amostral.','O objeto da limitação é precisão, não liberdade de publicar.']);
add(250,'Vocabulário contextual','Reliable e escopo de uso',`"The instrument was reliable for repeated readings under controlled conditions. The report left its performance under outdoor conditions untested." Which statement preserves the qualification?`,[
'Reliable performance was reported for the tested conditions, without an outdoor-performance claim.',
'The instrument was found unreliable outdoors because the controlled tests succeeded.',
'The report established reliability across all possible environments.',
'The instrument’s outdoor reliability was measured before the controlled tests began.',
'The report treated untested conditions as equivalent to failed conditions.'
], 'Reliable é qualificado pelas condições controladas de teste. Não testar ao ar livre não comprova falha nem confiabilidade nesse ambiente; a afirmação deve conservar o alcance empírico do relato.', ['Sucesso num ambiente não demonstra falha noutro.','Generaliza além das condições observadas.','A avaliação externa é explicitamente não realizada.','Untested não equivale a failed no trecho.']);

const expected=[...Array.from({length:29},(_,i)=>i+192),224,...Array.from({length:15},(_,i)=>i+226),246,247,248,249,250];
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(n=>!rows.some(r=>r.n===n)))throw Error('Manifesto inválido');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='ingles').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Opções/razões inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}return{question:{...previous.get(r.n),area:r.area,topic:r.topic,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'ingles-ajustes-20261210-l5'},decision:'replace',rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=7&&n<=13)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=['https://dictionary.cambridge.org/grammar/british-grammar/little-a-little-few-a-few','https://dictionary.cambridge.org/grammar/british-grammar/pronouns-relative','https://dictionary.cambridge.org/us/grammar/british-grammar/verbs-followed-by-a-to-infinitive-or-ing','https://dictionary.cambridge.org/grammar/british-grammar/a-an-the'];
fs.writeFileSync('dist/assets/ingles-ajustes-lote5.js','// Inglês: lote 5. Os IDs já tratados no lote 1 não integram este lote.\nexport const inglesAjustesLote5 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Ingles_Ajustes_Lote_5_2026-12-10.json',JSON.stringify({date:'2026-12-10',baseline:'89a9930',count:50,numbers:expected,method:'50 substituições completas com textos autossuficientes, revisão de referência, escopo, gramática e significado. Opções gramaticais que mudam o sentido são distinguidas de formas inadequadas; quatro razões específicas por item. Passagens hipotéticas autorais, sem necessidade de conhecimento técnico externo. Nenhum preenchimento automático de opções.',sources,items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
