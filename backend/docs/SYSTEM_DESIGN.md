# Tài liệu Thiết kế Hệ thống (System Design) — V-Color

> **Phạm vi:** Kiến trúc tổng thể nền tảng V-Color (Frontend React + Backend Spring Boot + PostgreSQL/Supabase + Dịch vụ AI)  
> **Tài liệu liên quan:** [DATABASE_DESIGN.md](./DATABASE_DESIGN.md) | [backend-rules.md](../.agents/rules/backend-rules.md) | [V-Color_Nghiep-vu-website.md](../../frontend/src/docs/V-Color_Nghiep-vu-website.md)

---

## 1. Tổng quan & Mục tiêu kiến trúc

**V-Color** là nền tảng phân tích sắc màu cá nhân (Personal Color Analysis) và gợi ý mỹ phẩm (ưu tiên nhóm son môi phân khúc 100.000–300.000 VNĐ) kèm giải thích minh bạch (Explainable AI) và liên kết mua hàng chính hãng (Affiliate Shopee / TikTok Shop).

### Các nguyên tắc thiết kế cốt lõi
1. **Modular Monolith (theo domain):** Tách backend thành các module nghiệp vụ độc lập (`auth`, `user`, `analysis`, `recommendation`, `product`, `beautycard`, `affiliate`, `subscription`) dùng chung tầng hạ tầng `common`.
2. **Stateless REST API:** Xác thực bằng JWT (`Bearer Token`), không lưu session trên server để dễ dàng mở rộng ngang và triển khai cloud.
3. **Privacy by Design (Tuân thủ Luật 91/2025/QH15):** Ảnh selfie được xử lý như dữ liệu sinh trắc học — chỉ xử lý trong bộ nhớ hoặc file tạm và xóa ngay trong `try/finally`; database tuyệt đối không lưu ảnh selfie.
4. **Chống ảo giác AI (Grounded Recommendations):** AI chỉ đóng vai trò phân tích đặc điểm màu sắc (`ColorAnalyzer`); danh sách mỹ phẩm gợi ý, giá bán và mã màu bắt buộc phải truy vấn từ PostgreSQL.

---

## 2. Kiến trúc tổng thể (High-Level Architecture)

```mermaid
flowchart LR
    User["Người dùng (Browser / Mobile)"]
    FE["Frontend (React + Vite + Tailwind)"]
    BE["Backend API (Spring Boot 4.2 / Java 21)"]
    DB["PostgreSQL (Supabase / Local)"]
    AI["External AI Vision API"]
    Shop["Shopee / TikTok Shop"]

    User -->|"HTTPS"| FE
    FE -->|"REST JSON + JWT"| BE
    BE -->|"JPA / Flyway (SSL)"| DB
    BE -->|"Phân tích ảnh tạm (HTTPS)"| AI
    User -->|"GET /go/{id} -> 302 Redirect"| BE
    BE -.->|"Redirect tới gian hàng"| Shop
```

### Tech Stack
| Thành phần | Công nghệ | Ghi chú |
|---|---|---|
| **Frontend** | React, Vite, Tailwind CSS | SPA, gọi API qua CORS (`http://localhost:5173` ở dev) |
| **Backend** | Spring Boot 4.2.0, Java 21, Maven | Kiến trúc phân lớp: Controller → Service → Repository |
| **Bảo mật** | Spring Security, BCrypt, JJWT 0.13.0 | Stateless JWT, phân quyền mặc định yêu cầu đăng nhập |
| **Cơ sở dữ liệu** | PostgreSQL + Flyway + Spring Data JPA | `ddl-auto=validate`, quản lý schema bằng `Vn__*.sql` |
| **Tài liệu API** | Springdoc OpenAPI 3 (Swagger UI) | `/swagger-ui.html` hỗ trợ Bearer JWT |

---

## 3. Kiến trúc Backend (`com.vcolor`)

