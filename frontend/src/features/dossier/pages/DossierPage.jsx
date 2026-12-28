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
  const [activeTab, setActiveTab] = useState('history');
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
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block mb-1">
              Studio AI · Bước 2/3
            </span>
            <h1 className="font-headline-lg text-3xl sm:text-4xl text-on-surface">
              Hồ Sơ Sắc Diện Cá Nhân
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/studio"
              className="px-4 py-2.5 rounded-full bg-surface-container-low border border-outline-variant/40 text-on-surface font-sans text-xs font-semibold hover:bg-surface-container inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">auto_fix_high</span>
              <span>Quét lại</span>
            </Link>
            <Link
              to="/studio/cosmetics"
              className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-sans text-xs font-semibold hover:bg-primary/90 shadow-sm inline-flex items-center gap-1.5"
            >
              <span>Bước 3: Xem Mỹ phẩm</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5">
            <ProfileSummary profile={profile} season={activeSeason} />
          </div>
          <div className="lg:col-span-7">
            <BeautyCard season={activeSeason} profile={profile} onNotify={setToastMsg} />
          </div>
        </div>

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
            <Link
              to="/auth?redirect=studio/dossier"
              className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-semibold hover:bg-primary/90"
            >
              Đăng nhập để lưu hồ sơ
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {!hasLongTermDossier && (
              <div className="p-4 rounded-2xl bg-primary-fixed/35 border border-primary/30 flex flex-wrap items-center justify-between gap-3">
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

            <div className="flex items-center gap-2 border-b border-outline-variant/25 pb-3">
              {[
                { id: 'history', label: `Lịch sử phân tích (${history.length})` },
                { id: 'saved', label: `Mỹ phẩm đã lưu (${savedProducts.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full font-sans text-xs font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'history' ? (
              <HistoryList history={history} onSelectHistory={handleSelectHistory} />
            ) : (
              <SavedProducts products={savedProducts} onRemove={handleRemoveSaved} />
            )}
          </div>
        )}

        <Reveal delay={0.05}>
          <RecommendationList seasonId={activeSeason.id} limit={3} />
        </Reveal>
      </div>

      <Toast message={toastMsg} isVisible={Boolean(toastMsg)} onClose={() => setToastMsg('')} />
    </MainLayout>
  );
}
