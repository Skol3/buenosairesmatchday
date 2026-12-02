/* =========================================================
   BUENOS AIRES MATCHDAY
   Language system • Tours translations • Mobile navigation
   Contact links • Footer year
   Languages: English, Español, Deutsch, Русский
   ========================================================= */

"use strict";

const CONFIG = {
  whatsappNumber: "5491136414157",
  email: "ecedron97@gmail.com"
};

/* ---------------------------------------------------------
   TRANSLATIONS
   --------------------------------------------------------- */

const translations = {
  en: {
    navHome: "Home",
    navDestinations: "Destinations",
    navMatches: "Matches",
    navAbout: "About",
    navContact: "Contact",
    eyebrow: "FOOTBALL. CULTURE. BUENOS AIRES.",
    tagline: "THE HOME OF ARGENTINE FOOTBALL",
    heroDescription: "Feel the passion of Argentine football — from the stands to the streets of Buenos Aires.",
    exploreMatches: "Explore matchdays",
    discoverTours: "Discover experiences",
    retroTop: "ARGENTINA • FOOTBALL • CULTURE",
    retroTagline: "THE HOME OF ARGENTINE FOOTBALL",
    retroBottom: "YOUR MATCHDAY STARTS HERE",
    scroll: "SCROLL TO EXPLORE",
    introKicker: "MORE THAN A MATCH",
    introTitle: "Your gateway to<br><em>Argentine football.</em>",
    introText: "Discover the atmosphere, traditions and unforgettable stories that make football in Buenos Aires unlike anywhere else.",
    planExperience: "Plan your experience",
    offeringsKicker: "MAKE IT A MATCHDAY",
    offeringsTitle: "Choose your experience",
    offeringsIntro: "From the first whistle to the final celebration.",
    ticketsTitle: "Match tickets",
    ticketsText: "Get in touch about tickets and experience the incredible energy of Argentine football in person.",
    askTickets: "Ask about tickets",
    toursTitle: "Football tours",
    toursText: "Explore football landmarks, local neighborhoods and the stories behind the beautiful game.",
    askTours: "Explore tours",
    customTitle: "Personal experiences",
    customText: "Tell us what you love about football and we’ll help you plan a memorable Buenos Aires visit.",
    talkToUs: "Talk to us",
    aboutArtCaption: "BUENOS AIRES · ARGENTINA",
    aboutKicker: "LOCAL KNOWLEDGE. REAL PASSION.",
    aboutTitle: "Football is better<br>when you’re <em>part of it.</em>",
    aboutText: "Buenos Aires Matchday helps football fans connect with the city’s matchday culture. Emanuel can help with ticket enquiries and lead football-focused experiences around Buenos Aires.",
    meetEmanuel: "Plan with Emanuel",
    contactKicker: "YOUR ARGENTINE FOOTBALL STORY",
    contactTitle: "Let’s make it<br><em>matchday.</em>",
    contactText: "Tell us when you’re visiting and what you’d love to experience. We’ll get back to you personally.",
    contactLabel: "GET IN TOUCH",
    whatsappText: "Message Emanuel",
    emailText: "Send an enquiry",
    contactNote: "Ticket and tour enquiries are handled personally. No online payment is taken on this website.",
    footerTagline: "THE HOME OF ARGENTINE FOOTBALL",
    backTop: "BACK TO TOP ↑",
    emanuelKicker: "YOUR LOCAL FOOTBALL CONTACT",
    emanuelTitle: "Meet <em>Emanuel Cedron.</em>",
    emanuelText: "Emanuel Cedron helps visitors discover Argentine football. Contact him about match tickets and football-focused experiences around Buenos Aires, with local knowledge and a personal approach.",
    emanuelButton: "Contact Emanuel",
    partnerKicker: "WORKING TOGETHER",
    partnerTitle: "Our <em>partner.</em>",
    partnerText: "Buenos Aires Matchday is connected with Argentina Sport Stars, a football management agency focused on representing players and creating professional opportunities in football.",
    partnerButton: "Visit Partner Website",

    toursSectionKicker: "EXPLORE THE CITY",
    toursSectionTitle: "Buenos Aires <em>Tours &amp; Experiences</em>",
    toursSectionIntro: "Discover the character, culture and football passion of Buenos Aires with local tours and personal experiences.",
    toursListLabel: "Popular Buenos Aires tours",
    villaFioritoTitle: "Villa Fiorito Tour",
    villaFioritoText: "Explore the neighborhood where Diego Maradona grew up.",
    laPaternalTitle: "La Paternal Tour",
    laPaternalText: "Discover an important place in the story of Argentine football.",
    laBocaTitle: "La Boca Tour",
    laBocaText: "Experience the colorful streets and football identity of La Boca.",
    maradonaKicker: "DISCOVER THE ROOTS OF A LEGEND",
    maradonaTitle: "Fiorito <em>Maradona Tour</em>",
    maradonaDescription: "Visit Maradona’s hometown, explore the Fiorito neighborhood and discover places connected with the early life of one of football’s greatest legends.",
    maradonaDuration: "Duration: 3–4 hours",
    maradonaPointOne: "Visit Maradona’s hometown",
    maradonaPointTwo: "Explore the Fiorito neighborhood",
    maradonaPointThree: "Experience authentic local Buenos Aires",
    fromPrice: "From <strong>€50</strong>",
    bookTour: "Book your tour",
    ticketNoteTitle: "Football Match Tickets in Buenos Aires",
    ticketNoteText: "Feel the atmosphere of Argentine football live in the stadium. Contact us about upcoming matches.",
    ticketPricesFrom: "Prices from <strong>€80</strong>",
    askMatchTickets: "Ask about match tickets",

    cityToursImageAlt: "Buenos Aires city tours: Villa Fiorito, La Paternal and La Boca, €50 each.",
    maradonaImageAlt: "Fiorito Maradona tour in Diego Maradona’s home neighborhood.",

    whatsappMessage: "Hi Emanuel, I'm interested in Buenos Aires Matchday.",
    emailSubject: "Buenos Aires Matchday enquiry",
    openMenu: "Open navigation",
    closeMenu: "Close navigation"
  },

  es: {
    navHome: "Inicio",
    navDestinations: "Experiencias",
    navMatches: "Partidos",
    navAbout: "Nosotros",
    navContact: "Contacto",
    eyebrow: "FÚTBOL. CULTURA. BUENOS AIRES.",
    tagline: "EL HOGAR DEL FÚTBOL ARGENTINO",
    heroDescription: "Sentí la pasión del fútbol argentino, desde las tribunas hasta las calles de Buenos Aires.",
    exploreMatches: "Ver partidos",
    discoverTours: "Descubrir experiencias",
    retroTop: "ARGENTINA • FÚTBOL • CULTURA",
    retroTagline: "EL HOGAR DEL FÚTBOL ARGENTINO",
    retroBottom: "TU DÍA DE PARTIDO EMPIEZA AQUÍ",
    scroll: "DESLIZÁ PARA EXPLORAR",
    introKicker: "MUCHO MÁS QUE UN PARTIDO",
    introTitle: "Tu puerta de entrada al<br><em>fútbol argentino.</em>",
    introText: "Descubrí el ambiente, las tradiciones y las historias inolvidables que hacen único al fútbol de Buenos Aires.",
    planExperience: "Planificá tu experiencia",
    offeringsKicker: "VIVÍ EL DÍA DE PARTIDO",
    offeringsTitle: "Elegí tu experiencia",
    offeringsIntro: "Del primer silbato al festejo final.",
    ticketsTitle: "Entradas para partidos",
    ticketsText: "Consultanos por entradas y viví en persona la increíble energía del fútbol argentino.",
    askTickets: "Consultar entradas",
    toursTitle: "Tours de fútbol",
    toursText: "Conocé lugares emblemáticos, barrios y las historias detrás del deporte más lindo del mundo.",
    askTours: "Ver tours",
    customTitle: "Experiencias personalizadas",
    customText: "Contanos qué te apasiona del fútbol y te ayudamos a planificar una visita inolvidable a Buenos Aires.",
    talkToUs: "Hablemos",
    aboutArtCaption: "BUENOS AIRES · ARGENTINA",
    aboutKicker: "CONOCIMIENTO LOCAL. PASIÓN REAL.",
    aboutTitle: "El fútbol se disfruta más<br>cuando sos <em>parte.</em>",
    aboutText: "Buenos Aires Matchday conecta a los hinchas con la cultura del día de partido. Emanuel puede ayudarte con consultas sobre entradas y acompañarte en experiencias futboleras por Buenos Aires.",
    meetEmanuel: "Planificá con Emanuel",
    contactKicker: "TU HISTORIA DE FÚTBOL ARGENTINO",
    contactTitle: "Hagamos que sea<br><em>día de partido.</em>",
    contactText: "Contanos cuándo venís y qué te gustaría vivir. Te responderemos personalmente.",
    contactLabel: "CONTACTANOS",
    whatsappText: "Escribile a Emanuel",
    emailText: "Enviar consulta",
    contactNote: "Las consultas por entradas y tours se atienden personalmente. Este sitio no procesa pagos en línea.",
    footerTagline: "EL HOGAR DEL FÚTBOL ARGENTINO",
    backTop: "VOLVER ARRIBA ↑",
    emanuelKicker: "TU CONTACTO LOCAL DE FÚTBOL",
    emanuelTitle: "Conocé a <em>Emanuel Cedron.</em>",
    emanuelText: "Emanuel Cedron ayuda a los visitantes a descubrir el fútbol argentino. Contactalo para consultar sobre entradas y experiencias futboleras en Buenos Aires, con conocimiento local y atención personalizada.",
    emanuelButton: "Contactar a Emanuel",
    partnerKicker: "TRABAJAMOS EN CONJUNTO",
    partnerTitle: "Nuestro <em>socio.</em>",
    partnerText: "Buenos Aires Matchday está vinculado con Argentina Sport Stars, una agencia de representación de futbolistas que busca crear oportunidades profesionales en el fútbol.",
    partnerButton: "Visitar el sitio del socio",

    toursSectionKicker: "EXPLORÁ LA CIUDAD",
    toursSectionTitle: "Buenos Aires <em>Tours y experiencias</em>",
    toursSectionIntro: "Descubrí el carácter, la cultura y la pasión futbolera de Buenos Aires con tours locales y experiencias personalizadas.",
    toursListLabel: "Tours populares de Buenos Aires",
    villaFioritoTitle: "Tour por Villa Fiorito",
    villaFioritoText: "Recorré el barrio donde creció Diego Maradona.",
    laPaternalTitle: "Tour por La Paternal",
    laPaternalText: "Descubrí un lugar importante en la historia del fútbol argentino.",
    laBocaTitle: "Tour por La Boca",
    laBocaText: "Viví las calles coloridas y la identidad futbolera de La Boca.",
    maradonaKicker: "DESCUBRÍ LAS RAÍCES DE UNA LEYENDA",
    maradonaTitle: "Tour de Maradona en <em>Fiorito</em>",
    maradonaDescription: "Visitá el barrio natal de Maradona, recorré Fiorito y descubrí lugares relacionados con los primeros años de vida de una de las mayores leyendas del fútbol.",
    maradonaDuration: "Duración: 3–4 horas",
    maradonaPointOne: "Visitá el barrio natal de Maradona",
    maradonaPointTwo: "Recorré el barrio de Fiorito",
    maradonaPointThree: "Viví el auténtico Buenos Aires local",
    fromPrice: "Desde <strong>€50</strong>",
    bookTour: "Reservá tu tour",
    ticketNoteTitle: "Entradas para partidos de fútbol en Buenos Aires",
    ticketNoteText: "Sentí en vivo la pasión del fútbol argentino desde el estadio. Consultanos por los próximos partidos.",
    ticketPricesFrom: "Precios desde <strong>€80</strong>",
    askMatchTickets: "Consultar por entradas",

    cityToursImageAlt: "Tours por Buenos Aires: Villa Fiorito, La Paternal y La Boca, €50 cada uno.",
    maradonaImageAlt: "Tour de Maradona por Fiorito y su barrio de origen.",

    whatsappMessage: "Hola Emanuel, me interesan las experiencias de Buenos Aires Matchday.",
    emailSubject: "Consulta sobre Buenos Aires Matchday",
    openMenu: "Abrir navegación",
    closeMenu: "Cerrar navegación"
  },

  de: {
    navHome: "Startseite",
    navDestinations: "Erlebnisse",
    navMatches: "Spiele",
    navAbout: "Über uns",
    navContact: "Kontakt",
    eyebrow: "FUSSBALL. KULTUR. BUENOS AIRES.",
    tagline: "DAS ZUHAUSE DES ARGENTINISCHEN FUSSBALLS",
    heroDescription: "Erlebe die Leidenschaft des argentinischen Fußballs – von den Tribünen bis auf die Straßen von Buenos Aires.",
    exploreMatches: "Spieltage entdecken",
    discoverTours: "Erlebnisse entdecken",
    retroTop: "ARGENTINIEN • FUSSBALL • KULTUR",
    retroTagline: "DAS ZUHAUSE DES ARGENTINISCHEN FUSSBALLS",
    retroBottom: "DEIN SPIELTAG BEGINNT HIER",
    scroll: "WEITER ENTDECKEN",
    introKicker: "MEHR ALS NUR EIN SPIEL",
    introTitle: "Dein Zugang zum<br><em>argentinischen Fußball.</em>",
    introText: "Entdecke die Atmosphäre, Traditionen und unvergesslichen Geschichten, die den Fußball in Buenos Aires einzigartig machen.",
    planExperience: "Plane dein Erlebnis",
    offeringsKicker: "MACH ES ZU DEINEM SPIELTAG",
    offeringsTitle: "Wähle dein Erlebnis",
    offeringsIntro: "Vom Anpfiff bis zum letzten Jubel.",
    ticketsTitle: "Fußballtickets",
    ticketsText: "Frag uns nach Tickets und erlebe die unglaubliche Energie des argentinischen Fußballs live.",
    askTickets: "Tickets anfragen",
    toursTitle: "Fußballtouren",
    toursText: "Entdecke berühmte Fußballorte, Stadtviertel und die Geschichten hinter dem schönsten Spiel der Welt.",
    askTours: "Touren entdecken",
    customTitle: "Individuelle Erlebnisse",
    customText: "Erzähl uns, was du am Fußball liebst, und wir helfen dir, einen unvergesslichen Besuch in Buenos Aires zu planen.",
    talkToUs: "Sprich mit uns",
    aboutArtCaption: "BUENOS AIRES · ARGENTINIEN",
    aboutKicker: "LOKALES WISSEN. ECHTE LEIDENSCHAFT.",
    aboutTitle: "Fußball ist besser,<br>wenn du <em>dabei bist.</em>",
    aboutText: "Buenos Aires Matchday verbindet Fußballfans mit der Spieltagskultur der Stadt. Emanuel hilft bei Ticketanfragen und begleitet fußballbezogene Erlebnisse in Buenos Aires.",
    meetEmanuel: "Mit Emanuel planen",
    contactKicker: "DEINE ARGENTINISCHE FUSSBALLGESCHICHTE",
    contactTitle: "Mach es zu deinem<br><em>Spieltag.</em>",
    contactText: "Sag uns, wann du kommst und was du erleben möchtest. Wir melden uns persönlich bei dir.",
    contactLabel: "KONTAKTIERE UNS",
    whatsappText: "Emanuel schreiben",
    emailText: "Anfrage senden",
    contactNote: "Anfragen zu Tickets und Touren werden persönlich bearbeitet. Auf dieser Website ist keine Onlinezahlung möglich.",
    footerTagline: "DAS ZUHAUSE DES ARGENTINISCHEN FUSSBALLS",
    backTop: "NACH OBEN ↑",
    emanuelKicker: "DEIN LOKALER FUSSBALLKONTAKT",
    emanuelTitle: "Lerne <em>Emanuel Cedron kennen.</em>",
    emanuelText: "Emanuel Cedron hilft Besuchern, den argentinischen Fußball kennenzulernen. Kontaktiere ihn für Ticketanfragen und fußballbezogene Erlebnisse in Buenos Aires – mit lokalem Wissen und persönlicher Betreuung.",
    emanuelButton: "Emanuel kontaktieren",
    partnerKicker: "GEMEINSAM STÄRKER",
    partnerTitle: "Unser <em>Partner.</em>",
    partnerText: "Buenos Aires Matchday ist mit Argentina Sport Stars verbunden, einer Fußballmanagementagentur, die Spieler vertritt und berufliche Chancen im Fußball fördert.",
    partnerButton: "Partnerwebsite besuchen",

    toursSectionKicker: "ENTDECKE DIE STADT",
    toursSectionTitle: "Buenos Aires <em>Touren &amp; Erlebnisse</em>",
    toursSectionIntro: "Entdecke den Charakter, die Kultur und die Fußballleidenschaft von Buenos Aires bei lokalen Touren und persönlichen Erlebnissen.",
    toursListLabel: "Beliebte Touren in Buenos Aires",
    villaFioritoTitle: "Villa-Fiorito-Tour",
    villaFioritoText: "Entdecke das Viertel, in dem Diego Maradona aufgewachsen ist.",
    laPaternalTitle: "La-Paternal-Tour",
    laPaternalText: "Entdecke einen wichtigen Ort in der Geschichte des argentinischen Fußballs.",
    laBocaTitle: "La-Boca-Tour",
    laBocaText: "Erlebe die bunten Straßen und die Fußballidentität von La Boca.",
    maradonaKicker: "ENTDECKE DIE WURZELN EINER LEGENDE",
    maradonaTitle: "Fiorito <em>Maradona-Tour</em>",
    maradonaDescription: "Besuche Maradonas Heimatviertel Fiorito und entdecke Orte, die mit den frühen Lebensjahren einer der größten Legenden des Fußballs verbunden sind.",
    maradonaDuration: "Dauer: 3–4 Stunden",
    maradonaPointOne: "Besuch von Maradonas Heimatviertel",
    maradonaPointTwo: "Erkundung des Viertels Fiorito",
    maradonaPointThree: "Erlebe das authentische lokale Buenos Aires",
    fromPrice: "Ab <strong>€50</strong>",
    bookTour: "Tour buchen",
    ticketNoteTitle: "Fußballtickets in Buenos Aires",
    ticketNoteText: "Erlebe die Atmosphäre des argentinischen Fußballs live im Stadion. Frag uns nach kommenden Spielen.",
    ticketPricesFrom: "Preise ab <strong>€80</strong>",
    askMatchTickets: "Nach Spieltickets fragen",

    cityToursImageAlt: "Buenos-Aires-Touren: Villa Fiorito, La Paternal und La Boca, jeweils €50.",
    maradonaImageAlt: "Maradona-Tour durch Fiorito, sein Heimatviertel.",

    whatsappMessage: "Hallo Emanuel, ich interessiere mich für Buenos Aires Matchday.",
    emailSubject: "Anfrage zu Buenos Aires Matchday",
    openMenu: "Navigation öffnen",
    closeMenu: "Navigation schließen"
  },

  ru: {
    navHome: "Главная",
    navDestinations: "Впечатления",
    navMatches: "Матчи",
    navAbout: "О нас",
    navContact: "Контакты",
    eyebrow: "ФУТБОЛ. КУЛЬТУРА. БУЭНОС-АЙРЕС.",
    tagline: "ДОМ АРГЕНТИНСКОГО ФУТБОЛА",
    heroDescription: "Почувствуй страсть аргентинского футбола — от трибун до улиц Буэнос-Айреса.",
    exploreMatches: "Выбрать матч",
    discoverTours: "Наши впечатления",
    retroTop: "АРГЕНТИНА • ФУТБОЛ • КУЛЬТУРА",
    retroTagline: "ДОМ АРГЕНТИНСКОГО ФУТБОЛА",
    retroBottom: "ТВОЙ ФУТБОЛЬНЫЙ ДЕНЬ НАЧИНАЕТСЯ ЗДЕСЬ",
    scroll: "ЛИСТАЙ ДАЛЬШЕ",
    introKicker: "БОЛЬШЕ, ЧЕМ МАТЧ",
    introTitle: "Твой путь в мир<br><em>аргентинского футбола.</em>",
    introText: "Открой атмосферу, традиции и незабываемые истории, благодаря которым футбол в Буэнос-Айресе не похож ни на какой другой.",
    planExperience: "Спланировать поездку",
    offeringsKicker: "СОЗДАЙ СВОЙ ФУТБОЛЬНЫЙ ДЕНЬ",
    offeringsTitle: "Выбери впечатление",
    offeringsIntro: "От стартового свистка до финального празднования.",
    ticketsTitle: "Билеты на матчи",
    ticketsText: "Свяжись с нами по поводу билетов и почувствуй невероятную энергию аргентинского футбола вживую.",
    askTickets: "Узнать о билетах",
    toursTitle: "Футбольные экскурсии",
    toursText: "Исследуй футбольные достопримечательности, районы города и истории самой красивой игры.",
    askTours: "Посмотреть экскурсии",
    customTitle: "Индивидуальные впечатления",
    customText: "Расскажи, что ты любишь в футболе, и мы поможем спланировать незабываемую поездку в Буэнос-Айрес.",
    talkToUs: "Связаться с нами",
    aboutArtCaption: "БУЭНОС-АЙРЕС · АРГЕНТИНА",
    aboutKicker: "ЗНАНИЕ ГОРОДА. НАСТОЯЩАЯ СТРАСТЬ.",
    aboutTitle: "Футбол лучше,<br>когда ты <em>его часть.</em>",
    aboutText: "Buenos Aires Matchday знакомит футбольных болельщиков с культурой матчевого дня в городе. Эмануэль поможет с запросами о билетах и проведёт футбольные экскурсии по Буэнос-Айресу.",
    meetEmanuel: "Спланировать с Эмануэлем",
    contactKicker: "ТВОЯ ИСТОРИЯ АРГЕНТИНСКОГО ФУТБОЛА",
    contactTitle: "Сделаем этот день<br><em>футбольным.</em>",
    contactText: "Расскажи, когда ты приезжаешь и что хотел бы увидеть. Мы ответим лично.",
    contactLabel: "СВЯЗАТЬСЯ",
    whatsappText: "Написать Эмануэлю",
    emailText: "Отправить запрос",
    contactNote: "Запросы о билетах и экскурсиях обрабатываются лично. Оплата на этом сайте не принимается.",
    footerTagline: "ДОМ АРГЕНТИНСКОГО ФУТБОЛА",
    backTop: "НАВЕРХ ↑",
    emanuelKicker: "ТВОЙ МЕСТНЫЙ КОНТАКТ В МИРЕ ФУТБОЛА",
    emanuelTitle: "Знакомься: <em>Эмануэль Седрон.</em>",
    emanuelText: "Эмануэль Седрон помогает гостям познакомиться с аргентинским футболом. Обращайся к нему по вопросам билетов на матчи и футбольных экскурсий по Буэнос-Айресу. Тебя ждут местные знания и индивидуальный подход.",
    emanuelButton: "Связаться с Эмануэлем",
    partnerKicker: "РАБОТАЕМ ВМЕСТЕ",
    partnerTitle: "Наш <em>партнёр.</em>",
    partnerText: "Buenos Aires Matchday сотрудничает с Argentina Sport Stars — футбольным агентством, которое представляет игроков и помогает им находить профессиональные возможности в футболе.",
    partnerButton: "Перейти на сайт партнёра",

    toursSectionKicker: "ОТКРОЙ ГОРОД",
    toursSectionTitle: "Буэнос-Айрес: <em>туры и впечатления</em>",
    toursSectionIntro: "Познакомься с характером, культурой и футбольной страстью Буэнос-Айреса во время местных экскурсий и индивидуальных туров.",
    toursListLabel: "Популярные экскурсии по Буэнос-Айресу",
    villaFioritoTitle: "Экскурсия по Вилья-Фьорито",
    villaFioritoText: "Посети район, в котором вырос Диего Марадона.",
    laPaternalTitle: "Экскурсия по Ла-Патерналь",
    laPaternalText: "Открой важное место в истории аргентинского футбола.",
    laBocaTitle: "Экскурсия по Ла-Боке",
    laBocaText: "Познакомься с яркими улицами и футбольной культурой района Ла-Бока.",
    maradonaKicker: "ИСТОКИ ЛЕГЕНДЫ",
    maradonaTitle: "Тур Марадоны в <em>Фьорито</em>",
    maradonaDescription: "Посети родной район Марадоны, исследуй Фьорито и места, связанные с ранними годами жизни одной из величайших легенд футбола.",
    maradonaDuration: "Продолжительность: 3–4 часа",
    maradonaPointOne: "Посещение родного района Марадоны",
    maradonaPointTwo: "Знакомство с районом Фьорито",
    maradonaPointThree: "Атмосфера настоящего местного Буэнос-Айреса",
    fromPrice: "От <strong>€50</strong>",
    bookTour: "Забронировать тур",
    ticketNoteTitle: "Билеты на футбольные матчи в Буэнос-Айресе",
    ticketNoteText: "Почувствуй атмосферу аргентинского футбола на стадионе. Свяжись с нами по поводу ближайших матчей.",
    ticketPricesFrom: "Цены от <strong>€80</strong>",
    askMatchTickets: "Узнать о билетах на матчи",

    cityToursImageAlt: "Экскурсии по Буэнос-Айресу: Вилья-Фьорито, Ла-Патерналь и Ла-Бока, по €50.",
    maradonaImageAlt: "Тур по Фьорито — району, где вырос Диего Марадона.",

    whatsappMessage: "Здравствуйте, Эмануэль! Меня интересуют предложения Buenos Aires Matchday.",
    emailSubject: "Запрос Buenos Aires Matchday",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню"
  }
};

