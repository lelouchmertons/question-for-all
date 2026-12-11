import fs from 'node:fs';
import {randomInt} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const temp='dist/assets/.penal-autoria-l1-baseline.mjs';
if(fs.existsSync(temp))throw Error('Arquivo temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show','fec7a59:dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;
try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const rows=[];
const add=(n,basis,finding,stem,options,explanation,reasons,classification)=>rows.push({n,basis,finding,stem,options,explanation,reasons,classification});
add(1,'Decreto-Lei 3.914/1941, art. 1º','Todos os distratores antigos eram estranhos à distinção entre crime e contravenção.',
'Duas leis descrevem infrações penais. A primeira comina detenção, alternativamente à multa; a segunda, prisão simples, também alternativamente à multa. Pelo critério legal de distinção entre crime e contravenção, a classificação é:',[
'crime na primeira e contravenção na segunda, considerando as espécies de pena privativa de liberdade cominadas.',
'contravenção em ambas, porque a possibilidade de multa afasta a classificação legal como crime.',
'crime em ambas, porque a prisão simples e a detenção pertencem à mesma espécie legal de sanção.',
'contravenção na primeira e crime na segunda, pois a prisão simples é a sanção reservada aos crimes.',
'crime ou contravenção em ambas conforme a pena escolhida pelo juiz, e não conforme a cominação legal.'
], 'O art. 1º do Decreto-Lei 3.914/1941 distingue as infrações pela pena cominada: reclusão ou detenção, para crime; prisão simples ou multa, para contravenção. A previsão alternativa de multa não converte em contravenção a infração cuja lei comina detenção. A classificação não depende da escolha concreta da pena pelo juiz.',[
'Multa alternativa não retira a natureza de crime da primeira infração.',
'Prisão simples e detenção são espécies distintas para esse critério legal.',
'Inverte as espécies de pena usadas pelo dispositivo.',
'O critério considera a cominação abstrata, não a escolha judicial da sanção.'
]);
add(3,'CP, art. 2º, caput','Correta longa e distratores impossíveis não exploravam os limites dos efeitos da abolitio.',
'Depois de condenação definitiva, lei nova elimina a incriminação do fato, que também não permanece enquadrável em outro tipo penal. O condenado ainda cumpre pena e a vítima pretende reparação civil. O efeito penal da mudança é:',[
'cessar a execução e os efeitos penais da condenação, sem apagar, por essa razão, os efeitos civis já constituídos.',
'cessar a execução, preservando os efeitos penais da condenação porque a sentença já transitou em julgado.',
'cessar os efeitos penais futuros, mantendo o cumprimento da pena até revisão da prova da condenação.',
'cessar a execução e extinguir a obrigação civil de reparar, porque a descriminalização torna lícito o fato passado.',
'manter a condenação em execução, aplicando a mudança apenas aos fatos praticados após sua vigência.'
], 'A abolitio criminis alcança fatos anteriores, inclusive com condenação definitiva: cessam a execução e os efeitos penais da sentença. Isso não elimina, por si, a obrigação civil de reparar. A premissa afasta continuidade normativo-típica, situação em que o fato continua incriminado em outro dispositivo.',[
'O trânsito em julgado não preserva os efeitos penais diante da abolitio.',
'Não é necessária reavaliação da prova para reconhecer a descriminalização do fato.',
'A descriminalização não elimina automaticamente os efeitos civis da condenação.',
'A regra penal mais benéfica retroage também aos fatos já julgados.'
]);
add(4,'CP, art. 2º, parágrafo único','Repetia a regra em opção isolada entre consequências sem base legal.',
'Durante o cumprimento de condenação definitiva por fato que permanece criminoso, entra em vigor lei que reduz a pena aplicável àquela conduta. Não há outras mudanças relevantes no regime jurídico. Na comparação entre as leis:',[
'a disciplina posterior mais favorável alcança o fato anterior, ainda que já decidido por sentença transitada em julgado.',
'a disciplina posterior alcança o fato anterior apenas se o condenado ainda não tiver iniciado o cumprimento da pena.',
'a disciplina anterior permanece aplicável porque a coisa julgada impede a incidência de mudança penal favorável.',
'a disciplina posterior depende de nova ação penal para que se refaça a condenação pelo mesmo fato histórico.',
'a disciplina posterior exige concordância da vítima, pois altera a consequência de condenação já definitiva.'
], 'O art. 2º, parágrafo único, manda aplicar aos fatos anteriores a lei que de qualquer modo favoreça o agente, mesmo após o trânsito em julgado. O início da execução não impede a retroatividade benéfica. Não se exige nova persecução pelo mesmo fato nem anuência da vítima.',[
'O início da execução não constitui esse limite à retroatividade benéfica.',
'A própria regra legal prevê aplicação após a coisa julgada.',
'Aplicar a lei benéfica não exige submeter o mesmo fato a nova ação penal.',
'A eficácia temporal da lei penal benéfica não depende de autorização da vítima.'
]);
add(6,'CP, art. 4º','Distratores de datas processuais facilitavam a resposta sem conhecer teoria da atividade.',
'Em 30 de junho, agente imputável ministra veneno com intenção de matar e encerra sua conduta. Em 1º de julho entra em vigor lei mais severa para o delito; a morte ocorre em 3 de julho. Para a lei penal no tempo, deve-se considerar:',[
'a conduta em 30 de junho, impedindo que a data posterior da morte justifique retroagir a lei mais severa.',
'a morte em 3 de julho, pois a teoria do resultado define o tempo de todo crime material no Código Penal.',
'o intervalo até 3 de julho, porque a espera pelo resultado transforma o homicídio em crime permanente.',
'o primeiro dia da lei nova, por estar entre o encerramento da conduta e a consumação do resultado.',
'a morte para definir a lei aplicável e a conduta para definir a imputabilidade, por critérios temporais distintos.'
], 'O art. 4º adota a teoria da atividade: o tempo do crime é o da ação ou omissão, ainda que o resultado ocorra depois. Encerrada a conduta em 30 de junho, a morte posterior não permite aplicar retroativamente a lei mais severa. O mero intervalo causal até o resultado não torna permanente o homicídio.',[
'Confunde tempo do crime com o momento de consumação do delito material.',
'O resultado diferido não significa manutenção voluntária da consumação pelo agente.',
'Não há critério legal de escolher uma data intermediária para aplicar a lei nova.',
'O art. 4º não autoriza separar esses marcos para aplicar a lei penal mais grave.'
]);
add(7,'CP, art. 6º','Misturava lugar material com registro policial e nacionalidade sem confronto real de critérios.',
'Uma pessoa envia do exterior substância letal destinada a matar vítima no Brasil. O pacote é interceptado antes de chegar ao destino. Considerando o lugar do crime para a lei penal brasileira, e não a competência territorial processual:',[
'o local da conduta e o local brasileiro em que deveria ocorrer o resultado integram o critério da ubiquidade.',
'o local estrangeiro da conduta prevalece, porque a ausência de morte impede considerar o destino pretendido.',
'o ponto de interceptação substitui os demais locais, pois o resultado relevante passa a ser a apreensão.',
'o destino brasileiro prevalece com exclusão do local da conduta, pela adoção da teoria do resultado.',
'o lugar do crime fica indefinido até a consumação, embora já possa haver responsabilização pela tentativa.'
], 'O art. 6º considera o lugar da ação ou omissão, no todo ou em parte, e aquele em que o resultado se produziu ou deveria produzir-se. Por isso a tentativa não afasta o destino pretendido do resultado. O dispositivo trata do lugar do crime para aplicação da lei penal, não resolve, por si, a distribuição processual de competência.',[
'O texto também inclui onde o resultado deveria produzir-se.',
'A apreensão não é o resultado típico de morte pretendido pelo agente.',
'A ubiquidade não exclui o lugar da conduta em favor do destino.',
'O resultado esperado permite determinar lugar do crime mesmo na tentativa.'
]);
add(8,'CP, art. 13, § 1º','O enunciado dizia totalmente independente e a chave tratava de causa relativamente independente.',
'Após ferir dolosamente alguém, o agressor vê a vítima levada de ambulância. Um acidente autônomo no transporte, que não integra o desdobramento normal da lesão, produz por si só a morte, conforme a premissa pericial do caso. Aplicando o art. 13, § 1º:',[
'a morte autônoma não é imputada ao agressor, permanecendo a análise de sua responsabilidade pelos fatos anteriores.',
'a morte é imputada ao agressor porque sua conduta foi condição para a vítima estar dentro da ambulância.',
'o acidente extingue a responsabilidade pelos fatos anteriores, pois a exclusão do resultado elimina toda a conduta inicial.',
'a causa superveniente altera apenas a pena, preservando a imputação da morte decorrente da sequência cronológica.',
'a morte é imputada como culposa ao agressor mesmo sem violação de dever de cuidado ligada ao acidente.'
], 'A causa superveniente relativamente independente exclui a imputação do resultado quando o produz por si só. A hipótese fixa essa autonomia causal, afastando discussão sobre complicação normal da lesão. Os fatos anteriores continuam imputáveis conforme seus próprios elementos, inclusive o dolo inicial, sem transformar automaticamente toda a conduta em lesão ou homicídio culposo.',[
'A condição de presença na ambulância não supera a regra específica da causa superveniente autônoma.',
'Excluir a imputação da morte não apaga os fatos anteriores.',
'O § 1º afasta a imputação desse resultado, não apenas modifica a pena.',
'Não se pode criar culpa pelo acidente sem os pressupostos da responsabilidade culposa.'
]);
add(10,'CP, art. 14, II e parágrafo único','Era reconhecimento imediato com alternativas de outra fase e exclusões artificiais.',
'Mediante grave ameaça, agente exige a entrega de um celular e inicia a execução da subtração. Antes de obter a posse do bem, é imobilizado por terceiros. Não há desistência nem impossibilidade do meio. Quanto ao desenvolvimento do roubo:',[
'há tentativa, pois o impedimento externo frustrou a consumação depois do início da execução.',
'há desistência voluntária, pois a ausência de subtração revela abandono da execução pelo agente.',
'há arrependimento posterior, pois o bem permaneceu com a vítima antes do recebimento da denúncia.',
'há crime impossível, pois a contenção por terceiros demonstra ineficácia absoluta da grave ameaça.',
'há preparação impunível, pois a execução do roubo exige que a posse do bem já tenha sido invertida.'
], 'A grave ameaça direcionada à subtração integra a execução do roubo. A contenção por terceiros é circunstância alheia à vontade do agente, configurando tentativa na hipótese delimitada. A ausência de inversão da posse afasta a consumação, mas não retrocede os atos executórios à mera preparação.',[
'A interrupção foi imposta por terceiros, e não escolhida pelo agente.',
'Não houve reparação voluntária de delito já consumado.',
'A contenção concreta não demonstra ineficácia absoluta do meio.',
'A inversão da posse diz respeito à consumação, não ao início da execução descrita.'
]);
add(12,'CP, art. 15','Não diferenciava interrupção da execução de impedimento do resultado após esgotá-la.',
'Com intenção homicida, agente administra dose letal e esgota os atos executórios. Em seguida, por decisão voluntária, fornece antídoto eficaz e impede a morte. A vítima sofre lesão já causada pela substância. O enquadramento do iter criminis permite concluir que:',[
'há arrependimento eficaz, com responsabilização pelos atos já praticados que constituam infração penal.',
'há tentativa de homicídio, pois o esgotamento da execução torna irrelevante impedir voluntariamente a morte.',
'há desistência voluntária em sentido estrito, pois o agente abandonou atos executórios que ainda faltavam praticar.',
'há arrependimento posterior, com redução da pena de homicídio por ter reparado o dano antes da denúncia.',
'há exclusão de responsabilidade pela lesão, pois evitar a morte torna penalmente indiferentes os atos anteriores.'
], 'O agente já havia esgotado a execução e atuou voluntariamente para impedir o resultado: é arrependimento eficaz, nos termos do art. 15. Responde pelos atos anteriores que constituam infração, como a lesão descrita. Desistência voluntária pressupõe interromper a execução ainda em curso; arrependimento posterior tem pressupostos distintos.',[
'O impedimento voluntário e eficaz do resultado produz o efeito específico do art. 15.',
'Os atos executórios haviam sido esgotados; não havia execução remanescente abandonada.',
'Não se trata de reparar crime patrimonial consumado na hipótese do art. 16.',
'O art. 15 preserva responsabilidade penal pelos atos já praticados.'
]);
add(13,'CP, art. 16','Opções não distinguiam os efeitos e o marco temporal da reparação.',
'Autor de crime patrimonial cometido sem violência nem grave ameaça restitui voluntária e integralmente o bem após o oferecimento da denúncia, mas antes de seu recebimento. Não há regra especial aplicável. O marco informado:',[
'ainda permite o arrependimento posterior, cuja redução é de um a dois terços, presentes os demais requisitos legais.',
'impede o arrependimento posterior, porque o oferecimento da denúncia encerra o prazo previsto no art. 16.',
'transforma o caso em arrependimento eficaz, porque o recebimento da denúncia é o momento de consumação.',
'extingue a punibilidade por reparação do dano, pois a restituição integral afasta a resposta penal comum.',
'permite apenas atenuante genérica, porque a redução do art. 16 se limita à restituição anterior ao inquérito.'
], 'O art. 16 admite reparação ou restituição voluntária até o recebimento da denúncia ou queixa em crime sem violência ou grave ameaça à pessoa. Oferecimento e recebimento não são o mesmo ato. Na hipótese, cabe a redução de um a dois terços, sem extinguir a punibilidade nem apagar a consumação do delito.',[
'O dispositivo usa recebimento, e não oferecimento, como limite temporal.',
'O recebimento da denúncia não define a consumação do crime patrimonial.',
'A regra geral estabelece redução de pena, não extinção automática da punibilidade.',
'O art. 16 não exige que a restituição anteceda o inquérito.'
]);
add(16,'CP, art. 18, II e parágrafo único','Listava formas de culpa sem descrever uma delas e opunha responsabilidade objetiva.',
'Responsável por procedimento técnico deixa de conferir um equipamento, embora tivesse tempo, capacidade e dever de fazê-lo. O descuido causa lesão previsível; ele não quis nem aceitou o resultado. Admitida a modalidade culposa no tipo aplicável, a falha descrita caracteriza:',[
'negligência, pela omissão de cautela exigível na execução da atividade.',
'imperícia, porque toda falha ocorrida em profissão técnica pressupõe falta de aptidão especializada.',
'dolo eventual, porque a previsibilidade objetiva do resultado basta para demonstrar sua aceitação.',
'imprudência, porque a ausência de conferência equivale necessariamente a uma atuação positiva arriscada.',
'caso fortuito, porque o resultado não foi desejado pelo responsável pelo procedimento.'
], 'A hipótese delimita omissão de cautela exigível: negligência. O caráter técnico da profissão não converte qualquer falha em imperícia, que envolve insuficiência de aptidão ou conhecimento técnico. Previsibilidade sem vontade ou aceitação do resultado não basta para dolo eventual, e a punição culposa depende de previsão legal.',[
'A descrição aponta descuido apesar de capacidade técnica, não deficiência dessa aptidão.',
'Previsibilidade objetiva não equivale a assentimento ao resultado.',
'A modalidade destacada é omissão de cautela, não ação positiva temerária.',
'Ausência de vontade do resultado não afasta a violação culposa de cuidado.'
]);
add(17,'CP, art. 20, caput','Dizia erro plenamente escusável, mas a explicação não resolvia a consequência concreta para a culpa.',
'Em área autorizada e após cumprir todas as cautelas exigíveis, caçador confunde pessoa inteiramente oculta por disfarce com animal. A prova fixa que o erro era inevitável e que não houve violação de dever de cuidado. Ele dispara e causa lesão. O erro de tipo descrito:',[
'exclui o dolo e, pelas premissas de inevitabilidade e ausência de culpa, não deixa punição culposa residual.',
'exclui o dolo, mas impõe punição culposa pelo resultado mesmo sem violação de dever de cuidado.',
'preserva o dolo, pois o desconhecimento recaía sobre a pessoa atingida e não sobre a proibição de lesionar.',
'reduz a pena por erro de proibição, pois o agente conhecia o dado fático e ignorava sua ilicitude.',
'preserva a tipicidade dolosa mediante equivalência entre pessoa e animal para o bem jurídico protegido.'
], 'O erro recai sobre elemento fático do tipo e exclui o dolo pelo art. 20. Embora a lei admita punição culposa quando prevista, ela exige culpa concreta. Fixados erro inevitável e observância das cautelas, não subsiste responsabilidade culposa. Isso difere de desconhecer a ilicitude de fatos corretamente percebidos.',[
'A possibilidade legal de modalidade culposa não dispensa culpa no caso concreto.',
'Desconhecer que o alvo é pessoa atinge elemento fático relevante do tipo.',
'O agente não percebia corretamente a situação fática, afastando a descrição de erro de proibição.',
'Pessoa e animal não são objetos equivalentes para o tipo de lesão corporal humana.'
]);
add(20,'CP, art. 23, III e parágrafo único','Reconhecimento simples com alternativas desconectadas da apreensão legal.',
'Servidor executa apreensão legalmente determinada, dentro de sua competência e dos limites necessários. Depois de concluída, por irritação, danifica bem sem relação com a medida. Ao examinar a justificante e a conduta posterior:',[
'o dever legal pode amparar a apreensão, mas não estende sua proteção ao dano intencional estranho à medida.',
'o dever legal abrange o dano posterior porque a origem funcional da intervenção justifica toda a sequência.',
'o dano posterior retira retroativamente a legalidade da apreensão, tornando ilícitos todos os atos anteriores.',
'o dever legal exclui o dolo do dano, mesmo constatada a vontade de praticá-lo depois da apreensão.',
'o caráter funcional exige tratar o dano como falha administrativa, impedindo exame de eventual crime.'
], 'O estrito cumprimento do dever legal exige observância de seus limites. A medida legítima não autoriza atos autônomos e intencionais alheios à execução do dever. O art. 23 também prevê responsabilidade por excesso doloso ou culposo; sua configuração e o tipo aplicável devem ser examinados sem apagar a legalidade da apreensão regular.',[
'A atuação funcional não concede autorização geral para dano alheio à medida.',
'O ato posterior não torna, por si, ilícita a apreensão antes praticada dentro da lei.',
'Justificante não é mecanismo para presumir ausência de dolo em conduta intencional autônoma.',
'Possível repercussão disciplinar não impede responsabilidade penal quando presentes seus requisitos.'
]);
add(23,'CP, art. 26, caput e parágrafo único','Diagnóstico e consequência eram recitados com distratores sem pressupostos próximos.',
'Dois agentes com doença mental são avaliados em relação ao momento do fato. Um era inteiramente incapaz de compreender a ilicitude; o outro mantinha capacidade parcial de compreensão e autodeterminação, reduzida pela doença. Pela disciplina do art. 26:',[
'o primeiro se enquadra na isenção de pena; para o segundo, pode caber redução de um a dois terços.',
'ambos se enquadram na isenção, porque o diagnóstico da doença afasta a relevância do grau de capacidade.',
'ambos se sujeitam à redução de um a dois terços, pois incapacidade total e parcial recebem o mesmo efeito.',
'o primeiro se sujeita à redução, e o segundo à isenção, pela graduação inversa da capacidade mental.',
'o primeiro permanece imputável se a incapacidade não persistir até a sentença, e o segundo responde sem redução.'
], 'O art. 26 exige verificar a capacidade ao tempo da ação ou omissão. Incapacidade inteira decorrente da condição legal conduz à isenção de pena; redução de capacidade pode autorizar diminuição de um a dois terços pelo parágrafo único. Diagnóstico isolado e estado mental apenas na data da sentença não substituem o exame exigido.',[
'A doença, por si, não iguala os efeitos de incapacidade total e parcial.',
'A incapacidade inteira se enquadra no caput, e não apenas na diminuição do parágrafo único.',
'Inverte as consequências legais para capacidade total e parcialmente comprometida.',
'A capacidade é referida ao tempo do fato, sem exigir persistência até a sentença para o caput.'
]);
add(24,'CP, arts. 4º e 27','Cenário isolado de dezessete anos tinha distrações manifestamente inviáveis.',
'Autor pratica a conduta lesiva um dia antes de completar dezoito anos. O resultado ocorre dois dias depois do aniversário, sem nova ação ou omissão do agente. Para a imputabilidade penal etária, deve-se adotar:',[
'a idade ao tempo da conduta, com sujeição à legislação especial apesar do resultado posterior à maioridade.',
'a idade na consumação pelo resultado, com aplicação da pena do Código Penal porque já havia dezoito anos.',
'a idade na sentença, com aplicação do Código Penal se o processo terminar depois da maioridade.',
'as duas idades cumulativamente, com pena do Código Penal reduzida pela menoridade na execução.',
'a idade no resultado para a pena e a idade na conduta para dispensar a disciplina da legislação especial.'
], 'O art. 4º fixa o tempo do crime na ação ou omissão; o art. 27 estabelece a inimputabilidade dos menores de dezoito anos e sua sujeição à legislação especial. O resultado posterior ao aniversário, sem conduta posterior, não modifica a idade relevante nem autoriza uma pena criminal reduzida em substituição ao regime especial.',[
'Troca a teoria da atividade pelo momento do resultado para aferir a idade relevante.',
'A maioridade na sentença não altera a idade ao tempo da conduta.',
'Não existe essa composição geral entre pena criminal e menoridade na conduta.',
'O resultado posterior não permite afastar o regime especial aplicável ao ato.'
]);
add(25,'CP, art. 28, § 1º','O antigo item repetia a isenção com alternativas desvinculadas das modalidades de embriaguez.',
'Pessoa ingere bebida adulterada sem saber que contém substância embriagante. Comprovam-se caso fortuito, embriaguez completa e incapacidade total de entendimento no momento do fato. Em comparação com a embriaguez voluntária comum:',[
'a hipótese pode isentar de pena pelo art. 28, § 1º, pois reúne origem fortuita e incapacidade integral.',
'a hipótese afasta apenas o dolo, preservando necessariamente punição culposa pelo mesmo resultado.',
'a hipótese impõe redução de um a dois terços, efeito reservado também à incapacidade integral fortuita.',
'a hipótese não repercute na imputabilidade, pois o art. 28 equipara embriaguez fortuita à voluntária.',
'a hipótese depende de a incapacidade permanecer no julgamento, ainda que fosse total no momento do fato.'
], 'A isenção do art. 28, § 1º, exige embriaguez completa proveniente de caso fortuito ou força maior e incapacidade inteira no tempo da ação ou omissão. Esses requisitos foram fixados. A embriaguez voluntária ou culposa comum não exclui a imputabilidade; incapacidade apenas parcial tem disciplina distinta no § 2º.',[
'A regra trata de isenção ligada à imputabilidade, sem impor punição culposa residual.',
'A incapacidade integral fortuita pertence ao § 1º, não à redução por capacidade parcial.',
'O caput e os parágrafos distinguem as origens e os graus de incapacidade.',
'O marco relevante é o momento do fato, não a persistência no julgamento.'
]);
add(26,'CP, art. 1º; tipicidade formal e estrutura analítica do delito','Pedia completar lei penal entre fontes não incriminadoras.',
'Uma conduta se ajusta à descrição abstrata de um tipo penal. A análise do caso ainda deverá verificar eventual causa de justificação e os demais pressupostos do delito. Nesse contexto, o reconhecimento da tipicidade formal:',[
'indica adequação à descrição legal, mas não resolve, isoladamente, ilicitude e culpabilidade no caso concreto.',
'demonstra ilicitude e culpabilidade, pois a correspondência textual incorpora os demais juízos do delito.',
'depende de condenação definitiva, já que antes dela não se pode comparar conduta e descrição legal.',
'equivale à lesão materialmente relevante, dispensando correspondência entre o fato e os elementos legais.',
'autoriza suprir elemento legal ausente por analogia incriminadora, se houver reprovação social equivalente.'
], 'Tipicidade formal é a adequação do fato ao modelo legal. Ela não torna dispensável examinar justificantes, culpabilidade e, quando pertinente, a dimensão material da tipicidade. O princípio da legalidade impede usar analogia para criar incriminação ou suprir elemento típico ausente em prejuízo do agente.',[
'A correspondência formal não torna automáticos os juízos posteriores.',
'A análise de adequação pode ser realizada antes de sentença, sem antecipar culpa definitiva.',
'Troca a adequação formal pela avaliação material da lesão.',
'Analogia em prejuízo do agente não supre a falta de elemento incriminador.'
]);
add(31,'CP, art. 23, parágrafo único; art. 18, parágrafo único','O item não exigia distinguir dolo, culpa e previsão legal na responsabilização pelo excesso.',
'Durante reação inicialmente legítima, agente ultrapassa por descuido o limite necessário e causa resultado que não quis nem aceitou. A prova caracteriza excesso culposo. Para responsabilizá-lo penalmente pelo resultado excedente:',[
'é preciso verificar a previsão de modalidade culposa no delito aplicável, além dos demais pressupostos dessa imputação.',
'basta a existência do resultado excedente para aplicar a pena da modalidade dolosa do delito correspondente.',
'é dispensável previsão de modalidade culposa, pois o art. 23 cria tipo culposo geral para qualquer resultado.',
'deve-se tratar todo o episódio como justificado, porque o início legítimo impede apurar o excesso posterior.',
'deve-se presumir dolo eventual pelo simples reconhecimento de que o limite necessário foi ultrapassado.'
], 'O art. 23 prevê responsabilidade por excesso doloso ou culposo, mas não cria um tipo culposo universal. Pelo art. 18, parágrafo único, a punição culposa exige previsão legal. O início da reação justificada não cobre o excesso, e sua constatação não autoriza presumir aceitação dolosa do resultado.',[
'O resultado, isoladamente, não permite imputar modalidade dolosa.',
'A regra de excesso não dispensa a previsão de punição culposa do delito.',
'A justificação inicial não ampara a parcela excedente da reação.',
'Excesso culposo não se converte em dolo eventual por presunção.'
]);
add(40,'CP, art. 28, § 2º','Repetia integralmente a questão 25 sobre incapacidade completa, sem objetivo próprio.',
'Embriaguez decorrente de força maior reduz, mas não elimina, a capacidade de compreensão e autodeterminação do agente no momento do fato. Comprovados esses dados, o efeito previsto no Código Penal é:',[
'possibilidade de redução da pena de um a dois terços, conforme a hipótese de capacidade parcialmente comprometida.',
'isenção de pena pelo § 1º, pois a origem involuntária dispensa incapacidade total para esse efeito.',
'redução obrigatória da pena à metade, sem consideração da extensão do comprometimento parcial.',
'preservação da pena sem redução, pois a força maior só tem relevância quando a embriaguez é completa.',
'exclusão da tipicidade formal, pois o comprometimento parcial elimina a descrição legal da conduta.'
], 'O art. 28, § 2º, permite reduzir a pena de um a dois terços quando a embriaguez proveniente de caso fortuito ou força maior impede a plena capacidade, sem a incapacidade integral do § 1º. Assim, origem fortuita e grau de comprometimento devem ser analisados conjuntamente.',[
'A isenção do § 1º exige incapacidade inteira, ausente no caso.',
'O dispositivo prevê faixa de um a dois terços, e não fração fixa de metade.',
'O § 2º disciplina expressamente o comprometimento parcial de origem fortuita.',
'Comprometimento de imputabilidade não elimina a adequação formal ao tipo.'
]);
add(50,'CP, art. 107, IV; distinção entre delito e punibilidade','A antiga pergunta só completava a sequência fato típico, ilicitude e culpabilidade; faltava objetivo de punibilidade.',
'Em caso sem regra de imprescritibilidade, reconhece-se prescrição regularmente consumada. O fato praticado continuava previsto em lei e a decisão não reconheceu legítima defesa nem erro de proibição. A consequência deve ser situada como:',[
'extinção da punibilidade, sem que isso signifique descriminalização do fato ou reconhecimento de uma justificante.',
'abolitio criminis, porque a perda do poder de punir retira a conduta do catálogo legal de crimes.',
'exclusão da ilicitude, porque o decurso do prazo torna a conduta permitida desde sua prática.',
'exclusão da culpabilidade, porque a passagem do tempo demonstra erro inevitável do agente.',
'simples redução da pena, porque a prescrição não impede aplicar sanção pelo fato prescrito.'
], 'A prescrição é causa de extinção da punibilidade no art. 107, IV. Não se confunde com lei que deixa de incriminar o fato, justificante ou exclusão da culpabilidade. A hipótese fixa a ocorrência regular da prescrição e afasta imprescritibilidade; não exige calcular prazo sem fornecer os marcos e dados necessários.',[
'A abolitio depende de mudança da incriminação legal, não do decurso de prazo prescricional.',
'Prescrição não torna a conduta originariamente justificada.',
'A passagem do tempo não demonstra erro de proibição ao tempo da ação.',
'A consequência legal é extinção da punibilidade, e não mera diminuição da pena.'
],{topic:'Punibilidade',area:'Prescrição e distinções estruturais'});
add(51,'CP, arts. 13, § 2º, e 121','O núcleo matar alguém era reproduzido entre tipos penais de bens jurídicos distantes.',
'Responsável contratual pela vigilância de uma piscina percebe pessoa sob sua proteção em risco de morte. Podendo agir, omite-se com intenção de que ela morra. A prova fixa que a atuação devida teria evitado o resultado. A imputação deve considerar:',[
'homicídio por omissão imprópria, diante do dever de garantia, da possibilidade de agir e do dolo fixados no caso.',
'omissão de socorro simples, pois a ausência de ação corporal impede imputar o resultado morte ao responsável.',
'homicídio culposo, pois o dever contratual de cuidado impede reconhecer intenção de matar por omissão.',
'abandono de incapaz em qualquer caso, pois o dever de vigilância afasta a relevância do dolo de matar.',
'atipicidade quanto à morte, pois dever de garantia penal não pode decorrer de responsabilidade assumida.'
], 'A omissão é penalmente relevante quando o agente devia e podia agir para evitar o resultado, inclusive por ter assumido responsabilidade de proteção. Com dolo de matar e evitabilidade do resultado fixados, a imputação é de homicídio omissivo impróprio. Não se reduz a omissão genérica de socorro nem se presume culpa em lugar do dolo comprovado.',[
'A posição de garante permite imputar o resultado, preenchidos os demais requisitos.',
'A origem contratual do dever não afasta o dolo de matar demonstrado.',
'O dolo homicida e os pressupostos do art. 13 não são substituídos pelo simples rótulo de abandono.',
'Assumir responsabilidade de proteção é uma das fontes legais do dever de agir.'
]);
add(52,'CP, art. 121-A, caput e § 1º','Pergunta de bem jurídico repetia o homicídio; não havia objetivo próprio de feminicídio no banco.',
'Em fato ocorrido em 2025, homem mata sua companheira em contexto comprovado de violência doméstica e familiar. A defesa sustenta que só haveria feminicídio mediante prova adicional de manifestação expressa de menosprezo à condição de mulher. Pelo art. 121-A:',[
'o contexto doméstico e familiar é hipótese legal de razões da condição do sexo feminino, sem exigir cumulação com menosprezo ou discriminação.',
'o contexto doméstico e familiar exige cumulação com menosprezo expresso, pois os dois incisos do § 1º são requisitos conjuntos.',
'o contexto doméstico autoriza apenas qualificadora do art. 121, porque o feminicídio não possui tipo penal autônomo.',
'o contexto doméstico deixa de ser relevante se a vítima mantinha união estável, pois o tipo exige casamento formal.',
'o contexto doméstico permite reconhecer feminicídio apenas quando a vítima havia obtido medida protetiva judicial.'
], 'Desde a Lei 14.994/2024, o feminicídio é tipo autônomo no art. 121-A. Seu § 1º contempla violência doméstica e familiar ou menosprezo ou discriminação à condição de mulher. Não se exige cumular as hipóteses, casamento formal ou medida protetiva prévia. O fato foi datado para afastar aplicação retroativa da disciplina mais gravosa.',[
'Os incisos descrevem hipóteses alternativas, e não requisitos cumulativos.',
'A disciplina vigente no fato descrito contém tipo autônomo de feminicídio.',
'O tipo não limita a violência doméstica e familiar ao casamento formal.',
'Medida protetiva anterior não é elementar necessária do feminicídio.'
],{topic:'Crimes contra a pessoa',area:'Feminicídio'});
add(53,'CP, art. 121, § 1º; art. 65, III, c','Completava injusta provocação com alternativas manifestamente incompatíveis.',
'Após injusta provocação da vítima, agente pratica homicídio doloso. A prova demonstra influência de emoção, mas afasta domínio de violenta emoção e reação logo em seguida. Não há relevante valor social ou moral. Quanto ao privilégio do art. 121, § 1º:',[
'não estão preenchidos os requisitos dessa modalidade de privilégio, sem excluir eventual exame de atenuante com pressupostos próprios.',
'está preenchido pelo simples nexo entre provocação e emoção, ainda que ausentes domínio e imediatidade.',
'está preenchido se a emoção for compreensível, pois a lei dispensa a injustiça da provocação e o domínio emocional.',
'fica convertido em homicídio culposo, porque a influência de emoção exclui a intenção de produzir a morte.',
'é substituído por exclusão da culpabilidade, pois a provocação injusta torna inexigível qualquer reação diversa.'
], 'Essa hipótese de privilégio exige domínio de violenta emoção logo em seguida à injusta provocação. Mera influência emocional e ausência de reação imediata não bastam. Isso não impede analisar a atenuante do art. 65, III, c, de requisitos próprios; emoção, por si, não elimina dolo nem culpabilidade.',[
'Reduz a exigência legal de domínio e imediatidade à mera relação com a provocação.',
'A hipótese legal não se baseia apenas na compreensibilidade subjetiva da emoção.',
'Influência emocional não transforma automaticamente dolo em culpa.',
'Provocação injusta não estabelece, por si, inexigibilidade de conduta diversa.'
]);
add(54,'CP, arts. 18 e 121, § 3º','Pedia identificar imperícia entre expressões de dolo sem aplicar a distinção.',
'Durante atividade não regida por tipo penal especial, agente prevê a possibilidade de causar uma morte, mas confia concretamente que conseguirá evitá-la. A prova afasta aceitação do resultado e demonstra violação de cuidado que causou a morte. O elemento subjetivo é compatível com:',[
'culpa consciente, pois houve previsão do resultado sem vontade ou aceitação de sua ocorrência.',
'dolo eventual, pois qualquer previsão de morte equivale a assumir o risco de produzi-la.',
'culpa inconsciente, pois confiar na não ocorrência significa não ter representado o resultado.',
'dolo direto, pois a violação do dever de cuidado demonstra que a morte era o objetivo da conduta.',
'ausência de culpa, pois a confiança na própria habilidade elimina a violação de cuidado comprovada.'
], 'Na culpa consciente, o agente prevê o resultado, mas confia em evitá-lo; no dolo eventual, assume o risco de sua produção. A prova do caso delimita a ausência de aceitação e a violação do dever de cuidado causalmente ligada à morte. Não basta previsão para presumir dolo, nem confiança para afastar culpa.',[
'Prever o resultado não equivale, sem mais, a aceitá-lo.',
'A previsão foi expressamente demonstrada, afastando culpa inconsciente.',
'Descumprimento de cuidado não demonstra finalidade homicida.',
'Confiança na evitação pode coexistir com violação culposa do dever de cuidado.'
]);
add(55,'CP, art. 122, § 7º','Perguntava qual bem era protegido, com distratores de patrimônio e administração.',
'Adulto presta dolosamente auxílio material para que adolescente de treze anos pratique suicídio. A morte ocorre e estão demonstrados o nexo da contribuição e os demais pressupostos de responsabilidade. Conforme a regra específica do art. 122, § 7º, o adulto responde:',[
'por homicídio, em razão da idade da vítima e do resultado morte na hipótese legal descrita.',
'pela forma básica do auxílio ao suicídio, pois a prática do ato final pela vítima impede aplicar a regra de homicídio.',
'pela forma de auxílio ao suicídio com resultado morte e mera duplicação por menoridade, sem aplicar a remissão ao homicídio.',
'por homicídio culposo, pois a execução do ato pela vítima impede reconhecer dolo na contribuição.',
'por participação em fato atípico, pois o suicídio não é incriminado em relação a quem o pratica.'
], 'O art. 122, § 7º, determina resposta pelo art. 121 quando a hipótese de resultado morte envolve menor de quatorze anos ou outras situações ali previstas. Por isso não se aplica simplesmente a forma básica de auxílio. A autonomia do ato da vítima não afasta a regra especial nem converte a contribuição dolosa em culpa.',[
'O § 7º prevê expressamente resposta por homicídio nessa situação.',
'A regra específica do § 7º determina resposta por homicídio, não mera duplicação da forma de auxílio com morte.',
'A contribuição foi dolosa; o ato final da vítima não gera conversão automática para culpa.',
'A inexistência de crime de suicídio da vítima não afasta a incriminação autônoma da contribuição.'
]);
add(56,'CP, art. 123','Reproduzia as elementares do infanticídio sem testar a influência do estado puerperal.',
'Mãe mata o próprio filho logo após o parto. A perícia e as demais provas afastam influência do estado puerperal sobre a conduta. Não há outra causa especial de enquadramento. Para distinguir infanticídio de homicídio:',[
'a proximidade temporal com o parto não substitui a influência do estado puerperal exigida pelo art. 123.',
'a proximidade temporal basta para o art. 123, pois a influência puerperal é presumida sem possibilidade de prova contrária.',
'a condição de mãe basta para o art. 123, ainda que o fato ocorra fora do período relacionado ao parto.',
'a proximidade com o parto determina redução por semi-imputabilidade, ainda que não se comprove diminuição da capacidade.',
'a influência só seria relevante para graduar a pena, pois não integra as condições de caracterização do infanticídio.'
], 'O art. 123 exige que a mãe mate o próprio filho durante ou logo após o parto sob influência do estado puerperal. Maternidade e proximidade temporal não dispensam essa influência. Afastada a elementar, deve-se examinar homicídio conforme os dados do caso, e não presumir infanticídio ou atipicidade.',[
'A influência puerperal é elementar a ser verificada, não presunção irrefutável.',
'A qualidade de mãe não dispensa os demais elementos temporais e psíquicos.',
'Semi-imputabilidade também exige seus pressupostos próprios; não decorre automaticamente da proximidade do parto.',
'A influência integra a definição do tipo, não apenas a dosimetria.'
]);
add(57,'CP, arts. 125 e 126, parágrafo único','Pedia número de artigo entre crimes estranhos, sem aferir validade do consentimento.',
'Terceiro provoca aborto em gestante de treze anos que havia manifestado concordância. Não se configura hipótese legal de aborto não punido. Para a responsabilidade do terceiro, a manifestação da gestante:',[
'não produz o efeito do consentimento válido do art. 126; aplica-se a pena do art. 125 por força da regra especial de idade.',
'determina o art. 126 sem ressalvas, pois a concordância de fato basta para o consentimento penalmente relevante.',
'torna a conduta do terceiro atípica, pois transfere integralmente à gestante a responsabilidade pelo aborto.',
'converte a conduta em auxílio ao suicídio, porque a gestante não possui idade para consentir em aborto.',
'afasta o art. 125 se o terceiro desconhecia a lei, mesmo sabendo que a gestante tinha treze anos.'
], 'O parágrafo único do art. 126 manda aplicar a pena do art. 125 nas situações especiais ali previstas, inclusive a de idade abrangida pela norma. A gestante de treze anos não fornece o consentimento válido exigido para a disciplina ordinária do aborto consentido. Concordância fática não dispensa os requisitos legais.',[
'O próprio parágrafo único limita a eficácia do consentimento nessa situação etária.',
'A concordância não elimina a incriminação da atuação do terceiro.',
'A falta de consentimento juridicamente eficaz não modifica o fato para auxílio ao suicídio.',
'Conhecimento da idade e desconhecimento da lei não tornam automaticamente aplicável o art. 126 comum.'
]);
add(58,'CP, art. 128, I e II','O antigo comando tornava a resposta evidente ao opor vida da gestante a testemunhas e autoridades.',
'Uma equipe compara duas hipóteses do art. 128: aborto médico sem outro meio de salvar a vida da gestante e aborto médico em gravidez resultante de estupro. Quanto à disciplina expressa do inciso II, distingue-o a exigência de:',[
'consentimento da gestante ou, quando incapaz, de seu representante legal, sem previsão de autorização judicial como requisito textual.',
'sentença condenatória definitiva pelo estupro, em substituição ao consentimento da gestante capaz.',
'autorização judicial prévia, que constitui a condição expressamente acrescentada pelo inciso II.',
'risco de morte da gestante cumulativo com a origem da gravidez, mesmo que haja consentimento válido.',
'manifestação do representante legal em todos os casos, inclusive quando a gestante é plenamente capaz.'
], 'O inciso II prevê gravidez resultante de estupro e consentimento da gestante ou, quando incapaz, de seu representante legal. Não exige textualmente condenação do autor, autorização judicial ou sua concordância. O inciso I trata de ausência de outro meio para salvar a vida da gestante; não se deve transformar as hipóteses em requisitos cumulativos.',[
'Condenação definitiva do autor não é exigência textual nem substitui o consentimento previsto.',
'Autorização judicial não aparece como condição do inciso II.',
'As hipóteses dos incisos I e II não são cumulativas.',
'Para gestante capaz, o inciso II prevê seu consentimento, e não representação obrigatória em todos os casos.'
]);
add(59,'CP, art. 129, caput e § 1º','O enunciado definia lesão corporal e pedia seu nome entre tipos desconectados.',
'Agressão dolosa causa enfermidade transitória comprovada, sem ferimento externo. A perícia afasta perigo de vida, incapacidade superior a trinta dias e demais resultados qualificadores. Quanto à materialidade típica da lesão corporal:',[
'a ofensa à saúde pode caracterizar lesão corporal, sem exigir ferida externa ou resultado qualificador.',
'a ausência de ferida externa impede lesão corporal, restando vias de fato mesmo comprovada alteração da saúde.',
'a enfermidade caracteriza lesão gravíssima, porque qualquer doença causada por agressão equivale a enfermidade incurável.',
'a transitoriedade torna o fato atípico, pois o art. 129 exige alteração permanente da integridade ou da saúde.',
'a comprovação da enfermidade transforma a agressão em tentativa de homicídio, independentemente de intenção de matar.'
], 'O art. 129 protege tanto a integridade corporal quanto a saúde. Uma enfermidade transitória pode realizar o tipo básico mesmo sem lesão externa. Os resultados dos §§ 1º e 2º exigem demonstração própria; alteração de saúde não prova, isoladamente, dolo homicida, incurabilidade ou permanência.',[
'Ofensa à saúde não depende de ferida visível para constituir lesão.',
'Enfermidade transitória não equivale à enfermidade incurável do § 2º.',
'Permanência é relevante para resultados específicos, não requisito geral do caput.',
'Tentativa de homicídio exige os elementos correspondentes, inclusive dolo de matar.'
]);
add(60,'CP, art. 129, § 1º, I','A duração da incapacidade era seguida de classificações sem semelhança conceitual.',
'Após lesão dolosa, pessoa sem emprego remunerado fica comprovadamente incapaz por quarenta dias de realizar suas atividades habituais lícitas. Não houve outro resultado qualificador. Para o art. 129, § 1º, I:',[
'a ausência de emprego não afasta a lesão grave, pois ocupações habituais não se restringem ao trabalho remunerado.',
'a ausência de emprego impede lesão grave, pois ocupações habituais significa profissão com remuneração comprovada.',
'a duração de quarenta dias determina lesão gravíssima, porque supera o limite da incapacidade temporária grave.',
'a incapacidade só qualifica se houver afastamento permanente, ainda que as atividades não sejam remuneradas.',
'a incapacidade deve ser substituída por prova de perda de renda, pois o dispositivo mede dano patrimonial da agressão.'
], 'O § 1º, I, considera a incapacidade para ocupações habituais por mais de trinta dias. Essas ocupações incluem atividades lícitas ordinárias, sem exigir vínculo de emprego ou remuneração. Não se confunde essa incapacidade temporária com incapacidade permanente para o trabalho nem com comprovação de prejuízo de renda.',[
'A rubrica legal não se limita à profissão remunerada.',
'Mais de trinta dias configura essa hipótese de lesão grave, não gravíssima pela duração isolada.',
'O inciso não exige permanência da incapacidade.',
'O resultado qualificador é incapacidade funcional, não perda financeira.'
]);
add(61,'CP, art. 129, § 1º, III, e § 2º, III','Pedia o rótulo gravíssima após copiar a definição e opunha áreas estranhas.',
'Dois laudos sobre lesões dolosas descrevem resultados distintos. No primeiro, a função de um membro permanece utilizável, mas definitivamente reduzida; no segundo, a função está inteiramente inutilizada. A distinção legal adequada é:',[
'debilidade permanente como resultado grave no primeiro; inutilização como resultado gravíssimo no segundo.',
'resultado gravíssimo em ambos, pois qualquer redução permanente equivale à inutilização integral da função.',
'resultado grave em ambos, pois a permanência não permite distinguir debilidade e inutilização funcional.',
'resultado gravíssimo no primeiro e grave no segundo, pela maior relevância penal da função ainda reduzida.',
'resultado básico no primeiro e grave no segundo, porque apenas a perda anatômica caracteriza lesão gravíssima.'
], 'O art. 129 distingue debilidade permanente de membro, sentido ou função (§ 1º, III) de perda ou inutilização (§ 2º, III). A hipótese delimita redução permanente versus inutilização integral da função, evitando equiparar qualquer comprometimento a perda. A forma gravíssima não depende exclusivamente de amputação anatômica.',[
'Redução de capacidade utilizável não equivale necessariamente à inutilização integral.',
'A lei atribui categorias diferentes aos resultados delimitados.',
'Inverte a classificação de debilidade e inutilização.',
'Inutilização da função também pode caracterizar a forma gravíssima sem perda anatômica.'
]);
add(62,'CP, arts. 19 e 129, § 3º','O tipo era recitado com pouco contraste entre preterdolo e homicídio.',
'Autor agride para lesionar, sem querer a morte nem assumir seu risco. A morte decorre da lesão e lhe é imputável ao menos culposamente, conforme a prova. Para distinguir lesão seguida de morte de homicídio doloso, é decisivo que:',[
'o dolo se dirige à lesão e a morte é resultado não querido nem aceito, imputável ao menos a título de culpa.',
'a morte seja desejada como finalidade secundária, desde que a agressão tenha começado com intenção de lesionar.',
'o agente aceite a morte como possível consequência, pois o dolo eventual integra a lesão seguida de morte.',
'o resultado morte decorra causalmente da agressão, dispensada qualquer verificação de culpa sobre esse resultado.',
'o agente não tenha agido dolosamente em nenhum momento, caracterizando uma sequência inteiramente culposa.'
], 'A lesão seguida de morte do § 3º tem dolo no antecedente lesivo e resultado morte não querido nem assumido, imputável ao menos por culpa, conforme o art. 19. Se há dolo direto ou eventual de matar, muda o enquadramento. A causalidade não basta para responsabilização objetiva pelo resultado agravador.',[
'Querer a morte, ainda que como finalidade secundária, é incompatível com a premissa do § 3º.',
'Aceitação do risco de matar corresponde a dolo eventual quanto à morte.',
'O art. 19 impede agravação pelo resultado sem imputação ao menos culposa.',
'A hipótese exige dolo de lesionar, e não conduta inteiramente culposa.'
]);
add(63,'CP, arts. 130 e 131','A chave apenas nomeava o tipo repetido no comando.',
'Pessoa contaminada por moléstia venérea, ciente dessa condição, expõe outra ao contágio por ato libidinoso. Não pretende transmitir a doença e não há contágio efetivo. Considerando a figura básica do art. 130:',[
'a exposição descrita pode consumar o delito, sem exigir efetivo contágio nem o fim específico de transmitir.',
'a falta de contágio afasta a consumação, porque o art. 130 exige doença efetivamente transmitida à vítima.',
'a ausência de propósito de transmitir afasta o tipo básico, pois esse fim específico é elementar de toda sua aplicação.',
'o conhecimento da própria contaminação é dispensável, bastando que qualquer participante tenha doença transmissível.',
'o ato libidinoso deve ser substituído por violência física, pois o art. 130 só tutela exposição mediante agressão.'
], 'O tipo básico do art. 130 pune a exposição ao contágio venéreo por relação sexual ou ato libidinoso, sabendo ou devendo saber o agente que está contaminado. Não exige transmissão efetiva. O propósito de transmitir tem disciplina própria, não sendo requisito de toda figura básica; o art. 131 tem estrutura e finalidade específicas.',[
'A consumação da exposição não depende do efetivo contágio.',
'Confunde o fim específico de transmitir com os requisitos da figura básica.',
'O tipo exige o vínculo subjetivo com a contaminação própria previsto na lei.',
'A lei prevê relação sexual ou ato libidinoso, sem essa substituição obrigatória por violência.'
]);
add(64,'CP, art. 132, caput','Oferecia crimes contra bens totalmente distintos para identificar a exposição a perigo.',
'Para amedrontar colega, agente pratica ato que o expõe comprovadamente a perigo direto e iminente de grave lesão. Não há dano efetivo nem dolo de lesionar ou matar; nenhum crime mais grave incide sobre o mesmo fato. No exame do art. 132:',[
'o perigo concreto pode realizar o tipo, que tem aplicação subsidiária se o fato não constituir crime mais grave.',
'a ausência de lesão impede consumação, pois o tipo exige ofensa corporal efetivamente produzida pelo perigo.',
'a ausência de dolo de lesionar torna o fato necessariamente culposo, afastando dolo de exposição a perigo.',
'a finalidade de amedrontar transforma o fato exclusivamente em ameaça, mesmo demonstrado perigo físico direto.',
'a subsidiariedade obriga aplicar cumulativamente o art. 132 a todo crime mais grave surgido do mesmo perigo.'
], 'O art. 132 exige exposição a perigo direto e iminente, não lesão efetiva. Pode haver dolo de perigo sem dolo de dano, conforme a hipótese. Sua subsidiariedade expressa afasta a aplicação quando o mesmo fato constitui crime mais grave; não determina cumulação automática de tipos pelo mesmo núcleo.',[
'O tipo de perigo não exige efetiva lesão para consumar-se.',
'Dolo de perigo e dolo de dano são distintos.',
'A finalidade indicada não apaga a exposição física concreta descrita.',
'Subsidiariedade não significa cumulação obrigatória com o delito mais grave.'
]);
add(65,'CP, art. 133','A relação de cuidado era copiada sem distinguir incapacidade concreta e incapacidade civil.',
'Cuidador abandona deliberadamente adulto sob sua responsabilidade, acamado e incapaz de se proteger dos riscos concretos do local. A vítima é civilmente capaz e fica exposta a perigo, mas não sofre lesão. Para o abandono de incapaz:',[
'a incapacidade de defesa diante dos riscos é relevante, sem exigir interdição civil ou efetiva lesão para o tipo básico.',
'a capacidade civil impede o delito, pois incapaz no art. 133 significa pessoa formalmente interditada.',
'a ausência de lesão impede consumação, embora estejam presentes a relação de cuidado e o perigo do abandono.',
'a relação de cuidado afasta o art. 133, que se dirige exclusivamente ao socorro prestado por estranhos.',
'a maioridade exige enquadrar o fato como omissão de socorro comum, independentemente do dever especial assumido.'
], 'O art. 133 considera pessoa incapaz, por qualquer motivo, de defender-se dos riscos do abandono e exige relação de cuidado, guarda, vigilância ou autoridade. Incapacidade concreta de defesa não se confunde com incapacidade civil ou menoridade. A forma básica envolve exposição a perigo; lesão e morte são resultados agravadores próprios.',[
'A incapacidade é aferida em relação aos riscos do abandono, não apenas ao estado civil.',
'A forma básica não depende de lesão efetiva.',
'A relação especial de cuidado é requisito do art. 133, e não motivo de exclusão.',
'Maioridade não elimina o dever especial nem impõe a figura comum de omissão.'
]);
add(66,'CP, art. 135','A ausência de socorro era contraposta a crimes sem relação com a situação.',
'Transeunte encontra pessoa ferida em grave perigo. Aproximar-se exigiria atravessar área eletrificada, com risco pessoal; ele, porém, pode acionar imediatamente a autoridade pública em segurança. Deliberadamente, não presta assistência nem pede socorro. Pelo art. 135:',[
'o risco que afasta a assistência direta não justifica deixar de solicitar o socorro seguro e disponível da autoridade.',
'o risco da aproximação afasta também o dever de solicitar auxílio, mesmo que o chamado não ofereça risco pessoal.',
'a omissão só é típica se a vítima morrer, pois o pedido de socorro não integra o tipo básico.',
'o pedido de socorro seria irrelevante, pois o tipo exige que o próprio transeunte execute pessoalmente o resgate.',
'a ausência de vínculo anterior com a vítima impede omissão de socorro, que exige relação especial de guarda.'
], 'O art. 135 contempla a assistência possível sem risco pessoal e o pedido de socorro à autoridade pública nas situações descritas. A impossibilidade segura de resgate direto não dispensa acionar auxílio quando isso é viável sem risco. O tipo comum não exige posição anterior de garante nem resultado morte para sua forma básica.',[
'A justificativa para não se aproximar não alcança o chamado seguro que era possível.',
'A forma básica não depende da morte e prevê a omissão de pedir auxílio.',
'Solicitar socorro da autoridade é conduta expressamente contemplada.',
'A figura comum de socorro não exige relação especial de cuidado prévia.'
]);
add(67,'CP, art. 136','A identificação era imediata, com opções patrimoniais e de fé pública.',
'Responsável pela disciplina de aluno sob sua vigilância priva-o deliberadamente de cuidados indispensáveis como forma de punição, expondo concretamente sua saúde a perigo. Não pretende causar sofrimento intenso próprio de tortura nem produzir lesão, que não ocorre. O caso permite reconhecer:',[
'maus-tratos, pelo abuso disciplinar com exposição a perigo dentro da relação de autoridade e finalidade educativa.',
'lesão corporal consumada, pois o perigo à saúde equivale necessariamente à ofensa corporal efetiva.',
'omissão de socorro comum, pois a finalidade disciplinar elimina a relação especial de autoridade.',
'conduta atípica, pois o poder de disciplina torna penalmente permitida a privação de cuidados indispensáveis.',
'abandono de incapaz necessariamente, pois qualquer abuso disciplinar exige o abandono físico da pessoa.'
], 'O art. 136 exige relação de autoridade, guarda ou vigilância e finalidade de educação, ensino, tratamento ou custódia, com exposição a perigo pelas condutas previstas. O abuso disciplinar descrito preenche esse núcleo. A finalidade não autoriza privar de cuidados indispensáveis; não se presume lesão efetiva, abandono ou o dolo específico delimitado para outra figura.',[
'Exposição a perigo não equivale à lesão efetiva exigida pelo tipo de dano.',
'A relação e a finalidade especiais apontam para maus-tratos, sem serem eliminadas pela punição.',
'Poder disciplinar não legitima os meios abusivos previstos no art. 136.',
'Maus-tratos não exige abandono físico nem se converte automaticamente no art. 133.'
]);
add(68,'CP, art. 137','Recitava o tipo e oferecia a palavra rixa como resposta sem verificar a exceção.',
'Três pessoas entram em luta recíproca e tumultuária. Uma quarta intervém exclusivamente para separar os contendores, sem aderir à agressão. Ao aplicar o art. 137 à quarta pessoa, a análise correta é:',[
'a intervenção exclusivamente separadora está fora da participação punível em rixa prevista no dispositivo.',
'a presença física no tumulto basta para participação punível, ainda que a atuação tenha sido só de separação.',
'a finalidade de separar reduz a pena de rixa, mas não afasta a participação típica no episódio.',
'a intervenção transforma a rixa em concurso necessário de quatro autores, pelo aumento do número de presentes.',
'a intervenção só deixa de ser rixa se o terceiro comprovar que não teve qualquer contato físico com os envolvidos.'
], 'O art. 137 ressalva quem participa para separar os contendores. A hipótese fixa atuação exclusivamente separadora, sem adesão ao confronto. Presença e contato físico necessário à separação não equivalem, por si, a participação agressiva nem se limitam a fundamentar uma redução de pena.',[
'Presença física não substitui adesão à participação que o tipo pune.',
'A ressalva legal afasta a participação punível, não é simples minorante.',
'Quem apenas separa não se torna autor pela contagem dos presentes.',
'Contato físico de separação não é, por si, participação na luta.'
]);
add(69,'CP, art. 138, caput e § 1º','Definição literal e padrão previsível de resposta nominal.',
'Em reunião com terceiros, agente atribui falsamente a uma pessoa a autoria de furto determinado, narrando circunstâncias concretas e sabendo que a acusação é falsa. Para distinguir os crimes contra a honra, a imputação descrita corresponde a:',[
'calúnia, porque atribui falsamente fato determinado definido como crime, ultrapassando mera qualidade ofensiva.',
'difamação, porque a presença de terceiros exclui a calúnia e torna irrelevante o caráter criminoso do fato.',
'injúria, porque toda ofensa verbal dirigida a uma pessoa se limita à proteção de sua dignidade subjetiva.',
'ameaça, porque a falsa acusação de crime equivale à promessa de causar mal futuro à pessoa acusada.',
'denunciação caluniosa, porque atribuir crime a inocente em reunião já equivale a provocar investigação estatal.'
], 'Atribuir falsamente fato determinado definido como crime configura o núcleo da calúnia. A hipótese fixa falsidade conhecida e comunicação a terceiros, distinguindo-se da qualidade depreciativa própria da injúria e da imputação de fato ofensivo não criminoso da difamação. Acusar não se confunde com prometer mal futuro ou assumir falsa identidade.',[
'A comunicação a terceiros não exclui calúnia; a imputação criminosa falsa é decisiva.',
'O meio verbal não elimina a distinção entre imputação de fato e qualidade ofensiva.',
'Não foi descrita promessa de mal futuro, mas atribuição de fato passado.',
'Não houve provocação de investigação ou procedimento estatal pelo agente; a comunicação em reunião não equivale a essa instauração.'
]);
add(70,'CP, art. 139, caput e parágrafo único','Pergunta nominal não examinava verdade do fato e limites da exceção.',
'Agente divulga a colegas fato determinado da vida privada de pessoa sem função pública, com intenção de atingir sua reputação. O fato é ofensivo, mas não criminoso, e sua veracidade está comprovada. Não há causa de justificação. Na análise de difamação:',[
'a veracidade não afasta, por si, a tipicidade, e a exceção da verdade não tem cabimento geral nessa hipótese privada.',
'a veracidade afasta o tipo porque a falsidade é elementar de toda imputação ofensiva à reputação.',
'a veracidade converte o fato em injúria, pois a difamação exige ausência de circunstâncias concretas.',
'a prova da verdade é admitida de modo geral contra qualquer ofendido, independentemente de função pública.',
'a ausência de crime imputado impede difamação, pois o art. 139 exige fato criminoso e ofensivo simultaneamente.'
], 'A difamação consiste em imputar fato ofensivo à reputação, sem exigir sua falsidade ou caráter criminoso. A exceção da verdade do parágrafo único é restrita ao ofendido funcionário público e à ofensa relativa às funções. A hipótese afasta essa situação e causas de justificação, impedindo concluir pela atipicidade apenas porque o fato era verdadeiro.',[
'A falsidade não é elementar geral do art. 139.',
'Injúria não decorre da verdade de um fato determinado; a estrutura da imputação continua relevante.',
'O parágrafo único não autoriza essa defesa universal.',
'Exigência de imputação criminosa falsa é própria da calúnia, não da difamação.'
]);
add(71,'CP, art. 140, caput','Pedia definição entre alternativas de furto e constrangimento.',
'Em conversa reservada, sem atribuir qualquer episódio concreto, agente dirige à vítima qualificações depreciativas destinadas a humilhá-la. A ofensa não utiliza elementos de raça, cor, etnia, religião, idade ou deficiência. O núcleo descrito é de:',[
'injúria simples, por atingir a dignidade ou o decoro mediante qualificações ofensivas, sem imputação de fato determinado.',
'calúnia, porque a humilhação pessoal dispensa a atribuição de fato definido como crime.',
'difamação, porque a ofensa à dignidade prescinde de fato determinado e de repercussão na reputação perante terceiros.',
'ameaça, porque a intenção de humilhar corresponde à intenção de anunciar mal injusto e grave.',
'atipicidade, porque crimes contra a honra exigem que a ofensa seja divulgada a terceiros.'
], 'A injúria do art. 140 atinge dignidade ou decoro e pode consistir em qualificações depreciativas, sem imputação de fato determinado. A hipótese distingue esse núcleo dos fatos imputados na calúnia e difamação e não apresenta conteúdo próprio de figura especial. Não se exige divulgação a terceiros para toda ofensa à honra.',[
'A calúnia exige imputação falsa de fato definido como crime.',
'A difamação se estrutura como imputação de fato ofensivo à reputação.',
'Humilhação presente não equivale a anúncio de mal futuro.',
'A injúria pode consumar-se com o conhecimento da vítima, sem divulgação a terceiros.'
]);
add(72,'CP, art. 138, § 3º, III','A exceção da verdade era escolhida como rótulo sem aplicar uma exceção legal.',
'Querelado por calúnia pretende demonstrar que o ofendido praticou o crime de ação pública que lhe imputou. Entretanto, esse ofendido já foi absolvido daquele mesmo crime por sentença irrecorrível. À luz do art. 138, § 3º:',[
'a prova da verdade não é admitida nessa hipótese, em razão da absolvição irrecorrível pelo crime imputado.',
'a prova da verdade é admitida porque a ação pública afasta todas as restrições legais à exceção.',
'a absolvição permite a prova da verdade se o querelado declarar não ter participado do processo anterior.',
'a absolvição converte a imputação em injúria, ficando dispensado examinar a exceção da verdade.',
'a prova da verdade deve reabrir o processo absolutório como efeito necessário da defesa na queixa por calúnia.'
], 'O art. 138, § 3º, III, excepciona a admissibilidade da prova da verdade quando o ofendido foi absolvido por sentença irrecorrível do crime imputado, embora de ação pública. A regra não depende de participação do querelado no processo anterior nem transforma automaticamente a imputação em outro crime contra a honra.',[
'O inciso III incide justamente apesar de o crime imputado ser de ação pública.',
'A restrição não depende de identidade de partes ou participação do querelado no feito anterior.',
'A absolvição anterior não altera por si a estrutura de imputação do fato criminoso.',
'A exceção não funciona como reabertura obrigatória de absolvição definitiva.'
]);
add(73,'CP, art. 143, caput e parágrafo único','O efeito da retratação era contrastado com punições sem base e não tratava do meio de divulgação.',
'Após difamação praticada em meio de comunicação, o querelado se retrata de forma cabal antes da sentença. A vítima deseja que a retratação use o mesmo meio empregado na ofensa. Segundo o art. 143:',[
'a retratação pode isentar de pena e deve ocorrer pelo mesmo meio se assim desejar o ofendido, na hipótese legal.',
'a retratação exige anuência do ofendido para produzir qualquer efeito, ainda que cabal e anterior à sentença.',
'a retratação deve ocorrer apenas nos autos, pois a lei veda reproduzi-la no meio utilizado para a ofensa.',
'a retratação opera como redução de pena em um terço, mantendo condenação punitiva pela difamação retratada.',
'a retratação só tem efeito antes do recebimento da queixa, marco que substitui a referência legal à sentença.'
], 'O art. 143 prevê isenção de pena pela retratação cabal de calúnia ou difamação antes da sentença. Seu parágrafo único disciplina o mesmo meio de comunicação se assim desejar o ofendido. Essa escolha do meio não se confunde com exigir aceitação da vítima como condição geral da retratação nem com reparação civil automática.',[
'A escolha do meio não cria requisito geral de aceitação para toda retratação.',
'O parágrafo único contempla retratação pelo mesmo meio nas condições descritas.',
'O efeito previsto é isenção de pena, não uma fração fixa de redução.',
'O marco legal é anterioridade à sentença, não ao recebimento da queixa.'
]);
add(74,'CP, art. 146, caput','Reproduzia o constrangimento ilegal sem exigir análise de finalidade coercitiva.',
'Sem crédito, interesse patrimonial ou autorização legal, agente usa grave ameaça para obrigar pessoa a assinar declaração que não tem dever jurídico de fornecer. A assinatura é obtida. No recorte entre ameaça e constrangimento ilegal:',[
'a ameaça funciona como meio de compelir a fazer o que a lei não manda, realizando o núcleo do constrangimento descrito.',
'o fato permanece ameaça simples, pois a obtenção da assinatura não interfere na finalidade coercitiva do agente.',
'o fato é exercício arbitrário das próprias razões, embora o agente não pretenda satisfazer qualquer pretensão.',
'o fato é extorsão necessariamente, pois toda assinatura imposta representa vantagem econômica indevida.',
'o consentimento ao assinar torna o fato permitido, ainda que a declaração tenha sido obtida pela grave ameaça.'
], 'O art. 146 alcança compelir mediante violência, grave ameaça ou redução da resistência a fazer o que a lei não manda ou deixar de fazer o que permite. Aqui a ameaça é instrumento de coerção efetivada. A hipótese não fornece finalidade patrimonial de extorsão nem satisfação de pretensão própria para exercício arbitrário das próprias razões.',[
'A finalidade e a efetivação da coerção distinguem o caso da ameaça autônoma.',
'O exercício arbitrário exige finalidade de satisfazer pretensão, ausente na hipótese.',
'A assinatura não demonstra necessariamente vantagem econômica, expressamente afastada.',
'Adesão obtida mediante grave ameaça não equivale a consentimento legitimador.'
]);
add(75,'CP, art. 147, caput e § 2º','O comando era a transcrição da ameaça e os distratores envolviam furto e contágio.',
'Em episódio isolado entre dois homens sem contexto de criminalidade organizada, agente anuncia mal injusto e grave apto a intimidar a vítima. Não exige que ela faça algo, não inicia execução de lesão e não reitera contatos. Para a figura comum de ameaça:',[
'não é necessário executar o mal anunciado, e a persecução depende de representação na hipótese delimitada.',
'a consumação depende de começar a executar o mal, e a representação só pode ser feita após esse início.',
'o episódio configura perseguição, porque a ameaça isolada já satisfaz o requisito de reiteração de contatos.',
'a consumação exige que a vítima cumpra uma ordem, e a representação é dispensada quando o mal é grave.',
'o fato configura constrangimento ilegal consumado, embora não tenha havido finalidade de impor conduta à vítima.'
], 'O art. 147 pune a ameaça de mal injusto e grave; não é preciso executar esse mal. Seu § 2º mantém representação como regra, com exceção legal relativa à violência de gênero, ausente no caso. Reiteração de perseguição e finalidade de constranger a uma conduta não podem ser presumidas de todo anúncio intimidatório.',[
'Executar o mal não é requisito para a ameaça consumada descrita.',
'Perseguição exige reiteração, que foi afastada.',
'Ameaça comum não exige cumprimento de ordem, e gravidade do mal não dispensa representação por si.',
'Falta a finalidade coercitiva de impor fazer ou deixar de fazer indicada no art. 146.'
]);
add(76,'CP, art. 148, caput e § 1º, III','Pedia o bem jurídico entre opções de fé pública e patrimônio.',
'Em fato sem circunstâncias especiais de qualificação, agente mantém dolosamente pessoa adulta trancada por duas horas contra sua vontade e depois a libera. Não há intenção patrimonial. Quanto ao cárcere privado:',[
'a duração inferior a quinze dias não afasta o tipo básico; superar esse prazo é uma hipótese qualificadora própria.',
'a duração inferior a quinze dias impede consumação, pois esse prazo é elementar do tipo básico.',
'a liberação voluntária antes de quinze dias configura desistência voluntária de crime ainda não consumado.',
'a ausência de finalidade patrimonial impede o art. 148, que exige vantagem econômica decorrente da restrição.',
'a ausência de deslocamento entre locais impede o delito, pois trancar a vítima não realiza privação de liberdade típica.'
], 'O art. 148 pune a privação da liberdade mediante sequestro ou cárcere privado. Não exige duração superior a quinze dias para a forma básica nem deslocamento da vítima ou vantagem econômica. O prazo superior a quinze dias é hipótese qualificadora; a liberação posterior não desfaz a consumação já ocorrida.',[
'Confunde a qualificadora temporal com requisito do caput.',
'A privação já se consumara; libertar depois não configura desistência da execução não consumada.',
'Finalidade econômica não é elementar da figura básica do art. 148.',
'O cárcere privado pode ocorrer sem deslocamento espacial da vítima.'
]);
add(77,'CP, art. 149, caput','Era preenchimento da palavra trabalho com alternativas sem sentido equivalente.',
'Fiscalização comprova submissão deliberada de trabalhadores a condições degradantes, em intensidade apta a caracterizar a violação descrita no art. 149. Eles podiam sair fisicamente do local e não tinham dívida com o empregador. Para a tipicidade:',[
'restrição de locomoção e dívida não são cumulativamente exigidas para a modalidade de condições degradantes prevista no caput.',
'a possibilidade de sair afasta todas as modalidades do art. 149, mesmo comprovadas condições degradantes.',
'a ausência de dívida impede o tipo, pois ela é elementar comum às quatro modalidades do caput.',
'as condições degradantes precisam acompanhar trabalhos forçados e jornada exaustiva para adquirir relevância penal.',
'a liberdade física transforma necessariamente o fato em mera infração trabalhista, apesar da intensidade típica fixada.'
], 'O art. 149 descreve modalidades alternativas, como trabalhos forçados, jornada exaustiva, condições degradantes e restrição de locomoção por dívida. Não exige cumulação entre elas. A hipótese fixa a intensidade típica das condições degradantes: não trata de qualquer irregularidade trabalhista, mas também não exige confinamento físico ou dívida para essa modalidade.',[
'A possibilidade de saída não elimina a modalidade degradante comprovada.',
'Dívida está ligada a uma das modalidades, não é elementar de todas.',
'As formas do caput não precisam ocorrer cumulativamente.',
'A ausência de barreira física não reduz automaticamente a violação típica a ilícito trabalhista.'
]);
add(78,'CP, art. 150, caput e § 4º, III','A transcrição do tipo era contraposta a crimes sem contato conceitual.',
'À noite, sem flagrante, desastre ou necessidade de socorro, particular permanece contra a vontade do responsável em sala profissional reservada, onde não há acesso público. Alega que não se trata de residência. Para o art. 150:',[
'o compartimento não aberto ao público onde se exerce profissão também está abrangido pela proteção legal de casa.',
'a proteção se limita ao lugar usado para dormir, ficando todo ambiente profissional fora do conceito legal.',
'a entrada inicialmente permitida autoriza permanecer mesmo depois de retirada a permissão pelo responsável.',
'a proteção depende da propriedade do imóvel, não podendo ser invocada por responsável que apenas o utiliza.',
'a ausência de portas residenciais transforma a permanência indevida em fato atípico, mesmo em sala reservada.'
], 'O art. 150 abrange entrar ou permanecer indevidamente, e seu § 4º inclui compartimento não aberto ao público onde alguém exerce profissão ou atividade. A proteção não se limita à moradia nem depende de o responsável ser proprietário. Permissão inicial de entrada não autoriza permanência contra a vontade de quem de direito.',[
'O conceito penal de casa inclui a sala profissional reservada indicada.',
'O tipo também pune permanecer contra a vontade de quem de direito.',
'A proteção não é reservada ao proprietário registral do imóvel.',
'A destinação profissional reservada não depende de aparência arquitetônica residencial.'
]);
add(79,'CP, art. 151, caput; Lei 6.538/1978, art. 40, caput e § 2º','A explicação antiga citava só o CP para devassa sem delimitar a incidência da lei postal.',
'Sem autorização ou justificativa, particular abre e lê carta fechada enviada pelos Correios a outra pessoa; depois a fecha e entrega ao destinatário, sem dano adicional. Considerando a disciplina da violação de correspondência postal na Lei 6.538/1978:',[
'a devassa indevida do conteúdo pode consumar o delito mesmo com entrega posterior e sem dano adicional demonstrado.',
'a entrega posterior impede consumação, porque a violação exige que a carta deixe definitivamente de chegar ao destinatário.',
'a ausência de dano adicional torna a conduta atípica, pois o dano é requisito comum da forma básica.',
'a leitura só se torna típica quando o conteúdo é divulgado a terceiros, pois conhecer a carta sem divulgação é indiferente.',
'a abertura é permitida se o envelope for novamente fechado, porque a proteção se limita à integridade material da embalagem.'
], 'Para correspondência postal, o art. 40 da Lei 6.538/1978 disciplina a devassa indevida do conteúdo de correspondência fechada dirigida a outrem. Entrega posterior não desfaz a violação já praticada; dano a outrem tem disciplina de aumento no § 2º, não é requisito da figura básica. Não se exige divulgação pública do conteúdo.',[
'A devassa do conteúdo não exige sonegação definitiva da carta.',
'Dano adicional não é elementar da forma básica indicada.',
'A divulgação não é necessária para a devassa indevida consumada.',
'O objeto protegido inclui o sigilo do conteúdo, não apenas o envelope.'
]);
add(80,'CP, arts. 153, caput, e 154','A resposta nominal não distinguia divulgação de documento de segredo conhecido por profissão.',
'Destinatário de documento particular confidencial, recebido fora de qualquer função ou profissão, divulga dolosamente seu conteúdo sem justa causa. A divulgação tem aptidão para causar dano a outrem, mas o prejuízo ainda não se concretizou. No recorte dos crimes de segredo:',[
'a hipótese pode realizar o art. 153, que exige possibilidade de dano e não vínculo profissional como fonte do conhecimento.',
'a ausência de dano concretizado afasta o art. 153, pois sua consumação exige prejuízo efetivamente consumado.',
'a falta de vínculo profissional torna o fato atípico, pois todo crime de divulgação de segredo exige conhecimento pelo ofício.',
'a condição de destinatário autoriza divulgar, pois o dever penal de sigilo se limita a quem obteve documento clandestinamente.',
'a confidencialidade torna aplicável necessariamente o art. 154, ainda que o conhecimento não decorra de função ou profissão.'
], 'O art. 153 alcança divulgação sem justa causa de conteúdo de documento particular ou correspondência confidencial de que se é destinatário ou detentor, com potencial de dano. Não se exige prejuízo já materializado. O art. 154 tem pressuposto próprio de conhecimento em razão de função, ministério, ofício ou profissão, ausente na hipótese.',[
'O art. 153 usa aptidão para produzir dano, não exige sua concretização.',
'A fonte profissional é requisito próprio de outra figura, não de toda divulgação do art. 153.',
'Ser destinatário não constitui autorização geral para divulgação danosa sem justa causa.',
'Confidencialidade não substitui o vínculo de conhecimento qualificado do art. 154.'
]);
add(120,'CP, arts. 171, § 2º, III, e 179','O cenário antigo era defraudação de penhor, mas chave e explicação o chamavam de fraude à execução e citavam inciso incorreto.',
'Devedor já citado em execução judicial, para frustrá-la, simula dívida que não existe e assim desvia bens que responderiam pela obrigação. Não há bem dado em penhor nem outra fraude especial. No recorte entre as figuras patrimoniais indicadas, trata-se de:',[
'fraude à execução do art. 179, cuja descrição inclui simular dívidas para fraudar a execução.',
'defraudação de penhor do art. 171, § 2º, III, porque qualquer bem que responde por dívida constitui garantia pignoratícia.',
'apropriação indébita, porque o devedor transforma em próprios os bens que já integravam seu patrimônio.',
'estelionato pela entrega de coisa diversa da ajustada, porque a dívida simulada substitui o objeto de uma compra.',
'fato patrimonial atípico, porque fraude à execução só possui consequências civis, sem tipo correspondente no Código Penal.'
], 'O art. 179 tipifica fraudar execução por alienação, desvio, destruição, dano a bens ou simulação de dívidas. O caso contém execução em curso e simulação fraudulenta. Defraudação de penhor é figura distinta do art. 171, § 2º, III, ligada à garantia pignoratícia. A responsabilidade patrimonial geral por uma dívida não constitui, por si, penhor sobre os bens do devedor.',[
'Responsabilidade patrimonial geral não equivale a constituição de penhor.',
'Não foi descrita apropriação de coisa alheia móvel recebida em posse ou detenção.',
'Não há entrega de coisa diversa ajustada em negócio de compra.',
'O art. 179 prevê expressamente a figura penal, além de possíveis efeitos civis.'
]);

const ownedPlanPath='relatorios/Plano_Penal_Ajustes_2026-12-11.json';
const sourceSubject=fs.existsSync(ownedPlanPath)?JSON.parse(fs.readFileSync(ownedPlanPath)):JSON.parse(fs.readFileSync('relatorios/Pendencias_Ingles_Direitos_2026-12-10.json')).subjects.find(s=>s.subjectId==='direito-penal');
const expected=sourceSubject.lots[0].items;
if(rows.length!==50||new Set(rows.map(r=>r.n)).size!==50||expected.some(x=>!rows.some(r=>r.n===x.number)))throw Error('Divergência dos 50 itens previstos');
const previous=new Map(questionBank.questions.filter(q=>q.subjectId==='direito-penal').map(q=>[q.number,q]));
let items;
for(let attempt=0;attempt<10000;attempt++){
 items=rows.map(r=>{if(r.options.length!==5||r.reasons.length!==4)throw Error('Alternativas inválidas '+r.n);const opts=r.options.map((text,i)=>({text,correct:i===0,reason:i===0?r.explanation:r.reasons[i-1]}));for(let i=4;i>0;i--){const j=randomInt(i+1);[opts[i],opts[j]]=[opts[j],opts[i]];}const old=previous.get(r.n);return{question:{...old,...r.classification,stem:r.stem,options:opts.map((o,i)=>({letter:'ABCDE'[i],text:o.text})),answer:'ABCDE'[opts.findIndex(o=>o.correct)],explanation:r.explanation,contentVersion:'penal-ajustes-20261211-l1'},decision:'rewrite_after_individual_reading',finding:r.finding,previousClassification:{topic:old.topic,area:old.area},classificationChanged:!!r.classification,legalBasis:r.basis,rationales:opts.map((o,i)=>({letter:'ABCDE'[i],correct:o.correct,reason:o.reason}))};});
 const answers=items.map(x=>x.question.answer),counts=[...'ABCDE'].map(l=>answers.filter(a=>a===l).length);let run=1,max=1;for(let i=1;i<answers.length;i++){run=answers[i]===answers[i-1]?run+1:1;max=Math.max(max,run);}if(counts.every(n=>n>=8&&n<=12)&&max<=3)break;items=null;
}
if(!items)throw Error('Gabarito não balanceado');
fs.writeFileSync('dist/assets/penal-ajustes-lote1.js','// Primeiro lote de Direito Penal: revisão editorial e precisão legal de 50 itens.\nexport const penalAjustesLote1 = '+JSON.stringify(items.map(x=>x.question),null,2)+';\n');
const sources=['https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3914.htm','https://www.planalto.gov.br/ccivil_03/leis/l6538.htm'];
fs.writeFileSync('relatorios/Autoria_Penal_Ajustes_Lote_1_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline:'fec7a59',count:50,method:'Leitura integral dos 50 originais, decisão por item, reescrita autônoma, cotejo legal, razões específicas para os quatro distratores e embaralhamento persistido. Não há preenchimento automático de alternativas. Segunda leitura antes de publicar.',sources,normativeCutoff:'2026-12-11',classificationChanges:[{number:50,reason:'Introduzir objetivo próprio de punibilidade e distinguir prescrição das categorias da teoria do delito.'},{number:52,reason:'Substituir repetição do bem jurídico do homicídio por feminicídio autônomo, dentro de crimes contra a pessoa.'}],limits:'Não certifica dificuldade uniforme nem encerra os demais 200 itens da matéria. Os 100 provisoriamente preservados ainda exigem conferência documentada antes do fechamento.',items},null,2)+'\n');
const planPath='relatorios/Plano_Penal_Ajustes_2026-12-11.json';
if(!fs.existsSync(planPath))fs.writeFileSync(planPath,JSON.stringify({date:'2026-12-11',baseline:'fec7a59',sourcePlan:'Pendencias_Ingles_Direitos_2026-12-10.json',subjectId:'direito-penal',total:250,selected:150,provisionallyPreserved:100,status:'in_progress',priorities:sourceSubject.priorities,lots:sourceSubject.lots.map(l=>({lot:l.lot,count:l.count,status:'planned',items:l.items})),provisionalPreservationChecks:sourceSubject.preservedVerificationBatches??null,remaining:{candidateLots:3,candidateQuestions:150,provisionalItemsNotYetRead:100},notes:'Candidatos de triagem não são automaticamente erros jurídicos. O primeiro lote contém 50 decisões de reescrita após leitura. Demais lotes e os 100 itens provisoriamente preservados ainda não foram revalidados nesta etapa. A inclusão de punibilidade e feminicídio começa no lote 1 e será conferida na cobertura final; não se promete cobertura integral a partir de uma questão por tema.'},null,2)+'\n');
console.log(JSON.stringify({count:items.length,distribution:Object.fromEntries([...'ABCDE'].map(l=>[l,items.filter(x=>x.question.answer===l).length]))}));
