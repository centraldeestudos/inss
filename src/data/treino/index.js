// Banco de treino do INSS: itens certo/errado no estilo Cebraspe (formato em ce.js). Autorais, em revisão.
import { TREINO_PORT, TREINO_ETIC } from './port-etic.js';
import { TREINO_CONST, TREINO_ADM } from './direito.js';
import { TREINO_INFO, TREINO_RLM } from './info-rlm.js';
import { TREINO_PREV } from './prev.js';
import { LOTES_PREV } from './lotes-prev.js';
import { LOTES_GERAL } from './lotes-geral.js';

export const QUESTOES_TREINO = [...TREINO_PORT, ...TREINO_ETIC, ...TREINO_CONST, ...TREINO_ADM, ...TREINO_INFO, ...TREINO_RLM, ...TREINO_PREV, ...LOTES_PREV, ...LOTES_GERAL];
