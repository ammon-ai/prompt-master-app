import { Zap, Trophy } from '../Icons';
import { useAppStore } from '../../store/useAppStore';

export default function Header() {
  const { totalXp, currentLevel } = useAppStore();

  return (
    <header className="bg-white border-b border-ui-border sticky top-0 z-10">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-brand-purple" />
          <span className="font-bold text-lg text-ui-text">Prompt Master</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Trophy className="w-4 h-4 text-brand-yellow" />
            <span className="font-semibold text-sm text-ui-text">{totalXp}</span>
          </div>
          <div className="px-2 py-1 bg-brand-purple/10 rounded-full">
            <span className="text-xs font-bold text-brand-purple">
              Lv.{currentLevel}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
