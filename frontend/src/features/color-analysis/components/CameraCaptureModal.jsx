import { useState } from 'react';
import { Modal } from '../../../components/ui';
import { useCameraStream } from '../hooks/useCameraStream';

export function CameraCaptureModal({ isOpen, onClose, onCapture, onFallbackUpload }) {
  const [previewUrl, setPreviewUrl] = useState('');
  const {
    videoRef,
    facingMode,
    isLoading,
    errorMessage,
    switchCamera,
    captureFrame,
    retry,
    stopStream,
  } = useCameraStream(isOpen && !previewUrl);

  const handleClose = () => {
    stopStream();
    setPreviewUrl('');
    onClose?.();
  };

  const handleTakePhoto = () => {
    const dataUrl = captureFrame();
    if (dataUrl) {
      stopStream();
      setPreviewUrl(dataUrl);
    }
  };

  const handleConfirm = () => {
    if (!previewUrl) return;
    const captured = previewUrl;
    setPreviewUrl('');
    onCapture?.(captured);
    onClose?.();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} maxWidth="max-w-lg">
      <div className="p-4 sm:p-5 flex flex-col gap-3.5 max-h-[90vh]">
        <div className="flex items-center justify-between gap-3 shrink-0">
          <div>
            <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block">
              Skin Lens Camera
            </span>
            <h2 className="font-headline-sm text-lg text-on-surface font-semibold">
              Chụp ảnh chân dung tự nhiên
            </h2>
          </div>
          <button
            type="button"
            aria-label="Đóng camera"
            onClick={handleClose}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="relative w-full h-[52vh] min-h-[280px] max-h-[460px] rounded-2xl overflow-hidden bg-inverse-surface border border-outline-variant/30 flex items-center justify-center">
          {previewUrl ? (
            <img src={previewUrl} alt="Ảnh vừa chụp" className="w-full h-full object-cover" />
          ) : errorMessage ? (
            <div className="p-6 text-center flex flex-col items-center gap-3 text-surface">
              <span className="material-symbols-outlined text-4xl text-primary-container">
                videocam_off
              </span>
              <p className="font-body-sm text-sm leading-relaxed max-w-xs">{errorMessage}</p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={retry}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-sans text-xs font-semibold"
                >
                  Thử lại
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onFallbackUpload?.();
                  }}
                  className="px-4 py-2 rounded-full bg-surface text-on-surface font-sans text-xs font-semibold"
                >
                  Chọn ảnh từ máy
                </button>
              </div>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`w-full h-full object-cover ${facingMode === 'user' ? '-scale-x-100' : ''}`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
              >
                <div className="w-[62%] h-[64%] rounded-[999px] border-2 border-dashed border-white/75 shadow-[0_0_0_9999px_rgba(0,0,0,0.22)]" />
                <span className="mt-3 px-3 py-1 rounded-full bg-black/55 text-white font-sans text-[11px]">
                  {isLoading ? 'Đang khởi động camera...' : 'Đưa khuôn mặt vào khung, nhìn thẳng'}
                </span>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {previewUrl ? (
            <>
              <button
                type="button"
                onClick={() => setPreviewUrl('')}
                className="px-5 py-2.5 rounded-full bg-surface-container border border-outline-variant/40 text-on-surface font-sans text-xs font-semibold hover:bg-surface-container-high"
              >
                Chụp lại
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 px-6 py-2.5 rounded-full bg-primary text-on-primary font-sans text-xs font-semibold hover:bg-primary/90 shadow-sm inline-flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[17px]">auto_fix_high</span>
                <span>Dùng ảnh này để quét</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={switchCamera}
                disabled={isLoading || Boolean(errorMessage)}
                className="px-4 py-2.5 rounded-full bg-surface-container border border-outline-variant/40 text-on-surface font-sans text-xs font-semibold hover:bg-surface-container-high disabled:opacity-50 inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[17px]">cameraswitch</span>
                <span>Đổi cam</span>
              </button>
              <button
                type="button"
                onClick={handleTakePhoto}
                disabled={isLoading || Boolean(errorMessage)}
                className="flex-1 px-6 py-2.5 rounded-full bg-primary text-on-primary font-sans text-xs font-semibold hover:bg-primary/90 shadow-sm disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">photo_camera</span>
                <span>Chụp ảnh</span>
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
