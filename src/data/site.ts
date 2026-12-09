// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Consultório Nutricionista Izabel Campos"): endereço (sala 203, Centro de Esteio), telefone,
//   horários, acessibilidade, formas de pagamento, nota 5,0 (27 avaliações), depoimentos, o logo e a foto dela no
//   consultório (foto de Fernanda Fernandes, Fotógrafa de Família).
// - Instagram @nutri.izabelcampos: bio ("Nutri Materno Infantil, Clínica & Esportiva · Mamãe da Lívia ·
//   Emagrecimento sem neuras"), WhatsApp e Threads.
// - Identidade visual: o logo (monograma "IC" em verde-oliva com a balança e o bastão em rosé).

const googleProfile =
  "https://www.google.com/maps/place/Consult%C3%B3rio+Nutricionista+Izabel+Campos/@-29.8480732,-51.1750573,17z/data=!4m6!3m5!1s0x95196f0055f21a51:0x51a274bbb211c376!8m2!3d-29.8480732!4d-51.1750573!16s%2Fg%2F11wn7m69p5";

export const site = {
  name: "Izabel Campos",
  shortName: "Nutri Iza",
  role: "Nutricionista",
  fullRole: "Nutricionista materno-infantil, clínica e esportiva",
  city: "Esteio",
  state: "RS",
  region: "Esteio · Centro",
  neighborhood: "Centro",
  // TODO: confirmar o número do CRN com a profissional (fica de fora do site enquanto vazio).
  crn: "",
  credentials:
    "Nutricionista · Nutrição Materno-Infantil, Clínica e Esportiva · Emagrecimento sem neuras",
  phoneDisplay: "(51) 99231-7889",
  phoneLink: "5551992317889",
  telLink: "tel:+5551992317889",
  email: "",
  instagram: "https://www.instagram.com/nutri.izabelcampos/",
  youtube: "",
  tiktok: "",
  threads: "https://www.threads.com/@nutri.izabelcampos",
  facebook: "",
  doctoralia: "",
  googleReview: "",
  hours: [{ days: "Segunda a sábado", time: "9h às 18h" }],
  hoursSchema: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 27,
  },
  geo: {
    latitude: -29.8480732,
    longitude: -51.1750573,
  },
  streetAddress: "Av. Pres. Vargas, 1922 · Sala 203",
  postalCode: "93260-001",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.8480732,-51.1750573&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Esteio | Izabel Campos · Materno-Infantil, Clínica e Esportiva",
    description:
      "Nutricionista em Esteio/RS. Izabel Campos: nutrição materno-infantil, clínica e esportiva e emagrecimento sem neuras, com plano adaptado à sua rotina e acompanhamento próximo. Consultório no Centro de Esteio.",
    url: "https://studiotche.github.io/nutricionista-izabel-campos/",
    // Imagem de compartilhamento própria: o fundo do hero é largo e cortaria mal nas prévias de link.
    ogImage: "/assets/images/og-izabel-campos.webp",
  },
  hero: {
    eyebrow: "Materno-infantil, clínica e esportiva · Centro de Esteio",
    title: "Nutricionista em Esteio, Izabel Campos",
    titleHighlight: "Izabel Campos",
    floatingKicker: "Emagrecimento",
    floatingTitle: "sem neuras.",
    description:
      "Bora cuidar de você? Um plano alimentar prático, sem restrições exageradas e adaptado à sua rotina, para emagrecer, ganhar saúde e performance ou cuidar da alimentação na gestação e na infância.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Iza!",
    title: "Nutrir com amor e empatia",
    titleHighlight: "amor e empatia",
    paragraphs: [
      "Sou Izabel Campos, nutricionista com atuação materno-infantil, clínica e esportiva. Minha missão é nutrir com amor e empatia a vida de cada paciente.",
      "Acredito em um emagrecimento sem neuras: um plano prático, sem restrições exageradas, montado a partir da sua rotina e das suas preferências, com um olhar para os seus hábitos e acompanhamento próximo em todo o processo.",
      "Sou mãe da Lívia e sei, na prática, o quanto a alimentação faz diferença em cada fase da vida. Atendo no meu consultório no Centro de Esteio, com hora marcada pelo WhatsApp.",
    ],
    monogram: "IC",
    monogramCaption: "nutrir com amor e empatia",
  },
  trust: [
    "Materno-infantil, clínica e esportiva",
    "Emagrecimento sem neuras",
    "Nota 5,0 em 27 avaliações no Google",
  ],
  // Textos alternativos das quatro imagens que mudam por cliente.
  alts: {
    hero: "Nutricionista Izabel Campos, de jaleco branco, sorrindo apoiada na bancada do consultório",
    about: "Nutricionista Izabel Campos, de jaleco branco, sorrindo e segurando um adipômetro digital",
    consultorio: "Nutricionista Izabel Campos, de camisa rosa, segurando duas metades de laranja, uma em frente ao olho",
    atendimento:
      "Nutricionista Izabel Campos sorrindo, de jaleco branco e camisa rosa, em frente ao logo no consultório",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-izabel-campos.svg",
    logoWhite: "/assets/images/logo-nutricionista-izabel-campos-branco.svg",
    hero: "/assets/images/hero-izabel-campos.webp",
    heroMobile: "/assets/images/hero-mobile-izabel-campos.webp",
    about: "/assets/images/sobre-izabel-campos.webp",
    processBg: "/assets/images/fundo-folhas-izabel-campos.webp",
    favicon: "/assets/images/favicon-izabel-campos.webp",
    consultorio: "/assets/images/laranjas-izabel-campos.webp",
    atendimento: "/assets/images/jaleco-izabel-campos.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento sem Neuras",
    text: "Dieta prática e sem restrições exageradas, montada com o que você gosta de comer, para perder peso e ganhar qualidade de vida de forma leve.",
  },
  {
    number: "02",
    icon: "/assets/images/pessoas.svg",
    title: "Nutrição Materno-Infantil",
    text: "Cuidado com a alimentação na gestação, no pós-parto e na infância, para a mãe e para o bebê crescerem com saúde.",
  },
  {
    number: "03",
    icon: "/assets/images/corrida.svg",
    title: "Nutrição Clínica e Esportiva",
    text: "Plano adaptado à sua rotina, aos seus treinos e à sua saúde, para mais disposição, performance e bem-estar.",
  },
] as const;

