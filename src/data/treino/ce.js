// Itens no estilo Cebraspe (julgue certo ou errado). Uma linha por item:
//   [tópico, item, certo (true/false), explicação curta]
// A explicação aparece no "jeito simples" e no comentário das duas opções. Autoral, em revisão (sem validação humana).
import { AUTORIA_TREINO } from './base.js';
import { AULAS } from '../aulas.js';
import { LICOES } from '../licoes.js';

const skillDo = (topico) => AULAS.find((a) => a.topico === topico)?.skill || LICOES.find((l) => l.topico === topico)?.skill || `treino-${topico.toLowerCase()}`;

export function itensCE(disciplina, prefixo, linhas) {
  return linhas.map(([topico, item, certo, explicacao], i) => ({
    id: `tr-${prefixo}-${String(i + 1).padStart(3, '0')}`, disciplina, topico, versao: 1, skill: skillDo(topico), autoria: AUTORIA_TREINO,
    enunciado: `Julgue o item a seguir.\n\n${item}`, simples: explicacao,
    alternativas: [
      { texto: 'Certo', comentario: (certo ? 'Isso. ' : 'Reveja. ') + explicacao, ...(certo ? { correta: true } : {}) },
      { texto: 'Errado', comentario: (certo ? 'Reveja. ' : 'Isso. ') + explicacao, ...(certo ? {} : { correta: true }) },
    ],
  }));
}
