// Vídeos aprovados por aula: { '<id da aula>': { youtube: '<id de 11 caracteres>', titulo, canal } }.
// Só entram vídeos aprovados pela pessoa responsável.
export const VIDEOS = {};
export const ID_YOUTUBE = /^[A-Za-z0-9_-]{11}$/;
export function videoDaAula(id) { const v = VIDEOS[id]; return v && ID_YOUTUBE.test(v.youtube) ? v : null; }

// Videoaulas interativas, desenhadas pelo app (motor em logic/videoaula.js). São as mesmas da SEFAZ: '<aula daqui>': ['<lote>', '<videoaula>'].
const doLote = ([lote, id]) => async () => {
  const [{ ATOS }, { linha }, { criarCena }] = await Promise.all([import(`../videoaulas/${lote}.js`), import(`../videoaulas/linha/${id}.js`), import('../logic/cena-kit.js')]);
  return { CENA: criarCena({ aula: id, linha, ...ATOS[id] }) };
};
const CENAS = {
  'const-01-direitos': ['const', 'const-01-direitos'],
  'const-02-administracao': ['const', 'const-05-adm-publica'],
  'port-01-texto': ['port', 'port-01-texto'],
  'port-02-semantica': ['port', 'port-02-semantica'],
  'port-03-morfologia': ['port', 'port-03-morfologia'],
  'port-04-sintaxe': ['port', 'port-04-sintaxe'],
  'port-09-inss': ['port', 'port-05-crase'],
  'adm-02-principios': ['adm', 'adm-01-fundamentos'],
  'adm-03-organizacao': ['adm', 'adm-02-organizacao'],
  'adm-04-servidores': ['adm', 'adm-03-agentes'],
  'adm-05-poderes': ['adm', 'adm-05-poderes'],
  'adm-06-atos': ['adm', 'adm-06-ato'],
  'adm-07-servicos': ['adm', 'adm-07-servicos'],
  'adm-08-controle': ['adm', 'adm-08-controle'],
  'rlm-01-conectivos': ['rlm', 'rlm-01-condicional'],
  'rlm-03-conjuntos': ['rlm', 'rlm-02-conjuntos'],
  'rlm-04-porcentagem': ['rlm', 'rlm-03-numeros'],
};
export const AULAS_COM_CENA = Object.keys(CENAS);
export const cenaDaAula = (id) => (CENAS[id] ? doLote(CENAS[id]) : null);
