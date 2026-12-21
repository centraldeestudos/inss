// Lotes extras do banco de treino (Direito, Ética, Português, Informática, RLM INSS). Cada sessão cria arquivos lote-geral-NN.js e só importa aqui.
// Autoral, em revisão.
import { LOTE_GERAL_CONST_01 } from './lote-geral-const-01.js';
import { LOTE_GERAL_CONST_02 } from './lote-geral-const-02.js';
import { LOTE_GERAL_CONST_03 } from './lote-geral-const-03.js';
import { LOTE_GERAL_CONST_04 } from './lote-geral-const-04.js';
import { LOTE_GERAL_ADM_01 } from './lote-geral-adm-01.js';
import { LOTE_GERAL_ADM_02 } from './lote-geral-adm-02.js';
import { LOTE_GERAL_ADM_03 } from './lote-geral-adm-03.js';
import { LOTE_GERAL_ADM_04 } from './lote-geral-adm-04.js';
import { LOTE_GERAL_ETIC_01 } from './lote-geral-etic-01.js';
import { LOTE_GERAL_ETIC_02 } from './lote-geral-etic-02.js';
import { LOTE_GERAL_ETIC_03 } from './lote-geral-etic-03.js';
import { LOTE_GERAL_ETIC_04 } from './lote-geral-etic-04.js';
import { LOTE_GERAL_PORT_01 } from './lote-geral-port-01.js';
import { LOTE_GERAL_PORT_02 } from './lote-geral-port-02.js';
import { LOTE_GERAL_PORT_03 } from './lote-geral-port-03.js';
import { LOTE_GERAL_PORT_04 } from './lote-geral-port-04.js';
import { LOTE_GERAL_INFO_01 } from './lote-geral-info-01.js';
import { LOTE_GERAL_INFO_02 } from './lote-geral-info-02.js';
import { LOTE_GERAL_INFO_03 } from './lote-geral-info-03.js';
import { LOTE_GERAL_INFO_04 } from './lote-geral-info-04.js';
import { LOTE_GERAL_RLM_01 } from './lote-geral-rlm-01.js';
import { LOTE_GERAL_RLM_02 } from './lote-geral-rlm-02.js';
import { LOTE_GERAL_RLM_03 } from './lote-geral-rlm-03.js';
import { LOTE_GERAL_RLM_04 } from './lote-geral-rlm-04.js';

export const LOTES_GERAL = [
  ...LOTE_GERAL_CONST_01, ...LOTE_GERAL_CONST_02, ...LOTE_GERAL_CONST_03, ...LOTE_GERAL_CONST_04,
  ...LOTE_GERAL_ADM_01, ...LOTE_GERAL_ADM_02, ...LOTE_GERAL_ADM_03, ...LOTE_GERAL_ADM_04,
  ...LOTE_GERAL_ETIC_01, ...LOTE_GERAL_ETIC_02, ...LOTE_GERAL_ETIC_03, ...LOTE_GERAL_ETIC_04,
  ...LOTE_GERAL_PORT_01, ...LOTE_GERAL_PORT_02, ...LOTE_GERAL_PORT_03, ...LOTE_GERAL_PORT_04,
  ...LOTE_GERAL_INFO_01, ...LOTE_GERAL_INFO_02, ...LOTE_GERAL_INFO_03, ...LOTE_GERAL_INFO_04,
  ...LOTE_GERAL_RLM_01, ...LOTE_GERAL_RLM_02, ...LOTE_GERAL_RLM_03, ...LOTE_GERAL_RLM_04,
];