/* ---------------------------------------------------------
   DOM HELPERS
   --------------------------------------------------------- */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const languageButtons = document.querySelectorAll(".language-button");

function setTextKey(element, key) {
  if (!element) return;
  element.dataset.i18n = key;
}

/* ---------------------------------------------------------
   TOUR TRANSLATION TAGS
   --------------------------------------------------------- */

function bindTourTranslationTags() {
  const section = document.querySelector(".city-tours-section");
  if (!section) return;

  setTextKey(
    section.querySelector(".city-tours-intro .section-kicker"),
    "toursSectionKicker"
  );

  setTextKey(
    section.querySelector(".city-tours-intro h2"),
    "toursSectionTitle"
  );

  setTextKey(
    section.querySelector(".city-tours-intro > p"),
    "toursSectionIntro"
  );

  const tourList = section.querySelector(".city-tour-list");

  if (tourList) {
    tourList.setAttribute("aria-label", translations.en.toursListLabel);
  }

  const cityTourKeys = [
    ["villaFioritoTitle", "villaFioritoText"],
    ["laPaternalTitle", "laPaternalText"],
    ["laBocaTitle", "laBocaText"]
  ];

  section.querySelectorAll(".city-tour-item").forEach((item, index) => {
    const keys = cityTourKeys[index];
    if (!keys) return;

    setTextKey(item.querySelector("h3"), keys[0]);
    setTextKey(item.querySelector("p"), keys[1]);
  });

  const maradona = section.querySelector(".fiorito-tour-copy");

  if (maradona) {
    setTextKey(
      maradona.querySelector(".section-kicker"),
      "maradonaKicker"
    );

    setTextKey(
      maradona.querySelector("h3"),
      "maradonaTitle"
    );

    const paragraphs = maradona.querySelectorAll(":scope > p");

    if (paragraphs[0]) {
      setTextKey(paragraphs[0], "maradonaDescription");
    }

    if (paragraphs[1]) {
      setTextKey(paragraphs[1], "fromPrice");
    }

    const points = maradona.querySelectorAll("ul li");

    [
      "maradonaDuration",
      "maradonaPointOne",
      "maradonaPointTwo",
      "maradonaPointThree"
    ].forEach((key, index) => {
      setTextKey(points[index], key);
    });

    const bookButton = maradona.querySelector("a.button");

    if (bookButton) {
      const textNode = Array.from(bookButton.childNodes).find(
        node =>
          node.nodeType === Node.TEXT_NODE &&
          node.textContent.trim()
      );

      if (textNode) {
        textNode.textContent = translations.en.bookTour + " ";
        bookButton.dataset.i18nButtonText = "bookTour";
      } else {
        bookButton.dataset.i18n = "bookTour";
      }
    }
  }

  const ticketNote = section.querySelector(".city-tours-ticket-note");

  if (ticketNote) {
    setTextKey(
      ticketNote.querySelector("h3"),
      "ticketNoteTitle"
    );

    const paragraphs = ticketNote.querySelectorAll(":scope > p");

    if (paragraphs[0]) {
      setTextKey(paragraphs[0], "ticketNoteText");
    }

    if (paragraphs[1]) {
      setTextKey(paragraphs[1], "ticketPricesFrom");
    }

    const ticketLink = ticketNote.querySelector("a.text-link");

    if (ticketLink) {
      const textNode = Array.from(ticketLink.childNodes).find(
        node =>
          node.nodeType === Node.TEXT_NODE &&
          node.textContent.trim()
      );

      if (textNode) {
        textNode.textContent = translations.en.askMatchTickets + " ";
        ticketLink.dataset.i18nButtonText = "askMatchTickets";
      } else {
        ticketLink.dataset.i18n = "askMatchTickets";
      }
    }
  }

  const posterImage = section.querySelector(".city-tours-poster img");

  if (posterImage) {
    posterImage.dataset.i18nAlt = "cityToursImageAlt";
  }

  const maradonaImage = section.querySelector(".fiorito-tour-image img");

  if (maradonaImage) {
    maradonaImage.dataset.i18nAlt = "maradonaImageAlt";
  }
}

