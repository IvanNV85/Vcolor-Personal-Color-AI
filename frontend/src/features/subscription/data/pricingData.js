export const PRICING_TIERS = [
  {
    id: 'freemium',
    badge: 'Khởi đầu',
    name: 'Freemium',
    price: '0₫',
    unit: '/ miễn phí',
    features: [
      'Phân tích Personal Color cơ bản (4 mùa)',
      '3 lượt quét thử mỗi ngày',
      'Xem 1 gợi ý sản phẩm mẫu',
      'Tạo Beauty Card cơ bản',
    ],
  },
  {
    id: 'pay-per-use',
    badge: 'Linh hoạt',
    name: 'Pay-per-use',
    price: '49.000₫',
    unit: '/ lượt',
    popular: true,
    features: [
      'Báo cáo màu sắc & tương phản chi tiết',
      'Mở khóa toàn bộ mã màu mỹ phẩm cụ thể',
      'Gợi ý theo phân khúc giá (100k–500k)',
      'Giải thích Explainable AI đầy đủ',
    ],
  },
  {
    id: 'premium',
    badge: 'Toàn diện',
    name: 'Premium',
    monthlyPrice: '99.000₫',
    annualPrice: '399.000₫',
    features: [
      'Quét Studio AI không giới hạn lượt',
      'Lưu hồ sơ Personal Color dài hạn',
      'Quản lý tủ mỹ phẩm cá nhân',
      'Gợi ý trang điểm theo mùa & dịp đặc biệt',
    ],
  },
];
