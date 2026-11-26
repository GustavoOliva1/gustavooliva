// =====================================================================
//  DADOS DO SITE — é aqui que você edita publicações, apresentações,
//  disciplinas e auxílios. O index.html monta as listas sozinho.
//
//  REGRAS (são só estas):
//  • Cada item fica entre chaves { }, seguido de vírgula.
//  • Textos ficam entre aspas retas: "assim".
//  • Texto igual nos dois idiomas:      onde: "Philosophia, 53(5)"
//  • Texto diferente em PT e EN:        onde: { pt: "Português", en: "English" }
//  • A ordem não importa: o site ordena por ano, do mais recente
//    para o mais antigo. Pode colar o item novo em qualquer lugar.
//  • Campos opcionais (coautores, link) podem ser simplesmente omitidos.
//  • Em "ano", as palavras "atual", "em curso" e "no prelo" viram
//    "present", "ongoing" e "forthcoming" na versão em inglês.
//  • Linhas que começam com // são comentários: o site as ignora.
// =====================================================================


// Data mostrada no rodapé
const ATUALIZACAO = { pt: "novembro de 2026", en: "November 2026" };


// ---------------------------------------------------------------------
//  PUBLICAÇÕES
//  tipo: "artigo", "capitulo" ou "livro" (livro organizado)
//
//  Modelo para copiar:
//  {
//    tipo: "artigo",
//    ano: 2027,
//    titulo: "Título do artigo",
//    onde: "Nome do Periódico, 12(3), 1–20.",
//    coautores: ["Nome Sobrenome"],
//    link: "https://philpapers.org/rec/XXXXX",
//  },
// ---------------------------------------------------------------------
const PUBLICACOES = [
  {
    tipo: "artigo",
    ano: 2026,
    titulo: "Gītā-Inspired Panentheistic Cosmopsychism and Atheist Cosmopsychism",
    onde: "Philosophia, 53(5), 2063–2075.",
    link: "https://philpapers.org/rec/OLIGPC",
  },
  {
    tipo: "artigo",
    ano: 2025,
    titulo: "Sobre as noções morais de agregação e distribuição",
    onde: "Revista Opinião Filosófica, 16, 1–14.",
    coautores: ["Thadeu Weber"],
    link: "https://philpapers.org/rec/OLIOTM-2",
  },
  {
    tipo: "artigo",
    ano: 2023,
    titulo: "Pode uma crença imoral ser epistemicamente racional?",
    onde: "Revista Opinião Filosófica, 14(2), 1–15.",
    link: "https://philpapers.org/rec/OLIPUC",
  },
  {
    tipo: "artigo",
    ano: 2021,
    titulo: "Justificadores fora da cabeça: internismo epistêmico e a tese da mente estendida",
    onde: "Intuitio, 14(1).",
    link: "https://philpapers.org/rec/DEOJFD",
  },
  {
    tipo: "artigo",
    ano: 2019,
    titulo: "Reconstrução normativa vs. procedimentalismo: a crítica de Axel Honneth ao liberalismo procedimental",
    onde: "Kínesis, 11(28), 114–132.",
    coautores: ["Thadeu Weber"],
    link: "https://philpapers.org/rec/WEBRNV",
  },
  {
    tipo: "capitulo",
    ano: 2021,
    titulo: "Risco: modal ou probabilístico?",
    onde: "XXI Semana Acadêmica do PPG em Filosofia da PUCRS, vol. II. Editora Fundação Fênix, 125–140.",
    link: "https://philpapers.org/rec/DEORMO",
  },
  {
    tipo: "capitulo",
    ano: 2020,
    titulo: "Entre razões e emoções, qual é a saída? Como entender os casos de dumbfounding moral",
    onde: "XX Semana Acadêmica do PPG em Filosofia da PUCRS, vol. 4. Editora Fundação Fênix, 137–148.",
    link: "https://philpapers.org/rec/DEOWTC",
  },
  {
    tipo: "capitulo",
    ano: 2019,
    titulo: "Contratualismo ex post e ex ante: como evitar a agregação",
    onde: "XIX Semana Acadêmica do PPG em Filosofia da PUCRS, vol. 1. Editora Fundação Fênix, 131–139.",
    link: "https://philpapers.org/rec/DEOCEP",
  },
  {
    tipo: "livro",
    ano: 2020,
    titulo: "XX Semana Acadêmica do PPG em Filosofia da PUCRS, vol. 4",
    onde: "Editora Fundação Fênix, 336 p.",
    coautores: ["Daniel Santos", "Eduardo Alves"],
    link: "https://philpapers.org/rec/DEOXSA",
  },
];


