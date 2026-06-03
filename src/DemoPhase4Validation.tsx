import { useState } from "react";
import { useOnboarding } from "./context/OnboardingContext";
import { Loader2, CheckCircle2, AlertTriangle, XCircle, ArrowRight, ShieldCheck, Code, AlertCircle, Building2 } from "lucide-react";

const validationCode = `class ValidationEngine:
    """Moteur de validation des données d'onboarding"""

    def validate_restaurant(self, data: dict) -> list:
        results = []
        results.append(self._check_vat(data))
        results.append(self._check_employees(data))
        results.append(self._check_schedule(data))
        return results

    def _check_vat(self, data):
        if not data.get("vat"):
            raise InvalidVATError("Numéro TVA manquant")
        return {"status": "ok", "field": "TVA"}

    def _check_employees(self, data):
        if data.get("employees", 0) == 0:
            raise MissingEmployeeError("Aucun employé")
        return {"status": "ok", "field": "Employés"}

class MissingEmployeeError(Exception): pass
class InvalidVATError(Exception): pass
class LowConfidenceError(Exception): pass`;

const validationResults = [
  { label: "Numéro de TVA", status: "ok" as const, message: "Format BE valide, vérifié via VIES" },
  { label: "Données employés", status: "ok" as const, message: "8 employés avec contrats valides" },
  { label: "Adresse restaurant", status: "ok" as const, message: "Adresse géolocalisée et confirmée" },
  { label: "Horaires d'ouverture", status: "ok" as const, message: "Format valide, cohérence OK" },
  { label: "Catégories menu", status: "ok" as const, message: "4 catégories détectées" },
  { label: "Fournisseurs", status: "warning" as const, message: "1 fournisseur sans contrat vérifié" },
  { label: "Licence d'exploitation", status: "missing" as const, message: "Document non fourni — requis" },
  { label: "Assurance RC", status: "missing" as const, message: "Certificat d'assurance manquant" },
];

export default function DemoPhase4Validation() {
  const { setValidationResults, setActiveSheet, currentRestaurant, setCurrentRestaurant, setRestaurants } = useOnboarding();

  const alreadyValidated = currentRestaurant ? currentRestaurant.progres >= 65 : false;

  const [validating, setValidating] = useState(false);
  const [results, setResults] = useState<typeof validationResults | null>(alreadyValidated ? validationResults : null);

  const handleValidate = () => {
    if (!currentRestaurant) return;
    setValidating(true);
    const restId = currentRestaurant.id;
    const currentProg = currentRestaurant.progres;

    setTimeout(() => {
      setValidating(false);
      setResults(validationResults);
      setValidationResults(validationResults);

      const updated = {
        ...currentRestaurant,
        progres: Math.max(currentProg, 65),
        statut: "validating" as const,
      };
      setCurrentRestaurant(updated);
      setRestaurants(prev => prev.map(r => r.id === restId ? updated : r));
    }, 2000);
  };

  const goToPhase5 = () => {
    setActiveSheet("phase5");
  };

  const ok = results?.filter(r => r.status === "ok").length || 0;
  const total = results?.length || 0;
  const pct = total > 0 ? Math.round((ok / total) * 100) : 0;
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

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
        <h1 className="text-2xl font-bold text-white">Phase 4 — Moteur de Validation</h1>
        <p className="text-sm text-white/40 mt-1">Vérification automatique de la cohérence et complétude des données</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Code block */}
          <div className="bg-[#0d0d1a] rounded-xl border border-white/5 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <Code size={14} className="text-emerald-400" />
              <span className="text-xs text-white/40 font-mono">validation_engine.py</span>
            </div>
            <pre className="p-4 text-xs font-mono text-white/60 leading-relaxed overflow-x-auto">{validationCode}</pre>
          </div>

          {/* Validate button */}
          {!results && (
            <button
              onClick={handleValidate}
              disabled={validating}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:from-emerald-600 hover:to-emerald-700 transition-all"
            >
              {validating ? <><Loader2 size={14} className="animate-spin" /> Validation en cours...</> : <><ShieldCheck size={14} /> Lancer la validation</>}
            </button>
          )}

          {/* Loading */}
          {validating && (
            <div className="bg-white/5 rounded-xl border border-white/5 p-6 space-y-3">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-10 bg-white/5 rounded-lg animate-pulse" />
              ))}
            </div>
          )}

          {/* Results */}
          {results && (
            <div className="bg-white/5 rounded-xl border border-white/5 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Résultats de validation</h2>
              <div className="space-y-2">
                {results.map((r, i) => (
                  <div key={i} className={`flex items-center gap-4 p-3 rounded-lg border ${r.status === 'ok' ? 'border-emerald-500/20 bg-emerald-500/5' : r.status === 'warning' ? 'border-amber-500/20 bg-amber-500/5' : 'border-red-500/20 bg-red-500/5'}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${r.status === 'ok' ? 'bg-emerald-500/20 text-emerald-400' : r.status === 'warning' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'}`}>
                      {r.status === 'ok' ? <CheckCircle2 size={14} /> : r.status === 'warning' ? <AlertTriangle size={14} /> : <XCircle size={14} />}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-white font-medium">{r.label}</div>
                      <div className="text-xs text-white/50">{r.message}</div>
                    </div>
                    <span className={`text-xs font-medium ${r.status === 'ok' ? 'text-emerald-400' : r.status === 'warning' ? 'text-amber-400' : 'text-red-400'}`}>
                      {r.status === 'ok' ? '✓ OK' : r.status === 'warning' ? '! Alerte' : '✗ Manquant'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Next button */}
          {results && (
            <button
              onClick={goToPhase5}
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
            >
              Synchroniser avec Odoo <ArrowRight size={16} />
            </button>
          )}
        </div>

        {/* Right panel */}
        <div className="space-y-6">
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

          {results && (
            <div className="bg-white/5 rounded-xl border border-white/5 p-5 flex flex-col items-center">
              <h3 className="text-sm font-semibold text-white mb-4 w-full">Score de validation</h3>
              <svg width="100" height="100" className="mb-3">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                <circle
                  cx="50" cy="50" r="40" fill="none"
                  stroke={pct >= 80 ? "#22c55e" : pct >= 50 ? "#f59e0b" : "#ef4444"}
                  strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 50 50)"
                />
                <text x="50" y="50" textAnchor="middle" dominantBaseline="central" fill="white" fontSize="18" fontWeight="bold">{pct}%</text>
              </svg>
              <div className="grid grid-cols-3 gap-4 w-full text-center">
                <div><div className="text-emerald-400 font-bold">{ok}</div><div className="text-[10px] text-white/40">OK</div></div>
                <div><div className="text-amber-400 font-bold">{results.filter(r => r.status === 'warning').length}</div><div className="text-[10px] text-white/40">Alertes</div></div>
                <div><div className="text-red-400 font-bold">{results.filter(r => r.status === 'missing').length}</div><div className="text-[10px] text-white/40">Manquants</div></div>
              </div>
            </div>
          )}

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Règles de validation</h3>
            <div className="space-y-2 text-xs text-white/50">
              <div>• Format TVA (BE + 10 chiffres)</div>
              <div>• Vérification VIES européen</div>
              <div>• Minimum 1 employé requis</div>
              <div>• Documents obligatoires présents</div>
              <div>• Score de confiance ≥ 85%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
