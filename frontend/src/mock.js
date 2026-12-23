// Mock data - all content & translations stored here
// This is the only place mock data lives so backend integration later is easy

export const ASSETS = {
  photo: '/media/tf.webp',
  nechMeRustLogo: '/media/nechmerust-logo.webp',
  impactlyLogo: '/media/impactly-logo.webp',
  csopLogo: '/media/csop-ostrov-logo.webp',
  skolaLogo: '/media/skola-pokojny-bojovnik-logo.jpg',
  vejcechvalovLogo: '/media/vejcechvalov-logo.svg',
  loukarunLogo: '/media/loukarun-logo.png',
};

export const CONTACT = {
  instagram: 'tony_figueroa_',
  instagramUrl: 'https://instagram.com/tony_figueroa_',
  email: 'antoninfigueroa@nechmerust.org',
};

export const PROJECTS = [
  {
    id: 'nechmerust',
    name: 'Nech mě růst',
    logo: ASSETS.nechMeRustLogo,
    website: 'https://www.nechmerust.org',
    instagram: '@nech_me_rust',
    instagramUrl: 'https://instagram.com/nech_me_rust',
    shot: '/media/work-nmr.webp',
    accent: '#d4a45a',
    year: '2021 — present',
    status: { cs: 'Aktivní', en: 'Active', ru: 'Активный', es: 'Activo' },
    title: {
      cs: 'Nech mě růst',
      en: 'Nech mě růst (Let Me Grow)',
      ru: 'Nech mě růst (Дай мне расти)',
      es: 'Nech mě růst (Déjame Crecer)',
    },
    tagline: {
      cs: 'Cesta vědomého růstu — propojení duše, přírody a moderní doby.',
      en: 'A path of conscious growth — bridging soul, nature, and the modern era.',
      ru: 'Путь осознанного роста — связь души, природы и современности.',
      es: 'Un camino de crecimiento consciente — uniendo alma, naturaleza y era moderna.',
    },
    description: {
      cs: 'Azyl a místo pro bytosti hledající návrat ke kořenům, autentickému já a přirozenému rytmu života. Sdílíme inspiraci, rituály a praktické nástroje pro každodenní život.',
      en: 'Animal sanctuary and community for those seeking a return to roots, the authentic self, and the natural rhythm of life. We share inspiration, rituals, and practical tools for everyday life.',
      ru: 'Платформа и сообщество для тех, кто ищет возвращения к корням, подлинному я и естественному ритму жизни.',
      es: 'Santuario animal y comunidad para quienes buscan el regreso a las raíces, al yo auténtico y al ritmo natural de la vida. Compartimos inspiración, rituales y herramientas prácticas para el día a día.',
    },
    summary: {
      cs: 'Tvorba a kompletní správa webu — hosting, doména, e-mail i obsah pro neziskovku.',
      en: 'Website build and full management — hosting, domain, e-mail and content for the nonprofit.',
      ru: 'Создание и полное ведение сайта — хостинг, домен, почта и контент для НКО.',
      es: 'Creación y gestión integral de la web — hosting, dominio, correo y contenido para la ONG.',
    },
  },
  {
    id: 'impactly',
    name: 'Impactly',
    logo: ASSETS.impactlyLogo,
    website: null,
    instagram: 'impactly.app',
    instagramUrl: 'https://www.instagram.com/impactly.app',
    accent: '#7fb069',
    year: '2025 — soon',
    status: { cs: 'V přípravě', en: 'In preparation', ru: 'В подготовке', es: 'En preparación' },
    title: {
      cs: 'Impactly',
      en: 'Impactly',
      ru: 'Impactly',
      es: 'Impactly',
    },
    tagline: {
      cs: 'Akce · Komunita · Přínos · Země. Technologie, která dává smysl.',
      en: 'Action · Community · Benefit · Earth. Technology that makes sense.',
      ru: 'Действие · Сообщество · Польза · Земля. Технологии со смыслом.',
      es: 'Acción · Comunidad · Beneficio · Tierra. Tecnología con sentido.',
    },
    description: {
      cs: 'Připravovaný projekt propojující komunitní akce, blockchain a měřitelný dopad na planetu. Každý dobrý skutek má svůj otisk — a my ho děláme viditelným.',
      en: 'An upcoming project connecting community action, blockchain, and measurable impact on the planet. Every good deed leaves a trace — we make it visible.',
      ru: 'Готовящийся проект, соединяющий действия сообщества, блокчейн и измеримое влияние на планету.',
      es: 'Un proyecto en preparación que conecta la acción comunitaria, blockchain y el impacto medible sobre el planeta. Cada buena acción deja una huella — nosotros la hacemos visible.',
    },
  },
  {
    id: 'csop',
    name: 'ČSOP Trosečníci Ostrov',
    logo: ASSETS.csopLogo,
    website: 'https://csoptrosecnici.cz',
    instagram: 'csoptrosecnici',
    instagramUrl: 'https://www.instagram.com/csoptrosecnici',
    shot: '/media/work-csop.webp',
    accent: '#6ea8c4',
    year: '2024 — present',
    status: { cs: 'Aktivní', en: 'Active', ru: 'Активный', es: 'Activo' },
    title: {
      cs: 'ČSOP Trosečníci Ostrov',
      en: 'Czech Union for Nature Conservation — Ostrov',
      ru: 'Чешский союз охраны природы — Остров',
      es: 'Unión Checa para la Conservación de la Naturaleza — Ostrov',
    },
    tagline: {
      cs: 'Ochrana přírody v regionu Lanškroun — Ostrov u Lanškrouna.',
      en: 'Nature protection in the Lanškroun region — Ostrov u Lanškrouna.',
      ru: 'Охрана природы в регионе Ланшкроун — Остров у Ланшкроуна.',
      es: 'Protección de la naturaleza en la región de Lanškroun — Ostrov u Lanškrouna.',
    },
    description: {
      cs: 'Práce v terénu, péče o krajinu, mapování biotopů a propojení místní komunity s přírodou. Konkrétní činy v konkrétním místě.',
      en: 'Field work, landscape care, biotope mapping, and connecting the local community with nature. Real actions in a real place.',
      ru: 'Полевая работа, забота о ландшафте, картирование биотопов и связь местного сообщества с природой.',
      es: 'Trabajo de campo, cuidado del paisaje, mapeo de biotopos y conexión de la comunidad local con la naturaleza. Acciones concretas en un lugar concreto.',
    },
    summary: {
      cs: 'Tvorba a správa webu pro ochranářský spolek — od návrhu po provoz i obsah.',
      en: 'Website build and management for a conservation group — from design to running it.',
      ru: 'Создание и ведение сайта для природоохранного объединения — от дизайна до эксплуатации.',
      es: 'Creación y gestión de la web para un grupo conservacionista — del diseño a la operación.',
    },
  },
];

