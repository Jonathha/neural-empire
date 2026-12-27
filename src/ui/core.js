const $ = (q) => document.querySelector(q),
  main = $("main"),
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  icon = (x) => '<i data-lucide="' + x + '"></i>',
  btn = (t, f, c = "") =>
    '<button class="' + c + '" onclick="' + f + '">' + t + "</button>",
  go = (t, f) => btn(t, f, "go"),
  line = (a, b) => '<div class="line"><div>' + a + "</div>" + b + "</div>",
  stat = (a, b) => "<div><small>" + a + "</small><b>" + b + "</b></div>",
  input = (k, l, v, type = "text", min = 1, max = 1e6) =>
    "<label>" +
    l +
    '<input required id="' +
    k +
    '" type="' +
    type +
    '" value="' +
    esc(v) +
    '" maxlength="48" min="' +
    min +
    '" max="' +
    max +
    '"></label>',
  num = (k, l, v, a, b) => input(k, l, v, "number", a, b),
  sel = (k, l, arr, i = 0) =>
    "<label>" +
    l +
    '<select id="' +
    k +
    '">' +
    arr
      .map(
        (v, j) =>
          '<option value="' +
          j +
          '" ' +
          (i === j ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join("") +
    "</select></label>",
  val = (k) => $("#" + k).value.trim(),
  v = (k) => +val(k),
  pct = (n) => '<progress value="' + n + '" max="100"></progress>',
  link = (p) => "show('" + p + "')";
const menu = {
  Estúdio: "focus",
  Obras: "hammer",
  Laboratório: "flask-conical",
  Pesquisa: "network",
  Equipe: "users",
  Infra: "server",
  Capital: "landmark",
  Arena: "trophy",
  Internet: "globe",
  Caixa: "mail",
  Sistema: "settings",
};
let drafts = ["", ""],
  timer,
  audioCtx,
  muted = false,
  storage = "neural-empire-v1",
  filter = "",
  candidate,
  view = -1;
function tone(f) {
  if (muted) return;
  try {
    audioCtx ??= new AudioContext();
    let o = audioCtx.createOscillator(),
      g = audioCtx.createGain();
    o.frequency.value = f;
    o.connect(g);
    g.connect(audioCtx.destination);
    g.gain.setValueAtTime(0.05, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
    o.start();
    o.stop(audioCtx.currentTime + 0.18);
  } catch {}
}
document.addEventListener("click", (e) => {
  if (e.target.closest("button")) tone(415);
});
function toast(t) {
  $("output").textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => ($("output").textContent = ""), 3100);
}
function save() {
  if (s)
    try {
      localStorage.setItem(storage, JSON.stringify(s));
    } catch {
      toast("Sem espaço local. Exporte a partida.");
    }
}
function pay(n) {
  if (s.cash < n && s.mode !== 3) {
    toast("Caixa insuficiente");
    return false;
  }
  s.cash -= n;
  return true;
}
