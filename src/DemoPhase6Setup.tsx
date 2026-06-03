import { useState, useRef, useCallback } from "react";
import { useOnboarding } from "./context/OnboardingContext";
import { Loader2, CheckCircle2, ArrowRight, LayoutGrid, Users, Globe, Calculator, Check, AlertCircle, Building2 } from "lucide-react";

const modules = [
  { name: "Point de Vente (POS)", icon: LayoutGrid, color: "from-emerald-500 to-emerald-600",
    steps: ["Configuration des tables (24)", "Méthodes de paiement", "Catégories de menu", "Imprimante de tickets"] },
  { name: "Ressources Humaines", icon: Users, color: "from-sky-500 to-sky-600",
    steps: ["Création des 8 employés", "Contrats de travail", "Planning des shifts", "Fiches de paie"] },
  { name: "Site Web", icon: Globe, color: "from-purple-500 to-purple-600",
    steps: ["Page d'accueil générée", "Module de réservation", "Menu en ligne", "SEO de base"] },
  { name: "Comptabilité", icon: Calculator, color: "from-amber-500 to-amber-600",
    steps: ["Plan comptable restaurant", "Configuration TVA 6%/21%", "Journal des ventes", "Fournisseurs importés"] },
];

const allStepsDone: Record<number, number[]> = {
  0: [0, 1, 2, 3],
  1: [0, 1, 2, 3],
  2: [0, 1, 2, 3],
  3: [0, 1, 2, 3],
};

