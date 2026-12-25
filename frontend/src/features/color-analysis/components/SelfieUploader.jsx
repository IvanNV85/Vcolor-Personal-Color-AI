import { useRef, useState } from 'react';
import { PRESET_MODELS } from '../data/seasonsData';

export function SelfieUploader({
  onSelectImage,
  onSelectPreset,
  disabled = false,
  onRequireConsent,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (disabled) {
      onRequireConsent?.();
      return;
    }
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      onSelectImage?.(e.target?.result, file.name);
    };
    reader.readAsDataURL(file);
  };

  const openPicker = () => {
    if (disabled) {
      onRequireConsent?.();
      return;
    }
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full flex flex-col gap-space-lg">
      {/* Dashed Dropzone Box */}
      <div
        onClick={openPicker}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          handleFile(file);
        }}
        className={`group relative p-space-xl md:p-12 rounded-3xl bg-surface-container-lowest border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center gap-space-md shadow-md cursor-pointer hover:shadow-xl ${
          disabled
            ? 'border-outline-variant/40 opacity-75'
            : isDragging
            ? 'border-primary bg-primary-fixed/20'
            : 'border-outline-variant/60 hover:border-primary'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <div className="w-20 h-20 rounded-full bg-primary-fixed/80 flex items-center justify-center text-on-primary-fixed shadow-inner group-hover:scale-110 transition-transform duration-300">
          <span className="material-symbols-outlined text-4xl">add_a_photo</span>
        </div>

        <div className="flex flex-col items-center max-w-md">
          <span className="font-headline-sm text-headline-sm text-on-surface mb-1 font-semibold">
            Tải ảnh chân dung tự nhiên hoặc chụp trực tiếp
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Hỗ trợ JPG, PNG định dạng chất lượng cao (không dùng filter làm đẹp)
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-space-sm mt-space-xs">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openPicker();
            }}
            className="px-space-xl py-space-sm rounded-full bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary/90 transition-all shadow-md flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">upload_file</span>
            <span>CHỌN ẢNH TỪ MÁY</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openPicker();
            }}
            className="px-space-lg py-space-sm rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors border border-outline-variant/30 flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">photo_camera</span>
            <span>Chụp Từ Camera</span>
          </button>
        </div>

        <div className="text-[12px] font-body-sm text-outline mt-2">
          Kéo và thả file ảnh chân dung vào đây để bắt đầu phân tích tức thì
        </div>
      </div>

      {/* Preset Portraits Selector */}
      <div className="w-full flex flex-col items-start p-space-md rounded-2xl bg-surface-container-low border border-outline-variant/30">
        <div className="flex items-center justify-between w-full mb-space-sm">
          <div className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-primary text-[18px]">palette</span>
            <span className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wider">
              Hoặc chọn chân dung mẫu chuẩn Studio:
            </span>
          </div>
          <span className="font-label-sm text-[11px] text-outline">Bấm để quét ngay</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm w-full">
          {PRESET_MODELS.map((model, idx) => (
            <button
              key={model.id}
              type="button"
              onClick={() => (disabled ? onRequireConsent?.() : onSelectPreset?.(model))}
              className={`group p-space-xs rounded-xl bg-surface-container-lowest ${
                idx === 0 ? 'border-2 border-primary' : 'border border-outline-variant/30'
              } hover:border-primary hover:shadow-md transition-all flex flex-col items-center text-center cursor-pointer`}
            >
              <div className="w-full aspect-[4/5] rounded-lg overflow-hidden bg-surface-container mb-2 relative">
                <img
                  src={model.portraitUrl}
                  alt={model.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {model.badge && (
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-primary text-white text-[9px] font-bold">
                    {model.badge}
                  </span>
                )}
              </div>
              <span className="font-label-md text-[13px] text-on-surface font-semibold leading-tight">
                {model.name}
              </span>
              <span className="font-label-sm text-[11px] text-primary">{model.subSeason}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
