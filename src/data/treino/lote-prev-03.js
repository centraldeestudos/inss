// Lote 03 de Conhecimentos Específicos (Seguridade e Previdência), itens certo/errado no estilo Cebraspe.
// Foco: casos práticos de carência, período de graça, dependentes, custeio, crimes, recursos, BPC e regras de transição.
// Autoral, em revisão (sem validação humana).
import { itensCE } from './ce.js';

export const LOTE_PREV_03 = itensCE('PREV', 'inss-prev-l03', [
  // Seguridade social
  ['PREV-01', 'O INSS foi criado em 1990, como autarquia federal, a partir da fusão do INPS com o IAPAS.', true, 'O INPS cuidava dos benefícios; o IAPAS, da arrecadação. A fusão gerou o INSS.'],
  ['PREV-01', 'Para o STF, a irredutibilidade do valor dos benefícios, prevista entre os objetivos da seguridade social, garante a manutenção do valor real, de modo que qualquer reajuste inferior à inflação a viola.', false, 'O STF entende que essa irredutibilidade é nominal. A preservação do valor real dos benefícios previdenciários é feita na forma definida em lei.'],
  ['PREV-01', 'As entidades beneficentes de assistência social que atendam às exigências estabelecidas em lei complementar não pagam as contribuições para a seguridade social.', true, 'O texto constitucional diz "isentas", mas o STF trata a regra como imunidade, por isso exige lei complementar.'],
  ['PREV-01', 'O princípio da diversidade da base de financiamento impede que a seguridade social seja custeada com recursos dos orçamentos da União, dos estados, do DF e dos municípios.', false, 'A seguridade é financiada por toda a sociedade, de forma direta e indireta, com recursos dos orçamentos dos entes e com contribuições sociais.'],

  // Legislação previdenciária
  ['PREV-02', 'Salvo disposição em contrário, a lei previdenciária começa a vigorar no país 45 dias depois de publicada e, nos estados estrangeiros, quando admitida, também 45 dias depois da publicação.', false, 'No país, 45 dias. No exterior, quando admitida a obrigatoriedade, três meses depois de publicada.'],
  ['PREV-02', 'Quando a lei previdenciária for omissa, o juiz decidirá o caso de acordo com a analogia, os costumes e os princípios gerais de direito.', true, 'Integração das normas pela Lei de Introdução às Normas do Direito Brasileiro.'],
  ['PREV-02', 'A contribuição social do empregador sobre a folha, quando majorada por medida provisória, só pode ser exigida no exercício financeiro seguinte ao da conversão da medida em lei.', false, 'As contribuições para a seguridade observam apenas a anterioridade de 90 dias, contada da publicação da medida provisória.'],

  // Segurados do RGPS
  ['PREV-03', 'O cooperado que presta serviço a empresas por intermédio de cooperativa de trabalho é segurado empregado da cooperativa.', false, 'O cooperado de cooperativa de trabalho é contribuinte individual. Só quem é contratado pela cooperativa como empregado tem essa condição.'],
  ['PREV-03', 'O ministro de confissão religiosa e o membro de instituto de vida consagrada, de congregação ou de ordem religiosa são segurados contribuintes individuais.', true, 'Mesmo sem remuneração formal, a lei os coloca como contribuintes individuais.'],
  ['PREV-03', 'O servidor efetivo vinculado a regime próprio pode filiar-se ao RGPS como segurado facultativo, desde que contribua com alíquota de 20%.', false, 'A Constituição veda a filiação ao RGPS como facultativo de quem participa de regime próprio. A exceção é o afastamento sem vencimento sem permissão de contribuir para o regime próprio.'],
  ['PREV-03', 'O segurado especial que exerce mandato de vereador no município em que desenvolve a atividade rural não perde essa condição.', true, 'É uma das situações expressamente ressalvadas pela lei de benefícios.'],
  ['PREV-03', 'O trabalhador temporário contratado por empresa de trabalho temporário, nos termos da legislação própria, é segurado contribuinte individual.', false, 'O trabalhador temporário é segurado empregado.'],
  ['PREV-03', 'O brasileiro contratado no Brasil para trabalhar como empregado em sucursal ou agência de empresa brasileira no exterior é segurado empregado do RGPS.', true, 'A lei estende a proteção do RGPS a esse trabalhador.'],

  // Empresa
  ['PREV-04', 'A cooperativa e a associação ou entidade de qualquer natureza ou finalidade equiparam-se a empresa para fins previdenciários.', true, 'A lei de custeio equipara essas entidades a empresa.'],
  ['PREV-04', 'A pessoa física proprietária de obra de construção civil não se equipara a empresa em relação aos segurados que lhe prestam serviço, por não exercer atividade econômica.', false, 'O proprietário ou dono de obra de construção civil, pessoa física, equipara-se a empresa em relação aos segurados que contrata.'],

  // Financiamento
  ['PREV-05', 'A alíquota do GILRAT pode ser reduzida em até 50% ou aumentada em até 100% conforme o Fator Acidentário de Prevenção, que varia de 0,5 a 2,0.', true, 'O FAP premia a empresa com menos acidentes e onera a que tem mais.'],
  ['PREV-05', 'O contribuinte individual e o segurado facultativo podem recolher suas contribuições trimestralmente, qualquer que seja o salário de contribuição declarado.', false, 'O recolhimento trimestral só é permitido quando o salário de contribuição é igual ao salário mínimo.'],
  ['PREV-05', 'O contribuinte individual que presta serviço a uma empresa deve recolher, ele próprio, 20% sobre a remuneração recebida dessa empresa.', false, 'Nesse caso, a empresa desconta 11% da remuneração do contribuinte individual e recolhe o valor. Os 20% são para quem trabalha por conta própria.'],
  ['PREV-05', 'Contribui com 5% do salário mínimo o segurado facultativo sem renda própria que se dedica exclusivamente ao trabalho doméstico na própria residência, desde que pertencente a família de baixa renda inscrita no CadÚnico.', true, 'É o facultativo de baixa renda. Família com renda mensal de até dois salários mínimos.'],
  ['PREV-05', 'Sobre as contribuições previdenciárias recolhidas com atraso incide multa de mora de 0,33% por dia de atraso, limitada a 10%, além de juros.', false, 'A multa de mora é de 0,33% ao dia, limitada a 20%. Os juros seguem a taxa Selic.'],
  ['PREV-05', 'O vale-transporte pago na forma da legislação própria integra o salário de contribuição do empregado.', false, 'O vale-transporte nessa forma está entre as parcelas que não integram o salário de contribuição.'],
  ['PREV-05', 'A participação nos lucros ou resultados paga de acordo com a lei específica integra o salário de contribuição.', false, 'A PLR paga conforme a lei própria não integra o salário de contribuição. Paga em desacordo, integra.'],

  // Decadência e prescrição
  ['PREV-06', 'Se o segurado recebeu a primeira prestação de sua aposentadoria em março de 2015, o prazo decadencial de dez anos para pedir a revisão do ato de concessão começou a correr em 1º de abril de 2015.', true, 'Conta-se do dia primeiro do mês seguinte ao do recebimento da primeira prestação.'],
  ['PREV-06', 'O direito de pedir a restituição de contribuição previdenciária paga indevidamente prescreve em dez anos.', false, 'Prazo do CTN: cinco anos.'],
  ['PREV-06', 'A decadência atinge o próprio direito de revisar o ato de concessão, enquanto a prescrição alcança apenas as parcelas vencidas há mais de cinco anos, sem atingir o fundo de direito.', true, 'Por isso, mesmo dentro do prazo de revisão, só se recebem as diferenças dos últimos cinco anos.'],
  ['PREV-06', 'Mesmo que fique comprovada a má-fé do beneficiário, o INSS só pode anular o ato que o favoreceu dentro do prazo de dez anos.', false, 'O prazo decadencial de dez anos para anular atos favoráveis não se aplica quando há má-fé comprovada.'],

  // Crimes contra a seguridade social
  ['PREV-07', 'Na apropriação indébita previdenciária, o juiz pode deixar de aplicar a pena ou aplicar só a multa se o agente for primário e de bons antecedentes e tiver pago a contribuição, com acessórios, depois do início da ação fiscal e antes de oferecida a denúncia.', true, 'Pagamento antes da ação fiscal extingue a punibilidade. Depois dela e antes da denúncia, abre a possibilidade de perdão judicial ou só multa.'],
  ['PREV-07', 'A apropriação indébita previdenciária é punida com detenção de seis meses a dois anos.', false, 'A pena é de reclusão de dois a cinco anos e multa. A sonegação de contribuição previdenciária tem a mesma pena.'],
  ['PREV-07', 'Inserir na folha de pagamento ou na carteira de trabalho pessoa que não possua a qualidade de segurado obrigatório configura crime de falsificação de documento público.', true, 'O Código Penal equipara essas condutas à falsificação de documento público.'],
  ['PREV-07', 'Os crimes de sonegação de contribuição previdenciária são julgados pela Justiça estadual, por envolverem empresas privadas.', false, 'Por atingirem interesse da União, esses crimes são de competência da Justiça Federal.'],
  ['PREV-07', 'Para o STF, quando o próprio beneficiário recebe mês a mês o benefício obtido por fraude, o estelionato previdenciário é crime permanente, e a prescrição só começa a correr quando cessa o recebimento.', true, 'Para o terceiro que só praticou a fraude, o crime é instantâneo de efeitos permanentes.'],

  // Recursos
  ['PREV-08', 'O CRPS é formado por Juntas de Recursos, que julgam em primeira instância, e Câmaras de Julgamento, que julgam em segunda instância, além do Conselho Pleno, que uniformiza a jurisprudência.', true, 'Estrutura do CRPS: Juntas (1ª instância), Câmaras (2ª) e Conselho Pleno (uniformização).'],
  ['PREV-08', 'Os recursos contra lançamentos de contribuições previdenciárias feitos pela Receita Federal são julgados pelo CRPS.', false, 'Matéria de custeio segue o processo administrativo fiscal e vai ao CARF. O CRPS julga benefícios.'],
  ['PREV-08', 'Os recursos tempestivos contra decisões das Juntas de Recursos têm efeito suspensivo e devolutivo.', true, 'Interposto no prazo, o recurso à Câmara suspende a decisão da Junta.'],
  ['PREV-08', 'Concluída a instrução do processo administrativo, a administração tem até 60 dias, improrrogáveis, para decidir.', false, 'Pela Lei nº 9.784/1999, o prazo é de até 30 dias, prorrogável por igual período, de forma motivada.'],

  // Plano de benefícios
  ['PREV-09', 'Lúcia, contribuinte individual, começou a pagar em dia em janeiro de 2025 e tinha nove contribuições quando deu à luz, sem antecipação do parto. Nesse caso, a falta da décima contribuição não impede o salário-maternidade.', true, 'O STF afastou a carência de dez contribuições (ADI 2.110 e 2.111), e o INSS deixou de exigi-la. Lúcia tinha a qualidade de segurada.'],
  ['PREV-09', 'Se a mãe ou o recém-nascido ficar internado por mais de duas semanas em razão do parto, o salário-maternidade continua limitado a 120 dias contados do nascimento.', false, 'Nesse caso, o benefício cobre a internação e mais 120 dias após a alta, descontado o tempo de repouso recebido antes do parto (Lei nº 15.222/2025).'],
  ['PREV-09', 'José perdeu a qualidade de segurado em 2022 e voltou a contribuir como empregado em 2025. Para obter auxílio por incapacidade temporária por doença comum, ele precisará cumprir novamente, desde a nova filiação, as doze contribuições da carência.', false, 'Depois da perda da qualidade, basta cumprir metade da carência (seis contribuições) para auxílio por incapacidade, aposentadoria por incapacidade permanente e auxílio-reclusão.'],
  ['PREV-09', 'O auxílio-acidente concedido atualmente pode ser recebido junto com qualquer aposentadoria do RGPS, pois tem natureza indenizatória.', false, 'Desde 1997, o auxílio-acidente cessa com a aposentadoria e não se acumula com ela. A natureza indenizatória só permite acumular com salário ou outros benefícios.'],
  ['PREV-09', 'O salário-família é devido ao segurado contribuinte individual de baixa renda que tenha filhos de até 14 anos.', false, 'O salário-família é devido ao empregado, ao empregado doméstico e ao trabalhador avulso de baixa renda. O contribuinte individual não recebe.'],
  ['PREV-09', 'O segurado que adota criança ou obtém guarda judicial para fins de adoção tem direito ao salário-maternidade, ainda que seja homem.', true, 'A lei estende o salário-maternidade ao segurado ou à segurada que adota.'],
  ['PREV-09', 'Se a segurada que recebe salário-maternidade morre, o cônjuge ou companheiro sobrevivente que também seja segurado tem direito ao benefício pelo tempo restante.', true, 'O benefício passa ao sobrevivente segurado, exceto em caso de falecimento do filho ou de abandono.'],
  ['PREV-09', 'A pensão por morte não é devida aos dependentes de quem já havia perdido a qualidade de segurado na data do óbito, mesmo que ele tivesse preenchido todos os requisitos para uma aposentadoria.', false, 'Se o falecido já tinha direito a aposentadoria, os dependentes recebem pensão, mesmo com a perda da qualidade de segurado.'],
  ['PREV-09', 'O ex-cônjuge que recebia pensão alimentícia temporária do segurado falecido tem direito à pensão por morte vitalícia.', false, 'Se os alimentos eram temporários, a pensão por morte é paga pelo prazo que restava da pensão alimentícia.'],
  ['PREV-09', 'Para fins de pensão por morte, a união estável pode ser comprovada exclusivamente por testemunhas, desde que pelo menos três sejam ouvidas.', false, 'Exige-se início de prova material contemporânea, produzida em até 24 meses antes do óbito. Prova só testemunhal não basta, salvo força maior ou caso fortuito.'],
  ['PREV-09', 'Quem acumula pensão por morte e aposentadoria do RGPS recebe integralmente o benefício mais vantajoso e uma parte do outro, calculada por faixas que diminuem conforme o valor aumenta.', true, 'A EC nº 103/2019 criou redução escalonada do segundo benefício: 100% até 1 salário mínimo, 60%, 40%, 20% e 10% nas faixas seguintes.'],
  ['PREV-09', 'O RGPS permite que a viúva receba, integralmente, duas pensões deixadas por cônjuges distintos, desde que cada uma tenha origem em casamento diferente.', false, 'É vedado receber mais de uma pensão deixada por cônjuge ou companheiro no RGPS, ressalvado o direito de optar pela mais vantajosa.'],

  // Qualidade de segurado
  ['PREV-10', 'Rita, segurada facultativa, fez sua última contribuição na competência de junho de 2024 e ficou incapacitada em outubro de 2024. Nessa data, Rita ainda mantinha a qualidade de segurada.', true, 'O facultativo tem até seis meses de período de graça. Outubro ainda está dentro dele.'],
  ['PREV-10', 'A prorrogação do período de graça por mais doze meses para o desempregado aplica-se também ao segurado facultativo que deixa de contribuir.', false, 'A prorrogação por desemprego vale para quem deixa de exercer atividade remunerada. O facultativo tem o prazo próprio de seis meses.'],
  ['PREV-10', 'Durante o período de graça, o segurado conserva todos os seus direitos perante a previdência social.', true, 'Mesmo sem contribuir, ele continua protegido.'],
  ['PREV-10', 'O segurado acometido de doença de segregação compulsória mantém a qualidade de segurado até doze meses após cessar a segregação.', true, 'Mesmo prazo do recluso após o livramento.'],
  ['PREV-10', 'A perda da qualidade de segurado não prejudica o direito à aposentadoria para cuja concessão tenham sido preenchidos todos os requisitos, segundo a legislação em vigor na época.', true, 'Direito adquirido: quem já reuniu os requisitos não o perde por deixar de contribuir.'],

  // BPC
  ['PREV-14', 'Para o BPC, considera-se impedimento de longo prazo aquele que produz efeitos pelo prazo mínimo de dois anos.', true, 'Impedimento físico, mental, intelectual ou sensorial de no mínimo dois anos.'],
  ['PREV-14', 'O BPC ao idoso exige 65 anos de idade para o homem e 60 anos para a mulher.', false, 'A idade é de 65 anos para homens e mulheres.'],
  ['PREV-14', 'O acolhimento do idoso em instituição de longa permanência impede a concessão do BPC.', false, 'A internação ou o acolhimento em instituição não prejudica o direito ao BPC.'],
  ['PREV-14', 'O valor do BPC não recebido em vida pelo beneficiário é pago aos seus herdeiros ou sucessores, na forma da lei civil.', true, 'O BPC não gera pensão, mas o resíduo não pago é devido aos herdeiros.'],
  ['PREV-14', 'Segundo o STF, o estrangeiro residente no Brasil não tem direito ao BPC, que é reservado aos brasileiros natos e naturalizados.', false, 'O STF reconheceu o direito ao BPC aos estrangeiros residentes no país que cumpram os requisitos.'],
  ['PREV-14', 'A inscrição no CadÚnico é requisito para a concessão, a manutenção e a revisão do BPC.', true, 'O CadÚnico, com o CPF, é exigido por lei.'],

  // EC nº 103/2019
  ['PREV-16', 'Na regra de transição da idade mínima progressiva, em 2026 exigem-se 59 anos e 6 meses de idade da mulher e 64 anos e 6 meses do homem, com 30 e 35 anos de contribuição, respectivamente.', true, 'Começou em 56/61 em 2019, com mais seis meses por ano, até 62 (mulher) e 65 (homem).'],
  ['PREV-16', 'Na regra de transição com pedágio de 100%, o valor da aposentadoria corresponde a 100% da média dos salários de contribuição.', true, 'O pedágio de 100% exige idade (57/60) e período adicional, mas paga 100% da média, sem fator previdenciário.'],
  ['PREV-16', 'A EC nº 103/2019 só assegurou a aplicação das regras anteriores a quem, além de preencher os requisitos, requereu a aposentadoria até a data de sua promulgação.', false, 'Basta ter preenchido os requisitos até 13/11/2019. O pedido pode ser feito a qualquer tempo.'],
  ['PREV-16', 'Após a EC nº 103/2019, a aposentadoria especial pode ser caracterizada pela simples categoria profissional do segurado.', false, 'A emenda exige efetiva exposição a agentes químicos, físicos e biológicos prejudiciais à saúde e veda o enquadramento por categoria ou ocupação.'],
  ['PREV-16', 'Na regra permanente do RGPS, o professor se aposenta com 60 anos, a professora com 57 anos, e ambos precisam de 25 anos de efetivo exercício no magistério, inclusive no ensino superior.', false, 'A redução vale para o magistério na educação infantil e nos ensinos fundamental e médio. O ensino superior fica de fora.'],
]);
