let s = null,
  speed = 0,
  page = "",
  net = -1,
  account = 0;
const origins = [
    "Independente",
    "Startup",
    "Pesquisa",
    "Empresário",
    "Fundo próprio",
    "Corporação",
    "Personalizado",
  ],
  funds = [2, 25, 50, 100, 350, 1000, 500],
  roles = ["Pesquisa", "Engenharia", "Dados", "Marketing"],
  tech = [
    "Atenção eficiente",
    "MoE",
    "Destilação",
    "Contexto longo",
    "Multimodalidade",
    "Quantização",
    "Agentes",
    "Chips próprios",
  ],
  channels = [
    "Twitter",
    "Reddit",
    "YouTube",
    "GitHub",
    "Hugging Face",
    "Discord",
    "Hacker News",
    "LinkedIn",
    "Product Hunt",
    "Notícias",
    "Design Arena",
    "Arena",
  ],
  tests = ["HumanEval", "MMLU", "GSM8K", "Raciocínio"],
  names =
    "Lia Nunes|Caio Sá|Aisha Lima|Ken Ito|Davi Reis|Júlia Alves|Ian Luz|Luana Kim|Pedro Vaz|Maya Fox|João Costa|Ravi Dias".split(
      "|",
    );
const historyAI = [
  [0, "OpenAI", "ChatGPT", 38],
  [4, "OpenAI", "GPT-4", 57],
  [5, "Anthropic", "Claude", 48],
  [8, "Meta", "Llama 2", 47],
  [10, "Mistral", "Mistral 7B", 46],
  [11, "xAI", "Grok 1", 51],
  [12, "Google", "Gemini 1.0", 57],
  [15, "Google", "Gemini 1.5 Pro", 63],
  [16, "Anthropic", "Claude 3 Opus", 66],
  [17, "Meta", "Llama 3", 60],
  [18, "OpenAI", "GPT-4o", 68],
  [19, "Anthropic", "Claude 3.5 Sonnet", 71],
  [22, "OpenAI", "o1", 75],
  [25, "DeepSeek", "V3", 72],
  [26, "DeepSeek", "R1", 77],
  [28, "Google", "Gemini 2.5 Pro", 79],
  [29, "OpenAI", "o3", 80],
  [30, "Anthropic", "Claude 4", 81],
  [32, "xAI", "Grok 4", 82],
  [33, "OpenAI", "GPT-5", 83],
  [34, "Anthropic", "Sonnet 4.5", 84],
  [36, "Google", "Gemini 3", 86],
  [37, "DeepSeek", "V3.2", 84],
  [45, "DeepSeek", "V4 Pro", 87],
  [46, "Google", "Gemini 4 Argon", 90],
  [46, "OpenAI", "GPT-6 Astra", 91],
  [48, "xAI", "Grok 4.7", 90],
  [49, "OpenAI", "GPT-6.3 Astra", 94],
  [49, "Anthropic", "Claude Opus 5.6", 95],
  [49, "Anthropic", "Sonnet 5.6", 92],
  [49, "DeepSeek", "V4.1 Flash", 89],
  [49, "Google", "Gemini Helium", 91],
];
const pick = (a) => a[Math.floor(Math.random() * a.length)],
  sum = (a) => a.reduce((v, n) => v + n, 0),
  clamp = (v, max = 100) => Math.max(0, Math.min(v, max)),
  today = (day = s.day) => new Date(Date.UTC(2022, 10, 30 + day)),
  date = (d) => today(d).toLocaleDateString("pt-BR", { timeZone: "UTC" }),
  money = (n) =>
    "$" +
    new Intl.NumberFormat("pt-BR", {
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(n),
  fans = (n) => Math.round(n).toLocaleString("pt-BR");
function person(i) {
  return {
    name: names[i % 12] + (i >= 12 ? " " + Math.floor(i / 12) : ""),
    role: i % 4,
    skill: 55 + Math.floor(Math.random() * 45),
    mood: 85,
  };
}
function start(name, owner, o, mode, custom, city) {
  let count = [2, 7, 14, 21, 56, 88, 8][o];
  s = {
    identityVersion: 2,
    name,
    owner,
    city,
    mode,
    o,
    day: mode === 2 ? 1490 : 0,
    cash: (o === 6 ? custom : funds[o]) * 1e6,
    private: 1e6,
    share: 100,
    gpus: [32, 128, 256, 512, 2048, 4096, 1024][o],
    team: Array.from({ length: count }, (_, i) => person(i)),
    next: count,
    tech: [],
    models: [],
    posts: [],
    followers: [32, 0],
    rep: 48,
    users: 0,
    revenue: 0,
    cost: 0,
    log: [],
    deals: [300, 2000, 150, 800],
    stakes: [12, 24, 5, 15],
    sites: [city],
    subs: [],
    messages: [
      "Diretoria • A equipe está pronta para iniciar o primeiro treinamento.",
    ],
    archive: [],
    rivals: [],
    paid: 0,
  };
  market();
  post(
    9,
    "Radar IA",
    s.day
      ? "A disputa pelo topo continua. Confira o ranking."
      : "OpenAI apresenta o ChatGPT. Você usaria um chatbot no trabalho?",
  );
  post(
    1,
    "r/MachineLearning",
    "Quais laboratórios estão contratando em " + city + "?",
  );
  s.messages.push(
    "Capital • Quatro propostas de investimento disponíveis para análise.",
  );
}

// Retire the prefilled identities in v1 saves, including cached feed entries.
function migrate(data) {
  if (!data || data.identityVersion) return data;
  const replacements = [];
  if (data.owner === "Jonatha") replacements.push([data.owner, "Direção"]);
  if (data.name === "Guarly AI") replacements.push([data.name, "Nexus AI"]);
  data.identityVersion = 2;
  return JSON.parse(JSON.stringify(data), (_, value) => {
    if (typeof value !== "string") return value;
    for (const [from, to] of replacements) value = value.replaceAll(from, to);
    return value;
  });
}
