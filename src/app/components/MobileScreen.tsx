import { ReactNode } from 'react';
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router';

interface MobileScreenProps {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
  showMenu?: boolean;
  backgroundColor?: string;
  statusBarColor?: 'dark' | 'light';
}

export function MobileScreen({
  children,
  title,
  showBack = false,
  showMenu = false,
  backgroundColor = 'bg-gradient-to-b from-cyan-300 via-cyan-400 to-blue-400',
  statusBarColor = 'light',
}: MobileScreenProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl overflow-hidden relative">
        {/* Status bar */}
        <div className={`px-8 py-3 flex justify-between items-center ${statusBarColor === 'dark' ? 'text-gray-900' : 'text-white'} text-sm ${backgroundColor}`}>
          <span>20:13</span>
          <div className="flex items-center gap-1">
            <span className="text-xs">4G</span>
            <div className="w-6 h-3 border border-current rounded-sm relative">
              <div className="absolute inset-0.5 bg-current rounded-sm"></div>
            </div>
            <span className="bg-yellow-400 text-gray-900 px-1 rounded text-xs">20</span>
          </div>
        </div>

        {/* Header */}
        {(showBack || title || showMenu) && (
          <div className={`px-6 py-4 flex justify-between items-center ${backgroundColor}`}>
            {showBack ? (
              <button
                onClick={() => navigate(-1)}
                className={`${statusBarColor === 'dark' ? 'text-gray-900' : 'text-white'}`}
              >
                <ArrowLeft size={24} />
              </button>
            ) : (
              <div></div>
            )}
            {title && (
              <h1 className={`text-xl ${statusBarColor === 'dark' ? 'text-gray-900' : 'text-white'}`}>
                {title}
              </h1>
            )}
            {showMenu ? (
              <button className={`${statusBarColor === 'dark' ? 'text-gray-900' : 'text-white'}`}>
                <MoreVertical size={24} />
              </button>
            ) : (
              <div></div>
            )}
          </div>
        )}

        {/* Content */}
        <div className={`${backgroundColor} min-h-[700px] pb-8`}>
          {children}
        </div>

        {/* Home indicator */}
        <div className={`${backgroundColor} pb-4 flex justify-center`}>
          <div className="w-32 h-1 bg-black rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
