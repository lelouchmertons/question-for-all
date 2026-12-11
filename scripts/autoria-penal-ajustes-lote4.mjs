import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const baseline='fead1a6',temp='dist/assets/.penal-autoria-l4-baseline.mjs';
if(fs.existsSync(temp))throw Error('Arquivo temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show',baseline+':dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,stem,options,explanation,reasons,classification)=>rows.push({n,basis,stem,options,explanation,reasons,classification});
add(93,'CP, art. 154-A; Lei 14.155/2021',
'Agente invade dolosamente dispositivo de uso alheio para obter dados sem autorização do usuário. Os demais elementos do tipo estão provados, mas não havia mecanismo de segurança a ser rompido. Pela redação vigente do art. 154-A:',[
'a ausência desse mecanismo não exclui o tipo, pois a exigência de sua violação deixou de integrar a redação em 2021.',
'a ausência de senha impede o crime, porque o mecanismo de segurança continua como elementar expressa do caput.',
'a conexão à internet é indispensável, substituindo a necessidade de autorização do usuário para o acesso.',
'a propriedade do aparelho deve pertencer ao usuário, não bastando invadir dispositivo que ele utiliza legitimamente.',
'a falta de proteção presume autorização tácita, dispensada a análise da vontade do usuário e da finalidade do agente.'
], 'A Lei 14.155/2021 retirou do caput a exigência de violação de mecanismo de segurança e adotou dispositivo de uso alheio. Permanecem a invasão, a finalidade típica e a ausência de autorização exigida pela norma. Ausência de senha não equivale a consentimento nem exige conexão à rede.',[
'Reproduz requisito da redação anterior à alteração de 2021.',
'O tipo abrange dispositivo conectado ou não à rede.',
'Uso alheio não exige que o usuário seja proprietário do equipamento.',
'Ausência de barreira não prova consentimento do usuário.'
],{topic:'Crimes contra a pessoa',area:'Invasão de dispositivo informático'});
add(97,'CP, art. 169, parágrafo único, II',
'Pessoa encontra joia comprovadamente perdida por terceiro, sabe que não foi abandonada e decide apropriar-se dela. Passam mais de quinze dias sem restituição ao dono ou entrega à autoridade. A hipótese específica é:',[
'apropriação de coisa achada, distinta da coisa que chega ao poder por erro, caso fortuito ou força da natureza.',
'apropriação de coisa recebida por erro, porque encontrar bem perdido equivale à entrega equivocada pelo proprietário.',
'furto, porque a descoberta de objeto perdido pressupõe subtração da posse direta de seu dono.',
'fato atípico, pois a perda da joia transfere a propriedade ao primeiro que a encontra.',
'receptação culposa, porque a perda transforma o bem em produto de crime antecedente.'
], 'O parágrafo único, II, do art. 169 trata da coisa alheia perdida encontrada e não restituída ou entregue à autoridade dentro de quinze dias, com apropriação. O caput cuida de coisa vinda ao poder por erro, caso fortuito ou força da natureza. Perda não é abandono nem prova de origem criminosa.',[
'Confunde a modalidade de coisa achada com o recebimento por erro.',
'Não foi descrita retirada da coisa de quem a detinha.',
'Coisa perdida continua alheia; não é coisa abandonada.',
'Perda não demonstra crime antecedente.'
]);
add(101,'CP, art. 155, § 1º; Lei 15.397/2026',
'Em furto simples praticado depois da entrada em vigor da Lei 15.397/2026, estão comprovadas as condições de repouso noturno e não há causa de afastamento da majorante. Qual consequência corresponde à redação atual do § 1º?',[
'aumento da pena de metade, conforme a fração introduzida pela lei de 2026.',
'aumento de um terço, mantida a fração da redação anterior à lei de 2026.',
'redução de metade, por se tratar de horário em que a vítima não presenciou a subtração.',
'aumento de dois terços, pela equiparação do repouso noturno ao concurso de agentes.',
'substituição da pena por multa, por ser o repouso noturno circunstância de privilégio.'
], 'A Lei 15.397/2026 alterou o § 1º do art. 155 para aumento de metade. O caso é posterior à sua vigência e delimita furto simples com os requisitos da majorante. Não se aplica retroativamente a fração mais gravosa a fatos anteriores; o exercício fixa a data para evitar essa confusão.',[
'Um terço era a fração anterior, inaplicável ao recorte atual indicado.',
'A norma estabelece aumento, não redução por ausência da vítima.',
'Não há a equiparação ou fração proposta no § 1º.',
'Repouso noturno não é privilégio de aplicação exclusiva de multa.'
]);
add(108,'CP, art. 161, caput e § 1º, I',
'Para incorporar faixa do terreno vizinho ao próprio imóvel, agente desloca dolosamente o marco divisório. Não há desvio de águas nem subtração de coisa móvel. No âmbito da usurpação, a figura e a referência correspondentes são:',[
'alteração de limites do caput do art. 161, pela finalidade de apropriar-se de parte de imóvel alheio.',
'usurpação de águas do § 1º, I, porque deslocar linha divisória equivale a desviar recurso hídrico.',
'furto do art. 155, porque a alteração da divisa torna móvel a área de terreno incorporada.',
'estelionato, mesmo sem engano determinante de disposição patrimonial por outra pessoa.',
'dano culposo, porque o deslocamento voluntário do marco exclui a finalidade de apropriação do imóvel.'
], 'O caput do art. 161 trata de suprimir ou deslocar sinal de linha divisória para apropriar-se de imóvel alheio, no todo ou em parte. O § 1º, I, refere-se a desviar ou represar águas alheias. A distinção depende do objeto e da finalidade, sem equiparar alteração de divisa a desvio de água.',[
'O inciso citado cuida de águas, não da alteração da divisa descrita.',
'Terreno não se torna coisa móvel por mudança do marco.',
'Não se demonstrou obtenção por erro da vítima.',
'Dolo e finalidade de apropriação foram expressamente fixados.'
]);
add(121,'CP, art. 104, parágrafo único; ressalva da Lei 9.099/1995',
'Ofendido por crime de ação privada recebe indenização estritamente civil antes da queixa. Não houve composição judicial de juizado, declaração de renúncia ou outro ato incompatível com processar. Quanto ao efeito desse recebimento:',[
'não há renúncia tácita só por esse fato, conforme a ressalva expressa do art. 104, parágrafo único.',
'há renúncia tácita, porque a recomposição econômica substitui a manifestação de vontade penal.',
'há perdão aceito, ainda que não exista ação instaurada ou manifestação de aceitação.',
'há prescrição, porque o pagamento substitui o decurso dos prazos legais.',
'a ação se torna pública, porque o interesse penal passa integralmente ao Ministério Público.'
], 'O art. 104 ressalva que receber indenização do dano não implica, por si, renúncia tácita. O caso exclui composição civil em juizado e outros atos com efeitos próprios. Não se deve confundir reparação civil isolada com renúncia, perdão ou prescrição.',[
'Contraria a ressalva legal sobre simples recebimento de indenização.',
'Não há perdão processual aceito nas premissas.',
'Pagamento não equivale ao decurso de prazo prescricional.',
'A indenização não altera automaticamente a titularidade da ação.'
],{topic:'Punibilidade',area:'Renúncia e indenização civil'});
add(122,'CP, arts. 107, IX, e 120; STJ, Súmula 18',
'Juiz concede perdão judicial em hipótese legalmente autorizada. Em fato posterior, a acusação pretende usar essa decisão como condenação geradora de reincidência. Quanto ao efeito do perdão judicial:',[
'a decisão não é considerada para reincidência, e a Súmula 18 reconhece natureza declaratória de extinção da punibilidade.',
'a decisão produz reincidência porque a dispensa de pena preserva, para esse fim, condenação punitiva.',
'o perdão só afasta reincidência se a vítima também renunciar ao direito de queixa.',
'a decisão equivale a indulto e conserva indistintamente os mesmos efeitos condenatórios secundários.',
'o perdão transfere a sanção à esfera civil com valor equivalente à pena de prisão dispensada.'
], 'O art. 120 determina que a sentença concessiva de perdão judicial não seja considerada para reincidência. A Súmula 18 do STJ a trata como declaratória da extinção da punibilidade, sem efeitos condenatórios. O instituto não se confunde com perdão do ofendido ou indulto.',[
'A conclusão contraria diretamente o art. 120.',
'Perdão judicial não depende de renúncia da vítima para esse efeito.',
'Indulto e perdão judicial têm disciplinas distintas quanto aos efeitos.',
'Não há conversão automática da pena dispensada em indenização equivalente.'
],{topic:'Punibilidade',area:'Perdão judicial e reincidência'});
add(159,'CP, art. 313-A',
'Funcionário autorizado a operar sistema público facilita conscientemente a inserção de dados falsos por terceiro para criar vantagem indevida. Ele não digita os dados, mas sua facilitação e a finalidade estão provadas. No art. 313-A:',[
'facilitar a inserção também integra o tipo, observada a qualidade de funcionário autorizado e a finalidade específica.',
'a ausência de digitação pessoal exclui o tipo, reservado ao autor material do preenchimento.',
'a autorização de operação legitima a facilitação mesmo quando voltada à vantagem indevida.',
'a falsidade só pode ser tratada pelo art. 313-B, ainda que não se tenha alterado programa ou sistema.',
'a finalidade indevida dispensa provar a qualidade funcional exigida para a modalidade indicada.'
], 'O art. 313-A abrange inserir ou facilitar inserção de dados falsos, além das demais condutas ali previstas. Exige funcionário autorizado e finalidade típica, fixados no caso. Não se limita a digitação pessoal nem transforma autorização operacional em licença para facilitar fraude.',[
'Facilitar a inserção é verbo expresso do dispositivo.',
'Autorização de acesso não legitima facilitação ilícita.',
'Alteração de programa do art. 313-B não é o fato descrito.',
'Finalidade e qualidade funcional são requisitos distintos.'
]);
add(174,'CP, art. 337-J; Lei 14.133/2021',
'Em pregão atual, agente proporciona dolosamente a terceiro acesso antecipado a proposta que ainda deve permanecer sigilosa. Não se trata de documento já aberto publicamente. A figura específica vigente de violação de sigilo em licitação:',[
'alcança proposta apresentada em processo licitatório, sem se restringir à modalidade concorrência.',
'exclui o pregão, porque a tutela penal se limita à proposta de concorrência mencionada no texto antigo.',
'exige que a proposta seja falsa, tornando a autenticidade do documento causa de exclusão do sigilo.',
'depende de pagamento efetivo pelo acesso, pois gratuidade retira a proteção do segredo licitatório.',
'somente incide se a proposta vencer, porque a derrota elimina retroativamente o acesso indevido.'
], 'O art. 337-J prevê devassar o sigilo de proposta em processo licitatório ou proporcionar a terceiro ensejo de devassá-lo. O recorte atual não se limita à concorrência. Sigilo da proposta não depende de falsidade, remuneração do acesso ou êxito posterior na adjudicação.',[
'A redação atual de processo licitatório abrange o pregão descrito.',
'Documento verdadeiro também pode estar sujeito a sigilo.',
'Pagamento não é elementar da figura.',
'Vitória da proposta não é requisito do tipo descrito.'
],{topic:'Crimes contra a Administração Pública',area:'Violação de sigilo em licitação'});
add(183,'CP, arts. 337-I e 337-F',
'Agente perturba dolosamente a realização de ato de processo licitatório. A prova não demonstra intuito de obter vantagem decorrente da adjudicação, mas fixa a perturbação do ato. Ao distinguir os arts. 337-I e 337-F:',[
'o art. 337-I contém figura de perturbação do processo, sem exigir o intuito específico de adjudicação previsto no art. 337-F.',
'a falta do intuito de adjudicação exclui também o art. 337-I, pois os dois tipos têm a mesma finalidade especial.',
'a perturbação só é típica após assinatura do contrato, porque ato anterior não integra processo protegido.',
'o fato deve ser tratado como falsidade ideológica, mesmo sem documento ou declaração falsa.',
'o art. 337-I exige vínculo de funcionário público, não admitindo o agente particular na hipótese.'
], 'O art. 337-I tipifica impedir, perturbar ou fraudar ato de processo licitatório. A finalidade de obter vantagem decorrente da adjudicação integra a figura distinta do art. 337-F e não pode ser acrescentada indistintamente ao primeiro. A tipificação não se reduz à fase posterior do contrato ou à autoria funcional.',[
'Transporta finalidade específica de um tipo para outro.',
'Atos do processo licitatório anteriores ao contrato também são protegidos.',
'Não foram descritos os pressupostos documentais do art. 299.',
'O art. 337-I não exige a qualidade funcional proposta.'
],{topic:'Crimes contra a Administração Pública',area:'Perturbação de processo licitatório'});
add(5,'CP, arts. 2º e 3º',
'Fato é praticado durante a vigência de lei penal temporária. Expirado o prazo nela fixado, retorna o regime ordinário menos severo, sem nova lei que reavalie favoravelmente o fato. A defesa alega abolitio pela simples expiração. Nesse recorte:',[
'a lei temporária continua aplicável ao fato de sua vigência, conforme a ultratividade expressa do art. 3º.',
'a expiração equivale a descriminalização e extingue a punibilidade pelo mero término do prazo.',
'o regime ordinário se aplica pela data da sentença, sem incidência da regra especial do art. 3º.',
'a lei temporária perde validade desde a origem, porque lei penal precisa ter duração indeterminada.',
'a ultratividade permite alcançar fatos anteriores à entrada em vigor da lei temporária mais grave.'
], 'O art. 3º preserva a aplicação da lei temporária ao fato praticado durante sua vigência, mesmo após seu prazo. A hipótese distingue expiração programada de nova valoração legislativa benéfica. Essa ultratividade não autoriza retroagir a incriminação ou a disciplina mais grave para fatos anteriores.',[
'Término programado não implica, por si, abolitio.',
'A data da sentença não elimina a regra especial de ultratividade.',
'A duração determinada é admitida pelo art. 3º.',
'Ultratividade não se confunde com retroatividade agravadora.'
]);
add(9,'CP, art. 13, § 2º, b',
'Cuidadora assumiu proteção de criança, mas, quando surge o perigo, fica concretamente impossibilitada de intervir ou pedir auxílio por evento que não provocou. A prova afasta atuação possível e outra omissão anterior relevante. Para imputar resultado por omissão imprópria:',[
'o dever assumido não substitui a possibilidade concreta de agir, requisito ausente nas premissas.',
'o contrato basta para imputar o resultado, mesmo afastada a possibilidade de agir no caso.',
'a ausência de parentesco afasta o dever, ainda que a proteção tenha sido validamente assumida.',
'o dever só existe se o contrato tiver registro público, independentemente da proteção efetivamente assumida.',
'o resultado cria retroativamente capacidade de agir, porque a obrigação de cuidado é de êxito garantido.'
], 'O art. 13, § 2º, exige que o omitente devesse e pudesse agir para evitar o resultado. Assumir responsabilidade pode fundamentar o dever, mas não cria possibilidade de ação inexistente nem responsabilidade objetiva de êxito. O caso afasta também omissão anterior, que exigiria exame próprio.',[
'Dever e possibilidade de agir são requisitos distintos.',
'Assunção de proteção não depende de parentesco.',
'A norma não exige esse registro como fonte exclusiva do dever.',
'Resultado não demonstra capacidade de ação que foi afastada pela prova.'
]);
add(11,'CP, art. 15',
'Após iniciar execução de delito, agente ouve conselho de amigo e decide livremente parar, embora pudesse continuar. A interrupção evita a consumação e os atos anteriores configuram infração autônoma. A origem externa do conselho:',[
'não impede desistência voluntária, pois voluntariedade não exige decisão espontânea sem influência de conselho.',
'impõe tentativa, porque a intervenção verbal de amigo torna a interrupção contrária à vontade do agente.',
'afasta responsabilidade pela infração anterior, pois a desistência torna lícito o que já foi praticado.',
'exige arrependimento posterior, porque o agente ouviu o conselho depois de começar a execução.',
'transforma a execução em preparação, eliminando sua relevância penal antes da desistência.'
], 'Desistência voluntária exige decisão livre de não prosseguir, não espontaneidade absoluta. Conselho pode motivá-la se o agente ainda podia continuar e escolheu parar. Pelo art. 15, responde pelos atos anteriores que constituam infração, sem tornar a conduta já praticada lícita ou preparatória.',[
'Conselho aceito livremente não equivale a impedimento externo da execução.',
'A responsabilidade pelos atos anteriores é preservada.',
'Arrependimento posterior tem pressupostos distintos de reparar delito consumado.',
'A desistência não desfaz o início de execução já ocorrido.'
]);
add(14,'CP, art. 17; STJ, Súmula 567',
'Furto em estabelecimento com câmeras e vigilantes é impedido durante a execução. A defesa invoca crime impossível apenas pela vigilância. Não há prova de outro obstáculo absolutamente intransponível. Segundo a Súmula 567 do STJ:',[
'monitoramento ou presença de segurança, isoladamente, não tornam impossível a configuração do furto.',
'a vigilância comprova ineficácia absoluta do meio, dispensada análise da dinâmica da execução.',
'a descoberta transforma o fato em desistência voluntária, ainda que o agente tenha sido contido.',
'a presença de câmeras elimina o caráter alheio da coisa, porque o proprietário mantém controle visual.',
'a intervenção dos seguranças é arrependimento eficaz do agente, por impedir o resultado pretendido.'
], 'A Súmula 567 afasta a conclusão automática de crime impossível pela simples existência de monitoramento ou segurança. O art. 17 exige ineficácia absoluta ou impropriedade absoluta. Impedimento concreto da execução não prova, por si, impossibilidade absoluta nem decisão voluntária do autor.',[
'A vigilância não comprova sozinha a impossibilidade absoluta.',
'Contenção por terceiro não é desistência escolhida pelo autor.',
'Controle visual não altera a titularidade da coisa.',
'Impedimento por seguranças não é atuação eficaz voluntária do agente.'
]);
add(15,'CP, art. 18, I e II',
'Após resultado lesivo em atividade arriscada, a acusação afirma que a gravidade da consequência basta para provar dolo eventual. As provas ainda não esclarecem a atitude do agente perante o risco. Para concluir pela forma eventual de dolo:',[
'é necessário demonstrar assunção do risco, sem substituir o elemento subjetivo pela gravidade isolada do resultado.',
'basta a consequência grave, pois o dolo eventual se define pela intensidade final da lesão.',
'é necessária vontade direta de causar o resultado, como finalidade principal da atividade.',
'basta a violação objetiva de cuidado, que já equivale à aceitação consciente do resultado.',
'a falta de esclarecimento permite presumir a modalidade mais grave, até o agente demonstrar culpa.'
], 'O art. 18 distingue vontade ou assunção do risco das modalidades culposas. Gravidade do resultado e perigo objetivo são dados de prova, mas não substituem a demonstração do elemento subjetivo. Dolo eventual não exige finalidade direta de causar o resultado nem autoriza inverter a falta de prova contra o acusado.',[
'Resultado grave não define sozinho a atitude subjetiva.',
'Essa exigência confunde dolo eventual com dolo direto.',
'Violação de cuidado pode ocorrer sem assunção do risco.',
'A incerteza probatória não autoriza presumir a imputação mais grave.'
]);
add(18,'CP, art. 21 e parágrafo único',
'Acusado alega que nunca havia lido o artigo penal aplicável. A prova, contudo, demonstra que podia alcançar a consciência da ilicitude pelas circunstâncias e por suas condições concretas. A falta de leitura do texto legal:',[
'não basta para erro inevitável, pois conhecer o número ou a redação do artigo não equivale à consciência potencial da ilicitude.',
'determina isenção de pena, porque a consciência da ilicitude exige memorização pessoal da norma escrita.',
'exclui o dolo como erro de tipo, mesmo estando corretamente percebidos os dados fáticos da conduta.',
'transforma a conduta em contravenção, preservada apenas a menor gravidade subjetiva da infração.',
'autoriza afastar a lei por desuso individual, desde que o agente declare desconhecer sua publicação.'
], 'O art. 21 distingue desconhecimento da lei e erro sobre a ilicitude. A consciência potencial não exige saber o número do artigo. A inevitabilidade deve ser aferida nas circunstâncias concretas; o enunciado fixa possibilidade de alcançar consciência, afastando isenção baseada apenas em nunca ter lido o texto.',[
'Não se exige memorização da legislação para consciência potencial.',
'O erro alegado não recai sobre elemento fático do tipo.',
'Não há conversão geral de crime em contravenção por desconhecimento.',
'Desconhecimento individual não revoga ou afasta a vigência da norma.'
]);
add(19,'CP, art. 22; distinção entre coação moral e física',
'Duas hipóteses são comparadas: na primeira, ameaça irresistível determina a vontade do coagido; na segunda, força física irresistível elimina sua própria atuação voluntária. No modelo analítico predominante, a distinção é:',[
'coação moral afeta a culpabilidade por inexigibilidade; coação física absoluta pode excluir a própria conduta voluntária.',
'as duas eliminam a tipicidade por erro sobre elemento constitutivo do tipo.',
'a coação física apenas reduz a pena, pois a ausência de voluntariedade é irrelevante à conduta.',
'a coação moral constitui justificante real, tornando legítimo o interesse do coator.',
'a coação moral preserva a pena do coagido e exclui a do autor da ameaça, por ser ele externo à execução.'
], 'A coação moral irresistível do art. 22 afasta culpabilidade do coagido por inexigibilidade, sem tornar lícita a pretensão do coator. Na força física absoluta, falta atuação voluntária do instrumento. O contraste impede usar como sinônimos exclusão de conduta, erro de tipo e exclusão de culpabilidade.',[
'Não foi descrito erro sobre a situação fática.',
'Ausência de conduta voluntária não é simples circunstância de redução.',
'Exclusão de culpabilidade não legitima a atuação do coator.',
'O art. 22 prevê punibilidade do autor da coação, não essa inversão.'
]);
add(22,'CP, art. 25',
'Para proteger terceiro de agressão injusta iminente, defensor usa o meio necessário disponível de forma moderada. A defesa é eficaz, embora agressor e defensor não utilizem instrumentos iguais. A falta de equivalência material dos instrumentos:',[
'não afasta por si legítima defesa; o critério legal é necessidade do meio e moderação de seu uso no caso.',
'impede a justificante, pois a lei exige identidade entre o instrumento defensivo e o agressivo.',
'torna a reação estado de necessidade, ainda que exista agressão injusta de pessoa.',
'prova excesso doloso pela diferença entre os instrumentos, sem exame da moderação demonstrada.',
'afasta defesa de terceiro, reservando meios diferentes à proteção do próprio direito.'
], 'O art. 25 exige agressão injusta atual ou iminente e uso moderado dos meios necessários. Não impõe simetria rígida de instrumentos nem reserva esses critérios à defesa própria. A hipótese fixa necessidade e moderação, que não são afastadas apenas pela diferença material entre os meios.',[
'A norma não exige instrumentos idênticos.',
'Agressão injusta e demais requisitos apontam para legítima defesa.',
'Diferença de instrumentos não prova excesso em oposição aos fatos fixados.',
'A legítima defesa também protege direito de terceiro.'
]);
add(27,'Tipicidade formal e material; princípio da insignificância',
'Em hipótese que admite insignificância, juiz reconhece adequação literal ao tipo, mas afasta a intervenção penal pela ausência de ofensividade material relevante, com fundamentação concreta. A categoria diretamente atingida por essa conclusão é:',[
'a tipicidade material, sem afirmar que a lei deixou de incriminar genericamente a conduta.',
'a tipicidade formal, porque o reconhecimento literal do tipo equivale à ausência de descrição legal.',
'a culpabilidade, pela suposta inexigibilidade de conduta diversa presumida da baixa ofensividade.',
'a ilicitude, como exercício regular de direito a praticar o fato formalmente descrito.',
'a punibilidade por abolitio, já que a decisão individual revoga o tipo penal para fatos futuros.'
], 'A insignificância, quando cabível, afasta a tipicidade material diante da ofensividade concretamente irrelevante. Não é revogação da lei, incapacidade mental ou autorização geral para agir. A hipótese fixa fundamentação e cabimento, sem supor que baixo valor, isoladamente, resolva o exame.',[
'A adequação formal foi reconhecida, não afastada.',
'Baixa ofensividade material não equivale a inexigibilidade de conduta diversa.',
'Não foi reconhecida justificante de exercício de direito.',
'Decisão individual não revoga o tipo nem constitui abolitio.'
]);
add(28,'CP, art. 24, § 1º',
'Agente tem dever legal de enfrentar perigo e atua dentro dos limites ordinários desse dever. Pretende invocar necessidade apenas para evitar o risco que juridicamente lhe incumbia enfrentar, sem situação extraordinária fora desses limites. O § 1º do art. 24:',[
'impede alegar estado de necessidade por esse fundamento, pois a hipótese fixa dever legal de enfrentar o perigo.',
'dispensa o dever de enfrentamento quando o agente declara preferência por preservar sua segurança pessoal.',
'transforma o risco ordinário em agressão injusta, autorizando legítima defesa contra a pessoa protegida.',
'exige reconhecer erro de tipo, ainda que o agente conheça corretamente o perigo e o próprio dever.',
'afasta a restrição quando se protege terceiro, reservando o dever de enfrentar à defesa de direito próprio.'
], 'O art. 24, § 1º, ressalva quem tinha dever legal de enfrentar o perigo. O caso delimita risco ordinário dentro desse dever, sem estender a conclusão a sacrifícios fora dos limites jurídicos. Preferência pessoal não elimina a obrigação legal nem converte a situação em agressão injusta ou erro fático.',[
'Preferência individual não revoga o dever legal fixado.',
'Perigo e agressão injusta não se confundem nessa hipótese.',
'Conhecimento dos fatos e do dever afasta o erro fático invocado.',
'A restrição do § 1º não desaparece por estar em jogo direito de terceiro.'
]);
add(29,'CP, art. 25',
'Agressão injusta termina e o antigo agressor se afasta, sem ameaça de retomada. Ciente disso, a vítima decide persegui-lo para puni-lo pelo ocorrido. A conduta posterior não integra reação necessária à proteção. Para a legítima defesa:',[
'a vingança após agressão encerrada não preenche atualidade ou iminência exigidas para a justificante.',
'a agressão passada mantém o direito de punição privada até que o autor ofereça reparação.',
'a injustiça inicial dispensa necessidade e moderação na perseguição posterior.',
'a intenção de punir converte a perseguição em estrito cumprimento de dever legal da vítima.',
'a reação tardia é legítima defesa por presunção, independentemente de o perigo ter cessado.'
], 'Legítima defesa repele agressão atual ou iminente, não autoriza retaliação por episódio encerrado. O caso afasta retomada e necessidade de proteção. Reconhecer injustiça anterior não dispensa os demais requisitos nem transfere ao particular poder punitivo estatal.',[
'Não há direito geral de punição privada por agressão passada.',
'A injustiça não elimina necessidade e moderação.',
'Punir o antigo agressor não é dever legal da vítima.',
'Cessação comprovada do perigo impede essa presunção.'
]);
add(30,'CP, art. 20, § 1º',
'Por erro sobre a situação de fato plenamente justificado pelas circunstâncias, agente supõe agressão atual que, se existisse, tornaria sua reação legítima. Na realidade, não havia agressão. No recorte do art. 20, § 1º:',[
'a hipótese admite isenção de pena por descriminante putativa fática, sem afirmar existência de legítima defesa real.',
'há legítima defesa real, pois a convicção do agente torna existente a agressão objetivamente ausente.',
'o erro é irrelevante por recair em justificante, ainda que plenamente justificado pelas circunstâncias.',
'a lei impõe punição culposa nesse caso mesmo sem culpa na formação do erro ou modalidade culposa prevista.',
'a hipótese é arrependimento eficaz, porque a agressão imaginada não se concretizou após a reação.'
], 'O § 1º do art. 20 disciplina a suposição, por erro plenamente justificado, de situação fática que legitimaria a ação. A agressão não existiu objetivamente, afastando defesa real. A ressalva de punição culposa exige erro derivado de culpa e previsão de crime culposo, não demonstrados pelas premissas.',[
'Convicção subjetiva não cria agressão real.',
'A lei atribui efeito expresso ao erro fático justificado.',
'Punição culposa depende de culpa e de previsão legal.',
'Arrependimento eficaz exige outra dinâmica de execução e impedimento de resultado.'
]);
add(32,'CP, art. 23, III; CPP, art. 301',
'Policial e particular realizam, em situações distintas, prisões em flagrante legais e proporcionais. O primeiro cumpre dever funcional; o segundo exerce a faculdade legal de prender. Para diferenciar as justificantes em sua classificação tradicional:',[
'o policial cumpre dever legal e o particular exerce regularmente direito, observados os limites de cada atuação.',
'ambos cumprem dever legal de prender, pois a faculdade do particular equivale à obrigação funcional do policial.',
'ambos atuam em legítima defesa, ainda que não haja agressão atual ou iminente no momento da prisão.',
'o particular age em erro de proibição, pois a faculdade do art. 301 não pode justificar restrição da liberdade.',
'a condição de particular torna a prisão crime de cárcere privado, apesar dos requisitos legais comprovados.'
], 'O art. 301 do CPP distingue a faculdade de prisão em flagrante por pessoa do povo do dever das autoridades policiais e seus agentes. Na classificação tradicional do art. 23, o caso contrapõe exercício regular de direito e estrito cumprimento de dever. Legalidade e limites permanecem necessários para ambos.',[
'Faculdade e dever funcional não são obrigações idênticas.',
'Prisão legal não é automaticamente reação a agressão atual.',
'Exercer faculdade legal nas condições fixadas não é erro sobre ilicitude.',
'A premissa reconhece prisão legal, não privação arbitrária.'
]);
add(35,'CP, art. 27; CF, art. 228',
'Emancipado civilmente aos dezesseis anos, adolescente de dezessete pratica conduta prevista como crime. A acusação pretende aplicar pena do Código Penal por sua plena capacidade civil. Para a imputabilidade etária:',[
'a emancipação civil não antecipa a maioridade penal, permanecendo o regime da legislação especial.',
'a capacidade civil antecipa a imputabilidade, desde que a emancipação tenha ocorrido por ato dos pais.',
'a inimputabilidade só permanece se a emancipação for revogada antes da sentença penal.',
'a emancipação autoriza pena criminal reduzida de metade, em substituição às normas especiais.',
'a falta de aplicação da pena criminal extingue também a possibilidade de resposta pela legislação especial.'
], 'A inimputabilidade penal dos menores de dezoito anos não é afastada por emancipação civil. Os arts. 27 do CP e 228 da Constituição remetem à legislação especial. Capacidade civil, gravidade do fato e responsabilidade por ato infracional não se confundem com antecipação da imputabilidade penal.',[
'A forma de emancipação não altera o limite penal etário.',
'Persistência da emancipação civil não altera o limite penal de dezoito anos.',
'Não existe essa troca automática por meia pena criminal.',
'Inimputabilidade penal não elimina a disciplina especial.'
]);
add(36,'CP, art. 26, caput',
'Laudo confirma doença mental do acusado, mas também demonstra que, no momento da conduta, ele conservava integralmente compreensão da ilicitude e autodeterminação. Não há outra causa de exclusão. Para a isenção do art. 26:',[
'o diagnóstico isolado não basta, pois é necessário o comprometimento de capacidade exigido no momento do fato.',
'o diagnóstico impõe isenção, porque a doença substitui a investigação da capacidade concreta.',
'a capacidade na data do fato é irrelevante se o quadro recebeu nome clínico reconhecido.',
'a lei exige incapacidade apenas na data do julgamento, mesmo quando havia plena capacidade durante a conduta.',
'a doença torna o fato materialmente impossível, afastando a existência da conduta por inadequação do objeto.'
], 'O art. 26 não adota isenção automática por diagnóstico. Exige que a condição legal torne o agente inteiramente incapaz de entender a ilicitude ou determinar-se conforme esse entendimento ao tempo da ação ou omissão. A hipótese afasta precisamente esse comprometimento, sem negar a existência clínica da doença.',[
'A condição clínica não dispensa o requisito de incapacidade.',
'A capacidade concreta no momento do fato é central.',
'O marco legal não é apenas a data do julgamento.',
'Doença e crime impossível têm pressupostos distintos.'
]);
add(37,'CP, art. 26, parágrafo único',
'Perturbação de saúde mental reduz a capacidade do agente no momento da ação, sem suprimi-la. O laudo permite concluir que ele não era inteiramente capaz de entendimento ou autodeterminação, na forma legal. O efeito correspondente é:',[
'possibilidade de diminuir a pena de um a dois terços, distinguindo essa hipótese da incapacidade inteira do caput.',
'isenção do caput, porque a mera redução de capacidade equivale juridicamente à sua supressão integral.',
'redução de um sexto a um terço, fração aplicável ao comprometimento mental parcial do art. 26.',
'aumento de metade, por exigir maior prevenção a presença de perturbação mental.',
'exclusão da ilicitude, pois a capacidade reduzida torna lícita a ofensa ao bem jurídico.'
], 'O parágrafo único do art. 26 prevê redução de um a dois terços para o comprometimento parcial nas condições indicadas. A isenção do caput pressupõe incapacidade inteira. Não se confunde a fração com a do erro evitável de proibição, nem o plano da capacidade com a licitude objetiva do fato.',[
'Redução de capacidade não é incapacidade inteira.',
'A fração proposta é a do art. 21, não a do art. 26.',
'A norma não estabelece essa majorante.',
'Capacidade parcial não constitui justificante.'
]);
add(39,'CP, arts. 18 e 28, II',
'Agente embriaga-se voluntariamente. A acusação reconhece que isso não exclui imputabilidade e pretende, por esse único dado, dispensar prova de dolo ou culpa no resultado posteriormente ocorrido. O raciocínio:',[
'confunde imputabilidade com elemento subjetivo; manter a primeira não autoriza responsabilidade objetiva pelo resultado.',
'está correto, pois embriaguez voluntária substitui a demonstração de dolo ou culpa do delito imputado.',
'deve reconhecer erro de proibição inevitável, pois a embriaguez voluntária impede juridicamente a consciência da ilicitude.',
'deve reconhecer dolo direto por presunção, já que consumir álcool prova vontade de causar o resultado posterior.',
'afasta a necessidade de nexo causal, pois o art. 28 torna suficiente a mera sequência temporal.'
], 'O art. 28, II, não exclui imputabilidade por embriaguez voluntária ou culposa. Essa regra não dispensa nexo causal, elemento subjetivo e requisitos do crime concreto. Consumo voluntário de álcool não demonstra sozinho desejo do resultado ou cria responsabilidade penal objetiva.',[
'A regra de imputabilidade não substitui dolo ou culpa.',
'Embriaguez voluntária não constitui por si erro inevitável sobre a ilicitude.',
'Vontade de beber não é prova automática de vontade do resultado.',
'A causalidade continua exigida quando pertinente ao tipo.'
]);
add(41,'CP, art. 22',
'Subordinado público cumpre ordem de superior cuja ilegalidade era manifesta e por ele reconhecida. Não há ameaça irresistível ou outra causa de exclusão. A defesa invoca obediência hierárquica para afastar a culpabilidade. O art. 22:',[
'não concede essa exclusão pela obediência à ordem manifestamente ilegal conhecida, devendo ser examinada a responsabilidade própria.',
'exclui a culpabilidade pelo simples vínculo hierárquico, mesmo reconhecida a ilegalidade manifesta.',
'transforma o ato em estrito cumprimento de dever, porque a ordem superior substitui a lei.',
'impõe punir apenas o subordinado e imuniza o emissor, pela execução material ter sido feita por outro.',
'equipara a ordem reconhecidamente ilegal à coação moral irresistível, dispensada prova da ameaça.'
], 'A regra do art. 22 exige estrita obediência a ordem não manifestamente ilegal. O caso afasta esse requisito e também coação irresistível. Isso não presume automaticamente todos os elementos do crime do subordinado, mas impede usar a hierarquia como causa de exclusão nas condições indicadas.',[
'Hierarquia não basta diante da ilegalidade manifesta conhecida.',
'Ordem superior não substitui os limites da lei.',
'A norma não imuniza o emissor da ordem ilícita.',
'Obediência e ameaça irresistível não são equivalentes.'
]);
add(43,'CP, art. 21; distinção de erro sobre pressuposto fático de justificante',
'Agente percebe corretamente que a agressão terminou. Ainda assim, acredita que o direito permite punição privada logo após seu encerramento e age por essa crença normativa equivocada. Não há erro sobre o que ocorreu. Quanto ao objeto do erro:',[
'recai sobre os limites jurídicos da permissão e deve ser examinado como erro sobre ilicitude, não como falsa percepção de agressão atual.',
'recai sobre elemento fático do tipo, pois conhecer que a agressão acabou equivale a não perceber esse encerramento.',
'configura legítima defesa real, porque acreditar na autorização torna objetivamente atual a agressão passada.',
'é erro sobre a pessoa, mesmo sem confusão acerca da identidade de quem sofreu a reação.',
'é arrependimento posterior, porque a crença surge após a agressão e antes do processo.'
], 'O agente conhece os fatos, mas erra sobre a existência ou os limites jurídicos de autorização para agir. O exame é do art. 21, com consequências dependentes de evitabilidade. Isso difere de imaginar, por erro fático, agressão que não existia e não gera defesa real apenas pela convicção pessoal.',[
'A premissa afirma percepção correta dos acontecimentos.',
'Crença jurídica não cria agressão objetivamente atual.',
'Não há confusão de identidade da pessoa atingida.',
'A regra do art. 16 não se define por erro normativo posterior a uma agressão.'
]);
add(44,'CP, art. 21',
'Reconhecido erro evitável sobre a ilicitude, juiz pretende usar o art. 21 para reduzir a pena em metade, sem outra causa de diminuição. A defesa sustenta que a fração deveria pertencer à faixa específica desse artigo. A disciplina legal:',[
'permite redução de um sexto a um terço, de modo que metade não corresponde à faixa invocada.',
'permite redução de um a dois terços, incorporando a fração de metade ao art. 21.',
'permite redução fixa de metade, sem necessidade de motivar grau de evitabilidade.',
'estabelece isenção de pena para o erro evitável, igualando-o ao inevitável.',
'prevê aumento de um sexto a um terço, porque a possibilidade de evitar o erro é agravante especial.'
], 'O art. 21 prevê isenção para erro inevitável e possível diminuição de um sexto a um terço para o evitável. O recorte afasta outra minorante, impedindo atribuir ao artigo uma redução de metade ou a faixa de um a dois terços própria de outros institutos.',[
'Essa faixa não corresponde à do erro evitável de proibição.',
'Não há fração fixa de metade nessa regra.',
'A lei distingue erro evitável e inevitável.',
'A consequência indicada é diminuição, não aumento.'
]);
add(45,'CP, art. 20, caput e § 2º',
'Terceiro engana dolosamente executor sobre a titularidade de um objeto, determinando erro fático plenamente justificável. O executor o retira acreditando ser seu, sem culpa; o terceiro quer a apropriação alheia e provoca a atuação. No recorte do art. 20:',[
'responde pelo crime o terceiro que determina o erro, sem atribuir dolo ao executor que desconhece justificadamente a circunstância.',
'o executor responde dolosamente por ter praticado o movimento físico, sendo irrelevante a falsa percepção provocada.',
'a falta de execução física torna atípica a conduta do terceiro que determinou o erro.',
'ambos devem responder por furto culposo, porque o erro exclui a finalidade de apropriação do terceiro.',
'o engano cria legítima defesa objetiva do executor, tornando lícita a finalidade patrimonial do terceiro.'
], 'Pelo art. 20, § 2º, responde pelo crime o terceiro que determina o erro. O executor atua sem dolo e, pelas premissas, sem culpa; não se deve imputar-lhe automaticamente o elemento subjetivo do provocador. A execução por intermédio de pessoa em erro não torna atípica a atuação dolosa de quem o produz.',[
'Execução física não substitui conhecimento e vontade típicos.',
'Determinar o erro tem previsão expressa de responsabilidade.',
'Não se elimina o dolo do provocador nem se cria furto culposo.',
'Erro fático e legítima defesa objetiva são institutos distintos.'
]);
add(46,'CP, art. 20, § 3º',
'Agente pretende ofender determinada pessoa e confunde outra com ela. Sua execução atinge precisamente a pessoa escolhida sob essa falsa identificação, sem desvio do golpe. Para as qualidades pessoais relevantes ao crime, considera-se:',[
'a pessoa contra quem queria agir, segundo a regra do erro sobre a pessoa.',
'apenas a pessoa efetivamente atingida, afastando a regra legal referente à vítima visada.',
'a pessoa atingida como terceiro acidental, por se tratar de erro na execução apesar da falsa identificação.',
'as qualidades de ambas as pessoas cumulativamente, somando as condições pessoais da visada e da atingida.',
'ausência de vítima para efeitos penais, porque a identidade errada impede a consumação da ofensa.'
], 'No erro sobre a pessoa do art. 20, § 3º, não há isenção e consideram-se as condições ou qualidades da pessoa contra quem se queria praticar o crime. A hipótese distingue falsa identificação do alvo de erro na execução: o ato atingiu a pessoa escolhida, mas ela não era quem o agente supunha.',[
'Contraria o critério legal da pessoa visada.',
'Não houve desvio executivo, mas erro de identificação.',
'O § 3º não manda somar cumulativamente qualidades das duas pessoas.',
'Erro de identidade não elimina a existência da vítima ou a ofensa.'
]);
add(47,'CP, art. 29',
'Duas pessoas contribuem conscientemente para o mesmo crime, com atuação causal e vínculo subjetivo comprovados. O ajuste surge durante a execução, sem combinação escrita ou anterior. Para o concurso de pessoas:',[
'a falta de acordo prévio formal não afasta o concurso, diante da contribuição e adesão conscientes demonstradas.',
'a combinação escrita é requisito legal, de modo que a adesão surgida na execução não permite concurso.',
'o vínculo subjetivo pode ser substituído pela simples presença de alguém no local, sem contribuição ao fato.',
'a coincidência de horários torna idênticas as culpabilidades, impedindo individualização entre os envolvidos.',
'a contribuição só é relevante se ambos executarem pessoalmente o verbo nuclear, afastando participação acessória.'
], 'O art. 29 alcança quem concorre para o crime, na medida de sua culpabilidade. Ajuste formal ou necessariamente anterior não é requisito universal; o caso prova contribuição e adesão consciente. Presença neutra não basta, e diferentes papéis e culpabilidades continuam exigindo individualização.',[
'A lei não exige instrumento escrito ou ajuste anterior.',
'Presença sem contribuição e vínculo não satisfaz os pressupostos.',
'Coincidência temporal não iguala automaticamente as culpabilidades.',
'A participação não depende de executar pessoalmente o núcleo.'
]);
add(48,'CP, art. 29, § 1º',
'Participante não executa o verbo nuclear, mas presta contribuição comprovadamente decisiva ao plano criminoso. A defesa pede menor importância apenas por não ter praticado o ato final. Quanto ao § 1º do art. 29:',[
'a ausência de execução do núcleo não demonstra, isoladamente, contribuição de menor importância diante de seu relevo concreto.',
'a participação fora do núcleo impõe a redução, ainda que sua contribuição tenha sido decisiva.',
'a lei fixa redução de metade para o participante que não esteve no local do ato final.',
'a minorante dispensa contribuição causal, bastando que a pessoa conhecesse o projeto criminoso.',
'a importância da contribuição deve ser medida apenas pelo valor que o participante recebeu depois.'
], 'A minorante depende de participação de menor importância, avaliada concretamente. Não executar o núcleo não torna reduzida uma contribuição decisiva. Se reconhecida a hipótese legal, a faixa é de um sexto a um terço; ausência no local, conhecimento neutro e divisão econômica não substituem a análise do papel no fato.',[
'Confunde papel de participante com menor relevância automática.',
'A lei não usa essa fração fixa ou critério exclusivo de presença.',
'Conhecer o projeto sem concorrer para ele não basta.',
'Vantagem posterior não é medida exclusiva da contribuição.'
]);
add(49,'CP, art. 29, § 2º',
'Concorrente quis participar de furto, sem aderir a violência ou assumir seu risco. Outro pratica crime mais grave, resultado que era previsível para o primeiro, conforme a prova. Na cooperação dolosamente distinta:',[
'aplica-se ao primeiro a pena do crime menos grave que quis, aumentada até metade pela previsibilidade do resultado mais grave.',
'aplica-se a pena do crime mais grave por simples previsibilidade, equiparada ao dolo de participar dele.',
'a previsibilidade impõe absolvição do primeiro, porque exclui sua adesão ao furto menos grave.',
'o crime menos grave deve receber redução de dois terços, prevista especificamente para esse resultado previsível.',
'a ausência de adesão à violência afasta o nexo com o furto inicialmente ajustado e praticado.'
], 'O art. 29, § 2º, limita a pena ao crime menos grave querido pelo concorrente e determina aumento até metade se o resultado mais grave era previsível. Previsibilidade não equivale, por si, a adesão dolosa ao delito mais grave. O caso afasta essa adesão sem eliminar a participação no furto.',[
'A regra distingue previsibilidade de dolo do resultado mais grave.',
'Previsibilidade não apaga a contribuição ao delito querido.',
'A consequência é aumento até metade, não essa redução.',
'Não aderir à violência não desfaz a participação no furto.'
]);
add(81,'CP, art. 154',
'Profissional comunica a autoridade competente fato conhecido pelo exercício da profissão, cumprindo dever legal expresso. Limita-se ao conteúdo necessário, sem excesso. O interessado invoca violação de segredo profissional apenas porque o fato era reservado. Para o art. 154:',[
'a justa causa da comunicação deve ser considerada; segredo profissional não torna criminosa a revelação legalmente exigida nos limites fixados.',
'o caráter reservado basta para o crime, ainda que a revelação cumpra dever legal e se limite ao necessário.',
'o dever legal só afasta responsabilidade se o interessado consentir expressamente, mesmo quando a lei impõe comunicação.',
'a comunicação torna o documento ideologicamente falso, embora o conteúdo revelado seja verdadeiro.',
'a ausência de divulgação pública impede examinar justa causa, pois o artigo só protege publicações em rede aberta.'
], 'O art. 154 exige revelação sem justa causa e potencial de dano. A hipótese fixa dever legal e ausência de excesso, não simples curiosidade profissional ou autorização genérica para expor dados. O caráter reservado não elimina a relevância da justa causa nem converte comunicação restrita em falsidade documental.',[
'A falta de justa causa é requisito da figura.',
'Consentimento não é condição adicional geral de comunicação legalmente obrigatória.',
'Revelar conteúdo verdadeiro não o torna falsidade ideológica.',
'O tipo não se limita a publicações abertas.'
]);
add(82,'CP, art. 155; distinção entre coisa perdida e abandonada',
'Agente recolhe objeto comprovadamente abandonado pelo proprietário, sem erro sobre essa situação. Não se trata de coisa apenas perdida nem há outra proibição específica. Para o objeto material do furto, falta:',[
'a condição de coisa alheia, pois o abandono efetivo afasta a titularidade que caracteriza esse elemento.',
'o valor econômico elevado, requisito necessário à existência do furto comum.',
'a posse mansa e pacífica por mais de quinze dias, prazo geral para consumar furto.',
'o emprego de violência, porque recolher bem móvel sem oposição física impede furto.',
'o registro de propriedade em cartório, condição penal para coisa móvel ser alheia.'
], 'O furto exige coisa alheia móvel. A coisa efetivamente abandonada não se confunde com coisa perdida, que continua pertencendo ao dono. A hipótese fixa abandono real para evitar presumir essa condição por mero esquecimento ou ausência do proprietário; não cria exigência de alto valor, violência ou registro.',[
'Valor elevado não é requisito geral do furto.',
'O prazo não integra a consumação de furto.',
'Violência não é requisito do art. 155.',
'Titularidade de móvel não depende desse registro como condição penal.'
]);
add(84,'CP, art. 155, §§ 2º e 4º, I; STJ, Súmula 511',
'Primário furta coisa de pequeno valor mediante rompimento de obstáculo. Essa é a única qualificadora e é de natureza objetiva; os demais pressupostos do privilégio estão presentes. À luz da Súmula 511 do STJ, a qualificadora:',[
'não impede o reconhecimento do privilégio nas condições delimitadas, pois é objetiva.',
'impede o privilégio só pela classificação qualificada, sem relevância da natureza da circunstância.',
'converte o rompimento em violência à pessoa, impondo classificação como roubo.',
'extingue a punibilidade pela primariedade, em lugar de permitir a resposta privilegiada.',
'exige que o pequeno valor seja substituído por dano inexistente para admitir o benefício.'
], 'A Súmula 511 admite privilégio do § 2º em furto qualificado quando presentes primariedade, pequeno valor e qualificadora objetiva. O rompimento de obstáculo do caso satisfaz esse recorte. Não se confunde privilégio com absolvição, inexistência de dano ou violência pessoal de roubo.',[
'A classificação qualificada não afasta por si a compatibilidade sumulada.',
'Obstáculo à subtração não se equipara a violência pessoal.',
'Privilégio não é extinção automática da punibilidade.',
'A norma exige pequeno valor, não ausência absoluta de prejuízo.'
]);
add(85,'CP, arts. 155 e 157',
'Pessoa já está inconsciente por causa natural quando agente, sem ter provocado esse estado, subtrai seu bem. Não emprega violência ou ameaça nem reduz a resistência por outra ação. No recorte entre furto e roubo:',[
'a mera utilização da condição preexistente não equivale a o agente reduzir a vítima à impossibilidade de resistência exigida nessa modalidade de roubo.',
'a inconsciência determina roubo por si, independentemente de como surgiu e da atuação do agente.',
'a subtração deve ser classificada como extorsão, porque a vítima não colaborou voluntariamente.',
'a ausência de resistência torna lícita a subtração, porque equivale a consentimento do proprietário.',
'a situação impõe apropriação indébita, pois o silêncio da vítima constitui entrega legítima do objeto.'
], 'O roubo contempla, além de violência ou ameaça, subtração depois de o agente reduzir a vítima à impossibilidade de resistência. A hipótese afasta essa atuação e descreve aproveitamento de estado natural anterior, permitindo a distinção com furto. Ausência de resistência não é consentimento ou entrega legítima.',[
'Estado preexistente não prova a redução da resistência pelo autor.',
'Extorsão exige dinâmica coercitiva própria, não demonstrada.',
'Não resistir por inconsciência não autoriza a retirada.',
'Silêncio involuntário não constitui entrega contratual legítima.'
]);
add(87,'CP, arts. 158 e 345',
'Credor usa ameaça para exigir o valor exato de dívida legítima e exigível, pretendendo satisfazer a própria pretensão fora dos meios legais. Não há vantagem além da devida. Para o núcleo da extorsão, a cobrança ilegal:',[
'não supre o requisito de vantagem econômica indevida, sem afastar o exame de exercício arbitrário das próprias razões ou outro tipo cabível.',
'torna indevida a própria dívida desde a origem, preenchendo a extorsão apenas pela escolha do meio ameaçador.',
'equivale a furto, porque a pretensão legítima transfere previamente a posse do dinheiro ao credor.',
'afasta responsabilidade penal, pois crédito legítimo autoriza satisfazê-lo mediante ameaça.',
'impõe receptação, porque o pagamento pretendido já é produto de crime de terceiro.'
], 'O art. 158 exige finalidade de vantagem econômica indevida. A hipótese fixa pretensão legítima e valor devido, distinguindo ilegalidade do meio e natureza da vantagem. Isso não legitima ameaça: pode exigir exame do art. 345 e de outros tipos, com seus pressupostos próprios, sem presumir extorsão apenas pela cobrança abusiva.',[
'Meio ilícito não torna automaticamente inexistente o crédito legítimo fixado.',
'Crédito não é posse prévia do dinheiro específico do devedor.',
'Pretensão legítima não autoriza fazer justiça pelas próprias mãos.',
'Não há produto de crime antecedente de terceiro demonstrado.'
]);
add(88,'CP, art. 168',
'Pessoa recebeu bem legitimamente e atrasa a devolução. A prova demonstra descumprimento do prazo, mas afasta vontade de apropriar-se ou agir como dona. A acusação pretende inferir o art. 168 apenas do atraso. Nessa delimitação:',[
'o atraso não substitui o dolo de apropriação, que deve ser demonstrado para distinguir o crime de inadimplemento.',
'a passagem do prazo transforma a posse em dolo por presunção absoluta, independentemente da intenção demonstrada.',
'a ausência de vontade determina apropriação indébita culposa, modalidade geral do caput.',
'o prazo contratual substitui a exigência de coisa alheia, ainda que o próprio agente fosse seu proprietário.',
'o descumprimento converte o recebimento originário em subtração clandestina para imputar furto.'
], 'A apropriação indébita exige a inversão dolosa do comportamento possessório para tratar a coisa alheia como própria. Atraso pode ser dado probatório, mas não é prova irrefutável desse dolo. A hipótese afasta a intenção de apropriar-se e não autoriza criar figura culposa ou alterar retroativamente a origem da posse.',[
'Prazo vencido não cria presunção absoluta contra a prova do elemento subjetivo.',
'O caput não prevê modalidade culposa geral.',
'Prazo não elimina a exigência de coisa alheia.',
'Mora contratual não reescreve o recebimento como subtração.'
]);
add(89,'CP, art. 171, caput',
'Agente engana empregado que possui poderes de disposição sobre bens da empresa. Por erro causado pela fraude, o empregado entrega valores empresariais, gerando vantagem ilícita e prejuízo à empresa. A diferença entre pessoa enganada e pessoa patrimonialmente lesada:',[
'não afasta o estelionato quando a fraude determina a disposição e o prejuízo alheio nas condições demonstradas.',
'impede o tipo, que exige identidade pessoal entre quem sofre o engano e o titular final do patrimônio.',
'transforma a entrega em roubo, mesmo sem violência, ameaça ou redução de resistência.',
'converte a fraude em receptação culposa do empregado, embora ele desconheça a origem ilícita do recebimento pelo agente.',
'elimina o prejuízo, pois a autorização funcional de dispor torna legítimo o engano sofrido pelo empregado.'
], 'O art. 171 exige induzir ou manter alguém em erro e obter vantagem ilícita em prejuízo alheio. Não impõe identidade rígida entre pessoa enganada e titular patrimonial, desde que a disposição e o prejuízo estejam ligados à fraude. A autorização de dispor não legitima o ardil nem transforma o empregado de boa-fé em autor.',[
'A figura admite a estrutura triangular delimitada.',
'Faltam os meios pessoais do roubo.',
'Não se demonstraram culpa ou conduta de receptação do empregado.',
'Poder de disposição não torna verdadeiro o engano nem elimina o prejuízo.'
]);
add(90,'CP, art. 180, caput, parte final',
'Sabendo que objeto é produto de crime, intermediário influi para que terceiro de boa-fé o adquira, visando proveito próprio. Não recebe nem guarda pessoalmente a coisa. Para a figura do caput do art. 180:',[
'influir para aquisição por terceiro de boa-fé também é modalidade prevista, sem exigir posse física do intermediário.',
'a falta de posse física impede a figura, limitada à aquisição pessoal do bem pelo intermediário.',
'a boa-fé do comprador afasta o dolo do intermediário, mesmo provada a ciência deste sobre a origem.',
'a situação torna o comprador autor do crime antecedente, pois sua aquisição completa a subtração anterior.',
'a intermediação deve ser tratada como dano, porque o intermediário não praticou o verbo adquirir.'
], 'A parte final do caput do art. 180 inclui influir para que terceiro de boa-fé adquira, receba ou oculte coisa produto de crime. Conhecimento e finalidade do intermediário não se confundem com a boa-fé do destinatário. O texto não exige que aquele também tenha posse física da coisa.',[
'A modalidade de influência está expressamente prevista.',
'Elementos subjetivos são examinados por agente.',
'Aquisição posterior não prova autoria na subtração.',
'Ausência de aquisição pessoal não transforma o fato em destruição ou deterioração.'
]);
add(91,'CP, art. 180, caput e § 3º; art. 1º',
'A prova descreve apenas transporte culposo de objeto produto de crime, sem aquisição ou recebimento pelo transportador e sem ciência efetiva da origem. A acusação pretende ampliar os verbos do § 3º por analogia. Quanto à modalidade culposa:',[
'seus verbos adquirir ou receber não podem ser ampliados por analogia incriminadora para suprir a conduta ausente.',
'o verbo transportar do caput cria automaticamente modalidade culposa equivalente no § 3º.',
'a falta de ciência demonstra dolo eventual sem necessidade de investigar atitude subjetiva perante a origem.',
'o transporte converte o agente em autor da subtração antecedente, mesmo sem ter participado dela.',
'a origem criminosa dispensa a identificação de verbo típico e de elemento subjetivo na atuação do transportador.'
], 'O § 3º tipifica adquirir ou receber culposamente nas condições previstas. O caput tem outros verbos, mas isso não autoriza transplantá-los para criar punição culposa por analogia. A hipótese afasta aquisição, recebimento e ciência, sem declarar que transportar coisa criminosa seja atípico sob fatos ou tipos distintos.',[
'A previsão dolosa não cria por si modalidade culposa do mesmo verbo.',
'Falta de ciência não é prova automática de aceitação dolosa.',
'Não se presume participação no crime antecedente.',
'Objeto criminoso não dispensa tipicidade da conduta e elemento subjetivo.'
]);
add(92,'CP, art. 163, caput',
'Para prejudicar proprietário, agente inutiliza dolosamente aparelho alheio, tornando-o incapaz de cumprir sua função. A estrutura externa continua inteira e ele não se apropria do bem. No tipo de dano, a falta de destruição completa:',[
'não afasta a conduta de inutilizar, prevista alternativamente à destruição e à deterioração.',
'impede consumação, porque o art. 163 exige desaparecimento físico integral da coisa.',
'determina furto, pois impedir o uso equivale a subtrair a propriedade para si.',
'transforma o fato em apropriação indébita, independentemente de posse inicial e vontade de assenhoramento.',
'afasta o dolo, porque a permanência da aparência externa comprova ausência de finalidade lesiva.'
], 'Destruir, inutilizar e deteriorar são condutas alternativas do art. 163. Inutilizar pode comprometer a função sem destruir integralmente a estrutura externa. O caso fixa dolo de causar o dano e ausência de assenhoramento, evitando equiparar perda de utilidade a subtração ou falta de intenção.',[
'Desaparecimento físico não é requisito de toda modalidade.',
'Dano funcional não prova subtração para assenhoramento.',
'Faltam pressupostos próprios de apropriação.',
'Aparência preservada não afasta dolo de inutilizar demonstrado.'
]);
add(94,'CP, arts. 155, § 4º, II, e 171',
'Autor cria engano para desviar a atenção do possuidor e, enquanto a vigilância diminui, retira pessoalmente o objeto. A vítima não entrega nem dispõe do bem em consequência do erro. Para a função da fraude na dinâmica patrimonial:',[
'a fraude facilita subtração pelo agente, compatível com furto mediante fraude, em vez de disposição patrimonial por erro.',
'a existência de engano impõe estelionato, mesmo sem entrega ou disposição patrimonial da vítima.',
'a vigilância reduzida equivale a consentimento, tornando legítima a retirada do objeto.',
'o engano gera extorsão, mesmo sem meio coercitivo ou comportamento patrimonial exigido da vítima.',
'a ausência de violência impede qualificação do furto, embora esteja provado o meio fraudulento.'
], 'No furto mediante fraude, o ardil pode reduzir a vigilância para que o autor subtraia. No estelionato, o erro determina a disposição patrimonial da vítima. O caso fixa a primeira dinâmica; engano não é consentimento nem coação e pode qualificar o furto sem violência pessoal.',[
'É necessário analisar a função da fraude, não apenas sua existência.',
'Desatenção provocada não equivale a autorização da retirada.',
'Faltam os meios de constrangimento da extorsão.',
'O meio fraudulento é qualificadora própria sem violência à pessoa.'
]);
add(99,'CP, arts. 1º, 18 e tipos patrimoniais aplicáveis',
'Decisão pretende condenar por delito patrimonial apenas porque houve perda econômica, sem identificar conduta típica, dolo ou culpa prevista e demais elementos legais. A defesa questiona a passagem automática do dano civil ao crime. O critério adequado é:',[
'demonstrar os elementos do tipo penal concreto; prejuízo econômico não substitui tipicidade e requisitos subjetivos.',
'presumir furto pela perda, deixando a acusação dispensada de demonstrar subtração e intenção.',
'tratar o prejuízo como regra de criação judicial do crime, desde que seu valor seja considerado elevado.',
'aplicar receptação por existir vantagem econômica possível, sem demonstrar origem criminosa da coisa.',
'converter a dívida civil em modalidade culposa do delito escolhido, mesmo sem previsão dessa forma.'
], 'A reserva legal e os elementos de cada crime impedem responsabilidade patrimonial penal automática. Perda econômica pode integrar tipos, mas não cria subtração, fraude, apropriação ou modalidade culposa inexistentes. O caso exige enquadramento concreto, sem afirmar que conflito civil jamais tenha repercussão criminal.',[
'Perda não prova os elementos do furto.',
'Valor elevado não autoriza criar incriminação.',
'Receptação exige origem criminosa e conduta própria.',
'Punição culposa depende de previsão legal.'
]);
add(103,'CP, art. 156, caput e § 2º',
'Coerdeiro subtrai de quem legitimamente detém parte de coisa comum fungível. O valor retirado não excede a quota a que ele tem direito, conforme prova inequívoca. No recorte específico do art. 156, § 2º:',[
'a subtração não é punível nessa hipótese expressa de fungibilidade e valor limitado à quota.',
'a fungibilidade impõe furto qualificado, dispensada a consideração da quota reconhecida ao coerdeiro.',
'o valor dentro da quota aumenta a pena porque torna possível reposição por outra coisa do mesmo gênero.',
'a condição de coerdeiro transforma o bem em propriedade exclusiva, afastando o regime de coisa comum desde a origem.',
'o § 2º exige que a coisa seja infungível, de modo que a fungibilidade impede sua incidência.'
], 'O § 2º do art. 156 prevê não punibilidade da subtração de coisa comum fungível cujo valor não exceda a quota do agente. A hipótese fixa os dois requisitos e a detenção legítima por outra pessoa. Isso não converte copropriedade em domínio exclusivo nem generaliza a solução para coisa infungível ou excesso de quota.',[
'A regra especial não é substituída por essa qualificadora.',
'O dispositivo prevê não punibilidade, não aumento por reposição possível.',
'Quota não significa propriedade exclusiva sobre o todo.',
'Fungibilidade é requisito expresso, e não obstáculo à regra.'
],{topic:'Crimes contra o patrimônio',area:'Subtração de coisa comum'});
add(104,'CP, art. 157, § 1º',
'Dias depois de subtração encerrada, sem perseguição ou continuidade do episódio, autor agride pessoa para evitar futura denúncia. A prova afasta a relação de imediatidade com a retirada do bem. Para o roubo impróprio:',[
'a violência posterior não preenche por si o requisito logo depois da subtração, devendo os fatos ser examinados sem conversão automática em roubo.',
'a finalidade de evitar denúncia basta, dispensada a relação temporal exigida no § 1º.',
'o decurso de dias cria posse legítima inicial e converte o furto em apropriação indébita.',
'a agressão posterior apaga a subtração anterior, restando apenas o fato contra a pessoa.',
'a falta de perseguição torna a violência arrependimento posterior, porque demonstra fim da execução patrimonial.'
], 'O § 1º exige violência ou ameaça logo depois da subtração para assegurar impunidade ou detenção da coisa. O caso afasta a continuidade temporal relevante, não apenas indica recuperação tardia. A finalidade de evitar denúncia não dispensa esse requisito; os delitos autônomos eventualmente cabíveis exigem exame próprio.',[
'Finalidade e vínculo temporal são exigências distintas.',
'Decurso de tempo não legitima a origem da posse.',
'Violência posterior não elimina o furto já praticado.',
'Violência não é reparação voluntária do dano.'
]);
add(106,'CP, art. 159, caput',
'Agente sequestra pessoa com o fim de obter pagamento de familiar como condição de libertação. A defesa afirma que quem paga teria de ser o próprio sequestrado para incidir o art. 159. A diversidade entre a pessoa privada de liberdade e a chamada a pagar:',[
'não afasta a figura, pois a finalidade de resgate pode recair sobre vantagem exigida de familiar da vítima.',
'impede a figura, que exige identidade entre pessoa sequestrada e titular do dinheiro destinado ao resgate.',
'torna o fato roubo, porque a intervenção de familiar substitui a finalidade de libertação.',
'afasta o dolo, pois o autor não pretende obter dinheiro diretamente das mãos da pessoa confinada.',
'converte o caso em apropriação indébita, embora o dinheiro não tivesse sido confiado legitimamente ao autor.'
], 'O art. 159 não exige que o sequestrado forneça pessoalmente o resgate. A privação com finalidade de obter vantagem como condição de libertação pode ser dirigida à obtenção de valor de familiar ou terceiro. A separação entre vítima da privação e fonte do pagamento não elimina os elementos do tipo.',[
'Essa identidade não é exigência do caput.',
'Participação do familiar no pagamento não muda o núcleo de sequestro para resgate.',
'Dolo da finalidade econômica não depende de entrega física pela pessoa confinada.',
'Não há posse contratual prévia do dinheiro pelo autor.'
]);
add(107,'CP, art. 158, § 3º; distinção do art. 159',
'Para obter transferência, autor constrange vítima e restringe sua liberdade pelo tempo necessário à operação. A restrição é indispensável à obtenção da vantagem, e não se exige preço de resgate por sua libertação. Nesse recorte, incide:',[
'a forma de extorsão do art. 158, § 3º, cuja restrição da liberdade é condição necessária à vantagem.',
'extorsão mediante sequestro pela mera restrição, mesmo ausente a finalidade de vantagem como condição de resgate.',
'furto simples, pois a vítima executou a transferência e não houve subtração manual de dinheiro.',
'apropriação indébita, porque a restrição torna legítima a entrega imposta à vítima.',
'extorsão básica sem considerar a restrição necessária, pois o § 3º exige confinamento superior a quinze dias.'
], 'O § 3º do art. 158 prevê extorsão mediante restrição da liberdade quando ela é necessária à obtenção da vantagem. Não se confunde com sequestro voltado a vantagem como condição ou preço de resgate do art. 159. O prazo de quinze dias de outra figura não é requisito dessa modalidade.',[
'O art. 159 exige a finalidade específica de resgate, afastada no caso.',
'Transferência coagida não é furto simples pela ausência de dinheiro físico.',
'Coação não cria entrega legítima para posterior apropriação.',
'Não existe esse prazo mínimo no art. 158, § 3º.'
],{topic:'Crimes contra o patrimônio',area:'Extorsão com restrição da liberdade'});

const plan=JSON.parse(fs.readFileSync('relatorios/Plano_Penal_Ajustes_2026-12-11.json'));
const expected=plan.lots.find(l=>l.lot===4).items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Divergência dos 50 itens previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-penal').map(q=>[q.number,q]));
const maxRun=answers=>{let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}return max;};
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,...r.classification,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'penal-ajustes-20261211-l4'},decision:'repair_after_preservation_review',finding:expected.find(x=>x.number===r.n).finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:!!r.classification,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const counts=[...'ABCDE'].map(l=>items.filter(x=>x.question.answer===l).length);if(counts.every(n=>n>=8&&n<=12)&&maxRun(items.map(x=>x.question.answer))<=3&&maxRun([...items].sort((a,b)=>a.question.number-b.question.number).map(x=>x.question.answer))<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
const sources=[
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',
'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15397.htm',
'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?livre=%40num%3D567',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?b=SUMU&livre=%40NUM%3D%2718%27&p=true&thesaurus=JURIDICO',
'https://scon.stj.jus.br/SCON/sumstj/toc.jsp?b=SUMU&livre=%40NUM%3D%27511%27&p=true&thesaurus=JURIDICO'
];
fs.writeFileSync('dist/assets/penal-ajustes-lote4.js','// Lote complementar 4: 50 reparos após leitura dos itens provisoriamente preservados.\nexport const penalAjustesLote4 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
fs.writeFileSync('relatorios/Autoria_Penal_Ajustes_Lote_4_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline,count:50,sourceReview:'Conferencia_Penal_Preservados_2026-12-11.json',method:'Reparo individual das 50 decisões confirmadas no primeiro lote complementar. Solução legal, quatro razões específicas por item e embaralhamento persistido. Seleção inclui prioridades normativas e resposta múltipla; não deriva automaticamente de contagem de palavras.',sources,normativeCutoff:'2026-12-11',classificationChanges:items.filter(i=>i.classificationChanged).map(i=>({number:i.question.number,previous:i.previousClassification,current:{topic:i.question.topic,area:i.question.area}})),limits:'Restam 25 reparos identificados no lote 5. A revisão dos 100 foi concluída, mas não a execução de todas as correções. Não certifica uniformidade psicométrica.',items},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
