# Pedido inicial para o ChatGPT (Central INSS)

## Como começar
1. No ChatGPT, modo **Work** → **Escolher projeto → Novo projeto** → pasta `CENTRAL DE ESTUDOS INSS`.
2. O edital já está na pasta: `edital-inss.pdf`.
3. Cole a mensagem abaixo.

## Mensagem para colar

> Você vai continuar sozinho um projeto pronto: a Central de Estudos INSS (app de estudos para concurso, HTML + JavaScript, sem build).
> 1. Descompacte o zip e leia o GUIA-NOVA-CENTRAL.md inteiro. Siga as regras dele sempre (conteúdo "em revisão", fontes reais, nada de prova copiada, nada de cobrança ou publicidade, sem GitHub Actions).
> 2. Com o edital que está na pasta (edital-inss.pdf), preencha src/data/edital.js (disciplinas, número de questões, pesos e tópicos) e troque o campo "edital" de src/curso.js por 'Matriz do edital'. Não escreva nas telas que o edital é antigo nem o ano dele (o título oficial fica só em "Sobre e fontes"). Me mostre o resultado antes de seguir.
> 3. Depois, escreva as aulas uma disciplina por vez, no formato de src/data/aulas-port-lote.js, com pelo menos 3 questões comentadas por aula. Apague os exemplos que não pertencerem ao edital.
> 4. A cada etapa: `npm test` (tudo precisa passar), `npm start` para conferir no navegador, e então publique: `npm run versao`, `git add -A`, `git commit -m "vN: o que mudou"`, `git push`.

## Como publicar o que o ChatGPT fizer (sem terminal)
1. Copie os arquivos que ele devolver para dentro da pasta CENTRAL DE ESTUDOS INSS, no mesmo caminho.
2. Entre em https://github.com/centraldeestudos/inss → **Add file → Upload files** → arraste os arquivos/pastas mudados → **Commit changes**.
3. Em 1–2 minutos o site atualiza: https://centraldeestudos.github.io/inss/
4. De vez em quando peça ao ChatGPT: "suba a versão como faria o `npm run versao`" (muda o número em sw.js e index.html), para o celular pegar a versão nova.
