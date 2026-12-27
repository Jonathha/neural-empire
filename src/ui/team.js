function staff() {
  candidate ??= person(s.next);
  return (
    "<h3>" +
    s.team.length +
    " funcionários • " +
    esc(s.city) +
    "</h3>" +
    line(
      stat(
        "Candidato • " + roles[candidate.role],
        esc(candidate.name) + " · " + candidate.skill + "/100",
      ),
      btn("Contratar " + money(candidate.skill * 170) + "/mês", "hire()") +
        btn("Próximo", "candidate=person(++s.next);refresh()"),
    ) +
    s.team
      .map((p, i) =>
        line(
          stat(
            roles[p.role] + " • habilidade " + p.skill,
            esc(p.name) + " • motivação " + p.mood,
          ),
          btn("Perfil", "profile(" + i + ")") +
            btn(
              "Bônus $5 mil",
              "if(pay(5000)){s.team[" + i + "].mood=100;refresh()}",
            ),
        ),
      )
      .join("")
  );
}
function hire() {
  s.team.push(candidate);
  s.next++;
  candidate = null;
  build();
  refresh();
}
function profile(i) {
  filter = s.team[i].name;
  net = -1;
  show("Internet");
}
