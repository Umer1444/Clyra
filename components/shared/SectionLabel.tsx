interface SectionLabelProps {
  label: string;
}

export default function SectionLabel({ label }: SectionLabelProps) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full border border-green-100">
      {label}
    </span>
  );
}
