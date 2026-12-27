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
  s = migrate(JSON.parse(localStorage.getItem(storage)));
} catch {}
build();
onresize();
if (s) show();
else welcome();
draw(0);
onkeydown = (e) => {
  if (e.key === "Escape" && s) show();
  else if (e.key === "Escape" && page === "Fundação") welcome();
};
setInterval(() => {
  if (!s || !speed || page || document.hidden) return;
  for (let i = 0; i < speed && speed; i++) tick();
  hud(true);
  save();
}, 1100);