// Realizace na míru — zobrazují se jako ukázky práce v sekci Služby (Tvorba webu),
// ne na hlavní stránce mezi vlastními projekty.
export const REALIZATIONS = [
  {
    id: 'skola-pokojny-bojovnik',
    name: 'Škola pokojný bojovník',
    logo: ASSETS.skolaLogo,
    website: 'https://www.skolapokojnybojovnik.cz',
    instagram: null,
    instagramUrl: null,
    accent: '#c0392b',
    year: '2024 — present',
    status: { cs: 'Aktivní', en: 'Active', ru: 'Активный', es: 'Activo' },
    title: {
      cs: 'Škola pokojný bojovník',
      en: 'Škola pokojný bojovník',
      ru: 'Škola pokojný bojovník',
      es: 'Škola pokojný bojovník',
    },
    tagline: {
      cs: 'Bojová umění pro děti i dospělé. Web, který roste s komunitou.',
      en: 'Martial arts for children and adults. A site that grows with the community.',
      ru: 'Боевые искусства для детей и взрослых. Сайт, растущий вместе с сообществом.',
      es: 'Artes marciales para niños y adultos. Una web que crece con la comunidad.',
    },
    description: {
      cs: 'Tvorba a správa webu pro školu bojových umění v Praze. Přehledný prezentační web s přihláškami, rozvrhem lekcí a aktualitami.',
      en: 'Website creation and management for a martial arts school in Prague. A clear presentation site with registrations, class schedule and news.',
      ru: 'Создание и ведение сайта для школы боевых искусств в Праге. Удобный презентационный сайт с записью, расписанием занятий и новостями.',
      es: 'Creación y gestión de web para una escuela de artes marciales en Praga. Un sitio claro con inscripciones, horario de clases y novedades.',
    },
    summary: {
      cs: 'Tvorba a přepsání webu, SEO i GEO, Search Console, Seznam a průběžná správa.',
      en: 'Website build and rewrite, SEO & GEO, Search Console, Seznam and ongoing management.',
      ru: 'Создание и переработка сайта, SEO и GEO, Search Console, Seznam и постоянное ведение.',
      es: 'Creación y reescritura de la web, SEO y GEO, Search Console, Seznam y gestión continua.',
    },
  },
  {
    id: 'vejcechvalov',
    name: 'Vejce Chvalov',
    logo: ASSETS.vejcechvalovLogo,
    website: 'https://www.vejcechvalov.cz',
    instagram: null,
    instagramUrl: null,
    accent: '#e8b84b',
    year: '2025 — present',
    status: { cs: 'Aktivní', en: 'Active', ru: 'Активный', es: 'Activo' },
    title: {
      cs: 'Vejce Chvalov + Vaječný deník',
      en: 'Vejce Chvalov + Egg Diary',
      ru: 'Vejce Chvalov + Яичный дневник',
      es: 'Vejce Chvalov + Diario de Huevos',
    },
    tagline: {
      cs: 'Živé zásoby vajec — databáze na míru, která promítá stav skladu přímo na web.',
      en: 'Live egg stock — a custom database that mirrors inventory state directly to the web.',
      ru: 'Живой склад яиц — база данных на заказ, отображающая состояние запасов прямо на сайте.',
      es: 'Stock de huevos en vivo — una base de datos a medida que refleja el inventario directamente en la web.',
    },
    description: {
      cs: 'Web a vlastní databázová aplikace pro malou farmu ve Chvalově. Vaječný deník v reálném čase sleduje stav skladu a automaticky ho zobrazuje zákazníkům na webu. Řešení na míru bez zbytečných systémů.',
      en: 'Website and custom database app for a small farm in Chvalov. The Egg Diary tracks stock in real time and automatically displays availability to customers on the site. Tailor-made, no unnecessary systems.',
      ru: 'Сайт и собственное приложение с базой данных для небольшой фермы в Хваловe. Яичный дневник отслеживает запасы в реальном времени и автоматически показывает наличие покупателям на сайте.',
      es: 'Web y aplicación de base de datos personalizada para una pequeña granja en Chvalov. El Diario de Huevos rastrea el inventario en tiempo real y muestra automáticamente la disponibilidad a los clientes en la web.',
    },
    summary: {
      cs: 'Web s vlastní databází (vaječný deník v reálném čase), správa domény i celkový provoz.',
      en: 'Website with a custom database (real-time egg diary), domain management and full operation.',
      ru: 'Сайт с собственной базой (яичный дневник в реальном времени), управление доменом и полное сопровождение.',
      es: 'Web con base de datos propia (diario de huevos en tiempo real), gestión del dominio y operación integral.',
    },
  },
  {
    id: 'loukarun',
    name: 'Louka Run',
    logo: ASSETS.loukarunLogo,
    website: 'https://www.nechmerust.org/loukarun',
    instagram: null,
    instagramUrl: null,
    accent: '#7cb342',
    year: '2026 — present',
    status: { cs: 'Aktivní', en: 'Active', ru: 'Активный', es: 'Activo' },
    title: {
      cs: 'Louka Run',
      en: 'Louka Run',
      ru: 'Louka Run',
      es: 'Louka Run',
    },
    tagline: {
      cs: 'Veselá běhací hra se skutečnými zvířátky z azylu Nech mě růst — celý výtěžek jde zvířatům.',
      en: 'A cheerful runner game with real animals from the Nech mě růst sanctuary — all proceeds go to the animals.',
      ru: 'Весёлый раннер с настоящими животными из приюта Nech mě růst — вся выручка идёт животным.',
      es: 'Un alegre juego de correr con animales reales del santuario Nech mě růst — toda la recaudación es para los animales.',
    },
    description: {
      cs: 'Endless runner ve stylu Temple Run: osel Karel, ovečka Pogo, kráva Avala a další skuteční obyvatelé azylu běží loukou, sadem i lesem, sbírají mrkvičky a mince. Kompletní vývoj hry — procedurální grafika v canvasu, zvuk přes WebAudio, PWA a vydání pro Google Play přes Capacitor.',
      en: 'A Temple Run–style endless runner: donkey Karel, sheep Pogo, cow Avala and other real sanctuary residents run through meadows, orchards and forests collecting carrots and coins. Full game development — procedural canvas graphics, WebAudio sound, PWA and a Google Play release via Capacitor.',
      ru: 'Бесконечный раннер в стиле Temple Run: осёл Карел, овечка Пого, корова Авала и другие настоящие обитатели приюта бегут лугом, садом и лесом, собирая морковки и монеты. Полная разработка игры — процедурная графика на canvas, звук через WebAudio, PWA и релиз в Google Play через Capacitor.',
      es: 'Un endless runner al estilo Temple Run: el burro Karel, la oveja Pogo, la vaca Avala y otros habitantes reales del santuario corren por prados, huertos y bosques recogiendo zanahorias y monedas. Desarrollo completo del juego — gráficos procedurales en canvas, sonido con WebAudio, PWA y lanzamiento en Google Play vía Capacitor.',
    },
    summary: {
      cs: 'Kompletní vývoj mobilní a webové hry — grafika, zvuk, PWA i vydání na Google Play. Výtěžek pro azyl.',
      en: 'Full web & mobile game development — graphics, sound, PWA and Google Play release. Proceeds support the sanctuary.',
      ru: 'Полная разработка веб- и мобильной игры — графика, звук, PWA и релиз в Google Play. Выручка — приюту.',
      es: 'Desarrollo completo del juego web y móvil — gráficos, sonido, PWA y lanzamiento en Google Play. La recaudación apoya al santuario.',
    },
  },
];

