import { useState } from "react";
import { useOnboarding } from "./context/OnboardingContext";
import { FileText, Loader2, CheckCircle2, ArrowRight, AlertTriangle, XCircle, ScanText, AlertCircle, Building2 } from "lucide-react";

const files = [
  { name: "contrat_marcos_restaurant.pdf", type: "Contrat", size: "2.4 MB" },
  { name: "liste_employes.xlsx", type: "RH", size: "340 KB" },
  { name: "certificat_tva.pdf", type: "TVA", size: "180 KB" },
  { name: "menu_printemps_2025.pdf", type: "Menu", size: "1.1 MB" },
  { name: "contrat_fournisseur.pdf", type: "Fournisseur", size: "890 KB" },
];

const extractionResults = [
  { label: "Nombre d'employés", value: "8 employés identifiés", confidence: 97 },
  { label: "Horaires d'ouverture", value: "11h-23h (Lun-Dim)", confidence: 94 },
  { label: "Numéro de TVA", value: "BE0123456789", confidence: 99 },
  { label: "Nom du restaurant", value: "La Trattoria di Marco", confidence: 99 },
  { label: "Adresse complète", value: "Avenue Louise 42, 1050 Bruxelles", confidence: 96 },
  { label: "Fournisseurs", value: "Metro, Bidfood, Sligro", confidence: 88 },
  { label: "Catégories menu", value: "Antipasti, Primi, Secondi, Dolci", confidence: 92 },
  { label: "Contacts employés", value: "8 contacts extraits", confidence: 85 },
];

export default function DemoPhase3AI() {
  const { setExtractedFields, setActiveSheet, currentRestaurant, setCurrentRestaurant, setRestaurants } = useOnboarding();

  const alreadyExtracted = currentRestaurant ? currentRestaurant.progres >= 50 : false;

  const [selected, setSelected] = useState<Set<number>>(alreadyExtracted ? new Set([0, 1, 2, 3, 4]) : new Set());
  const [extracting, setExtracting] = useState(false);
  const [results, setResults] = useState<typeof extractionResults | null>(alreadyExtracted ? extractionResults : null);

  const toggle = (i: number) => {
    const s = new Set(selected);
    s.has(i) ? s.delete(i) : s.add(i);
    setSelected(s);
  };

  const handleExtract = () => {
    if (!currentRestaurant) return;
    setExtracting(true);
    const restId = currentRestaurant.id;
    const currentProg = currentRestaurant.progres;

    setTimeout(() => {
      setExtracting(false);
      setResults(extractionResults);
      setExtractedFields(extractionResults);

      const updated = {
        ...currentRestaurant,
        progres: Math.max(currentProg, 50),
        statut: "validating" as const,
      };
      setCurrentRestaurant(updated);
      setRestaurants(prev => prev.map(r => r.id === restId ? updated : r));
    }, 2500);
  };

  const goToPhase4 = () => {
    setActiveSheet("phase4");
  };

  const getConfidenceColor = (c: number) => c >= 95 ? "text-emerald-400 bg-emerald-500/20" : c >= 85 ? "text-amber-400 bg-amber-500/20" : "text-red-400 bg-red-500/20";
  const getConfidenceBarColor = (c: number) => c >= 95 ? "bg-emerald-500" : c >= 85 ? "bg-amber-500" : "bg-red-500";
  const getConfidenceIcon = (c: number) => c >= 95 ? <CheckCircle2 size={14} /> : c >= 85 ? <AlertTriangle size={14} /> : <XCircle size={14} />;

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
        <h1 className="text-2xl font-bold text-white">Phase 3 — Extraction IA</h1>
        <p className="text-sm text-white/40 mt-1">OCR Tesseract + OpenAI API pour l'extraction de données documentaires</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Files */}
          <div className="bg-white/5 rounded-xl border border-white/5 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Documents disponibles</h2>
            <div className="space-y-2">
              {files.map((f, i) => (
                <button
                  key={i}
                  onClick={() => toggle(i)}
                  className={`w-full flex items-center gap-4 p-3 rounded-lg border transition-all text-left ${selected.has(i) ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${selected.has(i) ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-white/30'}`}>
                    <FileText size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-white font-medium">{f.name}</div>
                    <div className="text-xs text-white/40">{f.type} · {f.size}</div>
                  </div>
                  {selected.has(i) && <CheckCircle2 size={16} className="text-emerald-400" />}
                </button>
              ))}
            </div>
            {!results && (
              <button
                onClick={handleExtract}
                disabled={selected.size === 0 || extracting}
                className="mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:from-emerald-600 hover:to-emerald-700 transition-all"
              >
                {extracting ? <><Loader2 size={14} className="animate-spin" /> Extraction en cours...</> : <><ScanText size={14} /> Extraire les données ({selected.size} fichier{selected.size > 1 ? "s" : ""})</>}
              </button>
            )}
          </div>

          {/* Loading state */}
          {extracting && (
            <div className="bg-white/5 rounded-xl border border-white/5 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Loader2 size={16} className="animate-spin text-emerald-400" />
                <span className="text-sm text-white/60">🔍 OCR + OpenAI API analysent…</span>
              </div>
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-12 bg-white/5 rounded-lg animate-pulse" />
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {results && (
            <div className="bg-white/5 rounded-xl border border-white/5 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Données extraites</h2>
              <div className="space-y-3">
                {results.map((r, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getConfidenceColor(r.confidence)}`}>
                      {getConfidenceIcon(r.confidence)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-white font-medium">{r.label}</span>
                        <span className={`text-xs font-mono ${r.confidence >= 95 ? 'text-emerald-400' : r.confidence >= 85 ? 'text-amber-400' : 'text-red-400'}`}>{r.confidence}%</span>
                      </div>
                      <div className="text-xs text-white/50 mb-1.5">{r.value}</div>
                      <div className="w-full bg-white/10 rounded-full h-1">
                        <div className={`h-1 rounded-full ${getConfidenceBarColor(r.confidence)} transition-all`} style={{ width: `${r.confidence}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Always visible next button */}
          {results && (
            <button
              onClick={goToPhase4}
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
            >
              Continuer vers la validation <ArrowRight size={16} />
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

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Pipeline d'extraction</h3>
            <div className="space-y-3 text-xs text-white/50">
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Upload du document</div>
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Pré-traitement image</div>
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> OCR Tesseract</div>
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Extraction structurée (OpenAI)</div>
              <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Validation du score de confiance</div>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {["Tesseract OCR", "OpenAI GPT-4", "Python", "FastAPI"].map(t => (
                <span key={t} className="bg-white/5 text-white/60 text-xs px-3 py-1 rounded-full border border-white/10">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
