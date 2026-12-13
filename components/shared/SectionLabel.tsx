interface SectionLabelProps {
  label: string;
}

export default function SectionLabel({ label }: SectionLabelProps) {
  return (
    <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]">
      {label}
    </span>
  );
}
