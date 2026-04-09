import { Flame, Heart, Zap } from 'lucide-react';

interface ModeSelectorProps {
  selectedMode: 'roast' | 'compliment' | 'savage';
  onModeChange: (mode: 'roast' | 'compliment' | 'savage') => void;
}

export function ModeSelector({ selectedMode, onModeChange }: ModeSelectorProps) {
  const modes = [
    {
      id: 'roast' as const,
      label: 'Roast',
      icon: Flame,
      gradient: 'from-orange-500 to-red-500',
      bgActive: 'bg-gradient-to-r from-orange-500 to-red-500',
      bgInactive: 'bg-gray-200 dark:bg-gray-700',
      emoji: '🔥',
      secondaryEmoji: '😈',
    },
    {
      id: 'compliment' as const,
      label: 'Compliment',
      icon: Heart,
      gradient: 'from-pink-500 to-purple-500',
      bgActive: 'bg-gradient-to-r from-pink-500 to-purple-500',
      bgInactive: 'bg-gray-200 dark:bg-gray-700',
      emoji: '❤️',
      secondaryEmoji: '✨',
    },
    {
      id: 'savage' as const,
      label: 'Savage',
      icon: Zap,
      gradient: 'from-red-600 to-purple-600',
      bgActive: 'bg-gradient-to-r from-red-600 to-purple-600',
      bgInactive: 'bg-gray-200 dark:bg-gray-700',
      emoji: '⚡',
      secondaryEmoji: '💀',
    },
  ];

  return (
    <div className="flex gap-3 flex-wrap justify-center">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isActive = selectedMode === mode.id;
        
        return (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={`
              relative px-6 py-3 rounded-xl font-semibold
              transition-all duration-300 transform
              ${isActive 
                ? `${mode.bgActive} text-white scale-105 shadow-lg` 
                : `${mode.bgInactive} text-gray-700 dark:text-gray-300 hover:scale-105`
              }
            `}
          >
            <div className="flex items-center gap-2">
              <Icon className="w-5 h-5" />
              <span>{mode.label}</span>
              <span className="text-lg">{mode.emoji}</span>
              {isActive && <span className="text-lg animate-bounce">{mode.secondaryEmoji}</span>}
            </div>
          </button>
        );
      })}
    </div>
  );
}