// Textos da home v3 nos 3 idiomas (PT, EN, ES). Tradução editorial, revisada à mão.
// Regra da casa: nenhum travessão. Números: sufixos e separadores por idioma.
import type { Locale } from "../i18n/utils";

type Num = { conta: string; pre?: string; suf?: string; txt: string };
type Pill = { b: string; span: string; num?: Num };

export type HomeV3 = {
  numLocale: string;
  nav: { brand: string; main: string; journey: string; territories: string; cases: string; ideas: string; mentoring: string; talks: string; contact: string; cta: string; menuOpen: string; menuClose: string; mentoringTalks: string; articles: string; lang: string; toLight: string; toDark: string; themeLabel: string };
  hero: { eb: string; h1a: string; h1em: string; sub: string; subB: string; subC: string; cta1: string; cta2: string; alt: string };
  num: { h2: string; items: { v: Num; l: string }[]; marq: string[] };
  traj: { h2: string; anos: string[]; caps: { h3: string; p: string }[]; alts: string[] };
  terr: { h2: string; p: string; items: { w: string; d: string }[] };
  cases: {
    wolf: { p: string; pills: Pill[]; link: string };
    tik: { nome: string; p: string; pills: Pill[]; mega: Num; leg: string };
    fut: { p: string; pills: Pill[]; link: string };
    pro: { p: string; pills: Pill[]; link: string; anel: string };
    vel: { etq: string; p: string; pills: Pill[]; link: string; marcaAlt: string; anel: string; frentes: string[] };
  };
  tese: { t: string; fecho: string };
  portas: { h2: string; mentoria: { h3: string; l: string; li: string[]; btn: string; alt: string; etq: string }; palestras: { h3: string; l: string; li: string[]; btn: string; alt: string; etq: string } };
  ideias: { h2: string; prev: string; next: string; fim: string; seguir: string; todos: string };
  social: { h2: string; p: string; deps: { q: string; nome: string; cargo: string }[]; eventos: { leg: string; alt: string }[] };
  contato: { h2: string; lead: string; escrever: string; whats: string; sending: string; sendingNote: string; sent: string; fail: string; stickerAlt: string };
  rodape: { cidade: string; topo: string; navegar: string; sobre: string };
};

