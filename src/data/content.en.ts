// ============================================================================
// Editable content layer for Ibson Junior's website.
// Central territory: consciousness applied to life, work, relationships and
// decisions in complex times. Core thesis: at a time when everyone competes for
// attention, the difference lies in who can still sustain judgment.
//
// Facts rule: nothing is invented. Where there is uncertainty, there is a TODO comment.
// Language rule: never use em dashes; clear, human and dense sentences.
// ============================================================================

// Official spelling confirmed by Ibson (and in CLAUDE.md): Futmarketing.
export const FUTMARKETING_NAME = "Futmarketing";

// TODO(fact): confirm the exact role in the operation (using CEO as per the brief).
export const FUTMARKETING_ROLE = "CEO";

// Current standing (2026 transition): the Futbol Sites cycle (2017 to 2026) has
// ended. Today: advisory board member and independent executive, former Content
// Director. NEVER mention Better Collective. Futbol Sites only in the past.
export const FUTBOL_SITES_URL = "https://www.futbolsites.net/pt";
export const CARGO_ATUAL = "Advisory board member and independent executive";

// Analytics and Search Console. Fill in when Ibson creates the Google accounts:
// - GA_MEASUREMENT_ID: the Google Analytics 4 ID, in the format "G-XXXXXXXXXX".
// - GSC_VERIFICATION: the "content" value of the Search Console verification meta tag.
// While they are empty, nothing is injected (the site does not break, no useless calls).
export const GA_MEASUREMENT_ID = "G-5S4SJGES22";
export const GSC_VERIFICATION = "";
// Microsoft Clarity (heatmap and session recording): project ID. Loaded only
// after cookie consent, like GA. Empty = dormant.
export const CLARITY_ID = "";

export const seo = {
  title: "Ibson Junior | Advisory board member, content and decision",
  description:
    "Advisory board member and content and digital product executive. Former CEO and CSO, two companies sold, nine years leading digital sports audience in Brazil.",
  ogTitle:
    "Ibson Junior | Judgment, leadership and decision in complex times",
  ogDescription:
    "Reflections, articles, talks and executive conversations on leadership, AI, culture, content, communication and decision-making in environments of pressure, information overload and transformation.",
  // TODO(asset): generate a 1200x630 Open Graph image and save it in public/assets/og/og-ibson.jpg
  ogImage: "/assets/og/og-ibson-2026.jpg",
};

export const nav = {
  links: [
    { href: "/#sobre", label: "About", id: "sobre" },
    { href: "/#cases", label: "Cases", id: "cases" },
    { href: "/#artigos", label: "Articles", id: "artigos" },
    { href: "/mentoria", label: "Mentoring", id: "mentoria" },
    { href: "/palestras", label: "Talks", id: "palestras" },
    { href: "/#videos", label: "Videos", id: "videos" },
    { href: "/#contato", label: "Contact", id: "contato" },
  ],
  cta: { href: "/#contato", label: "Shall we connect?" },
};

export const hero = {
  topline: "Content · Leadership · Decision · AI · Culture",
  eyebrow: "Advisory board member and independent executive · Mentor and speaker",
  proof: "Two digital operations sold · Nine years leading large-scale content operations · CEO and CSO in sports media",
  headline: "When everything accelerates, clarity becomes a responsibility.",
  headlineLines: ["When everything accelerates,", "clarity becomes", "a responsibility."],
  subheadline:
    "For leaders, teams and organizations that need to decide with judgment, communicate with depth and build trust in a world too noisy to be run on autopilot.",
  complement:
    "My path runs through audience building, editorial leadership, culture, digital business and decision-making. This space brings together articles, cases, mentoring, talks and executive conversations to turn repertoire into clarity, presence and direction.",
  ctas: {
    primary: { href: "#sobre", label: "Explore the journey" },
    secondary: { href: "#contato", label: "Invite for a conversation" },
    tertiary: { href: "#artigos", label: "Read articles" },
  },
  // Discreet micro-proofs: current positioning, no employer in office.
  microprovas: [
    "Advisory board member and independent executive",
    "Nine years with Futbol Sites (2017 to 2026)",
    "Founder of WolfLife and ProliferArte",
    "Co-founder, CEO and CSO of Futmarketing",
    "Monthly articles on AI, culture, leadership and decision",
  ],
};

export const thesis = {
  kicker: "The thesis",
  title: "Strategy begins when the pressure arrives.",
  body: [
    "In a world that produces more content than the capacity to interpret it, the differentiator is not about showing up more. It is about deciding better.",
    "My work starts from that tension: separating urgency from importance, turning noise into clarity and helping leaders, teams and organizations sustain judgment when technology, market and culture push toward the automatic.",
  ],
  closing:
    "Speed can open paths. But it is judgment that determines whether they lead anywhere.",
};

