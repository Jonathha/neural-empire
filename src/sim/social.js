function employeeLine(p) {
  let m = s.models.find((x) => x.live);
  return pick(
    [
      [
        "Pesquisando " +
          (s.research ? tech[s.research.i] : "novas arquiteturas") +
          " na " +
          s.name +
          ".",
        s.job
          ? "Hoje avaliamos checkpoints de " + s.job.name + "."
          : "Meu próximo artigo vai ser sobre eficiência.",
      ],
      [
        "O cluster já tem " + fans(s.gpus) + " GPUs.",
        s.load > 1
          ? "Dia longo tentando reduzir a fila."
          : "Quem mais trabalha com inferência distribuída?",
      ],
      [
        "Curadoria de dados em " +
          s.city +
          ". Qual o melhor corpus em português?",
        m
          ? "Revisando os resultados do " + m.name + "."
          : "Hoje foi dia de remover duplicatas.",
      ],
      [
        "A equipe da " + s.name + " chegou a " + s.team.length + " pessoas.",
        m ? "Já testaram " + m.name + "?" : "Preparando nosso próximo anúncio.",
      ],
    ][p.role],
  );
}
function social() {
  let m = pick(s.models.filter((x) => x.live)),
    r = pick(s.rivals),
    p = pick(s.team),
    n = Math.floor(Math.random() * 12);
  if (!m || Math.random() < 0.27) {
    post(
      n,
      pick(["@caiodev", "r/artificial", "Radar AI", "Lab Notes"]),
      pick(["Testei ", "Quem já usou ", "Ainda vale a pena usar "]) +
        r.name +
        "? " +
        pick([
          "Queria ver mais testes em português.",
          "O que vocês usam para programar?",
          "O custo da API ainda pesa.",
        ]),
    );
    return;
  }
  let good = m.score >= best() - 6 && s.load < 1 && m.price < 50;
  let lines = [
    s.load > 1
      ? "Mais alguém com fila de espera?"
      : "Meu teste de hoje deu " + m.scores[0].toFixed(1) + " em código.",
    m.open
      ? "Qual quantização vocês recomendam?"
      : "Será que um dia liberam os pesos?",
    "Review após uma semana • " +
      (good ? "vale a assinatura" : "onde ainda falha"),
    "Integração com a API • " + fans(m.users) + " usuários potenciais",
    m.open
      ? fans(m.downloads) + " downloads dos pesos"
      : "Ainda procuro uma alternativa aberta.",
    "Alguém conseguiu aumentar o limite de " + m.limit + " mensagens?",
    m.active + "B ativos em " + m.size + "B totais",
    "Estamos contratando em " + s.city,
    "Avaliação da comunidade • " + m.score.toFixed(1),
    s.name + " alcança " + fans(s.users) + " usuários",
    "Comparando design com " + r.name,
    "Duelo com " + r.name + " • " + (m.score > r.score ? "vitória" : "derrota"),
  ];
  post(
    n,
    n === 7 && p
      ? p.name
      : pick(["@nina", "Alex • IA", "Dev Hoje", "r/Chatbots"]),
    m.name + " — " + lines[n],
    -1,
    good
      ? "Bia • Migrei ontem. Bem rápido."
      : "Leo • Ainda prefiro " + r.name + ".",
  );
}

// Only offer milestones that still apply to the current game.
function updates() {
  const options = [];
  const j = s.job,
    m = s.models[0];
  if (j) {
    const progress = Math.floor((100 * j.done) / j.days);
    options.push([
      j.paused ? "Treino suspenso" : "Treinamento",
      (j.paused ? "Pausamos o treino de " : "Estamos treinando ") +
        j.name +
        ". Já completamos " +
        progress +
        "% do treinamento.",
    ]);
  } else if (!m) {
    options.push([
      "Fundação",
      "Abrimos nosso laboratório em " +
        s.city +
        "! Estamos preparando o primeiro modelo.",
    ]);
  }
  if (m && !m.live)
    options.push([
      "Avaliação",
      "Concluímos o treino de " +
        m.name +
        ". A média nos quatro testes foi de " +
        m.score.toFixed(1) +
        " pontos.",
    ]);
  const live = s.models.find((model) => model.live);
  if (live) {
    options.push([
      "Produto",
      live.name +
        " está disponível como " +
        live.product +
        (live.open ? " com pesos abertos." : "."),
    ]);
    options.push([
      "Plano",
      live.name +
        " oferece " +
        fans(live.limit) +
        " mensagens por dia" +
        (live.price
          ? " por " + money(live.price) + " ao mês."
          : " sem mensalidade."),
    ]);
    if (live.users)
      options.push([
        "Comunidade",
        "Já são " +
          fans(live.users) +
          " usuários de " +
          live.name +
          ". Obrigado pelo apoio!",
      ]);
  }
  if (s.research)
    options.push([
      "Pesquisa",
      "Estamos pesquisando " +
        tech[s.research.i] +
        " para os próximos modelos.",
    ]);
  if (s.tech.length)
    options.push([
      "Descoberta",
      "Concluímos a pesquisa de " + tech[s.tech.at(-1)] + "!",
    ]);
  return options;
}
