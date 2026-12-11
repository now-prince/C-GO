import { motion } from 'motion/react';

interface ProgressBarProps {
  completed: number;
  total: number;
  label?: string;
  showCount?: boolean;
}

export function ProgressBar({
  completed,
  total,
  label,
  showCount = true,
}: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="w-full">
      {(label || showCount) && (
        <div className="mb-1.5 flex items-center justify-between text-xs text-[#A7B3CC]">
          <span>{label ?? 'Progress'}</span>
          {showCount && (
            <span className="font-mono text-[#F3F6FF]">
              {completed}/{total} ({percentage}%)
            </span>
          )}
        </div>
      )}
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-[#19243A]"
        role="progressbar"
        aria-valuenow={completed}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#8B9CFF] to-[#55D6BE]"
          initial={false}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