export const about = {
  title: "A journey across audience, culture, content and decision.",
  subtitle:
    "Before talking about authority, it is worth understanding the path that built the repertoire.",
  body: [
    '<strong>Ibson Lima dos Santos Junior</strong>, known professionally as <a href="https://www.linkedin.com/in/ibson-junior/" target="_blank" rel="noopener">Ibson Junior</a>, is a <strong>content, leadership and communication executive</strong>, with a path built across digital media, editorial strategy, culture, digital business and audience building.',
    'His experience spans projects that connect attention, community, narrative and results. He founded <strong><a href="https://wolflife.com.br/" target="_blank" rel="noopener">WolfLife</a></strong>, an ecosystem of digital communities sold in 2025, has led <strong><a href="https://www.facebook.com/ProliferArte/" target="_blank" rel="noopener">ProliferArte</a></strong> since 2008 and <strong><a href="https://es-us.finanzas.yahoo.com/noticias/compra-millonaria-gigante-medios-marketing-090600505.html" target="_blank" rel="noopener">co-founded and led Futmarketing as CEO and CSO</a></strong>, taking part in the building, positioning and sale of a Brazilian digital sports media operation.',
    'He was also the creator of the site <strong><a href="https://www.antenadosnofutebol.com.br/" target="_blank" rel="noopener">Antenados no Futebol</a></strong>, responsible for the name and the initial conception of the brand, and played a direct role in bringing <strong>Bolavip</strong> to Brazil, in a move started between 2017 and 2018, when the brand already existed in other South American countries but was not yet operating in the Brazilian market.',
    "Between 2017 and 2026 he built a nine-year cycle with Futbol Sites, through three changes of control. He began as an external partner through Futmarketing, the company he co-founded and led as CEO and CSO, became Head of Digital Product in Brazil in 2021 and Content Director in 2026, responsible for Bolavip Brasil and Somos Fanáticos, following the acquisitions and leading integrations and restructurings. As Content Director he led an operation that integrated editorial, social, data, video, BI, business, monetization and partnerships, with more than one hundred people involved. He closed that cycle in October 2026. Today he serves on advisory boards and works as an independent executive, writing publicly about AI, culture, leadership, communication, governance and decision-making.",
    "Along this path, a principle took hold that runs through every project: audience is not sustained by volume, but by judgment. By care with framing, by coherence between what is said and what is done and by the responsibility of those who communicate at scale.",
    "The thread running through his journey is the ability to <em>build meaning in highly complex environments</em>: to understand the context, organize the narrative, decide with judgment and turn audience into perceived value. It is that repertoire, formed at the meeting of culture, business and communication, that he now brings to articles, mentoring, talks and board conversations.",
  ],
  microprovas: [
    { k: "WolfLife", v: "large-scale digital community" },
    { k: "ProliferArte", v: "cultural movement active since 2008" },
    { k: FUTMARKETING_NAME, v: "co-founder, CEO and CSO; operation sold in 2022" },
    { k: "Antenados no Futebol", v: "creation, name and initial conception" },
    { k: "Bolavip Brasil", v: "involvement in bringing the brand to the country" },
    { k: "Futbol Sites", v: "nine years (2017 to 2026), from external partner to Head of Digital Product and Content Director" },
    { k: "Board", v: "advisory board member; governance training" },
  ],
};

// Latest posts on LinkedIn: the artwork Ibson creates (renamed ibson-junior-*)
// is hosted HERE, on the site itself, so Google Images can index it (LinkedIn
// is hard to index). Counts are static (LinkedIn does not expose a public API).
// TODO(ibson): replace the examples below with the real posts:
//   - image: the post artwork in /assets/posts/ibson-junior-post-*.webp (Ibson sends it)
//   - url: the link to the specific post on LinkedIn
//   - reactions/comments/shares: the counts (Ibson provides them)
export const identity = {
  seoTitle: "Ibson Junior | Advisory board member, content and decision",
  seoDescription:
    "Ibson Junior, professional name of Ibson Lima dos Santos Junior, is an advisory board member and content, leadership and communication executive. Journey, repertoire and the architecture of decision, execution and governance in complex digital environments.",
  socialTitle: "Ibson Junior: from dial-up internet to the architecture of decision",
  kicker: "Who is",
  h1: "Ibson Junior",
  subtitle: "Ibson Lima dos Santos Junior, known professionally as Ibson Junior.",
  portrait: "/assets/retratos/ibson-cinza.webp",
  portraitAlt: "Ibson Junior seated and leaning forward, studio portrait on grey background",
  bio: [
    "Ibson Lima dos Santos Junior, known professionally as Ibson Junior, is a content, leadership and communication executive. He works on the architecture of decision, execution and governance systems in high-speed digital environments, connecting editorial strategy, culture, audience, technology, artificial intelligence and public responsibility.",
    "His relationship with technology began before any job title. In 2000 he got his first computer, learned to navigate the dial-up internet and grew up alongside the spread of the web in Brazil. Early on, he began to observe how people connect, how information circulates and how ideas gain strength when they find the right context.",
    "That curiosity was never confined to a single field. Along the way he moved through training and experience in events, information technology, workplace safety, environmental monitoring and other areas that, at first glance, might seem distant from one another. For Ibson it was not dispersion. It was repertoire. Each field added a layer to understand technology, culture, business, human behavior and communication as parts of the same system.",
    "It was in culture that this restlessness found its first public expression. In 2008 he founded ProliferArte, a movement created to bring people closer to art, to the word and to expression. Before working with large digital audiences, he was already testing a conviction that would run through his entire career: true attention is not born of reach alone. It is born of meaning.",
    "In the following years he brought that lesson to digital communication at scale. In sports, he created Antenados no Futebol, responsible for the name and the concept of the brand, and played a direct role in the arrival and development of Bolavip in Brazil between 2017 and 2018. He co-founded and led Futmarketing as CEO and CSO, taking part in building, positioning and selling a Brazilian sports media operation. He then founded WolfLife, a digital community ecosystem that reached millions of people and billions of views, sold in 2025.",
    "Operating in environments of growth, audience and high pressure for results, one perception became central: growth is rarely lost from a lack of strategy alone. It is often lost from the absence of coherence between decision, governance and execution. There are directions that do not consolidate, structures that grow without sustaining themselves, and executions that happen but do not repeat with consistency.",
    "That reading came to guide his work. More than formulating direction, Ibson devotes himself to understanding the architecture that makes a direction viable: how decisions are made, how responsibilities are distributed, how criteria are preserved and how execution holds as complexity grows.",
    "Between 2017 and 2026 he built a nine-year cycle with Futbol Sites, through three changes of control. He began as an external partner through Futmarketing, the company he co-founded and led as CEO and CSO, became Head of Digital Product in Brazil in 2021 and Content Director in 2026, responsible for Bolavip Brasil and Somos Fanáticos, following the acquisitions and leading integrations and restructurings. As Content Director he led an operation that integrated editorial, social, data, video, BI, business, monetization and partnerships, with more than one hundred people involved. He closed that cycle in October 2026. Today he serves on advisory boards and works as an independent executive, writing publicly about AI, culture, leadership, communication, governance and decision-making.",
    "From art galleries to communities of millions, from cultural communication to digital sports media, Ibson has always dealt with the same question at different scales: what makes an idea, an operation or a decision hold?",
    "That repertoire today also translates beyond the operation. He works as a speaker, executive mentor and advisor, is co-author of the book Conselho Diário and writes publicly about artificial intelligence, culture, leadership, communication, reputation, governance and decision.",
    "His personal brand is born from this meeting of practical experience and public reflection. Ibson helps people and organizations decide, communicate and grow with more judgment amid the excess. His conviction is direct: consistent results are not born of one-off effort. They are born of clear structures, well-defined responsibilities and decisions that hold up in execution.",
    "In a time when everything accelerates, clarity has stopped being merely a virtue. It has become a responsibility.",
  ],
  factsTitle: "In brief",
  facts: [
    { k: "Name", v: "Ibson Lima dos Santos Junior" },
    { k: "Profile", v: "Advisory board member and content, leadership and communication executive" },
    { k: "Current role", v: "Advisory board member and independent executive; former Content Director in Brazil at Futbol Sites (2017 to 2026)" },
    { k: "Domains", v: "AI, culture, leadership, communication, governance and decision" },
    { k: "Also", v: "Speaker, executive mentor and advisor" },
    { k: "Author", v: 'Co-author of the book "Conselho Diário"' },
    { k: "Education", v: "Governance (Board Academy), among others" },
    { k: "Age", v: "38 years old" },
  ],
  ctaTitle: "Shall we talk?",
  ctaText: "For talks, mentoring, advisory or a professional conversation.",
  ctaLabel: "Get in touch",
  exploreTitle: "Explore",
};

