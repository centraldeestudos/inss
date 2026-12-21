// Resumo de véspera — INFO. Montado a partir das aulas e questões do app, com complementos escritos à mão nos assuntos sem aula. Em revisão.
export const VESPERA_INFO = {
  "INFO-01": {
    "cai": [
      "**Internet:** rede pública mundial. **Intranet:** rede privada da organização com as mesmas tecnologias da internet (TCP/IP, HTTP). **Extranet:** parte da intranet aberta a parceiros.",
      "**HTTP** transfere páginas; **HTTPS** faz o mesmo com criptografia (TLS). **DNS** traduz nomes em endereços IP.",
      "Uma intranet é uma rede privada que utiliza os mesmos protocolos da Internet, como o TCP/IP, e cujo acesso é restrito aos usuários autorizados da organização.",
      "O DNS é o serviço responsável por traduzir nomes de domínio, como www.gov.br, em endereços IP.",
      "O protocolo HTTPS oferece comunicação cifrada entre o navegador e o servidor, por meio do TLS."
    ],
    "pegadinhas": [
      "**Erro comum:** dizer que intranet não usa protocolos da internet. **Certo:** usa os mesmos (TCP/IP); muda só o acesso, que é restrito.",
      "**Erro comum:** achar que HTTPS garante que o site é honesto. **Certo:** garante a conexão cifrada e o certificado do domínio, não a boa-fé do dono.",
      "**Item errado:** \"Por ser uma rede interna, a intranet não pode ser acessada de fora da organização em nenhuma hipótese.\" **Certo:** O acesso externo é possível, por exemplo por VPN, desde que autorizado e protegido."
    ],
    "base": [
      "Conteúdo do edital: noções de internet, intranet e redes."
    ]
  },
  "INFO-02": {
    "cai": [
      "**Navegadores** (Chrome, Firefox, Edge): abas, favoritos, histórico, downloads e navegação anônima ou privativa.",
      "**Busca:** aspas buscam a frase exata; o sinal de menos exclui termo; **site:** limita a um domínio; **filetype:** busca por tipo de arquivo.",
      "**Nuvem:** armazenamento e programas acessados pela internet (Google Drive, OneDrive), com sincronização entre aparelhos.",
      "No backup incremental, são copiados apenas os arquivos criados ou alterados desde o último backup, seja ele completo ou incremental."
    ],
    "pegadinhas": [
      "**Erro comum:** achar que a navegação anônima esconde o acesso do provedor ou da empresa. **Certo:** ela só não grava histórico e cookies no próprio computador.",
      "**Erro comum:** confundir favoritos com histórico. **Certo:** favoritos são salvos pelo usuário; histórico é gravado automaticamente.",
      "**Item errado:** \"Armazenar arquivos em nuvem dispensa qualquer cuidado com senha, pois o provedor do serviço é o único responsável pela segurança da conta.\" **Certo:** A segurança é compartilhada: o usuário precisa de senha forte e, de preferência, verificação em duas etapas."
    ],
    "base": [
      "Conteúdo do edital: ferramentas e procedimentos de internet e intranet."
    ]
  },
  "INFO-03": {
    "cai": [
      "**Writer** (textos), **Calc** (planilhas) e **Impress** (apresentações) formam o LibreOffice, gratuito e de código aberto.",
      "Formato nativo **ODF**: .odt (Writer), .ods (Calc), .odp (Impress); abre e salva arquivos do Office (.docx, .xlsx, .pptx).",
      "No LibreOffice, o Writer edita textos, o Calc edita planilhas e o Impress edita apresentações.",
      "O formato padrão de arquivo do LibreOffice Calc é o .ods, do padrão ODF.",
      "No LibreOffice Calc, a fórmula =SOMA(A1:A4) soma os valores das células de A1 a A4."
    ],
    "pegadinhas": [
      "**Erro comum:** achar que no Calc a fórmula começa sem sinal. **Certo:** começa com = (por exemplo, =SOMA(A1:A5)).",
      "**Item errado:** \"No LibreOffice Calc, ao copiar a fórmula =$A$1*B1 de C1 para C2, ela se torna =$A$2*B2.\" **Certo:** O cifrão trava a referência. A fórmula em C2 fica =$A$1*B2: só a parte relativa muda.",
      "**Item errado:** \"O LibreOffice é incapaz de abrir arquivos criados no Microsoft Word, como os de extensão .docx.\" **Certo:** O Writer abre e salva .docx. Pode haver pequenas diferenças de formatação."
    ],
    "base": [
      "Conteúdo do edital: LibreOffice (Writer, Calc e Impress)."
    ]
  },
  "INFO-04": {
    "cai": [
      "**Explorador de Arquivos** organiza pastas e arquivos; a **Lixeira** guarda o que foi apagado do disco local até ser esvaziada.",
      "Atalhos clássicos: **Ctrl+C** copiar, **Ctrl+X** recortar, **Ctrl+V** colar, **Ctrl+Z** desfazer, **Windows+E** abre o Explorador, **Windows+L** bloqueia a tela.",
      "**Shift+Delete** apaga sem passar pela Lixeira.",
      "No Windows 10, a combinação Ctrl + Shift + Esc abre diretamente o Gerenciador de Tarefas.",
      "No Windows, a tecla do logotipo do Windows combinada com a tecla L bloqueia o computador.",
      "No Windows, a tecla do logotipo do Windows combinada com a tecla D mostra a área de trabalho."
    ],
    "pegadinhas": [
      "**Erro comum:** achar que arquivo apagado de pen drive vai para a Lixeira. **Certo:** de mídia removível e de rede, em regra, é apagado direto.",
      "**Erro comum:** confundir arrastar dentro da mesma unidade e entre unidades. **Certo:** na mesma unidade arrastar move; para outra unidade, copia.",
      "**Item errado:** \"No Windows 10, ao selecionar um arquivo e pressionar Shift + Delete, o arquivo é enviado para a Lixeira, de onde pode ser restaurado.\" **Certo:** Shift + Delete exclui sem passar pela Lixeira, depois de pedir confirmação."
    ],
    "base": [
      "Conteúdo do edital: Windows 7 e 10, conceitos de pastas, arquivos e atalhos."
    ]
  },
  "INFO-05": {
    "cai": [
      "**SMTP** envia e-mail; **POP3** baixa as mensagens para o computador; **IMAP** mantém as mensagens no servidor e sincroniza.",
      "**Para:** destinatário principal. **Cc:** cópia visível. **Cco:** cópia oculta (os demais não veem quem está em Cco).",
      "**Webmail:** e-mail lido pelo navegador, sem programa instalado.",
      "Na navegação privativa (anônima), o navegador não guarda o histórico após a janela ser fechada, mas o provedor de acesso e os sites visitados ainda podem identificar a conexão.",
      "Os destinatários incluídos no campo Cco de uma mensagem de e-mail não são vistos pelos demais destinatários.",
      "Cookies são pequenos arquivos que os sites gravam no navegador, por exemplo para manter o usuário conectado ou lembrar preferências."
    ],
    "pegadinhas": [
      "**Erro comum:** achar que quem está em Cco vê os outros destinatários em Cco. **Certo:** cada destinatário oculto não aparece para ninguém.",
      "**Erro comum:** dizer que o IMAP apaga a mensagem do servidor ao ler. **Certo:** quem tende a baixar e retirar do servidor é o POP3.",
      "**Item errado:** \"O protocolo SMTP é utilizado para o recebimento de mensagens, enquanto o IMAP é utilizado exclusivamente para o envio.\" **Certo:** É o contrário: SMTP envia; POP3 e IMAP recebem. O IMAP mantém as mensagens no servidor."
    ],
    "base": [
      "Conteúdo do edital: navegação e correio eletrônico."
    ]
  },
  "INFO-06": {
    "cai": [
      "**Vírus** precisa de hospedeiro e de execução; **worm** se espalha sozinho pela rede; **cavalo de troia** parece útil, mas abre brecha; **ransomware** sequestra dados e pede resgate.",
      "**Backup:** completo (tudo), incremental (só o que mudou desde o último backup de qualquer tipo) e diferencial (o que mudou desde o último completo).",
      "Diferentemente do vírus, o worm se propaga automaticamente pelas redes, sem precisar se anexar a um arquivo hospedeiro.",
      "Ransomware é um tipo de código malicioso que torna os dados inacessíveis, geralmente por criptografia, e exige pagamento para restabelecer o acesso.",
      "Phishing é uma técnica de engenharia social em que o golpista se passa por instituição confiável para obter dados do usuário, como senhas.",
      "Um cavalo de troia é um programa que, além de executar as funções aparentemente úteis para as quais foi projetado, executa outras, normalmente maliciosas, sem o conhecimento do usuário."
    ],
    "pegadinhas": [
      "**Erro comum:** achar que firewall é antivírus. **Certo:** firewall filtra o tráfego da rede; antivírus detecta e remove programas maliciosos.",
      "**Item errado:** \"O firewall é um programa destinado a remover vírus já instalados no computador.\" **Certo:** O firewall filtra o tráfego da rede conforme regras. Quem detecta e remove códigos maliciosos é o antivírus (antimalware)."
    ],
    "base": [
      "Conteúdo do edital: segurança da informação, procedimentos de backup e proteção."
    ]
  }
};
