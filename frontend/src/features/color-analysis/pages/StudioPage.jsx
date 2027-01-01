import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MainLayout } from '../../../components/layout';
import { Toast } from '../../../components/ui';
import { useAuth } from '../../auth';
import { useSubscription } from '../../subscription';
import { useGuestTrial } from '../../../hooks/useGuestTrial';
import { RecommendationList } from '../../recommendation';
import { STORAGE_KEYS, readStorage, writeStorage } from '../../../utils/storage';
import { SEASONS_DATA } from '../data/seasonsData';
import { SelfieUploader } from '../components/SelfieUploader';
import { QuestionStep } from '../components/QuestionStep';
import { StudioGuideConsent } from '../components/StudioGuideConsent';
import { AnalysisResult } from '../components/AnalysisResult';

const SCAN_STAGES = [
  {
    pct: 25,
    title: 'Khởi động Skin Lens AI Engine...',
    log: '• [01/04] Đang cân bằng trắng (White Balance) & khử quang sai ánh sáng phòng...',
  },
  {
    pct: 55,
    title: 'Trích xuất sắc tố dưới da (Undertone)...',
    log: '• [02/04] Đo chỉ số Melanin, Hemoglobin và độ phản xạ sắc vàng/hồng vùng gò má...',
  },
  {
    pct: 82,
    title: 'Đối chiếu 120 dải lụa quang phổ...',
    log: '• [03/04] Mô phỏng Virtual Draping trên 12 tiểu hệ sắc ký Xuân - Hạ - Thu - Đông...',
  },
  {
    pct: 100,
    title: 'Hoàn tất chẩn đoán sắc diện!',
    log: '• [04/04] Đã đồng bộ bảng màu & gợi ý mỹ phẩm chuẩn tone vào Hồ sơ cá nhân.',
  },
];

function inferSeasonFromAnswers(answers) {
  if (answers.skin === 'cool') {
    return answers.eye === 'high' ? 'deep-winter' : 'cool-summer';
  }
  if (answers.skin === 'warm') {
    return answers.hair === 'warm-brown' ? 'warm-spring' : 'soft-autumn';
  }
  return answers.eye === 'high' ? 'deep-autumn' : 'soft-autumn';
}

