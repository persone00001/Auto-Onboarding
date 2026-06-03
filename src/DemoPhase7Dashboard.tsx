import { useOnboarding } from "./context/OnboardingContext";
import { Activity, CheckCircle2, AlertTriangle, Clock, ArrowRight, TrendingUp, FileWarning, ListTodo, CheckCheck, Building2 } from "lucide-react";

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

const chartData = [
  { label: "S1", value: 4 }, { label: "S2", value: 7 }, { label: "S3", value: 5 },
  { label: "S4", value: 9 }, { label: "S5", value: 6 }, { label: "S6", value: 12 },
];
const maxValue = Math.max(...chartData.map(d => d.value));

export default function DemoPhase7Dashboard() {
  const { restaurants, setActiveSheet, currentRestaurant } = useOnboarding();

  const actifs = restaurants.filter(r => r.statut === "in-progress" || r.statut === "validating" || r.statut === "odoo-sync").length;
  const termines = restaurants.filter(r => r.statut === "done").length;
  const bloques = restaurants.filter(r => r.statut === "blocked").length;

  const kpis = [
    { label: "Onboardings actifs", value: actifs, icon: Activity, color: "text-emerald-400 bg-emerald-500/10" },
    { label: "Terminés ce mois", value: termines, icon: CheckCircle2, color: "text-emerald-300 bg-emerald-500/10" },
    { label: "Bloqués", value: bloques, icon: AlertTriangle, color: "text-amber-400 bg-amber-500/10" },
    { label: "Temps moyen", value: "9m 24s", icon: Clock, color: "text-sky-400 bg-sky-500/10" },
  ];

  const tasks = [
    { label: "Documents manquants", count: 3, icon: FileWarning, color: "text-red-400 bg-red-500/10" },
    { label: "Tâches en attente", count: 5, icon: ListTodo, color: "text-amber-400 bg-amber-500/10" },
    { label: "Complétés aujourd'hui", count: 2, icon: CheckCheck, color: "text-emerald-400 bg-emerald-500/10" },
  ];

  const goToPhase8 = () => {
    setActiveSheet("phase8");
  };

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-6">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-white">Phase 7 — Dashboard Opérationnel</h1>
        <p className="text-sm text-white/40 mt-1">Suivi temps réel des onboardings avec KPIs et alertes</p>
      </div>

      {/* Current restaurant highlight */}
      {currentRestaurant && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-4">
          <Building2 size={16} className="text-emerald-400" />
          <div className="flex-1">
            <span className="text-white font-medium">{currentRestaurant.nom || "Restaurant"}</span>
            <span className="text-white/30 mx-2">·</span>
            <span className="text-white/50 font-mono text-sm">{currentRestaurant.id}</span>
          </div>
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[currentRestaurant.statut]}`}>
            {statusLabels[currentRestaurant.statut]}
          </span>
          <div className="text-emerald-400 text-sm font-medium">{currentRestaurant.progres}%</div>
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

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Table */}
        <div className="bg-white/5 rounded-xl border border-white/5 overflow-hidden">
          <div className="p-5 border-b border-white/5">
            <h2 className="text-sm font-semibold text-white">Tous les restaurants ({restaurants.length})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left p-4 text-white/30 font-medium text-xs">Restaurant</th>
                  <th className="text-left p-4 text-white/30 font-medium text-xs">Statut</th>
                  <th className="text-left p-4 text-white/30 font-medium text-xs">Progression</th>
                </tr>
              </thead>
              <tbody>
                {restaurants.map(r => (
                  <tr key={r.id} className={`border-b border-white/5 ${currentRestaurant?.id === r.id ? 'bg-emerald-500/5' : ''}`}>
                    <td className="p-4 text-white text-sm">{r.nom || <span className="text-white/30 italic">Nouveau</span>}</td>
                    <td className="p-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[r.statut]}`}>
                        {statusLabels[r.statut]}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-white/10 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${r.progres}%` }} />
                        </div>
                        <span className="text-white/50 text-xs">{r.progres}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white/5 rounded-xl border border-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Onboardings par semaine</h2>
            <div className="flex items-center gap-1 text-emerald-400 text-xs">
              <TrendingUp size={12} />
              <span>▲ +38% vs période précédente</span>
            </div>
          </div>
          <div className="flex items-end gap-3 h-40">
            {chartData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-white/50">{d.value}</span>
                <div className="w-full rounded-t-md bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all"
                  style={{ height: `${(d.value / maxValue) * 100}%` }} />
                <span className="text-[10px] text-white/30">{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Task cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {tasks.map(t => (
          <div key={t.label} className="bg-white/5 rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-8 h-8 rounded-lg ${t.color} flex items-center justify-center`}>
                <t.icon size={14} />
              </div>
              <span className="text-sm text-white/60">{t.label}</span>
            </div>
            <div className="text-2xl font-bold text-white">{t.count}</div>
          </div>
        ))}
      </div>

      <button
        onClick={goToPhase8}
        className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
      >
        Aller à l'Assistant IA <ArrowRight size={16} />
      </button>
    </div>
  );
}
