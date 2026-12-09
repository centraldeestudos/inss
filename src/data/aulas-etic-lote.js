import { mk, alt } from './lote-helper.js';

function item(enunciado, simples, pista, certo, comentario) {
  return [enunciado, [pista], simples, [
    alt('Certo', (certo ? 'Isso. ' : 'Reveja. ') + comentario, certo),
    alt('Errado', (certo ? 'Reveja. ' : 'Isso. ') + comentario, !certo),
  ]];
}

export const etica = mk({
  id: 'etic-01-conduta', disciplina: 'ETIC', topico: 'ETIC-01', skill: 'etic-conduta-apuracao',
  autor: 'Codex (assistente de IA)',
  aula: {
    titulo: 'Ética no atendimento e apuração de condutas',
    subtitulo: 'Da decisão no guichê à atuação da comissão de ética',
    duracaoMin: 14, desafioTitulo: 'Um pedido para furar a fila',
    objetivo: 'Aplicar os deveres e vedações do Código e identificar quem orienta, quem apura e quais garantias protegem as pessoas envolvidas.',
    preRequisitos: [],
    situacao: 'No fim do expediente, uma chefia pede que Lia antecipe o processo de um amigo. Não há urgência nem prioridade prevista. “É só mudar a ordem”, diz. O que Lia deve fazer? Quem pode examinar o ocorrido?',
    camadas: {
      zero: ['Mudar a ordem por amizade usa uma decisão pública para beneficiar um particular. Lia deve resistir à pressão e denunciá-la. Uma prioridade prevista em lei teria fundamento diferente e deveria ser respeitada.',
        'Ética também aparece em escolhas pequenas. Se um usuário não entende uma orientação, cabe explicá-la com atenção. Se a unidade pode resolver uma pendência, deixar a pessoa esperando por comodidade contraria os deveres de atendimento.'],
      melhor: ['O Decreto nº 1.171/1994 reúne regras de conduta, deveres e vedações. Ao comparar duas alternativas de atuação, considere o bem comum. O servidor deve prestar contas a tempo e preservar a verdade, inclusive quando a informação sobre seu próprio trabalho lhe é desfavorável.',
        'O Decreto nº 6.029/2007 organiza o Sistema de Gestão da Ética do Poder Executivo Federal. Dele participam a Comissão de Ética Pública (CEP), as comissões instituídas pelo Código e as demais comissões de ética ou equivalentes do Executivo federal. A comissão do órgão orienta os agentes e pode apurar condutas.',
        'Nas comissões previstas no Decreto nº 1.171, são três titulares e três suplentes do quadro permanente. O dirigente máximo os designa para mandatos de três anos, com términos em momentos diferentes.'],
      prova: ['Separe três perguntas: qual foi a conduta, quem tem competência e qual procedimento deve seguir? A censura é a pena ética prevista no Código. A possibilidade de outra responsabilização não dá à comissão poder para demitir.',
        'A apuração pode começar por iniciativa da comissão ou por denúncia fundamentada. A pessoa investigada tem direito ao contraditório e à ampla defesa. A reserva dos trabalhos protege os envolvidos e convive com o direito do investigado de conhecer a imputação e consultar os autos.'],
    },
    explicacoesAlternativas: ['Para lembrar a diferença entre os decretos, pergunte: “Como devo agir no guichê?” conduz ao Código. “Como a comissão examina os fatos?” conduz às regras do sistema de gestão.'],
    exemplos: ['Um servidor identifica que deixou um documento parado. Informar o motivo real da demora permite corrigir o atendimento. Inventar uma falha no sistema prejudica o usuário e encobre a conduta.',
      'Uma associação relata à comissão que usuários vêm sendo favorecidos. A associação pode provocar a apuração. A comissão deve examinar os fatos e ouvir a defesa antes de concluir.'],
    analogia: { situacao: 'Em um jogo há regras de conduta e uma equipe que examina ocorrências.', conceito: 'Conduta e competência são perguntas diferentes.', correspondencias: [['Regra de conduta', 'Dever ou vedação'], ['Revisão da ocorrência', 'Apuração dos fatos']], limites: 'Na administração, as competências, a defesa e a consequência ética são definidas pelas normas aplicáveis.' },
    definicao: { titulo: 'Quatro conceitos para a prova', itens: ['Urbanidade: tratar as pessoas com cortesia e atenção.', 'Apuração de ofício: iniciativa da própria comissão.', 'Contraditório: oportunidade de conhecer e contestar o que se atribui à pessoa.', 'Censura ética: pena fundamentada em parecer da comissão, com ciência ao servidor.'] },
    exemploResolvido: { enunciado: 'A chefia pode exigir de Lia a antecipação por amizade?', passos: ['Identifique o critério usado: a amizade com a chefia.', 'Examine o dever aplicável: o item XIV, i, prevê resistência e denúncia diante de pressão para obter favorecimento indevido.', 'Lia mantém a ordem aplicável e denuncia a pressão. A comissão pode apurar o fato, assegurando defesa à pessoa investigada.'] },
    errosFrequentes: [['Tratar toda prioridade como privilégio.', 'Verifique o fundamento da preferência.'], ['Exigir denúncia em qualquer apuração.', 'A comissão também age de ofício.'], ['Confundir censura e demissão.', 'Cada esfera tem competência própria.']],
    explique: 'Explique a um colega como proteger a identidade de quem denunciou e, ao mesmo tempo, assegurar defesa a quem foi investigado.',
    revisao: [['Qual a pena ética prevista no Código?', 'Censura.'], ['Quem pode iniciar de ofício a apuração ética?', 'A comissão competente.'], ['Quantos titulares na comissão do órgão?', 'Três titulares e três suplentes.'], ['Quando preservar a identidade do denunciante?', 'Quando ele desejar a reserva.']],
    referencias: [
      { titulo: 'Decreto nº 1.171/1994 — Código de Ética', autor: 'Presidência da República', publicacao: '22/06/1994', consulta: '2026-12-08', url: 'https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm', trechos: 'Anexo, itens VIII, X, XIV (b, c, d, e, g e i), XV (a), XVI e XXII: verdade, atendimento, favorecimento, orientação e censura.' },
      { titulo: 'Decreto nº 6.029/2007 — Sistema de Gestão da Ética', autor: 'Presidência da República', publicacao: '01/02/2007', consulta: '2026-12-08', url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6029.htm', trechos: 'Arts. 2º, 5º, 7º e 10 a 14: sistema, composição, competência, iniciativa, reserva e garantias da apuração.' },
    ],
  },
  qs: [
    item('Uma chefia pressiona o técnico a favorecer um conhecido. Recusar o pedido e denunciar a pressão atende ao Código.', 'Como reagir à pressão por um favor indevido?', 'Considere as duas ações exigidas no item XIV, i.', true, 'O item XIV, i, do Código abrange a resistência e a denúncia da pressão, inclusive quando parte de superior.'),
    item('Uma comissão que tomou conhecimento de possível desvio precisa aguardar denúncia formal para iniciar qualquer apuração.', 'A comissão pode tomar a iniciativa?', 'Quem deu o primeiro passo?', false, 'O art. 12 do Decreto nº 6.029 permite instaurar o processo de ofício ou por denúncia fundamentada.'),
    item('A comissão pode aplicar diretamente a demissão como pena prevista no Código de Ética, se considerar o fato grave.', 'Qual pena o Código atribui à comissão?', 'Localize a autoridade e a norma que lhe dá competência.', false, 'O item XXII do Código prevê censura. A gravidade pode justificar encaminhamento à autoridade competente para outras providências.'),
    item('Uma cidadã pede que sua identidade fique reservada ao denunciar. A comissão deve proteger essa identidade.', 'O pedido de reserva deve ser atendido?', 'Consulte o art. 10, II.', true, 'O Decreto nº 6.029 prevê a proteção da identidade do denunciante que desejar reserva. Isso convive com as garantias de defesa.'),
    item('A pessoa investigada pode consultar os autos na comissão mesmo antes de receber a notificação sobre a investigação.', 'A consulta depende de notificação prévia?', 'Distinga a reserva do processo e os direitos da pessoa investigada.', true, 'O art. 14 do Decreto nº 6.029 assegura o conhecimento da imputação e a vista dos autos no recinto da comissão, inclusive antes da notificação.'),
    item('Na comissão de ética instituída pelo Código no órgão, todos os mandatos devem terminar na mesma data.', 'Os mandatos são coincidentes?', 'Considere a regra de renovação do colegiado.', false, 'O art. 5º do Decreto nº 6.029 estabelece mandatos não coincidentes de três anos para os três titulares e os três suplentes.'),
  ],
});
