// Mede o banco certo/errado: % de gabarito Certo por disciplina e por lote (meta: 47% a 53%) e tamanho médio dos itens.
// Uso: node scripts/medir-questoes.mjs [trecho-do-id]   ex.: node scripts/medir-questoes.mjs inss-const
import { QUESTOES_TREINO } from '../src/data/treino/index.js';
const filtro = process.argv[2] || ''; const d = {}, lotes = {}, vistas = {};
for (const q of QUESTOES_TREINO) {
  (vistas[q.enunciado] ??= []).push(q.id);
  if (!q.id.includes(filtro)) continue;
  const certo = q.alternativas.find((a) => a.correta).texto === 'Certo';
  for (const [o, k] of [[d, q.disciplina], [lotes, q.id.replace(/^tr-|-\d+$/g, '')]]) {
    const r = (o[k] ??= { total: 0, certo: 0, tc: 0, te: 0 }); r.total++; if (certo) { r.certo++; r.tc += q.enunciado.length; } else r.te += q.enunciado.length;
  }
}
const tab = (o) => console.table(Object.fromEntries(Object.entries(o).map(([k, r]) => [k, { total: r.total, certo: r.certo, errado: r.total - r.certo, 'certo %': Math.round(100 * r.certo / r.total), 'tamanho certo': Math.round(r.tc / r.certo), 'tamanho errado': Math.round(r.te / (r.total - r.certo)) }])));
tab(d); if (filtro) tab(lotes);
console.log('Repetidas:', Object.values(vistas).filter((x) => x.length > 1));
