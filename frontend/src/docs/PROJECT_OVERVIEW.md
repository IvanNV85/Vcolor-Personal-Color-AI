# V-color MVP — Tổng Hợp Tài Liệu Dự Án (Agent Handoff)

> Tài liệu này tổng hợp kiến trúc, cấu trúc file, hệ thống thiết kế, luồng dữ liệu và các quy ước kỹ thuật của dự án **V-color** (Personal Color AI) để các AI agent hoặc lập trình viên mới có thể nắm bắt ngay toàn bộ ngữ cảnh.

---

## 1. Tổng Quan Sản Phẩm & Định Vị
- **Tên thương hiệu:** `V-color` (Tagline: `Personal Color AI`)
- **Mục tiêu:** Nền tảng phân tích sắc màu cá nhân (Personal Color Analysis) ứng dụng AI giúp người dùng xác định Undertone, phân loại theo hệ 4 mùa / 12 tiểu hệ sắc ký, thử vải màu (draping) và gợi ý mỹ phẩm phù hợp.
- **Phân khúc & Giọng văn:** Hướng tới người dùng phổ thông/bình dân (mức giá tham chiếu ~29k–39k/tháng). **Không** dùng thuật ngữ xa xỉ, đắt đỏ (tránh các từ như *Haute Colorimétrie*, *Haute Couture*, *Lumière Palette*, *Vibe Color*). Giữ giọng văn thân thiện, tinh tế, dễ tiếp cận.
- **Ngôn ngữ giao diện:** Tiếng Việt (`lang="vi"`).

---

## 2. Tech Stack Hiện Tại
- **Core:** Pure HTML5, CSS3, Vanilla JavaScript (ES6+, IIFE modules — không dùng bundler).
- **Styling:** Tailwind CSS (load qua CDN) + custom config tại `js/config/tailwind.config.js` + stylesheet tùy chỉnh tại `css/main.css`.
- **3D Graphics:** Three.js `r147` (load qua CDN `three@0.147.0`) cho hiệu ứng Hero 3D (`hero_three.js`) + fallback 2D Canvas (`hero_canvas.js`).
- **Fonts & Icons:** Google Fonts (`Playfair Display` cho tiêu đề, `Plus Jakarta Sans` cho body/label) và `Material Symbols Outlined`.
- **Lưu trữ dữ liệu (Client-side):** `localStorage` (chưa kết nối backend API).

---

## 3. Cấu Trúc Thư Mục & Chức Năng Từng File

```text
VcolorMVP/
├── index.html                      # Trang chủ (Hero 3D, Bánh xe 12 mùa, Quiz 30s, Gói thành viên)
├── home_page.html                  # Bản sao đồng bộ của index.html (PHẢI giữ đồng bộ sau khi sửa index.html)
├── README.md                       # Giới thiệu chung dự án
├── docs/
│   ├── DESIGN.md                   # Tài liệu hệ thống thiết kế gốc
│   └── PROJECT_OVERVIEW.md         # Tài liệu tổng hợp cho agent (file này)
├── css/
│   └── main.css                    # Reset, animation, style bánh xe sắc ký, quiz, responsive & touch target
├── assets/
│   ├── icons/
│   │   └── vcolor-logo.svg         # Logo chính thức của V-color
│   └── images/
│       ├── portraits/
│       │   └── thao_linh_soft_autumn.jpg
│       └── products/               # prod_chanel.jpg, prod_dior.jpg, prod_nars.jpg, prod_romand.jpg, prod_sulwhasoo.jpg, prod_ysl.jpg
├── pages/
│   ├── auth.html                   # Trang Đăng nhập & Đăng ký (tab switching, validation, social login UI)
│   ├── studio.html                 # Studio Phân tích AI (upload ảnh, hiệu ứng quét laser, lưu hồ sơ)
│   ├── dossier.html                # Hồ sơ Sắc diện cá nhân [Protected Route]
│   └── cosmetics.html              # Trợ lý Mỹ phẩm & Cố vấn AI [Protected Route]
└── js/
    ├── main.js                     # Entry point: khởi tạo slider, modal, navigation, đồng bộ avatar
    ├── config/
    │   └── tailwind.config.js      # Design tokens (colors, spacing, fonts, fontSize)
    └── modules/
        ├── auth.js                 # Logic đăng ký, đăng nhập, lưu session & sync profile
        ├── auth_guard.js           # Bảo vệ route dossier.html & cosmetics.html; nút Login/Logout trên header
        ├── beauty_lab.js           # Dữ liệu 12 tiểu hệ sắc ký, bánh xe 360°, quiz 30s, toggle bảng giá
        ├── hero_three.js           # Scene Three.js: lụa GLSL, bụi sắc tố, 4 mỹ phẩm 3D tương tác raycaster
        ├── hero_canvas.js          # Fallback 2D Canvas khi WebGL không khả dụng hoặc prefers-reduced-motion
        ├── mobile_nav.js           # Ngăn kéo điều hướng mobile (hamburger + slide-in drawer + auth sync)
        ├── modal.js                # Điều khiển modal xem video giới thiệu
        ├── navigation.js           # Highlight active nav links & điều hướng
        └── slider.js               # Split-view Draping Slider so sánh trước/sau
```

---

## 4. Hệ Thống Thiết Kế (Design System)

