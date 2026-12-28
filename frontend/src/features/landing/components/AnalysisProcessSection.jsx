import { Link } from 'react-router-dom';
import { ProcessStepPreview } from './ProcessStepPreview';

const PROCESS_STEPS = [
  {
    step: '01',
    to: '/studio',
    title: 'Quét selfie hoặc Trắc nghiệm 30s',
    description:
      'AI phân tích Undertone và độ tương phản tự nhiên để xác định đúng nhóm màu trong 16 sắc diện.',
  },
  {
    step: '02',
    to: '/studio/dossier',
    title: 'Nhận Hồ sơ Sắc diện & Beauty Card',
    description:
      'Xem ngay 5 màu tôn da nhất, sắc độ cần tránh, trang sức hợp và thẻ Beauty Card cá nhân.',
  },
  {
    step: '03',
    to: '/studio/cosmetics',
    title: 'Đề xuất Mỹ phẩm chuẩn tone',
    description:
      'Gợi ý son môi, má hồng và phấn mắt khớp với sắc diện của bạn, lọc theo thương hiệu và tầm giá.',
  },
];

export function AnalysisProcessSection() {
  return (
    <section id="processSection" className="w-full px-6 lg:px-12 py-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-3">
          <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold">
            Quy Trình Tại Studio AI
          </span>
          <h2 className="font-headline-lg text-3xl lg:text-4xl text-on-surface leading-snug text-balance">
            3 Bước Tìm Đúng Bảng Màu Của Riêng&nbsp;Bạn
          </h2>
          <p className="font-body-md text-on-surface-variant max-w-2xl leading-relaxed text-balance">
            Từ lúc quét ảnh đến khi chọn được thỏi son hợp gu — toàn bộ hành trình diễn ra liền mạch trong Studio AI.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-11 left-[16%] right-[16%] h-px bg-outline-variant/35 z-0"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <div key={item.step} className="relative flex">
              <Link
                to={item.to}
                className="group relative z-10 w-full rounded-[20px] bg-surface-container-lowest border border-outline-variant/25 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold">
                      Bước {item.step}
                    </span>
                    <span className="font-display-lg text-3xl font-semibold text-primary/30 leading-none select-none">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-[20px] text-on-surface font-medium leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-[15px] text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ProcessStepPreview step={item.step} />
              </Link>

              {idx < PROCESS_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute -right-[19px] top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-primary/75 shadow-2xs"
                >
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            to="/studio"
            className="taste-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-sans text-sm font-semibold shadow-md hover:bg-primary/90 transition-colors duration-300"
          >
            <span className="material-symbols-outlined text-[19px]">auto_fix_high</span>
            <span>Bắt đầu quy trình tại Studio AI</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
