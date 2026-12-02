// Microcopy de interface (não vem de content.ts): botões, rótulos e textos curtos.
import { normalizeLocale } from "./utils";

type UIStrings = {
  footerNavigate: string;
  footerConnect: string;
  footerEmail: string;
  footerInviteTalk: string;
  footerTalkMentoring: string;
  footerAbout: string;
  footerPress: string;
  footerRights: string;
  footerTagline: string;
  footerCtaTitle: string;
  footerCtaBtn: string;
  kickerDepoimentos: string;
  depoTitle: string;
  depoNote: string;
  depoRec: string;
  depoComment: string;
  depoCta: string;
  recTitle: string;
  recSub: string;
  recNote: string;
  recDestaque: string;
  recPerfil: string;
  credKicker: string;
  credTitle: string;
  credNote: string;
  credItems: { name: string; role: string; href?: string }[];
  connectLinkedin: string;
  menuTagline: string;
  postsKicker: string;
  postsSeeAll: string;
  postsHint: string;
  artigosKicker: string;
  artigosLatest: string;
  artigosSeeAll: string;
  libraryKicker: string;
  libraryHome: string;
  libraryMostRecent: string;
  readArticle: string;
  articleBackAll: string;
  articleBy: string;
  articleReadingOf: string;
  articleSeeAll: string;
  articleShare: string;
  articleTranslate: string;
  articleTranslateTo: string;
  articleCtaTitle: string;
  articleCtaText: string;
  articleCtaButton: string;
  articleRelatedTitle: string;
  breadcrumbHome: string;
  aboutMore: string;
  lpThemes: string;
  lpFormats: string;
  lpDurations: string;
  lpTalksCta: string;
  lpSeeThemes: string;
  lpTalksSeoTitle: string;
  lpTalksSeoDesc: string;
  lpMentoriaCta: string;
  lpMentoriaSeoTitle: string;
  lpMentoriaSeoDesc: string;
  lpSeeTalks: string;
  lpSeeMentoria: string;
  lpExploreMore: string;
  lpFaqTitle: string;
  articleFaqTitle: string;
  exploreByTheme: string;
  cookieTitle: string;
  cookieText: string;
  cookieAccept: string;
  cookieRefuse: string;
  privacyPolicy: string;
  kickerSobre: string;
  kickerCases: string;
  kickerGaleria: string;
  kickerMentoria: string;
  kickerRepertorio: string;
  kickerPalestras: string;
  kickerVideos: string;
  kickerContato: string;
  ctaWhats: string;
  waAria: string;
  waPrefill: string;
  waPrefillMentoria: string;
  casesLearnLabel: string;
  casesViews: string;
  pubsLabel: string;
  videosWip: string;
  videoTag: string;
  followFacebook: string;
  proliferSince: string;
  formName: string;
  formCompany: string;
  formEmail: string;
  formWhats: string;
  formSubject: string;
  formMessage: string;
  formSend: string;
  formSuccess: string;
  mentWhatIs: string;
  mentWhoFor: string;
  mentTopics: string;
  proliferH2: string;
  proliferLiveTitle: string;
  proliferLiveText: string;
  themeLabel: string;
  brandTagline: string;
  heroScrollLabel: string;
  heroScrollAria: string;
  galleryClose: string;
  galleryPrev: string;
  galleryNext: string;
  postsCardAria: string;
  portraitAlt: string;
  galleryAlt: string;
};

