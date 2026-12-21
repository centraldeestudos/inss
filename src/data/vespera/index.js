// Resumo de véspera: uma página por assunto. Formato de cada arquivo (ex.: port.js):
//   export const VESPERA_PORT = { 'PORT-01': { cai: ['...'], numeros: ['...'], pegadinhas: ['...'], base: ['...'] } };
// Só cite artigo que esteja nas aulas ou questões da matéria. Tudo "em revisão" até haver revisor humano.
import { VESPERA_PORT } from './port.js';
import { VESPERA_ETIC } from './etic.js';
import { VESPERA_CONST } from './const.js';
import { VESPERA_ADM } from './adm.js';
import { VESPERA_INFO } from './info.js';
import { VESPERA_RLM } from './rlm.js';
import { VESPERA_PREV } from './prev.js';

export const VESPERA = { ...VESPERA_PORT, ...VESPERA_ETIC, ...VESPERA_CONST, ...VESPERA_ADM, ...VESPERA_INFO, ...VESPERA_RLM, ...VESPERA_PREV };
export const SECOES_VESPERA = [['cai', 'O que mais cai'], ['numeros', 'Números, prazos e listas'], ['pegadinhas', 'Pegadinhas de prova'], ['base', 'Base legal e referências']];
export const vespera = (topicoId) => VESPERA[topicoId] || null;
export const tamanhoVespera = (r) => SECOES_VESPERA.reduce((t, [k]) => t + (r[k] || []).join('').length, 0);
