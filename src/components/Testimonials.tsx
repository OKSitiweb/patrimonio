import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Marco R.",
    role: "CEO, FoodVista",
    text: "OKSitiweb ha trasformato il nostro negozio online. Le conversioni sono aumentate del 45% grazie alla personalizzazione AI. Un team eccezionale!",
    rating: 5,
  },
  {
    name: "Laura B.",
    role: "Founder, TechFlow",
    text: "Professionisti veri. Dal design allo sviluppo, tutto impeccabile. La piattaforma SaaS che ci hanno costruito è stabile e scalabile.",
    rating: 5,
  },
  {
    name: "Giuseppe T.",
    role: "Direttore, MediCare+",
    text: "La conformità GDPR era la nostra priorità. OKSitiweb ci ha guidato con competenza e pazienza. Piattaforma perfetta e sicura.",
    rating: 5,
  },
  {
    name: "Sara M.",
    role: "CTO, EduNext",
    text: "Il tutor AI che hanno sviluppato ha rivoluzionato il nostro e-learning. Gli studenti sono più coinvolti che mai. Consigliatissimi!",
    rating: 5,
  },
  {
    name: "Andrea P.",
    role: "Owner, FitTrack",
    text: "L'app che ci hanno realizzato ha un rating di 4.8 stelle. Il design è fantastico e le funzionalità AI sono un vero game-changer.",
    rating: 5,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonianze" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">Testimonianze</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Cosa dicono i nostri clienti</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center">
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={20} className="text-amber-500 fill-amber-500" />
              ))}
            </div>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed italic">
              "{testimonials[current].text}"
            </p>

            <div className="mt-6">
              <div className="text-white font-semibold">{testimonials[current].name}</div>
              <div className="text-amber-500 text-sm">{testimonials[current].role}</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "bg-amber-500 w-6" : "bg-slate-700 hover:bg-slate-600"
                  }`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}