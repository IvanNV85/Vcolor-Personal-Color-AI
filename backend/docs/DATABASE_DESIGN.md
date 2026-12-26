# Tài liệu Thiết kế Cơ sở dữ liệu — V-Color Backend

> **Hệ quản trị:** PostgreSQL  
> **Quản lý schema:** Flyway (`src/main/resources/db/migration/Vn__mo_ta.sql`)  
> **Chế độ Hibernate:** `spring.jpa.hibernate.ddl-auto=validate`

---

## 1. Sơ đồ quan hệ thực thể (ERD)

```mermaid
erDiagram
    users ||--o{ refresh_tokens : "has"
    users ||--o{ color_analyses : "owns"
    users ||--o{ beauty_cards : "owns"
    users ||--o{ saved_products : "saves"
    users ||--o{ click_events : "triggers"
    users ||--o{ user_subscriptions : "subscribes"

    products ||--o{ product_shades : "has"
    product_shades ||--o{ recommendations : "recommended_in"
    product_shades ||--o{ saved_products : "saved_as"
    product_shades ||--o{ affiliate_links : "sold_via"

    color_analyses ||--o{ recommendations : "generates"
    color_analyses ||--o{ beauty_cards : "visualized_by"

    affiliate_links ||--o{ click_events : "records"
    subscription_plans ||--o{ user_subscriptions : "assigned_to"

    users {
        bigint id PK
        varchar email UK
        varchar password_hash
        varchar full_name
        varchar role
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    refresh_tokens {
        bigint id PK
        bigint user_id FK
        varchar token_hash UK
        timestamptz expires_at
        boolean revoked
        timestamptz created_at
    }

    products {
        bigint id PK
        varchar brand
        varchar name
        varchar category
        integer price_vnd
        text image_url
        boolean is_sponsored
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    product_shades {
        bigint id PK
        bigint product_id FK
        varchar shade_code
        varchar shade_name
        char shade_hex
        text description
        boolean is_active
    }

    affiliate_links {
        bigint id PK
        bigint product_shade_id FK
        varchar platform
        text target_url
        boolean is_official_store
        boolean is_available
        timestamptz last_checked_at
    }

    click_events {
        bigint id PK
        bigint affiliate_link_id FK
        bigint user_id FK
        timestamptz clicked_at
    }

    color_analyses {
        bigint id PK
        bigint user_id FK
        varchar skin_tone
        varchar undertone
        varchar contrast_level
        varchar season_code
        varchar analyzer_type
        numeric confidence_score
        timestamptz biometric_consent_at
        timestamptz created_at
    }

    tone_shade_rules {
        bigint id PK
        varchar season_code
        varchar undertone
        varchar palette_group
        text reason_template
        integer priority
    }

    recommendations {
        bigint id PK
        bigint analysis_id FK
        bigint product_shade_id FK
        integer match_rate
        text reason
        smallint user_rating
        timestamptz created_at
    }

    beauty_cards {
        bigint id PK
        bigint user_id FK
        bigint analysis_id FK
        varchar share_slug UK
        jsonb palette_hexes
        integer budget_min_vnd
        integer budget_max_vnd
        boolean is_public
        timestamptz created_at
        timestamptz updated_at
    }

    saved_products {
        bigint id PK
        bigint user_id FK
        bigint product_shade_id FK
        varchar status
        timestamptz created_at
    }

    subscription_plans {
        bigint id PK
        varchar code UK
        varchar name
        integer price_vnd
        integer duration_days
        jsonb features
    }

    user_subscriptions {
        bigint id PK
        bigint user_id FK
        bigint plan_id FK
        varchar status
        integer remaining_credits
        timestamptz started_at
        timestamptz expires_at
    }
```

---

## 2. Chi tiết các bảng theo từng module

### 2.1. Module `auth` & `user` (`V2__create_users_and_auth.sql`)

#### `users`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `email` | `VARCHAR(255)` | `UNIQUE, NOT NULL` | Email đăng nhập (chuẩn hóa chữ thường) |
| `password_hash` | `VARCHAR(255)` | `NOT NULL` | Mật khẩu đã băm bằng BCrypt |
| `full_name` | `VARCHAR(120)` | `NOT NULL` | Họ và tên hiển thị |
| `role` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'USER'` | `USER`, `ADMIN` |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT TRUE` | Trạng thái hoạt động tài khoản |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm tạo |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm cập nhật |

#### `refresh_tokens`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `user_id` | `BIGINT` | `FK -> users(id), NOT NULL` | Chủ sở hữu token |
| `token_hash` | `VARCHAR(255)` | `UNIQUE, NOT NULL` | Hash của refresh token |
| `expires_at` | `TIMESTAMPTZ` | `NOT NULL` | Thời điểm hết hạn |
| `revoked` | `BOOLEAN` | `NOT NULL, DEFAULT FALSE` | Đã thu hồi hay chưa |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm tạo |

