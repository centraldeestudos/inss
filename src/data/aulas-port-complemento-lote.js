import { mk, juntar } from './lote-helper.js';

const unidades = [
  {
    "n": "05",
    "t": "Tipologia textual",
    "obj": "Identificar a finalidade predominante de uma sequência.",
    "zero": "Um mesmo cartaz pode descrever um posto e orientar o visitante. Classifique cada passagem pelo que ela faz.",
    "melhor": "O imperativo costuma orientar ações. A sequência temporal organiza uma narrativa. Uma tese sustentada por razões caracteriza argumentação.",
    "prova": "Não decida pelo suporte: dois avisos afixados na mesma porta podem ter finalidades distintas.",
    "conceito": "Sequência predominante",
    "pares": [
      [
        "Relatar fatos",
        "Narração"
      ],
      [
        "Caracterizar um lugar",
        "Descrição"
      ],
      [
        "Orientar uma ação",
        "Injunção"
      ],
      [
        "Defender uma tese",
        "Argumentação"
      ]
    ],
    "casos": [
      [
        "“Retire a senha e aguarde a chamada.” Predomina a injunção.",
        true,
        "Os dois imperativos orientam a conduta do leitor."
      ],
      [
        "“A sala tinha três guichês e paredes claras.” O trecho narra uma sucessão de ações.",
        false,
        "Os detalhes compõem um retrato do espaço. Nenhum acontecimento sucede outro."
      ],
      [
        "“Devemos ampliar o horário, pois a fila dobra ao meio-dia.” O dado sobre a fila sustenta uma tese.",
        true,
        "A primeira oração propõe uma medida e a segunda oferece uma razão para adotá-la."
      ]
    ],
    "fonte": {
      "titulo": "Tipo textual",
      "autor": "Colaboradores da Wikipédia",
      "url": "https://pt.wikipedia.org/wiki/Tipo_textual",
      "publicacao": "Texto disponível na fonte indicada",
      "consulta": "2026-12-08",
      "trechos": "Sequência predominante"
    }
  },
  {
    "n": "07",
    "t": "Ortografia e hífen",
    "obj": "Aplicar as regras de prefixação aos casos de vogais e consoantes.",
    "zero": "Quem escreve um aviso precisa escolher entre “autoatendimento” e “auto-atendimento”. Observe as letras dos dois lados da junção.",
    "melhor": "Em auto + atendimento, as vogais de contato são diferentes. Em micro + ondas, são iguais. Com anti + social, duplica-se o s para preservar o som.",
    "prova": "A regra depende também do prefixo. Não generalize estas três formações para toda palavra composta.",
    "conceito": "Grafias com prefixos",
    "pares": [
      [
        "auto + atendimento",
        "autoatendimento"
      ],
      [
        "micro + ondas",
        "micro-ondas"
      ],
      [
        "anti + social",
        "antissocial"
      ],
      [
        "auto + retrato",
        "autorretrato"
      ]
    ],
    "casos": [
      [
        "“Auto-atendimento” é a grafia adequada para identificar o terminal.",
        false,
        "Auto termina em o e atendimento começa em a. A forma é autoatendimento."
      ],
      [
        "Em “micro-ondas”, o hífen separa as vogais iguais na junção.",
        true,
        "Micro termina em o e ondas começa em o. Essa coincidência exige o hífen nesse caso."
      ],
      [
        "O aviso “Evite condutas antisociais” emprega corretamente o prefixo.",
        false,
        "Depois da vogal de anti, duplica-se o s inicial de social. No plural, escreve-se antissociais."
      ]
    ],
    "fonte": {
      "titulo": "Acordo Ortográfico, Base XVI",
      "autor": "Estados signatários",
      "url": "https://www2.camara.leg.br/legin/fed/decret/2008/decreto-6583-29-setembro-2008-581372-normaatualizada-pe.html",
      "publicacao": "Texto disponível na fonte indicada",
      "consulta": "2026-12-08",
      "trechos": "Grafias com prefixos"
    }
  },
  {
    "n": "08",
    "t": "Acentuação gráfica",
    "obj": "Distinguir sílaba tônica, hiato e acento diferencial.",
    "zero": "Leia em voz alta “público” e “publico”. A posição da sílaba forte muda o sentido da palavra.",
    "melhor": "Todas as proparoxítonas recebem acento. O i tônico de saída forma sílaba própria após vogal. Pôde e pode distinguem passado e presente.",
    "prova": "Localize primeiro a sílaba tônica. Palavras com a mesma terminação podem seguir regras diferentes.",
    "conceito": "Posição e função do acento",
    "pares": [
      [
        "público",
        "Proparoxítona"
      ],
      [
        "saída",
        "Hiato com i tônico"
      ],
      [
        "pôde",
        "Passado de poder"
      ],
      [
        "ideia",
        "Paroxítona sem acento"
      ]
    ],
    "casos": [
      [
        "Em “o técnico chegou”, a palavra “técnico” recebe acento por ser proparoxítona.",
        true,
        "A sílaba téc é a antepenúltima. Toda proparoxítona é acentuada."
      ],
      [
        "“Saída” e “saiba” apresentam o mesmo tipo de encontro entre a e i.",
        false,
        "Sa-í-da separa as vogais em sílabas. Em sai-ba, elas pertencem à mesma sílaba."
      ],
      [
        "Em “Ontem ela pôde retornar”, retirar o circunflexo mantém o mesmo tempo verbal.",
        false,
        "Pôde é pretérito perfeito. Pode é forma do presente."
      ]
    ],
    "fonte": {
      "titulo": "Acordo Ortográfico, Bases IX, X e XI",
      "autor": "Estados signatários",
      "url": "https://www2.camara.leg.br/legin/fed/decret/2008/decreto-6583-29-setembro-2008-581372-normaatualizada-pe.html",
      "publicacao": "Texto disponível na fonte indicada",
      "consulta": "2026-12-08",
      "trechos": "Posição e função do acento"
    }
  },
  {
    "n": "09",
    "t": "Crase no atendimento",
    "obj": "Reconhecer quando a preposição a encontra o artigo a.",
    "zero": "Compare “Entregue a ficha” e “Entregue a ficha à supervisora”. A ficha é o objeto entregue. A supervisora recebe o documento.",
    "melhor": "Quem entrega algo entrega a alguém. Diante de a supervisora, a preposição e o artigo se fundem. No masculino, aparece ao supervisor.",
    "prova": "Verifique se há preposição antes de procurar o artigo. Antes de infinitivo, não há artigo feminino.",
    "conceito": "Preposição e artigo",
    "pares": [
      [
        "à diretora",
        "Preposição e artigo"
      ],
      [
        "a partir de",
        "Antes de infinitivo"
      ],
      [
        "ao diretor",
        "Teste com masculino"
      ],
      [
        "às oito horas",
        "Hora determinada"
      ]
    ],
    "casos": [
      [
        "Em “A equipe retornou à agência”, a troca por “ao posto” ajuda a justificar o acento.",
        true,
        "Retornar a um lugar exige a preposição nessa construção. Agência admite o artigo feminino."
      ],
      [
        "Em “Começou à conferir os dados”, o acento é obrigatório.",
        false,
        "Conferir é verbo no infinitivo e não recebe artigo feminino. Escreve-se começou a conferir."
      ],
      [
        "Em “A servidora arquivou a ficha”, o segundo a deve receber acento grave.",
        false,
        "Arquivar algo introduz objeto direto. O a de a ficha é apenas artigo."
      ]
    ],
    "fonte": {
      "titulo": "Manual de Comunicação — Crase",
      "autor": "Senado Federal",
      "url": "https://www12.senado.leg.br/manualdecomunicacao/estilos/crase",
      "publicacao": "Texto disponível na fonte indicada",
      "consulta": "2026-12-08",
      "trechos": "Preposição e artigo"
    }
  },
  {
    "n": "10",
    "t": "Pontuação e sentido",
    "obj": "Identificar o efeito das vírgulas sobre o alcance de uma informação.",
    "zero": "Compare “Os pedidos que chegaram hoje serão lidos” e “Os pedidos, que chegaram hoje, serão lidos”. Quem chegou hoje em cada leitura?",
    "melhor": "Sem vírgulas, a oração seleciona parte dos pedidos. Entre vírgulas, acrescenta uma explicação sobre o conjunto já identificado.",
    "prova": "Leia a frase sem o trecho intercalado. Confira também se uma vírgula separou indevidamente o sujeito de seu verbo.",
    "conceito": "Funções da vírgula",
    "pares": [
      [
        "Ana, confira o prazo.",
        "Vocativo"
      ],
      [
        "Os papéis, já secos, seguiram.",
        "Intercalação"
      ],
      [
        "Os pedidos que chegaram hoje",
        "Restrição"
      ],
      [
        "senha, ficha e caneta",
        "Enumeração"
      ]
    ],
    "casos": [
      [
        "Em “Colega, revise o cadastro”, a vírgula separa o vocativo.",
        true,
        "Colega é a pessoa a quem o pedido se dirige. O termo fica isolado."
      ],
      [
        "Em “O prazo dos recursos, terminou ontem”, a vírgula é necessária pelo tamanho do sujeito.",
        false,
        "O sujeito completo é o prazo dos recursos. Seu comprimento não autoriza a separação do verbo."
      ],
      [
        "Acrescentar vírgulas em “Os processos que tinham laudo seguiram” pode mudar quais processos seguiram.",
        true,
        "A restritiva seleciona os que tinham laudo. A explicativa atribui o laudo a todos os processos já identificados."
      ]
    ],
    "fonte": {
      "titulo": "Manual de Redação da Presidência da República, 3ª edição",
      "autor": "Presidência da República",
      "url": "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf",
      "publicacao": "3ª edição, 2018",
      "consulta": "2026-12-08",
      "trechos": "Pontuação e orações relativas"
    }
  },
  {
    "n": "11",
    "t": "Concordância nominal e verbal",
    "obj": "Localizar o núcleo que determina a flexão.",
    "zero": "No aviso “Faltam duas assinaturas”, procure o que está faltando. O sujeito vem depois do verbo.",
    "melhor": "A ordem dos termos não altera a concordância. Já haver no sentido de existir é impessoal. O adjetivo que qualifica um substantivo concorda com ele.",
    "prova": "Troque o sujeito plural pelo singular para ouvir a mudança. Distinga o verbo existir do haver impessoal.",
    "conceito": "Flexões na frase",
    "pares": [
      [
        "Faltam duas assinaturas.",
        "Sujeito plural posposto"
      ],
      [
        "Havia duas filas.",
        "Verbo impessoal"
      ],
      [
        "Seguem anexas as cópias.",
        "Adjetivo no feminino plural"
      ],
      [
        "Existe um prazo.",
        "Sujeito singular"
      ]
    ],
    "casos": [
      [
        "“Chegaram os documentos” está de acordo com a norma-padrão.",
        true,
        "O sujeito os documentos é plural e vem depois de chegaram."
      ],
      [
        "“Houveram três desistências” está correto porque desistências está no plural.",
        false,
        "Haver com sentido de existir permanece na terceira pessoa do singular. Houve três desistências."
      ],
      [
        "Ao substituir “o laudo” por “as declarações” em “Segue anexo o laudo”, obtém-se “Seguem anexas as declarações”.",
        true,
        "Seguem concorda com o sujeito plural. Anexas concorda em gênero e número com declarações."
      ]
    ],
    "fonte": {
      "titulo": "Manual de Redação da Presidência da República, 3ª edição",
      "autor": "Presidência da República",
      "url": "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf",
      "publicacao": "3ª edição, 2018",
      "consulta": "2026-12-08",
      "trechos": "Concordância verbal e nominal"
    }
  },
  {
    "n": "12",
    "t": "Regência nominal e verbal",
    "obj": "Reconhecer qual termo exige a preposição.",
    "zero": "Compare “A equipe necessita de apoio” e “O apoio é necessário à equipe”. Observe qual palavra pede complemento em cada frase.",
    "melhor": "Um verbo ou um nome pode reger o complemento. Em obedece ao prazo, a vem do verbo. Em favorável ao pedido, a vem do adjetivo.",
    "prova": "Na oração relativa, reconstrua a ordem direta para descobrir a preposição: referi-me ao prazo → prazo a que me referi.",
    "conceito": "Termos regentes",
    "pares": [
      [
        "obedecer",
        "Verbo que rege a"
      ],
      [
        "necessitar de apoio",
        "Complemento iniciado por de"
      ],
      [
        "favorável ao pedido",
        "Regência de adjetivo"
      ],
      [
        "prazo a que me referi",
        "Preposição antes do relativo"
      ]
    ],
    "casos": [
      [
        "Em “Ela é favorável ao recurso”, a preposição é exigida pelo adjetivo favorável.",
        true,
        "É favorável a algo. A preposição a se une ao artigo o de recurso."
      ],
      [
        "Em “A regra que me referi foi publicada”, a omissão da preposição está de acordo com a norma-padrão.",
        false,
        "Quem se refere, refere-se a algo. A forma é a regra a que me referi."
      ],
      [
        "Em “A servidora obedeceu ao protocolo”, ao resulta de preposição e artigo.",
        true,
        "Obedecer pede a. Protocolo aparece com o artigo o, produzindo ao."
      ]
    ],
    "fonte": {
      "titulo": "Manual de Redação da Presidência da República, 3ª edição",
      "autor": "Presidência da República",
      "url": "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf",
      "publicacao": "3ª edição, 2018",
      "consulta": "2026-12-08",
      "trechos": "Regência"
    }
  },
  {
    "n": "13",
    "t": "Correspondência no padrão ofício",
    "obj": "Redigir assunto, abertura e fecho adequados ao destinatário.",
    "zero": "É preciso solicitar documentos a outra unidade. O destinatário deve entender a providência logo na primeira leitura.",
    "melhor": "Um assunto específico facilita a localização. No corpo, apresente o objetivo de forma direta e use parágrafos para organizar as informações.",
    "prova": "No padrão do Manual, o fecho depende da relação hierárquica. Verifique também se o texto identifica qual ação se espera do destinatário.",
    "conceito": "Partes do expediente",
    "pares": [
      [
        "Assunto",
        "Resumo do teor"
      ],
      [
        "Vocativo",
        "Chamamento ao destinatário"
      ],
      [
        "Respeitosamente",
        "Fecho para hierarquia superior"
      ],
      [
        "Atenciosamente",
        "Fecho para mesma hierarquia ou inferior"
      ]
    ],
    "casos": [
      [
        "“Assunto: Solicitação de cópia do relatório” informa melhor o objeto que “Assunto: Diversos”.",
        true,
        "A primeira formulação identifica a ação e o documento. Diversos deixa o leitor sem indicação do conteúdo."
      ],
      [
        "Para abrir uma solicitação, o Manual recomenda preferir “Tenho a honra de solicitar” a “Solicito”.",
        false,
        "O Manual orienta iniciar diretamente e evitar fórmulas cerimoniosas que atrasam a exposição do objetivo."
      ],
      [
        "No padrão do Manual, “Respeitosamente” é o fecho para autoridade de hierarquia superior.",
        true,
        "A escolha acompanha a relação hierárquica. Para mesma hierarquia, inferior ou demais casos, o Manual indica Atenciosamente."
      ]
    ],
    "fonte": {
      "titulo": "Manual de Redação da Presidência da República, 3ª edição",
      "autor": "Presidência da República",
      "url": "https://www.gov.br/cvm/pt-br/assuntos/noticias/anexos/2020/20201222_Manual_Redacao_Presidencia.pdf",
      "publicacao": "3ª edição, 2018",
      "consulta": "2026-12-08",
      "trechos": "Atributos da redação oficial e partes do padrão ofício"
    }
  }
];

