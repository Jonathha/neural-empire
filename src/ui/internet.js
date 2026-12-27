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
        contact(s.team.indexOf(staffer)),
      ) +
      "<p>" +
      esc(employeeLine(staffer)) +
      "</p>"
    : "";
  return (
    '<div class="feed" style="--accent:' +
    (["#70cfff", "#ff945b", "#ff8686", "#c1a8ff", "#ffd871", "#a7b0ff"][net] ||
      "#57efcf") +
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
    "</div>" +
    (staffer
      ? btn("Voltar ao feed", "filter='';refresh()")
      : '<div class="composer">' +
        sel(
          "update",
          "Comunicado de " + esc(a),
          updates().map(([label]) => label),
        ) +
        '<p id="copy">' +
        esc(updates()[0][1]) +
        "</p>" +
        go(
          icon("send") + "Publicar em " + channels[Math.max(0, net)],
          "publish()",
        ) +
        "</div>") +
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
          (p.id < 0 && !p.answered
            ? btn("Responder", "chooseReply(" + p.i + ")") +
              '<div id="reply' +
              p.i +
              '"></div>'
            : "") +
          p.comments
            .map((c) => "<blockquote>" + esc(c) + "</blockquote>")
            .join("") +
          "</article>",
      )
      .join("") || "<p>Nenhuma publicação encontrada.</p>") +
    "</div></div>"
  );
}
main.addEventListener("change", (e) => {
  if (e.target.id === "update")
    $("#copy").textContent = updates()[v("update")][1];
});
function publish() {
  const body = updates()[v("update")]?.[1];
  if (!body) return;
  net = Math.max(0, net);
  if (
    s.posts.some(
      (p) =>
        p.n === net && p.id === account && p.body === body && p.d === s.day,
    )
  )
    return toast("Comunicado já publicado hoje.");
  post(net, account ? s.name : s.owner, body, account);
  filter = "";
  refresh();
  toast("Publicado em " + channels[net]);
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
function replyText(p) {
  if (/contratando/i.test(p.body))
    return (
      "Nossa equipe em " +
      s.city +
      " tem " +
      s.team.length +
      " pessoas. Estamos avaliando candidatos."
    );
  const model = s.models.find((m) => m.live && p.body.includes(m.name));
  if (model) {
    if (/peso|quantiza|localmente/i.test(p.body))
      return model.open
        ? "Os pesos de " + model.name + " estão abertos."
        : "Ainda não liberamos os pesos de " + model.name + ".";
    if (/fila|limite/i.test(p.body))
      return (
        "O limite atual é de " +
        model.limit +
        " mensagens por dia. A carga do serviço está em " +
        Math.round((s.load || 0) * 100) +
        "%."
      );
    return (
      "Nos nossos testes, " +
      model.name +
      " alcançou " +
      model.score.toFixed(1) +
      " pontos de média."
    );
  }
  if (s.job) return updates()[0][1];
  if (!s.models.length)
    return "Estamos acompanhando o mercado enquanto preparamos nosso primeiro modelo.";
  return (
    "Estamos acompanhando a discussão. Nosso último modelo treinado foi " +
    s.models[0].name +
    "."
  );
}
function chooseReply(i) {
  const box = $("#reply" + i);
  box.innerHTML = box.innerHTML
    ? ""
    : '<div class="composer"><p>' +
      esc(replyText(item(i))) +
      "</p>" +
      go("Enviar resposta", "reply(" + i + ")") +
      "</div>";
}
function reply(i) {
  const p = item(i);
  if (p.answered || p.id >= 0) return;
  const body = replyText(p);
  p.comments.push((account ? s.name : s.owner) + " • " + body);
  p.answered = true;
  refresh();
}
