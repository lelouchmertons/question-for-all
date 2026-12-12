# Conferência de pendências do site — 12/12/2026

O banco tem **5.350 questões em 10 matérias**. As contagens declaradas correspondem aos registros carregados e a numeração é contínua em cada matéria. Nenhum registro estruturalmente inválido, ID repetido ou questão completa exatamente duplicada foi detectado nesta conferência. Isso não comprova ausência de semelhanças pedagógicas ou erros de conteúdo.

## O que resta

- **Direito Processual Penal:** os 61 provisórios foram conferidos individualmente após esta análise inicial: 60 reformulados e um preservado. Não resta pendência editorial mapeada dessa matéria; consulte Fechamento_Processual_Penal_Ajustes_2026-12-12.json.
- **Validação prática em navegador:** scroll, teclado, layout desktop/móvel, instalação e uso offline. A verificação desta sessão usou as funções reais do app em uma VM com DOM/armazenamento isolados; não avaliou renderização nem eventos nativos do navegador.

## O que foi corrigido nesta conferência

- O cartão da home ainda tinha “5 matérias” fixo. Passou a mostrar 10 e a acompanhar dinamicamente o número de matérias do banco.
- Português 734 tinha comando ambíguo, admitindo presente e pretérito em alternativas gramaticais. O comando agora pede expressamente o pretérito perfeito. Alternativas e gabarito C foram preservados; a nova versão não herda respostas do conteúdo anterior.
- O README foi atualizado porque seu roteiro histórico de geração sobrescreve o arquivo que integra as revisões atuais.

Na conferência inicial, as outras 5.349 questões ficaram iguais. A publicação foi confirmada por comparação de 90 arquivos do Vercel com os locais, todos HTTP 200 e correspondentes.

## Planos encerrados nos registros mais recentes

Matemática, Português, Farmácia (incluindo os três complementos da Portaria 344), Criminalística, Medicina Legal, Inglês, Constitucional, Penal e Administrativo possuem registros de conclusão de seus respectivos planos. Planos amplos antigos não devem ser somados outra vez a esses fechamentos.

Esta conferência não voltou a resolver todas as questões dessas matérias. Também não certifica cobertura literal integral do edital original de farmacêutico quando o documento integral não está disponível.

## Conferências técnicas aprovadas

Filtros e progresso por matéria; diversidade de assuntos nos simulados das dez matérias; ordem das matérias; respostas ocultas e estado pendente; encerramento automático; tempo e estatísticas; salvamento sem duplicar; preservação do histórico; revisão de erros e retorno aos resultados sem abrir configurações.

Todos os módulos importados existem e estão relacionados no cache offline. O JavaScript carregado soma aproximadamente 7,6 MB sem compressão em 87 módulos: é um ponto para medir carregamento no navegador, não uma causa demonstrada de lentidão no scroll.

Evidências: Pendencias_Site_2026-12-12.json, Estrutura_Site_2026-12-12.json, Verificacao_Tecnica_Site_2026-12-12.json e Publicacao_Conferencia_Site_2026-12-12.json.