function montar(u) {
  const [afirmacao, julgamento, motivo] = u.casos[0];
  const questoes = u.casos.map(([texto, certo, comentario]) => [
    texto, [u.prova, u.melhor], 'Julgue a afirmação usando a regra estudada.',
    [true, false].map((opcao) => ({
      texto: opcao ? 'Certo' : 'Errado', correta: opcao === certo,
      comentario: (opcao === certo ? 'Você acertou. ' : 'Reveja o julgamento. ') + comentario,
    })),
  ]);
  return mk({
    id: 'port-' + u.n + '-inss', disciplina: 'PORT', topico: 'PORT-' + u.n,
    skill: 'port-inss-' + u.n, autor: 'Codex (assistente de IA)',
    aula: {
      titulo: u.t, subtitulo: u.obj, duracaoMin: 8, desafioTitulo: u.conceito,
      objetivo: u.obj, preRequisitos: [], situacao: u.zero,
      camadas: { zero: [u.zero], melhor: [u.melhor], prova: [u.prova] },
      explicacoesAlternativas: [u.prova], exemplos: u.pares.map(([a,b]) => a + ' → ' + b),
      analogia: { situacao: u.pares[0][0], conceito: u.conceito, correspondencias: u.pares, limites: u.prova },
      definicao: { titulo: u.conceito, itens: [u.melhor] },
      exemploResolvido: { enunciado: afirmacao, passos: [u.prova, motivo, julgamento ? 'Item certo.' : 'Item errado.'] },
      errosFrequentes: u.casos.filter(([,certo]) => !certo).map(([texto,,comentario]) => [texto, comentario]),
      explique: 'Explique com suas palavras e dê um novo exemplo de ' + u.t.toLowerCase() + '.',
      revisao: u.pares, referencias: [u.fonte],
    },
    qs: questoes,
  });
}
export const complementoPort = juntar(unidades.map(montar));
