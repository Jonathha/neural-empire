function welcome() {
  speed = 0;
  page = "Fundação";
  $("nav").innerHTML = $("header").innerHTML = $("aside").innerHTML = "";
  main.className = "start";
  main.innerHTML =
    '<section><small class="green">NE / 01　 •　 SIMULADOR DE IA</small><h1>NEURAL<br><em>EMPIRE</em></h1><p>Funde um laboratório. Conquiste o mercado mundial de inteligência artificial.</p><form onsubmit="event.preventDefault();found()"><div class="grid">' +
    input("company", "Empresa", "Guarly AI") +
    input("founder", "Fundador", "Jonatha") +
    input("city", "Sede", "São Paulo") +
    sel("mode", "Campanha", [
      "Histórica · 2022",
      "Alternativa · 2022",
      "Atualidade · 2026",
      "Sandbox",
    ]) +
    "</div>" +
    sel(
      "origin",
      "Origem do capital",
      origins.map(
        (a, i) => a + (i === 6 ? "" : " · US" + money(funds[i] * 1e6)),
      ),
      4,
    ) +
    '<div hidden id="custom">' +
    num("initial", "US$ milhões", 500, 1, 100000) +
    '</div><p id="desc"></p><button class="wide go">Fundar empresa　→</button></form>' +
    btn("Importar partida", "restore()") +
    (s ? btn("Voltar", "show()") : "") +
    "</section>";
  $("#origin").onchange = () => {
    $("#custom").hidden = v("origin") !== 6;
    $("#desc").textContent =
      v("origin") === 4
        ? "56 pessoas · 2.048 GPUs · aporte mensal variável de US$ 8 milhões."
        : "A infraestrutura inicial acompanha o capital escolhido.";
  };
  $("#origin").onchange();
}
function found() {
  if (!val("company") || !val("founder")) return;
  start(
    val("company"),
    val("founder"),
    v("origin"),
    v("mode"),
    v("initial"),
    val("city"),
  );
  reset();
}
function reset() {
  speed = 0;
  drafts = ["", ""];
  candidate = null;
  account = net = 0;
  filter = "";
  build();
  show();
  toast("Abra o laboratório para criar seu modelo.");
}
function hud() {
  let j = s.job;
  $("header").innerHTML =
    stat("NE / " + esc(s.city.slice(0, 12)), esc(s.name.slice(0, 16))) +
    stat("Caixa US$", money(s.cash)) +
    '<div class="optional">' +
    stat("Saldo / mês", money(s.revenue - s.cost)) +
    "</div>" +
    stat("Usuários", fans(s.users)) +
    stat("GPUs", fans(s.gpus)) +
    stat(page || !speed ? "Pausado" : speed + "×", date()) +
    '<div class="row">' +
    [0, 1, 5, 30]
      .map((i) =>
        btn(
          i ? i + "×" : icon("pause"),
          "play(" + i + ")",
          speed === i ? "active" : "",
        ),
      )
      .join("") +
    "</div>";
  $("aside").innerHTML = page
    ? ""
    : j
      ? stat(
          j.paused ? "Suspenso" : "Treinamento",
          esc(j.name) + " · " + j.done + "/" + j.days + " dias",
        ) + pct((100 * j.done) / j.days)
      : stat(
          "Próxima ação",
          s.models.length && !s.models[0].live
            ? "Avaliar modelo →"
            : s.users
              ? "Ver classificação →"
              : "Criar modelo →",
        );
  $("aside").onclick = () =>
    show(!j && s.users && s.models[0].live ? "Arena" : "Laboratório");
  $("nav").innerHTML = Object.entries(menu)
    .map(([p, i]) => btn(icon(i) + p, link(p), p === page ? "active" : ""))
    .join("");
  lucide.createIcons();
}
function play(i) {
  if (s.cash < 0 && s.mode !== 3) return show("Capital");
  speed = i;
  show();
}
function show(p = "") {
  if (p === "Estúdio") {
    zoom = 1;
    angle = 0.62;
    pan = tilt = 0;
    p = "";
  }
  if (p !== page) view = -1;
  page = p;
  main.className = "";
  main.innerHTML = p
    ? '<div class="bar"><h2>' +
      icon(menu[p]) +
      "　" +
      p +
      "</h2>" +
      btn(icon("x"), "show()") +
      "</div><section>" +
      screens[p]() +
      "</section>"
    : "";
  main.scrollTop = 0;
  hud();
  save();
}
function refresh() {
  let t = main.scrollTop;
  show(page);
  main.scrollTop = t;
}
