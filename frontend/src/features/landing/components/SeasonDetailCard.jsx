import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SeasonBadge } from '../../color-analysis';

export function SeasonDetailCard({ season }) {
  if (!season) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={season.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-lg p-6 sm:p-7 flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-center gap-2">
          <SeasonBadge season={season} />
          <span className="px-3 py-1 rounded-full bg-surface-container text-xs font-label-sm text-on-surface-variant">
            {season.temperature}
          </span>
        </div>

        <div>
          <h3 className="font-headline-md text-2xl text-on-surface font-semibold mb-1.5">
            {season.name}
          </h3>
          <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
            {season.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-body-sm">
          <div className="p-3 rounded-xl bg-surface-container-low">
            <span className="text-outline block">Skin Tone &amp; Tương phản</span>
            <strong className="text-on-surface">
              {season.value} · {season.chroma}
            </strong>
          </div>
          <div className="p-3 rounded-xl bg-surface-container-low">
            <span className="text-outline block">Trang sức hợp nhất</span>
            <strong className="text-on-surface">{season.bestMetal}</strong>
          </div>
        </div>

        <div>
          <span className="font-label-sm text-[11px] uppercase tracking-wider text-primary font-semibold block mb-2">
            5 Màu Sắc Tôn Da Nhất
          </span>
          <div className="flex flex-wrap gap-2">
            {season.bestColors.map((c) => (
              <div
                key={c.hex}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant/30"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="font-body-sm text-xs text-on-surface">{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-primary-fixed/30 border border-primary/25 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-label-sm text-[10px] uppercase tracking-wider text-primary font-bold block">
              Gợi ý mỹ phẩm
            </span>
            <p className="font-headline-sm text-sm font-semibold text-on-surface">
              {season.recommendedProduct.name}
            </p>
            <p className="font-body-sm text-xs text-on-surface-variant">
              {season.recommendedProduct.category} · Khớp {season.recommendedProduct.matchRate}
            </p>
          </div>
          <Link
            to="/studio"
            className="taste-btn px-4 py-2 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold shrink-0"
          >
            Thử ngay
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
