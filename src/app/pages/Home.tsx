import { MobileScreen } from '../components/MobileScreen';
import { useNavigate } from 'react-router';
import { Zap, Archive, Activity, BarChart3 } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: <Zap className="w-8 h-8" />,
      label: 'Mes événements',
      path: '/events',
      bg: 'bg-gradient-to-br from-blue-400 to-blue-500',
    },
    {
      icon: <Archive className="w-8 h-8" />,
      label: 'Mes événements archivés',
      path: '/archived',
      bg: 'bg-gradient-to-br from-blue-400 to-blue-500',
    },
    {
      icon: <Activity className="w-8 h-8" />,
      label: 'Évaluation du stress',
      path: '/stress',
      bg: 'bg-gradient-to-br from-blue-400 to-blue-500',
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      label: 'Mes statistiques',
      path: '/statistics',
      bg: 'bg-gradient-to-br from-blue-400 to-blue-500',
    },
  ];

  return (
    <MobileScreen backgroundColor="bg-gray-50">
      <div className="px-6 py-8 bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-400 min-h-[700px]">
        {/* Logo area */}
        <div className="flex justify-between items-start mb-12">
          <div className="w-16 h-16 bg-blue-400 rounded-2xl flex items-center justify-center shadow-lg">
            <div className="text-white text-2xl">⚙️</div>
          </div>
          <div className="w-16 h-16"></div>
          <div className="w-16 h-16 bg-cyan-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Zap className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Battery indicator */}
        <div className="absolute top-20 right-6 bg-yellow-400 text-gray-900 px-2 py-0.5 rounded text-xs">
          20
        </div>

        {/* Central button */}
        <div className="flex justify-center mb-16">
          <button
            onClick={() => navigate('/new-event')}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-200 to-blue-300 rounded-[3rem] blur-xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="relative w-48 h-48 bg-gradient-to-br from-cyan-300 to-blue-400 rounded-[3rem] flex flex-col items-center justify-center shadow-2xl transform group-hover:scale-105 transition-transform">
              <Zap className="w-16 h-16 text-white mb-2" strokeWidth={2.5} />
            </div>
          </button>
        </div>

        <p className="text-center text-white text-lg mb-12">
          Taper pour saisir un nouvel événement.
        </p>

        {/* Menu items */}
        <div className="space-y-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-4 flex items-center gap-4 hover:bg-white transition-colors group"
            >
              <div className={`w-16 h-16 ${item.bg} rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                <div className="text-white">{item.icon}</div>
              </div>
              <span className="flex-1 text-left text-blue-600 text-lg">
                {item.label}
              </span>
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </MobileScreen>
  );
}
