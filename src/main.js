const screens = {
  Obras: works,
  Laboratório: lab,
  Pesquisa: research,
  Equipe: staff,
  Infra: infra,
  Capital: capital,
  Arena: arena,
  Internet: internet,
  Caixa: inbox,
  Sistema: settings,
};
try {
  s = JSON.parse(localStorage.getItem(storage));
} catch {}
build();
onresize();
draw(0);
if (s) show();
else welcome();
onkeydown = (e) => {
  if (e.key === "Escape" && s) show();
};
setInterval(() => {
  if (!s || !speed || page || document.hidden) return;
  for (let i = 0; i < speed && speed; i++) tick();
  hud();
  save();
}, 1100);
