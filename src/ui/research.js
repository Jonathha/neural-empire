function research() {
  return (
    "<p>Pesquisas elevam o potencial dos próximos modelos. Um projeto por vez.</p>" +
    tech
      .map((t, i) =>
        line(
          stat(
            t,
            [
              "Menos processamento",
              "4× menos parâmetros ativos",
              "Treino mais curto",
              "Até 2 milhões de tokens",
              "Produtos multimodais",
              "Mais capacidade de serviço",
              "Produtos autônomos",
              "55% mais processamento",
            ][i],
          ),
          has(i)
            ? "<strong>Concluída</strong>"
            : s.research
              ? s.research.i === i
                ? s.research.left + " dias"
                : "—"
              : btn(
                  money((i + 1) * 150000) + " • iniciar",
                  "invest(" + i + ")",
                ),
        ),
      )
      .join("")
  );
}
function invest(i) {
  if (pay((i + 1) * 150000)) {
    s.research = { i, left: Math.ceil((35 + i * 9) / (1 + power(0) / 8)) };
    speed = 1;
    show();
  }
}
