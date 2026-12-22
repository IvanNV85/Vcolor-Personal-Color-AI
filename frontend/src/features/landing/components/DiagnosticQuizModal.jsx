import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '../../../components/ui';
import { SEASONS_DATA, SeasonBadge } from '../../color-analysis';

const QUIZ_STEPS = [
  {
    key: 'veins',
    question: '1. Nhìn dưới ánh sáng tự nhiên, mạch máu ở cổ tay bạn có màu gì?',
    options: [
      { value: 'warm', label: 'Xanh lá cây (Olive / Green)' },
      { value: 'cool', label: 'Xanh dương hoặc tím (Blue / Purple)' },
      { value: 'neutral', label: 'Hòa trộn cả hai / Khó phân biệt' },
    ],
  },
  {
    key: 'sun',
    question: '2. Khi ra nắng khoảng 30 phút không che chắn, da bạn phản ứng thế nào?',
    options: [
      { value: 'warm', label: 'Dễ sạm nâu ấm, ít bị đỏ rát' },
      { value: 'cool', label: 'Dễ ửng đỏ, bắt nắng rát trước khi sạm' },
      { value: 'neutral', label: 'Hơi hồng nhẹ rồi chuyển nâu đều' },
    ],
  },
  {
    key: 'jewelry',
    question: '3. Trang sức kim loại nào giúp gương mặt bạn sáng bừng nhất?',
    options: [
      { value: 'warm', label: 'Vàng 18K / Vàng hồng ấm (Gold)' },
      { value: 'cool', label: 'Bạc 925 / Bạch kim (Silver / Platinum)' },
      { value: 'neutral', label: 'Cả vàng nhạt và bạc đều hợp' },
    ],
  },
];

function computeResultSeason(answers) {
  const scores = { warm: 0, cool: 0, neutral: 0 };
  Object.values(answers).forEach((val) => {
    if (val) scores[val] += 1;
  });
  if (scores.cool >= 2) return SEASONS_DATA['cool-summer'];
  if (scores.warm >= 2) return SEASONS_DATA['warm-autumn'];
  return SEASONS_DATA['soft-autumn'];
}

export function DiagnosticQuizModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ veins: '', sun: '', jewelry: '' });
  const [showResult, setShowResult] = useState(false);

  const currentQ = QUIZ_STEPS[step];
  const resultSeason = computeResultSeason(answers);

  const handleSelect = (val) => {
    const next = { ...answers, [currentQ.key]: val };
    setAnswers(next);
    if (step < QUIZ_STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({ veins: '', sun: '', jewelry: '' });
    setShowResult(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-xl">
      <div className="p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-bold">
            Chẩn Đoán Undertone 30s
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {!showResult ? (
          <div className="flex flex-col gap-4">
            <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((step + 1) / QUIZ_STEPS.length) * 100}%` }}
              />
            </div>

            <h3 className="font-headline-sm text-xl text-on-surface font-semibold">
              {currentQ.question}
            </h3>

            <div className="flex flex-col gap-2.5">
              {currentQ.options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`quiz-option-card p-4 rounded-2xl border text-left font-body-md text-sm transition-all ${
                    answers[currentQ.key] === opt.value
                      ? 'bg-primary text-on-primary border-primary font-semibold'
                      : 'bg-surface-container-low text-on-surface border-outline-variant/30 hover:border-primary'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="self-start font-label-sm text-xs text-outline hover:text-on-surface"
              >
                ← Quay lại câu trước
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-4 text-left">
            <SeasonBadge season={resultSeason} />
            <h3 className="font-headline-md text-2xl text-on-surface font-semibold">
              Kết quả sơ bộ: {resultSeason.name}
            </h3>
            <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
              {resultSeason.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {resultSeason.bestColors.map((c) => (
                <span
                  key={c.hex}
                  className="w-8 h-8 rounded-full border border-black/10 shadow-xs"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-outline-variant/20">
              <Link
                to="/studio"
                onClick={onClose}
                className="taste-btn flex-1 text-center px-5 py-3 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold"
              >
                Quét ảnh Studio AI để xác nhận
              </Link>
              <button
                type="button"
                onClick={resetQuiz}
                className="px-4 py-3 rounded-full bg-surface-container text-on-surface font-label-sm text-xs font-semibold"
              >
                Làm lại
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
