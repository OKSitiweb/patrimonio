export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-slate-950 text-sm">OK</div>
              <span className="text-lg font-bold text-white">
                OK<span className="text-amber-500">Sitiweb</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Web agency & AI solutions con sede a Rivoli (Torino). Trasformiamo idee in esperienze digitali straordinarie dal 2016.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Servizi</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Web Design & Sviluppo</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">E-Commerce</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Intelligenza Artificiale</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">SEO & Marketing</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">App Mobile</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Azienda</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Chi siamo</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Portfolio</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Blog</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Carriere</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Contatti</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contatti</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>info@oksitiweb.it</li>
              <li>Rivoli (TO), Via Roma 42</li>
              <li>Lun-Ven 9:00-18:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© 2024 OKSitiweb. Tutti i diritti riservati.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <span className="hover:text-amber-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-amber-400 transition-colors cursor-pointer">Cookie Policy</span>
            <span className="hover:text-amber-400 transition-colors cursor-pointer">Termini</span>
          </div>
        </div>
      </div>
    </footer>
  );
}