import { Home, User } from '../Icons';
import { useAppStore } from '../../store/useAppStore';

type Screen = 'home' | 'profile' | 'settings';

export default function BottomNav() {
  const { currentScreen, setScreen } = useAppStore();

  const navItems: { id: Screen; icon: typeof Home; label: string }[] = [
    { id: 'home', icon: Home, label: 'Learn' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  if (currentScreen === 'lesson' || currentScreen === 'celebration') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-ui-border safe-area-bottom">
      <div className="max-w-lg mx-auto flex justify-around">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setScreen(id)}
            className={`flex flex-col items-center py-2 px-6 ${
              currentScreen === id
                ? 'text-brand-green'
                : 'text-ui-text-secondary'
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs mt-1 font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
