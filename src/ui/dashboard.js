function welcome(setup = false) {
  speed = 0;
  page = "Fundação";
  $("nav").innerHTML = $("header").innerHTML = $("aside").innerHTML = "";
  syncFullscreen();
  main.className = setup ? "start" : "title";
  if (!setup) {
    main.innerHTML =
      '<div class="brand"><svg viewBox="0 0 60 40" fill="none" stroke="currentColor" stroke-width="5"><path d="M4 36V16L16 4l28 32 12-12V4M16 36V20l14 16M44 4v16L30 4"/></svg> Simulador de IA</div>' +
      "<h1>NEURAL<br><em>EMPIRE</em></h1>" +
      go(icon("play") + "Nova partida" + icon("arrow-right"), "welcome(true)") +
      btn(icon("folder-open") + "Importar partida", "restore()");
    lucide.createIcons();
    return;
  }
  main.innerHTML =
    '<section><h2>Nova empresa</h2><form onsubmit="event.preventDefault();found()"><div class="grid">' +
    input("company", "Empresa", "Nexus AI") +
    input("city", "Sede", "São Paulo") +
    sel("mode", "Campanha", [
      "Histórica · 2022",
      "Alternativa · 2022",
      "Atualidade · 2026",
      "Sandbox",
    ]) +
    sel(
      "origin",
      "Origem do capital",
      origins.map(
        (a, i) => a + (i === 6 ? "" : " · US" + money(funds[i] * 1e6)),
      ),
      4,
    ) +
    '</div><div hidden id="custom">' +
    num("initial", "US$ milhões", 500, 1, 100000) +
    '</div><p id="desc"></p><button class="wide go">Fundar empresa　→</button></form>' +
    btn("Voltar", s ? "show()" : "welcome()") +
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
  if (!val("company") || !val("city")) return;
  start(
    val("company"),
    "Direção",
    v("origin"),
    v("mode"),
    v("initial"),
    val("city"),
  );
  reset();
}
function reset() {
  speed = 0;
  view = -1;
  candidate = null;
  account = 0;
  net = -1;
  filter = "";
  build();
  show();
}
function hud(tickOnly = false) {
  let j = s.job;
  const metrics =
    stat("NE / " + esc(s.city.slice(0, 12)), esc(s.name.slice(0, 16))) +
    stat("Caixa US$", money(s.cash)) +
    '<div class="optional">' +
    stat("Saldo / mês", money(s.revenue - s.cost)) +
    "</div>" +
    stat("Usuários", fans(s.users)) +
    stat("GPUs", fans(s.gpus)) +
    stat(page || !speed ? "Pausado" : speed + "×", date());
  if (tickOnly) {
    $(".metrics").innerHTML = metrics;
  } else {
    $("header").innerHTML =
      '<div class="metrics">' +
      metrics +
      '</div><div class="row">' +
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
  }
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
  if (tickOnly) return;
  $("nav").innerHTML = Object.entries(menu)
    .map(([p, i]) =>
      btn(icon(i) + p, link(p), p === (page || "Estúdio") ? "active" : ""),
    )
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
    dirty = true;
    zoom = 1;
    angle = 0.62;
    pan = tilt = 0;
    p = "";
  }
  if (p !== page) {
    view = -1;
    $("output").textContent = "";
    if (page === "Internet") filter = "";
  }
  page = p;
  syncFullscreen();
  main.className = "";
  main.innerHTML = p
    ? '<div class="bar"><h2>' +
      icon(menu[p]) +
      p +
      "</h2>" +
      '<button aria-label="Fechar" onclick="show()">' +
      icon("x") +
      "</button>" +
      "</div><section>" +
      screens[p]() +
      "</section>"
    : "";
  main.scrollTop = 0;
  if (p === "Internet") {
    const rail = $(".rail");
    rail.scrollLeft =
      rail.querySelector(".active").offsetLeft - rail.offsetLeft;
  }
  hud();
  save();
}
function refresh() {
  let t = main.scrollTop;
  show(page);
  main.scrollTop = t;
}
