type CrayonTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function CrayonTitle({ eyebrow, title, description, align = 'left' }: CrayonTitleProps) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {eyebrow ? <p className="text-sm font-black text-[#31925a]">{eyebrow}</p> : null}
      <h1 className="relative mt-2 inline-block text-3xl font-black leading-tight text-slate-900 md:text-4xl">
        {title}
        <span className="absolute -bottom-1 left-0 h-3 w-full rounded-full bg-[#ffd36b]/60" />
        <span className="relative">{''}</span>
      </h1>
      {description ? <p className="mt-4 text-sm font-medium leading-6 text-slate-600">{description}</p> : null}
    </div>
  );
}