export function StudioPage() {
  const { isAuthenticated, updateProfile } = useAuth();
  const { tier, remaining, freeLimit, canAnalyze, consumeAnalysis } = useSubscription();
  const { hasUsedGuestTrial, recordGuestTrial } = useGuestTrial();

  const [step, setStep] = useState('upload'); // 'upload' | 'scanning' | 'result'
  const [portraitUrl, setPortraitUrl] = useState('');
  const [selectedSeasonId, setSelectedSeasonId] = useState('soft-autumn');
  const [stageIdx, setStageIdx] = useState(0);
  const [answers, setAnswers] = useState({ skin: 'warm', hair: 'soft-brown', eye: 'soft' });
  const [hasConsent, setHasConsent] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const guestLocked = !isAuthenticated && hasUsedGuestTrial;

  const startScan = (imgUrl, seasonId) => {
    if (guestLocked) {
      setToastMsg('Bạn đã dùng hết 1 lượt trải nghiệm miễn phí. Đăng nhập để quét tiếp!');
      return;
    }
    if (!hasConsent) {
      setToastMsg('Vui lòng tích đồng ý xử lý ảnh chân dung trước khi bắt đầu quét.');
      return;
    }
    if (!canAnalyze) {
      setToastMsg(`Bạn đã dùng hết ${freeLimit} lượt quét miễn phí hôm nay. Chọn gói 49k/lượt hoặc Premium!`);
      return;
    }
    setPortraitUrl(imgUrl);
    setSelectedSeasonId(seasonId);
    setStageIdx(0);
    setStep('scanning');
  };

  useEffect(() => {
    if (step !== 'scanning') return;
    if (stageIdx < SCAN_STAGES.length - 1) {
      const timer = setTimeout(() => setStageIdx((i) => i + 1), 650);
      return () => clearTimeout(timer);
    }

    const doneTimer = setTimeout(() => {
      const season = SEASONS_DATA[selectedSeasonId] || SEASONS_DATA['soft-autumn'];
      consumeAnalysis();
      updateProfile({
        portraitUrl,
        seasonId: season.id,
        seasonName: season.name,
        undertone: season.temperature,
      });
      if (!isAuthenticated) {
        recordGuestTrial({
          seasonId: season.id,
          seasonName: season.name,
          undertone: season.temperature,
          portraitUrl,
        });
      }

      const history = readStorage(STORAGE_KEYS.HISTORY, []);
      const entry = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('vi-VN'),
        seasonId: season.id,
        seasonName: season.name,
        undertone: season.temperature,
        portraitUrl,
      };
      writeStorage(STORAGE_KEYS.HISTORY, [entry, ...history].slice(0, 12));
      setStep('result');
    }, 550);

    return () => clearTimeout(doneTimer);
  }, [step, stageIdx, selectedSeasonId, portraitUrl, consumeAnalysis, updateProfile, isAuthenticated, recordGuestTrial]);

  const currentStage = SCAN_STAGES[stageIdx];
  const activeSeason = SEASONS_DATA[selectedSeasonId] || SEASONS_DATA['soft-autumn'];

  return (
    <MainLayout mainClassName="pt-28 pb-space-xl px-margin-mobile md:px-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block mb-1">
              Studio AI · Bước 1/3
            </span>
            <h1 className="font-headline-lg text-3xl sm:text-4xl text-on-surface">
              Phân Tích Sắc Diện Quang Phổ AI
            </h1>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant/35 shrink-0 self-start md:self-auto">
            <span className="material-symbols-outlined text-primary text-[16px]">auto_awesome</span>
            <span className="font-sans text-xs font-semibold text-on-surface">
              {!isAuthenticated
                ? guestLocked
                  ? 'Đã dùng 1 lượt miễn phí'
                  : 'Freemium: 1 lượt quét miễn phí'
                : tier === 'freemium'
                ? `Gói Freemium: Còn ${remaining}/${freeLimit} lượt hôm nay`
                : 'Đã mở khóa không giới hạn'}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 'upload' && guestLocked && (
            <motion.div
              key="guest-locked"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="w-full max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-surface-container-lowest border border-primary/25 shadow-md flex flex-col items-center gap-4 text-center"
            >
              <span className="material-symbols-outlined text-primary text-[36px]">lock_open</span>
              <h2 className="font-headline-sm text-xl text-on-surface font-semibold">
                Bạn đã hoàn thành 1 lượt quét miễn phí
              </h2>
              <p className="font-body-md text-sm text-on-surface-variant">
                Đăng nhập hoặc tạo tài khoản miễn phí để tiếp tục quét thêm lần mới và lưu trữ Hồ sơ Sắc diện lâu dài.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  to="/auth?redirect=studio"
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-sans text-sm font-semibold hover:bg-primary/90"
                >
                  Đăng nhập để quét tiếp
                </Link>
                <Link
                  to="/studio/dossier"
                  className="px-6 py-3 rounded-full bg-surface-container border border-outline-variant/40 text-on-surface font-sans text-sm font-semibold hover:bg-surface-container-high"
                >
                  Xem kết quả vừa quét
                </Link>
              </div>
            </motion.div>
          )}

          {step === 'upload' && !guestLocked && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-7">
                <SelfieUploader
                  disabled={!hasConsent}
                  onRequireConsent={() =>
                    setToastMsg('Vui lòng tích ô đồng ý xử lý ảnh ở cột bên phải trước khi quét.')
                  }
                  onSelectImage={(dataUrl) => startScan(dataUrl, inferSeasonFromAnswers(answers))}
                  onSelectPreset={(model) => startScan(model.portraitUrl, model.id)}
                />
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-surface-container-low/80 border border-outline-variant/30 p-5 sm:p-6 flex flex-col gap-5">
                <QuestionStep answers={answers} onChange={setAnswers} />
                <StudioGuideConsent hasConsent={hasConsent} onConsentChange={setHasConsent} />
              </div>
            </motion.div>
          )}

          {step === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col items-center gap-space-lg"
            >
              <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl bg-surface-container-lowest border border-outline-variant/40 p-2">
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container">
                  <img
                    src={portraitUrl}
                    alt="Scanning Portrait"
                    className="w-full h-full object-cover"
                  />
                  <div className="animate-scan-beam absolute left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-primary-container to-transparent z-20 pointer-events-none">
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-3 rounded-full bg-primary/40 blur-sm" />
                  </div>
                  <div className="absolute inset-8 border border-primary/40 rounded-2xl pointer-events-none z-10 flex flex-col justify-between p-2">
                    <div className="flex justify-between">
                      <span className="w-3 h-3 border-t-2 border-l-2 border-primary" />
                      <span className="w-3 h-3 border-t-2 border-r-2 border-primary" />
                    </div>
                    <div className="flex justify-between">
                      <span className="w-3 h-3 border-b-2 border-l-2 border-primary" />
                      <span className="w-3 h-3 border-b-2 border-r-2 border-primary" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md shadow-xs flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                    <span className="font-label-sm text-[11px] uppercase tracking-wider font-semibold text-on-surface">
                      ĐANG QUÉT QUANG PHỔ
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full max-w-lg p-space-md rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-md flex flex-col gap-space-xs text-left">
                <div className="flex items-center justify-between">
                  <span className="font-headline-sm text-[16px] text-on-surface font-semibold">
                    {currentStage.title}
                  </span>
                  <span className="font-label-md text-primary font-bold">{currentStage.pct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden my-1">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${currentStage.pct}%` }}
                  />
                </div>
                <p className="font-body-sm text-[12px] text-on-surface-variant font-mono">
                  {currentStage.log}
                </p>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col gap-8"
            >
              <AnalysisResult
                season={activeSeason}
                portraitUrl={portraitUrl}
                onReset={() => setStep('upload')}
              />
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/studio/dossier"
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-sans text-sm font-semibold shadow-sm hover:bg-primary/90"
                >
                  Bước 2: Xem Hồ sơ Sắc diện →
                </Link>
                <Link
                  to="/studio/cosmetics"
                  className="px-6 py-3 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-on-surface font-sans text-sm font-semibold hover:bg-surface-container"
                >
                  Bước 3: Gợi ý Mỹ phẩm →
                </Link>
              </div>
              <RecommendationList seasonId={activeSeason.id} limit={3} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Toast
        message={toastMsg}
        icon="info"
        isVisible={Boolean(toastMsg)}
        onClose={() => setToastMsg('')}
      />
    </MainLayout>
  );
}
