// ═══════════════════════════════════════════════════════════════
// PERGUNTAS DO DIAGNÓSTICO (usadas pelo formulário e pelo painel)
// tipo: texto | tel | longo | escolha (outro:true abre campo livre)
// ═══════════════════════════════════════════════════════════════
window.DIAG = {
  supabaseUrl: "https://gopqajnivmbxjqsiznqi.supabase.co",
  supabaseKey: "sb_publishable_YBF0cSQt0IlTqVhCyRlduQ_ij2CHBZ5",
  tabela: "acelera_diagnostico",
  whatsapp: "5551994687046",
  // Modelo TERAPEUTAS (padrão da Alê): /diagnostico/
  perguntas: [
    // Sobre você
    {id:"nome", grupo:"Sobre você", tipo:"texto", q:"Como você prefere ser chamada?", ph:"Seu nome ou apelido"},
    {id:"negocio", grupo:"Sobre você", tipo:"texto", q:"Qual é o nome do seu espaço ou negócio?", ph:"Ex.: Espaço Bem-Estar"},
    {id:"whatsapp", grupo:"Sobre você", tipo:"tel", q:"Qual é o seu WhatsApp?", ph:"(51) 9 9999-9999", ajuda:"É por ele que eu te mando a proposta."},
    {id:"instagram", grupo:"Sobre você", tipo:"texto", q:"Qual é o @ do seu Instagram?", ph:"@seuperfil", opcional:true},
    {id:"prioridade", grupo:"Sobre você", tipo:"escolha", q:"O que é prioridade pra você agora?",
      ops:["Vender mais, dinheiro no bolso","Ter um Instagram bonito"]},

    // Seu trabalho
    {id:"servicos", grupo:"Seu trabalho", tipo:"longo", q:"Escreva cada serviço ou produto que você oferece, com o preço.",
      ajuda:"Um por linha, sempre com o valor. Ex.: Massagem relaxante R$ 150 · Drenagem R$ 120 · Blend 10 ml R$ 55"},
    {id:"custo", grupo:"Seu trabalho", tipo:"escolha", q:"Quanto você gasta de material em CADA atendimento, mais ou menos?",
      ajuda:"Só o que você usa na cliente: óleo, creme, descartáveis… Não conta aluguel, luz nem internet.",
      ops:["Até R$ 10","De R$ 10 a 30","De R$ 30 a 60","Mais de R$ 60","Não sei"]},
    {id:"avulso", grupo:"Seu trabalho", tipo:"escolha", q:"Você vende algum produto pra cliente comprar sem marcar atendimento?",
      ajuda:"Ex.: um óleo ou kit que ela compra e retira no espaço, ou recebe em casa.",
      ops:["Sim, já vendo","Ainda não, mas quero","Não"]},
    {id:"retorno", grupo:"Seu trabalho", tipo:"escolha", q:"A cliente costuma voltar?",
      ops:["Sim, todo mês","A cada 2 ou 3 meses","De vez em quando","Quase não volta"]},

    // Sua agenda e seus números
    {id:"horarios", grupo:"Sua agenda", tipo:"texto", q:"Quais dias e horários você atende?", ph:"Ex.: terça a sábado, das 9h às 18h"},
    {id:"atend_semana", grupo:"Sua agenda", tipo:"escolha", q:"Quantos atendimentos você faz por SEMANA, em média?",
      ajuda:"Some a semana inteira. Ex.: 1 por dia, de terça a sábado = 5.",
      ops:["Até 5","De 6 a 15","De 16 a 30","Mais de 30"]},
    {id:"vagos", grupo:"Sua agenda", tipo:"escolha", q:"Quantos horários costumam ficar vagos por SEMANA?",
      ops:["Quase nenhum","De 1 a 5","De 6 a 10","Mais de 10"]},
    {id:"faturamento", grupo:"Sua agenda", tipo:"escolha", q:"Quanto você fatura por SEMANA, em média?", opcional:true,
      ajuda:"Fica só entre nós. É pra eu montar uma proposta que caiba no seu bolso.",
      ops:["Até R$ 300","De R$ 300 a 800","De R$ 800 a 1.500","Mais de R$ 1.500"]},
    {id:"ano_passado", grupo:"Sua agenda", tipo:"longo", q:"No ano passado, você fez alguma promoção de Black Friday ou de Natal? Como foi?", opcional:true,
      ajuda:"Ex.: dei 20% de desconto na drenagem e lotei a agenda. Se não fez, é só escrever que não."},

    // A campanha
    {id:"vender_agora", grupo:"A campanha", tipo:"longo", q:"Qual serviço ou produto você quer vender mais nessa Black Friday, e qual seria a oferta?",
      ajuda:"Escolha 1 ou 2. Ex.: pacote de 4 drenagens de R$ 480 por R$ 360 · blend + sessão com 15% off."},
    {id:"origem", grupo:"A campanha", tipo:"escolha", outro:true, q:"Hoje, de onde vem a maioria das suas clientes?",
      ops:["Indicação","Instagram","Passam em frente ao espaço"]},
    {id:"anuncio", grupo:"A campanha", tipo:"escolha", q:"Você já fez anúncio pago?",
      ops:["Nunca fiz","Já impulsionei post","Já fiz campanha no Instagram ou no Google"]},
    {id:"lista", grupo:"A campanha", tipo:"escolha", q:"Você tem contato de clientes antigas no WhatsApp?",
      ops:["Não","Até 50","De 50 a 200","Mais de 200"]},
    {id:"cartao", grupo:"A campanha", tipo:"escolha", q:"Você tem cartão de crédito pra pagar o anúncio direto no Instagram e no Google?",
      ajuda:"O dinheiro do anúncio não passa pela gente: você paga direto pra plataforma.",
      ops:["Sim","Não, só Pix ou boleto","Não sei"]},
    {id:"investimento", grupo:"A campanha", tipo:"escolha", q:"Quanto você pode investir por MÊS pra vender mais (anúncio + nosso trabalho)?",
      ajuda:"Pensa no que cabe no caixa sem apertar, depois de pagar as contas fixas. A gente monta a proposta dentro disso.",
      ops:["Até R$ 200","De R$ 200 a 500","De R$ 500 a 1.000","Mais de R$ 1.000","Ainda não sei"]},
    {id:"obs", grupo:"A campanha", tipo:"longo", q:"Quer me contar mais alguma coisa?", opcional:true}
  ],

  // DIAGNÓSTICO NA HORA: /diagnostico/empresas/ (textos do Élton, 30/12/2026)
  // As opções entram na conta e nas frases do resumo: mudou uma aqui, muda lá na página também.
  perguntasDiagnostico: [
    {id:"nome", grupo:"Teu negócio", tipo:"texto", q:"Como tu te chama?", ph:"Teu nome"},
    {id:"whatsapp", grupo:"Teu negócio", tipo:"tel", q:"Teu WhatsApp com DDD", ph:"(51) 9 9999-9999"},
    {id:"vende_o_que", grupo:"Teu negócio", tipo:"escolha", outro:true, q:"O que tu vende?",
      ops:["Produto físico","Serviço","Produto digital","Assinatura ou recorrência"]},
    {id:"vendas_mes_faixa", grupo:"Teu negócio", tipo:"escolha", q:"Quantas vendas tu faz, em média?",
      ops:["Menos de 1 por mês","1 a 10 por mês","11 a 20","21 a 50","51 a 100","101 a 300","Mais de 300 por mês","Não sei dizer"]},
    {id:"ticket_faixa", grupo:"Teu negócio", tipo:"escolha", q:"Quando um cliente compra de ti, quanto ele gasta em média, somando tudo que leva?",
      ops:["Até R$ 50","R$ 51 a 100","R$ 101 a 250","R$ 251 a 500","R$ 501 a 1.000","Mais de R$ 1.000","Não sei dizer"]},
    {id:"chegam", grupo:"Teu negócio", tipo:"varias", outro:true, q:"Como os clientes chegam hoje?", ajuda:"Pode marcar mais de um.",
      ops:["Indicação","Instagram ou Facebook (orgânico)","Anúncio pago (TikTok, Instagram, Facebook, Google Ads, YouTube)","Google Meu Negócio","Ponto físico"]},
    {id:"compra_por", grupo:"Teu negócio", tipo:"varias", q:"Como o cliente compra?", ajuda:"Pode marcar mais de um.",
      ops:["WhatsApp","Direct","Site ou catálogo","Loja física","Telefone"]},
    {id:"caminho", grupo:"Teu negócio", tipo:"longo", q:"Me conta o caminho que o teu cliente faz, passo a passo: desde como ele te encontra até a venda concluída."},
    {id:"pos_venda", grupo:"Teu negócio", tipo:"longo", q:"E o pós-venda, como funciona?", semResposta:"Não sei como fazer o pós-venda"},

    {id:"sobrou", grupo:"O espelho", tipo:"escolha", q:"Quanto sobrou no fim do mês passado, em reais?",
      ops:["Sei o valor","Tenho uma ideia","Não faço ideia"]},
    {id:"separa_pessoal", grupo:"O espelho", tipo:"escolha", q:"Tu separa o dinheiro da empresa do teu dinheiro pessoal?",
      ops:["Sim, sempre","Mais ou menos","Não, é tudo junto"]},
    {id:"separa_reserva", grupo:"O espelho", tipo:"escolha", q:"Tu separa algum valor pra reserva de segurança, impostos e reinvestimento (equipamentos, marketing, estrutura, melhorias)?",
      ops:["Separo com valor definido","Separo quando sobra","Não separo"]},
    {id:"separou_quanto", grupo:"O espelho", tipo:"valor", q:"Quanto tu separou por mês, nos últimos 3 meses em média, pra reserva, impostos e reinvestimento?", ph:"R$ 0",
      semResposta:["Tenho uma ideia","Não sei dizer"]},
    {id:"custo_hora", grupo:"O espelho", tipo:"escolha", q:"Tu sabe quanto custa a tua hora de trabalho?",
      ops:["Sei","Nunca calculei"]},
    {id:"registro", grupo:"O espelho", tipo:"escolha", q:"Como tu registra vendas, gastos e compromissos hoje?",
      ops:["Sistema ou app","Planilha","Caderno","Grupo no Whats comigo mesmo","Na cabeça"]},
    {id:"retorno_lead", grupo:"O espelho", tipo:"escolha", q:"Cliente que chamou e não fechou: tu faz retorno depois?",
      ops:["Sempre","Quando lembro","Quase nunca","Não tenho como saber quem ficou sem retorno"]},

    {id:"meta_6m", grupo:"Pra onde tu quer ir", tipo:"escolha", q:"Quanto tu quer faturar por mês daqui a 6 meses?",
      ops:["Até R$ 5 mil","R$ 5 a 10 mil","R$ 10 a 25 mil","R$ 25 a 50 mil","Mais de R$ 50 mil"]},
    {id:"estrategia_6m", grupo:"Pra onde tu quer ir", tipo:"longo", q:"Qual a tua estratégia pra bater esse faturamento nesses 6 meses?",
      semResposta:["Não tenho uma estratégia ainda","Continuar fazendo sempre a mesma coisa"]},
    {id:"nada_mudar", grupo:"Pra onde tu quer ir", tipo:"longo", q:"Se nada mudar nos próximos 6 meses, o que acontece com o teu negócio?"},
    {id:"organizar", grupo:"Pra onde tu quer ir", tipo:"escolha", q:"O que tu quer organizar primeiro?",
      ops:["Vendas e clientes","Atendimento","Financeiro","Meu tempo"]}
  ],

  // MAPA DE AÇÃO: /diagnostico/mapa/ (só o que o diagnóstico na hora não perguntou)
  perguntasMapa: [
    {id:"negocio", grupo:"Tua empresa", tipo:"texto", q:"Qual é o nome da tua empresa?", ph:"Ex.: Studio Bella, Center Calçados"},
    {id:"instagram", grupo:"Tua empresa", tipo:"texto", q:"Qual é o Instagram da empresa?", ph:"@tuaempresa", semResposta:"Não tenho Instagram"},
    {id:"site", grupo:"Tua empresa", tipo:"texto", q:"E o site ou a página de vendas?", ph:"www.tuaempresa.com.br", semResposta:"Não tenho"},
    {id:"servicos", grupo:"Tua empresa", tipo:"longo", q:"Quais produtos ou serviços tu vende, e o preço de cada um?", ajuda:"Um por linha, começando pelos que mais vendem. Ex.: Limpeza de pele R$ 180"},
    {id:"vende_para", grupo:"Tua empresa", tipo:"escolha", q:"Pra quem tu vende?", ops:["Consumidor final","Outras empresas","Os dois"]},
    {id:"cliente_quem", grupo:"Tua empresa", tipo:"longo", q:"Quem é o teu cliente ideal?", ajuda:"Quem é essa pessoa e o que ela quer resolver quando te procura."},

    {id:"captacao", grupo:"Teus clientes", tipo:"longo", q:"O que tu faz na prática pra atrair clientes?", ajuda:"Ex.: posto 3 vezes por semana, peço indicação, faço parceria."},
    {id:"anuncio", grupo:"Teus clientes", tipo:"escolha", q:"Tu faz anúncio pago?", ops:["Faço hoje","Já fiz, mas parei","Nunca fiz"]},
    {id:"anuncio_mes", grupo:"Teus clientes", tipo:"valor", q:"Quanto tu investe por mês em anúncio?", ph:"R$ 0", semResposta:"Não sei", soSe:{id:"anuncio", valor:"Faço hoje"}},
    {id:"objecao", grupo:"Teus clientes", tipo:"longo", q:"Quando o cliente não compra, o que tu mais ouve?", ajuda:"Ex.: tá caro · vou pensar · some sem responder"},
    {id:"recompra", grupo:"Teus clientes", tipo:"escolha", q:"O cliente costuma comprar de novo?", ops:["Sim, todo mês","A cada 2 ou 3 meses","De vez em quando","Quase nunca"]},
    {id:"lista", grupo:"Teus clientes", tipo:"escolha", q:"Quantos contatos de clientes antigos tu tem?", ops:["Nenhum","Até 50","De 50 a 200","De 200 a 1.000","Mais de 1.000","Não sei"]},

    {id:"tentou_antes", grupo:"Teus clientes", tipo:"longo", q:"O que o cliente já tentou antes de te achar?", ajuda:"Ex.: fez em casa · comprou mais barato e não gostou · foi em outro profissional.", semResposta:"Não sei"},
    {id:"causa_problema", grupo:"Teus clientes", tipo:"longo", q:"Na tua opinião, por que o problema dele acontece?", ajuda:"O que tu enxerga e a maioria não vê."},

    // Daqui saem os arquétipos, o mecanismo, a tese e as histórias do mapa
    {id:"por_que_comecou", grupo:"Tua marca", tipo:"longo", q:"Por que tu começou esse negócio?", ajuda:"A história de verdade, do teu jeito."},
    {id:"virada", grupo:"Tua marca", tipo:"longo", q:"Qual dificuldade tu passou, e o que ela mudou em ti?"},
    {id:"indigna", grupo:"Tua marca", tipo:"longo", q:"O que te indigna no teu mercado?", ajuda:"Aquilo que todo mundo faz e tu não aceita."},
    {id:"elogio", grupo:"Tua marca", tipo:"longo", q:"O que os clientes mais elogiam em ti?", ajuda:"Escreve com as palavras deles."},
    {id:"como_entrega", grupo:"Tua marca", tipo:"longo", q:"Como tu entrega o teu serviço ou produto, passo a passo?", ajuda:"Do momento em que o cliente chega até ele sair satisfeito."},
    {id:"melhores_resultados", grupo:"Tua marca", tipo:"longo", q:"Me conta teus 3 melhores resultados com clientes.", ajuda:"Como estava antes e como ficou. Não precisa dizer o nome.", semResposta:"Ainda não tenho resultados pra contar"},

    {id:"contatos_dia", grupo:"Teu atendimento", tipo:"escolha", q:"Quantas pessoas novas te chamam por dia?", ops:["Menos de 1","De 1 a 5","De 6 a 20","De 21 a 50","Mais de 50"]},
    {id:"tempo_resposta", grupo:"Teu atendimento", tipo:"escolha", q:"Em quanto tempo tu responde um cliente novo?", ops:["Na hora","Em até 1 hora","Mais de 1 hora","Às vezes só no outro dia"]},
    {id:"equipe", grupo:"Teu atendimento", tipo:"escolha", q:"Quantas pessoas trabalham na empresa, contando contigo?", ops:["Só eu","2 a 3 pessoas","4 a 10 pessoas","Mais de 10 pessoas"]},
    {id:"ferramentas_uso", grupo:"Teu atendimento", tipo:"longo", q:"Quais ferramentas tu já usa na empresa?", ajuda:"Ex.: WhatsApp Business, planilha, ChatGPT, Canva, sistema de vendas.", semResposta:"Não uso nenhuma"},

    {id:"custo_produtos", grupo:"Teus custos do mês", tipo:"valor", q:"Quanto tu gasta por mês com produtos e materiais?", ph:"R$ 0", semResposta:"Não sei"},
    {id:"custo_fixos", grupo:"Teus custos do mês", tipo:"valor", q:"E com gastos fixos?", ajuda:"Aluguel, salários, internet, ferramentas.", ph:"R$ 0", semResposta:"Não sei"},
    {id:"custo_prolabore", grupo:"Teus custos do mês", tipo:"valor", q:"E o teu pró-labore?", ajuda:"O salário que tu tira da empresa.", ph:"R$ 0", semResposta:"Não sei"},

    // Quem quer ir pro digital vende pra outra pessoa (quem quer aprender), então responde um bloco a mais
    {id:"rumo", grupo:"Teu próximo passo", tipo:"escolha", q:"O que tu quer pro teu negócio agora?", ajuda:"Infoproduto é o teu conhecimento virando produto: curso, mentoria, aula ou e-book.",
      ops:["Vender mais do que eu já faço, usando Instagram, anúncios ou página de vendas","Fazer transição de carreira: viver do meu conhecimento, com uma esteira de infoprodutos","Continuar com o que eu faço e também vender meu conhecimento em infoprodutos"]},
    ...[
      {id:"dig_ensina", tipo:"longo", q:"O que tu sabe fazer que outras pessoas pagariam pra aprender?", ajuda:"Pode ser uma técnica, um jeito de atender ou um caminho que deu certo pra ti."},
      {id:"dig_quem", tipo:"longo", q:"Quem tu quer ensinar?", ajuda:"Costuma ser alguém diferente do teu cliente de hoje. Ex.: tu atende quem tem dor, mas quer ensinar quem é massoterapeuta."},
      {id:"dig_trava", tipo:"longo", q:"O que essa pessoa mais quer conseguir, e o que trava ela hoje?"},
      {id:"dig_ensinou", tipo:"longo", q:"Tu já ensinou alguém? Como foi?", ajuda:"Vale aula, curso, oficina ou ajudar um colega.", semResposta:"Ainda não ensinei ninguém"},
      {id:"dig_formato", tipo:"varias", outro:true, q:"Como tu te imagina entregando isso?", ajuda:"Pode marcar mais de um.", ops:["Aulas gravadas","Aulas ao vivo","Mentoria em grupo","Acompanhamento individual","E-book ou material pronto","Ainda não sei"]},
      {id:"dig_aparecer", tipo:"escolha", q:"Tu topa aparecer em vídeo?", ops:["Sim, sem problema","Topo, mas tenho vergonha","Prefiro não aparecer"]}
    ].map(p => ({...p, grupo:"Teu próximo passo", soSe:{id:"rumo", valor:["Fazer transição de carreira: viver do meu conhecimento, com uma esteira de infoprodutos","Continuar com o que eu faço e também vender meu conhecimento em infoprodutos"]}})),
    {id:"horas_semana", grupo:"Pra fechar", tipo:"escolha", q:"Quantas horas por semana tu consegue separar pra colocar o mapa em prática?", ops:["Até 2 horas","De 2 a 5 horas","De 5 a 10 horas","Mais de 10 horas"]},
    {id:"mentoria_antes", grupo:"Pra fechar", tipo:"longo", q:"Tu já fez mentoria, consultoria ou curso pra empresa? Como foi?", semResposta:"Nunca fiz"},
    {id:"obs", grupo:"Pra fechar", tipo:"longo", q:"Quer contar mais alguma coisa?", opcional:true}
  ],

  // Modelo EMPRESAS EM GERAL (42 perguntas): saiu do ar em 30/12/2026 e virou diagnóstico na hora + mapa.
  // Continua aqui porque o painel mostra as respostas antigas e os formulários Black, Atendimento e Completo usam.
  perguntasEmpresas: [
    // A ORDEM E OS BLOCOS DA TELA INICIAL saem daqui: cada "grupo" é um bloco (ver blocos.js).
    // soSe: só aparece com aquela resposta. Manter no mesmo bloco da pergunta que decide.
    // semPergunta: aparece também quando a pergunta que decide não está no formulário (já foi respondida antes).

    // Bloco 1: Seu negócio
    {id:"nome", grupo:"Seu negócio", tipo:"texto", q:"Qual é o seu nome?", ph:"Como você prefere ser chamado"},
    {id:"negocio", grupo:"Seu negócio", tipo:"texto", q:"Qual é o nome da sua empresa?", ph:"Ex.: Studio Bella, Center Calçados, Clínica Vida"},
    {id:"whatsapp", grupo:"Seu negócio", tipo:"tel", q:"Qual é o seu WhatsApp?", ph:"(51) 9 9999-9999", ajuda:"É por ele que a gente fala com você."},
    {id:"instagram", grupo:"Seu negócio", tipo:"texto", q:"Qual é o Instagram da empresa?", ph:"@suaempresa"},
    {id:"site", grupo:"Seu negócio", tipo:"texto", q:"E o site da empresa?", ph:"www.suaempresa.com.br", semResposta:"Não tenho site"},
    {id:"pagina_vendas", grupo:"Seu negócio", tipo:"texto", q:"Se tiver página de vendas, catálogo ou link onde o cliente compra, cola aqui o endereço.", ph:"www.… ou link do catálogo", semResposta:"Não tenho página de vendas"},
    {id:"tipo_produto", grupo:"Seu negócio", tipo:"escolha", outro:true, q:"O que você vende?",
      ops:["Produto físico","Produto digital (curso, e-book, assinatura)","Serviço","Produto e serviço"]},
    {id:"segmento", grupo:"Seu negócio", tipo:"escolha", outro:true, q:"Que tipo de negócio você tem?",
      ops:["Loja online","Loja física","Loja física e online","Serviço com hora marcada (clínica, estética, salão)","Serviço sem hora marcada (manutenção, reforma, eventos)","Restaurante, lanchonete ou delivery","Negócio digital (curso, mentoria, conteúdo)"]},
    {id:"servicos", grupo:"Seu negócio", tipo:"longo", q:"Quais são os 3 produtos ou serviços que mais vendem, e o preço de cada um?",
      ajuda:"Um por linha, com o preço. Ex.: Limpeza de pele R$ 180 · Tênis de corrida R$ 299 · Pizza grande R$ 65"},
    {id:"vende_para", grupo:"Seu negócio", tipo:"escolha", q:"Pra quem você vende?",
      ops:["Consumidor final (a pessoa que usa)","Outras empresas (B2B)","Os dois, mas mais pro consumidor final","Os dois, mas mais pra empresas"]},
    {id:"nicho", grupo:"Seu negócio", tipo:"escolha", q:"Você tem um público definido?",
      ops:["Sim, bem definido","Tenho uma ideia, mas atendo todo mundo","Não, atendo qualquer pessoa","Nunca pensei nisso"]},
    {id:"cliente_quem", grupo:"Seu negócio", tipo:"longo", q:"Quem mais compra de você?",
      ajuda:"Conta quem é essa pessoa e o que ela quer resolver quando te procura. Ex.: mulheres de 30 a 50 anos que querem tratar manchas · donos de oficina que precisam de peça rápido."},
    {id:"momento", grupo:"Seu negócio", tipo:"escolha", q:"Como está o seu negócio hoje?",
      ops:["Crescendo","Estagnado (todo mês vende mais ou menos a mesma coisa)","Oscilando (um mês bom, outro ruim)","Caindo","Começando agora"]},
    {id:"obstaculo", grupo:"Seu negócio", tipo:"varias", q:"Quais são os maiores obstáculos da sua empresa hoje?", erro:"Marca pelo menos uma opção.",
      ajuda:"Pode marcar mais de uma.",
      ops:["Vendo muito, mas estou sobrecarregado, e parece que tanto esforço, no fim das contas, não compensa","Trabalho muito e o resultado é pouco","Não sei quanto vou faturar no mês que vem","Sobra pouco lucro em cada venda","O cliente chega, mas tenho dificuldade de fechar","Não consigo atrair clientes bons o suficiente","Tenho receio de vender ou de aparecer"]},

    // Bloco 2: Seus clientes e vendas
    {id:"origem", grupo:"Seus clientes e vendas", tipo:"escolha", outro:true, q:"Hoje, de onde vem a maioria dos seus clientes?",
      ops:["Indicação","Instagram","Google","Anúncio pago","Passam em frente"]},
    {id:"captacao", grupo:"Seus clientes e vendas", tipo:"longo", q:"O que você faz hoje pra atrair clientes novos?",
      ajuda:"Ex.: posto no Instagram 3 vezes por semana, peço indicação, faço anúncio, parceria com outras empresas."},
    {id:"anuncio", grupo:"Seus clientes e vendas", tipo:"escolha", q:"Você já fez anúncio pago, ou já contratou alguém pra fazer?",
      ops:["Nunca fiz","Já fiz eu mesmo","Já contratei alguém (agência ou gestor)","Já fiz das duas formas"]},
    {id:"anuncio_exp", grupo:"Seus clientes e vendas", tipo:"longo", q:"Como foi a sua experiência com anúncio pago?",
      ajuda:"O que deu certo e o que não deu.", soSe:{id:"anuncio", valor:["Já fiz eu mesmo","Já contratei alguém (agência ou gestor)","Já fiz das duas formas"], semPergunta:true}},
    {id:"como_compra", grupo:"Seus clientes e vendas", tipo:"varias", outro:true, q:"Como o cliente costuma comprar de você?", erro:"Marca pelo menos uma opção.",
      ajuda:"Pode marcar mais de uma.",
      ops:["Pelo WhatsApp","Na loja ou no local","Pelo site ou link de pagamento","Marca horário e paga no atendimento"]},
    {id:"plataformas", grupo:"Seus clientes e vendas", tipo:"varias", outro:true, sozinha:"Não uso nenhuma", q:"Quais plataformas de venda você usa?", erro:"Marca pelo menos uma opção.",
      ajuda:"Pode marcar mais de uma.",
      ops:["Loja virtual própria (Nuvemshop, Shopify, Tray...)","Mercado Livre","Shopee","Amazon ou Magalu","TikTok Shop","Loja do Instagram ou do Facebook","Hotmart, Kiwify ou Eduzz","iFood ou outro app de entrega","Não uso nenhuma"]},
    {id:"processo_vendas", grupo:"Seus clientes e vendas", tipo:"longo", q:"Como é o seu processo de vendas, do primeiro contato até a venda? E quais são os próximos passos depois da venda?",
      ajuda:"Conta o caminho do cliente: como ele chega, quem atende, o que acontece até ele pagar e o que você faz depois."},
    {id:"vendas_mes", grupo:"Seus clientes e vendas", tipo:"escolha", q:"Quantas vendas a empresa faz por MÊS, em média?",
      ajuda:"Some o mês inteiro. Ex.: 3 por semana = cerca de 12 por mês.",
      ops:["Até 20","De 21 a 50","De 51 a 150","Mais de 150"]},
    {id:"objecao", grupo:"Seus clientes e vendas", tipo:"longo", q:"Quando o cliente não compra, o que ele costuma dizer?",
      ajuda:"Ex.: tá caro · vou pensar · depois te falo · some sem responder"},
    {id:"retorno", grupo:"Seus clientes e vendas", tipo:"escolha", q:"O cliente costuma comprar de novo?",
      ops:["Sim, todo mês","A cada 2 ou 3 meses","De vez em quando","Quase nunca"]},
    {id:"lista", grupo:"Seus clientes e vendas", tipo:"escolha", q:"Quantos contatos de clientes antigos você tem no WhatsApp?",
      ops:["Nenhum","Até 50","De 50 a 200","De 200 a 1.000","Mais de 1.000"]},

    // Bloco 3: Seu atendimento
    {id:"horarios", grupo:"Seu atendimento", tipo:"texto", q:"Em quais dias e horários a empresa atende?", ph:"Ex.: segunda a sábado, das 9h às 18h"},
    {id:"contatos_dia", grupo:"Seu atendimento", tipo:"escolha", q:"Quantas pessoas novas chamam a empresa no WhatsApp por DIA?",
      ops:["Até 5","De 6 a 20","De 21 a 50","Mais de 50"]},
    {id:"tempo_resposta", grupo:"Seu atendimento", tipo:"escolha", q:"Hoje, em quanto tempo vocês costumam responder um cliente novo?",
      ops:["Na hora","Em até 1 hora","Mais de 1 hora","Às vezes só vejo no outro dia"]},
    {id:"equipe", grupo:"Seu atendimento", tipo:"escolha", q:"Quantas pessoas trabalham no atendimento e nas vendas hoje, contando com você?",
      ops:["Só eu","2 a 3 pessoas","4 a 10 pessoas","Mais de 10 pessoas"]},
    {id:"equipe_funcoes", grupo:"Seu atendimento", tipo:"longo", q:"Quem faz o quê? Conta rapidinho a função de cada um nas vendas.",
      ajuda:"Ex.: eu fecho as vendas, a recepcionista responde o WhatsApp e agenda.", soSe:{id:"equipe", valor:["2 a 3 pessoas","4 a 10 pessoas","Mais de 10 pessoas"], semPergunta:true}},
    {id:"atendimento_tipo", grupo:"Seu atendimento", tipo:"escolha", q:"Como é o atendimento dos clientes hoje?",
      ops:["Totalmente manual, a gente responde tudo","Parte automático, parte manual","Quase tudo automático"]},
    {id:"automacao", grupo:"Seu atendimento", tipo:"longo", q:"Como funciona a sua automação e que ferramenta você usa?",
      ajuda:"Ex.: mensagem automática no WhatsApp Business, robô de atendimento, resposta automática no Instagram.", soSe:{id:"atendimento_tipo", valor:["Parte automático, parte manual","Quase tudo automático"], semPergunta:true}},
    {id:"ferramentas_ia", grupo:"Seu atendimento", tipo:"longo", q:"Você usa alguma ferramenta de inteligência artificial na empresa? Qual, e pra quê?",
      ajuda:"Ex.: ChatGPT pra escrever posts, Canva com IA pra artes, robô no WhatsApp. Se não usa, escreve que não usa."},

    // Bloco 4: Seu financeiro
    {id:"fin_controle", grupo:"Seu financeiro", tipo:"escolha", outro:true, q:"Como você controla o dinheiro da empresa?",
      ops:["Não controlo, olho o saldo do banco","De cabeça ou no caderno","Em planilha","Em aplicativo ou sistema","Outra pessoa cuida disso pra mim"]},
    {id:"fin_app_custo", grupo:"Seu financeiro", tipo:"texto", q:"Quanto você paga por mês nessa ferramenta?", ph:"Ex.: R$ 50", semResposta:"É grátis",
      soSe:{id:"fin_controle", valor:"Em aplicativo ou sistema"}},
    {id:"fin_pessoa_sistema", grupo:"Seu financeiro", tipo:"texto", q:"Que sistema essa pessoa usa?", ph:"Ex.: planilha, Conta Azul, caderno", semResposta:"Não sei",
      soSe:{id:"fin_controle", valor:"Outra pessoa cuida disso pra mim"}},
    {id:"fin_pessoa_custo", grupo:"Seu financeiro", tipo:"texto", q:"Quanto você paga por mês pra essa pessoa?", ph:"Ex.: R$ 400", semResposta:"Não pago nada",
      soSe:{id:"fin_controle", valor:"Outra pessoa cuida disso pra mim"}},
    {id:"fin_separa", grupo:"Seu financeiro", tipo:"escolha", q:"Você separa o dinheiro da empresa do pessoal?",
      ops:["Sim, tudo separado","Mais ou menos, às vezes mistura","Não, é tudo junto"]},
    {id:"fin_divisao", grupo:"Seu financeiro", tipo:"divisao", q:"Pra onde vai o dinheiro da empresa?",
      ajuda:"Pensa num mês normal. Valor aproximado já serve.",
      erro:"Coloca pelo menos quanto entra por mês, ou marca \"Não sei\"."},
    {id:"faturamento", grupo:"Seu financeiro", tipo:"escolha", q:"Quanto a empresa fatura por MÊS, em média?",
      ops:["Até R$ 5 mil","De R$ 5 mil a 20 mil","De R$ 20 mil a 50 mil","De R$ 50 mil a 100 mil","Mais de R$ 100 mil"],
      soSe:{id:"fin_divisao", contem:"Entra por mês: não sei"}},
    {id:"custo_mes", grupo:"Seu financeiro", tipo:"escolha", q:"Quanto custa por MÊS manter a empresa funcionando?",
      ajuda:"Some aluguel, salários, contas, ferramentas e produtos. Pode ser aproximado.",
      ops:["Até R$ 1 mil","De R$ 1 mil a 3 mil","De R$ 3 mil a 10 mil","De R$ 10 mil a 30 mil","De R$ 30 mil a 60 mil","Mais de R$ 60 mil"],
      soSe:{id:"fin_divisao", contem:"Gastos fixos: não"}},
    {id:"margem", grupo:"Seu financeiro", tipo:"escolha", q:"De cada venda, quanto mais ou menos sobra de lucro pra você?",
      ajuda:"Ex.: vende por R$ 100 e gasta R$ 60 com produto, material e taxa → sobram R$ 40, ou seja, 40%.",
      ops:["Menos de 20%","De 20% a 40%","De 40% a 60%","Mais de 60%","Não sei"],
      soSe:{id:"fin_divisao", contem:"Lucro: não dá pra calcular"}},
    {id:"outra_renda", grupo:"Seu financeiro", tipo:"escolha", q:"Você precisa colocar dinheiro de outra renda na empresa?",
      ops:["Sim, com frequência","Sim, de vez em quando","Não, mas tenho outra renda","Não, a empresa é a minha única renda"]},
    {id:"outra_renda_obs", grupo:"Seu financeiro", tipo:"longo", q:"Quanto você coloca por mês, e o que esse dinheiro cobre?",
      ajuda:"Ex.: uns R$ 800 por mês, pra pagar o aluguel e o fornecedor.",
      soSe:{id:"outra_renda", valor:"Sim, com frequência"}},
    {id:"fin_hora", grupo:"Seu financeiro", tipo:"texto", q:"Quanto vale a sua hora de trabalho?", ph:"Ex.: R$ 40", semResposta:"Nunca calculei",
      ajuda:"Pra ter uma ideia, divide o que você tira por mês pelas horas que trabalha. Ex.: R$ 3.000 em 160 horas dá uns R$ 19."},
    {id:"fin_dificuldade", grupo:"Seu financeiro", tipo:"longo", q:"O que mais te incomoda no seu financeiro?",
      ajuda:"Ex.: esqueço de anotar os gastos · não sei pra onde vai o dinheiro · misturo com as contas de casa · conta que vence e eu não lembro."},
    {id:"meta", grupo:"Seu financeiro", tipo:"escolha", q:"Daqui a 6 meses, quanto você quer que a empresa fature por MÊS?",
      ops:["Até R$ 5 mil","De R$ 5 mil a 10 mil","De R$ 10 mil a 30 mil","De R$ 30 mil a 60 mil","De R$ 60 mil a 100 mil","Mais de R$ 100 mil"]},
    {id:"estrategia_meta", grupo:"Seu financeiro", tipo:"longo", q:"Qual é a sua estratégia pra alcançar essa meta?", semResposta:"Não tenho uma estratégia definida"},

    // Bloco 5: Pra fechar
    {id:"experiencia_antes", grupo:"Pra fechar", tipo:"longo", q:"Você já contratou consultoria, mentoria ou curso pra sua empresa? Como foi a experiência?",
      ajuda:"Se nunca contratou, é só escrever que não."},
    {id:"se_nada_mudar", grupo:"Pra fechar", tipo:"longo", q:"Se nada mudar nos próximos 12 meses, o que acontece com a sua empresa e com a sua vida?"},
    {id:"valeu_pena", grupo:"Pra fechar", tipo:"longo", q:"Iniciando esse projeto com o nosso acompanhamento, daqui a 6 meses, o que precisa ter acontecido pra você sentir que valeu a pena?"},
    {id:"obs", grupo:"Pra fechar", tipo:"longo", q:"Quer contar mais alguma coisa sobre a sua empresa?", opcional:true}
  ],

  // Questionário dos blends (página /blends/?c=CODIGO). Respostas ficam na coluna "blends" do mesmo diagnóstico.
  perguntasBlends: [
    {id:"b_quais", grupo:"Sobre os blends", tipo:"longo", q:"Quais blends você faz hoje?", ajuda:"Me diz o nome e pra que serve cada um (celulite, flacidez, manchas…)."},
    {id:"b_tamanhos", grupo:"Sobre os blends", tipo:"texto", q:"Os tamanhos são só 10 ml e 30 ml, ou tem outro?", ph:"Ex.: só 10 ml e 30 ml"},
    {id:"b_precos", grupo:"Sobre os blends", tipo:"texto", q:"Os preços ainda são R$ 55 o de 10 ml e R$ 70 o de 30 ml?", ph:"Ex.: sim, continuam"},
    {id:"b_frasco", grupo:"Sobre os blends", tipo:"texto", q:"Vem em que tipo de frasco?", ph:"Conta-gotas, roll-on, spray…"},
    {id:"b_oleos", grupo:"O que vai dentro", tipo:"longo", q:"Quais óleos você usa em cada blend?", ajuda:"O óleo de base (ex.: semente de uva, amêndoas) e os óleos essenciais."},
    {id:"b_oleos_preco", grupo:"O que vai dentro", tipo:"longo", q:"De cada óleo, quanto vem no frasco que você compra e quanto você paga em reais?", ajuda:"Ex.: \"óleo de amêndoas, frasco de 500 ml, R$ 40\"."},
    {id:"b_gotas", grupo:"O que vai dentro", tipo:"longo", q:"Quanto vai de cada óleo essencial no blend de 10 ml e no de 30 ml?", ajuda:"Pode ser em gotas ou em ml."},
    {id:"b_embalagem", grupo:"Frasco e embalagem", tipo:"longo", q:"O frasco vazio, o rótulo e a embalagem: quanto você pagou e quantas unidades vieram?", ajuda:"Embalagem = saquinho, caixinha, laço. Ex.: \"pacote com 50 frascos, R$ 60\"."},
    {id:"b_frete", grupo:"Frasco e embalagem", tipo:"longo", q:"Você paga frete quando compra os óleos e os frascos?", ajuda:"Se paga, quanto costuma ser o frete e de quanto em quanto tempo você faz essas compras? Ex.: \"uns R$ 25 de frete, compro uma vez por mês\"."},
    {id:"b_tempo", grupo:"Seu tempo", tipo:"texto", q:"Quanto tempo você leva pra preparar um blend?", ajuda:"Do começo até ele estar pronto pra entregar.", ph:"Ex.: uns 15 minutos"},
    {id:"b_vendas", grupo:"Venda", tipo:"longo", q:"Quantos frascos você vende por mês, mais ou menos?", ajuda:"Separa por tamanho se der. Ex.: \"uns 5 de 10 ml e 3 de 30 ml\"."},
    {id:"b_como_vende", grupo:"Venda", tipo:"longo", q:"Você vende mais junto com o atendimento ou separado?", ajuda:"Quando é separado, a cliente busca ou você entrega? Se entrega, quanto você gasta com isso?"},
    {id:"b_sessao", grupo:"Venda", tipo:"longo", q:"Você usa blend dentro dos atendimentos também?", ajuda:"Se usa, quanto de produto vai em cada sessão? Pode ser em ml, em gotas ou em \"meio frasco de 10 ml\", do jeito que for mais fácil medir. E isso já está incluído no preço da sessão ou você cobra à parte?"},
    {id:"b_maquininha", grupo:"Venda", tipo:"texto", q:"Quando a cliente paga no cartão, quanto a maquininha desconta, em %?", ajuda:"Se for diferente no débito e no crédito, me diz os dois.", ph:"Ex.: débito 1,5%, crédito 3,5%"},
    {id:"b_350", grupo:"Pra fechar", tipo:"longo", q:"No formulário você colocou que gasta uns R$ 350. Esse valor é por mês? Com o que você gasta?"},
    {id:"b_obs", grupo:"Pra fechar", tipo:"longo", q:"Quer contar mais alguma coisa sobre os blends?", opcional:true}
  ]
};

