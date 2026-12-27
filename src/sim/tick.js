function tick() {
  s.day++;
  market();
  if (s.day % 30 === 0) {
    let r = pick(s.rivals);
    r.score = clamp(r.score + Math.random() * 0.9, 99);
    if (s.day > 1490) {
      s.rivals.push({
        i: -1,
        a: r.a,
        name: r.a + " Nova " + Math.floor(s.day / 30),
        score: clamp(best() + Math.random() * 3 - 2, 99.8),
      });
    }
    s.log.push(s.cash);
    s.log = s.log.slice(-36);
  }
  let layout = s.layout || Array(8).fill(0);
  if (s.day % 10 === 0)
    s.team.forEach(
      (p) =>
        (p.mood = Math.min(
          100,
          Math.max(50, p.mood + (layout.includes(2) ? 2 : -1)),
        )),
    );
  if (
    s.research &&
    (s.research.left -= 1 + layout.filter((n) => n === 0).length / 16) <= 0
  ) {
    s.tech.push(s.research.i);
    news(tech[s.research.i] + " concluída");
    s.research = null;
  }
  if (s.job && !s.job.paused) {
    let j = s.job;
    if (Math.random() < 0.012) {
      j.days++;
      news("Falha no cluster. Checkpoint restaurado, +1 dia.");
    }
    j.done += Math.max(1, Math.floor(gpu() / j.cluster));
    if (j.done >= j.days) finish(j);
  }
  let live = s.models.filter((m) => m.live),
    cap =
      gpu() * (s.job && !s.job.paused ? 0.28 : 1) * 2100 * (has(5) ? 1.7 : 1);
  s.load =
    sum(
      live.map(
        (m) =>
          ((((m.users * m.active) / 12) * m.limit) / 50) * (1 + m.ctx / 256),
      ),
    ) / cap;
  let rev = 0;
  for (let m of live) {
    let appeal =
      (m.score - best()) / 8 +
      (22 - m.price) / 24 +
      s.rep / 70 +
      Math.log(m.limit / 50) -
      Math.max(0, s.load - 1) * 2 +
      (m.open ? 0.4 : 0) +
      Math.log1p(power(3)) * 0.3 +
      (m.product === "API" ? (3 - m.api) * 0.25 : 0) +
      s.sites.length * 0.08;
    m.users = Math.round(
      clamp(
        m.users +
          (30 + Math.sqrt(m.users) * 3 + s.followers[1] * 0.0004) *
            Math.exp(Math.min(4, appeal)) -
          m.users * (0.01 + clamp(-appeal * 0.04, 0.45)),
        3e8,
      ),
    );
    rev +=
      m.users *
      (m.price * (m.open ? 0.04 : 0.12) +
        m.api * (m.product === "API" ? 0.68 : 0.08));
    if (m.open) m.downloads += Math.round(m.users * 0.01);
  }
  let previous = s.users;
  s.users = sum(live.map((m) => m.users));
  for (let k of [1000, 10000, 100000, 1000000, 10000000])
    if (previous < k && s.users >= k) {
      news(fans(k) + " usuários!");
      tone(980);
    }
  s.revenue =
    rev +
    (s.o === 4 ? 8e6 * (1 + 0.23 * Math.sin(s.day / 80)) : 0) +
    s.subs.length * 250000;
  s.cost =
    sum(s.team.map((p) => p.skill * 170)) +
    s.gpus * (s.job && !s.job.paused ? 1400 : 350 + clamp(s.load, 1) * 800) +
    s.sites.length * 25000 +
    s.users * 0.24 +
    s.team.length * 500;
  s.cash += (s.revenue - s.cost) / 30;
  if (s.load > 1) s.rep = clamp(s.rep - 0.3);
  else if (s.users) s.rep = clamp(s.rep + 0.025);
  if (s.day % 3 === 0) social();
  if (s.day % 8 === 0) {
    let p = pick(s.team);
    post(pick([0, 5, 7]), p.name, employeeLine(p));
  }
  for (let p of s.posts.slice(0, 35))
    if (p.id === 0 || p.id === 1) {
      let reach = Math.ceil(
        Math.random() *
          (2 + s.followers[p.id] * 0.005 + Math.sqrt(s.users) * 0.07),
      );
      p.likes += reach;
      s.followers[p.id] += Math.ceil(reach * 0.16);
      if (s.day - p.d === 2)
        p.comments.push(
          pick(["Nina", "Davi", "@tech"]) +
            " • " +
            (/preço|plano|assinatura/i.test(p.body)
              ? "Vai ter desconto anual?"
              : /modelo|lança|trein/i.test(p.body)
                ? "Quando saem os benchmarks?"
                : pick([
                    "Quero acompanhar!",
                    "Tem mais detalhes?",
                    "Vou compartilhar com a equipe.",
                  ])),
        );
    }
  if (s.cash < 0 && s.mode !== 3) {
    speed = 0;
    news("Caixa negativo. Negocie capital para retomar.");
    if (!page) show("Capital");
  }
}
