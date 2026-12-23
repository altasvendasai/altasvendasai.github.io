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

  // Modelo EMPRESAS EM GERAL: /diagnostico/empresas/
  perguntasEmpresas: [
    // Você e a empresa
    {id:"nome", grupo:"Você e a empresa", tipo:"texto", q:"Qual é o seu nome?", ph:"Como você prefere ser chamado"},
    {id:"negocio", grupo:"Você e a empresa", tipo:"texto", q:"Qual é o nome da sua empresa?", ph:"Ex.: Studio Bella, Center Calçados, Clínica Vida"},
    {id:"whatsapp", grupo:"Você e a empresa", tipo:"tel", q:"Qual é o seu WhatsApp?", ph:"(51) 9 9999-9999", ajuda:"É por ele que a gente fala com você."},
    {id:"instagram", grupo:"Você e a empresa", tipo:"texto", q:"Qual é o Instagram da empresa?", ph:"@suaempresa"},
    {id:"site", grupo:"Você e a empresa", tipo:"texto", q:"E o site da empresa?", ph:"www.suaempresa.com.br", semResposta:"Não tenho site"},
    {id:"momento", grupo:"Você e a empresa", tipo:"escolha", q:"Qual frase descreve melhor o momento da sua empresa?",
      ops:["Estou começando e ainda vendo pouco","Vendo, mas o faturamento sobe e desce","Vendo bem, mas trabalho demais pra isso","Vendo bem e quero crescer mais rápido"]},
    {id:"obstaculo", grupo:"Você e a empresa", tipo:"escolha", q:"Qual é o maior obstáculo da sua empresa hoje?",
      ops:["Trabalho muito e o resultado é pouco","Não sei quanto vou faturar no mês que vem","Sobra pouco lucro em cada venda","O cliente chega, mas tenho dificuldade de fechar","Não consigo atrair clientes bons o suficiente","Tenho receio de vender ou de aparecer"]},

    // Suas vendas
    {id:"tipo_produto", grupo:"Suas vendas", tipo:"escolha", outro:true, q:"O que você vende?",
      ops:["Produto físico","Produto digital (curso, e-book, assinatura)","Serviço","Produto e serviço"]},
    {id:"segmento", grupo:"Suas vendas", tipo:"escolha", outro:true, q:"Que tipo de negócio você tem?",
      ops:["Loja online","Loja física","Loja física e online","Serviço com hora marcada (clínica, estética, salão)","Serviço sem hora marcada (manutenção, reforma, eventos)","Restaurante, lanchonete ou delivery","Negócio digital (curso, mentoria, conteúdo)"]},
    {id:"servicos", grupo:"Suas vendas", tipo:"longo", q:"Quais são os 3 produtos ou serviços que mais vendem, e o preço de cada um?",
      ajuda:"Um por linha, com o preço. Ex.: Limpeza de pele R$ 180 · Tênis de corrida R$ 299 · Pizza grande R$ 65"},
    {id:"vende_para", grupo:"Suas vendas", tipo:"escolha", q:"Pra quem você vende?",
      ops:["Consumidor final (a pessoa que usa)","Outras empresas (B2B)","Os dois, mas mais pro consumidor final","Os dois, mas mais pra empresas"]},
    {id:"nicho", grupo:"Suas vendas", tipo:"escolha", q:"Você tem um público definido?",
      ops:["Sim, bem definido","Tenho uma ideia, mas atendo todo mundo","Não, atendo qualquer pessoa","Nunca pensei nisso"]},
    {id:"cliente_quem", grupo:"Suas vendas", tipo:"longo", q:"Quem mais compra de você?",
      ajuda:"Conta quem é essa pessoa e o que ela quer resolver quando te procura. Ex.: mulheres de 30 a 50 anos que querem tratar manchas · donos de oficina que precisam de peça rápido."},
    {id:"margem", grupo:"Suas vendas", tipo:"escolha", q:"De cada venda, quanto mais ou menos sobra de lucro pra você?",
      ajuda:"Ex.: vende por R$ 100 e gasta R$ 60 com produto, material e taxa → sobram R$ 40, ou seja, 40%.",
      ops:["Menos de 20%","De 20% a 40%","De 40% a 60%","Mais de 60%","Não sei"]},
    {id:"como_compra", grupo:"Suas vendas", tipo:"escolha", outro:true, q:"Hoje, como o cliente costuma comprar de você?",
      ops:["Pelo WhatsApp","Na loja ou no local","Pelo site ou link de pagamento","Marca horário e paga no atendimento"]},
    {id:"processo_vendas", grupo:"Suas vendas", tipo:"longo", q:"Como é o seu processo de vendas, do primeiro contato até a venda? E quais são os próximos passos depois da venda?",
      ajuda:"Conta o caminho do cliente: como ele chega, quem atende, o que acontece até ele pagar e o que você faz depois."},
    {id:"retorno", grupo:"Suas vendas", tipo:"escolha", q:"O cliente costuma comprar de novo?",
      ops:["Sim, todo mês","A cada 2 ou 3 meses","De vez em quando","Quase nunca"]},

    // Seus números

    // Seu atendimento
    {id:"equipe", grupo:"Seu atendimento", tipo:"escolha", q:"Quantas pessoas trabalham no atendimento e nas vendas hoje, contando com você?",
      ops:["Só eu","2 a 3 pessoas","4 a 10 pessoas","Mais de 10 pessoas"]},
    {id:"equipe_funcoes", grupo:"Seu atendimento", tipo:"longo", q:"Quem faz o quê? Conta rapidinho a função de cada um nas vendas.",
      ajuda:"Ex.: eu fecho as vendas, a recepcionista responde o WhatsApp e agenda.", pulaSe:{id:"equipe", valor:"Só eu"}},
    {id:"atendimento_tipo", grupo:"Seu atendimento", tipo:"escolha", q:"Como é o atendimento dos clientes hoje?",
      ops:["Totalmente manual, a gente responde tudo","Parte automático, parte manual","Quase tudo automático"]},
    {id:"automacao", grupo:"Seu atendimento", tipo:"longo", q:"Se tem alguma automação, como ela funciona e que ferramenta você usa?",
      ajuda:"Ex.: mensagem automática no WhatsApp Business, robô de atendimento, resposta automática no Instagram. Se não usa, escreve que não usa."},
    {id:"ferramentas_ia", grupo:"Seu atendimento", tipo:"longo", q:"Você usa alguma ferramenta de inteligência artificial na empresa? Qual, e pra quê?",
      ajuda:"Ex.: ChatGPT pra escrever posts, Canva com IA pra artes, robô no WhatsApp. Se não usa, escreve que não usa."},
    {id:"tempo_resposta", grupo:"Seu atendimento", tipo:"escolha", q:"Hoje, em quanto tempo vocês costumam responder um cliente novo?",
      ops:["Na hora","Em até 1 hora","Mais de 1 hora","Às vezes só vejo no outro dia"]},
    {id:"objecao", grupo:"Seu atendimento", tipo:"longo", q:"Quando o cliente não compra, o que ele costuma dizer?",
      ajuda:"Ex.: tá caro · vou pensar · depois te falo · some sem responder"},

    {id:"horarios", grupo:"Seus números", tipo:"texto", q:"Em quais dias e horários a empresa atende?", ph:"Ex.: segunda a sábado, das 9h às 18h"},
    {id:"vendas_mes", grupo:"Seus números", tipo:"escolha", q:"Quantas vendas a empresa faz por MÊS, em média?",
      ajuda:"Some o mês inteiro. Ex.: 3 por semana = cerca de 12 por mês.",
      ops:["Até 20","De 21 a 50","De 51 a 150","Mais de 150"]},
    {id:"contatos_dia", grupo:"Seus números", tipo:"escolha", q:"Quantas pessoas novas chamam a empresa no WhatsApp por DIA?",
      ops:["Até 5","De 6 a 20","De 21 a 50","Mais de 50"]},
    {id:"faturamento", grupo:"Seus números", tipo:"escolha", q:"Quanto a empresa fatura por MÊS, em média?",
      ops:["Até R$ 5 mil","De R$ 5 mil a 20 mil","De R$ 20 mil a 50 mil","De R$ 50 mil a 100 mil","Mais de R$ 100 mil"]},
    {id:"custo_mes", grupo:"Seus números", tipo:"escolha", q:"Quanto custa por MÊS manter a empresa funcionando?",
      ajuda:"Some aluguel, salários, contas, ferramentas e produtos. Pode ser aproximado.",
      ops:["Até R$ 1 mil","De R$ 1 mil a 3 mil","De R$ 3 mil a 10 mil","De R$ 10 mil a 30 mil","De R$ 30 mil a 60 mil","Mais de R$ 60 mil"]},
    {id:"meta", grupo:"Seus números", tipo:"escolha", q:"Daqui a 6 meses, quanto você quer que a empresa fature por MÊS?",
      ops:["Até R$ 5 mil","De R$ 5 mil a 10 mil","De R$ 10 mil a 30 mil","De R$ 30 mil a 60 mil","De R$ 60 mil a 100 mil","Mais de R$ 100 mil"]},
    {id:"estrategia_meta", grupo:"Seus números", tipo:"longo", q:"Conte aqui pra nós: qual estratégia você está usando hoje pra alcançar essa meta dentro desse tempo?"},
    {id:"outra_renda", grupo:"Seus números", tipo:"escolha", q:"Além dessa empresa, você tem outra fonte de renda que, quando precisa, coloca na empresa?",
      ops:["Sim, e coloco com frequência","Sim, mas só de vez em quando","Tenho outra renda, mas não coloco na empresa","Não, a empresa é a minha única renda"]},
    {id:"outra_renda_obs", grupo:"Seus números", tipo:"longo", q:"Fale um pouco sobre essa situação.",
      qPor:{id:"outra_renda", textos:{
        "Sim, e coloco com frequência":"Você coloca dinheiro de outra renda na empresa com frequência. Quanto costuma ser por mês, e o que esse dinheiro cobre?",
        "Sim, mas só de vez em quando":"Em que situações você precisa colocar dinheiro de fora na empresa? Conta como foi a última vez."}},
      pulaSe:{id:"outra_renda", valor:["Tenho outra renda, mas não coloco na empresa","Não, a empresa é a minha única renda"]}},

    // Seu financeiro
    {id:"fin_controle", grupo:"Seu financeiro", tipo:"escolha", outro:true, q:"Como você controla o dinheiro da empresa?",
      ops:["Não controlo, olho o saldo do banco","De cabeça ou no caderno","Em planilha","Em aplicativo ou sistema","Outra pessoa cuida disso pra mim"]},
    // aparecem conforme a resposta de fin_controle (soSe)
    {id:"fin_app_custo", grupo:"Seu financeiro", tipo:"texto", q:"Quanto você paga por mês nessa ferramenta?", ph:"Ex.: R$ 50", semResposta:"É grátis",
      soSe:{id:"fin_controle", valor:"Em aplicativo ou sistema"}},
    {id:"fin_pessoa_sistema", grupo:"Seu financeiro", tipo:"texto", q:"Que sistema essa pessoa usa?", ph:"Ex.: planilha, Conta Azul, caderno", semResposta:"Não sei",
      soSe:{id:"fin_controle", valor:"Outra pessoa cuida disso pra mim"}},
    {id:"fin_pessoa_custo", grupo:"Seu financeiro", tipo:"texto", q:"Quanto você paga por mês pra essa pessoa?", ph:"Ex.: R$ 400", semResposta:"Não pago nada",
      soSe:{id:"fin_controle", valor:"Outra pessoa cuida disso pra mim"}},
    {id:"fin_separa", grupo:"Seu financeiro", tipo:"escolha", q:"Você separa o dinheiro da empresa do pessoal?",
      ops:["Sim, tudo separado","Mais ou menos, às vezes mistura","Não, é tudo junto"]},
    {id:"fin_prolabore", grupo:"Seu financeiro", tipo:"texto", q:"Qual é o seu pró-\u2060labore por mês?", ph:"Ex.: R$ 3.000", semResposta:"Não tiro um valor fixo",
      ajuda:"É o seu salário: o valor fixo que você tira da empresa pra você."},
    {id:"fin_hora", grupo:"Seu financeiro", tipo:"texto", q:"Quanto vale a sua hora de trabalho?", ph:"Ex.: R$ 40", semResposta:"Nunca calculei",
      ajuda:"Pra ter uma ideia, divide o que você tira por mês pelas horas que trabalha. Ex.: R$ 3.000 em 160 horas dá uns R$ 19."},
    {id:"fin_lucro", grupo:"Seu financeiro", tipo:"texto", q:"Quanto a empresa lucrou no mês passado?", ph:"Ex.: R$ 2.000", semResposta:"Não sei",
      ajuda:"É o que sobrou depois de pagar todas as contas, incluindo o seu pró-labore. Se faltou dinheiro, escreve quanto faltou."},
    {id:"fin_reinveste", grupo:"Seu financeiro", tipo:"texto", q:"Quanto você reinveste na empresa por mês?", ph:"Ex.: R$ 500", semResposta:"Não reinvisto",
      ajuda:"O que volta pro negócio crescer: anúncio, equipamento, estoque, curso."},
    {id:"fin_giro", grupo:"Seu financeiro", tipo:"escolha", q:"Sem vender nada, quanto tempo o seu caixa aguenta?",
      ops:["Nem um mês","De 1 a 3 meses","De 3 a 6 meses","Mais de 6 meses","Não sei"]},
    {id:"fin_dificuldade", grupo:"Seu financeiro", tipo:"longo", q:"O que mais te incomoda no seu financeiro?",
      ajuda:"Ex.: esqueço de anotar os gastos · não sei pra onde vai o dinheiro · misturo com as contas de casa · conta que vence e eu não lembro."},

    // Sua divulgação
    {id:"origem", grupo:"Sua divulgação", tipo:"escolha", outro:true, q:"Hoje, de onde vem a maioria dos seus clientes?",
      ops:["Indicação","Instagram","Google","Anúncio pago","Passam em frente"]},
    {id:"captacao", grupo:"Sua divulgação", tipo:"longo", q:"O que você faz hoje pra atrair clientes novos?",
      ajuda:"Ex.: posto no Instagram 3 vezes por semana, peço indicação, faço anúncio, parceria com outras empresas."},
    {id:"pagina_vendas", grupo:"Sua divulgação", tipo:"texto", q:"Se tiver página de vendas, catálogo ou link onde o cliente compra, cola aqui o endereço.", ph:"www.… ou link do catálogo", semResposta:"Não tenho página de vendas"},
    {id:"anuncio", grupo:"Sua divulgação", tipo:"escolha", q:"Você já fez anúncio pago, ou já contratou alguém pra fazer?",
      ops:["Nunca fiz","Já fiz eu mesmo","Já contratei alguém (agência ou gestor)","Já fiz das duas formas"]},
    {id:"anuncio_exp", grupo:"Sua divulgação", tipo:"longo", q:"Como foi essa experiência com anúncio?",
      ajuda:"O que deu certo e o que não deu. Se nunca fez, é só escrever que nunca fez."},
    {id:"lista", grupo:"Sua divulgação", tipo:"escolha", q:"Quantos contatos de clientes antigos você tem no WhatsApp?",
      ops:["Nenhum","Até 50","De 50 a 200","De 200 a 1.000","Mais de 1.000"]},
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
    .map(p => p.grupo === "A Black Friday" ? Object.assign({}, p, {grupo:"Pra começar"}) : p);
})();
