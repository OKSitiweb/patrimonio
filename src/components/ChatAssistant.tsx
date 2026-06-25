import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const quickActions = [
  { label: "💰 Prezzi", message: "Quanto costa un sito web?" },
  { label: "⏱️ Tempi", message: "Quanto tempo richiede un progetto?" },
  { label: "🤖 Servizi AI", message: "Quali servizi AI offrite?" },
  { label: "📞 Contatti", message: "Come posso contattarvi?" },
  { label: "🎨 Portfolio", message: "Posso vedere i vostri lavori?" },
  { label: "🛡️ Garanzie", message: "Quali garanzie offrite?" },
];

const commands = [
  { cmd: "/ai", desc: "Panoramica servizi AI" },
  { cmd: "/prezzi", desc: "Listino prezzi" },
  { cmd: "/tempi", desc: "Tempi di realizzazione" },
  { cmd: "/processo", desc: "Il nostro processo" },
  { cmd: "/contatti", desc: "Informazioni contatti" },
  { cmd: "/help", desc: "Lista comandi disponibili" },
];

function getAIResponse(input: string): { text: string; suggestions?: string[] } {
  const raw = input.trim().toLowerCase();
  const lower = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  if (raw.startsWith("/")) {
    const cmd = raw.split(" ")[0];
    switch (cmd) {
      case "/ai":
        return {
          text: "🤖 Servizi AI di OKSitiweb:\n\n🧠 Siti AI-Powered — Si adattano al comportamento degli utenti\n🤖 Chatbot Intelligenti — Assistenza 24/7\n⚡ Generazione Contenuti — Copy e immagini AI\n📊 Analytics Predittiva — Anticipa trend\n🎯 Personalizzazione Dynamic — Contenuti su misura\n\nVuoi approfondire?",
          suggestions: ["Dimmi di più sui chatbot", "Quanto costa integrare l'AI?"],
        };
      case "/prezzi":
        return {
          text: "💰 Listino prezzi OKSitiweb:\n\n📌 Sito Vetrina — da 2.500€\n📌 E-Commerce — da 5.000€\n📌 App Mobile — da 6.000€\n📌 Chatbot AI — da 3.000€\n📌 Sito AI-Powered — da 4.500€\n📌 SEO Avanzato — da 800€/mese\n📌 Manutenzione — da 150€/mese\n\n💡 Il primo consulto è gratuito!",
          suggestions: ["Offrite piani rateizzati?", "Voglio un preventivo personalizzato"],
        };
      case "/tempi":
        return {
          text: "⏱️ Tempi di realizzazione OKSitiweb:\n\n🚀 Sito Vetrina — 4-6 settimane\n🛒 E-Commerce — 8-12 settimane\n📱 App Mobile — 10-16 settimane\n🤖 Chatbot AI — 3-5 settimane\n🧠 Sito AI-Powered — 6-10 settimane",
          suggestions: ["Si possono accelerare i tempi?", "Come avviene il processo di lavoro?"],
        };
      case "/processo":
        return {
          text: "🔄 Il processo OKSitiweb in 5 fasi:\n\n1️⃣ DISCOVERY — Incontro conoscitivo gratuito\n2️⃣ DESIGN — Wireframe e mockup, revisioni infinite\n3️⃣ SVILUPPO — Codifica moderna, aggiornamenti settimanali\n4️⃣ TESTING — Test cross-browser, performance, sicurezza\n5️⃣ LANCIO — Deploy, formazione, primo mese assistenza incluso!",
          suggestions: ["Come comunicate durante il progetto?"],
        };
      case "/contatti":
        return {
          text: "📞 Come contattare OKSitiweb:\n\n📧 Email: info@oksitiweb.it\n💬 Chat: Sono Nova, qui 24/7!\n🆓 Primo Consulto: Sempre gratuito!\n🏢 Sede: Rivoli (TO), Via Roma 42\n\nOrari ufficio: Lun-Ven 9:00-18:00",
          suggestions: ["Voglio prenotare un consulto gratuito"],
        };
      case "/help":
        return {
          text: "📋 Comandi disponibili di Nova:\n\n  /ai — Panoramica servizi AI\n  /prezzi — Listino prezzi\n  /tempi — Tempi di realizzazione\n  /processo — Il nostro processo\n  /contatti — Informazioni di contatto\n  /help — Questa lista\n\n💡 Puoi anche scrivere in italiano naturale!",
          suggestions: ["Quali servizi AI offrite?", "Quanto costa un sito web?"],
        };
      default:
        return {
          text: `Comando "${cmd}" non riconosciuto. Digita /help per la lista dei comandi! 👀`,
          suggestions: ["/help"],
        };
    }
  }

  const rules: { keywords: string[]; response: string; suggestions?: string[] }[] = [
    {
      keywords: ["ciao", "salve", "buongiorno", "buonasera", "hey", "hello", "hi", "ehi"],
      response: "Ciao! 👋 Sono Nova, l'assistente virtuale di OKSitiweb. Sono qui per aiutarti con qualsiasi informazione sui nostri servizi web e AI a Rivoli, Torino e oltre. Cosa ti interessa sapere?",
      suggestions: ["Quali servizi offrite?", "Quanto costa un sito?", "Parlami dell'AI", "/help"],
    },
    {
      keywords: ["grazie", "gentile", "bravo", "ottimo", "perfetto", "eccellente", "fantastico"],
      response: "Grazie a te! 😊 Sono Nova, sempre qui per aiutarti. Se hai altre domande su OKSitiweb e i nostri servizi, non esitare a chiedere!",
      suggestions: ["Quali servizi AI offrite?", "Come posso contattarvi?"],
    },
    {
      keywords: ["chi siete", "cosa fate", "presentatevi", "oksitiweb", "agenzia", "azienda", "team"],
      response: "🏗️ OKSitiweb è una web agency con sede a Rivoli (Torino)!\n\nCon 8+ anni di esperienza e 150+ progetti completati, operiamo su Rivoli, Torino, tutto il Piemonte e in tutta Italia. 🌍\n\nIl nostro team include:\n🎨 Designer UI/UX\n💻 Sviluppatori Frontend & Backend\n🤖 Ingegneri AI & Machine Learning\n📊 Specialisti SEO & Marketing\n📱 Sviluppatori Mobile\n\nIl 98% dei nostri clienti è soddisfatto! 🏆",
      suggestions: ["Dove siete ubicati?", "Posso vedere i vostri lavori?"],
    },
    {
      keywords: ["come stai", "come va", "tutto bene", "come ti chiami"],
      response: "Mi chiamo Nova! 🤖 Sto benissimo, grazie per chiedere! Sono l'assistente AI di OKSitiweb, sempre pronta ad aiutarti. Come posso esserti utile oggi? 😊",
    },
    {
      keywords: ["addio", "arrivederci", "bye", "a presto", "ci vediamo"],
      response: "Arrivederci! 👋 È stato piacevole aiutarti. Ricorda che Nova è sempre qui se hai bisogno. Buona giornata e... a presto! 😊",
    },
    {
      keywords: ["dove siete", "sede", "ubicazione", "rivoli", "torino", "piemonte", "dove operate", "area", "zona", "territorio"],
      response: "📍 OKSitiweb ha sede a Rivoli, in provincia di Torino!\n\nOperiamo su:\n🏘️ Rivoli — La nostra città\n🏙️ Torino — Tutti i quartieri\n🏔️ Piemonte — Tutta la regione\n🇮🇹 Tutta Italia — Da Nord a Sud\n🌍 Mondo — Collaborazioni da remoto!\n\nLa distanza non è un problema! 💻",
      suggestions: ["Come comunicate da remoto?", "Voglio prenotare una consulenza gratuita"],
    },
    {
      keywords: ["prezzo", "costo", "quanto costa", "budget", "tariffe", "preventivo", "pagamento", "rate", "euro", "soldi", "spesa"],
      response: "💰 I prezzi OKSitiweb variano per complessità:\n\n• Sito Vetrina — da 2.500€\n• E-Commerce — da 5.000€\n• App Mobile — da 6.000€\n• Chatbot AI — da 3.000€\n• Sito AI-Powered — da 4.500€\n• SEO Avanzato — da 800€/mese\n• Manutenzione — da 150€/mese\n\n💡 Offriamo piani rateizzati fino a 12 mesi. Il primo consulto è sempre gratuito!\n\nDigita /prezzi per il listino completo!",
      suggestions: ["Offrite piani rateizzati?", "Voglio un preventivo personalizzato"],
    },
    {
      keywords: ["rate", "rateizzare", "pagamento dilazionato", "finanziamento", "a rate", "mensilita"],
      response: "💳 Sì, OKSitiweb offre piani di pagamento flessibili!\n\n• Fino a 12 mesi senza interessi per progetti sopra i 3.000€\n• Pagamento suddiviso in milestone: 40% inizio, 30% metà, 30% lancio\n• Manutenzione: pagamento mensile\n\nNon lasciamo che il budget sia un ostacolo! 🤝",
      suggestions: ["Quali metodi di pagamento accettate?", "Voglio un preventivo personalizzato"],
    },
    {
      keywords: ["tempo", "quanto tempo", "durata", "scadenza", "quando", "giorni", "settimane", "mese", "veloce", "urgente"],
      response: "⏱️ I tempi OKSitiweb dipendono dalla complessità:\n\n• Sito Vetrina — 4-6 settimane\n• E-Commerce — 8-12 settimane\n• App Mobile — 10-16 settimane\n• Chatbot AI — 3-5 settimane\n• Sito AI-Powered — 6-10 settimane\n\n🚀 Per progetti urgenti, modalità express con supplemento del 25%.\n\nDigita /tempi per i dettagli!",
      suggestions: ["Si possono accelerare i tempi?", "Come avviene il processo di lavoro?"],
    },
    {
      keywords: ["ai", "artificiale", "intelligenza", "machine learning", "ml", "deep learning", "neurale"],
      response: "🤖 OKSitiweb è pioniera nell'integrazione AI per il web!\n\nI nostri 5 servizi AI:\n\n🧠 Siti AI-Powered — Si ottimizzano automaticamente\n🤖 Chatbot Intelligenti — Assistenza 24/7\n⚡ Generazione Contenuti — Copy e immagini AI\n📊 Analytics Predittiva — Anticipa trend\n🎯 Personalizzazione Dynamic — Contenuti su misura\n\nDigita /ai per i dettagli!",
      suggestions: ["Come funziona la personalizzazione AI?", "Dimmi di più sui chatbot", "Quanto costa integrare l'AI?"],
    },
    {
      keywords: ["chatbot", "assistente virtuale", "bot", "automazione conversazionale"],
      response: "🤖 I chatbot AI sono una specialità di OKSitiweb!\n\nCosa fanno:\n• Rispondono alle domande dei clienti 24/7\n• Guidano gli acquisti nel tuo e-commerce\n• Risolvono problemi comuni automaticamente\n• Parlano più lingue\n• Si integrano con WhatsApp, Telegram e il tuo sito\n\nRisultati medi:\n📈 +40% di lead generati\n📉 -30-50% costi di assistenza\n😊 +60% soddisfazione clienti\n\nLo stai già usando! Sono Nova! 😄",
      suggestions: ["Come viene addestrato il chatbot?", "Quanto costa un chatbot?"],
    },
    {
      keywords: ["web design", "design", "grafica", "layout", "interfaccia", "ui", "ux", "user experience"],
      response: "🎨 Il design è il cuore di OKSitiweb!\n\n• Zero template — tutto su misura per il tuo brand\n• Wireframe interattivi prima dei mockup\n• Design system coerente e scalabile\n• Accessibilità WCAG 2.1 AA sempre inclusa\n• Mobile-first responsive design\n\nRevisioni infinite fino all'approvazione ✅\n\nSiti che non sono solo belli, ma convertono! 🚀",
      suggestions: ["Come scegliete lo stile?", "Cos'è l'accessibilità web?"],
    },
    {
      keywords: ["ecommerce", "negozio", "vendere", "shop", "prodotto", "carrello", "shopify", "woocommerce"],
      response: "🛒 OKSitiweb crea e-commerce che vendono!\n\n🛍️ Catalogo prodotti illimitato\n💳 Integrazione pagamenti (Stripe, PayPal, Nexi)\n📦 Gestione inventario e ordini\n🚚 Calcolo spedizioni in tempo reale\n📊 Dashboard analytics completa\n🎯 Upselling e cross-selling AI\n\nI nostri e-commerce hanno in media +35% di conversioni! 📈",
      suggestions: ["Quanto costa un e-commerce?", "Integrate sistemi di pagamento?"],
    },
    {
      keywords: ["app", "mobile", "smartphone", "ios", "android", "nativa", "react native", "flutter"],
      response: "📱 OKSitiweb sviluppa app per ogni piattaforma:\n\n• Cross-platform (React Native/Flutter) — Un codice, due piattaforme\n• Nativo (Swift/Kotlin) — Performance massima\n• PWA — App-like nel browser\n\nDal design alla pubblicazione negli store, ci occupiamo di tutto! 🚀",
      suggestions: ["Quanto costa un'app?", "React Native o Flutter?"],
    },
    {
      keywords: ["seo", "motore di ricerca", "google", "posizionamento", "visibilita", "ranking", "traffico organico"],
      response: "🔍 Il SEO è nel DNA di OKSitiweb!\n\nSEO Base (incluso in ogni progetto):\n✅ HTML semantico e meta tag\n✅ Velocità di caricamento ottimizzata\n✅ Design responsive\n\nSEO Avanzato (da 800€/mese):\n📈 Analisi competitor e keyword research\n🔧 Ottimizzazione tecnica avanzata\n📝 Strategia content e blog\n🎯 Local SEO per Rivoli e Torino\n\nRisultati medi dopo 6 mesi: +40% traffico organico! 🚀",
      suggestions: ["Quanto tempo per vedere risultati SEO?", "Cos'è la local SEO?"],
    },
    {
      keywords: ["manutenzione", "assistenza", "supporto", "bug", "problema", "aggiornamento", "monitoraggio"],
      response: "🛡️ Piani di manutenzione OKSitiweb:\n\n📌 Starter — 150€/mese\n📌 Professional — 300€/mese\n📌 Enterprise — 500€/mese\n\nIl primo mese è sempre incluso nel progetto! 🎁",
      suggestions: ["Cosa succede se trovo un bug?", "Il supporto è incluso nel progetto?"],
    },
    {
      keywords: ["processo", "come lavorate", "metodologia", "workflow", "fasi", "approccio"],
      response: "🔄 Il processo OKSitiweb in 5 fasi:\n\n1️⃣ DISCOVERY — Incontro conoscitivo gratuito\n2️⃣ DESIGN — Wireframe e mockup, revisioni infinite\n3️⃣ SVILUPPO — Codifica moderna, aggiornamenti settimanali\n4️⃣ TESTING — Test cross-browser, performance, sicurezza\n5️⃣ LANCIO — Deploy, formazione, primo mese assistenza incluso!\n\nDigita /processo per i dettagli! 📋",
      suggestions: ["Come comunicate durante il progetto?"],
    },
    {
      keywords: ["garanzia", "garanzie", "sicurezza", "rimborsi", "soddisfatto", "insoddisfatto"],
      response: "🛡️ Le garanzie OKSitiweb:\n\n✅ Soddisfatti o Rielaborati — Revisioni infinite\n✅ Nessuna Sorpresa — Nessun costo nascosto\n✅ Codice di Qualità — Test automatizzati\n✅ Supporto Post-Lancio — Bug fix gratuiti per 90 giorni\n✅ Proprietà Intellettuale — Tu sei proprietario al 100%\n\nIl 98% dei nostri clienti è soddisfatto! 🏆",
      suggestions: ["E se non sono soddisfatto?", "I bug sono inclusi nella garanzia?"],
    },
    {
      keywords: ["portfolio", "esempio", "lavori", "progetti", "casi", "clienti", "showcase", "realizzazioni"],
      response: "🖼️ OKSitiweb ha completato 150+ progetti!\n\nCasi di successo:\n• FoodVista — E-commerce con +45% conversioni\n• TechFlow — SaaS B2B con 10K+ utenti\n• MediCare+ — Piattaforma sanitaria GDPR-compliant\n• EduNext — Piattaforma e-learning con AI\n\nScorri fino alla sezione Portfolio per vedere i lavori! 👇",
      suggestions: ["Avete lavorato nel mio settore?"],
    },
    {
      keywords: ["contatto", "email", "telefono", "chiamare", "parlare", "whatsapp", "incontrare", "consulenza"],
      response: "📞 Modi per contattare OKSitiweb:\n\n📧 Email: info@oksitiweb.it\n📋 Form Contatti: Scorri la pagina!\n🆓 Consulenza Gratuita: 30 minuti\n🏢 Sede: Rivoli (TO), Via Roma 42\n\nOrari: Lun-Ven 9:00-18:00\nMa io, Nova, sono qui 24/7! 😊",
      suggestions: ["Voglio prenotare una consulenza", "Quanto dura il primo incontro?"],
    },
    {
      keywords: ["differenza", "perche voi", "perche scegliervi", "vantaggi", "competitori", "concorrenza", "meglio"],
      response: "🏆 Perché scegliere OKSitiweb:\n\n📍 Sede reale a Rivoli (TO)\n🤖 Pionieri AI — Integriamo AI in ogni progetto\n💯 Trasparenza — Prezzi chiari, nessun costo nascosto\n🔄 Revisioni infinite — Se non ti piace, lo rifacciamo\n🛡️ Garanzie solide — Bug fix gratuiti per 90 giorni\n🌍 Operativi ovunque — Da Rivoli al mondo!\n📚 Formazione inclusa\n\nIl 98% dei nostri clienti torna per nuovi progetti! 🏆",
    },
    {
      keywords: ["sviluppo", "codice", "programmare", "tecnologia", "stack", "framework", "react", "javascript"],
      response: "💻 Le tecnologie preferite di OKSitiweb:\n\nFrontend: React / Next.js, TypeScript, Tailwind CSS\nBackend: Node.js / Express, Python / FastAPI, PostgreSQL\nCMS: Strapi (Headless), WordPress\nInfrastruttura: Vercel / AWS, Docker, CI/CD\n\nOgni progetto usa lo stack più adatto alle esigenze! 🎯",
    },
    {
      keywords: ["responsive", "mobile", "cellulare", "telefono", "adattabile", "dispositivo", "tablet"],
      response: "📱 Tutti i siti OKSitiweb sono responsive al 100%!\n\n✅ Perfetti su smartphone, tablet e desktop\n✅ Mobile-first design\n✅ Test su dispositivi reali\n✅ Performance ottimizzata su mobile\n\nGoogle penalizza i siti non mobile-friendly. Con OKSitiweb, il tuo sito sarà perfetto ovunque! 📲",
    },
    {
      keywords: ["velocita", "lento", "caricamento", "performance", "core web vitals", "page speed"],
      response: "⚡ La velocità è fondamentale per OKSitiweb!\n\nI nostri siti caricano in < 2 secondi:\n🚀 Next.js con SSR/SSG\n🖼️ Ottimizzazione immagini automatica\n📦 Code splitting e lazy loading\n☁️ CDN globale\n💾 Caching intelligente\n\nCore Web Vitals sempre nel verde! 🏆",
    },
    {
      keywords: ["privacy", "cookie", "gdpr", "informativa", "consenso"],
      response: "🛡️ OKSitiweb ti rende GDPR-compliant!\n\n✅ Cookie banner personalizzato\n✅ Privacy Policy e Cookie Policy\n✅ Gestione consensi avanzata\n✅ Diritto alla cancellazione\n\nLa privacy non è un optional — è la legge! 📋",
    },
    {
      keywords: ["logo", "brand", "identita", "branding", "immagine coordinata"],
      response: "🎨 OKSitiweb crea identità visive memorabili!\n\n✅ Logo design professionale\n✅ Brand identity completa\n✅ Immagine coordinata\n✅ Brand book e linee guida\n\nIl tuo brand merita di essere riconoscibile! 🌟",
    },
    {
      keywords: ["social", "facebook", "instagram", "linkedin", "social media", "marketing digitale", "adv", "pubblicita"],
      response: "📱 OKSitiweb offre strategie social e digital marketing!\n\n✅ Gestione profili social\n✅ Creazione contenuti\n✅ Campagne pubblicitarie (Meta, Google Ads)\n✅ Community management\n✅ Report e analytics\n\nI social sono il canale più economico per acquisire clienti. 🚀",
    },
    {
      keywords: ["remoto", "distanza", "smart working", "lavoro da remoto", "videochiamata", "online"],
      response: "🌍 Certo! OKSitiweb lavora anche da remoto!\n\n📹 Videochiamate per briefing e review\n💬 Slack/Teams per comunicazione quotidiana\n📊 Dashboard per monitorare i progressi\n📋 Trello/Asana per gestione progetto\n\nLa distanza non è un problema! 🚀",
    },
    {
      keywords: ["curriculum", "cv", "lavora con noi", "assumete", "carriera"],
      response: "💼 OKSitiweb è sempre alla ricerca di talenti!\n\nCerchiamo:\n🎨 Designer UI/UX\n💻 Sviluppatori Frontend (React/Next.js)\n🔧 Sviluppatori Backend (Node.js/Python)\n🤖 Ingegneri AI/ML\n📊 Specialisti SEO\n\nInvia il tuo CV a: careers@oksitiweb.it 🏢🏠",
    },
    {
      keywords: ["hosting", "server", "dominio", "dns", "cloud", "aws", "vercel"],
      response: "☁️ OKSitiweb si occupa di tutta l'infrastruttura!\n\n🚀 Vercel — Per siti Next.js/React\n☁️ AWS — Per progetti enterprise\n🇮🇹 Hosting Italiano — Conformità GDPR\n\n✅ SSL/HTTPS gratuito\n✅ Backup automatici giornalieri\n✅ Monitoraggio uptime 24/7\n\nNon devi preoccuparti di nulla! 😊",
    },
    {
      keywords: ["cms", "gestione", "contenuti", "wordpress", "strapi", "autonomo", "modificare", "aggiornare"],
      response: "✍️ Gestisci i contenuti in autonomia con OKSitiweb!\n\n🔵 WordPress — Il più usato al mondo\n🟢 Strapi — Headless CMS, API-first\n🟡 CMS Custom — Su misura per te\n\nPer tutti: formazione completa inclusa! 🎓",
    },
    {
      keywords: ["multilingua", "lingua", "inglese", "traduzione", "internazionale", "i18n"],
      response: "🌍 OKSitiweb crea siti multilingua!\n\n✅ Traduzione contenuti professionali\n✅ SEO internazionale (hreflang)\n✅ URL localizzati (/en, /it, /es)\n✅ Switcher lingua intuitivo\n\nVuoi vendere all'estero? Noi siamo pronti! 🌎",
    },
    {
      keywords: ["accessibilita", "disabilita", "wcag", "screen reader"],
      response: "♿ L'accessibilità è un diritto per OKSitiweb!\n\n✅ WCAG 2.1 livello AA\n✅ Navigazione da tastiera\n✅ Contrasti adeguati\n✅ Compatibilità con screen reader\n\nIl 15% della popolazione ha una disabilità. Non perdere quel 15%! 🤝",
    },
    {
      keywords: ["sicurezza ai", "ai sicura", "privacy ai", "dati personali", "gdpr"],
      response: "🛡️ La sicurezza nell'AI è priorità per OKSitiweb:\n\n✅ Completamente GDPR-compliant\n✅ Dati crittografati end-to-end\n✅ Server in Europa (Italia/Germania)\n✅ Nessun dato condiviso con terze parti\n✅ Modelli AI isolati per ogni cliente\n\nL'AI non sostituisce il giudizio umano — lo potenzia!",
    },
    {
      keywords: ["consulenza gratuita", "primo incontro", "consulto", "incontro conoscitivo"],
      response: "🆓 La consulenza gratuita OKSitiweb è il primo passo!\n\n📋 Analisi della tua situazione\n🎯 Definizione degli obiettivi\n💡 Strategia e raccomandazioni\n💰 Stima budget indicativa\n\nDurata: 30 minuti | Videochiamata | Zero impegno!\n\nCompila il form Contatti per prenotare! 📅",
      suggestions: ["Come posso prenotare?", "Cosa devo preparare per la consulenza?"],
    },
    {
      keywords: ["settore", "industria", "nicchia", "verticale", "mercato"],
      response: "🌐 OKSitiweb lavora in tanti settori:\n\n🏢 Corporate & Finance\n🛍️ Retail & Fashion\n🍽️ Ristorazione & Hospitality\n🏥 Sanità & Benessere\n🎓 Istruzione & Formazione\n🏗️ Edilizia & Immobiliare\n⚖️ Legale & Professionisti\n🎮 Gaming & Entertainment\n\nOgni settore ha esigenze specifiche — ci adattiamo! 🎯",
    },
    {
      keywords: ["referral", "partner", "collaborazione", "affiliazione"],
      response: "🤝 OKSitiweb offre un programma partner!\n\nGuadagna il 10% di commissione per ogni cliente segnalato:\n• Nessun limite di segnalazioni\n• Pagamento entro 30 giorni\n• Dashboard dedicata\n\nConosci qualcuno che ha bisogno di un sito? Segnalalo e guadagna! 💰",
    },
  ];

  for (const rule of rules) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return { text: rule.response, suggestions: rule.suggestions };
    }
  }

  return {
    text: "🤔 Non sono sicura di aver capito. Sono Nova, l'assistente di OKSitiweb, e posso aiutarti con:\n\n• 💰 Prezzi e preventivi\n• 🤖 Servizi AI\n• 🎨 Web design e sviluppo\n• 🔍 SEO e marketing\n• 📱 App mobile\n• 🛡️ Garanzie e supporto\n\nProva a riformulare, oppure digita /help!",
    suggestions: ["/help", "Quali servizi offrite?", "Quanto costa un sito web?"],
  };
}

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "👋 Ciao! Sono Nova, l'assistente virtuale di OKSitiweb! 🚀\n\nSono qui per rispondere a tutte le tue domande su:\n• 💰 Prezzi e preventivi\n• 🤖 Servizi AI\n• 🎨 Web design e sviluppo\n• 🔍 SEO e marketing\n• 📱 App mobile\n• 📍 Area operativa (Rivoli, Torino, Italia, mondo)\n\nCome posso aiutarti oggi?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showCommands, setShowCommands] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: messages.length,
      text: text.trim(),
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setShowCommands(false);
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(text);
      const botMsg: Message = {
        id: messages.length + 1,
        text: response.text,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
          isOpen
            ? "bg-slate-800 hover:bg-slate-700 scale-0"
            : "bg-amber-500 hover:bg-amber-400 hover:scale-110 shadow-amber-500/25"
        }`}
      >
        <span className="text-2xl">💬</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-6rem)] bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl shadow-black/40 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-amber-500 px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-slate-950 rounded-full flex items-center justify-center text-amber-500 font-bold text-sm">
                N
              </div>
              <div>
                <div className="text-slate-950 font-bold text-sm">Nova</div>
                <div className="text-slate-950/70 text-xs">Assistente OKSitiweb</div>
              </div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full ml-1" />
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-950/70 hover:text-slate-950 transition-colors p-1"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-amber-500 text-slate-950 rounded-br-md"
                      : "bg-slate-900 text-slate-300 border border-slate-800 rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 pb-2 shrink-0">
            <div className="flex flex-wrap gap-1.5">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => sendMessage(action.message)}
                  className="text-xs bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-slate-400 hover:text-amber-400 px-2.5 py-1.5 rounded-lg transition-all duration-200"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Commands Toggle */}
          <div className="px-4 pb-1 shrink-0">
            <button
              onClick={() => setShowCommands(!showCommands)}
              className="text-xs text-slate-500 hover:text-amber-400 transition-colors"
            >
              {showCommands ? "▸ Nascondi comandi" : "▸ Mostra comandi (/)"}
            </button>
            {showCommands && (
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {commands.map((c) => (
                  <button
                    key={c.cmd}
                    onClick={() => sendMessage(c.cmd)}
                    className="text-xs text-left bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-slate-400 hover:text-amber-400 px-2.5 py-1.5 rounded-lg transition-all"
                  >
                    <span className="text-amber-500">{c.cmd}</span>
                    <span className="text-slate-500 ml-1">{c.desc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-slate-800 shrink-0">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Scrivi un messaggio..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
              >
                ➤
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}