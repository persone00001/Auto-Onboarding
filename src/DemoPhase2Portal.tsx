import { useState } from "react";
import { useOnboarding } from "./context/OnboardingContext";
import { CheckCircle2, ArrowRight, Save, AlertCircle, Building2 } from "lucide-react";

export default function DemoPhase2Portal() {
  const { currentRestaurant, setCurrentRestaurant, setRestaurants, setActiveSheet } = useOnboarding();

  const alreadySaved = currentRestaurant ? currentRestaurant.progres >= 25 : false;

  const [saved, setSaved] = useState(alreadySaved);
  const [form, setForm] = useState({
    nom: currentRestaurant?.nom || "",
    tva: currentRestaurant?.vat || "",
    adresse: currentRestaurant?.adresse || "",
    employes: currentRestaurant?.employees ? currentRestaurant.employees.toString() : "",
    tables: currentRestaurant?.tables ? currentRestaurant.tables.toString() : "",
    horaires: currentRestaurant?.horaire || "",
    menu: "",
    fournisseurs: "",
  });

  const inputClass = "w-full rounded-lg border border-white/10 bg-white/[0.03] text-white px-4 py-2.5 text-sm focus:border-emerald-400/50 focus:outline-none focus:ring-1 focus:ring-emerald-400/20 placeholder:text-white/20 transition-colors";

  const handleSave = () => {
    if (!currentRestaurant) return;
    setSaved(true);
    const restId = currentRestaurant.id;
    const updated = {
      ...currentRestaurant,
      nom: form.nom || currentRestaurant.nom,
      vat: form.tva,
      adresse: form.adresse,
      employees: parseInt(form.employes) || 0,
      tables: parseInt(form.tables) || 0,
      horaire: form.horaires,
      progres: Math.max(currentRestaurant.progres, 25),
      statut: "in-progress" as const,
    };
    setCurrentRestaurant(updated);
    setRestaurants(prev => prev.map(r => r.id === restId ? updated : r));
  };

  const goToPhase3 = () => {
    setActiveSheet("phase3");
  };

  const techStack = ["React", "Next.js", "FastAPI", "PostgreSQL", "JWT"];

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
        <h1 className="text-2xl font-bold text-white">Phase 2 — Portail d'onboarding</h1>
        <p className="text-sm text-white/40 mt-1">Collecte structurée des informations restaurant</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/5 rounded-xl border border-white/5 p-6">
            <h2 className="text-lg font-semibold text-white mb-5">Formulaire restaurant</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Nom du restaurant</label>
                <input className={inputClass} placeholder="La Trattoria di Marco" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Numéro de TVA</label>
                <input className={inputClass} placeholder="BE0123456789" value={form.tva} onChange={e => setForm({ ...form, tva: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-white/40 mb-1.5 block">Adresse</label>
                <input className={inputClass} placeholder="Avenue Louise 42, Bruxelles" value={form.adresse} onChange={e => setForm({ ...form, adresse: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Nombre d'employés</label>
                <input className={inputClass} type="number" placeholder="8" value={form.employes} onChange={e => setForm({ ...form, employes: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Nombre de tables</label>
                <input className={inputClass} type="number" placeholder="24" value={form.tables} onChange={e => setForm({ ...form, tables: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Horaires</label>
                <input className={inputClass} placeholder="11h-23h" value={form.horaires} onChange={e => setForm({ ...form, horaires: e.target.value })} />
              </div>
              <div>
                <label className="text-xs text-white/40 mb-1.5 block">Menu (catégories)</label>
                <textarea className={inputClass + " h-20 resize-none"} placeholder="Entrées, Pâtes, Pizzas, Desserts..." value={form.menu} onChange={e => setForm({ ...form, menu: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-white/40 mb-1.5 block">Fournisseurs</label>
                <textarea className={inputClass + " h-20 resize-none"} placeholder="Fournisseur 1, Fournisseur 2..." value={form.fournisseurs} onChange={e => setForm({ ...form, fournisseurs: e.target.value })} />
              </div>
            </div>
            <button onClick={handleSave} className="mt-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all">
              <Save size={14} /> Sauvegarder les données
            </button>
          </div>

          {/* Always visible next button after save */}
          {saved && (
            <button
              onClick={goToPhase3}
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
            >
              Continuer vers l'extraction IA <ArrowRight size={16} />
            </button>
          )}
        </div>

        <div className="space-y-6">
          {/* Current restaurant */}
          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Building2 size={14} className="text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Restaurant actuel</h3>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-white/40">ID</span><span className="text-white font-mono">{currentRestaurant.id}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Nom</span><span className="text-white">{currentRestaurant.nom || "—"}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Progression</span><span className="text-emerald-400">{currentRestaurant.progres}%</span></div>
            </div>
          </div>

          {saved && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={16} className="text-emerald-400" />
                <span className="text-sm font-medium text-white">Données sauvegardées ✓</span>
              </div>
              <p className="text-xs text-white/50">Les informations sont prêtes pour l'extraction IA.</p>
            </div>
          )}

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Résumé des données</h3>
            <div className="space-y-2 text-xs">
              {[
                ["Nom", form.nom],
                ["TVA", form.tva],
                ["Adresse", form.adresse],
                ["Employés", form.employes],
                ["Tables", form.tables],
                ["Horaires", form.horaires],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-white/40">{k}</span>
                  <span className="text-white">{v || "—"}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Technologies utilisées</h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map(t => (
                <span key={t} className="bg-white/5 text-white/60 text-xs px-3 py-1 rounded-full border border-white/10">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
