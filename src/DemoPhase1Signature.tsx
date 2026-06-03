import { useState } from "react";
import { useOnboarding } from "./context/OnboardingContext";
import { CheckCircle2, Loader2, ArrowRight, Check, Terminal, Building2, AlertCircle } from "lucide-react";

export default function DemoPhase1Signature() {
  const { currentRestaurant, setCurrentRestaurant, setRestaurants, setActiveSheet } = useOnboarding();

  // Determine initial step from progress
  const initialStep = currentRestaurant && currentRestaurant.progres >= 5 ? 2 : 0;

  const [step, setStep] = useState(initialStep);
  const [form, setForm] = useState({
    nom: currentRestaurant?.nom || "",
    contact: "",
    email: "",
    telephone: "",
  });
  const [accepted, setAccepted] = useState(false);
  const [signing, setSigning] = useState(false);
  const [signed, setSigned] = useState(initialStep === 2);

  const checklist = [
    { label: "Formulaire d'information", done: step > 0 || form.nom !== "" },
    { label: "Contrat affiché", done: step >= 1 },
    { label: "Conditions acceptées", done: accepted || signed },
    { label: "Signature électronique", done: signed },
    { label: "Webhook déclenché", done: step === 2 },
  ];

  const handleSign = () => {
    if (!currentRestaurant) return;
    setSigning(true);
    const restId = currentRestaurant.id;
    const nomToUse = form.nom || "Nouveau Restaurant";
    const currentProg = currentRestaurant.progres;

    setTimeout(() => {
      setSigning(false);
      setSigned(true);
      setStep(2);

      const updated = {
        ...currentRestaurant,
        nom: nomToUse,
        statut: "in-progress" as const,
        progres: Math.max(currentProg, 5),
      };
      setCurrentRestaurant(updated);
      setRestaurants(prev => prev.map(r => r.id === restId ? updated : r));
    }, 1500);
  };

  const goToPhase2 = () => {
    setActiveSheet("phase2");
  };

  const inputClass = "w-full rounded-lg border border-white/10 bg-white/[0.03] text-white px-4 py-2.5 text-sm focus:border-emerald-400/50 focus:outline-none focus:ring-1 focus:ring-emerald-400/20 placeholder:text-white/20 transition-colors";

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
        <h1 className="text-2xl font-bold text-white">Phase 1 — Signature Client</h1>
        <p className="text-sm text-white/40 mt-1">Signature électronique et déclenchement du webhook n8n</p>
      </div>

      {/* Progress bar */}
      <div className="flex items-center gap-2 mb-8">
        {["Info entreprise", "Signature", "Webhook"].map((label, i) => (
          <div key={i} className="flex-1">
            <div className={`h-1.5 rounded-full mb-1.5 transition-colors ${i <= step ? 'bg-emerald-500' : 'bg-white/10'}`} />
            <span className={`text-[10px] ${i <= step ? 'text-emerald-400' : 'text-white/30'}`}>{label}</span>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {step === 0 && (
            <div className="bg-white/5 rounded-xl border border-white/5 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Informations de l'entreprise</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">Nom du restaurant *</label>
                  <input className={inputClass} placeholder="La Trattoria..." value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">Personne de contact</label>
                  <input className={inputClass} placeholder="Marco Rossi" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">Email</label>
                  <input className={inputClass} type="email" placeholder="marco@trattoria.be" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">Téléphone</label>
                  <input className={inputClass} placeholder="+32 2 xxx xx xx" value={form.telephone} onChange={e => setForm({ ...form, telephone: e.target.value })} />
                </div>
              </div>
              <button
                onClick={() => setStep(1)}
                disabled={!form.nom.trim()}
                className="mt-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continuer <ArrowRight size={14} />
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="bg-white/5 rounded-xl border border-white/5 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Résumé du contrat</h2>
              <div className="bg-white/[0.03] rounded-lg p-5 border border-white/5 mb-6 space-y-3 text-sm text-white/60">
                <p><strong className="text-white/80">Objet :</strong> Contrat d'onboarding et de configuration Odoo ERP pour le restaurant <strong className="text-emerald-400">{form.nom || "—"}</strong>.</p>
                <p><strong className="text-white/80">Services inclus :</strong> Extraction documentaire IA, validation des données, synchronisation Odoo (CRM, RH, Comptabilité, POS, Site Web), configuration automatique.</p>
                <p><strong className="text-white/80">Durée :</strong> Configuration initiale sous 48h. Support inclus pendant 3 mois.</p>
                <p><strong className="text-white/80">Contact :</strong> {form.contact || "—"} — {form.email || "—"}</p>
              </div>
              <label className="flex items-start gap-3 cursor-pointer mb-6">
                <input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} className="mt-1 rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500" />
                <span className="text-sm text-white/60">J'accepte les conditions générales du contrat d'onboarding OXO et autorise le traitement automatisé des données fournies.</span>
              </label>
              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="border border-white/10 text-white/60 px-4 py-2.5 rounded-lg text-sm hover:bg-white/5 transition-colors">
                  Retour
                </button>
                <button
                  onClick={handleSign}
                  disabled={!accepted || signing}
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:from-emerald-600 hover:to-emerald-700 transition-all"
                >
                  {signing ? <><Loader2 size={14} className="animate-spin" /> Signature en cours...</> : <>Signer le contrat <CheckCircle2 size={14} /></>}
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle2 size={20} className="text-emerald-400" />
                  <h2 className="text-lg font-semibold text-white">Contrat signé avec succès !</h2>
                </div>
                <p className="text-sm text-white/60">Le webhook n8n a été déclenché. L'onboarding est initialisé pour <strong className="text-emerald-400">{currentRestaurant.nom || form.nom}</strong>.</p>
              </div>

              <div className="bg-[#0d0d1a] rounded-xl border border-white/5 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Terminal size={14} className="text-emerald-400" />
                  <span className="text-xs text-white/40 font-mono">webhook_response.log</span>
                </div>
                <pre className="text-xs font-mono text-emerald-400/80 leading-relaxed overflow-x-auto">
{`POST /webhook/onboarding/new HTTP/1.1
Host: n8n.oxo.internal
Content-Type: application/json

{
  "status": 200,
  "message": "Onboarding initialisé",
  "restaurant_id": "${currentRestaurant.id}",
  "nom": "${currentRestaurant.nom || form.nom}",
  "contact": "${form.contact}",
  "email": "${form.email}",
  "created_at": "${currentRestaurant.createdAt}",
  "next_step": "portail_onboarding"
}`}
                </pre>
              </div>

              <button
                onClick={goToPhase2}
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
              >
                Aller au Portail d'onboarding <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Right panel */}
        <div className="space-y-6">
          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Comment ça marche</h3>
            <div className="space-y-3">
              {checklist.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${c.done ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-white/20'}`}>
                    {c.done ? <Check size={10} /> : i + 1}
                  </div>
                  <span className={`text-sm ${c.done ? 'text-white' : 'text-white/40'}`}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Building2 size={14} className="text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Restaurant actuel</h3>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-white/40">ID</span><span className="text-white font-mono">{currentRestaurant.id}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Nom</span><span className="text-white">{currentRestaurant.nom || <span className="text-white/30 italic">Non défini</span>}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Statut</span><span className="text-emerald-400">{currentRestaurant.statut}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Progression</span><span className="text-emerald-400">{currentRestaurant.progres}%</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
