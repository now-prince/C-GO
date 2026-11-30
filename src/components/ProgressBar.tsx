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
        <div className="mb-1.5 flex items-center justify-between text-xs text-[#9BA3AB]">
          <span>{label ?? 'Progress'}</span>
          {showCount && (
            <span className="font-mono">
              {completed}/{total} ({percentage}%)
            </span>
          )}
        </div>
      )}
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-[#1B2025]"
        role="progressbar"
        aria-valuenow={completed}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <div
          className="h-full rounded-full bg-[#B5F36A] transition-all duration-200"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
