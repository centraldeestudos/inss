// Língua Portuguesa e Ética no Serviço Público — itens certo/errado (estilo Cebraspe). Autoral, em revisão.
import { itensCE } from './ce.js';

export const TREINO_PORT = itensCE('PORT', 'inss-port', [
  ['PORT-09', 'Na frase "O atendimento começa às 8 horas", o emprego do sinal indicativo de crase é obrigatório.', true, 'Hora determinada: a (preposição) + as (artigo) = às.'],
  ['PORT-09', 'Está correto o emprego do sinal indicativo de crase em "O servidor começou à analisar os pedidos".', false, 'Não há crase antes de verbo: "começou a analisar".'],
  ['PORT-09', 'Em "Entregue o documento a ela", não ocorre crase, pois não se usa artigo antes de pronome pessoal.', true, 'Antes de pronome pessoal reto ou oblíquo não há crase.'],
  ['PORT-11', 'A frase "Fazem dois anos que o benefício foi concedido" está de acordo com a norma-padrão.', false, 'O verbo fazer indicando tempo é impessoal e fica no singular: "Faz dois anos".'],
  ['PORT-11', 'A frase "Haviam muitas pessoas na fila" está de acordo com a norma-padrão.', false, 'Haver no sentido de existir é impessoal: "Havia muitas pessoas".'],
  ['PORT-11', 'Na frase "Segue anexo as cópias dos documentos", a concordância está correta.', false, 'O verbo e o adjetivo devem concordar com "as cópias": "Seguem anexas as cópias dos documentos".'],
  ['PORT-12', 'No sentido de ver, o verbo assistir exige a preposição a: "Os servidores assistiram ao treinamento".', true, 'Assistir (ver) é transitivo indireto. No sentido de ajudar, é transitivo direto: "assistir o segurado".'],
  ['PORT-12', 'A frase "Prefiro mais atender presencialmente do que por telefone" está de acordo com a norma-padrão.', false, 'Preferir dispensa "mais" e "do que": "Prefiro atender presencialmente a atender por telefone".'],
  ['PORT-08', 'Após o Acordo Ortográfico, a palavra "ideia" deixou de levar acento gráfico.', true, 'Ditongos abertos éi e ói em paroxítonas perderam o acento: ideia, assembleia, heroico.'],
  ['PORT-08', 'O verbo "pôr" manteve o acento diferencial, que o distingue da preposição "por".', true, 'Pôr (verbo) e pôde (passado) mantêm o acento diferencial.'],
  ['PORT-10', 'Na frase "Os segurados que chegaram cedo, foram atendidos primeiro", a vírgula está corretamente empregada.', false, 'Não se separa o sujeito ("Os segurados que chegaram cedo") do verbo ("foram") por vírgula.'],
  ['PORT-13', 'Segundo o Manual de Redação da Presidência da República (3ª edição), o padrão ofício passou a reunir os antigos ofício, aviso e memorando.', true, 'A 3ª edição unificou esses documentos no padrão ofício.'],
  ['PORT-13', 'Nas comunicações oficiais, o fecho "Respeitosamente" é usado para autoridades de hierarquia superior, e "Atenciosamente", para as de mesma hierarquia ou inferior.', true, 'São os dois únicos fechos previstos no Manual.'],
  ['PORT-13', 'Ao empregar o pronome de tratamento Vossa Excelência, o verbo deve ir para a segunda pessoa do plural: "Vossa Excelência sabeis".', false, 'Os pronomes de tratamento levam o verbo para a terceira pessoa: "Vossa Excelência sabe".'],
]);

export const TREINO_ETIC = itensCE('ETIC', 'inss-etic', [
  ['ETIC-01', 'Segundo o Código de Ética do Servidor Público Civil do Poder Executivo Federal, a pena aplicável pela Comissão de Ética é a de suspensão.', false, 'A única pena que a comissão de ética aplica é a censura. Suspensão e demissão são penalidades disciplinares, aplicadas em processo próprio.'],
  ['ETIC-01', 'A Comissão de Ética pode aplicar a pena de demissão ao servidor que pratica falta ética grave.', false, 'A pena ética é a censura. Se houver infração disciplinar, a comissão pode encaminhar o caso para apuração própria.'],
  ['ETIC-01', 'De acordo com o Código de Ética, a função pública se integra à vida particular do servidor, de modo que fatos de sua conduta privada podem acrescer ou diminuir seu bom conceito na vida funcional.', true, 'O Código liga a conduta pessoal à imagem do servidor no serviço público.'],
  ['ETIC-01', 'O servidor pode omitir uma informação verdadeira quando ela for contrária aos interesses da própria Administração.', false, 'Toda pessoa tem direito à verdade. O servidor não pode omiti-la ou falseá-la, ainda que contrária aos interesses da Administração.'],
  ['ETIC-01', 'Integram o Sistema de Gestão da Ética do Poder Executivo Federal a Comissão de Ética Pública, as comissões de ética do Código e as demais comissões de ética e equivalentes nas entidades e órgãos do Executivo federal.', true, 'É a estrutura do Decreto nº 6.029/2007.'],
  ['ETIC-01', 'É vedado ao servidor usar o cargo ou a função, facilidades, amizades, tempo, posição e influências para obter qualquer favorecimento, para si ou para outrem.', true, 'É uma das vedações mais cobradas do Código.'],
  ['ETIC-01', 'Os trabalhos da comissão de ética são públicos e abertos a qualquer interessado, inclusive durante a apuração.', false, 'A apuração é protegida por reserva, para resguardar a honra e a imagem dos envolvidos. O investigado tem acesso aos autos para se defender.'],
  ['ETIC-01', 'Ser assíduo e frequente ao serviço é dever do servidor, pois a ausência injustificada desmoraliza o serviço público.', true, 'O Código trata a assiduidade como dever e associa a falta injustificada à desordem nas relações humanas e ao desprestígio do serviço.'],
]);
