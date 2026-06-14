interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  id,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p
        id={id}
        className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600"
      >
        {label}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}
