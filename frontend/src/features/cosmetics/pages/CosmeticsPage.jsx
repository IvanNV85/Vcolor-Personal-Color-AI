import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '../../../components/layout';
import { Toast } from '../../../components/ui';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../../utils/storage';
import { useAuth } from '../../auth';
import { SeasonBadge, SEASONS_DATA } from '../../color-analysis';
import { COSMETICS_CATALOG } from '../data/cosmeticsData';
import { FilterBar } from '../components/FilterBar';
import { ProductGrid } from '../components/ProductGrid';
import { ProductDetailModal } from '../components/ProductDetailModal';

export function CosmeticsPage() {
  const { isAuthenticated, profile } = useAuth();
  const activeSeason = SEASONS_DATA[profile?.seasonId] || SEASONS_DATA['soft-autumn'];

  const [brand, setBrand] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [category, setCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const [savedProducts, setSavedProducts] = useLocalStorage(STORAGE_KEYS.SAVED_PRODUCTS, []);

  const brands = useMemo(() => Array.from(new Set(COSMETICS_CATALOG.map((p) => p.brand))), []);

  const filteredProducts = useMemo(() => {
    return COSMETICS_CATALOG.filter((p) => {
      if (brand !== 'all' && p.brand !== brand) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (priceRange === '100-300' && (p.price < 100000 || p.price > 300000)) return false;
      if (priceRange === '300-1000' && (p.price <= 300000 || p.price > 1000000)) return false;
      if (priceRange === '1000+' && p.price <= 1000000) return false;
      return true;
    }).sort((a, b) => {
      if (a.category === 'son' && b.category !== 'son') return -1;
      if (a.category !== 'son' && b.category === 'son') return 1;
      const aMatch = a.seasons.includes(activeSeason.id) ? 1 : 0;
      const bMatch = b.seasons.includes(activeSeason.id) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.matchRate - a.matchRate;
    });
  }, [brand, category, priceRange, activeSeason.id]);

  const savedIds = useMemo(() => savedProducts.map((p) => p.id), [savedProducts]);

  const handleToggleSave = (product) => {
    if (!isAuthenticated) {
      setToastMsg('Vui lòng đăng nhập để lưu sản phẩm vào Hồ sơ Sắc diện.');
      return;
    }
    const exists = savedIds.includes(product.id);
    setSavedProducts((prev) =>
      exists ? prev.filter((p) => p.id !== product.id) : [product, ...prev]
    );
    setToastMsg(
      exists ? `Đã bỏ lưu ${product.name}` : `Đã lưu ${product.name} vào Hồ sơ Sắc diện`
    );
  };

  const visibleProducts = isAuthenticated ? filteredProducts : filteredProducts.slice(0, 3);
  const unlockPct = filteredProducts.length
    ? Math.round((visibleProducts.length / filteredProducts.length) * 100)
    : 100;

  return (
    <MainLayout mainClassName="pt-28 pb-space-xl px-margin-mobile md:px-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block mb-1">
              Studio AI · Bước 3/3
            </span>
            <h1 className="font-headline-lg text-3xl sm:text-4xl text-on-surface">
              Đề Xuất Mỹ Phẩm Chuẩn Tone
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/studio/dossier"
              className="px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant/40 text-on-surface font-sans text-xs font-semibold hover:bg-surface-container inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>Hồ sơ Sắc diện</span>
            </Link>
            <SeasonBadge season={activeSeason} />
          </div>
        </div>

        <FilterBar
          brand={brand}
          onBrandChange={setBrand}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          category={category}
          onCategoryChange={setCategory}
          brands={brands}
        />

        <p className="font-sans text-xs text-on-surface-variant">
          Đang hiển thị <strong className="text-on-surface">{visibleProducts.length}</strong> /{' '}
          {filteredProducts.length} sản phẩm phù hợp nhất với mùa{' '}
          <strong className="text-primary">{activeSeason.name}</strong>.
        </p>

        <ProductGrid
          products={visibleProducts}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectProduct={setSelectedProduct}
        />

        {!isAuthenticated && filteredProducts.length > 3 && (
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-container-low border border-primary/25 text-center flex flex-col items-center gap-3">
            <div className="w-full max-w-xs">
              <div className="flex justify-between font-sans text-[11px] text-on-surface-variant mb-1.5">
                <span>Bản dùng thử Freemium</span>
                <span className="font-semibold text-primary">
                  {visibleProducts.length} / {filteredProducts.length} sản phẩm
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: `${unlockPct}%` }} />
              </div>
            </div>

            <h2 className="font-headline-sm text-xl text-on-surface font-semibold pt-1">
              Mở khóa trọn bộ {filteredProducts.length} mỹ phẩm chuẩn tone
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant max-w-lg">
              Đăng nhập miễn phí để xem toàn bộ danh mục son, má hồng, phấn mắt và lưu sản phẩm yêu thích vào Hồ sơ Sắc diện.
            </p>
            <Link
              to="/auth?redirect=studio/cosmetics"
              className="mt-1 px-6 py-3 rounded-full bg-primary text-on-primary font-sans text-sm font-semibold hover:bg-primary/90"
            >
              Đăng nhập để mở khóa trọn bộ
            </Link>
          </div>
        )}
      </div>

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      <Toast message={toastMsg} isVisible={Boolean(toastMsg)} onClose={() => setToastMsg('')} />
    </MainLayout>
  );
}
