# Pedido inicial para o ChatGPT (Central INSS)

## Como começar
1. Abra o ChatGPT, crie um **Projeto** chamado "Central INSS" e envie o arquivo `CENTRAL-INSS.zip` (fica na pasta CENTRAL DE ESTUDOS GERAL).
2. Envie também o PDF do edital oficial do INSS.
3. Cole a mensagem abaixo.

## Mensagem para colar

> Você vai continuar sozinho um projeto pronto: a Central de Estudos INSS (app de estudos para concurso, HTML + JavaScript, sem build).
> 1. Descompacte o zip e leia o GUIA-NOVA-CENTRAL.md inteiro. Siga as regras dele sempre (conteúdo "em revisão", fontes reais, nada de prova copiada, nada de cobrança ou publicidade, sem GitHub Actions).
> 2. Com o PDF do edital que enviei, preencha src/data/edital.js (disciplinas, número de questões, pesos e tópicos) e atualize o campo "edital" de src/curso.js. Me mostre o resultado antes de seguir.
> 3. Depois, escreva as aulas uma disciplina por vez, no formato de src/data/aulas-port-lote.js, com pelo menos 3 questões comentadas por aula. Apague os exemplos que não pertencerem ao edital.
> 4. A cada etapa, rode `npm test` (se puder executar código) e me devolva **só os arquivos que mudaram**, com o caminho de cada um, ou um zip com a pasta inteira.

## Como publicar o que o ChatGPT fizer (sem terminal)
1. Copie os arquivos que ele devolver para dentro da pasta CENTRAL DE ESTUDOS INSS, no mesmo caminho.
2. Entre em https://github.com/centraldeestudos/inss → **Add file → Upload files** → arraste os arquivos/pastas mudados → **Commit changes**.
3. Em 1–2 minutos o site atualiza: https://centraldeestudos.github.io/inss/
4. De vez em quando peça ao ChatGPT: "suba a versão como faria o `npm run versao`" (muda o número em sw.js e index.html), para o celular pegar a versão nova.
