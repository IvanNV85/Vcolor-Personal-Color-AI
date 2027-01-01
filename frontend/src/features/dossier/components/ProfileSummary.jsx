import { SeasonBadge } from '../../color-analysis';

export function ProfileSummary({ profile, season }) {
  return (
    <section className="h-full rounded-3xl bg-surface-container-lowest border border-outline-variant/25 p-6 sm:p-7 shadow-sm flex flex-col gap-5">
      <div className="flex items-start gap-4">
        <img
          src={profile?.portraitUrl || '/assets/images/portraits/thao_linh_soft_autumn.jpg'}
          alt={profile?.name || 'Chân dung sắc diện'}
          className="w-24 h-28 rounded-2xl object-cover border border-outline-variant/30 shadow-sm shrink-0"
        />
        <div className="min-w-0 flex-1 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <SeasonBadge season={season} />
          </div>
          <h2 className="font-headline-md text-xl sm:text-2xl text-on-surface font-semibold leading-snug">
            {profile?.name || 'Khách hàng V-color'}
          </h2>
          <span className="inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant/30 text-[11px] font-sans font-medium text-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {season?.temperature}
          </span>
        </div>
      </div>

      <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
        {season?.description}
      </p>

      <div className="mt-auto pt-4 border-t border-outline-variant/20 grid grid-cols-2 gap-3 text-left">
        <div className="rounded-xl bg-surface-container-low/80 px-3 py-2.5">
          <span className="block font-sans text-[11px] text-on-surface-variant">Độ tương phản</span>
          <span className="font-sans text-xs font-semibold text-on-surface">
            {season?.contrast || 'Trung bình hài hòa'}
          </span>
        </div>
        <div className="rounded-xl bg-surface-container-low/80 px-3 py-2.5">
          <span className="block font-sans text-[11px] text-on-surface-variant">Trang sức hợp</span>
          <span className="font-sans text-xs font-semibold text-on-surface truncate block">
            {season?.jewelry || 'Vàng 18K · Champagne'}
          </span>
        </div>
      </div>
    </section>
  );
}
