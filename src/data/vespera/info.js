// Resumo de véspera — INFO. Montado a partir das aulas e questões do app. Em revisão.
export const VESPERA_INFO = {
  "INFO-01": {
    "cai": [
      "**Rede** é um grupo de aparelhos ligados para trocar dados.",
      "**Internet** é a rede mundial, pública. **Intranet** é a rede interna e restrita de uma organização. **Extranet** é uma parte da intranet liberada a parceiros autorizados.",
      "A intranet pode ser acessada de fora, com autorização e, por exemplo, VPN.",
      "As três usam os mesmos protocolos, principalmente **TCP/IP**.",
      "**Protocolo** é um conjunto de regras para a comunicação.",
      "Internet e Web não são iguais: a Web é um serviço que funciona sobre a internet.",
      "**DNS:** traduz nome, como gov.br, em endereço IP. **DHCP:** distribui endereços IP automaticamente.",
      "**IPv4:** 32 bits. **IPv6:** 128 bits. Endereços privados precisam de **NAT** para sair à internet."
    ],
    "numeros": [
      "HTTP/HTTPS: páginas.",
      "DNS: nomes em endereços.",
      "DHCP: distribuição de IP.",
      "SMTP: envio de e-mail."
    ],
    "pegadinhas": [
      "**Erro comum:** dizer que intranet usa protocolos próprios. **Certo:** Usa os mesmos da internet.",
      "**Erro comum:** trocar DNS por DHCP. **Certo:** DNS cuida de nomes; DHCP, da distribuição de endereços.",
      "**Erro comum:** dizer que UDP garante entrega. **Certo:** Quem confirma é o TCP.",
      "**Item errado:** \"A intranet é obrigatoriamente isolada da internet.\" **Certo:** A intranet é restrita, mas pode ter conexão com a internet e acesso externo autorizado.",
      "**Item errado:** \"No modelo SaaS, o cliente precisa administrar o sistema operacional do servidor.\" **Certo:** No SaaS, o provedor administra a infraestrutura e entrega o software pronto."
    ],
    "base": [
      "MDN Web Docs — Como a internet funciona — Redes, internet, Web, endereços e nomes."
    ]
  },
  "INFO-02": {
    "cai": [
      "**Hardware** é a parte física. **Software** são os programas.",
      "**CPU** processa. **RAM** guarda o que está em uso e se apaga ao desligar. **SSD ou HD** guardam os arquivos.",
      "Incremental ocupa menos por dia; diferencial é mais simples de restaurar.",
      "**Arquivo** guarda informação; **pasta** organiza arquivos.",
      "**Backup** é uma cópia separada para recuperar o que foi perdido.",
      "CSV não guarda gráficos nem formatação.",
      "**Memórias:** RAM é volátil; ROM não é. Cache fica perto do processador e acelera o acesso.",
      "**Entrada:** teclado, mouse, scanner. **Saída:** impressora, projetor. **Os dois:** tela sensível ao toque e multifuncional."
    ],
    "numeros": [
      "Completo: tudo.",
      "Incremental: desde o último backup.",
      "Diferencial: desde o último completo."
    ],
    "pegadinhas": [
      "**Erro comum:** dizer que a RAM guarda arquivos para sempre. **Certo:** Ela é volátil.",
      "**Erro comum:** restaurar só o último incremental. **Certo:** São necessários todos desde o completo.",
      "**Erro comum:** achar que livre é sempre grátis. **Certo:** Livre fala de liberdade.",
      "**Item errado:** \"O aumento da memória RAM amplia o espaço permanente para guardar fotos.\" **Certo:** O armazenamento permanente é feito no SSD, HD ou outro meio não volátil.",
      "**Item errado:** \"Um arquivo CSV mantém gráficos e cores da planilha de origem.\" **Certo:** O CSV guarda dados em texto, sem gráficos nem formatação."
    ],
    "base": [
      "Cartilha de Segurança para Internet — Cópias de segurança, contas e serviços em nuvem.",
      "Suporte Microsoft — Windows — Arquivos, dispositivos e backup."
    ]
  },
  "INFO-03": {
    "cai": [
      "**LibreOffice** é um pacote gratuito e de código aberto.",
      "**Writer** faz textos (.odt). **Calc** faz planilhas (.ods). **Impress** faz apresentações (.odp).",
      "Dois-pontos é intervalo; ponto e vírgula separa.",
      "Também há Draw (desenhos), Math (fórmulas matemáticas) e Base (bancos de dados).",
      "No Calc, uma **célula** é o encontro de coluna e linha: B3 fica na coluna B, linha 3. A fórmula começa, em geral, com **=**.",
      "=MÉDIA ignora células vazias, mas conta células com zero.",
      "**Atalhos do Writer em português:** Ctrl+S salva; Ctrl+B negrito; Ctrl+I itálico; Ctrl+U sublinhado; Ctrl+Z desfaz; Ctrl+Y refaz; Ctrl+F localiza; Ctrl+H localiza e substitui; F7 verifica a ortografia. Os atalhos podem ser personalizados.",
      "**Writer:** estilos padronizam títulos e permitem criar sumário automático. Quebra de página separa páginas; quebra de seção é outra ferramenta."
    ],
    "numeros": [
      "Writer: .odt.",
      "Calc: .ods.",
      "Impress: .odp.",
      "Draw: .odg."
    ],
    "pegadinhas": [
      "**Erro comum:** usar A1;A5 para somar todo o intervalo. **Certo:** Use A1:A5.",
      "**Erro comum:** dizer que ### é erro de cálculo. **Certo:** Em geral, basta alargar a coluna.",
      "**Erro comum:** confundir CONT.NÚM e CONT.VALORES. **Certo:** A primeira conta números; a segunda, células não vazias.",
      "**Item errado:** \"No Calc, =SOMA(B1;B4) soma todas as células de B1 até B4.\" **Certo:** O ponto e vírgula separa argumentos; somam-se apenas B1 e B4.",
      "**Item errado:** \"No Impress, o efeito aplicado à passagem de um slide para outro chama-se animação personalizada.\" **Certo:** O efeito de passagem entre slides é a transição."
    ],
    "base": [
      "Documentação oficial do LibreOffice — Guias do Writer, Calc e Impress: atalhos, fórmulas, referências e apresentações."
    ]
  },
  "INFO-04": {
    "cai": [
      "**Windows** é um sistema operacional da Microsoft.",
      "A **área de trabalho** mostra ícones e janelas. A **barra de tarefas** mostra programas abertos e fixados. O **menu Iniciar** abre programas e configurações.",
      "Win+D não bloqueia; Win+L bloqueia.",
      "O **Explorador de Arquivos** (Windows Explorer no 7) organiza arquivos e pastas.",
      "A **Lixeira** guarda, em geral, arquivos apagados do disco local até serem restaurados ou removidos.",
      "Win+Tab existe nos dois, com funções diferentes.",
      "**Arquivos:** Ctrl+C copia, Ctrl+X recorta, Ctrl+V cola, F2 renomeia, Delete envia à Lixeira e Shift+Delete apaga sem passar por ela.",
      "**Selecionar:** Ctrl+clique escolhe separados; Shift+clique escolhe uma sequência; Ctrl+A escolhe todos."
    ],
    "numeros": [
      "Win+L: bloquear.",
      "Win+D: área de trabalho.",
      "Win+E: Explorador.",
      "Alt+Tab: trocar janela."
    ],
    "pegadinhas": [
      "**Erro comum:** confundir copiar com mover ao arrastar. **Certo:** Verifique se a unidade é a mesma.",
      "**Erro comum:** tratar Restauração do Sistema como backup. **Certo:** Ela não foi feita para recuperar documentos.",
      "**Erro comum:** dizer que o Windows 10 deixou de funcionar. **Certo:** O suporte gratuito regular é que terminou.",
      "**Item errado:** \"Ao arrastar um arquivo entre pastas da mesma unidade, a ação padrão é copiar.\" **Certo:** Na mesma unidade, a ação padrão é mover.",
      "**Item errado:** \"A exclusão do atalho de um programa na área de trabalho desinstala o programa.\" **Certo:** Só o atalho é apagado; o programa continua instalado."
    ],
    "base": [
      "Suporte Microsoft — Windows — Atalhos de teclado, Explorador, Lixeira, contas e ciclo de suporte."
    ]
  },
  "INFO-05": {
    "cai": [
      "**Navegador** é o programa que abre páginas, como Edge, Chrome e Firefox. **Buscador** é um site que procura páginas, como Google e Bing.",
      "**E-mail** tem usuário, @ e domínio.",
      "Navegador não é buscador.",
      "**Para:** destinatário principal. **Cc:** cópia visível. **Cco:** cópia oculta.",
      "**Histórico:** páginas visitadas. **Favoritos:** endereços guardados. **Cache:** cópias de partes de páginas. **Cookies:** pequenos dados do site, como login e preferências.",
      "Quem está em Cco não recebe “Responder a todos”.",
      "**Cookie de terceiro:** pertence a domínio diferente do visitado, muito usado em publicidade e rastreamento.",
      "**Navegação anônima:** ao fechar todas as janelas, não mantém histórico e cookies da sessão. Downloads e favoritos ficam. Empregador, provedor e site ainda podem identificar o acesso."
    ],
    "numeros": [
      "SMTP: envio.",
      "POP3: baixa mensagens.",
      "IMAP: sincroniza com o servidor."
    ],
    "pegadinhas": [
      "**Erro comum:** dizer que cadeado garante honestidade. **Certo:** Ele mostra conexão cifrada.",
      "**Erro comum:** achar que modo anônimo esconde tudo. **Certo:** A rede e o site ainda podem ver o acesso.",
      "**Erro comum:** trocar cache por cookie. **Certo:** Cache guarda partes da página; cookie guarda dados do site.",
      "**Item errado:** \"A janela anônima impede que o administrador da rede do trabalho saiba quais sites foram acessados.\" **Certo:** O modo anônimo limita os registros locais, mas não esconde o tráfego da rede.",
      "**Item errado:** \"O Google Chrome é um buscador, e o Bing é um navegador.\" **Certo:** Chrome é navegador; Bing é buscador."
    ],
    "base": [
      "Ajuda do Google Chrome — Navegação anônima, cookies, histórico, favoritos e atalhos.",
      "Cartilha de Segurança para Internet — Privacidade, e-mail e navegação segura."
    ]
  },
  "INFO-06": {
    "cai": [
      "**Segurança da informação** protege dados e sistemas.",
      "**Malware** é qualquer programa criado para causar dano ou agir sem autorização.",
      "Worm não precisa de hospedeiro; vírus precisa.",
      "**Vírus** precisa de um arquivo hospedeiro e de execução. **Worm** se espalha sozinho pela rede.",
      "**Phishing** é o golpe que finge ser alguém confiável para obter dados ou levar a vítima a agir.",
      "Firewall não é antivírus.",
      "**CID:** confidencialidade (só autorizados veem), integridade (não foi alterado) e disponibilidade (está acessível). Autenticidade confirma a origem; não repúdio impede negar a autoria.",
      "**Trojan:** parece útil e esconde ação maliciosa. **Ransomware:** bloqueia ou criptografa dados e exige resgate. **Spyware:** espiona. **Keylogger:** registra teclas. **Backdoor:** abre porta para retorno. **Rootkit:** esconde a invasão. **Bot:** permite controle remoto; vários formam uma **botnet**."
    ],
    "numeros": [
      "Confidencialidade: segredo.",
      "Integridade: sem alteração indevida.",
      "Disponibilidade: acesso quando necessário.",
      "Autenticidade: origem confirmada."
    ],
    "pegadinhas": [
      "**Erro comum:** dizer que todo malware é vírus. **Certo:** Vírus é apenas um tipo.",
      "**Erro comum:** cifrar com a própria chave privada para obter sigilo. **Certo:** Qualquer pessoa com a pública poderia abrir.",
      "**Erro comum:** pagar resgate como garantia. **Certo:** O pagamento não garante recuperar os dados.",
      "**Item errado:** \"O worm precisa que o usuário execute um arquivo hospedeiro para iniciar cada nova propagação pela rede.\" **Certo:** O worm pode explorar falhas e se propagar automaticamente, sem arquivo hospedeiro.",
      "**Item errado:** \"A assinatura digital, por si só, impede que terceiros leiam o documento.\" **Certo:** Ela garante autoria e integridade. Para sigilo, é preciso cifrar o conteúdo."
    ],
    "base": [
      "Cartilha de Segurança para Internet — Códigos maliciosos, golpes, senhas, criptografia e mecanismos de segurança."
    ]
  }
};
