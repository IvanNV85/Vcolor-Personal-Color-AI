import { useState } from 'react';
import { SEASONS_DATA } from '../../color-analysis';
import { SeasonWheel } from './SeasonWheel';
import { SeasonLegendGrid } from './SeasonLegendGrid';
import { SeasonDetailCard } from './SeasonDetailCard';

const AXIS_PILLS = ['Ấm ↔ Lạnh', 'Sáng ↔ Trầm', 'Trong ↔ Dịu'];

export function HowItWorks() {
  const [selectedId, setSelectedId] = useState('soft-autumn');
  const activeSeason = SEASONS_DATA[selectedId] || SEASONS_DATA['soft-autumn'];

  return (
    <section
      id="seasonsSection"
      className="w-full px-6 lg:px-12 py-20 bg-surface-container-low/60 border-y border-outline-variant/20"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header + 3 Axis Pills */}
        <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3">
          <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold">
            Hệ Thống 16 Tiểu Hệ Sắc Ký
          </span>
          <h2 className="font-headline-lg text-3xl lg:text-4xl text-on-surface">
            Vòng Tròn 16 Seasons
          </h2>
          <p className="font-body-md text-on-surface-variant">
            4 mùa × 4 biến thể = 16 nhóm màu cá nhân hóa — chi tiết hơn hệ 4 mùa, hợp sắc da người
            Việt.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {AXIS_PILLS.map((axis) => (
              <span
                key={axis}
                className="px-3.5 py-1 rounded-full bg-primary-fixed/45 text-on-primary-fixed border border-primary/20 font-label-sm text-xs font-semibold"
              >
                {axis}
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Wheel + Legend & Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <SeasonWheel selectedId={selectedId} onSelect={setSelectedId} />
            <p className="font-body-sm text-xs text-outline text-center">
              Bấm trực tiếp vào từng ô màu trên bánh xe hoặc chọn biến thể bên cạnh
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <SeasonLegendGrid selectedId={selectedId} onSelect={setSelectedId} />
            <SeasonDetailCard season={activeSeason} />
          </div>
        </div>
      </div>
    </section>
  );
}
