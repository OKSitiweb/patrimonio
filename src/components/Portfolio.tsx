import { useState } from "react";
import { ArrowRight } from "lucide-react";

const categories = ["Tutti", "Siti Web", "E-Commerce", "App Mobile", "AI"];

const projects = [
  {
    title: "FoodVista",
    category: "E-Commerce",
    description: "E-commerce gourmet con +45% conversioni grazie alla personalizzazione AI",
    tags: ["React", "Node.js", "AI"],
    color: "amber",
    metric: "+45%",
    metricLabel: "conversioni",
  },
  {
    title: "TechFlow",
    category: "Siti Web",
    description: "Piattaforma SaaS B2B con 10K+ utenti attivi e dashboard analytics",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    color: "sky",
    metric: "10K+",
    metricLabel: "utenti",
  },
  {
    title: "MediCare+",
    category: "Siti Web",
    description: "Piattaforma sanitaria GDPR-compliant con prenotazioni online e telemedicina",
    tags: ["React", "Python", "GDPR"],
    color: "emerald",
    metric: "100%",
    metricLabel: "GDPR",
  },
  {
    title: "EduNext",
    category: "AI",
    description: "Piattaforma e-learning con tutor AI personalizzato e progress tracking",
    tags: ["Next.js", "OpenAI", "Tailwind"],
    color: "violet",
    metric: "AI",
    metricLabel: "powered",
  },
  {
    title: "FitTrack",
    category: "App Mobile",
    description: "App fitness con tracking attività, piani personalizzati AI e community",
    tags: ["React Native", "Firebase", "AI"],
    color: "rose",
    metric: "4.8★",
    metricLabel: "app store",
  },
  {
    title: "CasaVera",
    category: "E-Commerce",
    description: "Marketplace immobiliare con virtual tour e matching AI per acquirenti",
    tags: ["Next.js", "Three.js", "AI"],
    color: "teal",
    metric: "3x",
    metricLabel: "più veloce",
  },
];

const colorMap: Record<string, { bg: string; border: string; accent: string }> = {
  amber: { bg: "bg-amber-500/10", border: "border-amber-500/20", accent: "text-amber-400" },
  sky: { bg: "bg-sky-500/10", border: "border-sky-500/20", accent: "text-sky-400" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/20", accent: "text-emerald-400" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/20", accent: "text-violet-400" },
  rose: { bg: "bg-rose-500/10", border: "border-rose-500/20", accent: "text-rose-400" },
  teal: { bg: "bg-teal-500/10", border: "border-teal-500/20", accent: "text-teal-400" },
};

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Tutti");

  const filtered = activeCategory === "Tutti" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">Portfolio</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">I nostri lavori migliori</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Ogni progetto è una storia di successo. Ecco alcuni dei lavori realizzati da OKSitiweb.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-amber-500 text-slate-950"
                  : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => {
            const colors = colorMap[project.color];
            return (
              <div
                key={project.title}
                className={`group bg-slate-900 border ${colors.border} rounded-2xl overflow-hidden hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`${colors.bg} p-6 flex items-center justify-between`}>
                  <div>
                    <span className={`text-3xl font-bold ${colors.accent}`}>{project.metric}</span>
                    <span className="block text-xs text-slate-500 mt-1">{project.metricLabel}</span>
                  </div>
                  <div className={`w-12 h-12 ${colors.bg} border ${colors.border} rounded-xl flex items-center justify-center`}>
                    <ArrowRight size={20} className={colors.accent} />
                  </div>
                </div>
                <div className="p-6">
                  <span className={`text-xs font-medium ${colors.accent}`}>{project.category}</span>
                  <h3 className="text-lg font-bold text-white mt-1">{project.title}</h3>
                  <p className="text-slate-400 text-sm mt-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}