Định nghĩa tại `js/config/tailwind.config.js`:

- **Màu sắc chủ đạo (Material-style warm palette):**
  - `primary`: `#775a19` | `primary-container`: `#c5a059` (Champagne Gold)
  - `primary-fixed`: `#ffdea5` | `inverse-primary`: `#e9c176`
  - `surface` / `background`: `#fbf9f5` (Kem ấm)
  - `surface-container-low`: `#f5f3ef` | `surface-container`: `#efeeea` | `surface-container-lowest`: `#ffffff`
  - `on-surface`: `#1b1c1a` | `on-surface-variant`: `#4e4639` | `outline`: `#7f7667`
  - `secondary-container`: `#eedfe1`
- **Typography:**
  - Tiêu đề (`display-lg`, `headline-lg/md/sm`): `Playfair Display`
  - Nội dung & nhãn (`body-lg/md/sm`, `label-md/sm`): `Plus Jakarta Sans`
- **Spacing & Layout tokens:**
  - Container padding chuẩn: `px-margin-mobile md:px-margin` (`1.25rem` mobile / `3rem` desktop)
  - Grid gap chuẩn: `gap-gutter` (`1.5rem`)
  - Spacing scale: `space-xs` (`0.25rem`), `space-sm` (`0.5rem`), `space-md` (`1rem`), `space-lg` (`1.75rem`), `space-xl` (`2.5rem`)
  - Header cố định: chiều cao `h-20` đồng nhất trên tất cả các trang.

---

## 5. Trạng Thái Lưu Trữ (`localStorage`) & Phân Quyền

| Key | Mục đích | Ghi chú |
| :--- | :--- | :--- |
| `vibeColor_accounts` | Danh sách tài khoản đã đăng ký (`[{ name, email, password, ... }]`) | Tạo/đọc bởi `auth.js` |
| `vibeColor_authUser` | Phiên đăng nhập hiện tại (`{ name, email, ... }`) | Xóa khi bấm Đăng xuất |
| `vibeColor_userProfile` | Hồ sơ sắc diện từ Studio (tên, mùa sắc ký, `portraitUrl`) | Đồng bộ avatar trên header & `dossier.html` |

### Cơ chế Route Guard (`js/modules/auth_guard.js`)
- **Trang công khai:** `index.html`, `home_page.html`, `pages/auth.html`, `pages/studio.html`.
- **Trang được bảo vệ (`PROTECTED_PAGES`):** `dossier.html`, `cosmetics.html`.
- Khi chưa có `vibeColor_authUser`:
  - Truy cập trực tiếp sẽ redirect ngay sang `pages/auth.html?redirect=<tên_trang>`.
  - Click vào link tới trang bảo vệ bị chặn và chuyển hướng qua trang đăng nhập.
  - Link điều hướng trên desktop (`header nav`) và mobile drawer (`mobile_nav.js`) tự động gắn icon ổ khóa (`lock`).

---

## 6. Tính Năng Nổi Bật & Tương Tác Chính
1. **Hero 3D Tương Tác (`hero_three.js`):**
   - 4 mô hình mỹ phẩm 3D procedural (Son thỏi, Bảng mắt 9 ô, Phấn má/Cushion, Cọ phấn), dải lụa GLSL phản ứng gợn sóng theo con trỏ, và bụi sắc tố.
   - Hỗ trợ kéo xoay 360°, click nảy & đổi bảng màu theo mùa.
   - Tự động tối ưu trên mobile (`< 768px` giảm từ 160 xuống 65 hạt, `< 640px` thu gọn scale mỹ phẩm `0.54`).
2. **Bánh Xe 12 Tiểu Hệ Sắc Ký 360° & Quiz 30s (`beauty_lab.js`):**
   - Tương tác từng cánh màu trên SVG wheel để xem mô tả, 5 màu hợp nhất, màu cần tránh, kim loại trang sức và sản phẩm gợi ý.
   - Modal trắc nghiệm Undertone 3 bước (mạch máu cổ tay, phản ứng nắng, trang sức).
3. **Responsive & Mobile UX (`mobile_nav.js` + `css/main.css`):**
   - Dưới breakpoint `xl`, thanh pill nav ẩn và thay bằng nút hamburger mở drawer trượt ngang.
   - Input đặt `font-size: 16px !important` tránh iOS auto-zoom; nút/vùng chạm trên mobile tối thiểu `44×44px`; chống tràn ngang bằng `overflow-x: clip`.

---

## 7. Quy Ước Bắt Buộc Khi Chỉnh Sửa (Dành Cho Agent)
1. **Đồng bộ `home_page.html`:** Mọi thay đổi trên `index.html` phải được copy sang `home_page.html`:
   ```powershell
   Copy-Item -Path 'index.html' -Destination 'home_page.html' -Force
   ```
2. **Giữ đúng định vị thương hiệu:** Luôn dùng `V-color` và `Personal Color AI`; không dùng từ ngữ xa xỉ hay tên thương hiệu cũ.
3. **Không phá vỡ đường dẫn tương đối:** Các file trong `pages/` dùng tiền tố `../` cho CSS, JS và assets; `index.html` dùng đường dẫn trực tiếp từ root.
4. **Quy ước Git Commit:** Dùng Conventional Commits (`feat(...)`, `fix(...)`, `style(...)`, `docs(...)`).

