import { Shield, Clock, Users, Play, Star, Heart } from "lucide-react";

const services = [
  {
    icon: Play,
    title: "Web Design & Sviluppo",
    description: "Siti web su misura, responsive e ottimizzati per la conversione. Design unico, zero template.",
    color: "amber",
    features: ["UI/UX Design", "React / Next.js", "Mobile-First", "Performance"],
  },
  {
    icon: Shield,
    title: "E-Commerce",
    description: "Negozio online completo con pagamenti sicuri, gestione inventario e integrazione AI per upselling.",
    color: "emerald",
    features: ["Stripe / PayPal", "Catalogo illimitato", "Dashboard analytics", "Upselling AI"],
  },
  {
    icon: Star,
    title: "Intelligenza Artificiale",
    description: "Chatbot, personalizzazione contenuti, analytics predittiva. L'AI che fa vendere di più.",
    color: "violet",
    features: ["Chatbot 24/7", "Personalizzazione", "Generazione contenuti", "Analytics predittiva"],
  },
  {
    icon: Clock,
    title: "SEO & Digital Marketing",
    description: "Posizionamento su Google, campagne adv e strategie di content marketing per il tuo business.",
    color: "sky",
    features: ["SEO On/Off-page", "Google Ads", "Local SEO", "Content Strategy"],
  },
  {
    icon: Users,
    title: "App Mobile",
    description: "Applicazioni iOS e Android native o cross-platform. Dal design alla pubblicazione negli store.",
    color: "rose",
    features: ["React Native", "Flutter", "PWA", "App native"],
  },
  {
    icon: Heart,
    title: "Manutenzione & Supporto",
    description: "Piani di manutenzione, aggiornamenti sicurezza, monitoraggio uptime e supporto tecnico dedicato.",
    color: "teal",
    features: ["Aggiornamenti", "Sicurezza", "Monitoraggio 24/7", "Backup automatico"],
  },
];

const colorMap: Record<string, { bg: string; border: string; icon: string; badge: string }> = {
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", icon: "text-amber-500", badge: "bg-amber-500 text-slate-950" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", icon: "text-emerald-500", badge: "bg-emerald-500 text-slate-950" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", icon: "text-violet-500", badge: "bg-violet-500 text-white" },
  sky: { bg: "bg-sky-500/10", border: "border-sky-500/20", icon: "text-sky-500", badge: "bg-sky-500 text-slate-950" },
  rose: { bg: "bg-rose-500/10", border: "border-rose-500/20", icon: "text-rose-500", badge: "bg-rose-500 text-white" },
  teal: { bg: "bg-teal-500/10", border: "border-teal-500/20", icon: "text-teal-500", badge: "bg-teal-500 text-slate-950" },
};

export function Services() {
  return (
    <section id="servizi" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">I nostri servizi</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Tutto ciò di cui hai bisogno per il tuo business digitale
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Da OKSitiweb offriamo soluzioni complete: dal design allo sviluppo, dall'AI al marketing. Un unico partner per la tua presenza online.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const colors = colorMap[service.color];
            return (
              <div
                key={service.title}
                className={`group relative bg-slate-950 border ${colors.border} rounded-2xl p-6 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/5`}
              >
                <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <service.icon size={24} className={colors.icon} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm mb-5 leading-relaxed">{service.description}</p>

                <div className="flex flex-wrap gap-2">
                  {service.features.map((f) => (
                    <span key={f} className={`text-xs font-medium px-2.5 py-1 rounded-full ${colors.badge}`}>
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}