// ═══════════════════════════════════════════════════════════════
// Formulários de reunião ADAPTADOS por página: tiram o que a pessoa
// já respondeu na página (vem pronto na mensagem do WhatsApp).
// O nome fica pra identificar a resposta no painel.
// ═══════════════════════════════════════════════════════════════
(function(){
  const tira = ids => DIAG.perguntasEmpresas.filter(p => !ids.includes(p.id));
  // Form Reunião Black (/diagnostico/black/): CIRÚRGICO, só o que falta pra montar a estratégia.
  // A página da Black já manda empresa, o que vende, produto, preço, destino, pacote, adicionais,
  // vendas/mês, valor médio e Black do ano passado. Nome e empresa repetem só pra identificar no painel.
  const G = "Sua Black";
  const pega = id => DIAG.perguntasEmpresas.find(p => p.id === id);
  DIAG.perguntasBlack = [
    Object.assign({}, pega("nome"), {grupo:"Pra identificar"}),
    Object.assign({}, pega("negocio"), {grupo:"Pra identificar"}),
    Object.assign({}, pega("instagram"), {grupo:"Pra identificar"}),
    {id:"oferta", grupo:G, tipo:"longo", q:"Qual é a oferta que você quer fazer na Black?",
      ajuda:"Desconto, bônus, kit ou prazo. Ex.: de R$ 180 por R$ 129 até domingo · leve 2 e ganhe 15% · se ainda não sabe, escreva o que pensou."},
    Object.assign({}, pega("margem"), {grupo:G, q:"De cada venda desse produto, quanto mais ou menos sobra de lucro pra você?"}),
    Object.assign({}, pega("meta"), {grupo:G}),
    {id:"capacidade", grupo:G, tipo:"escolha", q:"Quantos pedidos ou atendimentos A MAIS vocês dão conta por dia?",
      ajuda:"Pensa em estoque, equipe e agenda na semana da Black.",
      ops:["Até 5","De 6 a 20","De 21 a 50","Mais de 50","Não sei"]},
    Object.assign({}, pega("lista"), {grupo:G}),
    {id:"anuncio_cartao", grupo:G, tipo:"escolha", q:"Sobre anúncio pago, qual é a sua situação hoje?",
      ajuda:"O dinheiro do anúncio não passa pela gente: você paga direto pra plataforma, no cartão.",
      ops:["Já anunciei e tenho cartão","Nunca anunciei, mas tenho cartão","Já anunciei, mas não tenho cartão","Nunca anunciei e não tenho cartão"]},
    {id:"preocupacao", grupo:G, tipo:"longo", q:"O que mais te preocupa nessa Black?", opcional:true,
      ajuda:"Ex.: gastar em anúncio e não vender · não dar conta de atender · dar desconto e perder dinheiro."}
  ];
  // Form Reunião Atendimento (/diagnostico/atendimento/): CIRÚRGICO pra Automação de Atendimento.
  // A página /atendimento já manda empresa, o que vende, quem atende e se tem número pra IA.
  // Nome e empresa repetem só pra identificar no painel.
  const A = "Seu atendimento";
  DIAG.perguntasAtendimento = [
    Object.assign({}, pega("nome"), {grupo:"Pra identificar"}),
    Object.assign({}, pega("negocio"), {grupo:"Pra identificar"}),
    Object.assign({}, pega("instagram"), {grupo:"Pra identificar"}),
    Object.assign({}, pega("servicos"), {grupo:A}),
    {id:"perguntas_freq", grupo:A, tipo:"longo", q:"Quais são as 3 perguntas que os clientes mais fazem no WhatsApp?",
      ajuda:"Ex.: quanto custa · tem horário amanhã · parcela no cartão"},
    {id:"desistencia", grupo:A, tipo:"longo", q:"Quando o cliente não compra, o que ele costuma dizer?",
      ajuda:"Ex.: tá caro · vou pensar · depois te falo · some sem responder"},
    Object.assign({}, pega("contatos_dia"), {grupo:A}),
    {id:"tempo_resposta", grupo:A, tipo:"escolha", q:"Hoje, em quanto tempo vocês costumam responder?",
      ops:["Na hora","Em até 1 hora","Mais de 1 hora","Às vezes só vejo no outro dia"]},
    {id:"destino", grupo:A, tipo:"escolha", outro:true, q:"Quando o cliente decide comprar, pra onde a IA deve levar ele?",
      ops:["Pra uma pessoa da equipe","Pra página de vendas ou link de pagamento","Pra agenda marcar horário"]},
    {id:"quem_assume", grupo:A, tipo:"texto", q:"Em quais dias e horários tem alguém pra assumir quando o cliente pede uma pessoa?", ph:"Ex.: segunda a sábado, das 9h às 18h"},
    Object.assign({}, pega("vendas_mes"), {grupo:"Seus números"}),
    Object.assign({}, pega("faturamento"), {grupo:"Seus números"}),
    Object.assign({}, pega("margem"), {grupo:"Seus números", q:"Do seu produto ou serviço principal, quanto mais ou menos sobra de lucro em cada venda?"}),
    {id:"gasto_vender", grupo:"Seus números", tipo:"escolha", q:"Quanto a empresa gasta por MÊS pra vender hoje?",
      ajuda:"Some salário de quem atende, anúncio e ferramentas. Pode ser aproximado.",
      ops:["Até R$ 500","De R$ 500 a 2 mil","De R$ 2 mil a 5 mil","Mais de R$ 5 mil","Não sei"]},
    Object.assign({}, pega("meta"), {grupo:"Seus números"})
  ];
  // Form Reunião Completo (/diagnostico/completo/): a página principal (20 dias grátis) já manda
  // empresa, o que vende, objetivo, faturamento, base de contatos, canais, tráfego pago, gasto e meta.
  DIAG.perguntasCompleto = tira(["negocio","whatsapp","prioridade","faturamento","lista","origem","anuncio","investimento","vender_agora","meta","ano_passado"])
    // aqui a pergunta de anúncio não aparece (vem da página), então a ajuda cobre quem nunca fez
    .map(p => p.id === "anuncio_exp" ? Object.assign({}, p, {ajuda: p.ajuda + " Se nunca fez, é só escrever que nunca fez."}) : p);
})();
