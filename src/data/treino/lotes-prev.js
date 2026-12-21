// Lotes extras do banco de treino (Previdenciário INSS). Cada sessão cria arquivos lote-prev-NN.js e só importa aqui.
// Autoral, em revisão.
import { LOTE_PREV_01 } from './lote-prev-01.js';
import { LOTE_PREV_02 } from './lote-prev-02.js';

export const LOTES_PREV = [...LOTE_PREV_01, ...LOTE_PREV_02];
