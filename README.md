# Question for All

PWA offline de questões de concurso, com filtros por matéria e assunto, resolução sequencial ou aleatória, explicações após a confirmação da resposta e registro local de desempenho.

## Publicação

O projeto é estático. No Vercel, mantenha dist como diretório de saída. Não há instalação ou build necessários.

## Atualização do banco

O banco publicado é composto por dist/assets/questions.js e pelos módulos importados de lotes e revisões. Os scripts parse-questions.mjs e refine-questions.mjs pertencem ao fluxo histórico de geração: executá-los isoladamente sobrescreve o arquivo de integração atual e exige reconstruir as revisões posteriores.

Para manutenção do banco atual:

1. Consulte o plano e os relatórios mais recentes da matéria em relatorios.
2. Altere apenas os IDs previstos, registre a autoria e atualize a versão do conteúdo quando houver mudança de sentido.
3. Integre o módulo em questions.js, atualize as referências de versão do app/HTML e o cache em sw.js.
4. Execute o verificador específico do lote e a conferência técnica: node scripts/verificar-site-pendencias-20261212.mjs. Esta última usa os dados e contagens desta revisão; deve acompanhar expansões futuras.
5. Publique o commit e compare os arquivos servidos no Vercel com os arquivos locais.

A conferência de 12/12/2026 e seus limites estão em relatorios/Pendencias_Site_2026-12-12.json.
