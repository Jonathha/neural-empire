function config() {
  return estimate({
    name: val("model"),
    arch: $("#arch").selectedOptions[0].textContent,
    size: v("size"),
    data: v("data"),
    ctx: v("ctx"),
    clean: v("clean"),
    focus: v("focus"),
    mix: [0, 1, 2, 3].map((i) => v("mix" + i)),
    done: 0,
  });
}
function preview() {
  let c = config();
  $("#preview").textContent =
    c.active +
    "B ativos • " +
    c.days +
    " dias • dados " +
    money(c.fee) +
    " • GPUs " +
    money((c.days * s.gpus * 1400) / 30);
}
function train() {
  let c = config();
  if (!c.name || s.models.some((m) => m.name === c.name))
    return toast("Escolha um nome novo");
  if (pay(c.fee)) {
    s.job = c;
    speed = 1;
    show();
  }
}
function lab() {
  let j = s.job;
  let a = j
    ? "<h2>" +
      esc(j.name) +
      "</h2><p>" +
      ["Pré-treino", "Ajuste supervisionado", "Pós-treino", "Avaliação"][
        Math.min(3, Math.floor((j.done / j.days) * 4))
      ] +
      " • " +
      j.done +
      " / " +
      j.days +
      " dias • loss " +
      (4 * Math.exp((-3 * j.done) / j.days) + 0.76).toFixed(3) +
      "</p>" +
      pct((100 * j.done) / j.days) +
      btn(
        j.paused ? "Retomar" : "Pausar",
        "s.job.paused=!s.job.paused;refresh()",
      ) +
      btn("Cancelar treino", "s.job=null;refresh()")
    : '<form oninput="preview()" onsubmit="event.preventDefault();train()"><h2>Novo treinamento</h2><div class="grid">' +
      input(
        "model",
        "Família / versão",
        "Orion " + (s.models.length + 1) + ".0",
      ) +
      sel("arch", "Arquitetura", has(1) ? ["Densa", "MoE"] : ["Densa"]) +
      num("size", "Parâmetros · bilhões", 32, 1, 5000) +
      num("data", "Tokens · trilhões", 4, 1, 500) +
      num("ctx", "Contexto · mil", 32, 4, has(3) ? 2048 : 128) +
      num("clean", "Curadoria dos dados %", 85, 1, 100) +
      sel("focus", "Especialização", [...tests, "Generalista"], 4) +
      '<button class="go">Iniciar treinamento →</button></div><details><summary>Composição do dataset • pesos relativos</summary><div class="grid">' +
      ["Código", "Livros", "Matemática", "Diálogos"]
        .map((t, i) => num("mix" + i, t, 25, 1, 100))
        .join("") +
      '</div></details><p id="preview"></p></form>';
  if (!j)
    setTimeout(() => {
      if ($("#preview")) preview();
    }, 0);
  return (
    a +
    s.models
      .map(
        (m, i) =>
          line(
            stat(
              esc(m.name),
              m.live ? fans(m.users) + " usuários" : "Pronto para avaliação",
            ),
            btn(
              view === i ? "Fechar" : m.live ? "Gerenciar" : "Avaliar",
              "view=" + (view === i ? -1 : i) + ";refresh()",
            ),
          ) +
          (view === i
            ? '<div class="grid">' +
              tests
                .map(
                  (t, k) => stat(t, m.scores[k].toFixed(1)) + pct(m.scores[k]),
                )
                .join("") +
              '</div><form onsubmit="event.preventDefault();release(' +
              i +
              ')"><div class="grid">' +
              num("price", "Assinatura US$", m.price, 0, 999) +
              num("limit", "Mensagens / dia", m.limit, 1, 5000) +
              num("api", "API US$ / milhão", m.api, 0, 100) +
              sel("open", "Pesos", ["Fechados", "Abertos"], +!!m.open) +
              sel(
                "product",
                "Produto",
                ["Chat", "API", "Editor", "Agente", "Multimodal"].filter(
                  (_, i) => i < 3 || has(i === 3 ? 6 : 4),
                ),
                m.productIndex || 0,
              ) +
              '<button class="go">' +
              (m.live ? "Atualizar" : "Lançar") +
              "</button></div></form>"
            : ""),
      )
      .join("")
  );
}
function release(i) {
  let m = s.models[i];
  Object.assign(m, {
    price: v("price"),
    limit: v("limit"),
    api: v("api"),
    open: v("open"),
    productIndex: v("product"),
    product: $("#product").selectedOptions[0].textContent,
  });
  if (!m.live) launch(m);
  else
    post(
      0,
      s.name,
      m.name +
        " • novo plano de " +
        money(m.price) +
        " com " +
        m.limit +
        " mensagens/dia.",
      1,
    );
  show();
}
