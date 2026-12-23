import { SEASONS_DATA, WHEEL_SEASON_ORDER } from '../../color-analysis';

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function createDonutSlice(cx, cy, rIn, rOut, startAngle, endAngle) {
  const p1 = polarToCartesian(cx, cy, rOut, startAngle);
  const p2 = polarToCartesian(cx, cy, rOut, endAngle);
  const p3 = polarToCartesian(cx, cy, rIn, endAngle);
  const p4 = polarToCartesian(cx, cy, rIn, startAngle);
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOut} ${rOut} 0 0 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rIn} ${rIn} 0 0 0 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

const QUADRANT_LABELS = [
  { text: '🌸 XUÂN', className: 'top-1 right-2 sm:right-4' },
  { text: '☀️ HẠ', className: 'bottom-1 right-2 sm:right-4' },
  { text: '🍂 THU', className: 'bottom-1 left-2 sm:left-4' },
  { text: '❄️ ĐÔNG', className: 'top-1 left-2 sm:left-4' },
];

export function SeasonWheel({ selectedId, onSelect }) {
  const activeSeason = SEASONS_DATA[selectedId] || SEASONS_DATA['soft-autumn'];
  const step = 360 / WHEEL_SEASON_ORDER.length;

  return (
    <div className="relative w-full max-w-[360px] mx-auto aspect-square flex items-center justify-center select-none">
      {QUADRANT_LABELS.map((q) => (
        <span
          key={q.text}
          className={`absolute ${q.className} font-label-md text-xs font-bold tracking-wider text-on-surface bg-surface-container-lowest/90 px-2.5 py-1 rounded-full border border-outline-variant/30 shadow-2xs z-10`}
        >
          {q.text}
        </span>
      ))}

      <svg viewBox="0 0 360 360" className="w-full h-full drop-shadow-md">
        {WHEEL_SEASON_ORDER.map((id, idx) => {
          const season = SEASONS_DATA[id];
          const isActive = id === selectedId;
          const start = -90 + idx * step;
          const end = start + step;
          const rOut = isActive ? 158 : 148;
          const path = createDonutSlice(180, 180, 74, rOut, start, end);

          return (
            <path
              key={id}
              d={path}
              fill={season.wheelColor}
              stroke="#FBF9F5"
              strokeWidth={isActive ? 3 : 2}
              onClick={() => onSelect?.(id)}
              className={`wheel-segment transition-all duration-200 ${
                isActive ? 'active-segment' : 'opacity-90 hover:opacity-100'
              }`}
            >
              <title>{season.name}</title>
            </path>
          );
        })}

        {/* Center Hub */}
        <circle cx="180" cy="180" r="68" fill="#FFFFFF" stroke="#E4E2DE" strokeWidth="2" />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-10">
        <span className="font-headline-lg text-4xl font-bold text-primary leading-none">16</span>
        <span className="font-label-sm text-[10px] tracking-[0.22em] text-outline uppercase font-semibold mt-1">
          SEASONS
        </span>
        <span className="font-body-sm text-[11px] font-semibold text-on-surface mt-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-low">
          {activeSeason.shortName}
        </span>
      </div>
    </div>
  );
}
