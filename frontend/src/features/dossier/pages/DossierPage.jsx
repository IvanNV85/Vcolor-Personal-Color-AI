import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '../../../components/layout';
import { Reveal, Toast } from '../../../components/ui';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../../utils/storage';
import { useAuth } from '../../auth';
import { SEASONS_DATA } from '../../color-analysis';
import { BeautyCard } from '../../beauty-card';
import { RecommendationList } from '../../recommendation';
import { useSubscription } from '../../subscription';
import { ProfileSummary } from '../components/ProfileSummary';
import { HistoryList } from '../components/HistoryList';
import { SavedProducts } from '../components/SavedProducts';

export function DossierPage() {
  const { isAuthenticated, profile, updateProfile } = useAuth();
  const { hasLongTermDossier, upgradeTier } = useSubscription();
  const [history] = useLocalStorage(STORAGE_KEYS.HISTORY, []);
  const [savedProducts, setSavedProducts] = useLocalStorage(STORAGE_KEYS.SAVED_PRODUCTS, []);
  const [toastMsg, setToastMsg] = useState('');

  const activeSeason = SEASONS_DATA[profile?.seasonId] || SEASONS_DATA['soft-autumn'];

  const handleSelectHistory = (item) => {
    updateProfile({
      seasonId: item.seasonId,
      seasonName: item.seasonName,
      undertone: item.undertone,
      portraitUrl: item.portraitUrl || profile.portraitUrl,
    });
    setToastMsg(`Đã chuyển hồ sơ sang kết quả ${item.seasonName}`);
  };

  const handleRemoveSaved = (productId) => {
    setSavedProducts((prev) => prev.filter((p) => p.id !== productId));
    setToastMsg('Đã xóa sản phẩm khỏi danh sách yêu thích.');
  };

  return (
    <MainLayout mainClassName="pt-28 pb-space-xl px-margin-mobile md:px-margin">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <Reveal y={16}>
          <ProfileSummary profile={profile} season={activeSeason} />
        </Reveal>

        <Reveal delay={0.05}>
          <BeautyCard season={activeSeason} profile={profile} onNotify={setToastMsg} />
        </Reveal>

        <Reveal delay={0.05}>
          <RecommendationList seasonId={activeSeason.id} limit={3} />
        </Reveal>

        {!isAuthenticated ? (
          <div className="p-5 rounded-2xl bg-primary-fixed/35 border border-primary/30 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[24px]">bookmark_add</span>
              <div>
                <p className="font-label-md text-sm font-semibold text-on-surface">
                  Đăng nhập để lưu Hồ sơ Sắc diện &amp; Beauty Card lâu dài
                </p>
                <p className="font-body-sm text-xs text-on-surface-variant">
                  Kết quả vừa phân tích của bạn sẽ được giữ nguyên và đồng bộ vào tài khoản ngay sau khi đăng nhập.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/auth?redirect=studio/dossier"
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold hover:bg-primary/90"
              >
                Đăng nhập để lưu hồ sơ
              </Link>
              <Link
                to="/studio/cosmetics"
                className="px-5 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-on-surface text-xs font-semibold hover:bg-surface-container"
              >
                Xem gợi ý Mỹ phẩm →
              </Link>
            </div>
          </div>
        ) : (
          <>
            {!hasLongTermDossier && (
              <div className="p-4 sm:p-5 rounded-2xl bg-primary-fixed/35 border border-primary/30 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-[22px]">workspace_premium</span>
                  <div>
                    <p className="font-label-md text-xs font-semibold text-on-surface">
                      Lưu hồ sơ dài hạn &amp; quản lý tủ mỹ phẩm
                    </p>
                    <p className="font-body-sm text-xs text-on-surface-variant">
                      Nâng cấp Premium (99.000₫/tháng) hoặc Gói năm (399.000₫/năm) để lưu lịch sử không giới hạn.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    upgradeTier('premium');
                    setToastMsg('Đã mở khóa gói Premium!');
                  }}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-semibold hover:bg-primary/90"
                >
                  Mở khóa Premium
                </button>
              </div>
            )}

            <Reveal delay={0.05}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <HistoryList history={history} onSelectHistory={handleSelectHistory} />
                <SavedProducts products={savedProducts} onRemove={handleRemoveSaved} />
              </div>
            </Reveal>
          </>
        )}
      </div>

      <Toast
        message={toastMsg}
        isVisible={Boolean(toastMsg)}
        onClose={() => setToastMsg('')}
      />
    </MainLayout>
  );
}
