import { useState, useRef } from 'react';

const DRAPE_PALETTES = [
  { name: 'Đỏ Gạch Đất (Soft Autumn)', hex: '#B85B35' },
  { name: 'Hổ Phách Ấm (Warm Autumn)', hex: '#D48C46' },
  { name: 'Hồng Tro Khói (Soft Summer)', hex: '#A37081' },
  { name: 'Đỏ Ruby Lạnh (Deep Winter)', hex: '#880E25' },
  { name: 'Đào San Hô (Light Spring)', hex: '#F8B195' },
];

export function DrapingShowcase() {
  const [sliderPct, setSliderPct] = useState(50);
  const [activeTone, setActiveTone] = useState(DRAPE_PALETTES[0]);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPct((x / rect.width) * 100);
  };

  return (
    <section id="drapingSection" className="w-full px-6 lg:px-12 py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold">
            Virtual Draping Lab
          </span>
          <h2 className="font-headline-lg text-3xl lg:text-4xl text-on-surface">
            So Sánh Trực Quan Tông Ấm &amp; Tông Lạnh
          </h2>
          <p className="font-body-md text-on-surface-variant leading-relaxed">
            Kéo thanh trượt để quan sát sự thay đổi độ rạng rỡ của làn da khi đặt cạnh dải màu
            đúng mùa so với dải màu lệch tông.
          </p>

          <div className="pt-2">
            <span className="font-label-sm text-[11px] uppercase tracking-wider text-outline block mb-2">
              Thử nhanh dải lụa sắc tố:
            </span>
            <div className="flex flex-wrap gap-2">
              {DRAPE_PALETTES.map((p) => (
                <button
                  key={p.hex}
                  type="button"
                  onClick={() => setActiveTone(p)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-body-sm transition-all ${
                    activeTone.hex === p.hex
                      ? 'border-primary bg-primary-fixed/40 font-semibold text-on-surface'
                      : 'border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/10"
                    style={{ backgroundColor: p.hex }}
                  />
                  <span>{p.name.split(' (')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            ref={containerRef}
            onClick={(e) => updateFromClientX(e.clientX)}
            onMouseMove={(e) => draggingRef.current && updateFromClientX(e.clientX)}
            onMouseUp={() => {
              draggingRef.current = false;
            }}
            onMouseLeave={() => {
              draggingRef.current = false;
            }}
            onTouchMove={(e) => {
              if (draggingRef.current && e.touches[0]) {
                updateFromClientX(e.touches[0].clientX);
              }
            }}
            onTouchEnd={() => {
              draggingRef.current = false;
            }}
            className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-outline-variant/30 select-none cursor-ew-resize"
          >
            {/* Base Cool / Right Layer */}
            <img
              src="/assets/images/portraits/thao_linh_soft_autumn.jpg"
              alt="Cool Draping"
              className="w-full h-full object-cover filter saturate-75 contrast-95"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-20 pointer-events-none opacity-75"
              style={{ background: 'linear-gradient(to top, #3F51B5, transparent)' }}
            />

            {/* Warm / Active Left Layer */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `polygon(0 0, ${sliderPct}% 0, ${sliderPct}% 100%, 0 100%)` }}
            >
              <img
                src="/assets/images/portraits/thao_linh_soft_autumn.jpg"
                alt="Warm Draping"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24 pointer-events-none opacity-85"
                style={{ background: `linear-gradient(to top, ${activeTone.hex}, transparent)` }}
              />
            </div>

            {/* Labels */}
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/90 text-xs font-label-sm font-semibold text-primary shadow-sm">
              {activeTone.name}
            </span>
            <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-inverse-surface/80 text-xs font-label-sm font-semibold text-white shadow-sm">
              Lệch tông (Cool Blue)
            </span>

            {/* Slider Handle */}
            <div
              onMouseDown={(e) => {
                draggingRef.current = true;
                e.stopPropagation();
              }}
              onTouchStart={() => {
                draggingRef.current = true;
              }}
              style={{ left: `${sliderPct}%` }}
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg -translate-x-1/2 flex items-center justify-center"
            >
              <div className="w-10 h-10 rounded-full bg-white text-primary shadow-xl border border-outline-variant/30 flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">compare_arrows</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