const UI: Record<"pt" | "es" | "en", UIStrings> = {
  pt: {
    footerNavigate: "Navegar",
    footerConnect: "Conectar",
    footerEmail: "E-mail ↗",
    footerInviteTalk: "Convidar para palestra",
    footerTalkMentoring: "Falar sobre mentoria",
    footerAbout: "Sobre mim",
    footerPress: "Imprensa",
    footerRights: "© 2026 IBSON JUNIOR · SITE OFICIAL",
    footerTagline: "CONSCIÊNCIA · LIDERANÇA · DECISÃO",
    footerCtaTitle: "Vamos levar mais critério à sua próxima decisão?",
    footerCtaBtn: "Vamos nos conectar",
    kickerDepoimentos: "Depoimentos",
    depoTitle: "O que dizem quem trabalhou comigo.",
    depoNote: "Recortes reais do LinkedIn: recomendações e comentários publicados por líderes, colegas e parceiros.",
    depoRec: "Recomendação",
    depoComment: "Comentário",
    depoCta: "Ver no LinkedIn",
    recTitle: "Recomendações.",
    recSub: "Recomendações e comentários publicados no LinkedIn por quem liderou, foi liderado ou dividiu projetos com o Ibson.",
    recNote: "Depoimentos no idioma original",
    recDestaque: "Destaque",
    recPerfil: "Ver perfil no LinkedIn ↗",
    credKicker: "Trajetória comprovável",
    credTitle: "Operações reais: construídas, lideradas e vendidas.",
    credNote: "Não é retórica. Cada frente abaixo existe, e pode ser conferida.",
    credItems: [
      { name: "Futmarketing", role: "Cofundador, CEO e CSO · operação vendida", href: "https://es-us.finanzas.yahoo.com/noticias/compra-millonaria-gigante-medios-marketing-090600505.html" },
      { name: "WolfLife", role: "Fundador · vendida em 2025", href: "https://wolflife.com.br/" },
      { name: "ProliferArte", role: "Fundador · desde 2008", href: "https://www.facebook.com/ProliferArte/" },
      { name: "Antenados no Futebol", role: "Criador da marca", href: "https://www.antenadosnofutebol.com.br/" },
      { name: "Board Academy", role: "Conselheiro Consultivo" },
    ],
    connectLinkedin: "Conecte-se comigo no LinkedIn",
    menuTagline: "IBSONJUNIOR.COM.BR · CONSCIÊNCIA · DECISÃO · RESPONSABILIDADE",
    postsKicker: "LinkedIn",
    postsSeeAll: "Ver todos ↗",
    postsHint: "Ver no LinkedIn ↗",
    artigosKicker: "Artigos",
    artigosLatest: "Os mais recentes",
    artigosSeeAll: "Ver todos os artigos",
    libraryKicker: "Biblioteca",
    libraryHome: "‹ Início",
    libraryMostRecent: "Mais recente",
    readArticle: "Ler artigo →",
    articleBackAll: "‹ Todos os artigos",
    articleBy: "Por",
    articleReadingOf: "de leitura",
    articleSeeAll: "Ver todos os artigos",
    articleShare: "Compartilhar no LinkedIn ↗",
    articleTranslate: "Traduzir",
    articleTranslateTo: "Ler em outro idioma",
    articleCtaTitle: "A conversa não termina aqui.",
    articleCtaText: "Se o texto deixou uma pergunta no ar, o lugar de responder é lá. Comentários, discordâncias e outras leituras são bem-vindos no post original.",
    articleCtaButton: "Participar da conversa",
    articleRelatedTitle: "Você pode se interessar também",
    breadcrumbHome: "Início",
    aboutMore: "Saiba mais sobre mim",
    lpThemes: "Temas das palestras",
    lpFormats: "Formatos",
    lpDurations: "Durações",
    lpTalksCta: "Leve essa conversa para a sua organização",
    lpSeeThemes: "Ver os temas",
    lpTalksSeoTitle: "Palestrante executivo e estratégico | Ibson Junior",
    lpTalksSeoDesc:
      "Contrate Ibson Junior, palestrante executivo e estratégico, para palestras corporativas sobre decisão, IA com julgamento humano, cultura, comunicação e liderança. Porto Alegre, Brasil e online.",
    lpMentoriaCta: "Vamos transformar seu repertório em direção",
    lpMentoriaSeoTitle: "Mentoria executiva individual | Ibson Junior",
    lpMentoriaSeoDesc:
      "Mentoria executiva individual e online com Ibson Junior: posicionamento, marca pessoal, comunicação executiva, LinkedIn estratégico e decisão, para líderes e executivos no Brasil.",
    lpSeeTalks: "Ver palestras",
    lpSeeMentoria: "Ver mentoria",
    lpExploreMore: "Continue explorando",
    lpFaqTitle: "Perguntas frequentes",
    articleFaqTitle: "Entendendo melhor alguns pontos",
    exploreByTheme: "Explore por tema",
    cookieTitle: "Aviso de cookies",
    cookieText: "Usamos cookies para entender como o site é usado e melhorar sua experiência. Você decide.",
    cookieAccept: "Aceitar",
    cookieRefuse: "Recusar",
    privacyPolicy: "Política de privacidade",
    kickerSobre: "Sobre",
    kickerCases: "Cases & Trajetória",
    kickerGaleria: "Últimos acontecimentos",
    kickerMentoria: "Mentoria",
    kickerRepertorio: "Repertório",
    kickerPalestras: "Palestras",
    kickerVideos: "Vídeos",
    kickerContato: "Contato",
    ctaWhats: "Falar no WhatsApp",
    waAria: "Abrir conversa no WhatsApp",
    waPrefill: "Olá, Ibson! Vim pelo seu site.",
    waPrefillMentoria: "Olá, Ibson! Vim pela página de mentoria e queria começar com um diagnóstico.",
    casesLearnLabel: "O que fica.",
    casesViews: "visualizações",
    pubsLabel: "Publicações e coletâneas",
    videosWip: "Em construção",
    videoTag: "Reflexão em vídeo",
    followFacebook: "Seguir no Facebook",
    proliferSince: "desde 2008",
    formName: "Nome",
    formCompany: "Empresa",
    formEmail: "E-mail",
    formWhats: "WhatsApp",
    formSubject: "Assunto",
    formMessage: "Mensagem",
    formSend: "Enviar mensagem",
    formSuccess: "Mensagem enviada. Obrigado, retorno em breve com disponibilidade e próximos passos.",
    mentWhatIs: "O que é",
    mentWhoFor: "Para quem é",
    mentTopics: "O que pode ser trabalhado",
    proliferH2: "Cultura, comunidade e o primeiro laboratório de audiência.",
    proliferLiveTitle: "A ProliferArte é um movimento vivo.",
    proliferLiveText: "Acompanhe as publicações, os artistas e a comunidade na página oficial.",
    themeLabel: "Tema",
    brandTagline: "Conteúdo · Liderança · Decisão",
    heroScrollLabel: "Role",
    heroScrollAria: "Descer",
    galleryClose: "Fechar",
    galleryPrev: "Anterior",
    galleryNext: "Próxima",
    postsCardAria: "Abrir post no LinkedIn",
    portraitAlt: "Ibson Junior, executivo de conteúdo, liderança e comunicação",
    galleryAlt: "Aparição recente de Ibson Junior",
  },
  es: {
    footerNavigate: "Navegar",
    footerConnect: "Conectar",
    footerEmail: "Correo ↗",
    footerInviteTalk: "Invitar a una charla",
    footerTalkMentoring: "Hablar sobre mentoría",
    footerAbout: "Sobre mí",
    footerPress: "Prensa",
    footerRights: "© 2026 IBSON JUNIOR · SITIO OFICIAL",
    footerTagline: "CONCIENCIA · LIDERAZGO · DECISIÓN",
    footerCtaTitle: "¿Llevamos más criterio a tu próxima decisión?",
    footerCtaBtn: "Conectemos",
    kickerDepoimentos: "Testimonios",
    depoTitle: "Lo que dicen quienes trabajaron conmigo.",
    depoNote: "Recortes reales de LinkedIn: recomendaciones y comentarios publicados por líderes, colegas y socios.",
    depoRec: "Recomendación",
    depoComment: "Comentario",
    depoCta: "Ver en LinkedIn",
    recTitle: "Recomendaciones.",
    recSub: "Recomendaciones y comentarios publicados en LinkedIn por quienes lideraron, fueron liderados o compartieron proyectos con Ibson.",
    recNote: "Testimonios en el idioma original",
    recDestaque: "Destacado",
    recPerfil: "Ver perfil en LinkedIn ↗",
    credKicker: "Trayectoria comprobable",
    credTitle: "Operaciones reales: construidas, lideradas y vendidas.",
    credNote: "No es retórica. Cada frente de abajo existe y se puede comprobar.",
    credItems: [
      { name: "Futmarketing", role: "Cofundador, CEO y CSO · operación vendida", href: "https://es-us.finanzas.yahoo.com/noticias/compra-millonaria-gigante-medios-marketing-090600505.html" },
      { name: "WolfLife", role: "Fundador · vendida en 2025", href: "https://wolflife.com.br/" },
      { name: "ProliferArte", role: "Fundador · desde 2008", href: "https://www.facebook.com/ProliferArte/" },
      { name: "Antenados no Futebol", role: "Creador de la marca", href: "https://www.antenadosnofutebol.com.br/" },
      { name: "Board Academy", role: "Consejero Consultivo" },
    ],
    connectLinkedin: "Conéctate conmigo en LinkedIn",
    menuTagline: "IBSONJUNIOR.COM.BR · CONCIENCIA · DECISIÓN · RESPONSABILIDAD",
    postsKicker: "LinkedIn",
    postsSeeAll: "Ver todos ↗",
    postsHint: "Ver en LinkedIn ↗",
    artigosKicker: "Artículos",
    artigosLatest: "Los más recientes",
    artigosSeeAll: "Ver todos los artículos",
    libraryKicker: "Biblioteca",
    libraryHome: "‹ Inicio",
    libraryMostRecent: "Más reciente",
    readArticle: "Leer artículo →",
    articleBackAll: "‹ Todos los artículos",
    articleBy: "Por",
    articleReadingOf: "de lectura",
    articleSeeAll: "Ver todos los artículos",
    articleShare: "Compartir en LinkedIn ↗",
    articleTranslate: "Traducir",
    articleTranslateTo: "Leer en otro idioma",
    articleCtaTitle: "La conversación no termina aquí.",
    articleCtaText: "Si el texto dejó una pregunta en el aire, el lugar para responder está allí. Comentarios, desacuerdos y otras lecturas son bienvenidos en la publicación original.",
    articleCtaButton: "Unirse a la conversación",
    articleRelatedTitle: "También te puede interesar",
    breadcrumbHome: "Inicio",
    aboutMore: "Conoce más sobre mí",
    lpThemes: "Temas de las charlas",
    lpFormats: "Formatos",
    lpDurations: "Duraciones",
    lpTalksCta: "Lleva esta conversación a tu organización",
    lpSeeThemes: "Ver los temas",
    lpTalksSeoTitle: "Conferencista ejecutivo y estratégico | Ibson Junior",
    lpTalksSeoDesc:
      "Contrata a Ibson Junior, conferencista ejecutivo y estratégico, para charlas corporativas sobre decisión, IA con juicio humano, cultura, comunicación y liderazgo. Presencial y online.",
    lpMentoriaCta: "Transformemos tu repertorio en dirección",
    lpMentoriaSeoTitle: "Mentoría ejecutiva individual | Ibson Junior",
    lpMentoriaSeoDesc:
      "Mentoría ejecutiva individual y online con Ibson Junior: posicionamiento, marca personal, comunicación ejecutiva, LinkedIn estratégico y decisión, para líderes y ejecutivos.",
    lpSeeTalks: "Ver charlas",
    lpSeeMentoria: "Ver mentoría",
    lpExploreMore: "Sigue explorando",
    lpFaqTitle: "Preguntas frecuentes",
    articleFaqTitle: "Entendiendo mejor algunos puntos",
    exploreByTheme: "Explora por tema",
    cookieTitle: "Aviso de cookies",
    cookieText: "Usamos cookies para entender cómo se usa el sitio y mejorar tu experiencia. Tú decides.",
    cookieAccept: "Aceptar",
    cookieRefuse: "Rechazar",
    privacyPolicy: "Política de privacidad",
    kickerSobre: "Sobre mí",
    kickerCases: "Casos y trayectoria",
    kickerGaleria: "Últimos acontecimientos",
    kickerMentoria: "Mentoría",
    kickerRepertorio: "Repertorio",
    kickerPalestras: "Charlas",
    kickerVideos: "Vídeos",
    kickerContato: "Contacto",
    ctaWhats: "Hablar por WhatsApp",
    waAria: "Abrir conversación en WhatsApp",
    waPrefill: "¡Hola, Ibson! Vine por tu sitio.",
    waPrefillMentoria: "¡Hola, Ibson! Vine por la página de mentoría y quería empezar con un diagnóstico.",
    casesLearnLabel: "Lo que queda.",
    casesViews: "visualizaciones",
    pubsLabel: "Publicaciones y colecciones",
    videosWip: "En construcción",
    videoTag: "Reflexión en video",
    followFacebook: "Seguir en Facebook",
    proliferSince: "desde 2008",
    formName: "Nombre",
    formCompany: "Empresa",
    formEmail: "Correo",
    formWhats: "WhatsApp",
    formSubject: "Asunto",
    formMessage: "Mensaje",
    formSend: "Enviar mensaje",
    formSuccess: "Mensaje enviado. Gracias, responderé pronto con disponibilidad y próximos pasos.",
    mentWhatIs: "Qué es",
    mentWhoFor: "Para quién es",
    mentTopics: "Qué se puede trabajar",
    proliferH2: "Cultura, comunidad y el primer laboratorio de audiencia.",
    proliferLiveTitle: "ProliferArte es un movimiento vivo.",
    proliferLiveText: "Sigue las publicaciones, los artistas y la comunidad en la página oficial.",
    themeLabel: "Tema",
    brandTagline: "Contenido · Liderazgo · Decisión",
    heroScrollLabel: "Baja",
    heroScrollAria: "Bajar",
    galleryClose: "Cerrar",
    galleryPrev: "Anterior",
    galleryNext: "Siguiente",
    postsCardAria: "Abrir publicación en LinkedIn",
    portraitAlt: "Ibson Junior, ejecutivo de contenido, liderazgo y comunicación",
    galleryAlt: "Aparición reciente de Ibson Junior",
  },
  en: {
    footerNavigate: "Navigate",
    footerConnect: "Connect",
    footerEmail: "Email ↗",
    footerInviteTalk: "Invite to a talk",
    footerTalkMentoring: "Talk about mentoring",
    footerAbout: "About me",
    footerPress: "Press",
    footerRights: "© 2026 IBSON JUNIOR · OFFICIAL SITE",
    footerTagline: "AWARENESS · LEADERSHIP · DECISION",
    footerCtaTitle: "Ready to bring more judgment to your next decision?",
    footerCtaBtn: "Let's connect",
    kickerDepoimentos: "Testimonials",
    depoTitle: "What people who worked with me say.",
    depoNote: "Real excerpts from LinkedIn: recommendations and comments posted by leaders, colleagues and partners.",
    depoRec: "Recommendation",
    depoComment: "Comment",
    depoCta: "See on LinkedIn",
    recTitle: "Recommendations.",
    recSub: "Recommendations and comments posted on LinkedIn by people who led, were led by or shared projects with Ibson.",
    recNote: "Testimonials in their original language",
    recDestaque: "Featured",
    recPerfil: "View LinkedIn profile ↗",
    credKicker: "Track record you can verify",
    credTitle: "Real operations: built, led and sold.",
    credNote: "Not rhetoric. Every item below is real, and you can check it.",
    credItems: [
      { name: "Futmarketing", role: "Co-founder, CEO & CSO · acquired", href: "https://es-us.finanzas.yahoo.com/noticias/compra-millonaria-gigante-medios-marketing-090600505.html" },
      { name: "WolfLife", role: "Founder · acquired in 2025", href: "https://wolflife.com.br/" },
      { name: "ProliferArte", role: "Founder · since 2008", href: "https://www.facebook.com/ProliferArte/" },
      { name: "Antenados no Futebol", role: "Brand creator", href: "https://www.antenadosnofutebol.com.br/" },
      { name: "Board Academy", role: "Advisory Board Member" },
    ],
    connectLinkedin: "Connect with me on LinkedIn",
    menuTagline: "IBSONJUNIOR.COM.BR · AWARENESS · DECISION · RESPONSIBILITY",
    postsKicker: "LinkedIn",
    postsSeeAll: "See all ↗",
    postsHint: "View on LinkedIn ↗",
    artigosKicker: "Articles",
    artigosLatest: "The latest",
    artigosSeeAll: "See all articles",
    libraryKicker: "Library",
    libraryHome: "‹ Home",
    libraryMostRecent: "Latest",
    readArticle: "Read article →",
    articleBackAll: "‹ All articles",
    articleBy: "By",
    articleReadingOf: "read",
    articleSeeAll: "See all articles",
    articleShare: "Share on LinkedIn ↗",
    articleTranslate: "Translate",
    articleTranslateTo: "Read in another language",
    articleCtaTitle: "The conversation does not end here.",
    articleCtaText: "If the piece left a question in the air, the place to answer it is there. Comments, disagreements and other readings are welcome on the original post.",
    articleCtaButton: "Join the conversation",
    articleRelatedTitle: "You might also be interested",
    breadcrumbHome: "Home",
    aboutMore: "More about me",
    lpThemes: "Talk topics",
    lpFormats: "Formats",
    lpDurations: "Durations",
    lpTalksCta: "Bring this conversation to your organization",
    lpSeeThemes: "See the topics",
    lpTalksSeoTitle: "Executive and strategic keynote speaker | Ibson Junior",
    lpTalksSeoDesc:
      "Hire Ibson Junior, an executive and strategic keynote speaker, for corporate talks on decision, AI with human judgment, culture, communication and leadership. In person and online.",
    lpMentoriaCta: "Let's turn your repertoire into direction",
    lpMentoriaSeoTitle: "One-on-one executive mentoring | Ibson Junior",
    lpMentoriaSeoDesc:
      "One-on-one, online executive mentoring with Ibson Junior: positioning, personal brand, executive communication, strategic LinkedIn and decision, for leaders and executives.",
    lpSeeTalks: "See talks",
    lpSeeMentoria: "See mentoring",
    lpExploreMore: "Keep exploring",
    lpFaqTitle: "Frequently asked questions",
    articleFaqTitle: "A closer look at a few points",
    exploreByTheme: "Explore by topic",
    cookieTitle: "Cookie notice",
    cookieText: "We use cookies to understand how the site is used and improve your experience. You decide.",
    cookieAccept: "Accept",
    cookieRefuse: "Decline",
    privacyPolicy: "Privacy policy",
    kickerSobre: "About",
    kickerCases: "Cases & Journey",
    kickerGaleria: "Latest happenings",
    kickerMentoria: "Mentoring",
    kickerRepertorio: "Repertoire",
    kickerPalestras: "Talks",
    kickerVideos: "Videos",
    kickerContato: "Contact",
    ctaWhats: "Chat on WhatsApp",
    waAria: "Open WhatsApp chat",
    waPrefill: "Hi, Ibson! I came from your site.",
    waPrefillMentoria: "Hi, Ibson! I came from the mentoring page and I'd like to start with a diagnosis.",
    casesLearnLabel: "What stays.",
    casesViews: "views",
    pubsLabel: "Publications and collections",
    videosWip: "In progress",
    videoTag: "Video reflection",
    followFacebook: "Follow on Facebook",
    proliferSince: "since 2008",
    formName: "Name",
    formCompany: "Company",
    formEmail: "Email",
    formWhats: "WhatsApp",
    formSubject: "Subject",
    formMessage: "Message",
    formSend: "Send message",
    formSuccess: "Message sent. Thank you, I will reply soon with availability and next steps.",
    mentWhatIs: "What it is",
    mentWhoFor: "Who it is for",
    mentTopics: "What we can work on",
    proliferH2: "Culture, community and the first audience laboratory.",
    proliferLiveTitle: "ProliferArte is a living movement.",
    proliferLiveText: "Follow the publications, artists and community on the official page.",
    themeLabel: "Theme",
    brandTagline: "Content · Leadership · Decision",
    heroScrollLabel: "Scroll",
    heroScrollAria: "Scroll down",
    galleryClose: "Close",
    galleryPrev: "Previous",
    galleryNext: "Next",
    postsCardAria: "Open post on LinkedIn",
    portraitAlt: "Ibson Junior, content, leadership and communication executive",
    galleryAlt: "Recent appearance of Ibson Junior",
  },
};

export function t(locale?: string | null): UIStrings {
  return UI[normalizeLocale(locale)];
}
