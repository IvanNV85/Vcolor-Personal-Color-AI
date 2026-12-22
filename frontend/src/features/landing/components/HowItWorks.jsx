import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SEASONS_DATA, SeasonBadge } from '../../color-analysis';

const SEASON_KEYS = Object.keys(SEASONS_DATA);

export function HowItWorks() {
  const [selectedId, setSelectedId] = useState('soft-autumn');
  const activeSeason = SEASONS_DATA[selectedId] || SEASONS_DATA['soft-autumn'];

  return (
    <section
      id="seasonsSection"
      className="w-full px-6 lg:px-12 py-20 bg-surface-container-low/60 border-y border-outline-variant/20"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block mb-2">
            Hệ Thống 12 Tiểu Hệ Sắc Ký
          </span>
          <h2 className="font-headline-lg text-3xl lg:text-4xl text-on-surface mb-3">
            Khám Phá Bánh Xe 12 Mùa Cá Nhân
          </h2>
          <p className="font-body-md text-on-surface-variant">
            Chọn một tiểu hệ bên dưới để xem ngay bảng màu tôn da, trang sức hợp và thỏi son đề
            xuất chuẩn xác.
          </p>
        </div>

        {/* 12 Sub-season Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SEASON_KEYS.map((id) => {
            const s = SEASONS_DATA[id];
            const isActive = id === selectedId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                className={`px-4 py-2 rounded-full font-label-md text-xs transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-primary text-on-primary border-primary font-semibold shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-primary/50'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/10"
                  style={{ backgroundColor: s.bestColors[0]?.hex }}
                />
                <span>{s.name.split(' (')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Season Details Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <SeasonBadge season={activeSeason} />
              <span className="px-3 py-1 rounded-full bg-surface-container text-xs font-label-sm text-on-surface-variant">
                {activeSeason.temperature}
              </span>
            </div>

            <h3 className="font-headline-md text-2xl sm:text-3xl text-on-surface font-semibold">
              {activeSeason.name}
            </h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              {activeSeason.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-body-sm">
              <div className="p-3 rounded-xl bg-surface-container-low">
                <span className="text-outline block">Sắc độ &amp; Tương phản</span>
                <strong className="text-on-surface">
                  {activeSeason.value} · {activeSeason.chroma}
                </strong>
              </div>
              <div className="p-3 rounded-xl bg-surface-container-low">
                <span className="text-outline block">Trang sức hợp nhất</span>
                <strong className="text-on-surface">{activeSeason.bestMetal}</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <span className="font-label-sm text-[11px] uppercase tracking-wider text-primary font-semibold block mb-2.5">
                5 Màu Sắc Tôn Da Nhất
              </span>
              <div className="flex flex-wrap gap-2">
                {activeSeason.bestColors.map((c) => (
                  <div
                    key={c.hex}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/30"
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="font-body-sm text-xs text-on-surface">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-primary-fixed/30 border border-primary/25 flex items-center justify-between gap-3">
              <div>
                <span className="font-label-sm text-[10px] uppercase tracking-wider text-primary font-bold block">
                  Gợi ý mỹ phẩm
                </span>
                <p className="font-headline-sm text-sm font-semibold text-on-surface">
                  {activeSeason.recommendedProduct.name}
                </p>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  {activeSeason.recommendedProduct.category} · Khớp{' '}
                  {activeSeason.recommendedProduct.matchRate}
                </p>
              </div>
              <Link
                to="/studio"
                className="taste-btn px-4 py-2 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold shrink-0"
              >
                Thử ngay
              </Link>
            </div>
          </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
