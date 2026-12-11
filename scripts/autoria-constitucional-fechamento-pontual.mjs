import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const temp='dist/assets/.constitucional-fechamento-baseline.mjs';
if(fs.existsSync(temp))throw new Error('Arquivo temporário já existe');
fs.writeFileSync(temp,execFileSync('git',['show','6b4786d:dist/assets/questions.js'],{encoding:'utf8',maxBuffer:25*1024*1024}));
let questionBank;
try{({questionBank}=await import(pathToFileURL(process.cwd()+'/'+temp)));}finally{fs.unlinkSync(temp);}
const before=questionBank.questions.find(q=>q.subjectId==='direito-constitucional'&&q.number===173);
const question={...before,stem:'Servidor administrativo comum do Executivo municipal não se enquadra em hipótese constitucional ou jurisprudencial especial. Propõe-se remuneração acima do subsídio do Prefeito, mas abaixo do subsídio dos Ministros do STF. Na aplicação do art. 37, XI, a referência geral ao STF:',options:[
{letter:'A',text:'torna suficiente o valor proposto, pois o limite municipal só se aplica ao próprio Prefeito e a seus Secretários.'},
{letter:'B',text:'elimina os limites federativos específicos quando a remuneração tiver sido aprovada em lei municipal.'},
{letter:'C',text:'não afasta o limite do subsídio do Prefeito aplicável ao caso; estar abaixo da referência geral não basta para validar a proposta.'},
{letter:'D',text:'autoriza usar o subsídio do Governador no Município sempre que este for superior ao do Prefeito.'},
{letter:'E',text:'permite aplicar o limite dos desembargadores do Tribunal de Justiça ao servidor indicado, por integrar Município situado no Estado.'}
],answer:'C',explanation:'O art. 37, XI, contém referência geral ao STF e limites próprios, entre eles o subsídio do Prefeito no âmbito municipal. Na situação delimitada de servidor administrativo comum do Executivo municipal, a remuneração não se legitima apenas por ficar abaixo do STF se ultrapassa o limite municipal pertinente.',contentVersion:'constitucional-fechamento-20261211'};
const item={question,decision:'closure_refinement',reason:'A questão 44 já identifica o teto geral; a antiga 173 repetia essencialmente a operação. Mantém-se o núcleo de remuneração, mudando para aplicação do limite municipal sem renumerar.',legalBasis:'CF, art. 37, XI',rationales:[
{letter:'A',correct:false,reason:'O limite municipal não é restrito à remuneração pessoal do Prefeito e dos Secretários.'},
{letter:'B',correct:false,reason:'Lei municipal deve observar o limite constitucional aplicável e não o elimina.'},
{letter:'C',correct:true,reason:question.explanation},
{letter:'D',correct:false,reason:'O subsídio do Governador não substitui livremente o limite do Prefeito nesse caso.'},
{letter:'E',correct:false,reason:'O caso exclui hipótese especial: o limite dos desembargadores não se aplica ao servidor administrativo municipal pela simples localização do Município.'}
]};
fs.writeFileSync('dist/assets/constitucional-fechamento-pontual.js','// Refinamento final da questão 173 para evitar duplicação de operação com a 44.\nexport const constitucionalFechamentoPontual = '+JSON.stringify([question],null,2)+';\n');
fs.writeFileSync('relatorios/Constitucional_Fechamento_Pontual_2026-12-11.json',JSON.stringify({date:'2026-12-11',baseline:'6b4786d',count:1,source:'https://planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',items:[item]},null,2)+'\n');
