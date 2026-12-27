function post(n, a, body, id = -1, reply = "") {
  s.posts.unshift({
    n,
    a,
    body,
    id,
    d: s.day,
    likes: id >= 0 ? 0 : Math.floor(Math.random() * 350),
    comments: reply ? [reply] : [],
    voted: false,
  });
  if (s.posts.length > 450) {
    let p = s.posts.pop();
    if (p.id >= 0) s.archive.unshift(p);
  }
}
function news(t) {
  s.messages.unshift(date() + " • " + t);
  s.messages.length = Math.min(80, s.messages.length);
  toast(t);
}
function market() {
  historyAI.forEach(([m, a, name, q], i) => {
    let day = i === 1 ? 104 : m === 49 ? 1480 + i - 27 : Math.round(m * 30.35);
    if (day > s.day || s.rivals.some((r) => r.i === i)) return;
    let score = clamp(q + (s.mode === 1 ? Math.random() * 14 - 7 : 0), 99);
    s.rivals.push({ i, a, name, score });
    if (day === s.day)
      post(
        9,
        "Mercado",
        a +
          " apresenta " +
          name +
          ". Índice simulado de " +
          score.toFixed(1) +
          " pontos.",
      );
  });
}
const best = () => Math.max(...s.rivals.map((r) => r.score)),
  power = (i) =>
    sum(
      s.team.filter((p) => p.role === i).map((p) => (p.skill * p.mood) / 8500),
    ),
  has = (i) => s.tech.includes(i),
  gpu = () => s.gpus * (1 + has(7) * 0.55);
