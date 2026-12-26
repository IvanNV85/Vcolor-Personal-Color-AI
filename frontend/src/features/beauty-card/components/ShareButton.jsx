import { useState } from 'react';

export function ShareButton({ season, userName, onShared }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const shareText = `Bảng màu cá nhân V-color của ${userName || 'mình'}: ${season?.name || 'Soft Autumn'} — ${window.location.origin}/dossier`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      onShared?.('Đã sao chép liên kết Beauty Card!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShared?.('Hãy chụp màn hình Beauty Card để chia sẻ!');
    }
  };

  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const activeTheme = document.documentElement.getAttribute('data-theme');
    const isChristmas = activeTheme === 'christmas';
    const isTet = activeTheme === 'tet';
    const primaryColor = isTet ? '#B8292F' : isChristmas ? '#8B1E2B' : '#775A19';
    const borderColor = isTet ? '#D49B35' : isChristmas ? '#A62C3B' : '#C5A059';

    // Warm cream / winter cream / spring cream background
    ctx.fillStyle = isTet ? '#FCF8F2' : isChristmas ? '#FBF7F2' : '#FBF9F5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle border
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Header
    ctx.fillStyle = primaryColor;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('V-COLOR PERSONAL BEAUTY CARD', 56, 76);

    ctx.fillStyle = '#1B1C1A';
    ctx.font = 'bold 38px serif';
    ctx.fillText(userName || 'Nguyễn Thảo Linh', 56, 134);

    ctx.fillStyle = primaryColor;
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(season?.name || 'Thu Dịu Nhẹ (Soft Autumn)', 56, 180);

    ctx.fillStyle = '#4E4639';
    ctx.font = '18px sans-serif';
    ctx.fillText(`Undertone: ${season?.temperature || 'Ấm ngả trung tính'}`, 56, 218);
    ctx.fillText(`Trang sức hợp: ${season?.bestMetal || 'Vàng 18K Champagne'}`, 56, 248);

    // Best color swatches
    const colors = season?.bestColors || [];
    colors.forEach((c, idx) => {
      const x = 56 + idx * 155;
      const y = 300;
      ctx.fillStyle = c.hex;
      ctx.beginPath();
      ctx.arc(x + 36, y + 36, 36, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1B1C1A';
      ctx.font = '14px sans-serif';
      ctx.fillText(c.name, x, y + 98);
    });

    ctx.fillStyle = '#7F7667';
    ctx.font = '15px sans-serif';
    ctx.fillText(
      `Gợi ý hàng đầu: ${season?.recommendedProduct?.name || 'YSL The Slim #1966'}`,
      56,
      462
    );

    const link = document.createElement('a');
    link.download = `vcolor-beauty-card-${season?.id || 'profile'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    onShared?.('Đã tải xuống ảnh Beauty Card!');
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleDownloadCard}
        className="taste-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-md text-xs uppercase tracking-wider font-semibold shadow-sm hover:bg-primary/90"
      >
        <span className="material-symbols-outlined text-[16px]">download</span>
        <span>Tải ảnh Beauty Card</span>
      </button>
      <button
        type="button"
        onClick={handleCopyLink}
        className="taste-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-on-surface font-label-md text-xs uppercase tracking-wider font-semibold hover:bg-surface-container"
      >
        <span className="material-symbols-outlined text-[16px]">
          {copied ? 'check' : 'share'}
        </span>
        <span>{copied ? 'Đã sao chép' : 'Chia sẻ'}</span>
      </button>
    </div>
  );
}
