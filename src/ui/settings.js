function settings() {
  return (
    '<p>Arraste para girar. Use pinça ou roda para aproximar. Shift + arrastar desloca a câmera. Estúdio retorna à posição inicial. Os menus pausam a partida.</p><div class="row">' +
    btn(muted ? "Ativar som" : "Silenciar", "muted=!muted;refresh()") +
    btn("Exportar partida", "backup()") +
    btn("Importar", "restore()") +
    btn("Nova empresa", "welcome(true)") +
    "</div><p>Simulação local. Projetos, publicações, resultados e investimentos são fictícios. Uma nova empresa substitui o salvamento automático.</p>"
  );
}
function syncFullscreen() {
  if (document.body.classList.contains("home") !== (page === "Fundação"))
    dirty = true;
  const active = document.fullscreenElement || document.webkitFullscreenElement;
  const enabled =
    document.fullscreenEnabled ?? document.webkitFullscreenEnabled;
  $("#fullscreen").hidden =
    !!active || (!!page && page !== "Fundação") || !enabled;
  document.body.classList.toggle("home", page === "Fundação");
  document.body.classList.toggle("panel", !!page && page !== "Fundação");
}
document.addEventListener("fullscreenchange", syncFullscreen);
document.addEventListener("webkitfullscreenchange", syncFullscreen);
async function full() {
  const root = document.documentElement;
  try {
    await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    syncFullscreen();
  } catch {
    toast("Tela cheia indisponível neste navegador.");
  }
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
      s = migrate(data);
      reset();
    } catch {
      toast("Partida inválida");
    }
  };
  f.click();
}
