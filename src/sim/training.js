function estimate(c) {
  let active = c.size / (c.arch === "MoE" ? 4 : 1),
    work =
      active *
      c.data *
      145 *
      (1 + c.ctx / 500) *
      (has(0) ? 0.76 : 1) *
      (has(2) ? 0.84 : 1);
  return {
    ...c,
    active,
    cluster: gpu(),
    days:
      Math.ceil(
        work / Math.max(1, gpu() * 0.72) / (1 + Math.log1p(power(1)) * 0.15),
      ) + 5,
    fee: (c.data * 85000 * c.clean) / 100,
  };
}
function finish(j) {
  let base =
    4 +
    Math.log2(j.size) * 4.3 +
    Math.log2(1 + j.data) * 5 +
    Math.log1p(power(0)) * 3 +
    Math.log1p(power(2)) * 2 +
    j.clean * 0.12 +
    s.tech.length * 1.65 +
    Math.min(8, s.day / 175) -
    Math.max(0, Math.log2(j.size / (j.data * 30))) * 5;
  let scores = tests.map((_, i) =>
    clamp(
      base +
        18 * (j.mix[i] / sum(j.mix) - 0.25) +
        (j.focus === i ? 9 : j.focus === 4 ? 2 : -2) +
        Math.random() * 7 -
        4,
      99.9,
    ),
  );
  s.models.unshift({
    ...j,
    scores,
    score: sum(scores) / 4,
    users: 0,
    price: 20,
    limit: 50,
    api: 2,
    product: "Chat",
    downloads: 0,
  });
  s.job = null;
  news(j.name + " concluiu o treinamento. Abra o laboratório para avaliar.");
  tone(880);
}
function launch(m) {
  m.live = true;
  m.users = 100 + Math.round(s.followers[1] * 0.06);
  s.rep = clamp(s.rep + (m.score - best()) * 0.28 + 4);
  post(
    0,
    s.name,
    m.name +
      " já está disponível! " +
      m.product +
      " • " +
      money(m.price) +
      "/mês.",
    1,
  );
  post(
    1,
    "r/LocalLLaMA",
    m.name +
      " tem " +
      m.active +
      "B ativos. " +
      (m.open ? "Alguém já rodou localmente?" : "Por que não abrir os pesos?"),
    -1,
    "devBR • " +
      (m.price > 25 ? "Vou esperar uma promoção." : "Vou testar essa semana."),
  );
  news(m.name + " chegou ao mercado.");
  tone(760);
}
