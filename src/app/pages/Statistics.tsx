import { useEffect, useState } from 'react';
import { MobileScreen } from '../components/MobileScreen';
import { storage } from '../utils/storage';
import { Event } from '../types';
import { Zap, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Statistics() {
  const [events, setEvents] = useState<Event[]>([]);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('year');

  useEffect(() => {
    const allEvents = storage.getEvents();
    setEvents(allEvents);
  }, []);

  // Count events
  const totalEvents = events.length;
  const archivedEvents = events.filter(e => e.archived).length;

  // Count emotions
  const emotionCounts: Record<string, number> = {};
  events.forEach(event => {
    event.emotions.forEach(emotion => {
      emotionCounts[emotion.name] = (emotionCounts[emotion.name] || 0) + 1;
    });
  });

  const topEmotions = Object.entries(emotionCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 4);

  const pieData = topEmotions.map(([name, value]) => ({ name, value }));
  const COLORS = ['#67e8f9', '#60a5fa', '#818cf8', '#a78bfa'];

  // Events over time
  const getTimeData = () => {
    const now = new Date();
    const data: { date: string; count: number }[] = [];

    if (timeRange === 'year') {
      // Last 12 months
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthEvents = events.filter(e => {
          const eventDate = new Date(e.date);
          return eventDate.getMonth() === date.getMonth() && 
                 eventDate.getFullYear() === date.getFullYear();
        }).length;
        
        data.push({
          date: date.toLocaleDateString('fr-FR', { month: 'short' }),
          count: monthEvents,
        });
      }
    }

    return data;
  };

  const timeData = getTimeData();

  return (
    <MobileScreen
      showBack
      title="Mes statistiques"
      backgroundColor="bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-400"
      statusBarColor="light"
    >
      <div className="px-6 py-6 min-h-[700px] bg-gray-50">
        {/* Summary card */}
        <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl p-6 text-white mb-6 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <Zap className="w-12 h-12" />
            <div>
              <div className="text-4xl mb-1">{totalEvents}</div>
              <div className="text-lg opacity-90">Événements</div>
            </div>
          </div>
          <div className="text-lg opacity-90">
            {archivedEvents} Événement archivé
          </div>
        </div>

        {/* Time range selector */}
        <div className="flex gap-2 mb-6 bg-white rounded-2xl p-1.5 shadow-sm">
          <button
            onClick={() => setTimeRange('week')}
            className={`flex-1 py-2 rounded-xl transition-colors ${
              timeRange === 'week' 
                ? 'bg-cyan-500 text-white' 
                : 'text-gray-600'
            }`}
          >
            Semaine
          </button>
          <button
            onClick={() => setTimeRange('month')}
            className={`flex-1 py-2 rounded-xl transition-colors ${
              timeRange === 'month' 
                ? 'bg-cyan-500 text-white' 
                : 'text-gray-600'
            }`}
          >
            Mois
          </button>
          <button
            onClick={() => setTimeRange('year')}
            className={`flex-1 py-2 rounded-xl transition-colors ${
              timeRange === 'year' 
                ? 'bg-cyan-500 text-white' 
                : 'text-gray-600'
            }`}
          >
            Année
          </button>
        </div>

        {/* Events over time chart */}
        <div className="bg-white rounded-3xl p-6 mb-6 shadow-sm">
          <div className="flex items-center gap-2 text-cyan-600 mb-4">
            <TrendingUp size={20} />
            <h3 className="text-lg">Les événements recensés dans le temps</h3>
          </div>
          
          {events.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  stroke="#d1d5db"
                />
                <YAxis 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  stroke="#d1d5db"
                />
                <Bar dataKey="count" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-10 text-gray-400">
              Aucune donnée disponible
            </div>
          )}
        </div>

        {/* Top emotions */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-cyan-600 text-lg mb-4">
            Les émotions recensées les plus ressenties
          </h3>
          
          {topEmotions.length > 0 ? (
            <>
              <div className="flex justify-center mb-6">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-3">
                {topEmotions.map(([name, count], index) => (
                  <div key={name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <span className="text-gray-700">{name}</span>
                    </div>
                    <span className="text-cyan-600">{count}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-10 text-gray-400">
              Aucune émotion enregistrée
            </div>
          )}
        </div>
      </div>
    </MobileScreen>
  );
}
