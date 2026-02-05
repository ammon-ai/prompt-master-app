import { motion } from 'framer-motion';
import { Flame, Snowflake } from '../Icons';
import { getStreakMessage } from '../../utils/feedback';

interface StreakCardProps {
  streak: number;
  freezeTokens: number;
}

export default function StreakCard({ streak, freezeTokens }: StreakCardProps) {
  return (
    <section className="bg-gradient-to-br from-brand-orange/10 to-brand-red/10 rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className={`relative flex items-center justify-center w-14 h-14 rounded-full ${
              streak > 0
                ? 'bg-gradient-to-br from-brand-orange to-brand-red'
                : 'bg-gray-200'
            }`}
            animate={streak > 0 ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Flame
              className={`w-7 h-7 ${streak > 0 ? 'text-white' : 'text-gray-400'}`}
            />
            {streak > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -bottom-1 -right-1 bg-white text-brand-orange text-xs font-bold px-1.5 py-0.5 rounded-full shadow-sm"
              >
                {streak}
              </motion.span>
            )}
          </motion.div>
          <div>
            <h2 className="text-base font-bold text-ui-text">
              {streak} Day Streak
            </h2>
            <p className="text-xs text-ui-text-secondary">
              {getStreakMessage(streak)}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1 bg-brand-blue/10 px-2 py-1 rounded-full">
            <Snowflake className="w-3 h-3 text-brand-blue" />
            <span className="text-xs font-bold text-brand-blue">{freezeTokens}</span>
          </div>
          <span className="text-[10px] text-ui-text-secondary mt-0.5">Freezes</span>
        </div>
      </div>
    </section>
  );
}
