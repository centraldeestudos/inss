// Lote 04 de Conhecimentos Específicos (Seguridade e Previdência), itens certo/errado no estilo Cebraspe.
// Foco: todos os tópicos do edital, com casos práticos e trocas de prazo, sujeito e exceção.
// Autoral, em revisão (sem validação humana).
import { itensCE } from './ce.js';

export const LOTE_PREV_04 = itensCE('PREV', 'inss-prev-l04', [
  // Seguridade social
  ['PREV-01', 'Na doutrina, a universalidade da cobertura refere-se às contingências sociais protegidas, enquanto a universalidade do atendimento refere-se às pessoas que têm acesso à proteção.', true, 'Cobertura é o lado objetivo (riscos). Atendimento é o lado subjetivo (pessoas).'],
  ['PREV-01', 'A Lei Orgânica da Previdência Social, de 1960, criou o Instituto Nacional de Previdência Social (INPS), unificando os institutos de aposentadorias e pensões.', false, 'A LOPS (1960) unificou a legislação. A unificação administrativa dos institutos e a criação do INPS só vieram em 1966.'],
  ['PREV-01', 'O princípio da seletividade obriga o legislador a proteger todas as contingências sociais possíveis, sem escolha entre elas.', false, 'Seletividade é justamente escolher quais contingências e quais prestações serão protegidas, conforme a capacidade financeira do sistema.'],

  // Legislação previdenciária
  ['PREV-02', 'As contribuições sociais destinadas à seguridade social têm natureza tributária, o que submete as normas de custeio ao regime jurídico dos tributos.', true, 'Por isso se aplicam a elas o CTN, a anterioridade de 90 dias e as regras de decadência e prescrição tributárias.'],
  ['PREV-02', 'Lei nova que aumenta o percentual de um benefício aplica-se automaticamente aos benefícios concedidos antes de sua vigência, por força do caráter social da previdência.', false, 'Vale o princípio tempus regit actum. O STF afastou a aplicação de majoração da pensão a benefícios concedidos antes da lei nova, sem previsão expressa e fonte de custeio.'],

  // Segurados do RGPS
  ['PREV-03', 'É vedada a contratação de menor de 18 anos para o trabalho doméstico.', true, 'A lei do trabalho doméstico proíbe a contratação de menor de 18 anos.'],
  ['PREV-03', 'O sócio cotista que recebe remuneração pelo trabalho na sociedade (pró-labore) é segurado empregado da empresa.', false, 'O sócio que recebe pró-labore é contribuinte individual, assim como o sócio-gerente e o titular de firma individual.'],
  ['PREV-03', 'O médico residente é segurado obrigatório do RGPS na categoria de contribuinte individual.', true, 'A bolsa de residência médica gera filiação como contribuinte individual.'],
  ['PREV-03', 'O trabalhador avulso portuário tem a mão de obra intermediada obrigatoriamente pelo sindicato da categoria, e o avulso não portuário, pelo órgão gestor de mão de obra.', false, 'É o inverso: o avulso portuário é intermediado pelo OGMO, e o não portuário, pelo sindicato.'],
  ['PREV-03', 'Integram o grupo familiar do segurado especial o cônjuge ou companheiro e os filhos maiores de 14 anos que trabalhem com o grupo familiar respectivo.', false, 'Os filhos ou equiparados precisam ter mais de 16 anos.'],
  ['PREV-03', 'O segurado especial que exerce atividade remunerada urbana por mais de 120 dias, corridos ou intercalados, no ano civil não perde essa condição, desde que continue morando na zona rural.', false, 'A lei só preserva a condição se a atividade remunerada não passar de 120 dias no ano civil.'],

  // Empresa e empregador doméstico
  ['PREV-04', 'O operador portuário e o órgão gestor de mão de obra equiparam-se a empresa para fins previdenciários.', true, 'Equiparação expressa da legislação de custeio.'],
  ['PREV-04', 'O condomínio residencial que contrata porteiro é empregador doméstico, porque o serviço é prestado no âmbito residencial.', false, 'O empregado de condomínio não é doméstico. O condomínio equipara-se a empresa, e o porteiro é segurado empregado.'],

  // Financiamento
  ['PREV-05', 'Os bancos e demais instituições financeiras pagam contribuição adicional de 2,5% sobre o total das remunerações pagas aos seus segurados.', true, 'A alíquota básica de 20% recebe o adicional de 2,5% nessas instituições.'],
  ['PREV-05', 'A contribuição social do importador de bens ou serviços do exterior foi incluída entre as fontes de custeio da seguridade social pela EC nº 42/2003.', true, 'É a quarta fonte do art. 195 da Constituição, ao lado da empresa, do trabalhador e dos concursos de prognósticos.'],
  ['PREV-05', 'O segurado empregado com dois vínculos simultâneos contribui sobre a soma das remunerações, respeitado o limite máximo do salário de contribuição.', true, 'Os vínculos são somados e o teto vale para o total, não para cada vínculo.'],
  ['PREV-05', 'As férias indenizadas e o respectivo adicional constitucional de um terço integram o salário de contribuição.', false, 'As férias indenizadas e seu terço não integram. As férias gozadas, sim.'],
  ['PREV-05', 'O limite mínimo do salário de contribuição do empregado é sempre o salário mínimo nacional, ainda que exista piso salarial legal ou normativo superior para a categoria.', false, 'O limite mínimo é o piso salarial legal ou normativo da categoria e, se não houver, o salário mínimo.'],

  // Decadência e prescrição
  ['PREV-06', 'Considera-se exercício do direito de anular o ato de concessão qualquer medida de autoridade administrativa que importe impugnação à validade do ato, o que afasta a consumação da decadência.', true, 'A abertura formal de apuração dentro do prazo já vale como exercício do direito de anular.'],
  ['PREV-06', 'O prazo prescricional de cinco anos das parcelas previdenciárias corre normalmente contra o ausente, assim declarado judicialmente.', false, 'A lei de benefícios ressalva os direitos dos menores, incapazes e ausentes, na forma do Código Civil.'],

  // Crimes contra a seguridade social
  ['PREV-07', 'Na sonegação de contribuição previdenciária, se o empregador não for pessoa jurídica e sua folha de pagamento mensal não ultrapassar o valor fixado em lei, o juiz pode reduzir a pena de um terço até a metade ou aplicar só a multa.', true, 'Benefício penal pensado para o pequeno empregador pessoa física.'],
  ['PREV-07', 'O crime de modificação ou alteração não autorizada de sistema de informações pode ser praticado por qualquer pessoa, ainda que não seja funcionário público.', false, 'É crime próprio: o tipo penal exige que o autor seja funcionário.'],
  ['PREV-07', 'Deixar de recolher, no prazo legal, contribuição que tenha integrado despesas contábeis ou custos relativos à venda de produtos ou à prestação de serviços configura apropriação indébita previdenciária.', true, 'É uma das condutas equiparadas no Código Penal: o valor já foi embutido no preço e não foi repassado.'],

  // Recursos
  ['PREV-08', 'O prazo de trinta dias para recorrer de decisão do INSS conta-se da data em que a decisão foi proferida, ainda que o interessado só tome ciência dela depois.', false, 'O prazo conta da ciência da decisão pelo interessado.'],
  ['PREV-08', 'O segurado pode interpor recurso administrativo pessoalmente, sem estar representado por advogado.', true, 'No processo administrativo a representação por advogado é facultativa.'],

  // Plano de benefícios
  ['PREV-09', 'Para o empregado doméstico, o empregador paga os primeiros quinze dias de afastamento por incapacidade, e o INSS paga o benefício a partir do 16º dia.', false, 'Os 15 primeiros dias pagos pela empresa valem para o segurado empregado. Para o doméstico, o benefício é devido pelo INSS desde o início da incapacidade.'],
  ['PREV-09', 'A dispensa de carência do auxílio por incapacidade temporária para as doenças graves previstas em lista alcança inclusive a doença contraída antes da filiação ao RGPS.', false, 'A dispensa só vale se o segurado for acometido da doença depois de filiado. Doença preexistente, em regra, não gera o benefício.'],
  ['PREV-09', 'O salário-maternidade da segurada empregada corresponde à remuneração integral e está limitado ao teto do RGPS.', false, 'O salário-maternidade da empregada pode superar o teto do RGPS. O limite é o subsídio dos ministros do STF.'],
  ['PREV-09', 'O aposentado por incapacidade permanente que volta voluntariamente à atividade tem a aposentadoria cancelada automaticamente a partir da data do retorno.', true, 'Retorno voluntário ao trabalho é incompatível com a aposentadoria por incapacidade.'],
  ['PREV-09', 'Se o segurado preso foge, o auxílio-reclusão continua a ser pago normalmente aos dependentes até a recaptura.', false, 'Em caso de fuga, o benefício é suspenso. Se houver recaptura, é restabelecido, desde que mantida a qualidade de segurado.'],
  ['PREV-09', 'O auxílio-reclusão não é devido enquanto o segurado preso estiver recebendo aposentadoria.', true, 'Também não é pago se o preso recebe remuneração da empresa, auxílio por incapacidade, pensão, salário-maternidade ou abono de permanência.'],
  ['PREV-09', 'O abono anual é devido ao titular do BPC no mês de dezembro.', false, 'O BPC não paga abono anual. O abono é devido a quem recebe benefícios previdenciários como aposentadoria, pensão e auxílios.'],
  ['PREV-09', 'Os benefícios do RGPS são reajustados anualmente na mesma data do reajuste do salário mínimo, pro rata, com base no INPC.', true, 'O INPC preserva o valor real dos benefícios acima do mínimo.'],
  ['PREV-09', 'A aposentadoria por idade do segurado empregado é devida sempre a partir da data do requerimento, ainda que o pedido seja feito logo após o desligamento do emprego.', false, 'Se o pedido for feito em até 90 dias do desligamento, a aposentadoria é devida desde o desligamento.'],
  ['PREV-09', 'Desaparecido o segurado em catástrofe, a pensão provisória só pode ser concedida após declaração judicial da morte presumida e o decurso de seis meses de ausência.', false, 'Em acidente, desastre ou catástrofe, a pensão provisória é devida desde a ocorrência, sem declaração judicial nem prazo. Os seis meses valem para a ausência comum.'],
  ['PREV-09', 'Perde o direito à pensão por morte o dependente condenado, por sentença com trânsito em julgado, como autor, coautor ou partícipe de homicídio doloso ou tentativa desse crime contra o segurado, ressalvados os absolutamente incapazes e os inimputáveis.', true, 'Ninguém pode lucrar com a morte que causou dolosamente.'],
  ['PREV-09', 'O irmão maior de 21 anos, não inválido e sem deficiência, é dependente da classe III do segurado, desde que comprove dependência econômica.', false, 'O irmão só é dependente se não emancipado e menor de 21 anos, ou inválido, ou com deficiência intelectual, mental ou grave.'],
  ['PREV-09', 'O enteado, o menor sob tutela e o menor sob guarda judicial equiparam-se a filho, mediante declaração do segurado, se não possuírem condições suficientes para o próprio sustento e educação.', true, 'É a redação dada pela Lei nº 15.108/2025, que voltou a incluir o menor sob guarda judicial.'],

  // Qualidade de segurado
  ['PREV-10', 'Marcos, empregado com 80 contribuições sem interrupção, foi demitido e registrou a situação de desemprego no órgão próprio do Ministério do Trabalho. Nesse caso, seu período de graça é de até 24 meses.', true, '12 meses + 12 pelo desemprego comprovado. Não chega a 36 porque não tem mais de 120 contribuições.'],
  ['PREV-10', 'O segurado que deixa de receber auxílio por incapacidade temporária mantém a qualidade de segurado por até doze meses após a cessação do benefício.', true, 'O período de graça de 12 meses vale também após a cessação de benefício por incapacidade.'],
  ['PREV-10', 'O segurado facultativo que perdeu a qualidade de segurado pode recolher contribuições em atraso para restabelecer retroativamente essa qualidade.', false, 'O facultativo só pode pagar em atraso enquanto não tiver perdido a qualidade de segurado.'],

  // Serviços previdenciários
  ['PREV-11', 'A dispensa imotivada de trabalhador reabilitado ou com deficiência, em contrato por prazo indeterminado, só pode ocorrer após a contratação de outro trabalhador com deficiência ou beneficiário reabilitado.', true, 'Regra que protege o cumprimento da cota de vagas.'],

  // Legislações especiais
  ['PREV-12', 'A pensão especial da pessoa com Síndrome da Talidomida é transferível aos dependentes após a morte do beneficiário.', false, 'A pensão especial da Lei nº 7.070/1982 é vitalícia e personalíssima; não se transfere.'],
  ['PREV-12', 'A reparação econômica em prestação mensal, permanente e continuada paga ao anistiado político é isenta de imposto de renda.', true, 'A Lei nº 10.559/2002 isenta essas reparações do imposto de renda e veda contribuição previdenciária sobre elas.'],

  // Seguro-defeso
  ['PREV-13', 'O pescador artesanal que mantém vínculo de emprego ou tem outra fonte de renda diversa da pesca não tem direito ao seguro-defeso.', true, 'O benefício pressupõe dedicação à pesca artesanal como meio de vida.'],

  // BPC
  ['PREV-14', 'A contratação da pessoa com deficiência como aprendiz não suspende o BPC, limitado a dois anos o recebimento simultâneo da remuneração e do benefício.', true, 'Incentivo à inclusão no trabalho sem perda imediata do benefício.'],
  ['PREV-14', 'O BPC pode ser acumulado com aposentadoria de regime próprio, desde que esta tenha valor de um salário mínimo.', false, 'O BPC não se acumula com outro benefício da seguridade ou de outro regime, salvo assistência médica e pensão especial de natureza indenizatória.'],
  ['PREV-14', 'A avaliação da deficiência para o BPC é exclusivamente médica, feita pela perícia médica federal.', false, 'A avaliação é médica e social: perícia médica federal e serviço social do INSS.'],

  // RPPS e contagem recíproca
  ['PREV-15', 'O regime próprio tem caráter contributivo e solidário, com contribuições do ente federativo, dos servidores ativos, dos aposentados e dos pensionistas.', true, 'Aposentados e pensionistas também contribuem, observados os critérios constitucionais.'],
  ['PREV-15', 'Na contagem recíproca, o tempo de contribuição no RGPS pode ser contado no serviço público, mas o tempo de serviço público não pode ser levado ao RGPS.', false, 'A contagem recíproca vale nos dois sentidos, com compensação financeira entre os regimes.'],
  ['PREV-15', 'Os estados e municípios com déficit atuarial no regime próprio não podem fixar alíquota de contribuição dos seus servidores inferior à dos servidores da União.', true, 'Sem déficit, a alíquota não pode ser inferior à do RGPS. Com déficit, o piso é a alíquota dos servidores da União.'],

  // EC nº 103/2019
  ['PREV-16', 'Na transição da aposentadoria especial, exigem-se 66, 76 e 86 pontos para as atividades com 15, 20 e 25 anos de efetiva exposição, respectivamente.', true, 'Pontos = idade + tempo de contribuição, com o tempo mínimo de exposição.'],
  ['PREV-16', 'Na transição por pontos, o professor que comprova tempo exclusivo de magistério na educação básica precisa da mesma pontuação exigida dos demais segurados.', false, 'O professor tem cinco pontos a menos: começou em 81 (mulher) e 91 (homem) em 2019, e o tempo exigido é de 25 e 30 anos.'],
  ['PREV-16', 'Após a EC nº 103/2019, a pensão por morte é sempre de 50% mais 10 pontos percentuais por dependente, sem exceção, ainda que haja dependente inválido.', false, 'Com dependente inválido ou com deficiência intelectual, mental ou grave, a pensão é de 100% da aposentadoria até o teto do RGPS.'],

  // LC nº 142/2013
  ['PREV-17', 'O homem com deficiência leve pode se aposentar por tempo de contribuição com 33 anos de contribuição.', true, 'Leve: 33 (homem) e 28 (mulher).'],
  ['PREV-17', 'Para as aposentadorias da LC nº 142/2013, o grau de deficiência é atestado pelo laudo do médico particular do segurado, dispensada a avaliação do INSS.', false, 'A deficiência e o seu grau são aferidos por avaliação médica e funcional feita pelo próprio INSS.'],

  // Lei nº 8.212/1991
  ['PREV-18', 'Exige-se da empresa prova de inexistência de débito na alienação ou oneração, a qualquer título, de bem imóvel ou direito a ele relativo.', true, 'A certidão negativa protege o crédito da seguridade social.'],
  ['PREV-18', 'O empregado doméstico recolhe pessoalmente sua contribuição previdenciária, sem desconto pelo empregador.', false, 'O empregador doméstico desconta a contribuição do empregado e a recolhe com a sua.'],

  // Lei nº 8.213/1991
  ['PREV-19', 'Equipara-se a acidente do trabalho o acidente sofrido pelo segurado no percurso da residência para o local de trabalho ou deste para aquela, qualquer que seja o meio de locomoção.', true, 'É o acidente de trajeto (in itinere), mantido na lei de benefícios.'],
  ['PREV-19', 'A aposentadoria por idade pode ser requerida pela empresa quando o segurado empregado completar 70 anos, se homem, ou 65 anos, se mulher, desde que cumprida a carência.', true, 'É a aposentadoria compulsória do RGPS, com garantia da indenização trabalhista.'],

  // Regulamento
  ['PREV-20', 'As contribuições do empregado doméstico recolhidas com atraso não são computadas para efeito de carência.', false, 'Para o doméstico, como para o empregado, a carência conta da filiação, e o atraso do empregador não o prejudica.'],

  // IN PRES/INSS nº 128/2022
  ['PREV-21', 'O segurado especial comprova sua condição por autodeclaração, ratificada por entidades públicas credenciadas ou por informações de bases governamentais.', true, 'Modelo adotado desde 2019, que reduziu o peso das declarações sindicais.'],
  ['PREV-21', 'As informações do CNIS sobre vínculos e remunerações não podem ser usadas pelo INSS sem que o segurado apresente os documentos físicos correspondentes.', false, 'Os dados do CNIS valem como prova de filiação, tempo de contribuição e salários de contribuição. O segurado pode pedir a correção quando estiverem errados.'],

  // Servidor e desenvolvimento social
  ['PREV-22', 'Nas comunicações com o cidadão, a linguagem técnica e rebuscada deve ser preferida à linguagem simples, por reforçar a segurança jurídica.', false, 'A linguagem simples aproxima o cidadão do serviço e facilita o acesso a direitos.'],

  // Saúde e qualidade de vida
  ['PREV-23', 'A ergonomia busca adaptar o trabalho às características do ser humano, e não o ser humano ao trabalho.', true, 'Postura, mobiliário, ritmo e organização das tarefas são ajustados à pessoa.'],
]);
