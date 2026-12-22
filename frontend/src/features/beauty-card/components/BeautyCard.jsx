import { motion } from 'framer-motion';
import { SeasonBadge } from '../../color-analysis';
import { ShareButton } from './ShareButton';

export function BeautyCard({ season, profile, onNotify }) {
  if (!season) return null;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-3xl bg-gradient-to-br from-surface via-surface-container-low to-primary-fixed/35 border border-primary/30 shadow-lg hover:shadow-xl p-6 sm:p-8 flex flex-col gap-6 transition-shadow"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/30 pb-5">
        <div className="flex items-center gap-4">
          <img
            src={profile?.portraitUrl || '/assets/images/portraits/thao_linh_soft_autumn.jpg'}
            alt={profile?.name || 'Beauty Card Portrait'}
            className="w-16 h-16 rounded-2xl object-cover ring-2 ring-primary/30 shadow-sm"
          />
          <div>
            <span className="font-label-sm text-[10px] uppercase tracking-widest text-primary font-bold block">
              V-COLOR BEAUTY CARD
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface font-semibold">
              {profile?.name || 'Nguyễn Thảo Linh'}
            </h3>
            <div className="mt-1">
              <SeasonBadge season={season} size="sm" />
            </div>
          </div>
        </div>

        <ShareButton season={season} userName={profile?.name} onShared={onNotify} />
      </div>

      {/* Palette Swatches */}
      <div>
        <span className="font-label-sm text-[11px] uppercase tracking-wider text-outline font-semibold block mb-3">
          5 Sắc Độ Đinh Tôn Da Nhất
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {season.bestColors.map((c) => (
            <div
              key={c.hex}
              className="p-2.5 rounded-2xl bg-surface-container-lowest/85 border border-outline-variant/20 flex items-center gap-2.5"
            >
              <span
                className="w-8 h-8 rounded-full shrink-0 border border-black/10 shadow-xs"
                style={{ backgroundColor: c.hex }}
              />
              <div className="min-w-0">
                <p className="font-label-sm text-xs font-semibold text-on-surface truncate">
                  {c.name}
                </p>
                <p className="font-mono text-[10px] text-outline">{c.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Signature Recommendation Strip */}
      {season.recommendedProduct && (
        <div className="p-4 rounded-2xl bg-surface-container-lowest/80 border border-outline-variant/25 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-label-sm text-[10px] uppercase tracking-wider text-primary font-bold block">
              Mỹ phẩm đề xuất cho Beauty Card
            </span>
            <p className="font-headline-sm text-base font-semibold text-on-surface">
              {season.recommendedProduct.name} ·{' '}
              <span className="font-normal text-on-surface-variant">
                {season.recommendedProduct.category}
              </span>
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-xs font-bold">
            Độ khớp {season.recommendedProduct.matchRate}
          </span>
        </div>
      )}
    </motion.div>
  );
}
