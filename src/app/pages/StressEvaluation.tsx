import { useState } from 'react';
import { MobileScreen } from '../components/MobileScreen';
import { CircularProgress } from '../components/CircularProgress';
import { Activity } from 'lucide-react';

export default function StressEvaluation() {
  const [stressLevel, setStressLevel] = useState(5);
  const [recordings, setRecordings] = useState<number[]>([]);

  const handleRecord = () => {
    setRecordings([...recordings, stressLevel]);
  };

  const getStressEmoji = (level: number) => {
    if (level <= 3) return '😌';
    if (level <= 6) return '😐';
    return '😰';
  };

  const getStressColor = (level: number) => {
    if (level <= 3) return 'from-blue-300 to-blue-400';
    if (level <= 6) return 'from-yellow-400 to-orange-400';
    return 'from-red-400 to-red-500';
  };

  return (
    <MobileScreen
      showBack
      title="Évaluation du stress"
      backgroundColor="bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-400"
    >
      <div className="px-6 py-6 min-h-[700px] flex flex-col">
        <div className="flex justify-center mb-8">
          <CircularProgress current={1} total={1} size={100} strokeWidth={10} />
        </div>

        <h2 className="text-white text-2xl mb-2 text-center">
          Votre niveau de stress global de la journée
        </h2>

        <p className="text-white/90 text-center mb-8">
          20 mars 2026 - 20:18
        </p>

        {/* Stress visualization */}
        <div className="flex justify-center mb-12">
          <div className={`w-48 h-48 rounded-full bg-gradient-to-br ${getStressColor(stressLevel)} flex items-center justify-center shadow-2xl`}>
            <span className="text-8xl">{getStressEmoji(stressLevel)}</span>
          </div>
        </div>

        {/* Slider */}
        <div className="flex-1">
          <p className="text-white text-lg mb-4 text-center">
            Évaluez votre niveau de stress
          </p>
          <div className="px-4">
            <input
              type="range"
              min="0"
              max="10"
              value={stressLevel}
              onChange={(e) => setStressLevel(Number(e.target.value))}
              className="w-full h-2 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg"
            />
            <div className="flex justify-between text-white text-sm mt-3">
              <span>0 - Calme</span>
              <span className="text-2xl">{stressLevel}</span>
              <span>10 - Extrême</span>
            </div>
          </div>

          {recordings.length > 0 && (
            <div className="mt-8 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <h3 className="text-white mb-3 flex items-center gap-2">
                <Activity size={18} />
                Enregistrements ({recordings.length})
              </h3>
              <div className="space-y-2">
                {recordings.map((level, i) => (
                  <div key={i} className="flex justify-between items-center text-white">
                    <span>Mesure {i + 1}</span>
                    <span className="text-lg">{level}/10</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Record button */}
        <button
          onClick={handleRecord}
          className="w-full bg-white text-cyan-600 py-4 rounded-full text-lg mt-6"
        >
          Enregistrer cette mesure
        </button>
      </div>
    </MobileScreen>
  );
}