export const TRANSLATIONS = {
  cs: {
    nav: { about: 'O mně', projects: 'Projekty', services: 'Služby', mission: 'Poslání', tools: 'Nástroje', blog: 'Blog', contact: 'Kontakt' },
    hero: {
      eyebrow: 'Antonín Figueroa',
      title: 'Tam, kde se kořeny\npotkávají s kódem.',
      subtitle: 'Jsem vývojář a spolutvůrce neziskovky, který věří, že kód i kořeny patří do jedné půdy. Vyvíjím projekty na průsečíku AI, blockchainu a ochrany přírody.',
      cta1: 'Prozkoumat projekty',
      cta2: 'Spojit se',
      scanLabel: 'SCAN ACTIVE',
      coords: "LAT 49°47'41 N · LON 15°23'25 E",
      sigBlock: 'SIGNATURE: A.F. // ID 0xAF-1988',
    },
    about: {
      kicker: 'Kdo jsem',
      title: 'Most mezi prastarým a budoucím.',
      p1: 'Jsem Antonín Figueroa — vývojář, spolutvůrce platformy Nech mě růst a terénní ochránce přírody v ČSOP Trosečníci Ostrov. Žiji na rozhraní dvou světů: s rukama v hlíně a myslí v kódu.',
      p2: 'Vyvíjím projekty na průsečíku přírody a technologie — od Impactly, aplikace využívající blockchain ke zviditelnění dobrých skutků, přes ochranu biotopů v regionu Lanškroun, až po AI nástroje pro vědomé žití.',
      p3: 'Nápad bez spojení zůstane snem. Pokud cítíš, že naše cesty mohou jít kousek spolu — napiš mi.',
    },
    mission: {
      kicker: 'Poslání',
      title: 'Příroda a spiritualita.\nKód a vědomí.',
      body: 'Přesvědčení je jednoduché: moderní nástroje musí sloužit životu, ne ho nahradit. AI nám může pomoci naslouchat lesu. Blockchain může učinit dobré skutky viditelnými. A tělo v přírodě nás vrací k tomu podstatnému.',
      pillars: [
        { title: 'Příroda', text: 'Krajina, půda, voda, divoká místa — péče o to, co tu bylo dřív než my.' },
        { title: 'Duch', text: 'Vědomé žití, ticho, rituál a autentická vnitřní cesta.' },
        { title: 'Technologie', text: 'AI, blockchain a otevřené nástroje ve službě životu a planetě.' },
      ],
    },
    projects: {
      kicker: 'Co tvořím',
      title: 'Projekty',
      visit: 'Navštívit',
      ig: 'Instagram',
      soon: 'Brzy',
    },
    contact: {
      kicker: 'Spojení',
      title: 'Máš otázku?\nChceš mě kontaktovat?',
      subtitle: 'Zeptej se mě. Ať jde o radu, spolupráci nebo jen o sdílení toho, co tě těší.',
      name: 'Tvé jméno',
      email: 'E-mail',
      message: 'Tvá zpráva',
      send: 'Odeslat',
      sending: 'Odesílám…',
      sent: 'Odesláno — ozvu se ti.',
      error: 'Chyba při odesílání. Zkus to znovu nebo napiš přímo e-mailem.',
      orReach: 'Nebo přímo:',
    },
    cookies: {
      text: 'Tento web používá cookies pro anonymní statistiku návštěvnosti. Měřit začnu až s tvým souhlasem.',
      accept: 'Přijmout',
      decline: 'Odmítnout',
    },
    footer: {
      tagline: 'Kořeny v zemi. Vědomí v kódu.',
      rights: 'Všechna práva vyhrazena.',
    },
    pricing: {
      kicker: 'Služby',
      title: 'Postarám se\no celý váš web.',
      subtitle:
        'Web, hosting, doména, e-mail i obsah — všechno na jednom místě. Bez agentury, za ceny dostupné malým spolkům a neziskovkám.',
      statement:
        'Nejsem agentura. Jsem jeden člověk, který udrží pohromadě web, hosting, doménu, e-mail i obsah — a ví, co dělá.',
      forWhom:
        'Pracuji s moderními nástroji včetně AI. Výsledek: zlomek ceny agentury při zachované kvalitě. Pro malé spolky, neziskovky a každého, kdo nechce řešit techniku.',
      byAgreement: 'Cena dohodou',
      freeConsult: 'První konzultace zdarma',
      highlightBadge: 'Vše v jednom',
      refsLabel: 'Kde to běží',
      realizaceLabel: 'Ukázky realizací',
      back: '← Zpět na úvod',
      kindPausal: 'Měsíční paušál',
      kindProject: 'Jednorázově',
      kindHourly: 'Hodinová sazba',
      ctaHeading: 'Máte zájem nebo otázku?',
      ctaText:
        'Napište mi a domluvíme se. Nezavazujete se k ničemu — první konzultace je zdarma.',
      ctaButton: 'Napsat zprávu',
      comparison: {
        heading: 'Kolik za takové služby běžně účtují agentury',
        agencyCol: 'Agentura',
        meCol: 'U mě',
        rows: [
          { label: 'Správa webu / měsíc', agency: '2 000 – 5 000 Kč' },
          { label: 'Landing page', agency: '20 000 – 60 000 Kč' },
          { label: 'Firemní web', agency: '80 000 – 200 000 Kč' },
          { label: 'Hodinová sazba', agency: '1 000 – 2 500 Kč' },
        ],
        note: 'Ceny agentur jsou orientační průměr českého trhu — jen pro představu, o jakých částkách se běžně mluví. Já pevný ceník nemám. Cena u mě vzniká z domluvy: z toho, v jaké jste situaci a jaké řešení nakonec dává smysl.',
      },
      scopeNote: 'Nemám pevný ceník a ani ho mít nechci. Všechno je o domluvě — o vaší situaci, o tom, co skutečně potřebujete, a o řešení, na kterém se spolu shodneme. Detaily si klidně projdeme osobně nebo po telefonu.',
      barter: {
        heading: 'Nejste zastáncem peněz? Já také ne vždy.',
        text: 'Platit můžete klasicky penězi, ale klidně i Bitcoinem či jinou kryptoměnou. Nevylučuju ani spolupráci nebo výměnný obchod — služba za službu, pomoc s projektem, nebo třeba materiál pro Louku. Jsem otevřený všem způsobům; pokud máš zajímavý nápad, napiš mi a domluvíme se osobně.',
      },
      grants: {
        heading: 'Pomůžu i s granty',
        text: 'Spolky a neziskovky mají nárok na programy, o kterých často vůbec nevědí — Google for Nonprofits (včetně Ad Grants, tedy reklamy zdarma), Microsoft for Nonprofits, zvýhodněné licence a cloudové kredity. Umím pomoct s žádostí i s následným nastavením, ať už u mě něco dalšího objednáte, nebo ne.',
      },
      services: {
        'sprava-webu': {
          title: 'Správa webu',
          description:
            'Pravidelná péče o web — aktualizace, zálohy, bezpečnost, monitoring. Bez starostí.',
          tiers: {
            zakladni: {
              name: 'Základní',
              includes: [
                'Aktualizace systému a komponent webu',
                'Týdenní zálohy',
                'Monitoring dostupnosti',
                'Bezpečnostní kontrola',
              ],
            },
            standard: {
              name: 'Standard',
              includes: [
                'Vše ze základního',
                'Až 1 hodina drobných úprav v ceně',
                'Měsíční report',
                'Reakce do 48 hodin',
              ],
            },
            kompletni: {
              name: 'Kompletní péče',
              includes: [
                'Vše ze standardu',
                'Až 2 hodiny úprav v ceně',
                'Doména a hosting v ceně',
                'Pravidelná komunikace',
                'Reakce do 24 hodin',
              ],
            },
          },
        },
        'tvorba-webu': {
          title: 'Tvorba webu',
          description:
            'Nový web od návrhu po spuštění. Funkční, rychlý, přizpůsobený vašim potřebám.',
          items: {
            landing: {
              name: 'Landing page / jednoduchý web',
              note: 'Prezentační stránka, web spolku, osobní web.',
            },
            redesign: {
              name: 'Redesign existujícího webu',
              note: 'Nový vzhled a struktura na stávajícím obsahu.',
            },
            firemni: {
              name: 'Firemní nebo organizační web',
              note: 'Větší web s více sekcemi, formuláři a správou obsahu.',
            },
          },
        },
        'technicke-prace': {
          title: 'Technické práce',
          description:
            'Jednorázové technické úkony — nastavení, migrace, integrace, konzultace.',
          examples: [
            'Nastavení domény, DNS, SSL',
            'Migrace webu na nový hosting',
            'Nastavení Google Workspace nebo firemního e-mailu',
            'Organizace Google Drive',
            'Technická konzultace',
          ],
          note: 'Minimální fakturovaný čas: 1 hodina. První konzultace zdarma.',
        },
      },
    },
  },
  en: {
    nav: { about: 'About', projects: 'Projects', services: 'Services', mission: 'Mission', tools: 'Tools', blog: 'Blog', contact: 'Contact' },
    hero: {
      eyebrow: 'Antonín Figueroa',
      title: 'Where roots\nmeet the code.',
      subtitle: 'Developer and nonprofit co-creator who believes code and roots grow from the same soil. I build projects at the intersection of AI, blockchain, and nature conservation.',
      cta1: 'Explore projects',
      cta2: 'Get in touch',
      scanLabel: 'SCAN ACTIVE',
      coords: "LAT 49°47'41 N · LON 15°23'25 E",
      sigBlock: 'SIGNATURE: A.F. // ID 0xAF-1988',
    },
    about: {
      kicker: 'Who I am',
      title: 'A bridge between the ancient and the becoming.',
      p1: "I'm Antonín Figueroa — developer, co-creator of the platform Nech mě růst, and field conservationist with ČSOP Trosečníci Ostrov. I live on the boundary of two worlds: hands in the soil, mind in the code.",
      p2: 'I develop projects at the crossroads of nature and technology — from Impactly, an app using blockchain to make good deeds visible, to habitat conservation in the Lanškroun region, and AI tools for conscious living.',
      p3: 'An idea without connection remains a dream. If you feel our paths could cross for a while — reach out.',
    },
    mission: {
      kicker: 'Mission',
      title: 'Nature and spirit.\nCode and consciousness.',
      body: 'The conviction is simple: modern tools must serve life, not replace it. AI can help us listen to the forest. Blockchain can make good deeds visible. And a body in nature returns us to what truly matters.',
      pillars: [
        { title: 'Nature', text: 'Landscape, soil, water, wild places — stewardship of what was here before us.' },
        { title: 'Spirit', text: 'Conscious living, silence, ritual, and an authentic inner path.' },
        { title: 'Technology', text: 'AI, blockchain and open tools in service of life and the planet.' },
      ],
    },
    projects: {
      kicker: 'What I build',
      title: 'Projects',
      visit: 'Visit',
      ig: 'Instagram',
      soon: 'Soon',
    },
    contact: {
      kicker: 'Connection',
      title: 'Have a question?\nWant to reach out?',
      subtitle: 'Ask me. Whether for advice, collaboration, or simply to share what delights you.',
      name: 'Your name',
      email: 'Email',
      message: 'Your message',
      send: 'Send',
      sending: 'Sending…',
      sent: 'Sent — I will reply.',
      error: 'Sending failed. Try again or write me directly by email.',
      orReach: 'Or directly:',
    },
    cookies: {
      text: 'This site uses cookies for anonymous visit statistics. Measuring starts only with your consent.',
      accept: 'Accept',
      decline: 'Decline',
    },
    footer: {
      tagline: 'Roots in the earth. Awareness in the code.',
      rights: 'All rights reserved.',
    },
    pricing: {
      kicker: 'Services',
      title: 'I take care\nof your whole site.',
      subtitle:
        'Website, hosting, domain, email and content — all in one place. No agency, at prices small clubs and nonprofits can afford.',
      statement:
        "I'm not an agency. I'm one person who keeps your website, hosting, domain, email and content together — and knows what he's doing.",
      forWhom:
        "I work with modern tools, including AI. The result: a fraction of an agency's price, with the quality kept. For small clubs, nonprofits and anyone who'd rather not deal with the tech.",
      byAgreement: 'Price by agreement',
      freeConsult: 'First consultation free',
      highlightBadge: 'All in one',
      refsLabel: 'Where it runs',
      realizaceLabel: 'Selected work',
      back: '← Back home',
      kindPausal: 'Monthly retainer',
      kindProject: 'One-off project',
      kindHourly: 'Hourly rate',
      ctaHeading: 'Interested, or have a question?',
      ctaText:
        "Write to me and we'll figure it out. No commitment — the first consultation is free.",
      ctaButton: 'Send a message',
      comparison: {
        heading: 'What agencies normally charge for this kind of work',
        agencyCol: 'Agency',
        meCol: 'With me',
        rows: [
          { label: 'Website care / month', agency: '2,000 – 5,000 Kč' },
          { label: 'Landing page', agency: '20,000 – 60,000 Kč' },
          { label: 'Company website', agency: '80,000 – 200,000 Kč' },
          { label: 'Hourly rate', agency: '1,000 – 2,500 Kč' },
        ],
        note: 'Agency prices are indicative averages for the Czech market — just to give you a sense of the sums usually involved. I have no fixed price list. With me the price comes out of a conversation: your situation, and the solution that ends up making sense.',
      },
      scopeNote: "I have no fixed price list, and I don't want one. It all comes down to an agreement — your situation, what you actually need, and the solution we settle on together. Happy to walk through the details in person or over the phone.",
      barter: {
        heading: 'Not a fan of money? Me neither — sometimes.',
        text: "You can pay the classic way with money, but also with Bitcoin or another cryptocurrency. I'm equally open to collaboration or barter — a service for a service, help with a project, or perhaps materials for Louka. I'm open to all options; if you have an interesting idea, write to me and we'll work something out in person.",
      },
      grants: {
        heading: 'I can help with grants too',
        text: 'Nonprofits and associations qualify for programmes they often have no idea about — Google for Nonprofits (including Ad Grants, i.e. free advertising), Microsoft for Nonprofits, discounted licences and cloud credits. I can help with the application and the setup afterwards, whether or not you order anything else from me.',
      },
      services: {
        'sprava-webu': {
          title: 'Website care',
          description:
            'Regular care for your site — updates, backups, security, monitoring. Worry-free.',
          tiers: {
            zakladni: {
              name: 'Basic',
              includes: [
                'System and website component updates',
                'Weekly backups',
                'Uptime monitoring',
                'Security check',
              ],
            },
            standard: {
              name: 'Standard',
              includes: [
                'Everything in Basic',
                'Up to 1 hour of small edits included',
                'Monthly report',
                'Response within 48 hours',
              ],
            },
            kompletni: {
              name: 'Complete care',
              includes: [
                'Everything in Standard',
                'Up to 2 hours of edits included',
                'Domain & hosting included',
                'Regular communication',
                'Response within 24 hours',
              ],
            },
          },
        },
        'tvorba-webu': {
          title: 'Web creation',
          description:
            'A new site from design to launch. Functional, fast, tailored to your needs.',
          items: {
            landing: {
              name: 'Landing page / simple site',
              note: 'A presentation page, club site, personal site.',
            },
            redesign: {
              name: 'Redesign of an existing site',
              note: 'New look and structure on your existing content.',
            },
            firemni: {
              name: 'Company or organisation site',
              note: 'A larger site with more sections, forms and content management.',
            },
          },
        },
        'technicke-prace': {
          title: 'Technical work',
          description:
            'One-off technical tasks — setup, migration, integration, consulting.',
          examples: [
            'Domain, DNS and SSL setup',
            'Website migration to new hosting',
            'Google Workspace or company email setup',
            'Google Drive organisation',
            'Technical consultation',
          ],
          note: 'Minimum billed time: 1 hour. First consultation free.',
        },
      },
    },
  },
  ru: {
    nav: { about: 'Обо мне', projects: 'Проекты', services: 'Услуги', mission: 'Миссия', tools: 'Инструменты', blog: 'Блог', contact: 'Контакт' },
    hero: {
      eyebrow: 'Антонин Фигероа',
      title: 'Там, где корни\nвстречают код.',
      subtitle: 'Разработчик и соавтор некоммерческой организации, убеждённый, что код и корни растут из одной почвы. Создаю проекты на пересечении ИИ, блокчейна и защиты природы.',
      cta1: 'К проектам',
      cta2: 'Связаться',
      scanLabel: 'СКАН АКТИВЕН',
      coords: "ШИР 49°47'41 С · ДОЛ 15°23'25 В",
      sigBlock: 'ПОДПИСЬ: A.F. // ID 0xAF-1988',
    },
    about: {
      kicker: 'Кто я',
      title: 'Мост между древним и становящимся.',
      p1: 'Я — Антонин Фигероа: разработчик, соавтор платформы Nech mě růst и полевой защитник природы в ČSOP Trosečníci Ostrov. Живу на границе двух миров: руки в земле, разум в коде.',
      p2: 'Создаю проекты на стыке природы и технологий — от Impactly, приложения на блокчейне для видимого воздействия на мир, до охраны биотопов в регионе Ланшкроун и ИИ-инструментов для осознанной жизни.',
      p3: 'Идея без связи остаётся мечтой. Если чувствуешь, что наши пути могут пересечься — напиши мне.',
    },
    mission: {
      kicker: 'Миссия',
      title: 'Природа и дух.\nКод и сознание.',
      body: 'Убеждение простое: современные инструменты должны служить жизни, а не заменять её. ИИ может помочь нам слышать лес. Блокчейн может сделать добрые дела видимыми. А тело в природе возвращает нас к главному.',
      pillars: [
        { title: 'Природа', text: 'Ландшафт, почва, вода, дикие места — забота о том, что было до нас.' },
        { title: 'Дух', text: 'Осознанная жизнь, тишина, ритуал и подлинный внутренний путь.' },
        { title: 'Технологии', text: 'ИИ, блокчейн и открытые инструменты на службе жизни и планеты.' },
      ],
    },
    projects: {
      kicker: 'Что я создаю',
      title: 'Проекты',
      visit: 'Посетить',
      ig: 'Instagram',
      soon: 'Скоро',
    },
    contact: {
      kicker: 'Связь',
      title: 'Есть вопрос?\nХочешь связаться?',
      subtitle: 'Спроси меня. Совет, сотрудничество или просто поделиться тем, что тебя радует.',
      name: 'Имя',
      email: 'Email',
      message: 'Сообщение',
      send: 'Отправить',
      sending: 'Отправка…',
      sent: 'Отправлено — отвечу.',
      error: 'Не удалось отправить. Попробуй ещё раз или напиши напрямую.',
      orReach: 'Или напрямую:',
    },
    cookies: {
      text: 'Этот сайт использует cookies для анонимной статистики посещений. Сбор начнётся только с твоего согласия.',
      accept: 'Принять',
      decline: 'Отклонить',
    },
    footer: {
      tagline: 'Корни в земле. Сознание в коде.',
      rights: 'Все права защищены.',
    },
    pricing: {
      kicker: 'Услуги',
      title: 'Беру на себя\nвесь ваш сайт.',
      subtitle:
        'Сайт, хостинг, домен, почта и контент — всё в одном месте. Без агентства, по ценам, доступным небольшим объединениям и НКО.',
      statement:
        'Я не агентство. Я один человек, который держит вместе сайт, хостинг, домен, почту и контент — и знает своё дело.',
      forWhom:
        'Работаю с современными инструментами, включая ИИ. Результат — доля цены агентства при сохранённом качестве. Для небольших объединений, НКО и всех, кто не хочет возиться с техникой.',
      byAgreement: 'Цена по договорённости',
      freeConsult: 'Первая консультация бесплатно',
      highlightBadge: 'Всё включено',
      refsLabel: 'Где это работает',
      realizaceLabel: 'Примеры работ',
      back: '← На главную',
      kindPausal: 'Ежемесячно',
      kindProject: 'Разовый проект',
      kindHourly: 'Почасовая ставка',
      ctaHeading: 'Интересно или есть вопрос?',
      ctaText:
        'Напишите мне, и договоримся. Без обязательств — первая консультация бесплатно.',
      ctaButton: 'Написать',
      comparison: {
        heading: 'Сколько за такие услуги обычно берут агентства',
        agencyCol: 'Агентство',
        meCol: 'У меня',
        rows: [
          { label: 'Поддержка сайта / месяц', agency: '2 000 – 5 000 Kč' },
          { label: 'Landing page', agency: '20 000 – 60 000 Kč' },
          { label: 'Корпоративный сайт', agency: '80 000 – 200 000 Kč' },
          { label: 'Почасовая ставка', agency: '1 000 – 2 500 Kč' },
        ],
        note: 'Цены агентств — ориентировочный средний показатель чешского рынка, просто чтобы дать представление о суммах. У меня фиксированного прайса нет. Цена рождается из договорённости: из вашей ситуации и того решения, которое в итоге имеет смысл.',
      },
      scopeNote: 'У меня нет фиксированного прайса — и я его иметь не хочу. Всё решает договорённость: ваша ситуация, что вам действительно нужно и какое решение мы вместе выберем. Детали обсудим лично или по телефону.',
      barter: {
        heading: 'Не сторонник денег? Я тоже не всегда.',
        text: 'Платить можно как обычно — деньгами, а можно и биткоином или другой криптовалютой. Не исключаю и сотрудничество или обмен — услуга за услугу, помощь с проектом или, например, материалы для Louka. Я открыт ко всем вариантам: если есть интересная идея — напишите, договоримся лично.',
      },
      grants: {
        heading: 'Помогу и с грантами',
        text: 'НКО и объединения имеют право на программы, о которых часто даже не знают: Google for Nonprofits (включая Ad Grants — бесплатную рекламу), Microsoft for Nonprofits, льготные лицензии и облачные кредиты. Помогу и с заявкой, и с последующей настройкой — независимо от того, закажете ли вы у меня что-то ещё.',
      },
      services: {
        'sprava-webu': {
          title: 'Поддержка сайта',
          description:
            'Регулярная забота о сайте — обновления, резервные копии, безопасность, мониторинг. Без забот.',
          tiers: {
            zakladni: {
              name: 'Базовый',
              includes: [
                'Обновления системы и компонентов сайта',
                'Еженедельные бэкапы',
                'Мониторинг доступности',
                'Проверка безопасности',
              ],
            },
            standard: {
              name: 'Стандарт',
              includes: [
                'Всё из базового',
                'До 1 часа мелких правок включено',
                'Ежемесячный отчёт',
                'Ответ в течение 48 часов',
              ],
            },
            kompletni: {
              name: 'Полная забота',
              includes: [
                'Всё из стандарта',
                'До 2 часов правок включено',
                'Домен и хостинг включены',
                'Регулярная коммуникация',
                'Ответ в течение 24 часов',
              ],
            },
          },
        },
        'tvorba-webu': {
          title: 'Создание сайта',
          description:
            'Новый сайт от дизайна до запуска. Функциональный, быстрый, под ваши задачи.',
          items: {
            landing: {
              name: 'Лендинг / простой сайт',
              note: 'Презентационная страница, сайт объединения, личный сайт.',
            },
            redesign: {
              name: 'Редизайн существующего сайта',
              note: 'Новый вид и структура на существующем контенте.',
            },
            firemni: {
              name: 'Корпоративный сайт',
              note: 'Более крупный сайт с разделами, формами и управлением контентом.',
            },
          },
        },
        'technicke-prace': {
          title: 'Технические работы',
          description:
            'Разовые технические задачи — настройка, миграция, интеграция, консультации.',
          examples: [
            'Настройка домена, DNS, SSL',
            'Миграция сайта на новый хостинг',
            'Настройка Google Workspace или корпоративной почты',
            'Организация Google Drive',
            'Техническая консультация',
          ],
          note: 'Минимальное оплачиваемое время: 1 час. Первая консультация бесплатно.',
        },
      },
    },
  },
  es: {
    nav: { about: 'Sobre mí', projects: 'Proyectos', services: 'Servicios', mission: 'Misión', tools: 'Herramientas', blog: 'Blog', contact: 'Contacto' },
    hero: {
      eyebrow: 'Antonín Figueroa',
      title: 'Donde las raíces\nse encuentran con el código.',
      subtitle: 'Desarrollador y cofundador de una ONG que cree que el código y las raíces comparten suelo. Proyectos entre IA, blockchain y conservación de la naturaleza.',
      cta1: 'Explorar proyectos',
      cta2: 'Ponerse en contacto',
      scanLabel: 'ESCANEO ACTIVO',
      coords: "LAT 49°47'41 N · LON 15°23'25 E",
      sigBlock: 'FIRMA: A.F. // ID 0xAF-1988',
    },
    about: {
      kicker: 'Quién soy',
      title: 'Un puente entre lo ancestral y lo que está por venir.',
      p1: 'Soy Antonín Figueroa — desarrollador, cofundador de la plataforma Nech mě růst y conservacionista de campo en ČSOP Trosečníci Ostrov. Vivo en la frontera de dos mundos: manos en la tierra, mente en el código.',
      p2: 'Desarrollo proyectos en la intersección de la naturaleza y la tecnología — desde Impactly, una app que usa blockchain para hacer visibles las buenas acciones, hasta la conservación de hábitats en la región de Lanškroun y herramientas de IA para la vida consciente.',
      p3: 'Una idea sin conexión sigue siendo un sueño. Si sientes que nuestros caminos podrían cruzarse un trecho — escríbeme.',
    },
    mission: {
      kicker: 'Misión',
      title: 'Naturaleza y espíritu.\nCódigo y consciencia.',
      body: 'La convicción es sencilla: las herramientas modernas deben servir a la vida, no reemplazarla. La IA puede ayudarnos a escuchar el bosque. Blockchain puede hacer visibles las buenas acciones. Y un cuerpo en la naturaleza nos devuelve a lo esencial.',
      pillars: [
        { title: 'Naturaleza', text: 'Paisaje, tierra, agua, lugares salvajes — el cuidado de lo que estaba aquí antes que nosotros.' },
        { title: 'Espíritu', text: 'Vida consciente, silencio, ritual y un camino interior auténtico.' },
        { title: 'Tecnología', text: 'IA, blockchain y herramientas abiertas al servicio de la vida y el planeta.' },
      ],
    },
    projects: {
      kicker: 'Lo que creo',
      title: 'Proyectos',
      visit: 'Visitar',
      ig: 'Instagram',
      soon: 'Pronto',
    },
    contact: {
      kicker: 'Conexión',
      title: '¿Tienes una pregunta?\n¿Quieres contactarme?',
      subtitle: 'Pregúntame. Ya sea por consejo, colaboración, o simplemente para compartir lo que te alegra.',
      name: 'Tu nombre',
      email: 'Email',
      message: 'Tu mensaje',
      send: 'Enviar',
      sending: 'Enviando…',
      sent: 'Enviado — te responderé.',
      error: 'Error al enviar. Inténtalo de nuevo o escríbeme directamente por email.',
      orReach: 'O directamente:',
    },
    cookies: {
      text: 'Esta web usa cookies para estadísticas anónimas de visitas. La medición empieza solo con tu consentimiento.',
      accept: 'Aceptar',
      decline: 'Rechazar',
    },
    footer: {
      tagline: 'Raíces en la tierra. Conciencia en el código.',
      rights: 'Todos los derechos reservados.',
    },
    pricing: {
      kicker: 'Servicios',
      title: 'Me ocupo\nde toda tu web.',
      subtitle:
        'Web, hosting, dominio, correo y contenido — todo en un solo lugar. Sin agencia, a precios al alcance de pequeñas asociaciones y ONG.',
      statement:
        'No soy una agencia. Soy una persona que mantiene unidos la web, el hosting, el dominio, el correo y el contenido — y sabe lo que hace.',
      forWhom:
        'Trabajo con herramientas modernas, incluida la IA. El resultado: una fracción del precio de una agencia, manteniendo la calidad. Para pequeñas asociaciones, ONG y cualquiera que prefiera no lidiar con la técnica.',
      byAgreement: 'Precio a convenir',
      freeConsult: 'Primera consulta gratis',
      highlightBadge: 'Todo en uno',
      refsLabel: 'Dónde funciona',
      realizaceLabel: 'Trabajos realizados',
      back: '← Volver al inicio',
      kindPausal: 'Cuota mensual',
      kindProject: 'Proyecto puntual',
      kindHourly: 'Tarifa por horas',
      ctaHeading: '¿Te interesa o tienes una pregunta?',
      ctaText:
        'Escríbeme y lo vemos. Sin compromiso — la primera consulta es gratis.',
      ctaButton: 'Enviar mensaje',
      comparison: {
        heading: 'Lo que suelen cobrar las agencias por este tipo de trabajo',
        agencyCol: 'Agencia',
        meCol: 'Conmigo',
        rows: [
          { label: 'Mantenimiento web / mes', agency: '2 000 – 5 000 Kč' },
          { label: 'Landing page', agency: '20 000 – 60 000 Kč' },
          { label: 'Web corporativa', agency: '80 000 – 200 000 Kč' },
          { label: 'Tarifa por horas', agency: '1 000 – 2 500 Kč' },
        ],
        note: 'Los precios de las agencias son una media orientativa del mercado checo — solo para dar una idea de las cifras habituales. Yo no tengo tarifa fija. Conmigo el precio nace del acuerdo: de tu situación y de la solución que acabe teniendo sentido.',
      },
      scopeNote: 'No tengo una tarifa fija, ni la quiero. Todo es cuestión de acuerdo: tu situación, lo que realmente necesitas y la solución que elijamos juntos. Con gusto lo revisamos en persona o por teléfono.',
      barter: {
        heading: '¿No eres fan del dinero? Yo tampoco siempre.',
        text: 'Puedes pagar de forma clásica con dinero, pero también con Bitcoin u otra criptomoneda. Tampoco descarto la colaboración ni el intercambio — un servicio por un servicio, ayuda con un proyecto, o quizás materiales para Louka. Estoy abierto a todas las opciones; si tienes una idea interesante, escríbeme y lo hablamos en persona.',
      },
      grants: {
        heading: 'También ayudo con subvenciones',
        text: 'Las ONG y asociaciones tienen acceso a programas que a menudo desconocen: Google for Nonprofits (incluidos los Ad Grants, es decir, publicidad gratuita), Microsoft for Nonprofits, licencias con descuento y créditos en la nube. Puedo ayudarte con la solicitud y con la configuración posterior, encargues o no algo más conmigo.',
      },
      services: {
        'sprava-webu': {
          title: 'Mantenimiento web',
          description:
            'Cuidado regular de tu web — actualizaciones, copias, seguridad, monitorización. Sin preocupaciones.',
          tiers: {
            zakladni: {
              name: 'Básico',
              includes: [
                'Actualizaciones del sistema y los componentes web',
                'Copias semanales',
                'Monitorización de disponibilidad',
                'Revisión de seguridad',
              ],
            },
            standard: {
              name: 'Estándar',
              includes: [
                'Todo lo del Básico',
                'Hasta 1 hora de pequeños ajustes incluida',
                'Informe mensual',
                'Respuesta en 48 horas',
              ],
            },
            kompletni: {
              name: 'Cuidado completo',
              includes: [
                'Todo lo del Estándar',
                'Hasta 2 horas de ajustes incluidas',
                'Dominio y hosting incluidos',
                'Comunicación regular',
                'Respuesta en 24 horas',
              ],
            },
          },
        },
        'tvorba-webu': {
          title: 'Creación web',
          description:
            'Una web nueva del diseño al lanzamiento. Funcional, rápida, adaptada a tus necesidades.',
          items: {
            landing: {
              name: 'Landing / web sencilla',
              note: 'Página de presentación, web de asociación, web personal.',
            },
            redesign: {
              name: 'Rediseño de una web existente',
              note: 'Nuevo aspecto y estructura sobre tu contenido actual.',
            },
            firemni: {
              name: 'Web de empresa u organización',
              note: 'Una web mayor con más secciones, formularios y gestión de contenido.',
            },
          },
        },
        'technicke-prace': {
          title: 'Trabajos técnicos',
          description:
            'Tareas técnicas puntuales — configuración, migración, integración, consultoría.',
          examples: [
            'Configuración de dominio, DNS y SSL',
            'Migración de la web a un nuevo hosting',
            'Configuración de Google Workspace o correo corporativo',
            'Organización de Google Drive',
            'Consultoría técnica',
          ],
          note: 'Tiempo mínimo facturado: 1 hora. Primera consulta gratis.',
        },
      },
    },
  },
};

