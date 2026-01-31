interface ProgressBarProps {
  progress: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export default function ProgressBar({
  progress,
  size = 'md',
  showLabel = false,
  className = '',
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-sm mb-1">
          <span className="text-neutral-600">Progress</span>
          <span className="font-semibold text-primary">{clampedProgress.toFixed(0)}%</span>
        </div>
      )}
      <div className={`bg-neutral-200 rounded-full overflow-hidden ${sizes[size]}`}>
        <div
          className="bg-gradient-to-r from-primary to-primary-400 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
}
