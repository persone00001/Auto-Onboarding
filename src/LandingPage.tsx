import { useState } from "react";
import { Sparkles, ArrowRight, Menu, X, Zap, ChevronRight, FileText, Brain, Shield, Plug, Settings, BarChart3, MessageSquare, PenTool } from "lucide-react";

const OxoLogo = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="shrink-0">
    <path d="M24 2L43 13V35L24 46L5 35V13L24 2Z" fill="#0f172a" />
    <circle cx="17" cy="22" r="5" fill="none" stroke="white" strokeWidth="2.5" />
    <circle cx="31" cy="22" r="5" fill="none" stroke="white" strokeWidth="2.5" />
    <path d="M21.5 19L26.5 25M26.5 19L21.5 25" stroke="white" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const processSteps = [
  { icon: PenTool, title: "Signature Client", desc: "Signature électronique du contrat via un formulaire sécurisé avec webhook n8n" },
  { icon: FileText, title: "Portail intelligent", desc: "Collecte structurée des données restaurant : TVA, employés, menus, fournisseurs" },
  { icon: Brain, title: "Extraction IA", desc: "OCR Tesseract + OpenAI API pour extraire les données des documents uploadés" },
  { icon: Shield, title: "Moteur de validation", desc: "Vérification automatique de la cohérence et complétude des données" },
  { icon: Plug, title: "Intégration Odoo", desc: "Synchronisation XML-RPC vers les modules CRM, RH, Comptabilité, POS" },
  { icon: Settings, title: "Configuration auto", desc: "Paramétrage automatique des modules Odoo selon le profil restaurant" },
  { icon: BarChart3, title: "Dashboard", desc: "Suivi temps réel des onboardings avec KPIs et alertes" },
  { icon: MessageSquare, title: "Assistant IA", desc: "Chatbot RAG basé sur LangChain pour l'aide contextuelle" },
];

const technologies = [
  "Python + FastAPI", "Odoo ERP", "PostgreSQL", "n8n", "Tesseract OCR", "OpenAI API",
  "React / Next.js", "JWT", "Chart.js", "REST / XML-RPC", "S3 Storage", "LangChain RAG",
];

