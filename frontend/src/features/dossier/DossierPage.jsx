import { useState } from 'react';
import { MainLayout } from '../../components/layout';
import { Reveal, Toast } from '../../components/ui';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../utils/storage';
import { useAuth } from '../auth';
import { SEASONS_DATA } from '../color-analysis';
import { BeautyCard } from '../beauty-card';
import { RecommendationList } from '../recommendation';
import { ProfileSummary } from './ProfileSummary';
import { HistoryList } from './HistoryList';
import { SavedProducts } from './SavedProducts';

export function DossierPage() {
  const { profile, updateProfile } = useAuth();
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

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <HistoryList history={history} onSelectHistory={handleSelectHistory} />
            <SavedProducts products={savedProducts} onRemove={handleRemoveSaved} />
          </div>
        </Reveal>
      </div>

      <Toast
        message={toastMsg}
        isVisible={Boolean(toastMsg)}
        onClose={() => setToastMsg('')}
      />
    </MainLayout>
  );
}
