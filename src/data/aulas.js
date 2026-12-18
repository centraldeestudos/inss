// Aulas completas: três camadas (zero, melhor, prova), analogia com limites, exemplo resolvido,
// exercícios com pistas, erros frequentes, revisão e referências rastreáveis.
// Estado editorial: "em_revisao" = conferido pelo autor contra a fonte; revisão humana PENDENTE.
// Nunca marque "validado" sem o registro de um revisor humano (validacaoHumana: { revisor, data }).
// Exemplo incluído: Língua Portuguesa (lote econômico, texto + questões) feito com lote-helper.js.
import { LABS } from './labs/index.js';
import { AULAS_PORT_L, QUESTOES_PORT_L } from './aulas-port-lote.js';

import { etica } from './aulas-etic-lote.js';
import { complementoPort } from './aulas-port-complemento-lote.js';

export const QUESTOES_AULAS = [...QUESTOES_PORT_L, ...complementoPort.questoes, ...etica.questoes];
export const AULAS = [...AULAS_PORT_L, ...complementoPort.aulas, etica.aula];

// Liga os laboratórios genéricos às aulas que não têm visual próprio.
for (const a of AULAS) if (!a.visual && LABS[a.id]) { a.visual = 'lab'; a.lab = LABS[a.id]; }

export function aula(id) { return AULAS.find((a) => a.id === id); }
export function aulasDoTopico(topico) { return AULAS.filter((a) => a.topico === topico); }
