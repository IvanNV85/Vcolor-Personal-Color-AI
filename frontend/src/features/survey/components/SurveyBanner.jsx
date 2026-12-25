import { useState } from 'react';
import { STORAGE_KEYS, writeStorage, readStorage } from '../../../utils/storage';

export function SurveyBanner({ onSubmitted }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(() => Boolean(readStorage(STORAGE_KEYS.SURVEY, null)));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) return;
    writeStorage(STORAGE_KEYS.SURVEY, {
      rating,
      comment: comment.trim(),
      submittedAt: new Date().toISOString(),
    });
    setSent(true);
    onSubmitted?.('Cảm ơn bạn đã gửi góp ý giúp V-color hoàn thiện hơn!');
  };

  if (sent) {
    return (
      <section id="surveySection" className="w-full px-6 lg:px-12 pb-16">
        <div className="max-w-3xl mx-auto p-6 rounded-3xl bg-primary-fixed/30 border border-primary/30 text-center">
          <span className="material-symbols-outlined text-primary text-2xl mb-1">favorite</span>
          <p className="font-headline-sm text-lg text-on-surface font-semibold">
            Cảm ơn đánh giá của bạn!
          </p>
          <p className="font-body-sm text-xs text-on-surface-variant mt-1">
            Mỗi phản hồi của bạn giúp AI Skin Lab gợi ý chuẩn xác hơn mỗi ngày.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="surveySection" className="w-full px-6 lg:px-12 pb-16">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold">
              Khảo Sát Nhanh
            </span>
            <h3 className="font-headline-sm text-xl text-on-surface font-semibold">
              Bạn thấy trải nghiệm V-color thế nào?
            </h3>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Đánh giá ${star} sao`}
                className="p-1 text-primary transition-transform hover:scale-110"
              >
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: star <= rating ? "'FILL' 1" : "'FILL' 0" }}
                >
                  star
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Góp ý tính năng bạn mong muốn (vd: thêm hãng son nội địa, thử màu tóc...)"
            className="flex-1 px-4 py-2.5 rounded-full bg-surface-container-low border border-outline-variant/40 text-on-surface font-body-sm text-sm focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={!rating}
            className="taste-btn px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold disabled:opacity-50"
          >
            Gửi góp ý
          </button>
        </div>
      </form>
    </section>
  );
}