export const press = {
  seoTitle: "Press kit | Ibson Junior",
  seoDescription:
    "Ibson Junior press materials: bios in three lengths, official photo, topics, contact and official links. Name for citation: Ibson Junior.",
  kicker: "Press",
  h1: "Press kit",
  intro:
    "Ready-to-use material for journalists, event organizers and partners. Feel free to use the bios, photo and links below.",
  citeLabel: "Name for citation",
  citeName: "Ibson Junior",
  fullLabel: "Full name",
  fullName: "Ibson Lima dos Santos Junior",
  roleLabel: "Current role",
  role: "Advisory board member and independent executive; former Content Director in Brazil at Futbol Sites (2017 to 2026)",
  biosTitle: "Biographies",
  bioShortLabel: "Short",
  bioMediumLabel: "Medium",
  bioLongLabel: "Long",
  bioShort:
    "Ibson Junior, professional name of Ibson Lima dos Santos Junior, is an advisory board member and content, leadership and communication executive. A former CEO and CSO, he co-founded and sold two digital operations and in 2026 closed a nine-year cycle with Futbol Sites, the operation that led Brazil's digital sports audience. He works with strategy, governance and decision in complex digital environments.",
  bioMedium:
    "Ibson Lima dos Santos Junior, known professionally as Ibson Junior, is an advisory board member and content, leadership and communication executive. He works on the architecture of decision, execution and governance systems in high-speed digital environments, connecting editorial strategy, culture, audience, technology, artificial intelligence and public responsibility. His path began in curiosity about technology, back in the dial-up internet era, and expanded across areas such as culture, events, IT, communication, digital communities, sports media and leadership. He founded ProliferArte in 2008, created Antenados no Futebol, played a direct role in the arrival and development of Bolavip in Brazil, co-founded and led Futmarketing as CEO and CSO and founded WolfLife, a digital community ecosystem sold in 2025. Between 2017 and 2026 he built a nine-year cycle with Futbol Sites, from external partner to Head of Digital Product and Content Director in Brazil, closed in October 2026. Today he serves on advisory boards and works as an independent executive, writing about AI, leadership, culture, communication, governance, reputation and decision. His central thesis is that, in times of excess and speed, consistent results depend on clarity, judgment and structures able to sustain good decisions in execution.",
  copy: "Copy",
  copied: "Copied",
  topicsTitle: "Topics for interviews and talks",
  topics: [
    "Deciding under pressure",
    "AI with human judgment",
    "Content and responsibility",
    "Culture and governance",
    "Leadership and decision",
    "Reputation and public presence",
  ],
  photoTitle: "Official photo",
  photoDownload: "Open photo",
  photo: "/assets/retratos/ibson-navy.webp",
  photoAlt: "Ibson Junior in a navy blazer and white shirt, official press portrait",
  contactTitle: "Contact and official links",
};

export const linkedinPosts = {
  title: "Latest posts on LinkedIn",
  subtitle:
    "Reflections and artwork I publish on leadership, AI, culture, content and decision. Click to open the post on LinkedIn.",
  profileUrl: "https://www.linkedin.com/in/ibson-junior/recent-activity/all/",
  // Real LinkedIn posts, from most recent to oldest (read from the activity
  // page). Update every 3-4 days through the same flow (logged-in browser).
  // Last update: 2026-11-21.
  posts: [
    {
      image: "/assets/posts/ibson-junior-post-seja-bom-nunca-deixe-de-aprender.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7528130022407102464/",
      alt: "Post artwork by Ibson Junior on LinkedIn: be good at what you do. But never so good that you stop learning from others.",
    },
    {
      image: "/assets/posts/ibson-junior-post-cargo-diz-o-que-voce-faz.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7523438184295464960/",
      alt: "Post artwork by Ibson Junior on LinkedIn: your title says what you do. The way you treat people says who you are.",
    },
    {
      image: "/assets/posts/ibson-junior-post-encerro-um-ciclo.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7521631571658006530/",
      alt: "Post artwork by Ibson Junior on LinkedIn: portrait of Ibson Junior in a brown suit and green shirt, arms crossed, smiling, against a dark background.",
    },
    {
      image: "/assets/posts/ibson-junior-post-cargos-diferentes-respeito-igual.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7518049640957648896/",
      alt: "Post artwork by Ibson Junior on LinkedIn: the roles are different. The respect is the same. That is culture.",
    },
    {
      image: "/assets/posts/ibson-junior-post-visto-por-milhoes.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7516600103860862976/",
      alt: "Post artwork by Ibson Junior on LinkedIn: illustration of people talking across several social networks and AI tools, with a thoughtful young man at the center in front of a laptop.",
    },
    {
      image: "/assets/posts/ibson-junior-post-ser-bom-com-as-pessoas.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7514063328801947652/",
      alt: "Post artwork by Ibson Junior on LinkedIn: being good at what you do does not excuse you from being good to people. Firmness to decide, humility to listen, respect to disagree.",
    },
    {
      image: "/assets/posts/ibson-junior-post-explicar-pouco-omitir-contexto.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7510801849684484096/",
      alt: "Post artwork by Ibson Junior on LinkedIn: what became clear in your head still needs to reach the conversation.",
    },
    {
      image: "/assets/posts/ibson-junior-post-obvio-tambem-foi-aprendido.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7509578849328861184/",
      alt: "Post artwork by Ibson Junior on LinkedIn: having learned first does not make the person learning now any smaller.",
    },
  ] as Array<{ image: string; url: string; alt: string }>,
};

