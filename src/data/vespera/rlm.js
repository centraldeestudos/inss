// Resumo de véspera — RLM. Montado a partir das aulas e questões do app, com complementos escritos à mão nos assuntos sem aula. Em revisão.
export const VESPERA_RLM = {
  "RLM-01": {
    "cai": [
      "A frase \"Que horas são?\" não é uma proposição, pois não pode ser classificada como verdadeira ou falsa.",
      "Uma proposição composta formada por quatro proposições simples distintas tem tabela-verdade com 16 linhas.",
      "Se P é verdadeira e Q é falsa, então a proposição P → Q é falsa.",
      "A negação de \"Pedro estuda e trabalha\" é \"Pedro não estuda ou não trabalha\"."
    ],
    "numeros": [
      "Tabela-verdade com n proposições simples tem **2ⁿ linhas** (3 proposições = 8 linhas)."
    ],
    "pegadinhas": [
      "**Erro comum:** negar \"p e q\" como \"não p e não q\". **Certo:** a negação de \"p e q\" é \"não p **ou** não q\" (De Morgan).",
      "**Item errado:** \"A sentença \"x + 3 = 5\" é uma proposição simples verdadeira.\" **Certo:** É uma sentença aberta: o valor depende de x. Só vira proposição quando x é definido.",
      "**Item errado:** \"Uma proposição composta formada por três proposições simples distintas tem tabela-verdade com 6 linhas.\" **Certo:** 2³ = 8 linhas, e não 6.",
      "**Item errado:** \"A negação de \"Se chove, então a rua fica molhada\" é \"Se não chove, então a rua não fica molhada\".\" **Certo:** Nega-se a condicional mantendo a primeira parte e negando a segunda: \"Chove e a rua não fica molhada\"."
    ],
    "base": [
      "Conteúdo do edital: lógica proposicional, conectivos e equivalências."
    ]
  },
  "RLM-02": {
    "cai": [
      "**Tautologia:** proposição sempre verdadeira, qualquer que seja o valor das simples (ex.: \"p ou não p\").",
      "**Contradição:** sempre falsa (ex.: \"p e não p\"). **Contingência:** pode ser verdadeira ou falsa.",
      "**Equivalências que mais caem:** \"se p, então q\" equivale a \"se não q, então não p\" e a \"não p ou q\".",
      "A proposição P ∨ ¬P é uma tautologia.",
      "A proposição (P ∧ Q) → P é uma tautologia.",
      "A proposição P → (P ∨ Q) é uma tautologia."
    ],
    "pegadinhas": [
      "**Erro comum:** achar que \"se p, então q\" equivale a \"se q, então p\". **Certo:** a recíproca não é equivalente; a contrapositiva é.",
      "**Erro comum:** negar \"se p, então q\" como \"se p, então não q\". **Certo:** a negação é \"p e não q\".",
      "**Item errado:** \"A proposição P ∧ ¬P é uma tautologia.\" **Certo:** É uma contradição: P e não P nunca são verdadeiras ao mesmo tempo.",
      "**Item errado:** \"A proposição P → Q é equivalente a Q → P.\" **Certo:** P → Q equivale a ¬Q → ¬P (contrapositiva). Q → P é a recíproca, que não é equivalente."
    ],
    "base": [
      "Conteúdo do edital: tautologia, contradição e equivalências lógicas."
    ]
  },
  "RLM-03": {
    "cai": [
      "**União** (A ∪ B): está em pelo menos um. **Interseção** (A ∩ B): está nos dois. **Diferença** (A − B): está em A e não em B.",
      "**Quantidade da união:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
      "Em problemas com três conjuntos, comece o diagrama de Venn **pelo centro** (a interseção dos três) e vá para fora.",
      "Se A = {1, 2, 3, 4} e B = {3, 4, 5}, então A − B = {1, 2}.",
      "Um conjunto com 4 elementos possui 16 subconjuntos, incluindo o vazio e o próprio conjunto.",
      "Em uma pesquisa com 100 pessoas, 60 leem o jornal A, 50 leem o jornal B e 20 leem os dois. Nesse caso, 10 pessoas não leem nenhum dos dois jornais.",
      "Em uma turma de 40 alunos, 25 gostam de matemática, 20 gostam de português e 8 não gostam de nenhuma das duas. Assim, 13 alunos gostam das duas matérias."
    ],
    "pegadinhas": [
      "**Erro comum:** somar os grupos sem tirar a interseção. **Certo:** quem está nos dois foi contado duas vezes; subtraia uma vez.",
      "**Erro comum:** esquecer quem não está em nenhum conjunto. **Certo:** total = união + os que ficaram de fora.",
      "**Item errado:** \"Se A = {1, 2, 3, 4} e B = {3, 4, 5}, então A ∪ B tem 7 elementos.\" **Certo:** Na união os repetidos contam uma vez: A ∪ B = {1, 2, 3, 4, 5}, com 5 elementos."
    ],
    "base": [
      "Conteúdo do edital: operações com conjuntos e diagramas."
    ]
  },
  "RLM-04": {
    "cai": [
      "**Porcentagem é fração de 100:** 25% = 25/100 = 0,25.",
      "**Aumentos e descontos sucessivos se multiplicam:** subir 10% e depois 10% dá ×1,10 × 1,10 = ×1,21 (21%, não 20%).",
      "**Fator:** aumento de x% → multiplica por (1 + x/100); desconto de x% → por (1 − x/100).",
      "Dois aumentos sucessivos de 10% equivalem a um aumento total de 21%.",
      "Se o preço de um produto passou de R$ 80 para R$ 100, o aumento foi de 25%.",
      "15% de 240 é igual a 36."
    ],
    "numeros": [
      "Subir 20% e depois descer 20% deixa o valor em **96%** do original (1,2 × 0,8 = 0,96)."
    ],
    "pegadinhas": [
      "**Erro comum:** achar que +20% e −20% voltam ao valor inicial. **Certo:** sobra 96%, perda de 4%.",
      "**Erro comum:** calcular a variação sobre o valor final. **Certo:** a variação percentual é sempre sobre o valor de partida.",
      "**Item errado:** \"Um produto que sofre aumento de 20% e, em seguida, desconto de 20% volta ao preço original.\" **Certo:** 1,20 × 0,80 = 0,96. O preço final é 4% menor que o original.",
      "**Item errado:** \"Se o preço de um produto caiu de R$ 100 para R$ 80, a redução foi de 25%.\" **Certo:** Redução de 20 sobre o valor inicial 100: 20%. Os 25% seriam calculados sobre 80, o que está errado."
    ],
    "base": [
      "Conteúdo do edital: porcentagens e problemas aritméticos."
    ]
  }
};
