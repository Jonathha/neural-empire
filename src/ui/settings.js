function settings() {
  return (
    '<p>Arraste para girar. Use pinça ou roda para aproximar. Shift + arrastar desloca a câmera. Estúdio retorna à posição inicial. Os menus pausam a partida.</p><div class="row">' +
    btn("Tela cheia", "full()") +
    btn(muted ? "Ativar som" : "Silenciar", "muted=!muted;refresh()") +
    btn("Exportar partida", "backup()") +
    btn("Importar", "restore()") +
    btn("Nova empresa", "welcome()") +
    "</div><p>Simulação local. Projetos, publicações, resultados e investimentos são fictícios. Uma nova empresa substitui o salvamento automático.</p>"
  );
}
function full() {
  if (document.fullscreenElement) document.exitFullscreen();
  else
    document.documentElement
      .requestFullscreen?.()
      .catch(() => toast("Tela cheia indisponível"));
}
function backup() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(s)], { type: "application/json" }),
  );
  a.download = "NeuralEmpire.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function restore() {
  let f = document.createElement("input");
  f.type = "file";
  f.accept = ".json";
  f.onchange = async () => {
    try {
      let data = JSON.parse(await f.files[0].text());
      if (
        !Array.isArray(data.team) ||
        !data.team.length ||
        !data.team.every(
          (p) => Number.isInteger(p.skill) && Number.isInteger(p.role),
        ) ||
        !Array.isArray(data.models) ||
        !data.models.every(
          (m) => Number.isFinite(m.score) && m.scores.every(Number.isFinite),
        ) ||
        !Array.isArray(data.tech) ||
        !data.stakes.every(Number.isFinite) ||
        !Number.isFinite(data.day) ||
        !Number.isFinite(data.gpus) ||
        !Number.isFinite(data.rep) ||
        !Number.isFinite(data.load || 0) ||
        !Number.isFinite(data.share) ||
        !data.deals.every(Number.isFinite) ||
        !data.followers.every(Number.isFinite) ||
        !data.log.every(Number.isFinite) ||
        !data.team?.length ||
        !Array.isArray(data.posts) ||
        !Array.isArray(data.rivals) ||
        typeof data.cash !== "number"
      )
        throw Error();
      s = data;
      reset();
    } catch {
      toast("Partida inválida");
    }
  };
  f.click();
}