// Authority block between the biography and the cases. METRIC RIGOR: "people",
// "users", "sessions" and "impressions" are NOT the same thing. The largest number
// is stated as "impressions", never as "people reached".
export const audienceArchitecture = {
  kicker: "Content · Audience · Algorithm · Behaviour",
  title: "The architecture behind the audience.",
  subhead:
    "Before a piece of content reaches millions, someone has to understand the environment, the behaviour, the format, the timing and the responsibility of what is put into circulation.",
  body: [
    "Since 2008, Ibson Junior has worked at the point where culture, technology, human behaviour and distribution meet.",
    "What began as a cultural community became the repertoire to build, lead and scale digital assets across different environments: social networks, websites, communities, video, editorial operations and content strategy.",
    "The logic was never simply to produce more. It was to learn to read signals before they become obvious, to turn behaviour into strategy, to shape narratives with distribution potential and to hold judgment when the environment rewards speed, repetition and noise.",
    "In content, reach is the visible part. Before it there is a less apparent architecture: reading the environment, understanding the audience, choosing the format, timing, narrative, distribution, data, cultural repertoire and editorial responsibility.",
    "Because going viral is not only about understanding the algorithm. It is about understanding people. It is about noticing what they recognise, share, save, comment on, reject or turn into belonging.",
    "That is why his work in content combines editorial strategy, human behaviour, data reading, culture, leadership and distribution. The goal is not only to reach more people. It is to build messages, operations and decisions that make sense at scale.",
  ],
  impact: [
    "Content that appears can be born of volume.",
    "Content that endures is born of reading.",
  ],
  // All cards are CONSOLIDATED (18 years), with no monthly or annual slice. The only
  // short window is "+1B in a single year", which earns its place as a record.
  featured: {
    n: "+115B",
    label: "impressions",
    note: "an 18 year total across social networks and websites, spanning own projects, communities and editorial operations.",
  },
  metrics: [
    { n: "+12B", label: "engagement accumulated over 18 years of networks, communities and content" },
    // Views > engagement, always. Consolidated across ALL fronts.
    { n: "+20B", label: "views accumulated across static posts, video, communities and distribution" },
    { n: "+1B", label: "sessions on the Bolavip Brasil website in 2022, the operation's record" },
    // Consolidated across ALL fronts, hence "combined": it does not clash with the
    // "+160M followers on the network" from the WolfLife case, which is one of them.
    { n: "+200M", label: "followers across the combined networks and digital communities" },
    { n: "18 years", label: "building culture, community, content and digital audience" },
    { n: "No. 1", label: "in Brazil's digital sports audience, December 2024" },
  ],
  note: "Figures consolidated over 18 years of projects in culture, community, digital media and editorial operations, combining social networks and websites. The metrics represent different dimensions of reach, distribution, consumption and interaction, and should not be read as unique people.",
  ctas: {
    primary: { href: "#cases", label: "See impact cases" },
    secondary: { href: "#palestras", label: "Explore talks and mentoring" },
  },
  metricsAria: "Consolidated indicators of impact in content and audience",
};

