function internet() {
  let a = account ? s.name : s.owner;
  channels[0] = s.day < 236 ? "Twitter" : "X";
  let list = s.posts
    .concat(s.archive)
    .map((p, i) => ({ ...p, i }))
    .filter(
      (p) =>
        (net === -1 || p.n === net) &&
        (p.a + " " + p.body).toLowerCase().includes(filter.toLowerCase()),
    );
  let staffer = s.team.find((p) => p.name === filter);
  let bio = staffer
    ? line(
        stat(esc(staffer.name), roles[staffer.role] + " • " + esc(s.name)),
        btn("Mensagem", "dm(" + s.team.indexOf(staffer) + ")"),
      ) +
      "<p>" +
      esc((staffer.bio ??= employeeLine(staffer))) +
      "</p>"
    : "";
  return (
    '<div class="feed" style="--accent:' +
    (["#70cfff", "#ff945b", "#ff8686", "#c1a8ff", "#ffd871", "#a7b0ff"][net] ||
      "#baf573") +
    '"><div class="rail">' +
    ["Todas", ...channels]
      .map((n, i) =>
        btn(
          n,
          "net=" + (i - 1) + ";filter=" + "''" + ";refresh()",
          net === i - 1 ? "active" : "",
        ),
      )
      .join("") +
    '</div><div style="min-width:0">' +
    bio +
    '<div class="row">' +
    [s.owner, s.name]
      .map((n, i) =>
        btn(
          esc(n) + " · " + fans(s.followers[i]),
          "account=" + i + ";refresh()",
          i === account ? "active" : "",
        ),
      )
      .join("") +
    "</div><p>Publicando como " +
    esc(a) +
    " • " +
    fans(s.followers[account]) +
    ' seguidores</p><form onsubmit="event.preventDefault();publish()"><textarea maxlength="800" required id="body" oninput="drafts[account]=this.value" placeholder="O que está acontecendo?">' +
    esc(drafts[account]) +
    '</textarea><div class="row">' +
    sel("attach", "Anexar", [
      "Sem anexo",
      ...s.models.map((m) => esc(m.name)),
    ]) +
    '<button class="go">Publicar em ' +
    channels[Math.max(0, net)] +
    '</button></div></form><form class="row" onsubmit="event.preventDefault();filter=val(\'search\');refresh()"><input id="search" placeholder="Buscar autor ou assunto" value="' +
    esc(filter) +
    '"><button>Buscar</button></form>' +
    (list
      .slice(0, 75)
      .map(
        (p) =>
          '<article class="post"><span class="avatar">' +
          esc(p.a[0]) +
          "</span><b>" +
          esc(p.a) +
          "</b><small>" +
          channels[p.n] +
          "　" +
          date(p.d) +
          "</small><p>" +
          esc(p.body) +
          "</p>" +
          btn(
            (p.n === 1 ? "▲ " : "♡ ") + fans(p.likes),
            "vote(" + p.i + ")",
            p.voted ? "active" : "",
          ) +
          btn("Responder", "reply(" + p.i + ")") +
          p.comments
            .map((c) => "<blockquote>" + esc(c) + "</blockquote>")
            .join("") +
          "</article>",
      )
      .join("") || "<p>Nenhuma publicação encontrada.</p>") +
    "</div></div>"
  );
}
function publish() {
  if (!val("body")) return;
  let m = s.models[v("attach") - 1];
  post(
    Math.max(0, net),
    account ? s.name : s.owner,
    val("body") +
      (m ? "\n" + m.name + " • " + m.score.toFixed(1) + " pontos" : ""),
    account,
  );
  drafts[account] = "";
  filter = "";
  refresh();
}
function item(i) {
  return s.posts.concat(s.archive)[i];
}
function vote(i) {
  let p = item(i);
  p.voted = !p.voted;
  p.likes += p.voted ? 1 : -1;
  refresh();
}
function reply(i) {
  let r = prompt("Resposta como " + (account ? s.name : s.owner));
  if (r?.trim()) {
    item(i).comments.push(
      (account ? s.name : s.owner) + " • " + r.slice(0, 500),
    );
    refresh();
  }
}
