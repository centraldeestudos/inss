// Laboratórios genéricos por aula: { '<id da aula>': { tipo, ... } }. Tipos em src/logic/lab.js (TIPOS_LAB).
import { LABS_PORT } from './port.js';
import { LABS_INSS } from './inss.js';
export const LABS = { ...LABS_PORT, ...LABS_INSS };
