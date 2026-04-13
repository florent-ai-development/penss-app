import { MobileScreen } from '../components/MobileScreen';
import { storage } from '../utils/storage';
import { useNavigate } from 'react-router';
import { Zap, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Event } from '../types';

export default function EventList() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const allEvents = storage.getEvents().filter(e => !e.archived);
    setEvents(allEvents);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} - ${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <MobileScreen
      showBack
      title="Mes événements"
      backgroundColor="bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-400"
    >
      <div className="px-6 py-6 min-h-[700px]">
        {events.length === 0 ? (
          <div className="text-center py-20">
            <Zap className="w-16 h-16 text-white/50 mx-auto mb-4" />
            <p className="text-white text-lg">Aucun événement enregistré</p>
            <button
              onClick={() => navigate('/new-event')}
              className="mt-6 bg-white text-cyan-600 px-6 py-3 rounded-full"
            >
              Créer un événement
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {events.map((event) => (
              <button
                key={event.id}
                onClick={() => navigate(`/events/${event.id}`)}
                className="w-full bg-white/90 backdrop-blur-sm rounded-2xl p-5 text-left hover:bg-white transition-colors"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-cyan-600 text-sm mb-2">
                      <Calendar size={14} />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <p className="text-gray-800 line-clamp-2">{event.situation}</p>
                  </div>
                </div>
                
                {event.emotions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {event.emotions.map((emotion, i) => (
                      <span
                        key={i}
                        className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm"
                      >
                        {emotion.name}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </MobileScreen>
  );
}
