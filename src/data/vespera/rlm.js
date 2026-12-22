// Resumo de véspera — RLM. Montado a partir das aulas e questões do app. Em revisão.
export const VESPERA_RLM = {
  "RLM-01": {
    "cai": [
      "**Proposição** é uma frase declarativa que pode ser **verdadeira (V) ou falsa (F)**, mas não as duas.",
      "Pergunta, ordem, exclamação e desejo não são proposições.",
      "Negar “se...então” não gera outro “se...então”.",
      "**Sentença aberta** tem algo sem definir, como “x + 2 = 5”. Só depois de dar valor a x sabemos se é V ou F.",
      "**Conectivos** ligam proposições: e, ou, ou...ou, se...então, se e somente se.",
      "“Mas” costuma valer como “e”.",
      "**E (P ∧ Q):** V só quando as duas são V.",
      "**Ou (P ∨ Q):** F só quando as duas são F."
    ],
    "numeros": [
      "E: V só em V-V.",
      "Ou: F só em F-F.",
      "Ou...ou: V com valores diferentes.",
      "Se...então: F só em V-F."
    ],
    "pegadinhas": [
      "**Erro comum:** negar “e” e manter “e”. **Certo:** Troque por “ou”.",
      "**Erro comum:** dizer que P → Q equivale a Q → P. **Certo:** A recíproca pode ter outro valor.",
      "**Erro comum:** negar “todo” com “nenhum”. **Certo:** Use “algum não”.",
      "**Item errado:** \"A frase “Que dia bonito!” é uma proposição lógica.\" **Certo:** Frase exclamativa não recebe valor lógico; portanto não é proposição.",
      "**Item errado:** \"“Se estudo, então passo” equivale a “Se não estudo, então não passo”.\" **Certo:** A equivalente é “se não passo, então não estudo”."
    ],
    "base": [
      "Lógica Proposicional (slides da disciplina Matemática Discreta) — Proposições, conectivos, condicional, bicondicional e equivalências."
    ]
  },
  "RLM-02": {
    "cai": [
      "**Tautologia:** composta que é **sempre verdadeira**.",
      "**Contradição:** é **sempre falsa**.",
      "Uma linha F basta para não ser tautologia.",
      "**Contingência:** às vezes é verdadeira e às vezes é falsa.",
      "Para descobrir, monte a tabela e olhe a **última coluna**.",
      "Ser verdadeira hoje não torna a frase uma tautologia.",
      "**P ou não P** é tautologia: uma das partes sempre será V.",
      "**P e não P** é contradição: as duas não podem ser V juntas.",
      "Confira a tabela inteira ou use o atalho; não olhe só a primeira linha."
    ],
    "numeros": [
      "Só V: tautologia.",
      "Só F: contradição.",
      "V e F: contingência."
    ],
    "pegadinhas": [
      "**Erro comum:** chamar toda frase verdadeira de tautologia. **Certo:** Ela deve ser verdadeira em todas as linhas.",
      "**Erro comum:** parar na primeira linha V. **Certo:** Uma linha não prova tudo.",
      "**Erro comum:** trocar contradição por contingência. **Certo:** Contradição só tem F.",
      "**Item errado:** \"Se uma proposição composta é verdadeira em três das quatro linhas, ela é uma tautologia.\" **Certo:** Com valores V e F, trata-se de contingência.",
      "**Item errado:** \"A proposição (P ∨ Q) → P é uma tautologia.\" **Certo:** Teste P falsa e Q verdadeira."
    ],
    "base": [
      "Lógica Proposicional (slides da disciplina Matemática Discreta) — Proposições, conectivos, condicional, bicondicional e equivalências."
    ]
  },
  "RLM-03": {
    "cai": [
      "**Conjunto** é uma coleção de elementos. Se 2 está no conjunto A, escrevemos 2 ∈ A.",
      "**União (A ∪ B):** quem está em A, em B ou nos dois.",
      "“Usa A” pode incluir quem usa os dois. “Usa **apenas** A” não inclui.",
      "**Interseção (A ∩ B):** quem está nos dois.",
      "**Diferença (A − B):** quem está só em A.",
      "“Pelo menos um” é união.",
      "Desenhe círculos que se cruzam e comece pelo **meio**.",
      "**Dois conjuntos:** n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Subtraímos o meio porque foi contado duas vezes."
    ],
    "numeros": [
      "União: em pelo menos um.",
      "Interseção: em todos os indicados.",
      "Diferença: em um e não no outro.",
      "Complementar: fora do conjunto, dentro do total."
    ],
    "pegadinhas": [
      "**Erro comum:** somar 70 + 60 sem tirar 25. **Certo:** O meio seria contado duas vezes.",
      "**Erro comum:** colocar 70 em “só Meu INSS”. **Certo:** 70 é o círculo inteiro.",
      "**Erro comum:** escrever 1 ⊂ {1, 2}. **Certo:** 1 é elemento: use ∈.",
      "**Item errado:** \"Nesse mesmo grupo, 40 pessoas falam apenas inglês.\" **Certo:** Falam apenas inglês 40 − 10 = 30 pessoas.",
      "**Item errado:** \"Se A está contido em B, então todo elemento de B pertence a A.\" **Certo:** A garantia é inversa: todo elemento de A pertence a B."
    ],
    "base": [
      "Portal da Matemática OBMEP — Conjuntos, operações, razões e porcentagens."
    ]
  },
  "RLM-04": {
    "cai": [
      "**Porcentagem** é uma parte de cada 100. 25% são 25 de 100, ou 0,25.",
      "Para achar 25% de 80, faça 0,25 × 80 = 20.",
      "Pergunte sempre: porcentagem **de quê**?",
      "Atalho: 10% é dividir por 10; 1% é dividir por 100; 50% é metade; 25% é a metade da metade.",
      "**Aumento:** multiplique por 1 + taxa. Aumentar 15%: × 1,15.",
      "Dois aumentos de 10% são 21%.",
      "**Desconto:** multiplique por 1 − taxa. Desconto de 15%: × 0,85.",
      "**Sucessivos:** multiplique os fatores. Não some as taxas."
    ],
    "numeros": [
      "Parte = taxa × total.",
      "Aumento: × (1 + taxa).",
      "Desconto: × (1 − taxa).",
      "Variação: diferença ÷ valor antigo."
    ],
    "pegadinhas": [
      "**Erro comum:** somar 10% + 10% em aumentos sucessivos. **Certo:** O segundo incide sobre valor já aumentado.",
      "**Erro comum:** dividir a diferença pelo valor novo. **Certo:** Na variação, a base é o antigo.",
      "**Erro comum:** tirar 15% de 230 para achar o original. **Certo:** Divida por 1,15.",
      "**Item errado:** \"Se um valor passou de R$ 400 para R$ 500, o aumento foi de 20%.\" **Certo:** O aumento foi de 100 ÷ 400 = 25%.",
      "**Item errado:** \"Depois de um aumento de 25%, um serviço custa R$ 150. O preço anterior era R$ 112,50.\" **Certo:** 150 ÷ 1,25 = 120. O preço anterior era R$ 120."
    ],
    "base": [
      "Portal da Matemática OBMEP — Conjuntos, operações, razões e porcentagens."
    ]
  }
};
