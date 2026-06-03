import { useState, useRef, useEffect } from "react";
import { useOnboarding } from "./context/OnboardingContext";
import { Send, Bot, User, RefreshCw, Sparkles, Building2 } from "lucide-react";

const seedMessages = [
  { role: "ai" as const, text: "Bonjour ! Je suis l'assistant IA d'OXO. Je peux vous aider avec la configuration d'Odoo, la gestion des employés, la TVA, le POS, et bien plus. Comment puis-je vous aider ?" },
  { role: "user" as const, text: "Comment ajouter un employé dans Odoo ?" },
  { role: "ai" as const, text: "Dans Odoo, allez dans **RH → Employés → Nouveau**. Remplissez le nom, le poste, le département (ex: Cuisine, Salle). N'oubliez pas d'ajouter le contrat de travail dans l'onglet 'Contrats' et de configurer le planning dans 'Planning des shifts'. Le module va automatiquement créer la fiche de paie associée." },
  { role: "user" as const, text: "Et pour la TVA du restaurant ?" },
  { role: "ai" as const, text: "Pour la TVA restaurant en Belgique, allez dans **Paramètres → Sociétés → votre restaurant → champ TVA**. Les restaurants appliquent généralement 21% (standard) et 6% (plats à emporter). Configurez les positions fiscales dans **Comptabilité → Configuration → Positions fiscales** pour appliquer automatiquement le bon taux." },
];

const suggestions = [
  "Comment configurer le POS ?",
  "Gérer les réservations",
  "Ajouter un fournisseur",
  "Planning des employés",
];

function getAIResponse(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("employé") || lower.includes("rh") || lower.includes("staff")) {
    return "Dans Odoo, allez dans **RH → Employés → Nouveau**. Remplissez le nom, le poste, le département (Cuisine, Salle, Bar). Configurez ensuite le contrat dans l'onglet 'Contrats' et le planning dans 'Planning'. Le système créera automatiquement les fiches de paie.";
  }
  if (lower.includes("tva") || lower.includes("taxe")) {
    return "Pour configurer la TVA : **Paramètres → Sociétés → votre restaurant → champ TVA**. En Belgique, utilisez 21% (standard) et 6% (plats à emporter). Les positions fiscales dans Comptabilité → Configuration permettent d'appliquer automatiquement le bon taux selon le type de vente.";
  }
  if (lower.includes("pos") || lower.includes("caisse") || lower.includes("point de vente")) {
    return "Pour le POS : **Applications → Point de vente → Configuration**. Configurez les tables dans l'onglet 'Salle', les méthodes de paiement (CB, espèces, tickets restaurant), et les catégories de produits. Activez l'impression des tickets et le mode restaurant pour la gestion des commandes par table.";
  }
  if (lower.includes("réservation") || lower.includes("booking")) {
    return "Pour les réservations : **Restaurant → Réservations**. Activez le module de réservation en ligne dans les paramètres du site web. Configurez les créneaux horaires, la capacité maximale par service, et les confirmations automatiques par email. Les clients pourront réserver directement sur votre site.";
  }
  if (lower.includes("fournisseur") || lower.includes("supplier")) {
    return "Pour ajouter un fournisseur : **Achats → Fournisseurs → Nouveau**. Renseignez les coordonnées, les conditions de paiement et les délais de livraison. Vous pouvez ensuite créer des bons de commande et suivre les factures fournisseurs dans le module Comptabilité.";
  }
  if (lower.includes("planning") || lower.includes("horaire") || lower.includes("shift")) {
    return "Pour le planning : **RH → Planning → Vue semaine**. Créez des shifts en glissant-déposant sur le calendrier. Assignez les employés, définissez les rôles (cuisine, salle, bar) et les heures. Le système vérifie automatiquement les conflits et les heures supplémentaires.";
  }
  return "Je consulte la documentation Odoo via RAG… D'après la base de connaissances, voici ce que je recommande : vérifiez d'abord les modules installés dans **Paramètres → Applications**, puis consultez la documentation spécifique du module concerné. N'hésitez pas à me poser une question plus précise !";
}

