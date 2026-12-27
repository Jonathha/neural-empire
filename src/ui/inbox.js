function inbox() {
  return (
    "<h3>Mensagens e eventos</h3>" +
    s.messages.map((t) => line(esc(t), "")).join("") +
    "<h3>Contato direto</h3>" +
    s.team
      .slice(0, 12)
      .map((p, i) => line(esc(p.name), btn("Enviar mensagem", "dm(" + i + ")")))
      .join("")
  );
}
function dm(i) {
  let t = prompt("Mensagem privada");
  if (t) {
    let p = s.team[i];
    s.messages.unshift(
      p.name +
        " • " +
        [
          "Nossa prioridade é a próxima pesquisa.",
          "Carga do serviço em " + Math.round((s.load || 0) * 100) + "%.",
          "Vamos revisar a próxima base de treino.",
          "Estamos com " + fans(s.users) + " usuários.",
        ][p.role],
      "Você → " + p.name + " • " + t,
    );
    refresh();
  }
}
