// Lotes extras do banco de treino (Direito, Ética, Português, Informática, RLM INSS). Cada sessão cria arquivos lote-geral-NN.js e só importa aqui.
// Autoral, em revisão.
import { LOTE_GERAL_CONST_01 } from './lote-geral-const-01.js';
import { LOTE_GERAL_CONST_02 } from './lote-geral-const-02.js';
import { LOTE_GERAL_CONST_03 } from './lote-geral-const-03.js';

export const LOTES_GERAL = [
  ...LOTE_GERAL_CONST_01, ...LOTE_GERAL_CONST_02, ...LOTE_GERAL_CONST_03,
];
