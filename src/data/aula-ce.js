// Atalho para escrever aulas do INSS com itens certo/errado. Usa o mesmo padrão completo de lote-helper.js.
import { mk, alt } from './lote-helper.js';

const CONSULTA = '2026-12-22';
const PLANALTO = 'https://www.planalto.gov.br/ccivil_03';
// Item no estilo certo/errado: enunciado, jeito simples, pista, gabarito e comentário.
export const item = (enunciado, simples, pista, certo, comentario) => [enunciado, [pista], simples, [
  alt('Certo', (certo ? 'Isso. ' : 'Reveja. ') + comentario, certo),
  alt('Errado', (certo ? 'Reveja. ' : 'Isso. ') + comentario, !certo),
]];
const ref = (titulo, url, publicacao) => (trechos) => ({ titulo, autor: 'Presidência da República', publicacao, consulta: CONSULTA, url: url.startsWith('http') ? url : `${PLANALTO}/${url}`, trechos });
export const F = {
  CF: ref('Constituição Federal de 1988 (texto compilado)', 'constituicao/constituicao.htm', '05/10/1988'),
  EC103: ref('Emenda Constitucional nº 103/2019', 'constituicao/emendas/emc/emc103.htm', '13/11/2019'),
  L8212: ref('Lei nº 8.212/1991 — Plano de Custeio', 'leis/l8212cons.htm', '25/07/1991'),
  L8213: ref('Lei nº 8.213/1991 — Plano de Benefícios', 'leis/L8213compilado.htm', '25/07/1991'),
  D3048: ref('Decreto nº 3.048/1999 — Regulamento da Previdência Social', 'decreto/d3048.htm', '07/05/1999'),
  LOAS: ref('Lei nº 8.742/1993 — LOAS', 'leis/l8742compilado.htm', '08/12/1993'),
  L8112: ref('Lei nº 8.112/1990 — Regime Jurídico Único', 'leis/l8112cons.htm', '12/12/1990'),
  L9784: ref('Lei nº 9.784/1999 — Processo administrativo federal', 'leis/l9784.htm', '01/02/1999'),
  L8429: ref('Lei nº 8.429/1992 — Improbidade administrativa', 'leis/l8429compilada.htm', '03/06/1992'),
  CP: ref('Código Penal (Decreto-Lei nº 2.848/1940)', 'decreto-lei/del2848compilado.htm', '31/12/1940'),
  CTN: ref('Código Tributário Nacional (Lei nº 5.172/1966)', 'leis/l5172compilado.htm', '27/10/1966'),
  LC142: ref('Lei Complementar nº 142/2013', 'leis/lcp/lcp142.htm', '09/05/2013'),
  DEFESO: ref('Lei nº 10.779/2003 — Seguro-defeso (texto compilado)', 'leis/2003/l10.779.htm', '26/11/2003'),
  outra: (titulo, url, publicacao, trechos) => ref(titulo, url, publicacao)(trechos),
};
// Monta a aula. A skill repete a do banco de treino, para não perder a revisão de quem já estudou o assunto.
export function aulaCE(topico, id, o) {
  const [t, x] = [o.def[0], o.def[1]];
  return mk({
    id: `${topico.toLowerCase()}-${id}`, disciplina: topico.split('-')[0], topico, skill: `treino-${topico.toLowerCase()}`, autor: 'Claude (assistente de IA)',
    aula: {
      titulo: o.titulo, subtitulo: o.sub, duracaoMin: o.min || 14, desafioTitulo: o.desafio, objetivo: o.obj,
      preRequisitos: (o.pre || []).map(([titulo, texto]) => ({ titulo, texto })), situacao: o.sit,
      camadas: { zero: o.zero, melhor: o.melhor, prova: o.prova },
      explicacoesAlternativas: o.outra, exemplos: o.ex,
      analogia: { situacao: o.ana[0], conceito: o.ana[1], correspondencias: o.ana[2], limites: o.ana[3] },
      definicao: { titulo: t, itens: x }, exemploResolvido: { enunciado: o.res[0], passos: o.res[1] },
      errosFrequentes: o.err, explique: o.explique, revisao: o.rev, referencias: o.refs,
    },
    qs: o.q.map((q) => item(...q)),
  });
}
