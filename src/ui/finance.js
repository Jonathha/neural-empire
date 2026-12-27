function capital() {
  let high = Math.max(1, ...s.log);
  return (
    '<div class="grid">' +
    stat("Caixa da empresa", money(s.cash)) +
    stat("Carteira pessoal", money(s.private)) +
    stat("Receita + aportes / mês", money(s.revenue)) +
    stat("Custos / mês", money(s.cost)) +
    stat("Participação própria", s.share.toFixed(2) + "%") +
    stat("Reputação", Math.round(s.rep) + "/100") +
    "</div>" +
    btn("Aportar $100 mil", "transfer(100000)") +
    btn("Retirar $100 mil", "transfer(-100000)") +
    '<h3>Histórico mensal de caixa</h3><div class="chart">' +
    (s.log
      .map(
        (n) =>
          '<i title="' +
          money(n) +
          '" style="height:' +
          clamp((n / high) * 100) +
          '%"></i>',
      )
      .join("") || "Primeiro registro em 30 dias") +
    "</div><h3>Rodada privada</h3><p>O percentual é aplicado sobre sua participação atual.</p>" +
    s.deals
      .map((n, i) =>
        n
          ? line(
              stat(
                ["Atlas", "Microsoft", "Horizonte", "Pacific"][i],
                money(n * 1e6) + " por " + s.stakes[i] + "%",
              ),
              btn("Contraproposta", "counter(" + i + ")") +
                go("Aceitar", "accept(" + i + ")"),
            )
          : "",
      )
      .join("") +
    "<h3>Subsidiárias • receita de $250 mil/mês cada</h3>" +
    ["Cloud", "Silicon", "Energy"]
      .map((n, i) =>
        line(
          esc(s.name) + " " + n,
          s.subs.includes(i)
            ? "Ativa"
            : btn(
                "Fundar $25 mi",
                "if(pay(25e6)){s.subs.push(" + i + ");refresh()}",
              ),
        ),
      )
      .join("")
  );
}
function transfer(n) {
  if (s.private < n || (n < 0 && s.cash < -n))
    return toast("Saldo insuficiente");
  s.private -= n;
  s.cash += n;
  refresh();
}
function counter(i) {
  if (s.stakes[i] <= 3) return toast("Limite da negociação");
  if (Math.random() < 0.32) {
    s.deals[i] = 0;
    toast("O investidor retirou a oferta.");
  } else {
    s.stakes[i]--;
    s.deals[i] = Math.round(s.deals[i] * 0.97);
  }
  refresh();
}
function accept(i) {
  s.cash += s.deals[i] * 1e6;
  s.deals[i] = 0;
  s.share *= 1 - s.stakes[i] / 100;
  refresh();
}