export default function DemoPhase8Assistant() {
  const { chatMessages, setChatMessages, currentRestaurant, setActiveSheet } = useOnboarding();
  const [messages, setMessages] = useState(chatMessages.length > 0 ? chatMessages : seedMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg = { role: "user" as const, text: text.trim() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = { role: "ai" as const, text: getAIResponse(text) };
      const withAI = [...updated, aiResponse];
      setMessages(withAI);
      setChatMessages(withAI);
      setIsTyping(false);
    }, 1200);
  };

  const handleRestart = () => {
    setActiveSheet("dashboard");
  };

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Phase 8 — Assistant IA</h1>
        <p className="text-sm text-white/40 mt-1">Chatbot RAG basé sur LangChain pour l'aide contextuelle Odoo</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-[#08081a] rounded-xl border border-white/5 overflow-hidden flex flex-col" style={{ height: "600px" }}>
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Bot size={16} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white flex items-center gap-2">
                    Assistant OXO
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="text-[10px] text-white/30">GPT · LangChain</div>
                </div>
              </div>
              <span className="text-[10px] bg-white/5 px-2 py-1 rounded-full text-white/30 border border-white/5">RAG</span>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                  {m.role === "ai" && (
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot size={12} className="text-emerald-400" />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-emerald-500/20 text-white" : "bg-white/5 text-white/80"}`}>
                    {m.text.split("**").map((part, j) =>
                      j % 2 === 1 ? <strong key={j} className="text-emerald-400">{part}</strong> : <span key={j}>{part}</span>
                    )}
                  </div>
                  {m.role === "user" && (
                    <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <User size={12} className="text-white/60" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Bot size={12} className="text-emerald-400" />
                  </div>
                  <div className="bg-white/5 rounded-xl px-4 py-3 text-sm text-white/40">
                    <span className="inline-flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            <div className="px-5 pb-2 flex flex-wrap gap-2">
              {suggestions.map(s => (
                <button key={s} onClick={() => sendMessage(s)} className="text-[10px] bg-white/5 text-white/40 px-3 py-1.5 rounded-full border border-white/5 hover:bg-white/10 hover:text-white/60 transition-colors">
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && sendMessage(input)}
                  placeholder="Posez votre question..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:border-emerald-400/50 focus:outline-none focus:ring-1 focus:ring-emerald-400/20 transition-colors"
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim()}
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2.5 rounded-lg disabled:opacity-30 hover:from-emerald-600 hover:to-emerald-700 transition-all"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-6">
          {/* Current restaurant */}
          {currentRestaurant && (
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
          )}

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Technologies</h3>
            <div className="space-y-2">
              {[
                { name: "RAG", desc: "Retrieval-Augmented Generation" },
                { name: "LangChain", desc: "Framework d'orchestration LLM" },
                { name: "Vector DB", desc: "Base vectorielle de documents" },
                { name: "OpenAI API", desc: "GPT-4 pour la génération" },
              ].map(t => (
                <div key={t.name} className="flex items-center gap-3 p-2 rounded-lg bg-white/[0.02]">
                  <Sparkles size={12} className="text-emerald-400" />
                  <div>
                    <div className="text-xs font-medium text-white">{t.name}</div>
                    <div className="text-[10px] text-white/30">{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Questions fréquentes</h3>
            <div className="space-y-2">
              {["Ajouter un employé", "Configurer la TVA", "Setup du POS", "Gestion des réservations", "Planning des shifts"].map(q => (
                <button key={q} onClick={() => sendMessage(q)} className="w-full text-left text-xs text-white/40 hover:text-emerald-400 py-1.5 transition-colors">
                  → {q}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="w-full bg-white/5 border border-white/5 text-white/40 hover:text-white/70 px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <RefreshCw size={14} /> Retour au Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
