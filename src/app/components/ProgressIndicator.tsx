interface ProgressIndicatorProps {
  current: number;
  total: number;
  color?: string;
}

export function ProgressIndicator({ current, total, color = 'bg-white' }: ProgressIndicatorProps) {
  return (
    <div className="flex gap-2 justify-center">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`h-1.5 rounded-full transition-all ${
            index === current - 1
              ? `${color} w-8`
              : index < current - 1
              ? `${color} w-4 opacity-60`
              : `${color} w-4 opacity-30`
          }`}
        />
      ))}
    </div>
  );
}
