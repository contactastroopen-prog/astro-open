interface ProgressBarProps {
  step: number;
  totalSteps: number;
}

export function ProgressBar({
  step,
  totalSteps,
}: ProgressBarProps) {
  const progress = (step / totalSteps) * 100;

  return (
    <div className="mb-12">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
          Step {step} of {totalSteps}
        </p>

        <p className="text-sm font-medium text-slate-600">
          {Math.round(progress)}%
        </p>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-yellow-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