// ---------------------------------------------------------------------------
// TOOLS PAGE
// ---------------------------------------------------------------------------

export const TOOLS_PAGE = {
  cs: {
    kicker: 'Digitální dílna',
    title: 'Nástroje,\nkteré mám rád.',
    subtitle:
      'Moderní technika je jako dobré nářadí — nejlepší, když je ostrá, upřímná a nepřekáží. Tady je moje současná sbírka. Každý kousek mi uvolňuje ruce a čas pro to, na čem skutečně záleží.',
    usedLabel: 'Používám pro',
    visit: 'Navštívit',
    back: '← Zpět na úvod',
  },
  en: {
    kicker: 'Digital workshop',
    title: 'Tools\nI love.',
    subtitle:
      'Modern tech is like a good tool — best when it is sharp, honest and out of the way. Here is my current kit. Each piece frees my hands and time for what truly matters.',
    usedLabel: 'I use it for',
    visit: 'Visit',
    back: '← Back home',
  },
  ru: {
    kicker: 'Цифровая мастерская',
    title: 'Инструменты,\nкоторые я люблю.',
    subtitle:
      'Современные технологии — как хорошее ремесленное орудие: лучше всего, когда остры, честны и не мешают. Вот мой текущий набор. Каждый пункт освобождает руки и время для того, что действительно важно.',
    usedLabel: 'Использую для',
    visit: 'Открыть',
    back: '← На главную',
  },
  es: {
    kicker: 'Taller digital',
    title: 'Herramientas\nque amo.',
    subtitle:
      'La tecnología moderna es como una buena herramienta: mejor cuando es afilada, honesta y no estorba. Esta es mi colección actual. Cada pieza me libera las manos y el tiempo para lo que realmente importa.',
    usedLabel: 'La uso para',
    visit: 'Visitar',
    back: '← Volver al inicio',
  },
};