```text
com.vcolor
├── common/
│   ├── config/        # SecurityConfig, OpenApiConfig, JwtProperties, CorsProperties
│   ├── exception/     # GlobalExceptionHandler (@RestControllerAdvice), BusinessException, ErrorCode
│   ├── response/      # ErrorResponse {code, message}, PageResponse<T>
│   └── util/          # JwtTokenProvider, JwtAuthenticationFilter, ImageFileValidator
├── auth/              # Đăng ký, đăng nhập, cấp JWT
├── user/              # Hồ sơ người dùng (/api/v1/users/me)
├── analysis/          # Tiếp nhận selfie, ColorAnalyzer (RuleBasedAnalyzer / AiAnalyzer)
├── recommendation/    # ToneShadeRule + ghép sản phẩm trong DB + Explainable AI
├── product/           # Danh mục mỹ phẩm, mã màu (shades), phân trang Pageable
├── beautycard/        # Tạo, lưu, chia sẻ thẻ sắc diện cá nhân
├── affiliate/         # GET /go/{id}: ghi ClickEvent và redirect tới sàn TMĐT
└── subscription/      # Gói Freemium, Pay-per-use, Premium & feature gating
```

### Quy ước luồng xử lý chuẩn
- **Controller:** Mỏng — chỉ nhận DTO, kiểm tra `@Valid`, gọi Service và trả `ResponseEntity`.
- **Service:** Chứa toàn bộ logic nghiệp vụ, transaction (`@Transactional`), kiểm tra quyền và ném `BusinessException`.
- **Repository:** Chỉ truy vấn dữ liệu (Spring Data JPA / JPQL tham số hóa), tránh N+1 bằng `@EntityGraph` hoặc `JOIN FETCH`.
- **DTO & Error:** Không trả Entity ra ngoài API; mọi lỗi đi qua `GlobalExceptionHandler` trả về đúng `{ "code": "...", "message": "..." }`.

---

## 4. Các luồng nghiệp vụ chính (Sequence Diagrams)

### 4.1. Luồng Đăng ký / Đăng nhập & Gọi API bảo vệ (JWT)

```mermaid
sequenceDiagram
    actor U as Người dùng
    participant FE as Frontend
    participant Auth as AuthController / AuthService
    participant DB as PostgreSQL
    participant Filter as JwtAuthenticationFilter
    participant API as Protected Controller

    U->>FE: Nhập email, mật khẩu
    FE->>Auth: POST /api/v1/auth/login
    Auth->>DB: Tìm user theo email (ignore case)
    DB-->>Auth: User (passwordHash BCrypt)
    Auth->>Auth: Kiểm tra BCrypt & isActive
    Auth-->>FE: 200 OK { accessToken, tokenType, expiresInMs, user }

    FE->>API: GET /api/v1/users/me (Header Authorization Bearer)
    API->>Filter: Chặn request kiểm tra token
    Filter->>Filter: Xác thực chữ ký JWT_SECRET & hạn dùng
    Filter->>API: Gắn Authentication vào SecurityContext
    API->>DB: Truy vấn profile theo email từ Authentication
    DB-->>API: UserProfileResponse
    API-->>FE: 200 OK UserProfileResponse
```

### 4.2. Luồng Phân tích Selfie & Gợi ý Mỹ phẩm (Privacy-First)

```mermaid
sequenceDiagram
    actor U as Người dùng
    participant FE as Frontend
    participant AC as AnalysisController
    participant Val as ImageFileValidator
    participant CA as ColorAnalyzer
    participant Rec as RecommendationService
    participant DB as PostgreSQL

    U->>FE: Đồng ý điều khoản sinh trắc & tải ảnh selfie
    FE->>AC: POST /api/v1/analyses (MultipartFile + consent)
    AC->>Val: Kiểm tra kích thước (<= 5MB) & magic bytes (JPEG/PNG/WebP)
    AC->>CA: analyze(imageBytes)
    Note over CA: Xử lý trong RAM hoặc file tạm, luôn xóa trong try/finally
    CA-->>AC: skinTone, undertone, contrastLevel, seasonCode
    AC->>DB: Lưu ColorAnalysis (không lưu ảnh, có biometric_consent_at)
    AC->>Rec: Tìm sản phẩm phù hợp theo ToneShadeRule
    Rec->>DB: Truy vấn product_shades + affiliate_links còn hoạt động
    DB-->>Rec: Danh sách shade trong DB (100k-300k, ưu tiên son)
    Rec-->>FE: 200 OK { analysis, palette, recommendations (giá, màu, lý do) }
```

### 4.3. Luồng Mua hàng Affiliate (`GET /go/{id}`)

