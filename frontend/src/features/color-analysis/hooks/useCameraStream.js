import { useState, useEffect, useRef, useCallback } from 'react';

function getCameraErrorMessage(err) {
  if (!err) return 'Không thể khởi động camera.';
  if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
    return 'Bạn chưa cấp quyền truy cập camera. Hãy bật quyền trong thanh địa chỉ hoặc chọn ảnh từ máy.';
  }
  if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
    return 'Không tìm thấy thiết bị camera trên máy này.';
  }
  return 'Không thể mở camera trên trình duyệt này. Vui lòng thử chọn ảnh từ máy.';
}

export function useCameraStream(isOpen) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [facingMode, setFacingMode] = useState('user');
  const [isReady, setIsReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryToken, setRetryToken] = useState(0);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    if (!isOpen) {
      stopStream();
      return;
    }

    let active = true;
    const initCamera = async () => {
      stopStream();
      if (!navigator.mediaDevices?.getUserMedia) {
        if (active) {
          setErrorMessage(
            'Trình duyệt hoặc kết nối hiện tại chưa hỗ trợ mở camera (cần HTTPS hoặc localhost).'
          );
        }
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode, width: { ideal: 1280 }, height: { ideal: 960 } },
          audio: false,
        });
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setErrorMessage('');
        setIsReady(true);
      } catch (err) {
        if (active) {
          setIsReady(false);
          setErrorMessage(getCameraErrorMessage(err));
        }
      }
    };

    initCamera();

    return () => {
      active = false;
      stopStream();
    };
  }, [isOpen, facingMode, retryToken, stopStream]);

  const switchCamera = useCallback(() => {
    setIsReady(false);
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  }, []);

  const retry = useCallback(() => {
    setErrorMessage('');
    setIsReady(false);
    setRetryToken((n) => n + 1);
  }, []);

  const captureFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return null;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.92);
  }, [facingMode]);

  return {
    videoRef,
    facingMode,
    isLoading: isOpen && !isReady && !errorMessage,
    errorMessage,
    switchCamera,
    captureFrame,
    retry,
    stopStream,
  };
}
