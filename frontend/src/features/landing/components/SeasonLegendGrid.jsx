import { SEASONS_DATA, SEASON_FAMILIES } from '../../color-analysis';

export function SeasonLegendGrid({ selectedId, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
      {SEASON_FAMILIES.map((family) => (
        <div
          key={family.id}
          className="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-3.5 shadow-2xs flex flex-col gap-2"
        >
          <div className="flex items-center gap-1.5 font-headline-sm text-sm font-semibold text-on-surface pb-1.5 border-b border-outline-variant/20">
            <span>{family.icon}</span>
            <span>{family.label}</span>
          </div>

          <div className="flex flex-col gap-1">
            {family.keys.map((key) => {
              const s = SEASONS_DATA[key];
              const isActive = key === selectedId;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelect?.(key)}
                  className={`w-full px-2 py-1 rounded-lg text-left text-xs flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'bg-primary text-on-primary font-semibold shadow-2xs'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full shrink-0 border border-black/10"
                    style={{ backgroundColor: s.wheelColor }}
                  />
                  <span className="truncate">{s.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
