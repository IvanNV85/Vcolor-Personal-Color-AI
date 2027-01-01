const AUTUMN_SWATCHES = ['#C95B3C', '#D99343', '#6F5A3E', '#C7AF7A', '#8D584B'];

const COSMETIC_SAMPLES = [
  { name: 'YSL The Slim #1966', shade: 'Đỏ Gạch Ấm', match: '99%', color: '#B3432E', active: true },
  { name: '3CE Velvet Lip Tint', shade: 'Taupe Đỏ Nâu', match: '96%', color: '#8F3C2F', active: false },
  { name: 'NARS Blush Orgasm', shade: 'Hồng Đào Nhũ', match: '94%', color: '#E2857E', active: false },
];

export function ProcessStepPreview({ step }) {
  if (step === '01') {
    return (
      <div className="relative h-[210px] w-full rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_20%_15%,#F9DFC6_0%,#F2E4D6_45%,#E8D4C2_100%)]">
        <div className="absolute top-5 left-5 right-[-16px] bottom-[-14px] rounded-tl-xl bg-surface-container-lowest border border-outline-variant/25 shadow-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between pr-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-sans text-[12px] font-semibold text-on-surface">
                Skin Lens AI
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-sans text-[11px] font-medium">
              Hoàn tất 100%
            </span>
          </div>

          <div className="h-1.5 w-[calc(100%-24px)] rounded-full bg-surface-container overflow-hidden">
            <div className="h-full w-full rounded-full bg-primary" />
          </div>

          <div className="grid grid-cols-2 gap-2 pr-6 pt-1">
            <div className="rounded-lg bg-surface-container-low px-2.5 py-2">
              <span className="block font-sans text-[11px] text-on-surface-variant">Undertone</span>
              <span className="font-sans text-[12px] font-semibold text-on-surface">Warm Neutral</span>
            </div>
            <div className="rounded-lg bg-surface-container-low px-2.5 py-2">
              <span className="block font-sans text-[11px] text-on-surface-variant">Tương phản</span>
              <span className="font-sans text-[12px] font-semibold text-on-surface">Trung bình ấm</span>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#E8D4C2]/90 to-transparent" />
      </div>
    );
  }

  if (step === '02') {
    return (
      <div className="relative h-[210px] w-full rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_80%_15%,#F5D8D9_0%,#F3E7E3_48%,#E6D5CF_100%)]">
        <div className="absolute top-5 left-5 right-5 bottom-[-16px] rounded-t-xl bg-surface-container-lowest border border-outline-variant/25 shadow-md p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="block font-sans text-[11px] uppercase tracking-wider text-primary font-semibold">
                Beauty Card
              </span>
              <span className="font-headline-sm text-[15px] font-semibold text-on-surface">
                Thu Dịu Nhẹ (Soft Autumn)
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-sans text-[11px] font-medium">
              Vàng 18K
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            {AUTUMN_SWATCHES.map((hex) => (
              <span
                key={hex}
                className="w-7 h-7 rounded-full border border-white/80 shadow-xs"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg bg-surface-container-low px-3 py-2 text-[12px] font-sans">
            <span className="text-on-surface-variant">Nhóm màu hợp nhất</span>
            <span className="font-semibold text-on-surface">Đất nung · Hổ phách</span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#E6D5CF]/90 to-transparent" />
      </div>
    );
  }

  return (
    <div className="relative h-[210px] w-full rounded-2xl overflow-hidden bg-[radial-gradient(circle_at_30%_15%,#F3E1BF_0%,#F4EBE0_50%,#E6DAC9_100%)]">
      <div className="absolute top-5 left-5 right-[-14px] bottom-[-14px] rounded-tl-xl bg-surface-container-lowest border border-outline-variant/25 shadow-md p-3.5 flex flex-col gap-2">
        {COSMETIC_SAMPLES.map((item) => (
          <div
            key={item.name}
            className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 pr-6 ${
              item.active ? 'bg-primary-fixed/45' : 'bg-surface-container-low/75'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-5 h-5 rounded-full shrink-0 border border-white/80 shadow-2xs"
                style={{ backgroundColor: item.color }}
              />
              <div className="min-w-0">
                <p className="font-sans text-[12px] font-semibold text-on-surface truncate">
                  {item.name}
                </p>
                <p className="font-sans text-[11px] text-on-surface-variant truncate">{item.shade}</p>
              </div>
            </div>
            <span
              className={`font-sans text-[11px] font-semibold shrink-0 ${
                item.active ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {item.match}
            </span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#E6DAC9]/90 to-transparent" />
    </div>
  );
}
