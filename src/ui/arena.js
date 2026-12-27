function arena() {
  return (
    "<p>Classificação da partida • índices simulados, calendário aproximado.</p>" +
    [
      ...s.rivals,
      ...s.models
        .filter((m) => m.live)
        .map((m) => ({ ...m, a: s.name, own: true })),
    ]
      .sort((a, b) => b.score - a.score)
      .map((m, i) =>
        line(
          '<span class="' +
            (m.own ? "green" : "") +
            '">#' +
            (i + 1) +
            "　" +
            esc(m.a) +
            " / " +
            esc(m.name) +
            "</span>",
          '<b class="num">' + m.score.toFixed(2) + "</b>",
        ),
      )
      .join("")
  );
}
