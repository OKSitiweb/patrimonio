import { useState } from "react";
import { Mail, MapPin, Clock, Send, Check } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "info@oksitiweb.it" },
    { icon: MapPin, label: "Sede", value: "Rivoli (TO), Via Roma 42" },
    { icon: Clock, label: "Orari", value: "Lun-Ven 9:00-18:00" },
  ];

  return (
    <section id="contatti" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">Contatti</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Parliamo del tuo progetto</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Il primo consulto è sempre gratuito. Raccontaci la tua idea e ti risponderemo entro 24 ore.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info) => (
              <div key={info.label} className="flex items-start gap-4 bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center shrink-0">
                  <info.icon size={20} className="text-amber-500" />
                </div>
                <div>
                  <div className="text-sm text-slate-500">{info.label}</div>
                  <div className="text-white font-medium">{info.value}</div>
                </div>
              </div>
            ))}

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6">
              <div className="text-amber-400 font-semibold mb-2">Consulenza Gratuita</div>
              <p className="text-slate-400 text-sm">
                Prenota una videochiamata di 30 minuti con il nostro team. Zero impegno, 100% valore.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Nome *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none transition-colors"
                    placeholder="Il tuo nome"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none transition-colors"
                    placeholder="la@tua.email"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Telefono</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="+39 333 1234567"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Messaggio *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none transition-colors resize-none"
                  placeholder="Raccontaci il tuo progetto..."
                />
              </div>
              <button
                type="submit"
                className={`w-full flex items-center justify-center gap-2 font-semibold py-4 rounded-xl transition-all duration-300 ${
                  submitted
                    ? "bg-emerald-500 text-white"
                    : "bg-amber-500 hover:bg-amber-400 text-slate-950 hover:scale-[1.02]"
                }`}
              >
                {submitted ? (
                  <>
                    <Check size={18} />
                    Messaggio inviato!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Invia messaggio
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}