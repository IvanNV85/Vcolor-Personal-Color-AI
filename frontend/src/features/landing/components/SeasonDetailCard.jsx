import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export function SeasonDetailCard({ season }) {
  if (!season) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={season.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm p-5 sm:p-6 flex flex-col gap-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-headline-md text-xl text-on-surface font-semibold">
            {season.name}
          </h3>
          <span className="px-3 py-1 rounded-full bg-surface-container text-[11px] font-sans font-medium text-on-surface-variant">
            {season.temperature}
          </span>
        </div>

        <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed line-clamp-2">
          {season.description}
        </p>

        <div className="pt-2 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-label="5 màu đại diện">
            {season.bestColors.map((c) => (
              <span
                key={c.hex}
                title={c.name}
                className="w-6 h-6 rounded-full border border-black/10 shadow-2xs"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          <Link
            to="/studio"
            className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-primary hover:underline"
          >
            <span>Phân tích màu của bạn</span>
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
