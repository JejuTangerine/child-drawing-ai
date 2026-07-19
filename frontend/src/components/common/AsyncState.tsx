type AsyncStateProps = {
  title: string;
  description?: string;
};

export function LoadingState({ title, description }: AsyncStateProps) {
  return (
    <div className="rounded-lg border border-[#dce9dc] bg-white p-6 text-center shadow-sm">
      <p className="text-sm font-bold text-[#31925a]">{title}</p>
      {description ? <p className="mt-2 text-sm text-slate-500">{description}</p> : null}
    </div>
  );
}

export function EmptyState({ title, description }: AsyncStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-[#d6d9cf] bg-white p-6 text-center">
      <p className="text-sm font-bold text-slate-700">{title}</p>
      {description ? <p className="mt-2 text-sm text-slate-500">{description}</p> : null}
    </div>
  );
}

export function ErrorState({ title, description }: AsyncStateProps) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
      <p className="text-sm font-bold text-red-700">{title}</p>
      {description ? <p className="mt-2 text-sm text-red-600">{description}</p> : null}
    </div>
  );
}