const pt: HomeV3 = {
  numLocale: "pt-BR",
  nav: { brand: "Ibson Junior, início", main: "Principal", journey: "Trajetória", territories: "Territórios", cases: "Cases", ideas: "Ideias", mentoring: "Mentoria", talks: "Palestras", contact: "Contato", cta: "Vamos conversar", menuOpen: "Abrir menu", menuClose: "Fechar menu", mentoringTalks: "Mentoria e palestras", articles: "Artigos", lang: "Idioma", toLight: "Ativar tema claro", toDark: "Ativar tema escuro", themeLabel: "Aparência" },
  hero: { eb: "Conselheiro consultivo · Executivo · Mentor · Palestrante", h1a: "Quando tudo acelera, clareza vira", h1em: "responsabilidade.", sub: "Dezoito anos transformando", subB: "audiência em decisão", subC: ": da cultura ao digital, do digital à sala do conselho.", cta1: "Conhecer a trajetória", cta2: "Convidar para uma conversa", alt: "Ibson Junior, de terno e camisa pretos, olhando para a câmera" },
  num: {
    h2: "Resultado que dá para auditar.",
    items: [
      { v: { conta: "125", suf: " bi+", txt: "125 bi+" }, l: "de impressões e alcance em 18 anos (audiências gerenciadas, não seguidores próprios)" },
      { v: { conta: "1", pre: "+", suf: " bi", txt: "+1 bi" }, l: "de sessões em 2022 só no Bolavip Brasil" },
      { v: { conta: "2", txt: "2" }, l: "operações digitais construídas e vendidas, que alcançaram mais de 120 milhões de pessoas" },
      { v: { conta: "18", suf: " anos", txt: "18 anos" }, l: "de cultura, comunidade, conteúdo e audiência" },
    ],
    marq: ["Cultura", "Audiência", "Liderança", "Decisão", "Reputação"],
  },
  traj: {
    h2: "Dezoito anos. Cinco territórios. Um critério.",
    anos: ["2008", "2017", "2021", "Hoje", "Agora"],
    caps: [
      { h3: "Cultura · ProliferArte", p: "Uma comunidade para fazer a arte circular além dos espaços tradicionais. O primeiro laboratório sobre audiência, pertencimento e impacto." },
      { h3: "Audiência · WolfLife e Futmarketing", p: "Comunidades digitais com alcance nacional e uma operação de mídia esportiva construída do zero. As duas, vendidas." },
      { h3: "Liderança · Futbol Sites", p: "Head of Digital Product e depois Diretor de Conteúdo no Brasil, à frente de uma operação de grande escala por três mudanças de controle." },
      { h3: "Decisão · Conselho e advisory", p: "Conselheiro consultivo e executivo independente. O repertório de quem construiu vira critério para quem precisa decidir." },
      { h3: "Reputação · Vellonor", p: "A construção de um novo negócio de reputação. Conteúdo, método e presença editorial contínua transformados em plataforma." },
    ],
    alts: ["Capa da revista ProliferArte, edição Retrato", "Ibson Junior sentado, de terno cinza", "Ibson Junior de terno preto e gravata verde, sentado em poltrona de couro", "Ibson Junior no palco do Board Academy", "Marca da Vellonor em dourado num painel preto fosco, com luz quente de galeria"],
  },
  terr: {
    h2: "Onde eu sei o caminho porque já andei nele.",
    p: "Audiência não se sustenta pelo volume, e sim pelo critério. Cada território alimentou o seguinte.",
    items: [
      { w: "Cultura", d: "Comunidade, pertencimento e arte em circulação desde 2008." },
      { w: "Audiência", d: "Distribuição, formato e leitura de comportamento em escala de bilhões." },
      { w: "Liderança", d: "Times grandes, processos que escalam e gente que cresce junto." },
      { w: "Decisão", d: "Governança, conselho e critério quando a pressão chega." },
      { w: "Reputação", d: "Ecossistema de reputação construído por meio de conteúdo, método e presença editorial contínua." },
    ],
  },
  cases: {
    wolf: {
      p: "Pessoas se conectam primeiro por interesse, linguagem e pertencimento. Dessa leitura nasceu um ecossistema de comunidades com alcance nacional, fundado por Ibson e vendido em 2025.",
      pills: [
        { b: "+15 Bi", span: "impressões", num: { conta: "15", pre: "+", suf: " Bi", txt: "+15 Bi" } },
        { b: "+160 Mi", span: "seguidores na rede", num: { conta: "160", pre: "+", suf: " Mi", txt: "+160 Mi" } },
        { b: "785 Mi", span: "alcance por mês", num: { conta: "785", suf: " Mi", txt: "785 Mi" } },
        { b: "2025", span: "venda da operação" },
      ],
      link: "Ver a WolfLife",
    },
    tik: {
      nome: "TikTok no Brasil",
      p: "Em uma das entregas de maior escala, a WolfLife apoiou o crescimento do TikTok no Brasil com distribuição massiva em comunidades no Facebook.",
      pills: [{ b: "Escala nacional", span: "reconhecimento de marca" }, { b: "Comunidades", span: "como canal de distribuição" }],
      mega: { conta: "9", suf: " bi+", txt: "9 bi+" },
      leg: "visualizações geradas",
    },
    fut: {
      p: "Cofundador, CEO e CSO. Da construção à venda de uma operação brasileira de mídia esportiva digital, noticiada pelo Yahoo Finance. A origem de um ciclo de nove anos.",
      pills: [{ b: "CEO e CSO", span: "cofundador da operação" }, { b: "+1 bi", span: "sessões em 2022 só no Bolavip Brasil", num: { conta: "1", pre: "+", suf: " bi", txt: "+1 bi" } }],
      link: "Ver a notícia no Yahoo Finance",
    },
    pro: {
      p: "Antes de algoritmo e economia da atenção virarem termos comuns, uma pergunta: como fazer a arte circular para além dos espaços tradicionais? Desde 2008, a comunidade responde.",
      pills: [
        { b: "1,5 mi+", span: "de seguidores", num: { conta: "1.5", suf: " mi+", txt: "1,5 mi+" } },
        { b: "10 bi+", span: "de alcance em 18 anos", num: { conta: "10", suf: " bi+", txt: "10 bi+" } },
      ],
      link: "Conhecer a ProliferArte",
      anel: "ARTE EM CIRCULAÇÃO · DESDE 2008 · COMUNIDADE · CULTURA · AUDIÊNCIA · ",
    },
    vel: {
      etq: "EM OPERAÇÃO · AGORA",
      p: "Ecossistema de reputação que une conteúdo, experiência, dados e inteligência artificial para elevar trajetórias e multiplicar oportunidades. Conecta método, plataforma proprietária, mídia própria, leitura diária de mercado, revista por convite e network qualificado em torno de um só ativo: a reputação que abre as salas certas.",
      pills: [{ b: "5 frentes integradas", span: "Authority, Notícias, Radar, Review e Network" }, { b: "IA com direção humana", span: "método, dados, mídia trilíngue e relacionamento" }],
      link: "CONHECER A VELLONOR",
      marcaAlt: "Página de notícias do portal Vellonor",
      anel: "AUTHORITY · NOTÍCIAS · RADAR · REVIEW · NETWORK · REPUTAÇÃO · ",
      frentes: ["Authority", "Notícias", "Radar", "Review", "Network"],
    },
  },
  tese: { t: "Estratégia começa quando a pressão chega. Em um mundo que produz mais conteúdo do que capacidade de interpretação, o diferencial não está em aparecer mais. Está em decidir melhor.", fecho: "A velocidade pode abrir caminhos. Mas é o critério que define se eles levam a algum lugar." },
  portas: {
    h2: "Duas portas. Um mesmo critério.",
    mentoria: { h3: "Mentoria executiva", l: "Transformar repertório em direção: posicionamento, narrativa e próximos movimentos com clareza.", li: ["Marca pessoal e posicionamento", "Comunicação executiva", "Governança pessoal"], btn: "Começar pelo diagnóstico", alt: "Ibson Junior de blazer marrom e braços cruzados", etq: "Para quem decide" },
    palestras: { h3: "Palestras", l: "Provocar clareza onde o ruído virou rotina. Para empresas, lideranças e eventos.", li: ["Critério sob pressão", "IA com o humano no volante", "Cultura é o que se tolera"], btn: "Convidar para palestra", alt: "Ibson Junior de terno azul-marinho e camisa branca", etq: "Para quem precisa ouvir" },
  },
  ideias: { h2: "O que estou pensando agora.", prev: "Anterior", next: "Próximo", fim: "Acompanhe as ideias enquanto ainda estão quentes.", seguir: "Seguir no LinkedIn", todos: "Ver todos os artigos" },
  social: {
    h2: "O que fica depois da reunião.",
    p: "Conselhos, palcos e encontros em que o repertório vira conversa. As recomendações do LinkedIn, na íntegra e no idioma original, vêm logo abaixo.",
    deps: [
      { q: "Liderança que inspira foco nas equipes. Combina diálogo e criação de ambiente de alta performance. Essência de pioneiro que constrói, consolida e segue adiante.", nome: "Marcos Ortiz", cargo: "Mentor de liderança · Conselheiro · Governança" },
      { q: "À medida que o negócio evoluiu, o Ibson também evoluiu e continuou crescendo como líder, com foco em iniciativas estratégicas de longo prazo em vez de táticas de curto prazo.", nome: "Jordan Gnat", cargo: "CEO, executivo e conselheiro" },
      { q: "O verdadeiro legado de um líder não está apenas nos negócios que ajudou a crescer, mas também nas pessoas que preparou para continuar crescendo.", nome: "Ricardo A. Sonnervig", cargo: "Executivo sênior · Board Academy" },
    ],
    eventos: [
      { leg: "Board Academy", alt: "Ibson Junior no Board Academy" },
      { leg: "Encontro de conselheiros", alt: "Ibson Junior com conselheiros no Board Academy" },
      { leg: "Lançamento do livro", alt: "Ibson Junior no lançamento do livro Conselho Diário" },
      { leg: "Turma de conselho", alt: "Turma do programa de conselho do Board Academy" },
    ],
  },
  contato: { h2: "Vamos conversar.", lead: "Palestras, mentorias, conselho, entrevistas ou projetos editoriais. Se a conversa fizer sentido, retorno com contexto e próximos passos.", escrever: "Escrever agora", whats: "WhatsApp", sending: "Enviando...", sendingNote: "Enviando sua mensagem...", sent: "Enviado ✓", fail: "Não consegui enviar agora. Escreva direto para", stickerAlt: "" },
  rodape: { cidade: "Porto Alegre · Brasil e online", topo: "Voltar ao topo ↑", navegar: "Navegar", sobre: "Sobre mim" },
};

