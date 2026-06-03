import { useOnboarding } from "./context/OnboardingContext";
import { Activity, CheckCircle2, AlertTriangle, Clock, Plus, ArrowRight, Sparkles } from "lucide-react";

const statusColors: Record<string, string> = {
  "in-progress": "bg-emerald-500/20 text-emerald-400",
  done: "bg-emerald-300/20 text-emerald-300",
  blocked: "bg-amber-500/20 text-amber-400",
  validating: "bg-sky-500/20 text-sky-400",
  "odoo-sync": "bg-purple-500/20 text-purple-400",
  pending: "bg-white/10 text-white/50",
};
const statusLabels: Record<string, string> = {
  "in-progress": "En cours", done: "Terminé", blocked: "Bloqué",
  validating: "Validation", "odoo-sync": "Sync Odoo", pending: "En attente",
};

function extractCity(addr: string) {
  const parts = addr.split(",");
  return parts.length > 1 ? parts[parts.length - 1].trim() : addr;
}

export default function DemoDashboardPage() {
  const { restaurants, currentRestaurant, setCurrentRestaurant, setActiveSheet, setRestaurants } = useOnboarding();

  const actifs = restaurants.filter(r => r.statut === "in-progress" || r.statut === "validating" || r.statut === "odoo-sync").length;
  const termines = restaurants.filter(r => r.statut === "done").length;
  const bloques = restaurants.filter(r => r.statut === "blocked").length;

  const handleNewOnboarding = () => {
    const newId = `OXO-${Math.floor(2000 + Math.random() * 8000)}`;
    const newR = {
      id: newId,
      nom: "", adresse: "", vat: "", employees: 0,
      horaire: "", tables: 0,
      statut: "pending" as const, progres: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setRestaurants(prev => [...prev, newR]);
    setCurrentRestaurant(newR);
    setActiveSheet("phase1");
  };

  const handleSelectRestaurant = (r: typeof restaurants[0]) => {
    setCurrentRestaurant(r);
    if (r.progres === 0) {
      setActiveSheet("phase1");
    } else if (r.progres < 25) {
      setActiveSheet("phase2");
    } else if (r.progres < 50) {
      setActiveSheet("phase3");
    } else if (r.progres < 65) {
      setActiveSheet("phase4");
    } else if (r.progres < 80) {
      setActiveSheet("phase5");
    } else if (r.progres < 100) {
      setActiveSheet("phase6");
    } else {
      setActiveSheet("phase7");
    }
  };

  const kpis = [
    { label: "Onboardings actifs", value: actifs, icon: Activity, color: "text-emerald-400 bg-emerald-500/10" },
    { label: "Terminés ce mois", value: termines, icon: CheckCircle2, color: "text-emerald-300 bg-emerald-500/10" },
    { label: "Bloqués", value: bloques, icon: AlertTriangle, color: "text-amber-400 bg-amber-500/10" },
    { label: "Temps moyen", value: "9m 24s", icon: Clock, color: "text-sky-400 bg-sky-500/10" },
  ];

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-white/40 mt-1">Suivi des onboardings restaurant en temps réel</p>
        </div>
        <button onClick={handleNewOnboarding} className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20">
          <Plus size={16} /> Nouvel onboarding
        </button>
      </div>

      {/* Welcome banner when no restaurant selected */}
      {!currentRestaurant && (
        <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
              <Sparkles size={18} className="text-emerald-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-white font-semibold text-lg mb-1">Bienvenue dans la démo OXO</h2>
              <p className="text-white/50 text-sm mb-4">Cliquez sur <strong className="text-emerald-400">"Nouvel onboarding"</strong> pour démarrer le processus complet de A à Z, ou sélectionnez un restaurant existant dans le tableau ci-dessous.</p>
              <button onClick={handleNewOnboarding} className="bg-emerald-500 text-white px-6 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-emerald-600 transition-all">
                <Plus size={14} /> Démarrer un nouvel onboarding
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(k => (
          <div key={k.label} className="bg-white/5 rounded-xl p-5 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-white/40">{k.label}</span>
              <div className={`w-8 h-8 rounded-lg ${k.color} flex items-center justify-center`}>
                <k.icon size={14} />
              </div>
            </div>
            <div className="text-2xl font-bold text-white">{k.value}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white/5 rounded-xl border border-white/5 overflow-hidden">
        <div className="p-5 border-b border-white/5">
          <h2 className="text-sm font-semibold text-white">Restaurants en onboarding ({restaurants.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left p-4 text-white/30 font-medium text-xs">ID</th>
                <th className="text-left p-4 text-white/30 font-medium text-xs">Restaurant</th>
                <th className="text-left p-4 text-white/30 font-medium text-xs hidden sm:table-cell">Ville</th>
                <th className="text-left p-4 text-white/30 font-medium text-xs">Progression</th>
                <th className="text-left p-4 text-white/30 font-medium text-xs">Statut</th>
              </tr>
            </thead>
            <tbody>
              {restaurants.map(r => (
                <tr
                  key={r.id}
                  onClick={() => handleSelectRestaurant(r)}
                  className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <td className="p-4 font-mono text-white/50 text-xs">{r.id}</td>
                  <td className="p-4 text-white font-medium">{r.nom || <span className="text-white/30 italic">Nouveau restaurant</span>}</td>
                  <td className="p-4 text-white/50 hidden sm:table-cell">{r.adresse ? extractCity(r.adresse) : "—"}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-white/10 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-emerald-500 transition-all" style={{ width: `${r.progres}%` }} />
                      </div>
                      <span className="text-white/50 text-xs">{r.progres}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[r.statut]}`}>
                      {statusLabels[r.statut]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Start */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-4">Démarrage rapide</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { num: "1", title: "Signer le contrat", desc: "Démarrer un nouvel onboarding depuis zéro" },
            { num: "2", title: "Remplir le portail", desc: "Envoyer les informations restaurant" },
            { num: "3", title: "Valider les données", desc: "Vérifier la cohérence" },
          ].map(q => (
            <button
              key={q.num}
              onClick={handleNewOnboarding}
              className="bg-white/5 rounded-xl p-5 border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.07] transition-all text-left group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-sm font-bold mb-3">{q.num}</div>
              <h3 className="text-white font-medium text-sm mb-1">{q.title}</h3>
              <p className="text-white/40 text-xs">{q.desc}</p>
              <div className="mt-3 text-emerald-400 text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Commencer <ArrowRight size={12} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