export const cases = {
  title: "Cases that connect audience, culture and business.",
  subtitle:
    "Projects where community, narrative, distribution and digital strategy turned into real assets.",
  wolflife: {
    name: "WolfLife",
    tag: "Digital communities · Audience · Media",
    body: [
      "WolfLife was born from reading a simple behavior: people connect first through interest, language and belonging.",
      "From that logic, the project grew into an ecosystem of digital communities with nationwide reach, gathering large audiences and delivering campaigns for relevant brands.",
      "Ibson founded the operation and took part in its sale in 2025, consolidating a cycle of building, scale and value realization.",
    ],
    provas: [
      { n: "+160M", t: "followers on the network" },
      { n: "+15B", t: "impressions" },
      { n: "785M", t: "reach per month" },
      { n: "2025", t: "sale of the operation" },
    ],
    aprendizado:
      "Audience is not just volume. It is the ability to understand behavior, build belonging and turn attention into an asset.",
    cta: { href: "https://wolflife.com.br/", label: "See WolfLife" },
  },
  tiktok: {
    name: "TikTok Case in Brazil",
    big: "9B+",
    bigLabel: "views generated in distribution via communities",
    body: "In one of its largest-scale deliveries, WolfLife supported TikTok's growth in Brazil through massive distribution across Facebook communities, generating more than 9 billion views and expanding the brand's recognition nationwide.",
  },
  footmarketing: {
    name: FUTMARKETING_NAME,
    tag: "Sports media · Digital operation · M&A",
    body: [
      `At ${FUTMARKETING_NAME}, Ibson co-founded the company, served as CEO and CSO and took part in the building, positioning and sale of a Brazilian digital sports media operation. The partnership with Futbol Sites began in 2017, alongside the partnership with 90min, and was the origin of a nine-year cycle.`,
      "On the sports operation's social networks there were months above 1 billion impressions. In June 2026 alone there were 879 million impressions and 42 million video views in a single month.",
      "The work involved creating the site Antenados no Futebol, including choosing the name and the initial conception of the project, as well as direct involvement in bringing Bolavip to Brazil, between 2017 and 2018, when the brand already existed in South American countries but had not yet been consolidated in the Brazilian market.",
      "The case shows an important dimension of his journey: turning editorial vision, audience and market opportunity into a strategic asset.",
      "The sale of the operation was reported by Yahoo Finance, serving as external validation of the move's relevance within the sports media and marketing market.",
    ],
    cta: {
      href: "https://es-us.finanzas.yahoo.com/noticias/compra-millonaria-gigante-medios-marketing-090600505.html",
      label: "See the news on Yahoo Finance",
    },
  },
  proliferarte: {
    name: "ProliferArte",
    tag: "Culture · Community · Audience",
    body: [
      "ProliferArte was founded in 2008 to bring art, independent artists and the public closer together.",
      "Before algorithms, creators and the attention economy became common terms, the project was already working with a central question: how to make art circulate beyond traditional spaces?",
      "Over the years, ProliferArte established itself as a digital culture community, giving visibility to artists, broadening access and building bridges between creation and audience.",
      "More than a cultural project, ProliferArte was Ibson's first great laboratory on audience, belonging, communication and social impact.",
    ],
    // Animated counters (they count up when they enter the screen). `static` does not animate.
    provas: [
      { display: "Since 2008", label: "start of the movement", static: true },
      { to: 18, suffix: " years", label: "leading the movement" },
      { to: 1.5, decimals: 1, suffix: "M+", label: "people in the community" },
      { to: 30, suffix: "M+", label: "monthly reach" },
      { to: 1.5, decimals: 1, suffix: "M+", label: "monthly engagement" },
      { to: 12, suffix: "M+", label: "impacted per year" },
    ] as Array<{ display?: string; label: string; static?: boolean; to?: number; decimals?: number; suffix?: string }>,
    // Real covers extracted from Ibson's PDFs (publications and collections).
    // TODO(link): point the `url` of each publication when there is a page/store.
    galeria: [
      { title: "Revista ProliferArte: Retrato", src: "/assets/capas/revista-retrato.webp" as string | null, url: "#" },
      { title: "ValorizArte: Transbordando Percepção", src: "/assets/capas/valorizarte.webp" as string | null, url: "#" },
      { title: "Mente Aberta: Evolução dos Pensamentos", src: "/assets/capas/mente-aberta.webp" as string | null, url: "#" },
    ],
  },
};

export interface Article {
  category: string;
  date: string;
  title: string;
  summary: string;
  readingTime: string;
  url: string;
  cover?: string | null;
  // When the article already has its own page on the site (src/content/artigos/<slug>.md),
  // the card points to /artigos/<slug> instead of LinkedIn.
  slug?: string;
}


// Real links for each article on LinkedIn (sent by Ibson).
const ART_URL = {
  audiencia: "https://www.linkedin.com/pulse/audi%C3%AAncia-que-chega-e-rela%C3%A7%C3%A3o-fica-ibson-junior-eyllf/",
  entrega: "https://www.linkedin.com/pulse/cada-entrega-tamb%C3%A9m-assina-o-seu-nome-ibson-junior-rxe2f/",
  copa: "https://www.linkedin.com/pulse/na-copa-do-mundo-conte%C3%BAdo-n%C3%A3o-disputa-apenas-aten%C3%A7%C3%A3o-ibson-junior-fxq1c/",
  cerebro: "https://www.linkedin.com/pulse/c%C3%A9rebro-podre-pandemia-invis%C3%ADvel-que-transforma-em-reativos-junior-bgeqf/",
  estrategia: "https://www.linkedin.com/pulse/nunca-se-falou-tanto-de-estrat%C3%A9gia-e-viu-t%C3%A3o-pouca-ibson-junior-3c5rf/",
  governanca: "https://www.linkedin.com/pulse/qualidade-da-decis%C3%A3o-%C3%A9-o-n%C3%BAcleo-governan%C3%A7a-moderna-ibson-junior-jgk1f/",
  comunicacao: "https://www.linkedin.com/pulse/quando-comunica%C3%A7%C3%A3o-falha-estrat%C3%A9gia-vira-ru%C3%ADdo-ibson-junior-sgxre/",
  oceano: "https://www.linkedin.com/pulse/o-tempo-%C3%A9-um-oceano-ibson-junior-2tstc/",
  ia: "https://www.linkedin.com/pulse/fascinados-pela-intelig%C3%AAncia-artificial-estamos-ignorando-junior-8km7f/",
  cultura: "https://www.linkedin.com/pulse/cultura-n%C3%A3o-%C3%A9-powerpoint-mas-energia-vital-que-sustenta-ibson-junior-lpiwf/",
  identidade: "https://www.linkedin.com/pulse/quando-profiss%C3%A3o-vira-identidade-pessoa-come%C3%A7a-ibson-junior-iue6f/",
};