---

### 2.2. Module `product` & `affiliate` (`V3__create_products_and_affiliate.sql`)

#### `products`
> Tập trung trước vào phân khúc 100.000–300.000 VNĐ và nhóm son môi (`LIPSTICK`).

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `brand` | `VARCHAR(100)` | `NOT NULL` | Thương hiệu (Rom&nd, BBIA, ...) |
| `name` | `VARCHAR(200)` | `NOT NULL` | Tên dòng sản phẩm |
| `category` | `VARCHAR(40)` | `NOT NULL` | `LIPSTICK`, `FOUNDATION`, `BLUSH`, `EYESHADOW` |
| `price_vnd` | `INTEGER` | `NOT NULL, CHECK (price_vnd >= 0)` | Giá bán tham chiếu (VNĐ) |
| `image_url` | `TEXT` | | Ảnh sản phẩm catalog |
| `is_sponsored` | `BOOLEAN` | `NOT NULL, DEFAULT FALSE` | Đánh dấu vị trí tài trợ B2B (tách biệt gợi ý khách quan) |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT TRUE` | Đang hiển thị hay ẩn |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm tạo |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm cập nhật |

#### `product_shades`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `product_id` | `BIGINT` | `FK -> products(id), NOT NULL` | Thuộc sản phẩm nào |
| `shade_code` | `VARCHAR(50)` | | Mã màu (`#04`, `#23`, ...) |
| `shade_name` | `VARCHAR(120)` | `NOT NULL` | Tên màu (`Vintage Ocean`, `Nucadamia`, ...) |
| `shade_hex` | `CHAR(7)` | `NOT NULL` | Mã màu HEX (`#9E3B33`) |
| `description` | `TEXT` | | Mô tả chất son/sắc độ |
| `is_active` | `BOOLEAN` | `NOT NULL, DEFAULT TRUE` | Còn bán hay không |

#### `affiliate_links`
> `{id}` của bảng này được dùng cho endpoint `GET /go/{id}`.

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | ID dùng cho `/go/{id}` |
| `product_shade_id` | `BIGINT` | `FK -> product_shades(id), NOT NULL` | Gắn với mã màu sản phẩm |
| `platform` | `VARCHAR(30)` | `NOT NULL` | `SHOPEE`, `TIKTOK_SHOP` |
| `target_url` | `TEXT` | `NOT NULL` | URL đích gian hàng chính hãng |
| `is_official_store` | `BOOLEAN` | `NOT NULL, DEFAULT TRUE` | Có phải gian hàng chính hãng/xác minh |
| `is_available` | `BOOLEAN` | `NOT NULL, DEFAULT TRUE` | Trạng thái link còn hoạt động |
| `last_checked_at` | `TIMESTAMPTZ` | | Lần kiểm tra link gần nhất |

