import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const FAQS = [
  {
    q: 'Personal color (màu sắc cá nhân) là gì?',
    a: 'Là phương pháp phân tích sắc tố da, tóc, mắt để tìm nhóm màu (mùa) tôn da bạn nhất, từ đó chọn đúng son, phấn, nền và trang phục.',
  },
  {
    q: 'Hệ 16 Seasons khác gì hệ 4 mùa thường gặp?',
    a: 'Hệ 16 chia mỗi mùa thành 4 biến thể theo tông ấm/lạnh, độ sáng và độ bão hòa — chính xác hơn nhiều cho sắc da người Việt so với hệ 4 mùa cơ bản.',
  },
  {
    q: 'Phân tích Personal Color bằng AI của V-color có chính xác không?',
    a: 'AI Skin Lab trích xuất sắc tố Melanin, Hemoglobin và cân bằng trắng tự động từ ảnh chân dung, kết hợp câu hỏi bổ trợ để phân loại vào 16 tiểu hệ sắc ký với độ tương đồng cao.',
  },
  {
    q: 'Tôi cần chuẩn bị ảnh selfie như thế nào để quét chuẩn nhất?',
    a: 'Hãy chụp ảnh ở nơi có ánh sáng tự nhiên ban ngày (gần cửa sổ), không trang điểm đậm và tắt các bộ lọc làm mịn/chỉnh màu trên điện thoại.',
  },
  {
    q: 'V-color có gợi ý mỹ phẩm giá học sinh - sinh viên không?',
    a: 'Có! Trợ lý Mỹ phẩm có bộ lọc riêng cho phân khúc 100k – 300k (Rom&nd, BBIA, 3CE...) ưu tiên son môi và giải thích rõ lý do hợp tone da của bạn.',
  },
  {
    q: 'Beauty Card là gì và dùng để làm gì?',
    a: 'Beauty Card là thẻ tổng hợp 5 sắc độ đinh, undertone và thỏi son hợp nhất với bạn. Bạn có thể tải ảnh hoặc chia sẻ link để tham khảo khi đi mua sắm.',
  },
];

export function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState(FAQS[0].q);

  return (
    <section id="faqSection" className="w-full px-6 lg:px-12 py-20">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <div className="text-center">
          <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block mb-2">
            Câu Hỏi Thường Gặp
          </span>
          <h2 className="font-headline-lg text-3xl text-on-surface">Giải Đáp Về V-color</h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((item) => {
            const isOpen = openQuestion === item.q;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-headline-sm text-base font-semibold text-on-surface"
                >
                  <span>{item.q}</span>
                  <span
                    className={`material-symbols-outlined text-primary text-[20px] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={item.q}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 font-body-sm text-sm text-on-surface-variant leading-relaxed">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
