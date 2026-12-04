interface ConsultationCardProps {
  title: string;
  description: string;
  duration: string;
  price: number;
  selected: boolean;
  onClick: () => void;
}

export function ConsultationCard({
  title,
  description,
  duration,
  price,
  selected,
  onClick,
}: ConsultationCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-3xl border-2 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        selected
          ? "border-yellow-400 bg-yellow-50 shadow-lg"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">
            {title}
          </h3>

          <p className="mt-2 text-slate-600">
            {description}
          </p>
        </div>

        {selected && (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 font-bold">
            ✓
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <span className="text-sm text-slate-500">
          {duration}
        </span>

        <span className="text-2xl font-bold text-slate-900">
          ₹{price.toLocaleString("en-IN")}
        </span>
      </div>
    </button>
  );
}
