export const LICOES = [];
export const QUESTOES = [];
export const DISCURSIVAS = [];

export function licao(id) { return LICOES.find((l) => l.id === id); }

// Lições sem microetapas próprias viram "uma ideia por tela" automaticamente.
export function etapasDa(l) {
  if (l.etapas) return l.etapas;
  return [
    ...l.explicacao.map((p, i) => ({ tipo: 'conceito', eyebrow: `Ideia ${i + 1} de ${l.explicacao.length}`, titulo: l.titulosIdeias?.[i], texto: [p] })),
    { tipo: 'analogia' }, { tipo: 'exemplo' },
    { tipo: 'questao', papel: 'tentativa' }, { tipo: 'questao', papel: 'aplicacao' },
  ];
}
export function questao(id) { return QUESTOES.find((q) => q.id === id); }
export function questoesDaSkill(skill) { return QUESTOES.filter((q) => q.skill === skill); }
export function discursiva(id) { return DISCURSIVAS.find((d) => d.id === id); }
