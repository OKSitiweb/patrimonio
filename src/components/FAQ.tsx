import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Quanto tempo richiede la realizzazione di un sito web?",
    answer:
      "I tempi variano in base alla complessità del progetto. Un sito vetrina richiede generalmente 4-6 settimane, mentre un e-commerce o una piattaforma web complessa possono necessitare di 8-16 settimane. Durante il primo incontro definiremo insieme una timeline dettagliata.",
  },
  {
    question: "Qual è il costo medio per un progetto web?",
    answer:
      "Ogni progetto è unico e il budget dipende dalle funzionalità richieste, dal design e dalla complessità. Offriamo soluzioni a partire da 2.500€ per siti vetrina fino a progetti enterprise personalizzati. Contattaci per un preventivo gratuito e senza impegno.",
  },
  {
    question: "Offrite assistenza post-lancio?",
    answer:
      "Assolutamente sì! Offriamo piani di manutenzione mensile che includono aggiornamenti di sicurezza, backup regolari, monitoraggio delle performance e supporto tecnico. Il primo mese di assistenza è sempre incluso nel progetto.",
  },
  {
    question: "Utilizzate template predefiniti o create design personalizzati?",
    answer:
      "Ogni progetto è progettato da zero, su misura per il tuo brand. Non utilizziamo template predefiniti. Il nostro team di designer crea interfacce uniche che riflettono l'identità della tua azienda e ottimizzano l'esperienza utente.",
  },
  {
    question: "Come avviene il processo di lavoro?",
    answer:
      "Il nostro processo si divide in 5 fasi: 1) Discovery — analisi esigenze e obiettivi; 2) Design — creazione wireframe e mockup; 3) Sviluppo — codifica e integrazione; 4) Testing — prove su tutti i dispositivi; 5) Lancio — deploy e formazione. Sarai coinvolto in ogni fase.",
  },
  {
    question: "Il sito sarà ottimizzato per i motori di ricerca?",
    answer:
      "Sì, ogni sito che realizziamo include l'ottimizzazione SEO di base: struttura semantica HTML, meta tag, velocità di caricamento ottimizzata, design responsive e URL friendly. Offriamo anche piani SEO avanzati per chi vuole posizionarsi in modo competitivo.",
  },
  {
    question: "Sarò in grado di gestire autonomamente i contenuti del sito?",
    answer:
      "Certamente! Integriamo sistemi di gestione contenuti (CMS) intuitivi e forniamo formazione completa alla fine del progetto. Potrai aggiornare testi, immagini e prodotti in completa autonomia, senza bisogno di conoscenze tecniche.",
  },
  {
    question: "Come integrate l'intelligenza artificiale nei siti web?",
    answer:
      "Integriamo l'AI a diversi livelli: chatbot intelligenti per l'assistenza clienti 24/7, sistemi di personalizzazione che adattano i contenuti in base al comportamento dell'utente, generazione automatica di contenuti e copy, e analisi predittive per ottimizzare conversioni e performance. Ogni integrazione è personalizzata sulle esigenze del tuo business.",
  },
  {
    question: "I chatbot AI possono davvero sostituire il servizio clienti?",
    answer:
      "I chatbot AI non sostituiscono completamente il team umano, ma lo potenzianno enormemente. Gestiscono automaticamente l'80% delle richieste più frequenti (orari, prezzi, informazioni di base), lasciando al team umano le richieste complesse che richiedono empatia e decisioni strategiche. Risultato: risposta immediata 24/7 e team più produttivo.",
  },
  {
    question: "I servizi AI sono costosi? Valgono davvero l'investimento?",
    answer:
      "I nostri servizi AI partono da integrazioni base accessibili a qualsiasi budget. Il ROI è tipicamente molto rapido: un chatbot riduce i costi di assistenza del 30-50%, la personalizzazione AI aumenta le conversioni del 15-40%, e la generazione automatica di contenuti riduce i tempi di produzione del 70%. Nel primo incontro analizziamo insieme il potenziale ROI per il tuo caso specifico.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-1.5 mb-6">
            <span className="text-amber-600 text-sm font-medium">
              Domande Frequenti
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            Hai <span className="text-amber-500">Domande</span>?
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Abbiamo raccolto le risposte alle domande più comuni. Non trovi
            quello che cerchi? Contattaci direttamente.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const isAI = faq.question.toLowerCase().includes("ai") || faq.question.toLowerCase().includes("artificiale") || faq.question.toLowerCase().includes("chatbot");
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? isAI
                      ? "border-fuchsia-400/30 bg-fuchsia-400/5 shadow-md"
                      : "border-amber-400/30 bg-amber-400/5 shadow-md"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                >
                  <div className="flex items-center gap-3">
                    {isAI && (
                      <span className="text-sm">🤖</span>
                    )}
                    <span
                      className={`font-semibold text-base md:text-lg transition-colors duration-200 ${
                        isOpen
                          ? isAI ? "text-fuchsia-600" : "text-amber-600"
                          : "text-slate-800"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? isAI
                          ? "bg-fuchsia-400 text-slate-900"
                          : "bg-amber-400 text-slate-900"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-5 pt-0">
                    <div className="border-t border-slate-200/60 pt-4">
                      <p className="text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            Non hai trovato la risposta?
          </h3>
          <p className="text-slate-500 mb-6">
            Il nostro team è pronto a rispondere a tutte le tue domande.
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("contatti");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Contattaci
          </button>
        </div>
      </div>
    </section>
  );
}