export default function DemoPhase6Setup() {
  const { setActiveSheet, currentRestaurant, setCurrentRestaurant, setRestaurants } = useOnboarding();

  const alreadyConfigured = currentRestaurant ? currentRestaurant.progres >= 100 : false;

  const [configuring, setConfiguring] = useState(false);
  const [configuredModules, setConfiguredModules] = useState<number[]>(alreadyConfigured ? [0, 1, 2, 3] : []);
  const [currentModule, setCurrentModule] = useState(-1);
  const [moduleStepsDone, setModuleStepsDone] = useState<Record<number, number[]>>(alreadyConfigured ? allStepsDone : {});
  const [done, setDone] = useState(alreadyConfigured);
  const configRef = useRef(false);

  // Use ref to always have latest currentRestaurant
  const currentRestaurantRef = useRef(currentRestaurant);
  currentRestaurantRef.current = currentRestaurant;

  const finishConfig = useCallback(() => {
    setDone(true);
    setConfiguring(false);
    configRef.current = false;

    const cr = currentRestaurantRef.current;
    if (cr) {
      const updated = { ...cr, progres: 100, statut: "done" as const };
      setCurrentRestaurant(updated);
      setRestaurants(prev => prev.map(r => r.id === cr.id ? updated : r));
    }
  }, [setCurrentRestaurant, setRestaurants]);

  const startConfig = () => {
    if (configRef.current) return;
    setConfiguring(true);
    configRef.current = true;

    let modIdx = 0;
    const configNext = () => {
      if (modIdx >= modules.length) {
        finishConfig();
        return;
      }
      setCurrentModule(modIdx);

      let stepIdx = 0;
      const currentModIdx = modIdx;
      const animateStep = () => {
        if (stepIdx >= modules[currentModIdx].steps.length) {
          setConfiguredModules(prev => [...prev, currentModIdx]);
          modIdx++;
          setTimeout(configNext, 300);
          return;
        }
        const currentStepIdx = stepIdx;
        setModuleStepsDone(prev => ({
          ...prev,
          [currentModIdx]: [...(prev[currentModIdx] || []), currentStepIdx]
        }));
        stepIdx++;
        setTimeout(animateStep, 400);
      };
      setTimeout(animateStep, 300);
    };
    configNext();
  };

  const goToPhase7 = () => {
    setActiveSheet("phase7");
  };

  if (!currentRestaurant) {
    return (
      <div className="p-6 sm:p-8 max-w-7xl mx-auto">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <AlertCircle className="text-amber-400 shrink-0" size={20} />
          <div className="flex-1">
            <h2 className="text-white font-medium">Aucun restaurant sélectionné</h2>
            <p className="text-white/50 text-sm">Retournez au dashboard pour sélectionner ou créer un restaurant.</p>
          </div>
          <button onClick={() => setActiveSheet("dashboard")} className="bg-amber-500/20 text-amber-400 px-4 py-2 rounded-lg text-sm hover:bg-amber-500/30 transition-colors whitespace-nowrap">
            ← Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Phase 6 — Configuration automatique</h1>
        <p className="text-sm text-white/40 mt-1">Paramétrage automatique des modules Odoo selon le profil restaurant</p>
      </div>

      {/* Current restaurant info */}
      <div className="bg-white/5 rounded-xl border border-white/5 p-4 mb-6 flex items-center gap-4">
        <Building2 size={16} className="text-emerald-400" />
        <div className="flex-1">
          <span className="text-white font-medium">{currentRestaurant.nom || "Restaurant"}</span>
          <span className="text-white/30 mx-2">·</span>
          <span className="text-white/50 font-mono text-sm">{currentRestaurant.id}</span>
        </div>
        <div className="text-emerald-400 text-sm font-medium">{currentRestaurant.progres}%</div>
      </div>

      {/* Module cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {modules.map((m, i) => {
          const isConfigured = configuredModules.includes(i);
          const isCurrent = currentModule === i && !isConfigured;

          return (
            <div key={i} className={`rounded-xl border p-5 transition-all ${isConfigured ? 'border-emerald-500/20 bg-emerald-500/5' : isCurrent ? 'border-white/10 bg-white/[0.07]' : 'border-white/5 bg-white/5'}`}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center mb-3`}>
                <m.icon size={18} className="text-white" />
              </div>
              <h3 className="text-sm font-semibold text-white mb-1">{m.name}</h3>
              <div className="flex items-center gap-1.5">
                {isConfigured ? (
                  <><CheckCircle2 size={12} className="text-emerald-400" /><span className="text-xs text-emerald-400">Configuré</span></>
                ) : isCurrent ? (
                  <><Loader2 size={12} className="animate-spin text-amber-400" /><span className="text-xs text-amber-400">En cours...</span></>
                ) : (
                  <span className="text-xs text-white/30">En attente</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Configure button */}
      {!configuring && !done && (
        <button
          onClick={startConfig}
          className="mb-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all"
        >
          Lancer la configuration automatique
        </button>
      )}

      {/* Detail panels */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        {modules.map((m, i) => {
          const stepsCompleted = moduleStepsDone[i] || [];
          return (
            <div key={i} className="bg-white/5 rounded-xl border border-white/5 p-5">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <m.icon size={14} className="text-white/40" /> {m.name}
              </h3>
              <div className="space-y-2">
                {m.steps.map((step, j) => {
                  const isDone = stepsCompleted.includes(j);
                  const isActive = currentModule === i && !isDone && (stepsCompleted.length === j);
                  return (
                    <div key={j} className="flex items-center gap-2.5">
                      {isDone ? (
                        <Check size={12} className="text-emerald-400" />
                      ) : isActive ? (
                        <Loader2 size={12} className="animate-spin text-amber-400" />
                      ) : (
                        <div className="w-3 h-3 rounded-full border border-white/10" />
                      )}
                      <span className={`text-xs ${isDone ? 'text-white/70' : 'text-white/30'}`}>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Success */}
      {done && (
        <div className="space-y-4">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 size={20} className="text-emerald-400" />
              <h2 className="text-lg font-semibold text-white">Configuration terminée !</h2>
            </div>
            <p className="text-sm text-white/60">Tous les modules Odoo ont été configurés automatiquement pour <strong className="text-emerald-400">{currentRestaurant.nom}</strong>.</p>
          </div>
          <button
            onClick={goToPhase7}
            className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
          >
            Voir le Dashboard Ops <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