export const TOOLS = [
  {
    id: 'emergent',
    url: 'https://app.emergent.sh/register?ref=tony375739',
    initials: 'E',
    accent: '#9ae66e', // fresh green — like new shoots
    name: { cs: 'Emergent', en: 'Emergent', ru: 'Emergent', es: 'Emergent' },
    category: {
      cs: 'AI Stavitel',
      en: 'AI Builder',
      ru: 'ИИ-конструктор',
      es: 'Constructor IA',
    },
    description: {
      cs: 'Platforma, kde v dialogu s AI vzniká celá aplikace — od první skici po nasazení. Jako bys diktoval les a on rostl sám.',
      en: 'A platform where a full app grows from a conversation with AI — from first sketch to deploy. Like dictating a forest and watching it rise on its own.',
      ru: 'Платформа, где в диалоге с ИИ рождается целое приложение — от наброска до деплоя. Как будто надиктовываешь лес, и он растёт сам.',
      es: 'Una plataforma donde, en diálogo con la IA, nace una aplicación entera — desde el primer boceto hasta el despliegue. Como dictar un bosque y verlo crecer solo.',
    },
    personal: {
      cs: 'Tento web stavím tady. Od prvního nápadu po nasazení na Vercel — všechno v jednom okně.',
      en: 'This website is being built here. From first idea to Vercel deploy — all in one window.',
      ru: 'Этот сайт строю именно здесь. От первой идеи до деплоя на Vercel — всё в одном окне.',
      es: 'Esta web la construyo aquí. Desde la primera idea hasta el despliegue en Vercel — todo en una sola ventana.',
    },
  },
  {
    id: 'google-ai-studio',
    url: 'https://aistudio.google.com',
    initials: 'AI',
    accent: '#f0b35e', // warm gold
    name: {
      cs: 'Google AI Studio',
      en: 'Google AI Studio',
      ru: 'Google AI Studio',
      es: 'Google AI Studio',
    },
    category: {
      cs: 'Model Playground',
      en: 'Model Playground',
      ru: 'Площадка моделей',
      es: 'Playground de modelos',
    },
    description: {
      cs: 'Hřiště pro Gemini modely. Obrovský kontext, rychlé experimenty, ladění promptů. Místo, kde nápady dostávají první tvar.',
      en: 'A playground for Gemini models. Huge context, quick experiments, prompt tuning. Where ideas take their first shape.',
      ru: 'Площадка для моделей Gemini. Огромный контекст, быстрые эксперименты, настройка промптов. Место, где идеи обретают форму.',
      es: 'Un patio de juegos para los modelos Gemini. Contexto enorme, experimentos rápidos, ajuste de prompts. Donde las ideas toman su primera forma.',
    },
    personal: {
      cs: 'Ladím zde prompty a zkouším nápady dřív, než putují do produkce.',
      en: 'I tune prompts here and try ideas before they go to production.',
      ru: 'Здесь я настраиваю промпты и проверяю идеи перед тем, как они уходят в продакшн.',
      es: 'Aquí afino prompts y pruebo ideas antes de que pasen a producción.',
    },
  },
  {
    id: 'notebooklm',
    url: 'https://notebooklm.google.com',
    initials: 'NB',
    accent: '#c48bf5', // soft lavender
    name: {
      cs: 'Google NotebookLM',
      en: 'Google NotebookLM',
      ru: 'Google NotebookLM',
      es: 'Google NotebookLM',
    },
    category: {
      cs: 'Tichý výzkumník',
      en: 'Quiet researcher',
      ru: 'Тихий исследователь',
      es: 'Investigador silencioso',
    },
    description: {
      cs: 'Nahraješ mu knihy, studie, poznámky — a on se stane tvým osobním výzkumníkem. Odpovídá s citacemi z tvých vlastních zdrojů.',
      en: 'Feed it books, studies, notes — and it becomes your personal researcher. Answers with citations from your own sources.',
      ru: 'Скармливаешь ему книги, статьи, заметки — и он становится твоим личным исследователем. Отвечает со ссылками на твои источники.',
      es: 'Le subes libros, estudios, notas — y se convierte en tu investigador personal. Responde con citas de tus propias fuentes.',
    },
    personal: {
      cs: 'Procházím s ním knihy o šamanismu, permakultuře i blockchainu — ptám se a ono odpovídá z mých zdrojů.',
      en: 'I walk through books on shamanism, permaculture and blockchain — I ask, and it answers from my own library.',
      ru: 'Прохожу с ним книги о шаманизме, пермакультуре и блокчейне — спрашиваю, и он отвечает из моей библиотеки.',
      es: 'Recorro con él libros sobre chamanismo, permacultura y blockchain — pregunto y me responde desde mi propia biblioteca.',
    },
  },
  {
    id: 'claude',
    url: 'https://claude.ai',
    initials: 'C',
    accent: '#d97757', // anthropic warm terracotta
    name: { cs: 'Claude', en: 'Claude', ru: 'Claude', es: 'Claude' },
    category: {
      cs: 'Parťák na myšlení',
      en: 'Thinking partner',
      ru: 'Партнёр для мышления',
      es: 'Compañero para pensar',
    },
    description: {
      cs: 'Nejlepší společník pro dlouhé texty, reflexi a přemýšlení nahlas. Cítíš v něm klid, empatii a preciznost — jako v dobrém rozhovoru u ohně.',
      en: 'The best companion for long texts, reflection and thinking aloud. Calm, empathetic and precise — like a good talk by the fire.',
      ru: 'Лучший собеседник для длинных текстов, рефлексии и размышлений вслух. Спокойный, чуткий и точный — как разговор у костра.',
      es: 'El mejor compañero para textos largos, reflexión y pensar en voz alta. Calmado, empático y preciso — como una buena conversación junto al fuego.',
    },
    personal: {
      cs: 'Pomáhá mi s psaním, reflexí a rozhodováním, když je třeba klidná hlava.',
      en: 'Helps me with writing, reflection and decisions when a calm mind is needed.',
      ru: 'Помогает с текстами, рефлексией и решениями, когда нужен ясный ум.',
      es: 'Me ayuda con la escritura, la reflexión y las decisiones cuando hace falta una mente serena.',
    },
  },
  {
    id: 'chatgpt',
    url: 'https://chatgpt.com',
    initials: 'GPT',
    accent: '#10a37f', // openai green
    name: { cs: 'ChatGPT', en: 'ChatGPT', ru: 'ChatGPT', es: 'ChatGPT' },
    category: {
      cs: 'Švýcarský nůž',
      en: 'Swiss knife',
      ru: 'Швейцарский нож',
      es: 'Navaja suiza',
    },
    description: {
      cs: 'Rychlý a univerzální. Překladatel, rešeršér, malý programátor i brainstorm partner v jednom. Tam, kde potřebuješ odpověď hned.',
      en: 'Fast and universal. Translator, researcher, junior coder and brainstorm partner in one. When you need an answer right now.',
      ru: 'Быстрый и универсальный. Переводчик, исследователь, младший программист и брейнсторм-партнёр в одном. Когда ответ нужен сразу.',
      es: 'Rápido y universal. Traductor, investigador, programador júnior y compañero de brainstorming en uno. Cuando necesitas una respuesta ya.',
    },
    personal: {
      cs: 'Ranní sparring partner pro nápady a urychlovač všech rutin, které bych jinak dělal pomalu.',
      en: 'Morning sparring partner for ideas and accelerator of all the routines I would otherwise do slowly.',
      ru: 'Утренний спарринг-партнёр для идей и ускоритель всей рутины, которую иначе делал бы медленно.',
      es: 'Sparring matutino para ideas y acelerador de todas las rutinas que de otro modo haría lento.',
    },
  },
  {
    id: 'v0',
    url: 'https://v0.app/ref/9D44E8',
    initials: 'V0',
    accent: '#f1e9d8', // cream — v0 is minimal black/white
    name: { cs: 'V0 by Vercel', en: 'V0 by Vercel', ru: 'V0 от Vercel', es: 'V0 de Vercel' },
    category: {
      cs: 'UI Generátor',
      en: 'UI Generator',
      ru: 'UI-генератор',
      es: 'Generador de UI',
    },
    description: {
      cs: 'Popíšeš, jak má stránka vypadat — a v několika sekundách máš hotové React + Tailwind komponenty připravené k použití.',
      en: 'Describe how a page should look — and in seconds you have React + Tailwind components ready to use.',
      ru: 'Опиши, как должна выглядеть страница — и за секунды получаешь готовые React + Tailwind компоненты.',
      es: 'Describe cómo debe lucir una página — y en segundos tienes componentes React + Tailwind listos para usar.',
    },
    personal: {
      cs: 'Skicuji zde rychlé UI koncepty, které pak ručně dotahuji do finální podoby.',
      en: 'I sketch quick UI concepts here, then finish them by hand.',
      ru: 'Набрасываю здесь быстрые UI-концепты, затем довожу их руками.',
      es: 'Aquí esbozo conceptos rápidos de UI, que luego pulo a mano hasta la forma final.',
    },
  },
];

