// Reparos pontuais identificados na conferência solicitada das listas.
const lista='https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/lista-substancias';
const rdc103='https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=8542&cod_modulo=310&link=S&numeroAto=00000103&orgao=RDC%2FDC%2FANVISA%2FMS&seqAto=000&tipo=RDC&valorAno=2016';
export function repararListasFarmacia(q){
 const common={referenceDate:'2026-11-30',contentVersion:'farmacia-listas-reparo-20261130'};
 if(q.id==='farmacia-164')return {...q,...common,explanation:'C1 abrange outras substâncias sujeitas a controle especial, conforme substâncias e adendos vigentes. C2, C3 e C5 possuem escopos próprios. A antiga C4 de antirretrovirais foi excluída pela RDC 103/2016 e não deve ser tratada como lista vigente.',reference:'Anexo I da Portaria 344/1998 e histórico Anvisa; RDC 103/2016, exclusão da Lista C4. '+lista+' | '+rdc103};
 if(q.id==='farmacia-166')return {...q,...common,stem:'Na estrutura histórica da Portaria nº 344/1998, antes da exclusão da Lista C4 pela RDC 103/2016, essa lista abrangia substâncias:',explanation:'Historicamente, C4 reunia antirretrovirais. A RDC 103/2016 excluiu a lista e revogou as disposições específicas de controle correspondentes. A resposta descreve a redação antiga, sem afirmar controle especial vigente para toda a classe.',reference:'RDC 103/2016, arts. 1º e 4º; histórico oficial da exclusão de C4. '+rdc103+' | '+lista};
 if(q.id==='farmacia-169')return {...q,...common,stem:'No Anexo I da Portaria nº 344/1998 atualizado, observados os adendos pertinentes, a distinção geral entre as listas E e F é:',options:[
 {letter:'A',text:'E: precursores químicos industriais; F: retinoides sistêmicos sob Receita de Controle Especial.'},
 {letter:'B',text:'E: plantas e fungos proscritos; F: substâncias de uso proscrito, nos termos das listas e adendos.'},
 {letter:'C',text:'E: substâncias imunossupressoras; F: substâncias anabolizantes sob receituário específico.'},
 {letter:'D',text:'E: entorpecentes sujeitos à Notificação A; F: psicotrópicos sujeitos à Notificação B.'},
 {letter:'E',text:'E: antirretrovirais de controle especial; F: anorexígenos sujeitos à Notificação B2.'}
 ],explanation:'E identifica plantas e fungos proscritos capazes de originar substâncias entorpecentes e/ou psicotrópicas. F reúne substâncias de uso proscrito. A interpretação deve observar listas, adendos e regimes específicos vigentes, sem confundir esses grupos com dispensação comum mediante receita.',reference:'Anexo I, títulos das listas E e F e respectivos adendos; histórico vigente disponibilizado pela Anvisa em 30/11/2026. '+lista};
 return q;
}