#### `click_events`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `affiliate_link_id` | `BIGINT` | `FK -> affiliate_links(id), NOT NULL` | Link được click |
| `user_id` | `BIGINT` | `FK -> users(id)` | Có thể `NULL` nếu khách chưa đăng nhập |
| `clicked_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm click |

---

### 2.3. Module `analysis`, `recommendation` & `beautycard` (`V4__create_analysis_and_recommendations.sql`)

#### `color_analyses`
> **Bảo mật & Luật 91/2025/QH15:** Không lưu cột ảnh selfie; ảnh xử lý xong phải xóa ngay trong `try/finally`. Tách riêng `skin_tone` và `undertone` theo đúng đặc tả nghiệp vụ.

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `user_id` | `BIGINT` | `FK -> users(id)` | Có thể `NULL` với lượt quét thử |
| `skin_tone` | `VARCHAR(40)` | `NOT NULL` | Độ sáng bề mặt da (`FAIR`, `LIGHT`, `MEDIUM`, `TAN`, `DEEP`) |
| `undertone` | `VARCHAR(20)` | `NOT NULL` | Sắc độ nền (`WARM`, `COOL`, `NEUTRAL`) |
| `contrast_level` | `VARCHAR(20)` | `NOT NULL` | Độ tương phản (`LOW`, `MEDIUM`, `HIGH`) |
| `season_code` | `VARCHAR(40)` | `NOT NULL` | Nhóm mùa (`SPRING`, `SUMMER`, `AUTUMN`, `WINTER` hoặc `soft-autumn`...) |
| `analyzer_type` | `VARCHAR(30)` | `NOT NULL` | `RULE_BASED` hoặc `AI` |
| `confidence_score` | `NUMERIC(5,2)` | | Độ tự tin của phân tích (`0.00`–`100.00`) |
| `biometric_consent_at` | `TIMESTAMPTZ` | `NOT NULL` | Thời điểm user xác nhận đồng ý xử lý ảnh |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm phân tích |

#### `tone_shade_rules`
> Tập trung quy tắc "tone/mùa nào hợp dải màu nào" tại một nơi.

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `season_code` | `VARCHAR(40)` | `NOT NULL` | Mã mùa áp dụng |
| `undertone` | `VARCHAR(20)` | `NOT NULL` | `WARM`, `COOL`, `NEUTRAL` |
| `palette_group` | `VARCHAR(60)` | `NOT NULL` | Nhóm màu gợi ý (vd: `MUTED_TERRACOTTA`, `MLBB_ROSE`) |
| `reason_template` | `TEXT` | `NOT NULL` | Mẫu giải thích Explainable AI |
| `priority` | `INTEGER` | `NOT NULL, DEFAULT 0` | Thứ tự ưu tiên |

#### `recommendations`
> Chỉ tham chiếu tới `product_shades` có sẵn trong DB; tuyệt đối không để AI tự bịa sản phẩm hoặc giá.

| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `analysis_id` | `BIGINT` | `FK -> color_analyses(id), NOT NULL` | Thuộc kết quả phân tích nào |
| `product_shade_id` | `BIGINT` | `FK -> product_shades(id), NOT NULL` | Mã màu sản phẩm được gợi ý |
| `match_rate` | `INTEGER` | `NOT NULL, CHECK (match_rate BETWEEN 0 AND 100)` | Điểm phù hợp (%) |
| `reason` | `TEXT` | `NOT NULL` | Giải thích Explainable AI cho người dùng |
| `user_rating` | `SMALLINT` | `CHECK (user_rating BETWEEN 1 AND 5)` | Đánh giá phản hồi của user |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm tạo gợi ý |

#### `beauty_cards`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `user_id` | `BIGINT` | `FK -> users(id), NOT NULL` | Chủ sở hữu |
| `analysis_id` | `BIGINT` | `FK -> color_analyses(id), NOT NULL` | Kết quả phân tích nguồn |
| `share_slug` | `VARCHAR(64)` | `UNIQUE, NOT NULL` | Mã chia sẻ thẻ công khai |
| `palette_hexes` | `JSONB` | `NOT NULL` | Danh sách mã màu HEX cá nhân |
| `budget_min_vnd` | `INTEGER` | | Ngân sách tối thiểu |
| `budget_max_vnd` | `INTEGER` | | Ngân sách tối đa |
| `is_public` | `BOOLEAN` | `NOT NULL, DEFAULT FALSE` | Cho phép chia sẻ hay không |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm tạo |
| `updated_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm cập nhật |

#### `saved_products`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `user_id` | `BIGINT` | `FK -> users(id), NOT NULL` | Người dùng |
| `product_shade_id` | `BIGINT` | `FK -> product_shades(id), NOT NULL` | Mã màu sản phẩm |
| `status` | `VARCHAR(30)` | `NOT NULL, DEFAULT 'WISHLIST'` | `WISHLIST` (đã lưu) hoặc `OWNED` (tủ đồ) |
| `created_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Thời điểm lưu |

---

### 2.4. Module `subscription` (`V5__create_subscriptions.sql`)

#### `subscription_plans`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `code` | `VARCHAR(40)` | `UNIQUE, NOT NULL` | `FREEMIUM`, `PAY_PER_USE`, `PREMIUM_MONTHLY`, `PREMIUM_ANNUAL` |
| `name` | `VARCHAR(100)` | `NOT NULL` | Tên gói |
| `price_vnd` | `INTEGER` | `NOT NULL` | `0`, `49000`, `99000`, `399000` |
| `duration_days` | `INTEGER` | | `NULL` (Freemium/Pay-per-use), `30`, `365` |
| `features` | `JSONB` | `NOT NULL` | Cấu hình quyền lợi gói |

#### `user_subscriptions`
| Cột | Kiểu dữ liệu | Ràng buộc | Mô tả |
|---|---|---|---|
| `id` | `BIGINT` | `PK, IDENTITY` | Khóa chính |
| `user_id` | `BIGINT` | `FK -> users(id), NOT NULL` | Người dùng |
| `plan_id` | `BIGINT` | `FK -> subscription_plans(id), NOT NULL` | Gói đã đăng ký |
| `status` | `VARCHAR(30)` | `NOT NULL` | `ACTIVE`, `EXPIRED`, `CANCELLED` |
| `remaining_credits` | `INTEGER` | | Số lượt còn lại (dùng cho `PAY_PER_USE`) |
| `started_at` | `TIMESTAMPTZ` | `NOT NULL, DEFAULT NOW()` | Ngày bắt đầu |
| `expires_at` | `TIMESTAMPTZ` | | Ngày hết hạn |