// Teaser banner shown on the home page (Projekty → Nástroje → Kontakt)
export const TOOLS_TEASER = {
  cs: {
    kicker: 'Dílna',
    title: 'Moje digitální dílna',
    subtitle:
      'Šest nástrojů, které mi dávají víc času na to, co má smysl. AI, generátory UI, tichý výzkumník. Pojď se podívat.',
    cta: 'Otevřít dílnu',
  },
  en: {
    kicker: 'Workshop',
    title: 'My digital workshop',
    subtitle:
      'Six tools that give me more time for what matters. AI, UI generators, a quiet researcher. Take a look.',
    cta: 'Enter the workshop',
  },
  ru: {
    kicker: 'Мастерская',
    title: 'Моя цифровая мастерская',
    subtitle:
      'Шесть инструментов, которые дают мне больше времени для важного. ИИ, генераторы UI, тихий исследователь. Загляни.',
    cta: 'Открыть мастерскую',
  },
  es: {
    kicker: 'Taller',
    title: 'Mi taller digital',
    subtitle:
      'Seis herramientas que me dan más tiempo para lo importante. IA, generadores de UI, un investigador silencioso. Pásate a echar un vistazo.',
    cta: 'Entrar al taller',
  },
};

// ---------------------------------------------------------------------------
// PRICING / SLUŽBY
// Structure only — no price list. All display text is in TRANSLATIONS[lang].pricing,
// keyed by the same id / tier-key. Components merge the two.
// ---------------------------------------------------------------------------