export const pillars = [
  {
    title: "Acolhimento e escuta",
    text: "Uma consulta completa e versátil, com um olhar para a sua rotina, os seus hábitos e o seu objetivo.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Plano adaptado à sua rotina",
    text: "Dieta fácil de seguir, com as suas preferências alimentares e sugestões extras para variar no dia a dia.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Acompanhamento próximo",
    text: "Acompanhamento semanal e orientações claras, cuidando de todo o processo até virar hábito.",
    icon: "/assets/images/pagina.svg",
  },
] as const;

// Avaliações reais do perfil da Izabel no Google (nota 5,0 · 27 avaliações).
// Textos dos pacientes, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Aracéli Cristina Gomes Guasina",
    text: "Profissional super competente e confiável! Já tentei várias dietas, sem sucesso, como cetogênica, low carb, detox, vegetariana e outras, e fiz tratamento em clínica de emagrecimento super conhecida. Hoje me sinto muito à vontade e estou vendo os resultados positivos. Obrigada por ter cruzado o meu caminho, Nutri Izabel!",
    profile: site.googleProfile,
  },
  {
    name: "Silvia Peruzzo",
    text: "Ótima! Um ótimo acolhimento, dieta fácil de seguir, acompanhamento semanal muito bom. Clareza nas orientações, nos deixando tranquilos para seguir.",
    profile: site.googleProfile,
  },
  {
    name: "William Alves",
    text: "Excelente profissional! Atenciosa, atualizada e com um plano alimentar totalmente adaptado à minha rotina e aos meus objetivos. Já senti diferença na disposição e nos treinos. Super recomendo!",
    profile: site.googleProfile,
  },
  {
    name: "Daniel Borba",
    text: "Estou muito satisfeito com o meu processo de perda de peso. A Izabel é uma profissional que sabe e se preocupa com seus pacientes, perguntando e se dedicando a eles. Só tenho a agradecer pelo apoio que recebo dela.",
    profile: site.googleProfile,
  },
  {
    name: "Teresinha Arrue",
    text: "Muito boa! A Izabel tem um olhar para a nossa rotina e vai adaptando da melhor forma possível, sempre com sugestões extras, cuidando de todo o processo!",
    profile: site.googleProfile,
  },
  {
    name: "Rafaela Bonini",
    text: "Emagrecimento e saúde sem neura e com muito acolhimento. Recomendo muito, a condução da consulta é muito versátil!",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Esteio",
    address: "Av. Pres. Vargas, 1922 · Sala 203",
    district: "Centro · Esteio/RS · CEP 93260-001",
    note: "Entrada e estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da Av. Pres. Vargas, 1922, sala 203, no Centro de Esteio/RS. O prédio tem entrada e estacionamento com acessibilidade para cadeira de rodas.",
  ],
  [
    "Quais são os dias e horários?",
    "De segunda a sábado, das 9h às 18h, sempre com hora marcada.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} ou na DM do Instagram e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "Vou precisar cortar tudo o que gosto?",
    "Não. O emagrecimento é sem neuras: o plano é montado com as suas preferências alimentares, sem restrições exageradas, e vai sendo adaptado à sua rotina.",
  ],
  [
    "Atende gestantes e crianças?",
    "Sim. A nutrição materno-infantil é uma das áreas de atuação da Izabel, com acompanhamento na gestação, no pós-parto e na infância.",
  ],
  [
    "Quais são as formas de pagamento?",
    "No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação. Os valores da consulta e do acompanhamento são informados pelo WhatsApp.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Izabel! Gostaria de mais informações para agendar uma consulta.")}`;
