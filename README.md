# Vcolor

**Vcolor** là nền tảng Beauty-Tech ứng dụng AI phân tích **Personal Color** từ ảnh selfie (xác định skin tone, undertone, độ sáng, độ tương phản), từ đó gợi ý mỹ phẩm phù hợp (son môi, kem nền, má hồng) đang bán tại Việt Nam — kèm mã màu, mức giá và link mua trực tiếp trên Shopee/TikTok Shop.

> Dự án môn học **EXE101 — FPT University**, nhóm V-Color.

Ứng dụng gồm hai phần tách biệt: **Backend** (Spring Boot + PostgreSQL) và **Frontend** (React + Vite + Tailwind CSS).

---

## Tính năng chính

- 🎨 **Phân tích Personal Color bằng AI** — tải ảnh selfie, nhận kết quả undertone (ấm/lạnh/trung tính), tone da, độ tương phản.
- 🧾 **Beauty Card** — lưu kết quả phân tích, bảng màu cá nhân và khoảng ngân sách.
- 💄 **Gợi ý mỹ phẩm cá nhân hóa** — đối chiếu kết quả màu với cơ sở dữ liệu sản phẩm tại Việt Nam (son môi, kem nền/cushion, má hồng), kèm thương hiệu, mã màu, giá.
- 🧠 **Explainable AI** — giải thích rõ lý do một sản phẩm/màu sắc được gợi ý.
- 🛒 **Link mua hàng trực tiếp (Affiliate)** — dẫn tới gian hàng chính hãng trên Shopee/TikTok Shop.

<!-- TODO: cập nhật/xoá mục nào chưa triển khai thực tế trong bản hiện tại -->

---

## Cấu trúc dự án

```text
Vcolor_implement/
├── backend/          # REST API (Spring Boot 4, Java 21, PostgreSQL, Flyway, JWT)
├── frontend/         # SPA Client (React 19, Vite, Tailwind CSS, Three.js)
└── README.md
```

---

## Công nghệ sử dụng

### Backend (`backend/`)
- **Ngôn ngữ & Framework:** Java 21, Spring Boot 4.2.0
- **Cơ sở dữ liệu & Migration:** PostgreSQL, Spring Data JPA, Flyway
- **Bảo mật:** Spring Security, JWT (`jjwt`)
- **Tài liệu API:** SpringDoc OpenAPI (Swagger UI)
- **Build tool:** Maven (kèm `mvnw` / `mvnw.cmd`)

### Frontend (`frontend/`)
- **Core:** React 19, Vite 8
- **Routing & Styling:** React Router DOM 7, Tailwind CSS 3
- **Hiệu ứng & 3D:** Framer Motion, Lenis, Three.js
- **Linting:** Oxlint

---

## Yêu cầu môi trường

- **Java:** JDK 21+
- **Node.js:** v20+ (khuyến nghị v22+) và `npm`
- **Database:** PostgreSQL (tạo sẵn database tên `vcolor`, hoặc cấu hình qua biến môi trường)

---

## Hướng dẫn cài đặt & chạy dự án

### 1. Chạy Backend

Di chuyển vào thư mục `backend/`:

```powershell
cd backend
```

Cấu hình biến môi trường (tùy chọn — nếu không đặt sẽ dùng giá trị mặc định cho môi trường dev trong `src/main/resources/application.properties`):

| Biến môi trường | Mô tả | Mặc định (dev) |
|---|---|---|
| `DB_URL` | JDBC URL của PostgreSQL | `jdbc:postgresql://localhost:5432/vcolor` |
| `DB_USERNAME` | Tên đăng nhập PostgreSQL | `postgres` |
| `DB_PASSWORD` | Mật khẩu PostgreSQL | `postgres` |
| `JWT_SECRET` | Secret key ký JWT (tối thiểu 32 bytes ở prod) | Giá trị dev mặc định |
| `JWT_EXPIRATION_MS` | Thời hạn token (ms) | `86400000` (24h) |
| `CORS_ALLOWED_ORIGINS` | Origin được phép gọi API | `http://localhost:5173` |
| `AI_API_KEY` | API key dịch vụ AI bên ngoài <!-- TODO: ghi rõ dịch vụ, ví dụ OpenAI/Google Vision --> | *(trống)* |
| `MAX_UPLOAD_SIZE` | Giới hạn dung lượng file upload | `5MB` |

> ⚠️ `AI_API_KEY` bắt buộc phải có giá trị hợp lệ để tính năng phân tích Personal Color hoạt động. Đăng ký tài khoản tại <!-- TODO: link nhà cung cấp dịch vụ AI --> để lấy key.

**Khởi tạo database:**

```powershell
# Tạo database rỗng (PostgreSQL đã cài sẵn)
createdb vcolor
```

Flyway sẽ tự động chạy các migration script trong `backend/src/main/resources/db/migration/` khi backend khởi động lần đầu — không cần chạy thủ công.

Chạy ứng dụng bằng Maven Wrapper:

```powershell
# Windows
.\mvnw.cmd spring-boot:run

# macOS / Linux
./mvnw spring-boot:run
```

Backend mặc định chạy tại `http://localhost:8080`.  
Swagger UI (nếu bật): `http://localhost:8080/swagger-ui.html`

---

### 2. Chạy Frontend

Mở terminal mới và di chuyển vào thư mục `frontend/`:

```powershell
cd frontend
npm install
```

Tạo file `.env` trong thư mục `frontend/` (hoặc sao chép từ `.env.example` nếu có):

| Biến môi trường | Mô tả | Mặc định (dev) |
|---|---|---|
| `VITE_API_BASE_URL` | Địa chỉ gốc của Backend API | `http://localhost:8080` |

```powershell
npm run dev
```

Frontend mặc định chạy tại `http://localhost:5173`.

#### Các lệnh khác trong `frontend/`

```powershell
npm run build     # Build production ra thư mục dist/
npm run preview   # Xem trước bản build production
npm run lint      # Kiểm tra code với oxlint
```

---

## Quy ước Commit

Dự án khuyến khích sử dụng chuẩn **Conventional Commits** và tách riêng thay đổi theo scope:

- `feat(backend): ...` / `feat(frontend): ...` — Thêm tính năng mới
- `fix(backend): ...` / `fix(frontend): ...` — Sửa lỗi
- `refactor(...): ...` — Tái cấu trúc code
- `chore(...): ...` — Cấu hình, dependencies, `.gitignore`
- `docs: ...` — Cập nhật tài liệu

---

## Thành viên nhóm

<!-- TODO: điền tên 6 thành viên nhóm V-Color -->

## Giấy phép

Dự án được thực hiện cho mục đích học tập (EXE101, FPT University). <!-- TODO: thêm License nếu muốn public/portfolio hoá repo, ví dụ MIT -->