export const articles = {
  title: "Articles and essays.",
  subtitle:
    "Original writing on leadership, AI, culture, content, communication and decision-making.",
  intro:
    "The articles are the editorial foundation of my personal brand. In them, I organize longer reflections on themes that cut across work, technology, communication and maturity in complex environments.",
  // Real LinkedIn articles (from the screenshot sent by Ibson).
  // TODO(asset): add the real cover of each article in /assets/artigos and point it in `cover`.
  // TODO(title): some titles appear truncated in the screenshot; confirm their endings.
  list: [
    {
      category: "Audience and distribution",
      date: "2026",
      title: "The audience that arrives and the relationship that stays",
      summary: "Reaching and keeping are different jobs. What brings an audience back when the platform changes the rules.",
      readingTime: "14 min",
      url: ART_URL.audiencia,
      cover: "/assets/artigos/ibson-junior-artigo-audiencia.webp",
      slug: "audiencia-alcance-relacao",
    },
    {
      category: "Personal brand and reputation",
      date: "2026",
      title: "Every delivery also signs your name",
      summary: "Communication only makes legible an evidence that your daily delivery either built or did not.",
      readingTime: "13 min",
      url: ART_URL.entrega,
      cover: "/assets/artigos/ibson-junior-artigo-entrega.webp",
      slug: "marca-pessoal-entrega-reputacao",
    },
    {
      category: "Content and responsibility",
      date: "2026",
      title: "At the World Cup, content does not compete only for attention. It competes for responsibility.",
      summary: "Between the goal cheer and the narrative, covering the World Cup with consciousness is more than informing.",
      readingTime: "13 min",
      url: ART_URL.copa,
      cover: "/assets/artigos/ibson-junior-artigo-copa.webp",
      slug: "na-copa-do-mundo",
    },
    {
      category: "Career and consciousness",
      date: "2026",
      title: "When the profession becomes identity, the person begins to disappear",
      summary: "Performing well at work is one thing. Being only the work is another.",
      readingTime: "14 min",
      url: ART_URL.identidade,
      cover: "/assets/artigos/ibson-junior-artigo-identidade.webp",
      slug: "profissao-identidade",
    },
    {
      category: "Productivity and attention",
      date: "2026",
      title: "Rotten brain: the invisible pandemic that transforms work",
      summary: "Between placebo meetings and toxic multitasking, wasted human capital comes at a high cost.",
      readingTime: "14 min",
      url: ART_URL.cerebro,
      cover: "/assets/artigos/ibson-junior-artigo-cerebro.webp",
      slug: "cerebro-podre",
    },
    {
      category: "Strategy and decision",
      date: "2026",
      title: "Strategy has never been talked about so much. And so little of it has ever been seen.",
      summary: "The difference between intention and strategy shows up when the environment applies pressure.",
      readingTime: "9 min",
      url: ART_URL.estrategia,
      cover: "/assets/artigos/ibson-junior-artigo-estrategia.webp",
      slug: "estrategia",
    },
    {
      category: "Governance and decision",
      date: "2026",
      title: "The quality of the decision is the core of modern governance",
      summary: "Most crises are not born from a lack of strategy, but from the quality of the decisions.",
      readingTime: "8 min",
      url: ART_URL.governanca,
      cover: "/assets/artigos/ibson-junior-artigo-governanca.webp",
      slug: "governanca",
    },
    {
      category: "Communication and culture",
      date: "2026",
      title: "When communication fails, strategy turns into noise",
      summary: "Communication sustains culture, governance and predictability. But it is often neglected.",
      readingTime: "6 min",
      url: ART_URL.comunicacao,
      cover: "/assets/artigos/ibson-junior-artigo-comunicacao.webp",
      slug: "comunicacao",
    },
    {
      category: "Life and work",
      date: "2026",
      title: "Time is an ocean",
      summary: "Those who never learn to sail become passengers of their own life.",
      readingTime: "10 min",
      url: ART_URL.oceano,
      cover: "/assets/artigos/ibson-junior-artigo-oceano.webp",
      slug: "o-tempo-e-um-oceano",
    },
    {
      category: "AI and discernment",
      date: "2026",
      title: "Fascinated by artificial intelligence, we are ignoring the essential",
      summary: "When we do not assess ourselves with honesty, we cannot make good use of technology.",
      readingTime: "8 min",
      url: ART_URL.ia,
      cover: "/assets/artigos/ibson-junior-artigo-ia.webp",
      slug: "inteligencia-artificial",
    },
    {
      category: "Culture and leadership",
      date: "2026",
      title: "Culture is not PowerPoint, but the vital energy that sustains the organization",
      summary: "When lived at every level, culture transforms relationships, decisions and results.",
      readingTime: "9 min",
      url: ART_URL.cultura,
      cover: "/assets/artigos/ibson-junior-artigo-cultura.webp",
      slug: "cultura",
    },
  ] as Article[],
  allUrl: "https://www.linkedin.com/in/ibson-junior/recent-activity/articles/",
};

