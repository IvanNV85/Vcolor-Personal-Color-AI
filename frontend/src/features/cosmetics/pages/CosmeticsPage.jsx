import { useState, useMemo } from 'react';
import { MainLayout } from '../../../components/layout';
import { Modal, Toast } from '../../../components/ui';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../../utils/storage';
import { useAuth } from '../../auth';
import { SeasonBadge, SEASONS_DATA } from '../../color-analysis';
import { WhyThisFits, ShadeSwatch } from '../../recommendation';
import { BuyButton } from '../../affiliate';
import { COSMETICS_CATALOG } from '../data/cosmeticsData';
import { FilterBar } from '../components/FilterBar';
import { ProductGrid } from '../components/ProductGrid';

export function CosmeticsPage() {
  const { profile } = useAuth();
  const activeSeason = SEASONS_DATA[profile?.seasonId] || SEASONS_DATA['soft-autumn'];

  const [brand, setBrand] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [category, setCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const [savedProducts, setSavedProducts] = useLocalStorage(STORAGE_KEYS.SAVED_PRODUCTS, []);

  const brands = useMemo(
    () => Array.from(new Set(COSMETICS_CATALOG.map((p) => p.brand))),
    []
  );

  const filteredProducts = useMemo(() => {
    return COSMETICS_CATALOG.filter((p) => {
      if (brand !== 'all' && p.brand !== brand) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (priceRange === '100-300' && (p.price < 100000 || p.price > 300000)) return false;
      if (priceRange === '300-1000' && (p.price <= 300000 || p.price > 1000000)) return false;
      if (priceRange === '1000+' && p.price <= 1000000) return false;
      return true;
    }).sort((a, b) => {
      // Lipstick first ('son')
      if (a.category === 'son' && b.category !== 'son') return -1;
      if (a.category !== 'son' && b.category === 'son') return 1;
      const aMatchSeason = a.seasons.includes(activeSeason.id) ? 1 : 0;
      const bMatchSeason = b.seasons.includes(activeSeason.id) ? 1 : 0;
      if (aMatchSeason !== bMatchSeason) return bMatchSeason - aMatchSeason;
      return b.matchRate - a.matchRate;
    });
  }, [brand, category, priceRange, activeSeason.id]);

  const savedIds = useMemo(() => savedProducts.map((p) => p.id), [savedProducts]);

  const handleToggleSave = (product) => {
    const exists = savedIds.includes(product.id);
    if (exists) {
      setSavedProducts((prev) => prev.filter((p) => p.id !== product.id));
      setToastMsg(`Đã bỏ lưu ${product.name}`);
    } else {
      setSavedProducts((prev) => [product, ...prev]);
      setToastMsg(`Đã lưu ${product.name} vào Hồ sơ Sắc diện`);
    }
  };

  return (
    <MainLayout mainClassName="pt-28 pb-space-xl px-margin-mobile md:px-margin">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-label-sm text-[11px] uppercase tracking-widest text-primary font-semibold block mb-1">
              Trợ Lý Mỹ Phẩm AI
            </span>
            <h1 className="font-headline-lg text-3xl sm:text-4xl text-on-surface">
              Danh Mục Mỹ Phẩm Chuẩn Tone
            </h1>
            <p className="font-body-md text-on-surface-variant mt-1">
              Ưu tiên gợi ý son môi &amp; sản phẩm phù hợp nhất với sắc diện của bạn.
            </p>
          </div>
          <SeasonBadge season={activeSeason} />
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

        <ProductGrid
          products={filteredProducts}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectProduct={setSelectedProduct}
        />
      </div>

      {/* Product Detail Modal */}
      <Modal
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        maxWidth="max-w-2xl"
      >
        {selectedProduct && (
          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
                  {selectedProduct.brand} · {selectedProduct.categoryLabel}
                </span>
                <h2 className="font-headline-md text-2xl text-on-surface font-semibold mt-1">
                  {selectedProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-60 rounded-2xl object-cover bg-surface-container"
              />
              <div className="flex flex-col gap-3">
                <div className="font-headline-md text-2xl text-primary font-bold">
                  {selectedProduct.priceLabel}
                </div>
                <ShadeSwatch hex={selectedProduct.shadeHex} name={selectedProduct.shadeName} />
                <WhyThisFits
                  reason={selectedProduct.reason}
                  matchRate={selectedProduct.matchRate}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant/20">
              <BuyButton
                productId={selectedProduct.id}
                productName={selectedProduct.name}
                url={selectedProduct.shopeeUrl}
                platform="shopee"
                showCount
                className="flex-1"
              />
              <BuyButton
                productId={`${selectedProduct.id}-tiktok`}
                productName={selectedProduct.name}
                url={selectedProduct.tiktokUrl}
                platform="tiktok"
                className="flex-1 bg-inverse-surface text-inverse-on-surface hover:bg-black"
              />
            </div>
          </div>
        )}
      </Modal>

      <Toast
        message={toastMsg}
        isVisible={Boolean(toastMsg)}
        onClose={() => setToastMsg('')}
      />
    </MainLayout>
  );
}
