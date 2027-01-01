import { useRef, useState } from 'react';
import { PRESET_MODELS } from '../data/seasonsData';
import { CameraCaptureModal } from './CameraCaptureModal';

export function SelfieUploader({
  onSelectImage,
  onSelectPreset,
  disabled = false,
  onRequireConsent,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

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
    <div className="w-full flex flex-col gap-4">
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
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`group relative py-9 px-6 sm:px-10 rounded-3xl bg-surface-container-lowest border transition-all duration-300 flex flex-col items-center justify-center gap-4 text-center shadow-sm cursor-pointer hover:shadow-md ${
          disabled
            ? 'border-outline-variant/40'
            : isDragging
            ? 'border-primary bg-primary-fixed/15'
            : 'border-primary/30 hover:border-primary'
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-4">
          <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/45 rounded-tl-sm" />
          <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/45 rounded-tr-sm" />
          <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/45 rounded-bl-sm" />
          <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/45 rounded-br-sm" />
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/30 font-label-sm text-[10px] uppercase tracking-widest text-on-surface-variant">
          <span className={`w-1.5 h-1.5 rounded-full ${disabled ? 'bg-outline' : 'bg-primary'}`} />
          {disabled ? 'Tích xác nhận bên phải để mở khóa' : 'Skin Lens sẵn sàng quét'}
        </span>

        <div className="w-16 h-16 rounded-full bg-primary-fixed/75 flex items-center justify-center text-on-primary-fixed group-hover:scale-105 transition-transform duration-300">
          <span className="material-symbols-outlined text-3xl">add_a_photo</span>
        </div>

        <div className="flex flex-col items-center max-w-sm">
          <span className="font-headline-sm text-lg text-on-surface font-semibold">
            Kéo thả hoặc chọn ảnh selfie
          </span>
          <span className="font-body-sm text-xs text-on-surface-variant mt-0.5">
            Hỗ trợ JPG, PNG rõ nét dưới ánh sáng tự nhiên
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openPicker();
            }}
            className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-sans text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[17px]">upload_file</span>
            <span>Chọn ảnh từ máy</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (disabled) {
                onRequireConsent?.();
                return;
              }
              setCameraOpen(true);
            }}
            className="px-5 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-sans text-xs font-semibold transition-colors border border-outline-variant/35 inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[17px]">photo_camera</span>
            <span>Chụp camera</span>
          </button>
        </div>
      </div>

      <div className="w-full p-4 rounded-2xl bg-surface-container-low/75 border border-outline-variant/30">
        <div className="flex items-center justify-between mb-3">
          <span className="font-label-md text-xs text-on-surface font-semibold uppercase tracking-wider">
            Hoặc thử nhanh với người mẫu chuẩn Studio
          </span>
          <span className="font-body-sm text-[11px] text-outline">Bấm để quét ngay</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESET_MODELS.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => (disabled ? onRequireConsent?.() : onSelectPreset?.(model))}
              className="group p-2 rounded-xl bg-surface-container-lowest border border-outline-variant/30 hover:border-primary/60 hover:shadow-sm transition-all flex flex-col items-center text-center cursor-pointer"
            >
              <div className="w-full aspect-[4/4] rounded-lg overflow-hidden bg-surface-container mb-1.5 relative">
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
              <span className="font-sans text-xs text-on-surface font-semibold leading-tight truncate w-full">
                {model.name}
              </span>
              <span className="font-sans text-[11px] text-primary truncate w-full">
                {model.subSeason}
              </span>
            </button>
          ))}
        </div>
      </div>

      <CameraCaptureModal
        isOpen={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={(dataUrl) => onSelectImage?.(dataUrl, 'camera-selfie.jpg')}
        onFallbackUpload={openPicker}
      />
    </div>
  );
}
