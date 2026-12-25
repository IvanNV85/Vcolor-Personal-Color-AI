const QUESTIONS = [
  {
    key: 'skin',
    title: 'Sắc độ da dưới ánh sáng tự nhiên?',
    options: [
      { value: 'warm', label: 'Ánh vàng / Mật ong ấm' },
      { value: 'cool', label: 'Ánh hồng / Trắng xanh' },
      { value: 'neutral', label: 'Trung tính cân bằng' },
    ],
  },
  {
    key: 'hair',
    title: 'Màu tóc tự nhiên của bạn?',
    options: [
      { value: 'dark', label: 'Đen tuyền / Nâu đen đậm' },
      { value: 'soft-brown', label: 'Nâu hạt dẻ / Nâu khói' },
      { value: 'warm-brown', label: 'Nâu ánh đồng / Vàng sáng' },
    ],
  },
  {
    key: 'eye',
    title: 'Độ tương phản của tròng mắt & da?',
    options: [
      { value: 'high', label: 'Rõ nét, tương phản cao' },
      { value: 'soft', label: 'Dịu nhẹ, hài hòa êm mắt' },
    ],
  },
];

export function QuestionStep({ answers, onChange }) {
  return (
    <div className="w-full p-space-md rounded-2xl bg-surface-container-low border border-outline-variant/30 text-left">
      <div className="flex items-center gap-2 mb-3">
        <span className="material-symbols-outlined text-primary text-[18px]">quiz</span>
        <span className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wider">
          Thông tin bổ trợ (Da, Tóc, Mắt) để tăng độ chính xác:
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {QUESTIONS.map((q) => (
          <div key={q.key} className="flex flex-col gap-2">
            <span className="font-body-sm text-xs font-semibold text-on-surface-variant">
              {q.title}
            </span>
            <div className="flex flex-col gap-1.5">
              {q.options.map((opt) => {
                const selected = answers[q.key] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...answers, [q.key]: opt.value })}
                    className={`quiz-option-card px-3 py-2 rounded-xl text-left font-body-sm text-xs border transition-all ${
                      selected
                        ? 'bg-primary text-on-primary border-primary font-semibold shadow-xs'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant/30 hover:border-primary/50'
                    }`}
                  >
                    {opt.label}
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
