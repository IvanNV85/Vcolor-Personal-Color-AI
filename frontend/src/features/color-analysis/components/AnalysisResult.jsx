import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SeasonBadge } from './SeasonBadge';

export function AnalysisResult({ season, portraitUrl, onReset }) {
  if (!season) return null;

  return (
    <div className="w-full rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-6 sm:p-8 text-left flex flex-col gap-6">
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
        {portraitUrl && (
          <img
            src={portraitUrl}
            alt="Chân dung đã phân tích"
            className="w-32 h-40 rounded-2xl object-cover shadow-md border border-outline-variant/30 shrink-0"
          />
        )}

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <SeasonBadge season={season} />
            <span className="px-3 py-1 rounded-full bg-surface-container text-xs font-label-sm text-on-surface-variant">
              {season.temperature}
            </span>
          </div>

          <h2 className="font-headline-md text-2xl sm:text-3xl text-on-surface font-semibold mb-2">
            {season.name}
          </h2>
          <p className="font-body-md text-on-surface-variant leading-relaxed mb-4">
            {season.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-body-sm">
            <div className="p-3 rounded-xl bg-surface-container-low">
              <span className="text-outline block mb-0.5">Skin Tone (Độ sáng)</span>
              <strong className="text-on-surface">{season.value}</strong>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low">
              <span className="text-outline block mb-0.5">Skin Undertone</span>
              <strong className="text-on-surface">{season.temperature}</strong>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low">
              <span className="text-outline block mb-0.5">Trang sức &amp; Kim loại hợp</span>
              <strong className="text-on-surface">{season.bestMetal}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Best & Caution Colors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-outline-variant/20">
        <div>
          <span className="font-label-sm text-[11px] uppercase tracking-wider text-primary font-semibold block mb-2.5">
            Bảng Màu Tôn Da Nhất
          </span>
          <div className="flex flex-wrap gap-2">
            {season.bestColors.map((c, idx) => (
              <motion.div
                key={c.hex}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: idx * 0.06 }}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/30"
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="font-body-sm text-xs text-on-surface">{c.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <span className="font-label-sm text-[11px] uppercase tracking-wider text-outline font-semibold block mb-2.5">
            Nên Hạn Chế
          </span>
          <div className="flex flex-wrap gap-2">
            {season.cautionColors.map((c) => (
              <div
                key={c.hex}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/30 opacity-85"
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/10"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="font-body-sm text-xs text-on-surface-variant">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant/20">
        <Link
          to="/dossier"
          className="taste-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold shadow-md hover:bg-primary/90"
        >
          <span className="material-symbols-outlined text-[18px]">assignment_turned_in</span>
          <span>Xem Hồ Sơ &amp; Beauty Card</span>
        </Link>
        <Link
          to="/cosmetics"
          className="taste-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-label-md text-xs uppercase tracking-wider font-semibold hover:bg-primary hover:text-on-primary"
        >
          <span className="material-symbols-outlined text-[18px]">palette</span>
          <span>Xem Mỹ Phẩm Gợi Ý</span>
        </Link>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="px-5 py-3 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-xs font-semibold transition-colors"
          >
            Phân tích ảnh khác
          </button>
        )}
      </div>

      <p className="font-body-sm text-[11px] text-outline leading-relaxed">
        Lưu ý: Kết quả phân tích mang tính tham khảo cho mỹ phẩm và phong cách cá nhân (chịu ảnh
        hưởng bởi điều kiện ánh sáng ảnh gốc), không phải công cụ chẩn đoán y khoa. Ảnh chân dung đã
        được xóa tự động sau khi hoàn tất phân tích.
      </p>
    </div>
  );
}