const en: HomeV3 = {
  numLocale: "en-US",
  nav: { brand: "Ibson Junior, home", main: "Main", journey: "Journey", territories: "Territories", cases: "Cases", ideas: "Ideas", mentoring: "Mentoring", talks: "Talks", contact: "Contact", cta: "Let's talk", menuOpen: "Open menu", menuClose: "Close menu", mentoringTalks: "Mentoring and talks", articles: "Articles", lang: "Language", toLight: "Switch to light theme", toDark: "Switch to dark theme", themeLabel: "Appearance" },
  hero: { eb: "Advisory board member · Executive · Mentor · Speaker", h1a: "When everything speeds up, clarity becomes", h1em: "responsibility.", sub: "Eighteen years turning", subB: "audience into decision", subC: ": from culture to digital, from digital to the boardroom.", cta1: "See the journey", cta2: "Start a conversation", alt: "Ibson Junior in a black suit and shirt, looking at the camera" },
  num: {
    h2: "Results you can audit.",
    items: [
      { v: { conta: "125", suf: "B+", txt: "125B+" }, l: "impressions and reach over 18 years (managed audiences, not his own followers)" },
      { v: { conta: "1", pre: "+", suf: "B", txt: "+1B" }, l: "sessions in 2022 on Bolavip Brasil alone" },
      { v: { conta: "2", txt: "2" }, l: "digital operations built and sold, which reached more than 120 million people" },
      { v: { conta: "18", suf: " years", txt: "18 years" }, l: "of culture, community, content and audience" },
    ],
    marq: ["Culture", "Audience", "Leadership", "Decision", "Reputation"],
  },
  traj: {
    h2: "Eighteen years. Five territories. One way of judging.",
    anos: ["2008", "2017", "2021", "Today", "Now"],
    caps: [
      { h3: "Culture · ProliferArte", p: "A community built to get art circulating beyond traditional spaces. The first lab on audience, belonging and impact." },
      { h3: "Audience · WolfLife and Futmarketing", p: "Digital communities with national reach and a sports media operation built from scratch. Both were sold." },
      { h3: "Leadership · Futbol Sites", p: "Head of Digital Product, then Director of Content in Brazil, leading a large-scale operation through three changes of control." },
      { h3: "Decision · Boards and advisory", p: "Advisory board member and independent executive. What I learned building companies becomes judgment for those who have to decide." },
      { h3: "Reputation · Vellonor", p: "Building a new reputation business. Content, method, and consistent editorial presence turned into a platform." },
    ],
    alts: ["Cover of ProliferArte magazine, Portrait issue", "Ibson Junior seated, in a gray suit", "Ibson Junior in a black suit and green tie, seated in a leather armchair", "Ibson Junior on stage at Board Academy", "Vellonor logo in gold on a matte black panel, in warm gallery light"],
  },
  terr: {
    h2: "Where I know the way because I have walked it.",
    p: "Audience is not sustained by volume, but by judgment. Each territory fed the next one.",
    items: [
      { w: "Culture", d: "Community, belonging and art in circulation since 2008." },
      { w: "Audience", d: "Distribution, format and reading of behavior at a scale of billions." },
      { w: "Leadership", d: "Large teams, processes that scale and people who grow together." },
      { w: "Decision", d: "Governance, boards and judgment when the pressure arrives." },
      { w: "Reputation", d: "A reputation ecosystem built through content, method, and consistent editorial presence." },
    ],
  },
  cases: {
    wolf: {
      p: "People connect first through interest, language and belonging. That insight gave rise to an ecosystem of communities with national reach, founded by Ibson and sold in 2025.",
      pills: [
        { b: "+15B", span: "impressions", num: { conta: "15", pre: "+", suf: "B", txt: "+15B" } },
        { b: "+160M", span: "followers on the network", num: { conta: "160", pre: "+", suf: "M", txt: "+160M" } },
        { b: "785M", span: "reach per month", num: { conta: "785", suf: "M", txt: "785M" } },
        { b: "2025", span: "sale of the operation" },
      ],
      link: "Visit WolfLife",
    },
    tik: {
      nome: "TikTok in Brazil",
      p: "In one of its largest projects, WolfLife supported TikTok's growth in Brazil with massive distribution across Facebook communities.",
      pills: [{ b: "National scale", span: "brand awareness" }, { b: "Communities", span: "as a distribution channel" }],
      mega: { conta: "9", suf: "B+", txt: "9B+" },
      leg: "views generated",
    },
    fut: {
      p: "Co-founder, CEO and CSO. From building to selling a Brazilian digital sports media operation, covered by Yahoo Finance. The start of a nine-year cycle.",
      pills: [{ b: "CEO and CSO", span: "co-founder of the operation" }, { b: "+1B", span: "sessions in 2022 on Bolavip Brasil alone", num: { conta: "1", pre: "+", suf: "B", txt: "+1B" } }],
      link: "Read the story on Yahoo Finance",
    },
    pro: {
      p: "Before algorithms and the attention economy became everyday words, there was a question: how do you get art to circulate beyond traditional spaces? Since 2008, the community has been answering it.",
      pills: [
        { b: "1.5M+", span: "followers", num: { conta: "1.5", suf: "M+", txt: "1.5M+" } },
        { b: "10B+", span: "reach over 18 years", num: { conta: "10", suf: "B+", txt: "10B+" } },
      ],
      link: "Discover ProliferArte",
      anel: "ART IN CIRCULATION · SINCE 2008 · COMMUNITY · CULTURE · AUDIENCE · ",
    },
    vel: {
      etq: "LIVE NOW · CURRENT",
      p: "A reputation ecosystem uniting content, experience, data, and artificial intelligence to elevate trajectories and multiply opportunities. It connects method, proprietary platform, owned media, daily market intelligence, an invitation-only magazine, and a curated network around a single asset: the reputation that opens the right rooms.",
      pills: [{ b: "5 integrated fronts", span: "Authority, News, Radar, Review, and Network" }, { b: "Human-led AI", span: "method, data, trilingual media, and relationships" }],
      link: "EXPLORE VELLONOR",
      marcaAlt: "News page of the Vellonor portal",
      anel: "AUTHORITY · NEWS · RADAR · REVIEW · NETWORK · REPUTATION · ",
      frentes: ["Authority", "News", "Radar", "Review", "Network"],
    },
  },
  tese: { t: "Strategy begins when the pressure arrives. In a world that produces more content than it can interpret, the edge is not in showing up more. It is in deciding better.", fecho: "Speed can open paths. But judgment is what decides whether they lead anywhere." },
  portas: {
    h2: "Two doors. The same judgment.",
    mentoria: { h3: "Executive mentoring", l: "Turning experience into direction: positioning, narrative and next moves made with clarity.", li: ["Personal brand and positioning", "Executive communication", "Personal governance"], btn: "Start with a diagnosis", alt: "Ibson Junior in a brown blazer with his arms crossed", etq: "For those who decide" },
    palestras: { h3: "Talks", l: "Bringing clarity where noise has become routine. For companies, leadership teams and events.", li: ["Judgment under pressure", "AI with humans at the wheel", "Culture is what you tolerate"], btn: "Invite me to speak", alt: "Ibson Junior in a navy suit and white shirt", etq: "For those who need to hear it" },
  },
  ideias: { h2: "What I am thinking about now.", prev: "Previous", next: "Next", fim: "Follow the ideas while they are still fresh.", seguir: "Follow on LinkedIn", todos: "See all articles" },
  social: {
    h2: "What stays after the meeting.",
    p: "Boards, stages and gatherings where experience turns into conversation. The LinkedIn recommendations, in full and in their original language, follow below.",
    deps: [
      { q: "Leadership that inspires focus in teams. He combines dialogue with building a high-performance environment. A pioneer at heart, who builds, consolidates and moves forward.", nome: "Marcos Ortiz", cargo: "Leadership mentor · Board member · Governance" },
      { q: "As the business evolved, Ibson too evolved and continued to grow as a leader by focusing on longer term strategic initiatives rather than short term tactics.", nome: "Jordan Gnat", cargo: "CEO, Executive, Board Director" },
      { q: "A leader's true legacy lies not only in the businesses he helped grow, but also in the people he prepared to keep growing.", nome: "Ricardo A. Sonnervig", cargo: "Senior executive · Board Academy" },
    ],
    eventos: [
      { leg: "Board Academy", alt: "Ibson Junior at Board Academy" },
      { leg: "Board members' meeting", alt: "Ibson Junior with board members at Board Academy" },
      { leg: "Book launch", alt: "Ibson Junior at the launch of the book Conselho Diário" },
      { leg: "Board program class", alt: "Board Academy board program class" },
    ],
  },
  contato: { h2: "Let's talk.", lead: "Talks, mentoring, board work, interviews or editorial projects. If the conversation makes sense, I will get back to you with context and next steps.", escrever: "Write to me", whats: "WhatsApp", sending: "Sending...", sendingNote: "Sending your message...", sent: "Sent ✓", fail: "I couldn't send it right now. Please write directly to", stickerAlt: "" },
  rodape: { cidade: "Porto Alegre · Brazil and online", topo: "Back to top ↑", navegar: "Explore", sobre: "About me" },
};

