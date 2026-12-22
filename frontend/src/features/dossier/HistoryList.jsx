export function HistoryList({ history = [], onSelectHistory }) {
  return (
    <section className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 p-6 shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-headline-sm text-xl text-on-surface font-semibold">
          Lịch Sử Phân Tích Sắc Diện
        </h2>
        <span className="font-label-sm text-xs text-outline">{history.length} bản ghi</span>
      </div>

      {history.length === 0 ? (
        <p className="font-body-sm text-sm text-on-surface-variant py-4">
          Chưa có lịch sử quét mới. Hãy thử phân tích chân dung trong Studio AI!
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectHistory?.(item)}
              className="cursor-pointer p-3.5 rounded-2xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/20 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                {item.portraitUrl && (
                  <img
                    src={item.portraitUrl}
                    alt={item.seasonName}
                    className="w-11 h-11 rounded-xl object-cover shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className="font-label-md text-sm font-semibold text-on-surface truncate">
                    {item.seasonName}
                  </p>
                  <p className="font-body-sm text-xs text-outline truncate">
                    {item.undertone} · {item.date}
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary text-[18px]">
                chevron_right
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
