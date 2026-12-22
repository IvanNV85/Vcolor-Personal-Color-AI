export function ShadeSwatch({ hex, name, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'w-5 h-5' : 'w-7 h-7';
  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`${sizeClass} rounded-full border border-black/10 shadow-xs shrink-0`}
        style={{ backgroundColor: hex }}
        title={name}
      />
      {name && <span className="font-body-sm text-xs text-on-surface-variant">{name}</span>}
    </div>
  );
}
