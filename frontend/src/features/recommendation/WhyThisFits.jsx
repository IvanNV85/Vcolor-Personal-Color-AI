export function WhyThisFits({ reason, matchRate }) {
  return (
    <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 text-left">
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="font-label-sm text-[10px] uppercase tracking-wider text-primary font-bold flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
          Vì sao hợp với bạn
        </span>
        {matchRate && (
          <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-[10px] font-bold">
            Khớp {matchRate}%
          </span>
        )}
      </div>
      <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">{reason}</p>
    </div>
  );
}
