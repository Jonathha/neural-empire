function works() {
  s.layout ??= Array(8).fill(0);
  return (
    '<h2>Planta do estúdio</h2><p>Oito módulos em duas fileiras, da janela até a entrada. Estações aceleram pesquisas. Cada rack adiciona 32 GPUs e cada lounge melhora a recuperação da equipe.</p><div class="floor">' +
    s.layout
      .map((n, i) =>
        sel(
          "slot" + i,
          "Módulo " + (i + 1),
          ["Estação · $6 mil", "Rack · $576 mil", "Lounge · $12 mil", "Vazio"],
          n,
        ),
      )
      .join("") +
    "</div><p>Somente módulos alterados são cobrados. Desmontagens sem reembolso.</p>" +
    go("Construir", "construct()")
  );
}
function construct() {
  let layout = s.layout.map((n, i) => v("slot" + i)),
    cost = sum(
      layout.map((n, i) =>
        s.layout[i] === n ? 0 : [6000, 576000, 12000, 0][n],
      ),
    );
  if (!pay(cost)) return;
  s.gpus +=
    32 *
    (layout.filter((n) => n === 1).length -
      s.layout.filter((n) => n === 1).length);
  s.layout = layout;
  build();
  show();
  toast("Obras concluídas • " + money(cost));
}
function infra() {
  return (
    "<h2>" +
    fans(s.gpus) +
    " GPUs • " +
    (s.load ? Math.round(s.load * 100) : 0) +
    "% da capacidade de serviço</h2>" +
    pct(s.load * 100) +
    "<p>O treinamento reserva 72% do cluster. Filas reduzem a reputação e a retenção.</p>" +
    [16, 128, 1024]
      .map((n) =>
        line(
          n +
            " GPUs • " +
            (s.day > 730 ? "Blackwell" : s.day > 180 ? "H100" : "A100"),
          btn(
            "Comprar " + money(n * 18000),
            "if(pay(" + n * 18000 + ")){s.gpus+=" + n + ";refresh()}",
          ),
        ),
      )
      .join("") +
    "<h3>Regiões de atendimento</h3>" +
    [s.city, "Virgínia", "Paris", "Tóquio", "Mumbai"]
      .map((c, i) =>
        line(
          esc(c),
          s.sites.includes(c)
            ? "Ativa"
            : btn("Expandir $2 mi", "region(" + i + ")"),
        ),
      )
      .join("")
  );
}
function region(i) {
  if (pay(2e6)) {
    s.sites.push([s.city, "Virgínia", "Paris", "Tóquio", "Mumbai"][i]);
    refresh();
  }
}