export const PRICING = {
  services: [
    {
      id: 'sprava-webu',
      kind: 'pausal',
      tiers: [
        { key: 'zakladni' },
        { key: 'standard' },
        { key: 'kompletni', highlighted: true },
      ],
    },
    {
      id: 'tvorba-webu',
      kind: 'project',
      items: [{ key: 'landing' }, { key: 'redesign' }, { key: 'firemni' }],
    },
    {
      id: 'technicke-prace',
      kind: 'hourly',
    },
  ],
};

// Teaser banner shown on the home page (Projekty → Služby → Nástroje)
export const SERVICES_TEASER = {
  cs: {
    kicker: 'Služby',
    title: 'Postarám se o váš web',
    subtitle:
      'Správa, tvorba i jednorázové technické práce — za zlomek ceny agentury. Pro malé spolky a neziskovky.',
    paymentNote: 'Žádný pevný ceník — cena je vždy o domluvě. Peníze, Bitcoin i jiné kryptoměny, spolupráce nebo výměnný obchod.',
    cta: 'Zobrazit služby',
  },
  en: {
    kicker: 'Services',
    title: 'I take care of your website',
    subtitle:
      "Care, creation and one-off technical work — at a fraction of an agency's price. For small clubs and nonprofits.",
    paymentNote: 'No fixed price list — the price is always a matter of agreement. Money, Bitcoin and other cryptocurrencies, collaboration or barter.',
    cta: 'See services',
  },
  ru: {
    kicker: 'Услуги',
    title: 'Позабочусь о вашем сайте',
    subtitle:
      'Поддержка, создание и разовые технические работы — за долю цены агентства. Для небольших объединений и НКО.',
    paymentNote: 'Фиксированного прайса нет — цена всегда по договорённости. Деньги, биткоин и другие криптовалюты, сотрудничество или обмен.',
    cta: 'Смотреть услуги',
  },
  es: {
    kicker: 'Servicios',
    title: 'Me ocupo de tu web',
    subtitle:
      'Mantenimiento, creación y trabajos técnicos puntuales — a una fracción del precio de una agencia. Para pequeñas asociaciones y ONG.',
    paymentNote: 'Sin tarifa fija — el precio siempre es cuestión de acuerdo. Dinero, Bitcoin y otras criptomonedas, colaboración o intercambio.',
    cta: 'Ver servicios',
  },
};

// Záliby — sekce Interests.jsx (stage podle id)
export const INTERESTS = [
  { id: 'nature', cs: 'Příroda', en: 'Nature', ru: 'Природа', es: 'Naturaleza' },
  { id: 'code', cs: 'Kód', en: 'Code', ru: 'Код', es: 'Código' },
  { id: 'chess', cs: 'Šachy', en: 'Chess', ru: 'Шахматы', es: 'Ajedrez' },
  { id: 'poker', cs: 'Poker', en: 'Poker', ru: 'Покер', es: 'Póker' },
  { id: 'games', cs: 'Hry', en: 'Games', ru: 'Игры', es: 'Juegos' },
  { id: 'hp', cs: 'Harry Potter', en: 'Harry Potter', ru: 'Гарри Поттер', es: 'Harry Potter' },
  { id: 'rd', cs: 'Červený trpaslík', en: 'Red Dwarf', ru: 'Красный карлик', es: 'Enano Rojo' },
  { id: 'ska', cs: 'Ska', en: 'Ska', ru: 'Ска', es: 'Ska' },
  { id: 'reggae', cs: 'Reggae', en: 'Reggae', ru: 'Регги', es: 'Reggae' },
];

// Drobné UI texty redesignu (vinyl, easter eggy)
export const UI_EXTRAS = {
  cs: {
    play: 'Pustit riddim',
    pause: 'Ztlumit',
    side: 'Strana A',
    interests: 'Co mě baví',
    hint: 'psst… otevři terminál >_ a napiš help',
    nox: 'Nox. Světla zhasla — svítí jen hůlka.',
    lumos: 'Lumos! Světlo je zpět.',
    smeg: 'RED ALERT — Smoke me a kipper, I’ll be back for breakfast!',
    konami: 'Achievement unlocked: +30 životů 🍄',
    term: 'Terminál',
    termWelcome: 'Vítej na palubě. Napiš help pro seznam příkazů — nebo klepni na zkratky níže.',
    nfKicker: 'Chyba 404 · hluboký vesmír',
    nfTitle: 'Tady nic není.\nJen 3 miliony let ticha.',
    nfText: 'Holly hlásí, že stránka se ztratila někde mezi Jupiterem a Loukou. Vrať se domů — kari ještě nevychladlo.',
    nfBack: 'Zpátky na Louku',
  },
  en: {
    play: 'Play the riddim',
    pause: 'Mute',
    side: 'Side A',
    interests: 'What I enjoy',
    hint: 'psst… open the terminal >_ and type help',
    nox: 'Nox. Lights out — only the wand glows.',
    lumos: 'Lumos! The light is back.',
    smeg: 'RED ALERT — Smoke me a kipper, I’ll be back for breakfast!',
    konami: 'Achievement unlocked: +30 lives 🍄',
    term: 'Terminal',
    termWelcome: 'Welcome aboard. Type help for the command list — or tap a shortcut below.',
    nfKicker: 'Error 404 · deep space',
    nfTitle: 'Nothing here.\nJust 3 million years of silence.',
    nfText: 'Holly reports this page got lost somewhere between Jupiter and the meadow. Head home — the curry is still warm.',
    nfBack: 'Back to the meadow',
  },
  ru: {
    play: 'Включить риддим',
    pause: 'Выключить',
    side: 'Сторона A',
    interests: 'Что я люблю',
    hint: 'psst… открой терминал >_ и набери help',
    nox: 'Нокс. Свет погас — светится только палочка.',
    lumos: 'Люмос! Свет вернулся.',
    smeg: 'RED ALERT — Smoke me a kipper, I’ll be back for breakfast!',
    konami: 'Достижение: +30 жизней 🍄',
    term: 'Терминал',
    termWelcome: 'Добро пожаловать на борт. Набери help — или нажми на подсказки ниже.',
    nfKicker: 'Ошибка 404 · глубокий космос',
    nfTitle: 'Здесь ничего нет.\nТолько 3 миллиона лет тишины.',
    nfText: 'Холли сообщает, что страница потерялась где-то между Юпитером и лугом. Возвращайся домой — карри ещё тёплое.',
    nfBack: 'Назад на луг',
  },
  es: {
    play: 'Poner el riddim',
    pause: 'Silenciar',
    side: 'Cara A',
    interests: 'Lo que disfruto',
    hint: 'psst… abre la terminal >_ y escribe help',
    nox: 'Nox. Luces fuera — solo brilla la varita.',
    lumos: '¡Lumos! La luz ha vuelto.',
    smeg: 'RED ALERT — Smoke me a kipper, I’ll be back for breakfast!',
    konami: 'Logro desbloqueado: +30 vidas 🍄',
    term: 'Terminal',
    termWelcome: 'Bienvenido a bordo. Escribe help para ver los comandos — o toca un atajo abajo.',
    nfKicker: 'Error 404 · espacio profundo',
    nfTitle: 'Aquí no hay nada.\nSolo 3 millones de años de silencio.',
    nfText: 'Holly informa que esta página se perdió entre Júpiter y la pradera. Vuelve a casa — el curry sigue caliente.',
    nfBack: 'Volver a la pradera',
  },
};

