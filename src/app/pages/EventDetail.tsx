import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { MobileScreen } from '../components/MobileScreen';
import { storage } from '../utils/storage';
import { Event } from '../types';
import { Calendar, Trash2, Archive } from 'lucide-react';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);

  useEffect(() => {
    if (id) {
      const foundEvent = storage.getEvent(id);
      setEvent(foundEvent || null);
    }
  }, [id]);

  const handleDelete = () => {
    if (confirm('Voulez-vous vraiment supprimer cet événement ?')) {
      if (id) {
        storage.deleteEvent(id);
        navigate('/events');
      }
    }
  };

  const handleArchive = () => {
    if (event && id) {
      const updatedEvent = { ...event, archived: true };
      storage.saveEvent(updatedEvent);
      navigate('/events');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} - ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  if (!event) {
    return (
      <MobileScreen showBack title="Événement">
        <div className="px-6 py-20 text-center text-white">
          <p>Événement non trouvé</p>
        </div>
      </MobileScreen>
    );
  }

  return (
    <MobileScreen
      showBack
      title="Détail de l'événement"
      backgroundColor="bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-400"
    >
      <div className="px-6 py-6 min-h-[700px]">
        {/* Date */}
        <div className="flex items-center gap-2 text-white mb-6">
          <Calendar size={18} />
          <span>{formatDate(event.date)}</span>
        </div>

        {/* Situation */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 mb-4">
          <h3 className="text-cyan-600 mb-2">Situation</h3>
          <p className="text-gray-800">{event.situation}</p>
        </div>

        {/* Emotions */}
        {event.emotions.length > 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 mb-4">
            <h3 className="text-cyan-600 mb-3">Émotions</h3>
            <div className="space-y-2">
              {event.emotions.map((emotion, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-gray-800">{emotion.name}</span>
                  <span className="text-cyan-600">Intensité: {emotion.intensity}/100</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Automatic Thoughts */}
        {event.automaticThoughts.length > 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 mb-4">
            <h3 className="text-cyan-600 mb-3">Pensées automatiques</h3>
            <div className="space-y-3">
              {event.automaticThoughts.map((thought, i) => (
                <div key={i} className="border-l-4 border-cyan-400 pl-3">
                  <p className="text-gray-800 mb-1">{thought.text}</p>
                  <span className="text-sm text-cyan-600">Croyance: {thought.beliefLevel}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rational Thoughts */}
        {event.rationalThoughts.length > 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 mb-4">
            <h3 className="text-cyan-600 mb-3">Pensées rationnelles</h3>
            <div className="space-y-3">
              {event.rationalThoughts.map((thought, i) => (
                <div key={i} className="border-l-4 border-green-400 pl-3">
                  <p className="text-gray-800 mb-1">{thought.text}</p>
                  <span className="text-sm text-green-600">Croyance: {thought.beliefLevel}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cognitive Distortions */}
        {event.cognitiveDistortions && event.cognitiveDistortions.length > 0 && (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 mb-4">
            <h3 className="text-cyan-600 mb-3">Distorsions cognitives identifiées</h3>
            <div className="flex flex-wrap gap-2">
              {event.cognitiveDistortions.map((distortion, i) => (
                <span
                  key={i}
                  className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
                >
                  {distortion}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleArchive}
            className="flex-1 bg-white/90 text-cyan-600 py-3 rounded-full flex items-center justify-center gap-2"
          >
            <Archive size={18} />
            Archiver
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 bg-red-500 text-white py-3 rounded-full flex items-center justify-center gap-2"
          >
            <Trash2 size={18} />
            Supprimer
          </button>
        </div>
      </div>
    </MobileScreen>
  );
}
