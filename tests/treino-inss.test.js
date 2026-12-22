import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_TREINO } from '../src/data/treino/index.js';
import { DISCIPLINAS } from '../src/data/edital.js';

test('banco de treino do INSS: itens certo/errado, um gabarito, assunto do edital, ids únicos', () => {
  const tops = new Set(DISCIPLINAS.flatMap((d) => d.topicos.map((t) => t.id || t[0])));
  assert.ok(QUESTOES_TREINO.length >= 150);
  assert.equal(new Set(QUESTOES_TREINO.map((q) => q.id)).size, QUESTOES_TREINO.length);
  for (const q of QUESTOES_TREINO) {
    assert.deepEqual(q.alternativas.map((a) => a.texto), ['Certo', 'Errado'], q.id);
    assert.equal(q.alternativas.filter((a) => a.correta).length, 1, q.id);
    assert.ok(tops.has(q.topico), q.id);
    assert.ok(q.simples && q.autoria.validacaoHumana === null, q.id);
  }
  for (const d of DISCIPLINAS) assert.ok(QUESTOES_TREINO.some((q) => q.disciplina === d.id), `sem itens: ${d.id}`);
  // Gabarito equilibrado: nem tudo "Certo".
  const certos = QUESTOES_TREINO.filter((q) => q.alternativas[0].correta).length / QUESTOES_TREINO.length;
  assert.ok(certos > 0.42 && certos < 0.62, String(certos));
});
