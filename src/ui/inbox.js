function inbox() {
  return (
    "<h3>Mensagens e eventos</h3>" +
    s.messages.map((t) => line(esc(t), "")).join("") +
    "<h3>Contato direto</h3>" +
    s.team
      .slice(0, 12)
      .map((p, i) => line(esc(p.name), contact(i)))
      .join("")
  );
}
function questionFor(i) {
  return [
    "Como está a pesquisa?",
    "Como está o cluster?",
    "Como está o treino?",
    "Quantos usuários temos?",
  ][s.team[i].role];
}
function contact(i) {
  return btn(questionFor(i), "dm(" + i + ")");
}
function dm(i) {
  const p = s.team[i];
  const answer = [
    s.research
      ? "Pesquisamos " + tech[s.research.i] + "."
      : "Nenhuma pesquisa em curso. Projetos concluídos: " +
        s.tech.length +
        ".",
    fans(s.gpus) + " GPUs e " + Math.round((s.load || 0) * 100) + "% de carga.",
    s.job
      ? updates()[0][1]
      : s.models.length
        ? "O último treino concluído foi o de " + s.models[0].name + "."
        : "Ainda não iniciamos o primeiro treino.",
    s.models.some((m) => m.live)
      ? fans(sum(s.models.map((m) => m.users))) + " usuários."
      : "Ainda não lançamos nenhum produto.",
  ][p.role];
  s.messages.unshift(p.name + " • " + questionFor(i) + " — " + answer);
  s.messages.length = Math.min(80, s.messages.length);
  show("Caixa");
}