// ---------------------------------------------------------------------
//  APRESENTAÇÕES
//
//  Modelo para copiar:
//  {
//    ano: 2027,
//    titulo: "Título da apresentação",
//    onde: { pt: "Nome do evento, Cidade", en: "Event name, City" },
//    coautores: ["Nome Sobrenome"],
//  },
// ---------------------------------------------------------------------
const APRESENTACOES = [
  {
    ano: 2025,
    titulo: "Patient preference predictors and the rationality of belief",
    onde: { pt: "Simpósio Principia, UFSC", en: "Principia Symposium, UFSC" },
    coautores: ["Marco Antonio Oliveira de Azevedo"],
  },
  {
    ano: 2024,
    titulo: "Crença, credence e justificação moral",
    onde: { pt: "Seminário Discente do PPG em Filosofia, UNISINOS", en: "Graduate Student Seminar in Philosophy, UNISINOS" },
  },
  {
    ano: 2023,
    titulo: "Justifying Risk Imposition as a Nonconsequentialist",
    onde: "VII Brazilian Society for Analytic Philosophy Conference, Rio de Janeiro",
  },
  {
    ano: 2023,
    titulo: "Inteligência Artificial, opacidade e justificação",
    onde: { pt: "Seminário Discente do PPG em Filosofia, UNISINOS", en: "Graduate Student Seminar in Philosophy, UNISINOS" },
  },
  {
    ano: 2022,
    titulo: "On the non-aggregative moral justification of aggregative principles",
    onde: { pt: "Encontro Nacional da ANPOF, Goiânia", en: "ANPOF National Meeting, Goiânia" },
  },
  {
    ano: 2022,
    titulo: "O contratualismo rawlsiano é realmente averso ao risco?",
    onde: "Semana Acadêmica do PPG em Filosofia, PUCRS",
  },
  {
    ano: 2020,
    titulo: "O argumento do desempate reconsiderado",
    onde: { pt: "VI Congresso da Sociedade Brasileira de Filosofia Analítica, Porto Alegre", en: "VI Conference of the Brazilian Society for Analytic Philosophy, Porto Alegre" },
  },
];


// ---------------------------------------------------------------------
//  ENSINO
//
//  Modelo para copiar:
//  {
//    ano: "2027 – atual",
//    titulo: { pt: "Nome da disciplina", en: "Course name" },
//    onde: { pt: "UCS — Graduação em Filosofia", en: "UCS — BA in Philosophy" },
//  },
// ---------------------------------------------------------------------
const ENSINO = [
  {
    ano: "2026 – atual",
    titulo: { pt: "Ética · Filosofia da Mente", en: "Ethics · Philosophy of Mind" },
    onde: { pt: "UCS — Graduação em Filosofia", en: "UCS — BA in Philosophy" },
  },
  {
    ano: "2026 – atual",
    titulo: { pt: "Filosofia Contemporânea", en: "Contemporary Philosophy" },
    onde: { pt: "UCS — Graduação em Psicologia", en: "UCS — BA in Psychology" },
  },
  {
    ano: "2026 – atual",
    titulo: { pt: "Ética e Epistemologia", en: "Ethics and Epistemology" },
    onde: { pt: "UCS — Programa de Pós-Graduação em Filosofia", en: "UCS — Graduate Program in Philosophy" },
  },
  {
    ano: 2025,
    titulo: { pt: "Ética e Justiça Socioambiental na Era Digital", en: "Ethics and Socio-environmental Justice in the Digital Age" },
    onde: { pt: "UNISINOS — Especialização em Educação e Inteligência Artificial", en: "UNISINOS — Graduate certificate in Education and Artificial Intelligence" },
  },
  {
    ano: 2025,
    titulo: { pt: "Bioética Digital", en: "Digital Bioethics" },
    onde: { pt: "UNISINOS — MBA em Gestão de Saúde e Bem-Estar nas Organizações", en: "UNISINOS — MBA in Health and Well-Being Management in Organizations" },
  },
];


// ---------------------------------------------------------------------
//  AUXÍLIOS E BOLSAS
//
//  Modelo para copiar:
//  {
//    ano: "2027 – 2028",
//    titulo: "Nome do auxílio",
//    onde: "Agência financiadora",
//  },
// ---------------------------------------------------------------------
const AUXILIOS = [
  {
    ano: "2024 – 2025",
    titulo: "God and Consciousness in Indian Traditions Paper Incubator Grant",
    onde: "John Templeton Foundation",
  },
  {
    ano: 2023,
    titulo: "LATAM Bridges in the Epistemology of Religion Grant",
    onde: "John Templeton Foundation",
  },
  {
    ano: "2022 – 2026",
    titulo: { pt: "Bolsa integral de doutorado", en: "Full doctoral scholarship" },
    onde: "CAPES",
  },
  {
    ano: "2020 – 2022",
    titulo: { pt: "Bolsa integral de mestrado", en: "Full master's scholarship" },
    onde: "CNPq",
  },
];
