type PlaceholderImageProps = {
  label: string;
  compact?: boolean;
};

export function PlaceholderImage({ label, compact = false }: PlaceholderImageProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-md border border-dashed border-[#b9ddc1] bg-[#f1fbf3] text-center text-xs font-bold text-[#31925a] ${
        compact ? 'h-20' : 'h-48'
      }`}
    >
      {label}
    </div>
  );
}
