/* ReviewUs portfolio — translations (hand written, no machine translation).
   Add a language: copy a block, translate the values, add it to ORDER below. */
(() => {
  const ORDER = [
    { code: "en", label: "EN", name: "English" },
    { code: "sk", label: "SK", name: "Slovenčina" },
    { code: "cs", label: "CS", name: "Čeština" }
  ];

  const DICT = {

  en: {
    "meta.title": "ReviewUs | Teo, Michael & PKB",
    "meta.desc": "Marketing strategy, sales and secure engineering from one small team. Selected Meta ads and launch work.",
    "lang.label": "Language",
    "a11y.sound": "Turn sound on or off",

    "nav.team": "Team", "nav.about": "About us", "nav.work": "Work",
    "nav.process": "Process", "nav.cta": "Start a project",

    "hero.kicker": "Teo, Michael & PKB — marketing, sales and engineering",
    "hero.h1": "Do what you think is <em>good.</em>",
    "hero.lede": "That is the whole rule we work by. We take on projects we believe in, build them like they are ours, and tell you straight when something is not worth your money.",
    "hero.cta1": "See the work", "hero.cta2": "Meet the team", "hero.scroll": "Scroll",

    "clients.label": "Companies we have worked with",
    "team.moreH": "Want the longer version?",
    "team.moreP": "Photos from our desks, how each of us got here and what we actually do every day.",
    "team.moreBtn": "See more about us",

    "team.label": "The team",
    "team.h2": "Three people, three jobs.",
    "team.lede": "Each of us owns one part of the work, from first research to a closed deal, so nothing gets lost in between.",
    "name.teo": "Teo",
    "name.michael": "Michael",
    "name.pkb": "PKB",
    "role.teo": "Marketing strategy & growth",
    "role.michael": "Sales, closing & partnerships",
    "role.pkb": "Engineering & security",
    "tm.teo": "Teo researches a project before anything gets spent on it. He maps the market, studies what competitors are winning with, then builds the offer, the ads and the funnel around what he finds.",
    "tm.michael": "Michael takes the leads marketing brings in and turns them into signed clients. He handles the first message, the discovery call, the proposal, the negotiation and every renewal after.",
    "tm.pkb": "PKB builds the websites, AI integrations and automations behind every campaign, and makes sure they are secure. Fast for your customers, closed to everyone else.",
    "sk.teo": ["Market research","Competitor analysis","Meta ads strategy","Creative testing","Funnels","Positioning","Copywriting","Short form video","Launch campaigns","Analytics"],
    "sk.michael": ["Closing","Negotiation","Outbound","Discovery calls","Proposals","Pricing","Pipeline & CRM","Partnerships","Account management","Retention"],
    "sk.pkb": ["Security audits","Penetration testing","Full stack dev","AI & chatbots","Cloud infrastructure","APIs & automation","GDPR data handling","Performance","Monitoring","Incident response"],
    "viz.teo": "Campaign performance", "viz.michael": "Lead to signed client", "viz.pkb": "Build & secure",
    "viz.lead": "Lead", "viz.call": "Call", "viz.offer": "Offer", "viz.signed": "Signed",

    "work.label": "Selected work",
    "work.h2": "Ads we planned, made and shipped.",
    "work.lede": "Creative for Meta, Instagram and X. Videos play as you scroll; use the speaker button for sound.",

    "c1.client": "Eshop Poradce, AI shopping assistant",
    "c1.h3": "Launching an AI sales assistant for eshops",
    "c1.p": "The product is a chatbot that answers shoppers in their own words and recommends items from the store's catalogue. We built the whole campaign around one line: a salesperson who knows your entire range. Then we made the explainer, a GDPR video to win trust, and the product visuals to prove it.",
    "c1.dt1": "Market", "c1.dd1": "Czech eshops on Shoptet",
    "c1.dt2": "We did", "c1.dd2": "Positioning, ad scripts, motion video, product visuals, landing page",
    "c1.dt3": "Formats", "c1.dd3": "16:9 video, mobile screens, web",
    "c1.t1": "Explainer ad", "c1.t2": "GDPR trust ad", "c1.t3": "Landing page",
    "c1.t4": "Product advice", "c1.t5": "Gift tip", "c1.t6": "Mobile site",

    "c2.client": "ClashTX, Solana jackpot game",
    "c2.h3": "Building a waitlist before launch day",
    "c2.p": "An onchain jackpot game with mechanics most people haven't seen before. Each creative explains one idea at a glance: how the price curve moves, how the pot is split, and why your keys stay yours. Every format shares one visual system, so the brand is recognisable from the first post.",
    "c2.dt1": "Goal", "c2.dd1": "Waitlist signups before launch",
    "c2.dt2": "We did", "c2.dd2": "Funnel plan, hooks, promo video, jackpot animation, feed and story series",
    "c2.dt3": "Formats", "c2.dd3": "9:16, 4:5, 16:9, X post",
    "c2.t1": "Jackpot loop", "c2.t2": "Waitlist promo", "c2.t3": "Story",
    "c2.t4": "Feed post 1", "c2.t5": "Feed post 2", "c2.t6": "Feed post 3", "c2.t7": "Feed post 4",

    "process.label": "Process",
    "process.h2": "How a project runs.",
    "process.lede": "The same three people from the first call to the last report.",
    "st1.t": "Research", "st1.w": "Teo", "st1.p": "We study your market, audience and competitors until we know which message wins.",
    "st2.t": "Launch", "st2.w": "Teo & PKB", "st2.p": "The strategy becomes ads and a landing page that is fast, tracked and secure.",
    "st3.t": "Close", "st3.w": "Michael", "st3.p": "Every lead gets a real conversation, a clear proposal and a follow up.",
    "st4.t": "Scale", "st4.w": "All three", "st4.p": "We put more behind what converts and keep the systems behind it safe.",

    "contact.h2": "Have something to launch?",
    "contact.lede": "Tell us what you sell and where you want it in 90 days. We reply within one working day.",
    "form.name": "Name", "form.mail": "Email", "form.need": "What do you need?",
    "form.msg": "Project details", "form.send": "Send message",
    "form.o1": "Marketing strategy & Meta ads", "form.o2": "Sales & closing",
    "form.o3": "Development & security", "form.o4": "All of it",
    "form.subject": "New project: ",
    "form.ok": "Thanks{name}. Your email app should open with the message ready. If it doesn't, write to {email}.",

    "footer.blurb": "Marketing, sales and engineering from one small team.",
    "footer.contact": "Contact", "footer.top": "Back to top ↑",

    "about.label": "About us", "about.h2": "The people behind the work.",
    "about.lede": "Who we are, how we got here and the work we do every day.",
    "about.close": "Close",
    "about.teo.p1": "Teo started in content strategy, learning exactly what makes people stop scrolling and pay attention. From there he moved into paid marketing, where every idea has to prove itself in real numbers.",
    "about.teo.p2": "Today he leads strategy for every project the team takes on. He researches the market, finds the angle competitors missed and turns it into campaigns, ad creative and funnels built to convert. He lives inside the platforms he advertises on, so he knows which trends are worth chasing and which ones to skip.",
    "about.teo.s1": "Years in marketing", "about.teo.s2": "Years in strategy & content",
    "about.teo.cap1": "Working from anywhere", "about.teo.cap2": "Ad creatives for an olive oil shop",
    "about.teo.cap3": "Editing an event video", "about.teo.cap4": "Shooting content",
    "about.michael.p1": "Michael is the voice clients hear first and the reason they sign. He turns interest into conversations and conversations into long term partnerships, with a straightforward style people trust.",
    "about.michael.s1": "Years in sales",
    "about.michael.s2": "Years freelancing",
    "about.michael.cap1": "Client meeting room, set up",
    "about.michael.cap2": "On the way in to a client",
    "about.michael.cap3": "Personal finance seminar",
    "about.michael.cap4": "Working from a cafe in Zilina",
    "about.pkb.p1": "PKB has been writing code for more than eight years and has spent the last three working as a freelance developer. He builds complete products from scratch: web apps, backends, dashboards and the integrations that hold them together, like the ClashTX platform shown here.",
    "about.pkb.p2": "Security is where he goes deepest. Before anything we build goes live, he attacks it himself with the same tools real attackers use, from network scans to full penetration tests, and fixes every weak spot he finds. Away from the screen he solders his own hardware and sharpens his problem solving on competitive programming challenges.",
    "about.pkb.s1": "Years of coding", "about.pkb.s2": "Years as a freelancer",
    "about.pkb.cap1": "His hardware and coding workbench", "about.pkb.cap2": "Building the ClashTX platform",
    "about.pkb.cap3": "Security testing before launch"
  },

  sk: {
    "meta.title": "ReviewUs | Teo, Michal a PKB",
    "meta.desc": "Marketingová stratégia, predaj a bezpečný vývoj od jedného malého tímu. Vybrané Meta reklamy a launche.",
    "lang.label": "Jazyk",
    "a11y.sound": "Zapnúť alebo vypnúť zvuk",

    "nav.team": "Tím", "nav.about": "O nás", "nav.work": "Práca",
    "nav.process": "Proces", "nav.cta": "Začať projekt",

    "hero.kicker": "Teo, Michal a PKB — marketing, predaj a vývoj",
    "hero.h1": "Rob to, čo považuješ za <em>správne.</em>",
    "hero.lede": "To je celé pravidlo, podľa ktorého pracujeme. Berieme projekty, ktorým veríme, stavíme ich, akoby boli naše, a povieme na rovinu, keď sa niečo neoplatí.",
    "hero.cta1": "Pozrieť práce", "hero.cta2": "Spoznať tím", "hero.scroll": "Scrolluj",

    "clients.label": "Firmy, s ktorými sme pracovali",
    "team.moreH": "Chcete vedieť viac?",
    "team.moreP": "Fotky od našich stolov, ako sa sem každý z nás dostal a čo reálne robíme každý deň.",
    "team.moreBtn": "Pozrieť viac o nás",

    "team.label": "Tím",
    "team.h2": "Traja ľudia, tri úlohy.",
    "team.lede": "Každý z nás má na starosti jednu časť práce, od prvého prieskumu až po podpísanú zmluvu, takže sa nič nestratí medzi tým.",
    "name.teo": "Teo",
    "name.michael": "Michal",
    "name.pkb": "PKB",
    "role.teo": "Marketingová stratégia a rast",
    "role.michael": "Predaj, uzatváranie a partnerstvá",
    "role.pkb": "Vývoj a bezpečnosť",
    "tm.teo": "Teo si projekt naštuduje skôr, než sa miní prvé euro. Zmapuje trh, pozrie sa, s čím vyhráva konkurencia, a podľa toho postaví ponuku, reklamy aj funnel.",
    "tm.michael": "Michal berie leady z marketingu a mení ich na podpísaných klientov. Má na starosti prvú správu, úvodný hovor, ponuku, vyjednávanie aj každé predĺženie.",
    "tm.pkb": "PKB staví weby, AI integrácie a automatizácie za každou kampaňou a dba na to, aby boli bezpečné. Rýchle pre vašich zákazníkov, zavreté pre všetkých ostatných.",
    "sk.teo": ["Prieskum trhu","Analýza konkurencie","Stratégia Meta reklám","Testovanie kreatív","Funnely","Positioning","Copywriting","Krátke videá","Launch kampane","Analytika"],
    "sk.michael": ["Uzatváranie obchodov","Vyjednávanie","Outbound","Úvodné hovory","Ponuky","Cenotvorba","Pipeline a CRM","Partnerstvá","Starostlivosť o klientov","Retencia"],
    "sk.pkb": ["Bezpečnostné audity","Penetračné testy","Full stack vývoj","AI a chatboty","Cloud infraštruktúra","API a automatizácie","GDPR a dáta","Výkon","Monitoring","Riešenie incidentov"],
    "viz.teo": "Výkon kampaní", "viz.michael": "Od leadu po klienta", "viz.pkb": "Stavať a chrániť",
    "viz.lead": "Lead", "viz.call": "Hovor", "viz.offer": "Ponuka", "viz.signed": "Podpísané",

    "work.label": "Vybrané práce",
    "work.h2": "Reklamy, ktoré sme vymysleli, vyrobili a spustili.",
    "work.lede": "Kreatíva pre Meta, Instagram a X. Videá sa prehrajú pri scrollovaní, zvuk zapneš tlačidlom reproduktora.",

    "c1.client": "Eshop Poradce, AI nákupný asistent",
    "c1.h3": "Spustenie AI predajného asistenta pre e-shopy",
    "c1.p": "Produkt je chatbot, ktorý odpovedá zákazníkom ich vlastnými slovami a odporúča tovar z katalógu obchodu. Celú kampaň sme postavili na jednej vete: predajca, ktorý pozná celý váš sortiment. Potom sme spravili vysvetľujúce video, GDPR video pre dôveru a produktové vizuály ako dôkaz.",
    "c1.dt1": "Trh", "c1.dd1": "České e-shopy na Shoptete",
    "c1.dt2": "Spravili sme", "c1.dd2": "Positioning, scenáre reklám, motion video, produktové vizuály, landing page",
    "c1.dt3": "Formáty", "c1.dd3": "16:9 video, mobilné obrazovky, web",
    "c1.t1": "Vysvetľujúca reklama", "c1.t2": "GDPR reklama", "c1.t3": "Landing page",
    "c1.t4": "Odporúčanie produktu", "c1.t5": "Tip na darček", "c1.t6": "Mobilná verzia",

    "c2.client": "ClashTX, jackpot hra na Solane",
    "c2.h3": "Budovanie waitlistu pred spustením",
    "c2.p": "Onchain jackpot hra s mechanikou, akú väčšina ľudí ešte nevidela. Každá kreatíva vysvetlí jednu vec na prvý pohľad: ako sa hýbe cenová krivka, ako sa delí výhra a prečo kľúče zostávajú tvoje. Všetky formáty zdieľajú jeden vizuálny systém, takže značku spoznáš od prvého príspevku.",
    "c2.dt1": "Cieľ", "c2.dd1": "Registrácie do waitlistu pred spustením",
    "c2.dt2": "Spravili sme", "c2.dd2": "Plán funnelu, hooky, promo video, animácia jackpotu, séria príspevkov a stories",
    "c2.dt3": "Formáty", "c2.dd3": "9:16, 4:5, 16:9, príspevok na X",
    "c2.t1": "Jackpot slučka", "c2.t2": "Promo na waitlist", "c2.t3": "Story",
    "c2.t4": "Príspevok 1", "c2.t5": "Príspevok 2", "c2.t6": "Príspevok 3", "c2.t7": "Príspevok 4",

    "process.label": "Proces",
    "process.h2": "Ako prebieha projekt.",
    "process.lede": "Tí istí traja ľudia od prvého hovoru po poslednú správu.",
    "st1.t": "Prieskum", "st1.w": "Teo", "st1.p": "Študujeme váš trh, publikum a konkurenciu, kým nevieme, ktorý odkaz vyhráva.",
    "st2.t": "Spustenie", "st2.w": "Teo a PKB", "st2.p": "Zo stratégie sa stanú reklamy a landing page, ktorá je rýchla, merateľná a bezpečná.",
    "st3.t": "Uzatvorenie", "st3.w": "Michal", "st3.p": "Každý lead dostane skutočný rozhovor, jasnú ponuku a follow up.",
    "st4.t": "Škálovanie", "st4.w": "Všetci traja", "st4.p": "Za to, čo konvertuje, dáme viac, a systémy za tým držíme v bezpečí.",

    "contact.h2": "Máte čo spustiť?",
    "contact.lede": "Napíšte nám, čo predávate a kde to chcete mať o 90 dní. Odpovedáme do jedného pracovného dňa.",
    "form.name": "Meno", "form.mail": "E-mail", "form.need": "Čo potrebujete?",
    "form.msg": "Detaily projektu", "form.send": "Odoslať správu",
    "form.o1": "Marketingová stratégia a Meta reklamy", "form.o2": "Predaj a uzatváranie",
    "form.o3": "Vývoj a bezpečnosť", "form.o4": "Všetko dokopy",
    "form.subject": "Nový projekt: ",
    "form.ok": "Ďakujeme{name}. Mal by sa otvoriť váš e-mailový klient s pripravenou správou. Ak sa tak nestane, napíšte na {email}.",

    "footer.blurb": "Marketing, predaj a vývoj od jedného malého tímu.",
    "footer.contact": "Kontakt", "footer.top": "Späť hore ↑",

    "about.label": "O nás", "about.h2": "Ľudia za tou prácou.",
    "about.lede": "Kto sme, ako sme sa sem dostali a čo robíme každý deň.",
    "about.close": "Zavrieť",
    "about.teo.p1": "Teo začínal pri obsahovej stratégii, kde sa naučil presne to, čo ľudí donúti zastaviť scrollovanie a dávať pozor. Odtiaľ prešiel k platenému marketingu, kde sa každý nápad musí obhájiť reálnymi číslami.",
    "about.teo.p2": "Dnes vedie stratégiu každého projektu, ktorý tím vezme. Naštuduje trh, nájde uhol, ktorý konkurencia prehľiadla, a spraví z neho kampane, kreatívu a funnely postavené na konverziu. Žije v platformách, na ktorých inzeruje, takže vie, ktoré trendy sa oplatí chytiť a ktoré preskočiť.",
    "about.teo.s1": "Roky v marketingu", "about.teo.s2": "Roky v stratégii a obsahu",
    "about.teo.cap1": "Práca odkiaľkoľvek", "about.teo.cap2": "Reklamné kreatívy pre obchod s olivovým olejom",
    "about.teo.cap3": "Strih videa z eventu", "about.teo.cap4": "Natáčanie obsahu",
    "about.michael.p1": "Michal je hlas, ktorý klienti počujú ako prvý, a dôvod, prečo podpíšu. Mení záujem na rozhovory a rozhovory na dlhodobé partnerstvá, priamym štýlom, ktorému ľudia veria.",
    "about.michael.s1": "Roky v predaji",
    "about.michael.s2": "Roky na voľnej nohe",
    "about.michael.cap1": "Pripravená zasadačka pred stretnutím",
    "about.michael.cap2": "Cestou ku klientovi",
    "about.michael.cap3": "Seminár o osobných financiách",
    "about.michael.cap4": "Práca z kaviarne v Žiline",
    "about.pkb.p1": "PKB píše kód viac ako osem rokov a posledné tri pracuje ako freelance vývojár. Staví kompletné produkty od nuly: webové aplikácie, backendy, dashboardy a integrácie, ktoré to všetko držia pokope, ako napríklad platformu ClashTX.",
    "about.pkb.p2": "Najhlbšie ide v bezpečnosti. Skôr než čokoľvek pustíme von, sám to napadne rovnakými nástrojmi ako skutoční útočníci, od skenov siete po plné penetračné testy, a opraví každé slabé miesto. Mimo obrazovky si spájkuje vlastný hardvér a brúsi si logiku na súťažnom programovaní.",
    "about.pkb.s1": "Rokov programovania", "about.pkb.s2": "Roky na voľnej nohe",
    "about.pkb.cap1": "Jeho pracovný stôl na hardvér a kód", "about.pkb.cap2": "Stavba platformy ClashTX",
    "about.pkb.cap3": "Bezpečnostné testovanie pred spustením"
  },

  cs: {
    "meta.title": "ReviewUs | Teo, Michal a PKB",
    "meta.desc": "Marketingová strategie, prodej a bezpečný vývoj od jednoho malého týmu. Vybrané Meta reklamy a launche.",
    "lang.label": "Jazyk",
    "a11y.sound": "Zapnout nebo vypnout zvuk",

    "nav.team": "Tým", "nav.about": "O nás", "nav.work": "Práce",
    "nav.process": "Proces", "nav.cta": "Začít projekt",

    "hero.kicker": "Teo, Michal a PKB — marketing, prodej a vývoj",
    "hero.h1": "Dělej to, co považuješ za <em>správné.</em>",
    "hero.lede": "To je celé pravidlo, podle kterého pracujeme. Bereme projekty, kterým věříme, stavíme je, jako by byly naše, a řekneme na rovinu, když se něco nevyplatí.",
    "hero.cta1": "Prohlédnout práce", "hero.cta2": "Poznat tým", "hero.scroll": "Scrolluj",

    "clients.label": "Firmy, se kterými jsme pracovali",
    "team.moreH": "Chcete vědět víc?",
    "team.moreP": "Fotky od našich stolů, jak se sem každý z nás dostal a co reálně děláme každý den.",
    "team.moreBtn": "Prohlédnout víc o nás",

    "team.label": "Tým",
    "team.h2": "Tři lidé, tři role.",
    "team.lede": "Každý z nás má na starosti jednu část práce, od prvního průzkumu až po podepsanou smlouvu, takže se nic neztratí mezi tím.",
    "name.teo": "Teo",
    "name.michael": "Michal",
    "name.pkb": "PKB",
    "role.teo": "Marketingová strategie a růst",
    "role.michael": "Prodej, uzavírání a partnerství",
    "role.pkb": "Vývoj a bezpečnost",
    "tm.teo": "Teo si projekt nastuduje dřív, než se utratí první koruna. Zmapuje trh, podívá se, s čím vyhrává konkurence, a podle toho postaví nabídku, reklamy i funnel.",
    "tm.michael": "Michal bere leady z marketingu a mění je na podepsané klienty. Má na starosti první zprávu, úvodní hovor, nabídku, vyjednávání i každé prodloužení.",
    "tm.pkb": "PKB staví weby, AI integrace a automatizace za každou kampaní a hlídá, aby byly bezpečné. Rychlé pro vaše zákazníky, zavřené pro všechny ostatní.",
    "sk.teo": ["Průzkum trhu","Analýza konkurence","Strategie Meta reklam","Testování kreativ","Funnely","Positioning","Copywriting","Krátká videa","Launch kampaně","Analytika"],
    "sk.michael": ["Uzavírání obchodů","Vyjednávání","Outbound","Úvodní hovory","Nabídky","Cenotvorba","Pipeline a CRM","Partnerství","Péče o klienty","Retence"],
    "sk.pkb": ["Bezpečnostní audity","Penetrační testy","Full stack vývoj","AI a chatboti","Cloud infrastruktura","API a automatizace","GDPR a data","Výkon","Monitoring","Řešení incidentů"],
    "viz.teo": "Výkon kampaní", "viz.michael": "Od leadu ke klientovi", "viz.pkb": "Stavět a chránit",
    "viz.lead": "Lead", "viz.call": "Hovor", "viz.offer": "Nabídka", "viz.signed": "Podepsáno",

    "work.label": "Vybrané práce",
    "work.h2": "Reklamy, které jsme vymysleli, vyrobili a spustili.",
    "work.lede": "Kreativa pro Meta, Instagram a X. Videa se přehrají při scrollování, zvuk zapneš tlačítkem reproduktoru.",

    "c1.client": "Eshop Poradce, AI nákupní asistent",
    "c1.h3": "Spuštění AI prodejního asistenta pro e-shopy",
    "c1.p": "Produkt je chatbot, který odpovídá zákazníkům jejich vlastními slovy a doporučuje zboží z katalogu obchodu. Celou kampaň jsme postavili na jedné větě: prodejce, který zná celý váš sortiment. Pak jsme udělali vysvětlující video, GDPR video pro důvěru a produktové vizuály jako důkaz.",
    "c1.dt1": "Trh", "c1.dd1": "České e-shopy na Shoptetu",
    "c1.dt2": "Udělali jsme", "c1.dd2": "Positioning, scénáře reklam, motion video, produktové vizuály, landing page",
    "c1.dt3": "Formáty", "c1.dd3": "16:9 video, mobilní obrazovky, web",
    "c1.t1": "Vysvětlující reklama", "c1.t2": "GDPR reklama", "c1.t3": "Landing page",
    "c1.t4": "Doporučení produktu", "c1.t5": "Tip na dárek", "c1.t6": "Mobilní verze",

    "c2.client": "ClashTX, jackpot hra na Solaně",
    "c2.h3": "Budování waitlistu před spuštěním",
    "c2.p": "Onchain jackpot hra s mechanikou, jakou většina lidí ještě neviděla. Každá kreativa vysvětlí jednu věc na první pohled: jak se hýbe cenová křivka, jak se dělí výhra a proč klíče zůstávají tvoje. Všechny formáty sdílí jeden vizuální systém, takže značku poznáš od prvního příspěvku.",
    "c2.dt1": "Cíl", "c2.dd1": "Registrace do waitlistu před spuštěním",
    "c2.dt2": "Udělali jsme", "c2.dd2": "Plán funnelu, hooky, promo video, animace jackpotu, série příspěvků a stories",
    "c2.dt3": "Formáty", "c2.dd3": "9:16, 4:5, 16:9, příspěvek na X",
    "c2.t1": "Jackpot smyčka", "c2.t2": "Promo na waitlist", "c2.t3": "Story",
    "c2.t4": "Příspěvek 1", "c2.t5": "Příspěvek 2", "c2.t6": "Příspěvek 3", "c2.t7": "Příspěvek 4",

    "process.label": "Proces",
    "process.h2": "Jak probíhá projekt.",
    "process.lede": "Tíž tři lidé od prvního hovoru po poslední report.",
    "st1.t": "Průzkum", "st1.w": "Teo", "st1.p": "Studujeme váš trh, publikum a konkurenci, dokud nevíme, které sdělení vyhrává.",
    "st2.t": "Spuštění", "st2.w": "Teo a PKB", "st2.p": "Ze strategie se stanou reklamy a landing page, která je rychlá, měřitelná a bezpečná.",
    "st3.t": "Uzavření", "st3.w": "Michal", "st3.p": "Každý lead dostane skutečný rozhovor, jasnou nabídku a follow up.",
    "st4.t": "Škálování", "st4.w": "Všichni tři", "st4.p": "Za to, co konvertuje, dáme víc, a systémy za tím držíme v bezpečí.",

    "contact.h2": "Máte co spustit?",
    "contact.lede": "Napište nám, co prodáváte a kde to chcete mít za 90 dní. Odpovídáme do jednoho pracovního dne.",
    "form.name": "Jméno", "form.mail": "E-mail", "form.need": "Co potřebujete?",
    "form.msg": "Detaily projektu", "form.send": "Odeslat zprávu",
    "form.o1": "Marketingová strategie a Meta reklamy", "form.o2": "Prodej a uzavírání",
    "form.o3": "Vývoj a bezpečnost", "form.o4": "Všechno dohromady",
    "form.subject": "Nový projekt: ",
    "form.ok": "Děkujeme{name}. Měl by se otevřít váš e-mailový klient s připravenou zprávou. Pokud ne, napište na {email}.",

    "footer.blurb": "Marketing, prodej a vývoj od jednoho malého týmu.",
    "footer.contact": "Kontakt", "footer.top": "Zpět nahoru ↑",

    "about.label": "O nás", "about.h2": "Lidé za tou prací.",
    "about.lede": "Kdo jsme, jak jsme se sem dostali a co děláme každý den.",
    "about.close": "Zavřít",
    "about.teo.p1": "Teo začínal u obsahové strategie, kde se naučil přesně to, co lidi donutí zastavit scrollování a dávat pozor. Odtud přešel k placenému marketingu, kde se každý nápad musí obhájit reálnými čísly.",
    "about.teo.p2": "Dnes vede strategii každého projektu, který tým vezme. Nastuduje trh, najde úhel, který konkurence přehlédla, a udělá z něj kampaně, kreativu a funnely postavené na konverzi. Žije v platformách, na kterých inzeruje, takže ví, které trendy se vyplatí chytit a které přeskočit.",
    "about.teo.s1": "Roky v marketingu", "about.teo.s2": "Roky ve strategii a obsahu",
    "about.teo.cap1": "Práce odkudkoliv", "about.teo.cap2": "Reklamní kreativy pro obchod s olivovým olejem",
    "about.teo.cap3": "Střih videa z eventu", "about.teo.cap4": "Natáčení obsahu",
    "about.michael.p1": "Michal je hlas, který klienti slyší jako první, a důvod, proč podepíšou. Mění zájem na rozhovory a rozhovory na dlouhodobá partnerství, přímým stylem, kterému lidé věří.",
    "about.michael.s1": "Roky v prodeji",
    "about.michael.s2": "Roky na volné noze",
    "about.michael.cap1": "Připravená zasedačka před schůzkou",
    "about.michael.cap2": "Cestou ke klientovi",
    "about.michael.cap3": "Seminář o osobních financích",
    "about.michael.cap4": "Práce z kavárny v Žilině",
    "about.pkb.p1": "PKB píše kód víc než osm let a poslední tři pracuje jako freelance vývojář. Staví kompletní produkty od nuly: webové aplikace, backendy, dashboardy a integrace, které to všechno drží pohromadě, jako například platformu ClashTX.",
    "about.pkb.p2": "Nejhlouběji jde v bezpečnosti. Dřív než cokoliv pustíme ven, sám to napadne stejnými nástroji jako skuteční útočníci, od skenů sítě po plné penetrační testy, a opraví každé slabé místo. Mimo obrazovku si pájí vlastní hardware a brousí si logiku na soutěžním programování.",
    "about.pkb.s1": "Let programování", "about.pkb.s2": "Roky na volné noze",
    "about.pkb.cap1": "Jeho pracovní stůl na hardware a kód", "about.pkb.cap2": "Stavba platformy ClashTX",
    "about.pkb.cap3": "Bezpečnostní testování před spuštěním"
  }

  };

  const KEY = "reviewus-lang";
  const codes = ORDER.map(l => l.code);

  function detect() {
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (const c of list) {
      const base = String(c).toLowerCase().split("-")[0];
      if (codes.includes(base)) return base;
    }
    return "en";
  }
  function stored() {
    try { const s = localStorage.getItem(KEY); if (s && codes.includes(s)) return s; } catch (e) {}
    return null;
  }

  let current = stored() || detect();
  const subs = [];

  function t(key) {
    const d = DICT[current] || DICT.en;
    const v = d[key];
    return v === undefined ? (DICT.en[key] === undefined ? key : DICT.en[key]) : v;
  }

  function apply(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    scope.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    scope.querySelectorAll("[data-i18n-attr]").forEach(el => {
      el.dataset.i18nAttr.split(";").forEach(pair => {
        const [attr, key] = pair.split(":");
        if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
      });
    });
    document.documentElement.lang = current;
    document.title = t("meta.title");
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
  }

  function set(code, opts) {
    if (!codes.includes(code) || code === current) return;
    current = code;
    try { localStorage.setItem(KEY, code); } catch (e) {}
    const html = document.documentElement;
    if (opts && opts.animate !== false) {
      html.classList.add("swapping");
      setTimeout(() => { subs.forEach(fn => fn(current)); html.classList.remove("swapping"); }, 200);
    } else {
      subs.forEach(fn => fn(current));
    }
  }

  window.i18n = {
    t, apply, set,
    langs: ORDER,
    get current() { return current; },
    onChange(fn) { subs.push(fn); }
  };

  document.documentElement.lang = current;

  /* Clean up after the old Google Translate widget, if a visitor still carries its cookie. */
  try {
    if (document.cookie.indexOf("googtrans") > -1) {
      const host = location.hostname;
      ["/", location.pathname].forEach(p => {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=" + p;
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=" + p + "; domain=." + host;
      });
    }
  } catch (e) {}
})();
