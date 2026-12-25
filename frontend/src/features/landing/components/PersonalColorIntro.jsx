const PILLARS = [
  {
    icon: 'contrast',
    title: 'Tách rõ Tone & Undertone',
    desc: 'Kết hợp độ sáng bề mặt da, sắc tố nền (ấm/lạnh/trung tính) và độ tương phản tự nhiên.',
  },
  {
    icon: 'palette',
    title: 'Chuẩn hóa 16 Seasons',
    desc: 'Chia 4 mùa × 4 biến thể sắc độ, giúp chọn đúng màu son & mỹ phẩm ngay từ lần đầu.',
  },
];

export function PersonalColorIntro() {
  return (
    <section id="introSection" className="w-full px-6 lg:px-12 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: Editorial Copy + 2 Pillar Cards */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left">
          <div className="flex flex-col gap-3">
            <span className="font-label-sm text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Personal Color Là Gì?
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl text-on-surface leading-tight">
              Hiểu Đúng <span className="italic font-normal text-primary">Personal Color</span> Để
              Chọn Mỹ Phẩm Chuẩn Gu
            </h2>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Bắt nguồn từ lý thuyết màu của Johannes Itten và phổ biến tại Hàn Quốc, Nhật Bản —
              Personal Color giải mã sự hài hòa giữa làn da, mái tóc và ánh mắt để bạn không phải
              mua thử hàng chục thỏi son lệch tông.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-2xs flex flex-col gap-2"
              >
                <span className="w-8 h-8 rounded-full bg-primary-fixed/60 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                </span>
                <h3 className="font-headline-sm text-base font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Studio Photo */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl overflow-hidden border border-outline-variant/30 shadow-xl bg-surface-container-low aspect-[4/3] lg:aspect-[5/4]">
            <img
              src="/assets/images/personal-color-intro.jpg"
              alt="Tư vấn phân tích Personal Color tại Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
