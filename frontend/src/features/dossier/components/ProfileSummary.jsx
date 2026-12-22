import { Link } from 'react-router-dom';
import { SeasonBadge } from '../../color-analysis';

export function ProfileSummary({ profile, season }) {
  return (
    <section className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-6">
      <img
        src={profile?.portraitUrl || '/assets/images/portraits/thao_linh_soft_autumn.jpg'}
        alt={profile?.name}
        className="w-28 h-36 rounded-2xl object-cover shadow-md border border-outline-variant/30 shrink-0"
      />
      <div className="flex-1 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
          <SeasonBadge season={season} />
          <span className="px-3 py-1 rounded-full bg-surface-container text-xs font-label-sm text-on-surface-variant">
            {season?.temperature}
          </span>
        </div>
        <h1 className="font-headline-lg text-2xl sm:text-3xl text-on-surface font-semibold">
          Hồ Sơ Sắc Diện: {profile?.name || 'Nguyễn Thảo Linh'}
        </h1>
        <p className="font-body-md text-on-surface-variant mt-2 leading-relaxed max-w-2xl">
          {season?.description}
        </p>
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4">
          <Link
            to="/studio"
            className="taste-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold"
          >
            <span className="material-symbols-outlined text-[16px]">auto_fix_high</span>
            <span>Quét lại Studio AI</span>
          </Link>
          <Link
            to="/cosmetics"
            className="taste-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-md text-xs uppercase tracking-wider font-semibold hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-[16px]">palette</span>
            <span>Khám phá mỹ phẩm</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