export const talks = {
  title: "Talks to provoke clarity where noise has become routine.",
  subtitle:
    "Gatherings for companies, events and leaders who do not just want to fill an agenda, but to set in motion a conversation that continues after the talk ends.",
  intro: [
    "A good talk does not just deliver nice phrases. It <strong>organizes an unease that already exists in the room</strong> and gives language so that people and teams can see more clearly what they are living through.",
    "I bring to corporate gatherings the theses I have been developing in articles, leadership and real experiences: how to <strong>decide under pressure</strong>, <strong>preserve judgment</strong> in fast-paced environments, <strong>use AI without outsourcing judgment</strong> and <strong>build culture</strong> amid the excess of noise.",
    "The aim is to unite <strong>depth and humanity</strong>. Less spectacle, more presence. Less formula, more reflection. Less fleeting motivation, more clarity to keep thinking afterward.",
    "If the company needs to talk about <strong>the future without superficiality, AI without dazzlement, leadership without cliché and culture that is more than a poster on the wall</strong>, this conversation makes sense.",
  ],
  // TODO(asset): the 6th image (theme "When the profession becomes identity") arrives later.
  themes: [
    {
      title: "Content does not compete only for attention. It competes for responsibility.",
      description:
        "A talk about communication, AI, algorithms, journalism, trust and the challenge of informing in an environment where almost everything competes for clicks, retention and reaction.",
      audience: "Marketing, communication, media, leadership, content, reputation and culture.",
      cover: "/assets/palestras/palestra-conteudo.webp",
    },
    {
      title: "AI can be the engine. The human must stay at the wheel.",
      description:
        "A conversation about productivity, discernment and human judgment at a moment when artificial intelligence accelerates processes, but can also lower the bar for decisions.",
      audience: "Leaders, content, technology, HR, education and business teams.",
      cover: "/assets/palestras/palestra-ia.webp",
    },
    {
      title: "Judgment under pressure.",
      description:
        "How to decide better when speed, volume and urgency try to take the place of clarity.",
      audience: "Executives, managers, coordinators, heads and high-demand teams.",
      cover: "/assets/palestras/palestra-criterio.webp",
    },
    {
      title: "Culture is what the organization learns to tolerate.",
      description:
        "A reflection on behavior, trust, coherence and the invisible signals that shape a company long before the official discourse.",
      audience: "HR, culture, leadership, management and organizational development.",
      cover: "/assets/palestras/palestra-cultura.webp",
    },
    {
      title: "Personal governance precedes the seat.",
      description:
        "A talk about maturity, self-awareness, reputation and responsibility before formal power.",
      audience: "Leaders, board members in training, executives and professionals in transition.",
      cover: "/assets/palestras/palestra-governanca.webp",
    },
    {
      title: "When the profession becomes identity.",
      description:
        "About career, repertoire, creativity, exhaustion and the risk of reducing life to the role one holds.",
      audience: "Companies, leaders, HR, corporate education and professionals in transition.",
      cover: "/assets/palestras/palestra-identidade.webp",
    },
  ],
  formats: ["Talk", "Panel", "Executive roundtable", "Workshop", "Special lecture", "Conversation with leaders"],
  durations: ["45 minutes", "60 minutes", "90 minutes"],
  cta: { href: "#contato", label: "Invite for a talk" },
  note: "Available for corporate events, executive gatherings, panels, special lectures, leadership roundtables and conversations with teams.",
  positioning: {
    title: "Executive and strategic keynote speaker for companies and leaders",
    text: "Ibson Junior is an executive and strategic keynote speaker, based in Porto Alegre and working across Brazil. He brings to companies, events and leadership teams, in person or online, corporate talks and keynotes on deciding under pressure, artificial intelligence with human judgment, communication, culture and leadership. It is the work of a corporate speaker with the depth of someone who built and led large-scale content operations.",
  },
  geoNote: "Executive and strategic keynote speaker, for events across Brazil. In person or online.",
  faq: [
    { q: "What is an executive keynote speaker?", a: "Someone who brings leaders and teams topics of decision, communication, culture and strategy with depth and judgment, instead of passing motivation. Ibson Junior brings to the stage the repertoire of someone who built and led large-scale content operations, turning real experience into clarity for the room." },
    { q: "What topics does Ibson Junior speak about?", a: "Deciding under pressure, AI with human judgment, communication and content, organizational culture, governance and leadership. There are talks on artificial intelligence and on leadership that adapt to the moment of the company and the audience." },
    { q: "How do I hire Ibson Junior as a speaker?", a: "To hire the speaker, use the site's contact form or email contato@ibsonjunior.com.br. Just share the event, audience, date and desired format and we reply with availability and a proposal." },
    { q: "How much does it cost to book a corporate talk?", a: "The investment depends on the format, duration and logistics of the event, in person or online. There is no table price: from the event briefing, you receive a clear proposal with availability and scope." },
    { q: "Does Ibson Junior speak across Brazil? And online?", a: "Yes. Based in Porto Alegre, Ibson Junior works as a speaker across Brazil, in person, and also online. Date, format and logistics for each event are agreed in the proposal." },
    { q: "What are the formats and durations?", a: "Talk, panel, executive roundtable, workshop, special lecture and leadership conversation, in 45, 60 or 90 minutes, depending on the goal of the gathering." },
    { q: "What is the difference between an executive and a motivational talk?", a: "The motivational one seeks momentary energy. The executive one organizes a real concern and delivers judgment to decide and communicate better after the event. The focus is clarity that lasts, not passing stimulus." },
    { q: "Who is the speaker Ibson Junior?", a: "He is an advisory board member and content, leadership and communication executive, founder of WolfLife and ProliferArte and former Content Director at Futbol Sites. He brings to the stage the repertoire of someone who built and led large-scale content operations in Brazil." },
    { q: "Does Ibson Junior have a talk on artificial intelligence?", a: "Yes. One of his themes is artificial intelligence with human judgment: how to decide, communicate and lead with judgment when AI accelerates everything, without outsourcing discernment to technology." },
    { q: "What types of event is the talk for?", a: "Conventions and corporate events, executive gatherings and offsites, panels, special lectures, kickoffs, leadership roundtables and team conversations, in person or online." },
  ],
};

