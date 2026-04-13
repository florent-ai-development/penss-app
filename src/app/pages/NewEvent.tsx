import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MobileScreen } from '../components/MobileScreen';
import { CircularProgress } from '../components/CircularProgress';
import { ProgressIndicator } from '../components/ProgressIndicator';
import { X, ArrowRight, Calendar, Info } from 'lucide-react';
import { negativeEmotions, positiveEmotions } from '../data/emotions';
import { cognitiveDistortions } from '../data/cognitiveDistortions';
import { storage } from '../utils/storage';
import { Event, Emotion, Thought } from '../types';

export default function NewEvent() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [situation, setSituation] = useState('');
  const [emotions, setEmotions] = useState<Emotion[]>([]);
  const [selectedEmotion, setSelectedEmotion] = useState<string>('');
  const [emotionIntensity, setEmotionIntensity] = useState(50);
  const [emotionTab, setEmotionTab] = useState<'negative' | 'positive'>('negative');
  const [automaticThoughts, setAutomaticThoughts] = useState<Thought[]>([]);
  const [currentThought, setCurrentThought] = useState('');
  const [thoughtBelief, setThoughtBelief] = useState(50);
  const [rationalThoughts, setRationalThoughts] = useState<Thought[]>([]);
  const [currentRational, setCurrentRational] = useState('');
  const [rationalBelief, setRationalBelief] = useState(50);
  const [selectedDistortions, setSelectedDistortions] = useState<string[]>([]);
  const [reevaluatedIntensity, setReevaluatedIntensity] = useState(50);

  const handleClose = () => {
    if (confirm('Voulez-vous vraiment quitter sans enregistrer ?')) {
      navigate('/');
    }
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Save event
      const event: Event = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        situation,
        emotions,
        automaticThoughts,
        rationalThoughts,
        reevaluatedEmotions: emotions.map(e => ({
          ...e,
          intensity: reevaluatedIntensity,
        })),
        reevaluatedThoughts: automaticThoughts.map(t => ({
          ...t,
          beliefLevel: thoughtBelief - 20, // Simulated reduction
        })),
        archived: false,
        cognitiveDistortions: selectedDistortions,
      };
      storage.saveEvent(event);
      navigate('/events');
    }
  };

  const addEmotion = () => {
    if (selectedEmotion) {
      const allEmotions = [...negativeEmotions, ...positiveEmotions];
      const emotion = allEmotions.find(e => e.id === selectedEmotion);
      if (emotion) {
        setEmotions([
          ...emotions,
          { name: emotion.name, intensity: emotionIntensity },
        ]);
        setSelectedEmotion('');
        setEmotionIntensity(50);
      }
    }
  };

  const addThought = () => {
    if (currentThought.trim()) {
      setAutomaticThoughts([
        ...automaticThoughts,
        { text: currentThought, beliefLevel: thoughtBelief },
      ]);
      setCurrentThought('');
      setThoughtBelief(50);
    }
  };

  const addRational = () => {
    if (currentRational.trim()) {
      setRationalThoughts([
        ...rationalThoughts,
        { text: currentRational, beliefLevel: rationalBelief },
      ]);
      setCurrentRational('');
      setRationalBelief(50);
    }
  };

  const toggleDistortion = (id: string) => {
    if (selectedDistortions.includes(id)) {
      setSelectedDistortions(selectedDistortions.filter(d => d !== id));
    } else {
      setSelectedDistortions([...selectedDistortions, id]);
    }
  };

  const getCurrentDate = () => {
    const now = new Date();
    return `${now.getDate()} mars 2026 - ${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const getCurrentEmotions = () => {
    return emotionTab === 'negative' ? negativeEmotions : positiveEmotions;
  };

  return (
    <MobileScreen backgroundColor="bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-400">
      <div className="px-6 py-6 min-h-[700px] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <CircularProgress current={step} total={5} size={80} strokeWidth={8} />
            <div className="text-white">
              <div className="text-2xl mb-1">
                {step === 1 && "Détail de la situation"}
                {step === 2 && "L'émotion ressentie"}
                {step === 3 && "Détail des pensées automatiques"}
                {step === 4 && "Pensées rationnelles"}
                {step === 5 && "Nouvelle évaluation de l'émotion ressentie"}
              </div>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center"
          >
            <X className="text-cyan-500" size={20} />
          </button>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 text-white mb-6 opacity-90">
          <Calendar size={18} />
          <span>Date</span>
          <span className="ml-2">{getCurrentDate()}</span>
        </div>

        {/* Content */}
        <div className="flex-1 mb-6">
          {/* Step 1: Situation */}
          {step === 1 && (
            <div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-6 min-h-[300px]">
                <textarea
                  value={situation}
                  onChange={(e) => setSituation(e.target.value)}
                  placeholder="Décrivez ici l'événement ou la situation qui a déclenché la contrariété..."
                  className="w-full h-full bg-transparent text-white placeholder-white/60 outline-none resize-none text-lg"
                  rows={10}
                />
              </div>
            </div>
          )}

          {/* Step 2: Emotion */}
          {step === 2 && (
            <div>
              <p className="text-white text-xl mb-4">Quelles émotions ressentez-vous ?</p>
              
              {/* Tabs */}
              <div className="flex gap-2 mb-6 bg-gray-700 rounded-2xl p-1">
                <button
                  onClick={() => setEmotionTab('negative')}
                  className={`flex-1 py-3 rounded-xl transition-colors ${
                    emotionTab === 'negative'
                      ? 'bg-gray-500 text-white'
                      : 'text-gray-300'
                  }`}
                >
                  Négatives
                </button>
                <button
                  onClick={() => setEmotionTab('positive')}
                  className={`flex-1 py-3 rounded-xl transition-colors ${
                    emotionTab === 'positive'
                      ? 'bg-gray-500 text-white'
                      : 'text-gray-300'
                  }`}
                >
                  Positives
                </button>
              </div>

              {/* Emotion grid */}
              <div className="grid grid-cols-3 gap-4 mb-6 max-h-[350px] overflow-y-auto">
                {getCurrentEmotions().map((emotion) => (
                  <button
                    key={emotion.id}
                    onClick={() => {
                      setSelectedEmotion(emotion.id);
                      setEmotions([
                        ...emotions,
                        { name: emotion.name, intensity: emotionIntensity },
                      ]);
                    }}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl ${
                      emotions.some(e => e.name === emotion.name)
                        ? 'bg-white text-cyan-600'
                        : 'bg-gray-700 text-white hover:bg-gray-600'
                    } transition-colors`}
                  >
                    <span className="text-4xl">{emotion.icon}</span>
                    <span className="text-sm text-center">{emotion.name}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  const allEmotions = [...negativeEmotions, ...positiveEmotions];
                  const lockIcon = allEmotions.find(e => e.id === 'lock');
                  // Personalize button placeholder
                }}
                className="w-full bg-gray-700 text-white py-4 rounded-2xl flex items-center justify-center gap-2 mb-6"
              >
                🔒 Personnaliser
              </button>

              {emotions.length > 0 && (
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                  <h4 className="text-white mb-3">Émotions sélectionnées:</h4>
                  <div className="flex flex-wrap gap-2">
                    {emotions.map((e, i) => (
                      <span
                        key={i}
                        className="bg-white text-cyan-600 px-3 py-1 rounded-full text-sm"
                      >
                        {e.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Automatic thoughts */}
          {step === 3 && (
            <div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-4 min-h-[200px]">
                <textarea
                  value={currentThought}
                  onChange={(e) => setCurrentThought(e.target.value)}
                  placeholder="Décrivez ici les pensées automatiques qui vous viennent en tête..."
                  className="w-full h-full bg-transparent text-white placeholder-white/60 outline-none resize-none text-lg"
                  rows={6}
                />
              </div>

              <p className="text-white text-lg mb-4">
                Quel est le niveau de croyance de vos pensées automatiques?
              </p>
              <div className="px-2 mb-4">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={thoughtBelief}
                  onChange={(e) => setThoughtBelief(Number(e.target.value))}
                  className="w-full h-2 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                />
                <div className="flex justify-between text-white text-sm mt-2">
                  <span>0</span>
                  <span>{thoughtBelief}</span>
                  <span>100</span>
                </div>
              </div>

              <button
                onClick={addThought}
                className="bg-white text-cyan-600 px-6 py-2 rounded-full"
              >
                Ajouter cette pensée
              </button>

              {automaticThoughts.length > 0 && (
                <div className="mt-4 space-y-2">
                  {automaticThoughts.map((t, i) => (
                    <div key={i} className="bg-white/20 p-3 rounded-lg text-white text-sm">
                      {t.text} - Croyance: {t.beliefLevel}%
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 4: Rational thoughts */}
          {step === 4 && (
            <div>
              <p className="text-white text-lg mb-4">Votre pensée contient-elle des biais ?</p>
              
              <div className="grid grid-cols-1 gap-3 mb-6 max-h-[300px] overflow-y-auto">
                {cognitiveDistortions.slice(0, 6).map((distortion) => (
                  <button
                    key={distortion.id}
                    onClick={() => toggleDistortion(distortion.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl text-left transition-colors ${
                      selectedDistortions.includes(distortion.id)
                        ? 'bg-white text-cyan-600'
                        : 'bg-gray-700 text-white'
                    }`}
                  >
                    <span className="text-2xl">{distortion.icon}</span>
                    <div>
                      <div className="font-medium">{distortion.name}</div>
                      <div className="text-sm opacity-80">{distortion.description}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-4 min-h-[150px]">
                <textarea
                  value={currentRational}
                  onChange={(e) => setCurrentRational(e.target.value)}
                  placeholder="Prenez du recul par rapport aux pensées automatiques en listant, ici, des réponses rationnelles face à l'événement ou la situation..."
                  className="w-full h-full bg-transparent text-white placeholder-white/60 outline-none resize-none text-lg"
                  rows={4}
                />
              </div>

              <p className="text-white mb-4">
                Quel est le niveau de croyance dans les pensées rationnelles ?
              </p>
              <div className="px-2 mb-4">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={rationalBelief}
                  onChange={(e) => setRationalBelief(Number(e.target.value))}
                  className="w-full h-2 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                />
                <div className="flex justify-between text-white text-sm mt-2">
                  <span>0</span>
                  <span>{rationalBelief}</span>
                  <span>100</span>
                </div>
              </div>

              <button
                onClick={addRational}
                className="bg-white text-cyan-600 px-6 py-2 rounded-full"
              >
                Ajouter cette pensée
              </button>
            </div>
          )}

          {/* Step 5: Re-evaluation */}
          {step === 5 && (
            <div>
              <p className="text-white text-xl mb-6">Rappel de l'émotion ressentie</p>
              
              <div className="grid grid-cols-4 gap-3 mb-6">
                {emotions.map((emotion, i) => {
                  const allEmotions = [...negativeEmotions, ...positiveEmotions];
                  const emotionData = allEmotions.find(e => e.name === emotion.name);
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/20 text-white"
                    >
                      <span className="text-3xl">{emotionData?.icon}</span>
                      <span className="text-sm">{emotion.name}</span>
                    </div>
                  );
                })}
              </div>

              <p className="text-white mb-4">
                Rappel de l'intensité de l'émotion initiale
              </p>
              <div className="px-2 mb-6">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={emotions[0]?.intensity || 50}
                  disabled
                  className="w-full h-2 bg-white/30 rounded-full appearance-none"
                />
                <div className="flex justify-between text-white text-sm mt-2">
                  <span>0</span>
                  <span>{emotions[0]?.intensity || 50}</span>
                  <span>100</span>
                </div>
              </div>

              <p className="text-white text-lg mb-4">
                Maintenant, quel est le niveau d'intensité de l'émotion initialement ressentie?
              </p>
              <div className="px-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={reevaluatedIntensity}
                  onChange={(e) => setReevaluatedIntensity(Number(e.target.value))}
                  className="w-full h-2 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                />
                <div className="flex justify-between text-white text-sm mt-2">
                  <span>0</span>
                  <span>{reevaluatedIntensity}</span>
                  <span>100</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="space-y-4">
          <ProgressIndicator current={step} total={5} />
          
          <button
            onClick={handleNext}
            disabled={
              (step === 1 && !situation.trim()) ||
              (step === 2 && emotions.length === 0) ||
              (step === 3 && automaticThoughts.length === 0)
            }
            className="w-full bg-white text-cyan-600 py-4 rounded-full flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 5 ? 'Enregistrer' : 'Suite'}
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
    </MobileScreen>
  );
}