const fonte = { titulo: 'Edital de abertura — Cebraspe', url: 'https://cdn.cebraspe.org.br/concursos/inss_22/arquivos/ED_1_INSS_22_ABERTURA.PDF', local: 'Itens 7 e 8, pp. 15–17; item 10.2.4, p. 20; programa, pp. 26–27.' };

export const EDITAL = {
  id: 'edital-inss', status: 'atual_conferida',
  titulo: 'Edital nº 1 – INSS, de 12 de setembro de 2022',
  publicacao: '2022-09-15', consolidacao: null, banca: 'Cebraspe', fontes: [fonte],
  verificacao: { consultaEm: '2026-12-08', resultado: 'Matriz conferida contra o edital de abertura fornecido.', fontes: [fonte] },
  discursiva: { questoes: 0, maxPontos: 0, descricao: 'A primeira etapa é objetiva. O curso de formação inclui duas questões discursivas de até 15 linhas.' },
  alternativasPorQuestao: 2,
};
export const DISCIPLINAS = [
  { id: 'PORT', sigla: 'PT', nome: 'Língua Portuguesa', grupo: 'Conhecimentos básicos', questoes: null, itensBloco: 50, peso: 1, notas: [], topicos: [
    ["PORT-01", "Interpretação de textos", "1 Compreensão e interpretação de textos."],
    ["PORT-05", "Tipologia textual", "2 Tipologia textual."],
    ["PORT-07", "Ortografia", "3 Ortografia oficial."],
    ["PORT-08", "Acentuação", "4 Acentuação gráfica."],
    ["PORT-03", "Classes de palavras", "5 Emprego das classes de palavras."],
    ["PORT-09", "Crase", "6 Emprego do sinal indicativo de crase."],
    ["PORT-04", "Sintaxe", "7 Sintaxe da oração e do período."],
    ["PORT-10", "Pontuação", "8 Pontuação."],
    ["PORT-11", "Concordância", "9 Concordância nominal e verbal."],
    ["PORT-12", "Regência", "10 Regências nominal e verbal."],
    ["PORT-02", "Significação das palavras", "11 Significação das palavras."],
    ["PORT-13", "Correspondência oficial", "12 Redação de correspondências oficiais (conforme Manual de Redação da Presidência da República)."],
  ] },
  { id: 'ETIC', sigla: 'ET', nome: 'Ética no Serviço Público', grupo: 'Conhecimentos básicos', questoes: null, itensBloco: 50, peso: 1, notas: [], topicos: [
    ["ETIC-01", "Ética no Executivo federal", "1 Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal: Decreto nº 1.171/1994 e Decreto nº 6.029/2007 e suas alterações.", "normativo"],
  ] },
  { id: 'CONST', sigla: 'DC', nome: 'Noções de Direito Constitucional', grupo: 'Conhecimentos básicos', questoes: null, itensBloco: 50, peso: 1, notas: [], topicos: [
    ["CONST-01", "Direitos e garantias fundamentais", "1 Direitos e garantias fundamentais: direitos e deveres individuais e coletivos; direito à vida, à liberdade, à igualdade, à segurança e à propriedade; direitos sociais; nacionalidade; cidadania; garantias constitucionais individuais; garantias dos direitos coletivos, sociais e políticos.", "normativo"],
    ["CONST-02", "Administração pública na Constituição", "2 Administração pública (artigos de 37 a 41, capítulo VII, Constituição Federal de 1988).", "normativo"],
  ] },
  { id: 'ADM', sigla: 'DA', nome: 'Noções de Direito Administrativo', grupo: 'Conhecimentos básicos', questoes: null, itensBloco: 50, peso: 1, notas: [], topicos: [
    ["ADM-01", "Estado, governo e administração", "1 Estado, governo e administração pública: conceitos, elementos, poderes e organização; natureza, fins e princípios.", "normativo"],
    ["ADM-02", "Fontes e princípios", "2 Direito administrativo: conceito, fontes e princípios.", "normativo"],
    ["ADM-03", "Organização da União", "3 Organização administrativa da União; administração direta e indireta.", "normativo"],
    ["ADM-04", "Agentes públicos", "4 Agentes públicos: espécies e classificação; poderes, deveres e prerrogativas; cargo, emprego e função públicos; Regime Jurídico Único (Lei nº 8.112/1990 e suas alterações): provimento, vacância, remoção, redistribuição e substituição; direitos e vantagens; regime disciplinar; responsabilidade civil, criminal e administrativa.", "normativo"],
    ["ADM-05", "Poderes administrativos", "5 Poderes administrativos: poder hierárquico; poder disciplinar; poder regulamentar; poder de polícia; uso e abuso do poder.", "normativo"],
    ["ADM-06", "Atos administrativos", "6 Ato administrativo: validade, eficácia; atributos; extinção, desfazimento e sanatória; classificação, espécies e exteriorização; vinculação e discricionariedade.", "normativo"],
    ["ADM-07", "Serviços públicos", "7 Serviços Públicos: conceito, classificação, regulamentação e controle; forma, meios e requisitos; delegação: concessão, permissão, autorização.", "normativo"],
    ["ADM-08", "Controle e responsabilidade", "8 Controle e responsabilização da administração: controle administrativo; controle judicial; controle legislativo; responsabilidade civil do Estado. Lei nº 8.429/1992 e suas alterações.", "normativo"],
    ["ADM-09", "Processo administrativo", "9 Lei nº 9.784/1999 (Lei do Processo Administrativo).", "normativo"],
  ] },
  { id: 'INFO', sigla: 'IN', nome: 'Noções de Informática', grupo: 'Conhecimentos básicos', questoes: null, itensBloco: 50, peso: 1, notas: [], topicos: [
    ["INFO-01", "Internet e intranet", "1 Conceitos de Internet e intranet."],
    ["INFO-02", "Ferramentas e procedimentos", "2 Conceitos básicos e modos de utilização de tecnologias, ferramentas, aplicativos e procedimentos de informática."],
    ["INFO-03", "LibreOffice", "3 Conceitos e modos de utilização de aplicativos para a edição de textos, planilhas e apresentações com a suíte de escritório LibreOffice."],
    ["INFO-04", "Windows 7 e 10", "4 Conceitos e modos de utilização de sistemas operacionais Windows 7 e 10."],
    ["INFO-05", "Navegação e correio eletrônico", "5 Noções básicas de ferramentas e aplicativos de navegação e correio eletrônico."],
    ["INFO-06", "Segurança e proteção", "6 Noções básicas de segurança e proteção: vírus, worms e derivados."],
  ] },
  { id: 'RLM', sigla: 'RL', nome: 'Raciocínio Lógico-Matemático', grupo: 'Conhecimentos básicos', questoes: null, itensBloco: 50, peso: 1, notas: [], topicos: [
    ["RLM-01", "Proposições e conectivos", "1 Conceitos básicos de raciocínio lógico: proposições; valores lógicos das proposições; sentenças abertas; número de linhas da tabela-verdade; conectivos; proposições simples; proposições compostas."],
    ["RLM-02", "Tautologia", "2 Tautologia."],
    ["RLM-03", "Conjuntos", "3 Operação com conjuntos."],
    ["RLM-04", "Porcentagens", "4 Cálculos com porcentagens."],
  ] },
  { id: 'PREV', sigla: 'CE', nome: 'Conhecimentos Específicos', grupo: 'Conhecimentos específicos', questoes: 70, itensBloco: 70, peso: 1, notas: [], topicos: [
    ["PREV-01", "Seguridade social", "1 Seguridade Social. 1.1 Origem e evolução legislativa no Brasil. 1.2 Conceituação. 1.3 Organização e princípios constitucionais.", "normativo"],
    ["PREV-02", "Legislação previdenciária", "2 Legislação Previdenciária. 2.1 Conteúdo, fontes, autonomia. 2.2 Aplicação das normas previdenciárias. 2.2.1 Vigência, hierarquia, interpretação e integração.", "normativo"],
    ["PREV-03", "Segurados do RGPS", "3 Regime Geral de Previdência Social. 3.1 Segurados obrigatórios, 3.2 Filiação e inscrição. 3.3 Conceito, características e abrangência: empregado, empregado doméstico, contribuinte individual, trabalhador avulso e segurado especial. 3.4 Segurado facultativo: conceito, características, filiação e inscrição. 3.5 Trabalhadores excluídos do Regime Geral.", "normativo"],
    ["PREV-04", "Empresa e empregador doméstico", "4 Empresa e empregador doméstico: conceito previdenciário.", "normativo"],
    ["PREV-05", "Financiamento", "5 Financiamento da Seguridade Social. 5.1 Receitas da União. 5.2 Receitas das contribuições sociais: dos segurados, das empresas, do empregador doméstico, do produtor rural, do clube de futebol profissional, sobre a receita de concursos de prognósticos, receitas de outras fontes. 5.3 Salário de contribuição. 5.3.1 Conceito. 5.3.2 Parcelas integrantes e parcelas não integrantes. 5.3.3 Limites mínimo e máximo. 5.3.4 Contribuições inferiores ao salário mínimo e complementação de contribuições. 5.3.5 Reajustamento. 5.4 Arrecadação e recolhimento das contribuições destinadas à seguridade social. 5.4.1 Competência do INSS e da Secretaria da Receita Federal do Brasil. 5.4.2 Obrigações da empresa e demais contribuintes. 5.4.3 Prazo de recolhimento. 5.4.4 Recolhimento fora do prazo: juros, multa e atualização monetária.", "normativo"],
    ["PREV-06", "Decadência e prescrição", "6 Decadência e prescrição.", "normativo"],
    ["PREV-07", "Crimes contra a seguridade", "7 Crimes contra a seguridade social.", "normativo"],
    ["PREV-08", "Recursos administrativos", "8 Recurso das decisões administrativas.", "normativo"],
    ["PREV-09", "Plano de benefícios", "9 Plano de Benefícios da Previdência Social: beneficiários, espécies de prestações, benefícios, disposições gerais e específicas, períodos de carência, salário de benefício, renda mensal do benefício, reajustamento do valor dos benefícios.", "normativo"],
    ["PREV-10", "Qualidade de segurado", "10 Manutenção, perda e restabelecimento da qualidade de segurado.", "normativo"],
    ["PREV-11", "Serviços previdenciários", "11 Serviços Previdenciários 11.1. Serviço social. 11.2 Reabilitação profissional", "normativo"],
    ["PREV-12", "Benefícios de legislações especiais", "12 Benefícios decorrentes de legislações especiais. 12.1 Pensão especial – Síndrome de Talidomida - Lei nº 7.070/1982 e suas alterações. 12.2. Pensão especial dos seringueiros - Lei nº 7.986/1989 e suas alterações. 12.3. Pensão especial de ex-combatente – Lei nº 8.059/1990. 12.4. Pensão especial às vítimas de hemodiálise de Caruaru - Lei nº 9.422/1996. 12.5. Pensão vitalícia às vítimas do CÉSIO 137 – Lei nº 9.425/1996. 12.6. Aposentadoria e pensão excepcional ao anistiado político - Lei nº 10.559/2002 e suas alterações. 12.7 Pensão especial às pessoas atingidas pela hanseníase – Lei nº 11.520/2007. 12.8 Pensão especial destinada a crianças com Síndrome Congênita do Zika Vírus – Lei nº 13.985/2020.", "normativo"],
    ["PREV-13", "Seguro-defeso", "13 Seguro desemprego pescador artesanal – Seguro defeso – Lei nº 10.779/2003, Decreto nº 8.424/2015 e suas alterações.", "normativo"],
    ["PREV-14", "Assistência social", "14 Lei Orgânica da Assistência Social – LOAS. 14.1 Benefício de prestação continuada – BPC/LOAS. 14.2 Auxílio-Inclusão. 14.3 Lei nº 8.742/1993 e suas alterações. 14.4 Lei nº 14.176/2021 e suas alterações. 14.5 Decreto nº 6.214/2007.", "normativo"],
    ["PREV-15", "Regimes próprios e contagem recíproca", "15 Regimes Próprios de Previdência Social (União, estados, Distrito Federal e municípios). 15.1 Certidão de Tempo de Contribuição. 15.2 Contagem recíproca. 15.3 Compensação previdenciária. 15.4 Lei nº 9.796/1999 e suas alterações. 15.4 Decreto nº 10.188/2019 e suas alterações.", "normativo"],
    ["PREV-16", "Emenda Constitucional nº 103", "16 Emenda Constitucional nº 103/2019.", "normativo"],
    ["PREV-17", "Lei Complementar nº 142", "17 Lei Complementar nº 142/2013.", "normativo"],
    ["PREV-18", "Lei nº 8.212", "18 Lei nº 8.212/1991 e suas alterações.", "normativo"],
    ["PREV-19", "Lei nº 8.213", "19 Lei nº 8.213/1991 e suas alterações.", "normativo"],
    ["PREV-20", "Regulamento da Previdência Social", "20 Decreto nº 3.048/1999 e suas alterações.", "normativo"],
    ["PREV-21", "Instrução Normativa nº 128", "21 Instrução Normativa PRES/INSS nº 128/2022 (publicada no Diário Oficial da União de 29/3/2022, Edição: 60, Seção: 1, Página: 132).", "normativo"],
    ["PREV-22", "Servidor e desenvolvimento social", "22 O servidor público como agente de desenvolvimento social."],
    ["PREV-23", "Saúde e qualidade de vida", "23 Saúde e qualidade de vida no serviço público."],
  ] },
].map((d) => ({
  ...d,
  topicos: d.topicos.map(([id, titulo, escopo, flag]) => ({ id, titulo, escopo, alertaNormativo: flag === 'normativo' })),
}));

export function disciplina(id) { return DISCIPLINAS.find((d) => d.id === id); }
export function topico(id) {
  for (const d of DISCIPLINAS) { const t = d.topicos.find((x) => x.id === id); if (t) return { ...t, disciplina: d }; }
  return null;
}

export const SEQUENCIA_INICIAL = [['PORT-01', 'PREV-01'], ['RLM-01', 'INFO-01'], ['ETIC-01', 'CONST-01', 'ADM-01']];