```mermaid
sequenceDiagram
    actor U as Người dùng
    participant FE as Frontend
    participant Aff as AffiliateController
    participant DB as PostgreSQL
    participant Shop as Shopee / TikTok Shop

    U->>FE: Bấm nút "Mua ngay"
    FE->>Aff: GET /go/{affiliateLinkId}
    Aff->>DB: Tìm affiliate_link (is_available = true)
    Aff->>DB: Ghi bản ghi ClickEvent (affiliate_link_id, user_id?, clicked_at)
    Aff-->>U: 302 Found (Location: target_url gian hàng chính hãng)
    U->>Shop: Chuyển hướng sang trang sản phẩm
```

---

## 5. Thiết kế API (Tóm tắt Endpoint theo giai đoạn)

| Nhóm | Endpoint | Quyền truy cập | Trạng thái |
|---|---|---|---|
| **Auth** | `POST /api/v1/auth/register`, `POST /api/v1/auth/login` | Public | Đã triển khai |
| **User** | `GET /api/v1/users/me` | JWT Required | Đã triển khai |
| **Product** | `GET /api/v1/products` (phân trang `Pageable`, lọc category/giá) | Public | Kế hoạch |
| **Affiliate** | `GET /go/{id}` (ghi `ClickEvent` + redirect) | Public | Kế hoạch |
| **Analysis** | `POST /api/v1/analyses`, `GET /api/v1/analyses` | JWT Required | Kế hoạch |
| **Recommendation** | `GET /api/v1/analyses/{id}/recommendations`, `POST /api/v1/saved-products` | JWT Required | Kế hoạch |
| **Beauty Card** | `POST /api/v1/beauty-cards`, `GET /api/v1/beauty-cards/{slug}` | JWT / Public (theo `is_public`) | Kế hoạch |
| **Subscription** | `GET /api/v1/subscriptions/plans`, `GET /api/v1/subscriptions/me` | Public / JWT | Kế hoạch |

---

## 6. Bảo mật & Quyền riêng tư

- **Mật khẩu & Token:** Mật khẩu băm bằng `BCryptPasswordEncoder`; `JWT_SECRET` đọc từ biến môi trường, không lưu cứng key production trong mã nguồn.
- **Phân quyền mặc định đóng:** `SecurityConfig` chỉ mở `PUBLIC_ENDPOINTS` (`/api/v1/auth/**`, `/api/v1/products/**`, `/go/**`, `/v3/api-docs/**`, `/swagger-ui/**`), toàn bộ endpoint khác mặc định `.authenticated()`.
- **CORS chặt chẽ:** Chỉ cho phép origin từ biến môi trường `CORS_ALLOWED_ORIGINS` (mặc định dev `http://localhost:5173`), không dùng `*` ở môi trường thật.
- **Kiểm soát Upload:** Giới hạn `5MB` ở tầng servlet và xác thực định dạng thực tế của ảnh bằng chữ ký byte đầu file (`ImageFileValidator`: JPEG, PNG, WebP).
- **Bảo vệ dữ liệu cá nhân & Log:** Không log mật khẩu, JWT, `AI_API_KEY`, dữ liệu cá nhân hoặc nội dung ảnh. `GlobalExceptionHandler` chỉ trả mã lỗi chuẩn `{code, message}`, không lộ stack trace.

---

## 7. Cấu hình môi trường & Triển khai

| Biến môi trường | Mục đích | Ví dụ |
|---|---|---|
| `DB_URL` | Chuỗi JDBC PostgreSQL (Session Pooler Supabase hoặc local) | `jdbc:postgresql://.../postgres?sslmode=require` |
| `DB_USERNAME` | Tên đăng nhập DB | `postgres.<project-ref>` |
| `DB_PASSWORD` | Mật khẩu DB | *(bí mật)* |
| `JWT_SECRET` | Khóa ký HMAC-SHA cho JWT (tối thiểu 32 ký tự) | *(bí mật)* |
| `JWT_EXPIRATION_MS` | Thời hạn JWT (ms) | `86400000` |
| `CORS_ALLOWED_ORIGINS` | Origin của Frontend được phép gọi API | `https://vcolor.vercel.app` |
| `MAX_UPLOAD_SIZE` | Dung lượng tối đa mỗi ảnh selfie | `5MB` |
| `AI_API_KEY` | API key của dịch vụ AI thị giác | *(bí mật)* |