export default function LandingPage({ onGoToDemo }: { onGoToDemo: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <div className="bg-white text-oxo-900 min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5">
              <OxoLogo />
              <span className="font-bold text-lg tracking-tight">OXO</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollTo("processus")} className="text-sm text-gray-500 hover:text-oxo-900 transition-colors">Processus</button>
              <button onClick={() => scrollTo("technologies")} className="text-sm text-gray-500 hover:text-oxo-900 transition-colors">Technologies</button>
              <button onClick={() => scrollTo("vision")} className="text-sm text-gray-500 hover:text-oxo-900 transition-colors">Vision</button>
              <button onClick={onGoToDemo} className="bg-oxo-900 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-oxo-800 transition-colors">
                Voir la démo
              </button>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
            <button onClick={() => scrollTo("processus")} className="block text-sm text-gray-500">Processus</button>
            <button onClick={() => scrollTo("technologies")} className="block text-sm text-gray-500">Technologies</button>
            <button onClick={() => scrollTo("vision")} className="block text-sm text-gray-500">Vision</button>
            <button onClick={onGoToDemo} className="w-full bg-oxo-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium">Voir la démo</button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Sparkles size={14} className="text-emerald-500" />
            Solution interne OXO
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Onboarding restaurant{" "}
            <span className="text-emerald-600">automatisé par l'IA</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10">
            De la signature client à la configuration complète d'Odoo en quelques minutes. Extraction intelligente, validation automatique et déploiement sans intervention manuelle.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button onClick={onGoToDemo} className="bg-oxo-900 text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-oxo-800 transition-all flex items-center gap-2 shadow-lg shadow-oxo-900/20">
              Lancer la démo interactive <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollTo("processus")} className="border border-gray-200 text-oxo-900 px-8 py-3.5 rounded-xl text-sm font-semibold hover:border-gray-300 transition-colors">
              Découvrir le processus
            </button>
          </div>
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div>
              <div className="text-3xl font-extrabold text-oxo-900">85%</div>
              <div className="text-xs text-gray-400 mt-1">Automatisation</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-oxo-900">10×</div>
              <div className="text-xs text-gray-400 mt-1">Plus rapide</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-oxo-900">100%</div>
              <div className="text-xs text-gray-400 mt-1">Traçabilité</div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Preview */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto bg-oxo-900 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium mb-4 w-fit">
                <Zap size={12} /> Démo interactive
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Testez l'onboarding en live</h2>
              <p className="text-oxo-400 mb-6">
                Parcourez les 8 phases du processus d'onboarding OXO dans une interface interactive. De la signature à l'assistant IA, tout est simulé en temps réel.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {["Signature électronique", "Extraction IA", "Validation", "Sync Odoo", "Configuration auto"].map(t => (
                  <span key={t} className="bg-white/5 text-oxo-300 text-xs px-3 py-1 rounded-full border border-white/10">{t}</span>
                ))}
              </div>
              <button onClick={onGoToDemo} className="bg-white text-oxo-900 px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors w-fit flex items-center gap-2">
                Lancer la démo <ChevronRight size={16} />
              </button>
            </div>
            <div className="bg-oxo-800/50 p-8 sm:p-12 relative">
              <div className="absolute top-6 right-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-medium">Démo en direct</span>
              </div>
              <div className="space-y-3 mt-6">
                {[
                  { name: "La Trattoria di Marco", progress: 75, status: "En cours" },
                  { name: "Sakura Ramen House", progress: 100, status: "Terminé" },
                  { name: "Café du Coin", progress: 40, status: "Bloqué" },
                ].map(r => (
                  <div key={r.name} className="bg-white/5 rounded-lg p-4 border border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white text-sm font-medium">{r.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${r.progress === 100 ? 'bg-emerald-500/20 text-emerald-400' : r.progress < 50 ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                        {r.status}
                      </span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-emerald-500 transition-all" style={{ width: `${r.progress}%` }} />
                    </div>
                    <div className="text-xs text-oxo-400 mt-1">{r.progress}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Processus */}
      <section id="processus" className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Processus d'onboarding</h2>
            <p className="text-gray-500 max-w-xl mx-auto">8 phases entièrement automatisées, de la signature client à la mise en production</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((s, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-50 hover:-translate-y-1 transition-all duration-300 group cursor-default">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition-colors">
                  <s.icon size={18} className="text-emerald-600" />
                </div>
                <div className="text-xs text-emerald-600 font-medium mb-1">Phase {i + 1}</div>
                <h3 className="font-semibold text-oxo-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section id="technologies" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Stack technique</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Technologies sélectionnées pour la performance, la fiabilité et l'extensibilité</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {technologies.map(t => (
              <div key={t} className="bg-gray-50 rounded-xl px-5 py-4 text-center text-sm font-medium text-oxo-700 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 transition-all">
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Sparkles size={18} className="text-emerald-500" />
              </div>
              <span className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">Vision</span>
            </div>
            <blockquote className="text-lg sm:text-xl text-oxo-700 leading-relaxed italic mb-8">
              "Je commencerais par cartographier le workflow d'onboarding et identifier où les modules standards d'Odoo résolvent déjà le problème. J'éviterais les customisations inutiles et ne construirais des services Python et des intégrations IA que là où ils créent de la valeur ajoutée."
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-oxo-900 flex items-center justify-center text-white text-sm font-bold">OX</div>
              <div>
                <div className="text-sm font-semibold text-oxo-900">Conclusion de l'entretien</div>
                <div className="text-xs text-gray-400">Vision ingénierie OXO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-oxo-900 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Prêt à tester ?</h2>
          <p className="text-oxo-400 mb-8 max-w-lg mx-auto">
            Explorez la démo interactive et découvrez comment OXO automatise l'onboarding restaurant de bout en bout.
          </p>
          <button onClick={onGoToDemo} className="bg-white text-oxo-900 px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
            Lancer la démo interactive <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-oxo-900 border-t border-white/5 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <OxoLogo size={24} />
            <span className="text-white/60 text-sm">OXO · Automatisation d'Onboarding par IA</span>
          </div>
          <div className="text-white/40 text-xs">Built with Python · Odoo · OpenAI · React</div>
        </div>
      </footer>
    </div>
  );
}