const es: HomeV3 = {
  numLocale: "es-ES",
  nav: { brand: "Ibson Junior, inicio", main: "Principal", journey: "Trayectoria", territories: "Territorios", cases: "Casos", ideas: "Ideas", mentoring: "Mentoría", talks: "Charlas", contact: "Contacto", cta: "Conversemos", menuOpen: "Abrir menú", menuClose: "Cerrar menú", mentoringTalks: "Mentoría y charlas", articles: "Artículos", lang: "Idioma", toLight: "Activar tema claro", toDark: "Activar tema oscuro", themeLabel: "Apariencia" },
  hero: { eb: "Consejero consultivo · Ejecutivo · Mentor · Conferencista", h1a: "Cuando todo se acelera, la claridad se vuelve", h1em: "responsabilidad.", sub: "Dieciocho años convirtiendo", subB: "audiencia en decisión", subC: ": de la cultura a lo digital, de lo digital a la sala del consejo.", cta1: "Conocer la trayectoria", cta2: "Proponer una conversación", alt: "Ibson Junior, con traje y camisa negros, mirando a la cámara" },
  num: {
    h2: "Resultados que se pueden auditar.",
    items: [
      { v: { conta: "125", suf: " MM+", txt: "125 MM+" }, l: "de impresiones y alcance en 18 años (audiencias gestionadas, no seguidores propios)" },
      { v: { conta: "1", pre: "+", suf: " mil M", txt: "+1 mil M" }, l: "de sesiones en 2022 solo en Bolavip Brasil" },
      { v: { conta: "2", txt: "2" }, l: "operaciones digitales construidas y vendidas, que alcanzaron a más de 120 millones de personas" },
      { v: { conta: "18", suf: " años", txt: "18 años" }, l: "de cultura, comunidad, contenido y audiencia" },
    ],
    marq: ["Cultura", "Audiencia", "Liderazgo", "Decisión", "Reputación"],
  },
  traj: {
    h2: "Dieciocho años. Cinco territorios. Un criterio.",
    anos: ["2008", "2017", "2021", "Hoy", "Ahora"],
    caps: [
      { h3: "Cultura · ProliferArte", p: "Una comunidad para que el arte circule más allá de los espacios tradicionales. El primer laboratorio sobre audiencia, pertenencia e impacto." },
      { h3: "Audiencia · WolfLife y Futmarketing", p: "Comunidades digitales con alcance nacional y una operación de medios deportivos construida desde cero. Las dos, vendidas." },
      { h3: "Liderazgo · Futbol Sites", p: "Head of Digital Product y luego Director de Contenido en Brasil, al frente de una operación de gran escala durante tres cambios de control." },
      { h3: "Decisión · Consejo y advisory", p: "Consejero consultivo y ejecutivo independiente. El repertorio de quien construyó se convierte en criterio para quien necesita decidir." },
      { h3: "Reputación · Vellonor", p: "La construcción de un nuevo negocio de reputación. Contenido, método y presencia editorial continua convertidos en plataforma." },
    ],
    alts: ["Portada de la revista ProliferArte, edición Retrato", "Ibson Junior sentado, con traje gris", "Ibson Junior con traje negro y corbata verde, sentado en un sillón de cuero", "Ibson Junior en el escenario de Board Academy", "Marca de Vellonor en dorado sobre un panel negro mate, con luz cálida de galería"],
  },
  terr: {
    h2: "Donde conozco el camino porque ya lo recorrí.",
    p: "La audiencia no se sostiene por el volumen, sino por el criterio. Cada territorio alimentó al siguiente.",
    items: [
      { w: "Cultura", d: "Comunidad, pertenencia y arte en circulación desde 2008." },
      { w: "Audiencia", d: "Distribución, formato y lectura de comportamiento a escala de miles de millones." },
      { w: "Liderazgo", d: "Equipos grandes, procesos que escalan y personas que crecen juntas." },
      { w: "Decisión", d: "Gobernanza, consejo y criterio cuando llega la presión." },
      { w: "Reputación", d: "Ecosistema de reputación construido mediante contenido, método y presencia editorial continua." },
    ],
  },
  cases: {
    wolf: {
      p: "Las personas se conectan primero por interés, lenguaje y pertenencia. De esa lectura nació un ecosistema de comunidades con alcance nacional, fundado por Ibson y vendido en 2025.",
      pills: [
        { b: "+15 MM", span: "impresiones", num: { conta: "15", pre: "+", suf: " MM", txt: "+15 MM" } },
        { b: "+160 M", span: "seguidores en la red", num: { conta: "160", pre: "+", suf: " M", txt: "+160 M" } },
        { b: "785 M", span: "alcance por mes", num: { conta: "785", suf: " M", txt: "785 M" } },
        { b: "2025", span: "venta de la operación" },
      ],
      link: "Ver WolfLife",
    },
    tik: {
      nome: "TikTok en Brasil",
      p: "En uno de sus proyectos de mayor escala, WolfLife apoyó el crecimiento de TikTok en Brasil con una distribución masiva en comunidades de Facebook.",
      pills: [{ b: "Escala nacional", span: "reconocimiento de marca" }, { b: "Comunidades", span: "como canal de distribución" }],
      mega: { conta: "9", suf: " mil M+", txt: "9 mil M+" },
      leg: "visualizaciones generadas",
    },
    fut: {
      p: "Cofundador, CEO y CSO. De la construcción a la venta de una operación brasileña de medios deportivos digitales, publicada por Yahoo Finanzas. El origen de un ciclo de nueve años.",
      pills: [{ b: "CEO y CSO", span: "cofundador de la operación" }, { b: "+1 mil M", span: "sesiones en 2022 solo en Bolavip Brasil", num: { conta: "1", pre: "+", suf: " mil M", txt: "+1 mil M" } }],
      link: "Ver la noticia en Yahoo Finanzas",
    },
    pro: {
      p: "Antes de que algoritmo y economía de la atención fueran términos comunes, hubo una pregunta: ¿cómo hacer que el arte circule más allá de los espacios tradicionales? Desde 2008, la comunidad responde.",
      pills: [
        { b: "1,5 M+", span: "de seguidores", num: { conta: "1.5", suf: " M+", txt: "1,5 M+" } },
        { b: "10 mil M+", span: "de alcance en 18 años", num: { conta: "10", suf: " mil M+", txt: "10 mil M+" } },
      ],
      link: "Conocer ProliferArte",
      anel: "ARTE EN CIRCULACIÓN · DESDE 2008 · COMUNIDAD · CULTURA · AUDIENCIA · ",
    },
    vel: {
      etq: "EN OPERACIÓN · AHORA",
      p: "Ecosistema de reputación que une contenido, experiencia, datos e inteligencia artificial para elevar trayectorias y multiplicar oportunidades. Conecta método, plataforma propia, medio propio, lectura diaria de mercado, revista por invitación y network calificado en torno a un solo activo: la reputación que abre las salas correctas.",
      pills: [{ b: "5 frentes integrados", span: "Authority, Noticias, Radar, Review y Network" }, { b: "IA con dirección humana", span: "método, datos, medio trilingüe y relacionamiento" }],
      link: "CONOCER VELLONOR",
      marcaAlt: "Página de noticias del portal Vellonor",
      anel: "AUTHORITY · NOTICIAS · RADAR · REVIEW · NETWORK · REPUTACIÓN · ",
      frentes: ["Authority", "Noticias", "Radar", "Review", "Network"],
    },
  },
  tese: { t: "La estrategia empieza cuando llega la presión. En un mundo que produce más contenido que capacidad de interpretarlo, la diferencia no está en aparecer más. Está en decidir mejor.", fecho: "La velocidad puede abrir caminos. Pero es el criterio el que define si llevan a algún lugar." },
  portas: {
    h2: "Dos puertas. Un mismo criterio.",
    mentoria: { h3: "Mentoría ejecutiva", l: "Convertir repertorio en dirección: posicionamiento, narrativa y próximos pasos con claridad.", li: ["Marca personal y posicionamiento", "Comunicación ejecutiva", "Gobernanza personal"], btn: "Empezar por el diagnóstico", alt: "Ibson Junior con blazer marrón y los brazos cruzados", etq: "Para quien decide" },
    palestras: { h3: "Charlas", l: "Provocar claridad donde el ruido se volvió rutina. Para empresas, equipos de liderazgo y eventos.", li: ["Criterio bajo presión", "IA con el humano al volante", "La cultura es lo que se tolera"], btn: "Invitar a una charla", alt: "Ibson Junior con traje azul marino y camisa blanca", etq: "Para quien necesita escucharlo" },
  },
  ideias: { h2: "En qué estoy pensando ahora.", prev: "Anterior", next: "Siguiente", fim: "Sigue las ideas mientras todavía están frescas.", seguir: "Seguir en LinkedIn", todos: "Ver todos los artículos" },
  social: {
    h2: "Lo que queda después de la reunión.",
    p: "Consejos, escenarios y encuentros en los que el repertorio se vuelve conversación. Las recomendaciones de LinkedIn, completas y en su idioma original, vienen a continuación.",
    deps: [
      { q: "Un liderazgo que inspira foco en los equipos. Combina diálogo y la creación de un ambiente de alto rendimiento. Esencia de pionero que construye, consolida y sigue adelante.", nome: "Marcos Ortiz", cargo: "Mentor de liderazgo · Consejero · Gobernanza" },
      { q: "A medida que el negocio evolucionó, Ibson también evolucionó y siguió creciendo como líder, con foco en iniciativas estratégicas de largo plazo en lugar de tácticas de corto plazo.", nome: "Jordan Gnat", cargo: "CEO, ejecutivo y consejero" },
      { q: "El verdadero legado de un líder no está solo en los negocios que ayudó a crecer, sino también en las personas que preparó para seguir creciendo.", nome: "Ricardo A. Sonnervig", cargo: "Ejecutivo sénior · Board Academy" },
    ],
    eventos: [
      { leg: "Board Academy", alt: "Ibson Junior en Board Academy" },
      { leg: "Encuentro de consejeros", alt: "Ibson Junior con consejeros en Board Academy" },
      { leg: "Lanzamiento del libro", alt: "Ibson Junior en el lanzamiento del libro Conselho Diário" },
      { leg: "Grupo del programa de consejo", alt: "Grupo del programa de consejo de Board Academy" },
    ],
  },
  contato: { h2: "Conversemos.", lead: "Charlas, mentorías, consejo, entrevistas o proyectos editoriales. Si la conversación tiene sentido, respondo con contexto y próximos pasos.", escrever: "Escribir ahora", whats: "WhatsApp", sending: "Enviando...", sendingNote: "Enviando tu mensaje...", sent: "Enviado ✓", fail: "No pude enviarlo ahora. Escribe directamente a", stickerAlt: "" },
  rodape: { cidade: "Porto Alegre · Brasil y online", topo: "Volver arriba ↑", navegar: "Navegar", sobre: "Sobre mí" },
};

export const HOME_V3: Record<Locale, HomeV3> = { pt, en, es };
