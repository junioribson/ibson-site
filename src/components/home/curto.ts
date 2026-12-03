// Versões enxutas, SÓ PARA A HOME v6, de textos longos que também alimentam outras
// partes do site (src/data/content*.ts continua intacto, então páginas internas não
// mudam). Mesmos fatos, números, nomes e links; tom preservado. Revisão do Ibson em
// modernizacao/fase3/diff-copy.md.
import type { Locale } from "../../i18n/utils";

const L = {
  li: '<a href="https://www.linkedin.com/in/ibson-junior/" target="_blank" rel="noopener">Ibson Junior</a>',
  wolf: '<strong><a href="https://wolflife.com.br/" target="_blank" rel="noopener">WolfLife</a></strong>',
  pro: '<strong><a href="https://www.facebook.com/ProliferArte/" target="_blank" rel="noopener">ProliferArte</a></strong>',
  yahoo: (t: string) => `<strong><a href="https://es-us.finanzas.yahoo.com/noticias/compra-millonaria-gigante-medios-marketing-090600505.html" target="_blank" rel="noopener">${t}</a></strong>`,
  ant: '<strong><a href="https://www.antenadosnofutebol.com.br/" target="_blank" rel="noopener">Antenados no Futebol</a></strong>',
};

const CURTO = {
  pt: {
    sobre: [
      `<strong>Ibson Lima dos Santos Junior</strong>, que assina como ${L.li}, é <strong>executivo de conteúdo, liderança e comunicação</strong>, com trajetória entre mídia digital, estratégia editorial, cultura, negócios digitais e construção de audiência.`,
      `Fundou a ${L.wolf}, ecossistema de comunidades digitais vendido em 2025, lidera a ${L.pro} desde 2008 e ${L.yahoo("cofundou e dirigiu a Futmarketing como CEO e CSO")}, da construção à venda da operação. Criou o site ${L.ant}, do nome à concepção inicial, e participou da chegada da <strong>Bolavip</strong> ao Brasil, entre 2017 e 2018.`,
      "De 2017 a 2026, viveu um ciclo de nove anos com a Futbol Sites, atravessando três mudanças de controle: de parceiro externo pela Futmarketing a Head of Digital Product no Brasil (2021) e Diretor de Conteúdo (2026), à frente de uma operação com mais de cem pessoas. Encerrou esse ciclo em outubro de 2026 e hoje atua em conselhos consultivos e como executivo independente.",
      "O fio condutor é a capacidade de <em>construir sentido em ambientes de alta complexidade</em>: audiência não se sustenta pelo volume, e sim pelo critério. É esse repertório que ele leva hoje para artigos, mentorias, palestras e conversas de conselho.",
    ],
    arquitetura: [
      "Desde 2008, Ibson Junior trabalha no ponto em que cultura, tecnologia, comportamento humano e distribuição se encontram. O que começou como uma comunidade cultural virou repertório para construir, liderar e escalar ativos digitais: redes sociais, sites, comunidades, vídeos e operações editoriais.",
      "Em conteúdo, o alcance é a parte visível. Antes dele existe uma arquitetura menos aparente: leitura de ambiente, audiência, formato, timing, narrativa, dados e responsabilidade editorial. Viralizar não é apenas entender algoritmo. É entender pessoas.",
      "O objetivo não é apenas alcançar mais gente. É construir mensagens, operações e decisões que façam sentido em escala.",
    ],
    futmarketing: [
      "Na Futmarketing, Ibson cofundou a empresa, atuou como CEO e CSO e participou da construção, do posicionamento e da venda de uma operação brasileira de mídia esportiva digital. A parceria com a Futbol Sites, iniciada em 2017 em paralelo à da 90min, abriu um ciclo de nove anos.",
      "Foram 1 bilhão de sessões em 2022 só no Bolavip Brasil. Em quase uma década, no futebol, cerca de 100 bilhões de impressões em redes sociais (audiências gerenciadas, não seguidores próprios). Criou ainda o site Antenados no Futebol, do nome à concepção, e participou da chegada da Bolavip ao Brasil, entre 2017 e 2018.",
      "A venda foi noticiada pelo Yahoo Finance, chancela externa da relevância do movimento.",
    ],
  },
  es: {
    sobre: [
      `<strong>Ibson Lima dos Santos Junior</strong>, que firma como ${L.li}, es <strong>ejecutivo de contenido, liderazgo y comunicación</strong>, con una trayectoria entre medios digitales, estrategia editorial, cultura, negocios digitales y construcción de audiencia.`,
      `Fundó ${L.wolf}, ecosistema de comunidades digitales vendido en 2025, lidera ${L.pro} desde 2008 y ${L.yahoo("cofundó y dirigió Futmarketing como CEO y CSO")}, de la construcción a la venta de la operación. Creó el sitio ${L.ant}, del nombre a la concepción inicial, y participó en la llegada de <strong>Bolavip</strong> a Brasil, entre 2017 y 2018.`,
      "De 2017 a 2026 vivió un ciclo de nueve años con Futbol Sites, a través de tres cambios de control: de socio externo por Futmarketing a Head of Digital Product en Brasil (2021) y Director de Contenido (2026), al frente de una operación con más de cien personas. Cerró ese ciclo en octubre de 2026 y hoy actúa en consejos consultivos y como ejecutivo independiente.",
      "El hilo conductor es la capacidad de <em>construir sentido en entornos de alta complejidad</em>: la audiencia no se sostiene por el volumen, sino por el criterio. Es ese repertorio el que lleva hoy a artículos, mentorías, charlas y conversaciones de consejo.",
    ],
    arquitetura: [
      "Desde 2008, Ibson Junior trabaja en el punto donde la cultura, la tecnología, el comportamiento humano y la distribución se encuentran. Lo que empezó como una comunidad cultural se convirtió en repertorio para construir, liderar y escalar activos digitales: redes sociales, sitios, comunidades, vídeos y operaciones editoriales.",
      "En contenido, el alcance es la parte visible. Antes de él existe una arquitectura menos aparente: lectura del entorno, audiencia, formato, timing, narrativa, datos y responsabilidad editorial. Viralizar no es solo entender el algoritmo. Es entender a las personas.",
      "El objetivo no es solo llegar a más gente. Es construir mensajes, operaciones y decisiones que tengan sentido a escala.",
    ],
    futmarketing: [
      "En Futmarketing, Ibson cofundó la empresa, fue CEO y CSO y participó en la construcción, el posicionamiento y la venta de una operación brasileña de medios deportivos digitales. La alianza con Futbol Sites, iniciada en 2017 en paralelo a la de 90min, abrió un ciclo de nueve años.",
      "Fueron 1.000 millones de sesiones en 2022 solo en Bolavip Brasil. En casi una década, en el fútbol, cerca de 100.000 millones de impresiones en redes sociales (audiencias gestionadas, no seguidores propios). Creó además el sitio Antenados no Futebol, del nombre a la concepción, y participó en la llegada de Bolavip a Brasil, entre 2017 y 2018.",
      "La venta fue difundida por Yahoo Finance, aval externo de la relevancia del movimiento.",
    ],
  },
  en: {
    sobre: [
      `<strong>Ibson Lima dos Santos Junior</strong>, known professionally as ${L.li}, is a <strong>content, leadership and communication executive</strong>, with a path across digital media, editorial strategy, culture, digital business and audience building.`,
      `He founded ${L.wolf}, an ecosystem of digital communities sold in 2025, has led ${L.pro} since 2008 and ${L.yahoo("co-founded and led Futmarketing as CEO and CSO")}, from building the operation to its sale. He created the site ${L.ant}, from the name to the initial conception, and took part in bringing <strong>Bolavip</strong> to Brazil, between 2017 and 2018.`,
      "From 2017 to 2026 he lived a nine-year cycle with Futbol Sites, through three changes of control: from external partner through Futmarketing to Head of Digital Product in Brazil (2021) and Content Director (2026), leading an operation with more than one hundred people. He closed that cycle in October 2026 and today serves on advisory boards and works as an independent executive.",
      "The thread running through it is the ability to <em>build meaning in highly complex environments</em>: audience is not sustained by volume, but by judgment. That is the repertoire he now brings to articles, mentoring, talks and board conversations.",
    ],
    arquitetura: [
      "Since 2008, Ibson Junior has worked at the point where culture, technology, human behaviour and distribution meet. What began as a cultural community became the repertoire to build, lead and scale digital assets: social networks, websites, communities, video and editorial operations.",
      "In content, reach is the visible part. Before it there is a less apparent architecture: reading the environment, audience, format, timing, narrative, data and editorial responsibility. Going viral is not only about understanding the algorithm. It is about understanding people.",
      "The goal is not only to reach more people. It is to build messages, operations and decisions that make sense at scale.",
    ],
    futmarketing: [
      "At Futmarketing, Ibson co-founded the company, served as CEO and CSO and took part in the building, positioning and sale of a Brazilian digital sports media operation. The partnership with Futbol Sites, begun in 2017 alongside the one with 90min, opened a nine-year cycle.",
      "There were 1 billion sessions in 2022 on Bolavip Brasil alone. In almost a decade, in football, around 100 billion social media impressions (managed audiences, not his own followers). He also created the site Antenados no Futebol, from the name to the conception, and took part in bringing Bolavip to Brazil, between 2017 and 2018.",
      "The sale was reported by Yahoo Finance, external validation of the move's relevance.",
    ],
  },
} as const;

export const curto = (locale: Locale) => CURTO[locale];
