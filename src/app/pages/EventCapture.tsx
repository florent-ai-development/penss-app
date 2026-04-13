import { useState } from "react";
import { X, Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

type EmotionType = {
  name: string;
  intensity: number;
};

type ThoughtType = {
  text: string;
  belief: number;
};

type CognitiveBias = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

const COGNITIVE_BIASES: CognitiveBias[] = [
  { id: "catastrophe", name: "Catastrophisation", description: "Et si le pire arrivait ?", icon: "🌧️" },
  { id: "all-nothing", name: "Tout ou rien", description: "Je suis nul.", icon: "😔" },
  { id: "emotional", name: "Raisonnement émotionnel", description: "Je ressens ça, donc ça doit être vrai.", icon: "💭" },
  { id: "amplification", name: "Amplification du négatif", description: "J'ai tout gâché.", icon: "➖" },
  { id: "disqualification", name: "Disqualification du positif", description: "Ils ne le pensaient pas vraiment.", icon: "➕" },
  { id: "arbitrary", name: "Inférence arbitraire", description: "Elle ne m'a pas dit bonjour donc elle me hait.", icon: "⚖️" },
  { id: "premonition", name: "Prémonition", description: "Je vais échouer à mon examen.", icon: "🔮" },
  { id: "mind-reading", name: "Lecture mentale", description: "Il ne veut pas me parler.", icon: "🧠" },
  { id: "autocritique", name: "Autocritique", description: "C'est ma faute.", icon: "🎯" },
  { id: "blame", name: "Blâme", description: "C'est leur faute.", icon: "👥" },
  { id: "abstraction", name: "Abstraction sélective", description: "Rien de bien ne s'est produit aujourd'hui", icon: "🔍" },
  { id: "overgeneralization", name: "Surgénéralisation", description: "Personne ne m'aime.", icon: "🔄" },
  { id: "labeling", name: "Étiquetage", description: "Je suis un raté.", icon: "🏷️" },
  { id: "false-obligations", name: "Fausses obligations", description: "J'aurais dû faire ça.", icon: "📋" },
];

export function EventCapture() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [situation, setSituation] = useState("");
  const [emotions, setEmotions] = useState<EmotionType[]>([]);
  const [selectedEmotion, setSelectedEmotion] = useState("");
  const [emotionIntensity, setEmotionIntensity] = useState(5);
  const [automaticThoughts, setAutomaticThoughts] = useState<ThoughtType[]>([]);
  const [currentThought, setCurrentThought] = useState("");
  const [thoughtBelief, setThoughtBelief] = useState(50);
  const [selectedBiases, setSelectedBiases] = useState<string[]>([]);
  const [alternativeThoughts, setAlternativeThoughts] = useState<ThoughtType[]>([]);
  const [currentAlternative, setCurrentAlternative] = useState("");
  const [alternativeBelief, setAlternativeBelief] = useState(50);
  const [reevaluatedIntensity, setReevaluatedIntensity] = useState(5);

  const totalSteps = 5;
  const currentDate = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const currentTime = new Date().toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Save event and navigate
      navigate("/");
    }
  };

  const handleAddEmotion = () => {
    if (selectedEmotion) {
      setEmotions([...emotions, { name: selectedEmotion, intensity: emotionIntensity }]);
      setSelectedEmotion("");
      setEmotionIntensity(5);
    }
  };

  const handleAddThought = () => {
    if (currentThought) {
      setAutomaticThoughts([...automaticThoughts, { text: currentThought, belief: thoughtBelief }]);
      setCurrentThought("");
      setThoughtBelief(50);
    }
  };

  const handleAddAlternative = () => {
    if (currentAlternative) {
      setAlternativeThoughts([
        ...alternativeThoughts,
        { text: currentAlternative, belief: alternativeBelief },
      ]);
      setCurrentAlternative("");
      setAlternativeBelief(50);
    }
  };

  const toggleBias = (biasId: string) => {
    setSelectedBiases((prev) =>
      prev.includes(biasId) ? prev.filter((id) => id !== biasId) : [...prev, biasId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-cyan-300 to-blue-400 p-6 flex flex-col">
      {/* Status Bar */}
      <div className="flex justify-between items-center text-white text-sm mb-4">
        <span>20:13</span>
        <div className="flex items-center gap-1">
          <span className="text-xs">4G</span>
          <span className="bg-yellow-400 text-black px-1 rounded text-xs">20</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => navigate("/")} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="relative">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="35"
                stroke="white"
                strokeWidth="4"
                fill="none"
                opacity="0.3"
              />
              <circle
                cx="40"
                cy="40"
                r="35"
                stroke="white"
                strokeWidth="4"
                fill="none"
                strokeDasharray={`${(step / totalSteps) * 220} 220`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-white">
              <span className="text-sm">{step} sur {totalSteps}</span>
            </div>
          </div>
          <div>
            <h2 className="text-white text-xl font-medium">
              {step === 1 && "Détail de la situation"}
              {step === 2 && "L'émotion ressentie"}
              {step === 3 && "Détail des pensées automatiques"}
              {step === 4 && "Pensées rationnelles"}
              {step === 5 && "Nouvelle évaluation de l'émotion ressentie"}
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2 text-white/80 text-sm">
          <Calendar className="w-4 h-4" />
          <span>Date</span>
          <span>{currentDate} - {currentTime}</span>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {step === 1 && (
          <div>
            <div className="bg-white/30 backdrop-blur rounded-2xl p-4 mb-4">
              <textarea
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Décrivez ici l'événement ou la situation qui a déclenché la contrariété..."
                className="w-full bg-transparent text-white placeholder-white/70 outline-none resize-none h-40"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-white text-lg mb-4">Quelle émotion ressentez-vous ?</h3>
            <div className="grid grid-cols-4 gap-3 mb-6">
              {["Peur", "Dégoût", "Tristesse", "Colère"].map((emotion) => (
                <button
                  key={emotion}
                  onClick={() => setSelectedEmotion(emotion)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                    selectedEmotion === emotion
                      ? "bg-white/40 scale-105"
                      : "bg-white/20 hover:bg-white/30"
                  }`}
                >
                  <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-2xl">
                    {emotion === "Peur" && "😨"}
                    {emotion === "Dégoût" && "😖"}
                    {emotion === "Tristesse" && "😢"}
                    {emotion === "Colère" && "😠"}
                  </div>
                  <span className="text-white text-xs">{emotion}</span>
                </button>
              ))}
            </div>

            <div className="mb-6">
              <h3 className="text-white mb-4">Le niveau d'intensité de cette émotion ?</h3>
              <div className="bg-white/20 rounded-full p-2">
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={emotionIntensity}
                  onChange={(e) => setEmotionIntensity(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="flex justify-between text-white text-xs mt-2 px-2">
                <span>0</span>
                <span className="font-bold">{emotionIntensity}</span>
                <span>10</span>
              </div>
            </div>

            <button
              onClick={handleAddEmotion}
              className="w-full bg-white/30 text-white py-3 rounded-xl mb-4"
            >
              Ajouter l'émotion
            </button>

            {emotions.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-white text-sm">Émotions ajoutées :</h4>
                {emotions.map((emotion, i) => (
                  <div key={i} className="bg-white/20 rounded-lg p-3 text-white">
                    {emotion.name} - Intensité: {emotion.intensity}/10
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="bg-white/30 backdrop-blur rounded-2xl p-4 mb-4">
              <textarea
                value={currentThought}
                onChange={(e) => setCurrentThought(e.target.value)}
                placeholder="Décrivez ici les pensées automatiques qui vous viennent en tête..."
                className="w-full bg-transparent text-white placeholder-white/70 outline-none resize-none h-32 mb-4"
              />
              <div className="mb-4">
                <h4 className="text-white mb-2 text-sm">
                  Quel est le niveau de croyance de vos pensées automatiques?
                </h4>
                <div className="bg-white/20 rounded-full p-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={thoughtBelief}
                    onChange={(e) => setThoughtBelief(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="flex justify-between text-white text-xs mt-2 px-2">
                  <span>0</span>
                  <span className="font-bold">{thoughtBelief}%</span>
                  <span>100</span>
                </div>
              </div>
              <button
                onClick={handleAddThought}
                className="w-full bg-white/30 text-white py-2 rounded-xl"
              >
                Ajouter la pensée
              </button>
            </div>

            {automaticThoughts.length > 0 && (
              <div className="space-y-2">
                {automaticThoughts.map((thought, i) => (
                  <div key={i} className="bg-white/20 rounded-lg p-3 text-white text-sm">
                    {thought.text} ({thought.belief}%)
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-white text-lg mb-4">Votre pensée contient-elle des biais ?</h3>
            <div className="grid grid-cols-1 gap-3 mb-6 max-h-96 overflow-y-auto">
              {COGNITIVE_BIASES.map((bias) => (
                <button
                  key={bias.id}
                  onClick={() => toggleBias(bias.id)}
                  className={`p-4 rounded-xl flex items-start gap-3 transition-all ${
                    selectedBiases.includes(bias.id)
                      ? "bg-blue-500/50 border-2 border-white"
                      : "bg-gray-700/50 border-2 border-transparent"
                  }`}
                >
                  <span className="text-2xl">{bias.icon}</span>
                  <div className="flex-1 text-left">
                    <h4 className="text-white font-medium">{bias.name}</h4>
                    <p className="text-white/80 text-sm">{bias.description}</p>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
                    {selectedBiases.includes(bias.id) && (
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="bg-white/30 backdrop-blur rounded-2xl p-4 mb-4">
              <textarea
                value={currentAlternative}
                onChange={(e) => setCurrentAlternative(e.target.value)}
                placeholder="Prenez du recul par rapport aux pensées automatiques en listant, ici, des réponses rationnelles face à l'événement ou la situation..."
                className="w-full bg-transparent text-white placeholder-white/70 outline-none resize-none h-32 mb-4"
              />
              <div className="mb-4">
                <h4 className="text-white mb-2 text-sm">
                  Quel est le niveau de croyance dans les pensées rationnelles ?
                </h4>
                <div className="bg-white/20 rounded-full p-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={alternativeBelief}
                    onChange={(e) => setAlternativeBelief(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="flex justify-between text-white text-xs mt-2 px-2">
                  <span>0</span>
                  <span className="font-bold">{alternativeBelief}%</span>
                  <span>100</span>
                </div>
              </div>
              <button
                onClick={handleAddAlternative}
                className="w-full bg-white/30 text-white py-2 rounded-xl"
              >
                Ajouter la pensée rationnelle
              </button>
            </div>

            {alternativeThoughts.length > 0 && (
              <div className="space-y-2">
                {alternativeThoughts.map((thought, i) => (
                  <div key={i} className="bg-white/20 rounded-lg p-3 text-white text-sm">
                    {thought.text} ({thought.belief}%)
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 5 && (
          <div>
            <h3 className="text-white text-lg mb-4">Rappel de l'émotion ressentie</h3>
            <div className="grid grid-cols-4 gap-3 mb-6">
              {emotions.map((emotion, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center text-2xl">
                    {emotion.name === "Peur" && "😨"}
                    {emotion.name === "Dégoût" && "😖"}
                    {emotion.name === "Tristesse" && "😢"}
                    {emotion.name === "Colère" && "😠"}
                  </div>
                  <span className="text-white text-xs">{emotion.name}</span>
                </div>
              ))}
            </div>

            <h3 className="text-white mb-4">Rappel de l'intensité de l'émotion initiale</h3>
            <div className="bg-white/20 rounded-full p-2 mb-6">
              <div
                className="bg-white/40 h-2 rounded-full"
                style={{ width: `${(emotions[0]?.intensity || 0) * 10}%` }}
              ></div>
            </div>
            <p className="text-white text-center mb-6">
              Intensité initiale: {emotions[0]?.intensity || 0}/10
            </p>

            <h3 className="text-white mb-4">
              Maintenant, quel est le niveau d'intensité de l'émotion initialement ressentie?
            </h3>
            <div className="bg-white/20 rounded-full p-2">
              <input
                type="range"
                min="0"
                max="10"
                value={reevaluatedIntensity}
                onChange={(e) => setReevaluatedIntensity(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-white text-xs mt-2 px-2">
              <span>0</span>
              <span className="font-bold">{reevaluatedIntensity}</span>
              <span>10</span>
            </div>
          </div>
        )}
      </div>

      {/* Progress Dots */}
      <div className="flex justify-center gap-2 mb-4">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all ${
              i + 1 === step ? "w-8 bg-white" : "w-2 bg-white/40"
            }`}
          ></div>
        ))}
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="w-full bg-white/90 text-blue-600 py-4 rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg hover:bg-white transition-colors"
      >
        {step === totalSteps ? "Enregistrer" : "Suite"}
        <ArrowRight className="w-5 h-5" />
      </button>

      {/* Home Indicator */}
      <div className="flex justify-center mt-4">
        <div className="w-32 h-1 bg-black/30 rounded-full"></div>
      </div>
    </div>
  );
}
