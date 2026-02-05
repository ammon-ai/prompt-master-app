import { motion } from 'framer-motion';
import type { Badge } from '../../types';

interface BadgeDisplayProps {
  badges: Badge[];
  showAll?: boolean;
}

export default function BadgeDisplay({ badges, showAll = false }: BadgeDisplayProps) {
  const displayBadges = showAll ? badges : badges.filter((b) => b.earned);

  if (displayBadges.length === 0) {
    return (
      <p className="text-sm text-ui-text-secondary text-center py-4">
        Complete lessons to earn badges!
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {displayBadges.map((badge, index) => (
        <motion.div
          key={badge.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className={`flex flex-col items-center p-3 rounded-xl ${
            badge.earned
              ? 'bg-brand-yellow/10'
              : 'bg-ui-bg-secondary opacity-50'
          }`}
        >
          <span className="text-2xl mb-1">{badge.icon}</span>
          <span className="text-xs font-medium text-ui-text">{badge.name}</span>
          {!badge.earned && (
            <span className="text-[10px] text-ui-text-secondary mt-0.5">
              {badge.requirement}
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}