// 3D hero: living world vs. its digital twin
export const SEAM = {
  cs: {
    living: 'Živý svět', twin: 'Digitální dvojče', drag: 'Posunout hranici mezi živým světem a digitálním dvojčetem',
    roots: 'Kořeny v zemi.\nVědomí v kódu.',
    rootsText: 'Podhoubí propojuje kořeny. Weby a aplikace stavím se stejným záměrem: spojovat to, co už žije.',
    herd: { karel: 'Karel, osel', avala: 'Avala, kráva', pogo: 'Pogo, ovce' },
    clock: 'Přepnout na hvězdné datum', menu: 'Menu', close: 'Zavřít menu', home: 'Úvod', where: 'Souřadnice',
    models: '3D modely zvířat', portrait: 'Antonín Figueroa v černém klobouku', moreWork: 'Další realizace pro klienty',
  },
  en: {
    living: 'Living world', twin: 'Digital twin', drag: 'Move the boundary between the living world and its digital twin',
    roots: 'Roots in the earth.\nAwareness in the code.',
    rootsText: 'Mycelium connects the roots. I build websites and apps with the same intent: linking what is already alive.',
    herd: { karel: 'Karel, donkey', avala: 'Avala, cow', pogo: 'Pogo, sheep' },
    clock: 'Switch to stardate', menu: 'Menu', close: 'Close menu', home: 'Home', where: 'Coordinates',
    models: '3D animal models', portrait: 'Antonín Figueroa in a black hat', moreWork: 'More client work',
  },
  ru: {
    living: 'Живой мир', twin: 'Цифровой двойник', drag: 'Сдвинуть границу между живым миром и цифровым двойником',
    roots: 'Корни в земле.\nСознание в коде.',
    rootsText: 'Грибница соединяет корни. Сайты и приложения я создаю с тем же намерением: связывать то, что уже живёт.',
    herd: { karel: 'Карел, осёл', avala: 'Авала, корова', pogo: 'Пого, овца' },
    clock: 'Переключить на звёздную дату', menu: 'Меню', close: 'Закрыть меню', home: 'Главная', where: 'Координаты',
    models: '3D-модели животных', portrait: 'Антонин Фигероа в чёрной шляпе', moreWork: 'Другие работы для клиентов',
  },
  es: {
    living: 'Mundo vivo', twin: 'Gemelo digital', drag: 'Mover el límite entre el mundo vivo y su gemelo digital',
    roots: 'Raíces en la tierra.\nConciencia en el código.',
    rootsText: 'El micelio conecta las raíces. Creo webs y aplicaciones con la misma intención: unir lo que ya está vivo.',
    herd: { karel: 'Karel, burro', avala: 'Avala, vaca', pogo: 'Pogo, oveja' },
    clock: 'Cambiar a fecha estelar', menu: 'Menú', close: 'Cerrar menú', home: 'Inicio', where: 'Coordenadas',
    models: 'Modelos 3D de animales', portrait: 'Antonín Figueroa con sombrero negro', moreWork: 'Más trabajos para clientes',
  },
};

// Interests: each one opens a small playable thing (easter eggs, now findable)
export const CABINET = {
  cs: {
    nature: ['Louka je nejhezčí po setmění.', 'Zhasnout louku', 'Rozsvítit'],
    code: ['Web má vlastní palubní počítač. Klávesa ` nebo tlačítko vlevo dole.', 'Otevřít terminál'],
    chess: ['Jezdcova procházka: každé pole právě jednou.'],
    poker: ['Pět karet, žádné sázky.', 'Rozdat znovu', ['Vysoká karta. Blafuj.', 'Jeden pár', 'Dva páry', 'Trojice', 'Postupka', 'Barva', 'Full house', 'Čtveřice', 'Čistá postupka!']],
    games: ['Louka Run: běhací hra se zvířaty z azylu. Výtěžek jde zvířatům.', 'Zahrát si', 'Tajný kód'],
    hp: ['Kouzla fungují na celé stránce. Můžeš je i napsat na klávesnici.'],
    rd: ['Holly, palubní počítač s IQ 6000, je k dispozici.', 'Zeptat se Holly', 'Červený poplach', ['„Mám IQ 6000. Stejně jako 6000 tělocvikářů.“', '„Stav nouze. Probíhá stav nouze. Pořád ještě probíhá.“', '„Jsou mrtví, Dave. Všichni jsou mrtví.“', '„Vesmír je velký. Fakt velký. A nejsou v něm záchody.“']],
    ska: ['Syntetizovaný ska riddim, 152 BPM.'],
    reggae: ['Stejná deska, jen se u ní víc pohupuj.'],
  },
  en: {
    nature: ['The meadow is at its best after dark.', 'Turn off the meadow', 'Turn it back on'],
    code: ['This site has its own ship’s computer. Press ` or use the button at the bottom left.', 'Open the terminal'],
    chess: ['Knight’s tour: every square exactly once.'],
    poker: ['Five cards, no bets.', 'Deal again', ['High card. Bluff it.', 'One pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush!']],
    games: ['Louka Run: a runner game with animals from the sanctuary. Proceeds go to the animals.', 'Play it', 'Secret code'],
    hp: ['Spells work across the whole page. You can also type them on your keyboard.'],
    rd: ['Holly, the ship’s computer with an IQ of 6000, is standing by.', 'Ask Holly', 'Red alert', ['“I’ve got an IQ of 6000. Same as 6000 PE teachers.”', '“Emergency. There’s an emergency going on. It’s still going on.”', '“They’re dead, Dave. Everybody’s dead.”', '“Space is big. Really big. And there’s no toilets.”']],
    ska: ['A synthesised ska riddim, 152 BPM.'],
    reggae: ['Same record, just sway a little more.'],
  },
  ru: {
    nature: ['Луг красивее всего после заката.', 'Погасить луг', 'Включить свет'],
    code: ['У сайта есть свой бортовой компьютер. Клавиша ` или кнопка слева внизу.', 'Открыть терминал'],
    chess: ['Обход доски конём: каждое поле ровно один раз.'],
    poker: ['Пять карт, без ставок.', 'Раздать снова', ['Старшая карта. Блефуй.', 'Пара', 'Две пары', 'Тройка', 'Стрит', 'Флеш', 'Фулл-хаус', 'Каре', 'Стрит-флеш!']],
    games: ['Louka Run: раннер с животными из приюта. Выручка идёт животным.', 'Играть', 'Секретный код'],
    hp: ['Заклинания действуют на всей странице. Их можно и набрать на клавиатуре.'],
    rd: ['Холли, бортовой компьютер с IQ 6000, на связи.', 'Спросить Холли', 'Красная тревога', ['«У меня IQ 6000. Как у 6000 учителей физкультуры.»', '«Тревога. Объявлена тревога. Она всё ещё продолжается.»', '«Они мертвы, Дэйв. Все мертвы.»', '«Космос большой. Очень большой. И туалетов в нём нет.»']],
    ska: ['Синтезированный ска-риддим, 152 BPM.'],
    reggae: ['Та же пластинка, просто покачивайся сильнее.'],
  },
  es: {
    nature: ['La pradera es más bonita de noche.', 'Apagar la pradera', 'Encender la luz'],
    code: ['Esta web tiene su propio ordenador de a bordo. Tecla ` o el botón de abajo a la izquierda.', 'Abrir la terminal'],
    chess: ['El recorrido del caballo: cada casilla una sola vez.'],
    poker: ['Cinco cartas, sin apuestas.', 'Repartir otra vez', ['Carta alta. Farolea.', 'Pareja', 'Doble pareja', 'Trío', 'Escalera', 'Color', 'Full', 'Póker', '¡Escalera de color!']],
    games: ['Louka Run: un juego de correr con animales del santuario. La recaudación es para ellos.', 'Jugar', 'Código secreto'],
    hp: ['Los hechizos funcionan en toda la página. También puedes escribirlos con el teclado.'],
    rd: ['Holly, el ordenador de a bordo con un CI de 6000, está a la escucha.', 'Preguntar a Holly', 'Alerta roja', ['«Tengo un CI de 6000. Como 6000 profesores de gimnasia.»', '«Emergencia. Hay una emergencia. Sigue habiéndola.»', '«Están muertos, Dave. Todos están muertos.»', '«El espacio es grande. Muy grande. Y no hay baños.»']],
    ska: ['Un riddim de ska sintetizado, 152 BPM.'],
    reggae: ['El mismo disco, solo balancéate un poco más.'],
  },
};
