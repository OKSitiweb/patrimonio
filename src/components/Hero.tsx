import { ArrowRight, Play, Users, Shield, Star } from "lucide-react";

export function Hero() {
  const stats = [
    { icon: Users, value: "150+", label: "Clienti Soddisfatti" },
    { icon: Shield, value: "8+", label: "Anni di Esperienza" },
    { icon: Star, value: "98%", label: "Tasso di Soddisfazione" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-amber-400 text-sm font-medium">Web Agency & AI Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Trasformiamo le tue idee in{" "}
              <span className="text-amber-500">esperienze digitali</span> straordinarie
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-lg">
              OKSitiweb è la web agency a Rivoli (Torino) che combina design innovativo, sviluppo moderno e intelligenza artificiale per far crescere il tuo business online.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/25"
              >
                Inizia il tuo progetto
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-4 rounded-xl transition-all duration-200"
              >
                <Play size={18} />
                Scopri i nostri lavori
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <stat.icon size={16} className="text-amber-500" />
                    <span className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</span>
                  </div>
                  <span className="text-xs sm:text-sm text-slate-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-4 bg-amber-500/10 rounded-3xl blur-2xl" />
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-slate-950 text-sm">OK</div>
                  <div>
                    <div className="text-white font-semibold text-sm">OKSitiweb</div>
                    <div className="text-slate-500 text-xs">Web Agency & AI</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-800 rounded-xl p-4">
                    <div className="text-amber-400 text-xs font-medium mb-2">SITO WEB + AI</div>
                    <div className="text-white text-sm">Sito intelligente che si ottimizza da solo</div>
                    <div className="mt-3 bg-amber-500/20 rounded-lg h-2">
                      <div className="bg-amber-500 rounded-lg h-2 w-4/5" />
                    </div>
                    <div className="text-xs text-slate-500 mt-1">+80% conversioni</div>
                  </div>
                  <div className="bg-slate-800 rounded-xl p-4">
                    <div className="text-emerald-400 text-xs font-medium mb-2">CHATBOT AI</div>
                    <div className="text-white text-sm">Assistente 24/7 per i tuoi clienti</div>
                    <div className="mt-3 bg-emerald-500/20 rounded-lg h-2">
                      <div className="bg-emerald-500 rounded-lg h-2 w-3/4" />
                    </div>
                    <div className="text-xs text-slate-500 mt-1">-50% costi supporto</div>
                  </div>
                  <div className="bg-slate-800 rounded-xl p-4">
                    <div className="text-sky-400 text-xs font-medium mb-2">SEO + ANALYTICS</div>
                    <div className="text-white text-sm">Visibilità garantita su Google</div>
                    <div className="mt-3 bg-sky-500/20 rounded-lg h-2">
                      <div className="bg-sky-500 rounded-lg h-2 w-11/12" />
                    </div>
                    <div className="text-xs text-slate-500 mt-1">+40% traffico organico</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}