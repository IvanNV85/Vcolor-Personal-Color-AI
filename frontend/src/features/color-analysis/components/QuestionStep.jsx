const QUESTIONS = [
  {
    key: 'skin',
    title: 'Sắc độ da dưới ánh sáng tự nhiên',
    options: [
      { value: 'warm', label: 'Ánh vàng / Mật ong ấm' },
      { value: 'cool', label: 'Ánh hồng / Trắng xanh' },
      { value: 'neutral', label: 'Trung tính cân bằng' },
    ],
  },
  {
    key: 'hair',
    title: 'Màu tóc tự nhiên',
    options: [
      { value: 'dark', label: 'Đen tuyền / Nâu đậm' },
      { value: 'soft-brown', label: 'Nâu hạt dẻ / Khói' },
      { value: 'warm-brown', label: 'Nâu ánh đồng / Vàng' },
    ],
  },
  {
    key: 'eye',
    title: 'Độ tương phản mắt & da',
    options: [
      { value: 'high', label: 'Rõ nét, tương phản cao' },
      { value: 'soft', label: 'Dịu nhẹ, hài hòa' },
    ],
  },
];

export function QuestionStep({ answers, onChange }) {
  return (
    <div className="flex flex-col gap-4 text-left">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-[18px]">tune</span>
        <span className="font-label-md text-xs text-on-surface font-semibold uppercase tracking-wider">
          1. Thông số bổ trợ (tùy chọn)
        </span>
      </div>

      <div className="flex flex-col gap-3.5">
        {QUESTIONS.map((q) => (
          <div key={q.key} className="flex flex-col gap-1.5">
            <span className="font-body-sm text-xs font-medium text-on-surface-variant">
              {q.title}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {q.options.map((opt) => {
                const selected = answers[q.key] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...answers, [q.key]: opt.value })}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-body-sm text-xs border transition-colors ${
                      selected
                        ? 'bg-primary-fixed/75 border-primary text-on-primary-fixed font-semibold'
                        : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/35 hover:border-primary/45 hover:text-on-surface'
                    }`}
                  >
                    {selected && <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
