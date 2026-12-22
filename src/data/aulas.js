// Aulas completas: três camadas (zero, melhor, prova), analogia com limites, exemplo resolvido,
// exercícios com pistas, erros frequentes, revisão e referências rastreáveis.
// Estado editorial: "em_revisao" = conferido pelo autor contra a fonte; revisão humana PENDENTE.
// Nunca marque "validado" sem o registro de um revisor humano (validacaoHumana: { revisor, data }).
// Exemplo incluído: Língua Portuguesa (lote econômico, texto + questões) feito com lote-helper.js.
import { LABS } from './labs/index.js';
import { AULAS_PORT_L, QUESTOES_PORT_L } from './aulas-port-lote.js';

import { etica } from './aulas-etic-lote.js';
import { complementoPort } from './aulas-port-complemento-lote.js';
import { reforcarPort } from './aulas-port-reforco.js';
import { juntar } from './lote-helper.js';
import { PREV_1 } from './aulas-prev-lote1.js';
import { PREV_2 } from './aulas-prev-lote2.js';
import { PREV_3 } from './aulas-prev-lote3.js';
import { ADM } from './aulas-adm-lote.js';
import { CONST, RLM } from './aulas-const-rlm-lote.js';
import { INFO } from './aulas-info-lote.js';

const demais = juntar([...PREV_1, ...PREV_2, ...PREV_3, ...ADM, ...CONST, ...INFO, ...RLM]);

export const QUESTOES_AULAS = [...QUESTOES_PORT_L, ...complementoPort.questoes, ...etica.questoes, ...demais.questoes];
export const AULAS = [...AULAS_PORT_L, ...reforcarPort(complementoPort.aulas), etica.aula, ...demais.aulas];

// Liga os laboratórios genéricos às aulas que não têm visual próprio.
for (const a of AULAS) if (!a.visual && LABS[a.id]) { a.visual = 'lab'; a.lab = LABS[a.id]; }

export function aula(id) { return AULAS.find((a) => a.id === id); }
export function aulasDoTopico(topico) { return AULAS.filter((a) => a.topico === topico); }