/* ---------------------------------------------------------
   LANGUAGE SWITCHING
   --------------------------------------------------------- */

function setLanguage(language) {
  const selectedLanguage = translations[language] ? language : "en";
  const dictionary = translations[selectedLanguage];

  document.documentElement.lang = selectedLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.innerHTML = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-button-text]").forEach(element => {
    const key = element.dataset.i18nButtonText;

    if (!Object.prototype.hasOwnProperty.call(dictionary, key)) {
      return;
    }

    const textNode = Array.from(element.childNodes).find(
      node =>
        node.nodeType === Node.TEXT_NODE &&
        node.textContent.trim()
    );

    if (textNode) {
      textNode.textContent = dictionary[key] + " ";
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    const key = element.dataset.i18nAlt;

    if (dictionary[key]) {
      element.setAttribute("alt", dictionary[key]);
    }
  });

  const tourList = document.querySelector(".city-tour-list");

  if (tourList) {
    tourList.setAttribute("aria-label", dictionary.toursListLabel);
  }

  languageButtons.forEach(button => {
    const active = button.dataset.lang === selectedLanguage;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  updateContactLinks(selectedLanguage);

  try {
    localStorage.setItem("bam-language", selectedLanguage);
  } catch (error) {
    // Local storage may be unavailable in private browsing.
  }
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

/* ---------------------------------------------------------
   CONTACT LINKS — WhatsApp and email
   --------------------------------------------------------- */

function updateContactLinks(language = "en") {
  const dictionary = translations[language] || translations.en;

  const whatsappReady = /^\d{8,15}$/.test(CONFIG.whatsappNumber);

  const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONFIG.email);

  const whatsappHref = whatsappReady
    ? `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(dictionary.whatsappMessage)}`
    : "#contact";

  ["whatsapp-link", "floating-whatsapp"].forEach(id => {
    const link = document.getElementById(id);

    if (!link) return;

    link.href = whatsappHref;

    if (whatsappReady) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  const emailLink = document.getElementById("email-link");

  if (emailLink) {
    emailLink.href = emailReady
      ? `mailto:${CONFIG.email}?subject=${encodeURIComponent(dictionary.emailSubject)}`
      : "#contact";
  }
}

/* ---------------------------------------------------------
   MOBILE NAVIGATION
   --------------------------------------------------------- */

function closeMobileMenu() {
  if (!menuToggle || !mainNav) return;

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.setAttribute(
    "aria-label",
    translations[document.documentElement.lang]?.openMenu ||
    translations.en.openMenu
  );

  mainNav.classList.remove("open");
}

if (menuToggle && mainNav) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? (
            translations[document.documentElement.lang]?.closeMenu ||
            translations.en.closeMenu
          )
        : (
            translations[document.documentElement.lang]?.openMenu ||
            translations.en.openMenu
          )
    );

    mainNav.classList.toggle("open", isOpen);
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
}

/* ---------------------------------------------------------
   ACTIVE NAVIGATION LINK
   --------------------------------------------------------- */

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

/* ---------------------------------------------------------
   INITIALIZATION
   --------------------------------------------------------- */

bindTourTranslationTags();

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

let savedLanguage = "en";

try {
  const storedLanguage = localStorage.getItem("bam-language");

  if (["en", "es", "de", "ru"].includes(storedLanguage)) {
    savedLanguage = storedLanguage;
  }
} catch (error) {
  // Continue in English if local storage is unavailable.
}

setLanguage(savedLanguage);