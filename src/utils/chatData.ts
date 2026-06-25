export const CR = "\n\n📞 Contattaci: 3391486045 | info@oksitiweb.it | C.so Francia 10098, Rivoli (TO)";
export const CS = "\n\n📋 Contattaci: 3391486045 | info@oksitiweb.it";

export const projectTypes = [
  { value: "vetrina", label: "📌 Sito Vetrina", base: 2200, pageAdd: 150 },
  { value: "ecommerce", label: "🛒 E-Commerce", base: 4200, pageAdd: 200 },
  { value: "app", label: "📱 App Mobile", base: 5500, pageAdd: 300 },
  { value: "chatbot", label: "🤖 Chatbot AI", base: 2800, pageAdd: 0 },
  { value: "ai_powered", label: "🧠 Sito AI-Powered", base: 4200, pageAdd: 250 },
  { value: "landing", label: "🚀 Landing Page", base: 1200, pageAdd: 100 },
  { value: "brand", label: "🎨 Logo & Brand", base: 1200, pageAdd: 0 },
  { value: "webapp", label: "💻 Web App SaaS", base: 6000, pageAdd: 350 },
];

export const featureOptions = [
  { id: "blog", label: "📝 Blog/News", price: 400 },
  { id: "booking", label: "📅 Prenotazioni", price: 600 },
  { id: "payments", label: "💳 Pagamenti Online", price: 800 },
  { id: "multilang", label: "🌍 Multilingua", price: 500 },
  { id: "crm", label: "👥 CRM Integrazione", price: 700 },
  { id: "analytics", label: "📊 Dashboard Analytics", price: 500 },
  { id: "social", label: "📱 Social Media Integ.", price: 300 },
  { id: "whatsapp", label: "💬 WhatsApp Integ.", price: 400 },
  { id: "newsletter", label: "✉️ Newsletter & Email", price: 350 },
  { id: "maps", label: "🗺️ Mappe & Geoloc.", price: 250 },
  { id: "reviews", label: "⭐ Sistema Recensioni", price: 300 },
  { id: "chatbot_basic", label: "🤖 Chatbot Base", price: 800 },
];

export const urgencyOptions = [
  { value: "normal", label: "⏱️ Normale", multiplier: 1 },
  { value: "express", label: "⚡ Express (-30% tempi)", multiplier: 1.2 },
  { value: "priority", label: "🚀 Priorità Massima", multiplier: 1.35 },
];

export interface QuoteState {
  projectType: string;
  pages: string;
  features: string[];
  urgency: string;
  seo: boolean;
  maintenance: boolean;
  ai: boolean;
}

export function calculateQuote(q: QuoteState) {
  const pt = projectTypes.find(p => p.value === q.projectType);
  if (!pt) return { total: 0, breakdown: [] as string[], timeRange: "", torinoAvg: 0 };

  let total = pt.base;
  const breakdown: string[] = [`${pt.label}: €${pt.base.toLocaleString("it-IT")}`];

  const pagesNum = parseInt(q.pages) || 1;
  if (pagesNum > 1 && pt.pageAdd > 0) {
    const extraPages = (pagesNum - 1) * pt.pageAdd;
    total += extraPages;
    breakdown.push(`📄 ${pagesNum} pagine (+€${extraPages.toLocaleString("it-IT")})`);
  }

  q.features.forEach(fId => {
    const feat = featureOptions.find(f => f.id === fId);
    if (feat) { total += feat.price; breakdown.push(`${feat.label}: €${feat.price.toLocaleString("it-IT")}`); }
  });

  if (q.seo) { total += 700; breakdown.push("🔍 SEO Avanzato: €700"); }
  if (q.maintenance) { total += 130; breakdown.push("🛡️ Manutenzione 1° mese: €130/mese"); }
  if (q.ai && q.projectType !== "chatbot" && q.projectType !== "ai_powered") {
    total += 1200; breakdown.push("🤖 Integrazione AI Base: €1.200");
  }

  const urg = urgencyOptions.find(u => u.value === q.urgency);
  if (urg && urg.multiplier > 1) {
    const extra = Math.round(total * (urg.multiplier - 1));
    total = Math.round(total * urg.multiplier);
    breakdown.push(`${urg.label}: +€${extra.toLocaleString("it-IT")}`);
  }

  const torinoAvg = Math.round(total * 1.13);

  let timeRange = "";
  switch (q.projectType) {
    case "vetrina": timeRange = q.urgency === "priority" ? "2-3 sett." : q.urgency === "express" ? "2-4 sett." : "3-5 sett."; break;
    case "ecommerce": timeRange = q.urgency === "priority" ? "5-7 sett." : q.urgency === "express" ? "5-7 sett." : "7-10 sett."; break;
    case "app": timeRange = q.urgency === "priority" ? "6-10 sett." : q.urgency === "express" ? "7-10 sett." : "9-14 sett."; break;
    case "chatbot": timeRange = q.urgency === "priority" ? "1-2 sett." : q.urgency === "express" ? "2-3 sett." : "2-4 sett."; break;
    case "ai_powered": timeRange = q.urgency === "priority" ? "3-5 sett." : q.urgency === "express" ? "4-6 sett." : "5-8 sett."; break;
    case "landing": timeRange = q.urgency === "priority" ? "1 sett." : q.urgency === "express" ? "1-2 sett." : "2-3 sett."; break;
    case "brand": timeRange = q.urgency === "priority" ? "1-2 sett." : q.urgency === "express" ? "2 sett." : "2-3 sett."; break;
    case "webapp": timeRange = q.urgency === "priority" ? "7-10 sett." : q.urgency === "express" ? "8-11 sett." : "10-16 sett."; break;
    default: timeRange = "3-8 settimane";
  }

  return { total, breakdown, timeRange, torinoAvg };
}