export const mentorship = {
  title: "Mentoring to turn repertoire into direction.",
  subtitle:
    "For professionals who already have a story, experience and ambition, but need to organize positioning, narrative and next moves with more clarity.",
  intro: [
    "Mentoring does not begin with a formula. It begins with a diagnosis.",
    "There is a moment when accumulating experience is no longer enough. You have to understand what that experience communicates, what territory it sustains and what kind of perception it builds in the market.",
    "Mentoring exists to work on this point: organizing thought, refining positioning, strengthening presence and turning repertoire into practical direction.",
  ],
  whatIs: [
    "An individual executive mentoring to turn experience into clarity: reviewing the journey, identifying the territory, adjusting the professional narrative and defining the next moves with more consciousness and judgment.",
    "It is not a course or a ready-made formula. It is a strategic conversation led from real repertoire in leadership, content, communication and decision-making, so you can see clearly where you are, where you want to go and what needs to change.",
    "Along the way, we work on personal brand, executive communication, positioning, strategic LinkedIn, personal governance and content production, always linking perceived value to concrete decisions.",
    "The goal is not for you to speak more. It is to be understood, remembered and respected for the coherence between what you think, communicate and deliver.",
  ],
  whoFor: [
    "Leaders",
    "Managers",
    "Specialists",
    "Executives in transition",
    "Professionals on the rise",
    "People who want to strengthen their professional presence",
    "Professionals who need to communicate their value better",
    "People who want to turn experience into perceived authority",
  ],
  topics: [
    "Positioning clarity",
    "Decision-making",
    "Executive communication",
    "Personal brand",
    "Strategic LinkedIn",
    "Professional narrative",
    "Personal governance",
    "Repertoire and authority",
    "Career direction",
    "Presence and perceived value",
  ],
  cta: { href: "#contato", label: "Start with a diagnosis" },
  howItStarts: {
    label: "How it starts",
    steps: [
      { t: "Diagnostic conversation", d: "A conversation, no strings attached, to understand your moment, your goals and what needs to change." },
      { t: "Scope and proposal", d: "If it makes sense, you fill out a quick questionnaire and receive a clear proposal, with format, cadence and investment." },
      { t: "Practical roadmap", d: "From there, the path: the priorities and next moves to turn your repertoire into direction." },
    ],
  },
  note: "There is no generic package. The scope emerges from the diagnosis, the professional moment and the clarity of what needs to change.",
  positioning: {
    title: "One-on-one executive mentoring for leaders and executives",
    text: "Ibson Junior's executive mentoring is one-on-one and online, for leaders and executives across Brazil. As an executive mentor, he leads mentoring for executives that combines positioning, personal brand, executive communication, strategic LinkedIn, narrative and decision. It is leadership and career mentoring that turns repertoire into practical direction.",
  },
  geoNote: "One-on-one, online mentoring for leaders and executives.",
  faq: [
    { q: "What is executive mentoring?", a: "A one-on-one process, led by an executive mentor, that turns experience into clarity: reviewing the journey, adjusting positioning and narrative, and defining the next moves with more judgment. It is not a course or a ready-made formula, it is direction built from your real moment." },
    { q: "How does Ibson Junior's mentoring work?", a: "It starts with a diagnosis and leads a strategic conversation on personal brand, executive communication, strategic LinkedIn, narrative and personal governance, always linking perceived value to concrete decisions." },
    { q: "Who is the mentoring for?", a: "It is mentoring for executives, leaders, managers and specialists growing or in transition who already have a story and want to organize positioning, presence and next steps with more awareness. It works as leadership and executive career mentoring." },
    { q: "How much does executive mentoring cost?", a: "The investment depends on the scope, which emerges from the diagnosis and your professional moment. There is no fixed package: after the first conversation, you receive a clear proposal with format and cadence." },
    { q: "Is the mentoring online? Does it serve all of Brazil?", a: "Yes. The mentoring is one-on-one and conducted online, serving professionals across Brazil, based in Porto Alegre." },
    { q: "What is the format and duration?", a: "The scope emerges from the diagnosis and the professional moment. There is no generic package: format and cadence adjust to what needs to change." },
    { q: "What is the difference between mentoring and coaching?", a: "Coaching works on process and behavior more broadly. Ibson Junior's mentoring starts from real executive repertoire in leadership, content, communication and decision, to give practical direction from lived experience." },
    { q: "Who leads the mentoring?", a: "The mentoring is led by Ibson Junior himself, an advisory board member and content, leadership and communication executive, founder of WolfLife and ProliferArte. It is real executive repertoire applied to your moment, not course theory." },
    { q: "Does the mentoring help with personal brand and LinkedIn?", a: "Yes. Personal brand, positioning, professional narrative and strategic LinkedIn are central to the work, always tied to perceived value and concrete career decisions." },
    { q: "How soon do results appear?", a: "It depends on the starting point and what needs to change. Since the scope emerges from the diagnosis, the first gains are usually clarity: understanding territory, positioning and next moves before producing more." },
  ],
};

export const videos = {
  title: "Videos and reflections.",
  subtitle: "A new front to bring ideas closer to the spoken word.",
  intro:
    "I am starting a video front for LinkedIn, with short reflections on leadership, AI, culture, content, decision and responsibility. This space will be updated with real recordings as they are published.",
  // Assumed placeholders: no video recorded yet.
  cards: [
    "Judgment in times of speed",
    "AI, decision and human responsibility",
    "What still builds trust?",
    "Culture, maturity and leadership",
  ],
  cta: { href: "https://www.linkedin.com/in/ibson-junior/", label: "Follow on LinkedIn" },
};

export const contact = {
  title: "Shall we talk?",
  subtitle:
    "For talks, mentoring, board work, interviews, panels or editorial projects, get in touch.",
  quickButtons: [
    "Invite for a talk",
    "Talk about mentoring",
    "Propose an interview",
    "Talk about board/advisory work",
  ],
  subjects: [
    "Talk",
    "Mentoring",
    "Board / advisory",
    "Interview",
    "Panel or event",
    "Editorial project",
    "Other subject",
  ],
  support: "If the conversation makes sense, I will get back with availability, context and next steps.",
  email: "contato@ibsonjunior.com.br",
  linkedin: "https://www.linkedin.com/in/ibson-junior/",
};

export const footer = {
  name: "Ibson Junior",
  line: "Consciousness, decision and responsibility in complex times.",
  complement:
    "Articles, talks, mentoring and conversations on leadership, AI, culture, communication, content and decision-making.",
};

// Archetypes as layers of editorial background art.
// TODO(asset): generate the final high-resolution artwork and save it in the paths below (webp).
// Until then, the components use a CSS texture fallback.
export const archetypes = {
  wolf: {
    src: "/assets/arquetipos/wolf-editorial.webp",
    alt: "Editorial artwork of a wolf representing territory, strategy and reading of the environment.",
  },
  owl: {
    src: "/assets/arquetipos/owl-editorial.webp",
    alt: "Editorial artwork of an owl representing discernment, vision and wisdom.",
  },
  seahorse: {
    src: "/assets/arquetipos/moon-network.webp",
    alt: "Editorial artwork of a seahorse representing adaptation, care and balance.",
  },
};
