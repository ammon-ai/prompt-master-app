import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0-100
  variant?: 'default' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
}

const variantColors = {
  default: 'from-brand-green to-brand-green-dark',
  success: 'from-brand-green to-brand-green-dark',
  warning: 'from-brand-orange to-brand-yellow',
};

const sizes = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

export default function ProgressBar({
  value,
  variant = 'default',
  size = 'md',
  showLabel = false,
  animated = true,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-xs text-ui-text-secondary">Progress</span>
          <span className="text-xs font-medium text-ui-text">{clampedValue}%</span>
        </div>
      )}
      <div className={`w-full bg-ui-bg-secondary rounded-full overflow-hidden ${sizes[size]}`}>
        <motion.div
          className={`h-full bg-gradient-to-r ${variantColors[variant]} rounded-full`}
          initial={animated ? { width: 0 } : { width: `${clampedValue}%` }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
