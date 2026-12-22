const FAMILY_COLORS = {
  spring: 'bg-[#FFF0E6] text-[#B85B35] border-[#F8B195]',
  summer: 'bg-[#F3EEF8] text-[#6E568C] border-[#B39DDB]',
  autumn: 'bg-[#F7EFE6] text-[#775A19] border-[#D48C46]',
  winter: 'bg-[#EEF2F7] text-[#1E3A8A] border-[#93C5FD]',
};

export function SeasonBadge({ season, size = 'md', className = '' }) {
  if (!season) return null;
  const style = FAMILY_COLORS[season.family] || FAMILY_COLORS.autumn;
  const sizeClass =
    size === 'sm' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3.5 py-1 text-[12px]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-label-md font-semibold ${style} ${sizeClass} ${className}`}
    >
      <span className="w-2 h-2 rounded-full bg-current opacity-80" />
      <span>{season.name}</span>
    </span>
  );
}
