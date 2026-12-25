# V-Color — Tổng hợp Nghiệp vụ Website (từ Final Report)

> Tài liệu này tổng hợp các thông tin liên quan trực tiếp đến **nghiệp vụ (business logic) và tính năng** của website V-Color, trích lọc từ Final Report (Checkpoint cuối). Dùng làm tài liệu tham chiếu khi phát triển các tính năng tiếp theo trên nền tảng hiện có (https://vcolor.vercel.app/).

---

## 1. Định nghĩa cốt lõi hệ thống sử dụng

Đây là các định nghĩa chính thức mà team đã chốt — cần phản ánh đúng trong UI/copy và logic phân tích, tránh lệch nghĩa khi code:

| Khái niệm | Định nghĩa dùng trong V-Color |
|---|---|
| **Personal Color** | Quá trình phân tích đặc điểm màu sắc tự nhiên của một cá nhân (skin tone, undertone, độ tương phản tổng thể) để xác định nhóm màu phù hợp, chuyển thành gợi ý ứng dụng trong mỹ phẩm/trang phục/phong cách. **Không phải công cụ chẩn đoán y khoa.** |
| **Skin Tone** | Màu sắc bề mặt quan sát được của da — phản ánh chủ yếu mức độ sáng/tối, đo lường/nhận diện được bằng hình ảnh. |
| **Skin Undertone** | Sắc độ nền tương đối ổn định bên dưới bề mặt da — phân loại **warm / cool / neutral**. **Không dùng làm tiêu chí duy nhất** — phải kết hợp với skin tone, độ sáng, độ tương phản và màu sản phẩm. |
| **Colour Cosmetics** | Nhóm mỹ phẩm tạo/thay đổi màu sắc: foundation, concealer, blush, lipstick, eyeshadow... Đây là nhóm sản phẩm cốt lõi V-Color kết nối với kết quả Personal Color. |

**Lưu ý kỹ thuật quan trọng:** V-Color phân biệt rõ skin tone và undertone để tránh trường hợp 2 người cùng độ sáng da nhưng thuộc nhóm màu khác nhau — logic phân loại cần tách 2 trục này riêng biệt, không gộp chung.

---

## 2. Luồng nghiệp vụ cốt lõi (Core User Journey)

```
Tải ảnh selfie
   → AI phân tích: skin tone, undertone (warm/cool/neutral), lightness, contrast
   → Phân loại nhóm mùa (Spring / Summer / Autumn / Winter — hệ 4 mùa cơ bản)
   → Personalized Color Palette (bảng màu cá nhân)
   → Beauty Card (lưu kết quả + bảng màu + khoảng ngân sách)
   → Gợi ý mỹ phẩm cụ thể: thương hiệu, dòng sản phẩm, mã màu, giá
   → Explainable AI: giải thích lý do sản phẩm/màu phù hợp
   → Link mua hàng trực tiếp (affiliate) → Shopee / TikTok Shop
```

Mỗi gợi ý sản phẩm hiển thị: **giá, màu, lý do phù hợp** — khảo sát cho thấy ~70% người dùng muốn có phần giải thích đi kèm, đây là yêu cầu bắt buộc chứ không phải tính năng phụ.

---

## 3. Phạm vi MVP — Giai đoạn 1 (đã/đang triển khai)

Theo roadmap Năm 1 và mô tả Prototype/MVP trong báo cáo, các chức năng cốt lõi cần hoàn thiện trước:

- [x] **Web-app giao diện**: truy cập trực tiếp qua trình duyệt, không cần cài app, tối ưu mobile-first.
- [x] **AI Personal Color Analysis cơ bản**: tải ảnh selfie → xác định undertone (ấm/lạnh/trung tính), tone da, độ sáng, độ tương phản.
- [x] **Personalized Color Palette**: bảng màu cá nhân dựa trên kết quả phân tích.
- [x] **Beauty Card**: tạo và lưu kết quả phân tích, bảng màu phù hợp, khoảng ngân sách người dùng.
- [x] **Basic Cosmetic Recommendation**: đối chiếu kết quả với cơ sở dữ liệu mỹ phẩm có tại Việt Nam, trả về tên thương hiệu, dòng sản phẩm, mã màu, giá.
- [x] **Explainable AI**: giải thích minh bạch lý do màu/sản phẩm phù hợp với đặc điểm da người dùng.
- [ ] **Phân loại 4 mùa đầy đủ**: Xuân – Hạ – Thu – Đông (hệ cơ bản, chưa mở rộng sang 16 mùa ở giai đoạn này).
- [ ] **Hệ thống gợi ý ưu tiên 3 nhóm**: son môi (lipstick), kem nền/cushion (foundation), má hồng (blush) — theo đúng độ quan tâm khảo sát (xem mục 6).

**Mục tiêu MVP**: người dùng phải hoàn thành trọn vẹn hành trình từ tải ảnh → nhận kết quả → khám phá gợi ý mỹ phẩm, không bị đứt gãy ở bước nào.

---

## 4. Giai đoạn 2 — Product Optimization (tính năng kế tiếp cần build)

Sau khi MVP ổn định và thu thập phản hồi, các tính năng cần phát triển tiếp:

- **Báo cáo Personal Color chuyên sâu** + mã màu mỹ phẩm cụ thể hơn (có thể mở rộng sang hệ 16 mùa).
- **Bộ lọc sản phẩm theo thương hiệu và phân khúc ngân sách** — đây là tính năng được khảo sát xác nhận nhu cầu cao (63,3% quan tâm đường dẫn mua hàng trực tiếp; mức giá phổ biến 100-300k và 300-500k).
- **Lưu trữ hồ sơ Personal Color cá nhân** lâu dài (không chỉ 1 lần test).
- **Quản lý "tủ mỹ phẩm"**: theo dõi sản phẩm người dùng đã sở hữu.
- **Gợi ý trang điểm theo mùa/phong cách/dịp đặc biệt** — nền tảng cho gói Premium.
- **Hướng dẫn chụp ảnh chuẩn hóa**: chỉ dẫn chụp ảnh sáng tự nhiên, không filter, trang điểm tối thiểu — giảm sai số do ánh sáng (đây là mối lo #1 trong khảo sát, 58,3%).
- **Cơ chế phản hồi trên từng gợi ý** (rating/feedback) để cải thiện thuật toán.

---

## 5. Giai đoạn 3 — Mở rộng dài hạn (Năm 3, tham khảo khi thiết kế kiến trúc để không bị chặn đường mở rộng)

- **Makeup Lookbook**: hình ảnh trực quan + gợi ý phối màu chi tiết theo từng nhóm mùa.
- **Virtual Try-on**: thử màu mỹ phẩm ảo (nếu khả thi kỹ thuật/ROI).
- **Premium Subscription nâng cao**: quản lý tủ mỹ phẩm chuyên sâu, gợi ý liên tục theo xu hướng/sự kiện/mùa.
- **Mô hình EVP (Employee Value Proposition)**: bán gói tài khoản dạng cấp phép năm hoặc Gift Card cho doanh nghiệp làm phúc lợi nhân sự nữ — cần hệ thống license/redeem code riêng nếu triển khai.
- **B2B Sponsored Placements**: vị trí hiển thị tài trợ cho thương hiệu nội địa/đối tác phân phối (như Hasaki) trong danh sách gợi ý cá nhân hóa — **bắt buộc gắn nhãn rõ ràng, tách biệt khỏi gợi ý khách quan** để giữ niềm tin người dùng (yêu cầu UX/compliance, không chỉ là tính năng thương mại).

---

## 6. Ưu tiên dữ liệu sản phẩm mỹ phẩm (cho cơ sở dữ liệu ban đầu)

Theo khảo sát 60 phản hồi, thứ tự ưu tiên xây dựng database sản phẩm:

| Nhóm sản phẩm | % quan tâm | Ưu tiên build |
|---|---|---|
| Son môi | 65,0% | **Cao nhất — ưu tiên 1** |
| Kem nền / Cushion | 58,3% | Ưu tiên 2 |
| Má hồng | 50,0% | Ưu tiên 3 |
| Phấn mắt | 31,7% | Sau |
| Tạo khối / Highlight | 25,0% | Sau |

**Khoảng giá sản phẩm cần cover trước**: 100.000–300.000 VNĐ (31,7%) và 300.000–500.000 VNĐ (38,3%) chiếm gần 70% nhu cầu — nên đảm bảo database có đủ sản phẩm trong 2 khoảng giá này trước khi mở rộng sang phân khúc cao hơn.

**Kênh affiliate cần tích hợp**: Shopee (65% người dùng mua ở đây) và TikTok Shop (16,7%) — ưu tiên 2 kênh này, dẫn về **gian hàng chính hãng/đã xác minh**.

---

## 7. Mô hình định giá & gating tính năng (đã chốt trong Financial Model)

| Gói | Giá | Quyền lợi cần gate trong code |
|---|---|---|
| **Freemium** | 0đ | Phân tích Personal Color cơ bản + một số gợi ý sản phẩm mẫu |
| **Pay-per-use** | 49.000đ/lượt | Báo cáo màu sắc chi tiết, mã màu mỹ phẩm cụ thể, gợi ý theo phân khúc giá |
| **Premium** | 99.000đ/tháng | Lưu hồ sơ Personal Color, quản lý tủ mỹ phẩm, gợi ý trang điểm theo mùa/dịp đặc biệt |
| **Gói năm** | 399.000đ/năm | Quyền lợi như Premium, tiết kiệm 66,4% so với trả tháng (789.000đ/năm) |

→ Logic gating: Freemium chỉ cho xem kết quả cơ bản + preview gợi ý; từ Pay-per-use trở lên mới mở mã màu cụ thể chi tiết; Premium/Gói năm mới mở lưu trữ hồ sơ dài hạn + quản lý tủ đồ + gợi ý theo mùa.

---

## 8. Nghiệp vụ Affiliate & mua hàng

- Cơ chế **"Mua ngay" 1-click affiliate** → chuyển hướng sang Shopee/TikTok Shop.
- Hoa hồng: 8-15% mỗi đơn hàng thành công (trung bình ước tính 15.000đ/đơn chốt) — đây là nguồn thu cốt lõi của MVP, cần đo lường được (click-through rate, conversion).
- **Kiểm tra tự động tính khả dụng của link affiliate** trước khi hiển thị — tránh gãy link chốt đơn (được liệt kê như một hoạt động vận hành định kỳ).
- Ưu tiên dẫn link tới **gian hàng chính hãng/đã xác minh** (gian hàng chính hãng chiếm ~64% doanh thu làm đẹp trực tuyến 2025).

---

## 9. Quyền riêng tư & pháp lý — ràng buộc trực tiếp lên nghiệp vụ kỹ thuật

Căn cứ Luật Bảo vệ dữ liệu cá nhân (Luật 91/2025/QH15, hiệu lực từ 1/1/2026) — đây là **yêu cầu bắt buộc**, không phải tùy chọn:

- **Xóa ảnh selfie sau khi phân tích** (khi kỹ thuật cho phép) — vừa là yêu cầu pháp lý vừa là tính năng tạo lòng tin (46-48% người dùng lo ngại về quyền riêng tư ảnh).
- **Luồng xin sự đồng ý (consent) rõ ràng trước khi phân tích** — hiển thị thời gian lưu dữ liệu, quyền xóa ảnh/hồ sơ của người dùng.
- Ảnh selfie được xử lý như **dữ liệu sinh trắc học**: cần bảo mật vật lý, giới hạn quyền truy cập, giám sát vi phạm.
- Dữ liệu Beauty Card **không được dùng cho quảng cáo nhắm mục tiêu nếu chưa có sự đồng ý riêng**.
- Vì dùng API AI nước ngoài (OpenAI...), nhiều khả năng cần **đánh giá tác động trước khi gửi ảnh** ra nước ngoài xử lý.
- **Không dựa vào miễn trừ cho startup** (chỉ áp dụng nếu không xử lý dữ liệu nhạy cảm/khối lượng lớn — ảnh selfie đã là dữ liệu nhạy cảm).
- Mức phạt vi phạm: tới 3 tỷ VNĐ — cần note rõ với team khi ưu tiên resource.

---

## 10. Yếu tố tin cậy & UX bắt buộc (rút ra từ khảo sát, ảnh hưởng thiết kế tính năng)

Yếu tố tăng niềm tin vào gợi ý AI (xếp theo mức độ quan trọng):

1. Kết quả rõ ràng (65%)
2. Giải thích mức độ phù hợp (55%) → bắt buộc có Explainable AI, không chỉ trả nhãn kết quả
3. Sự đa dạng sản phẩm (51,7%)
4. Đánh giá người dùng (38,3%)
5. Dùng thử miễn phí (38,3%)
6. Chính sách bảo mật hình ảnh rõ ràng (36,7%)

Mối lo cần xử lý chủ động trong UX:
- 58,3% lo ánh sáng ảnh hưởng kết quả → cần **hướng dẫn chụp ảnh** trong luồng upload.
- 55% lo AI không chính xác → cần **nêu rõ giới hạn công nghệ**, định hướng kết quả là "tham khảo" chứ không tuyệt đối.
- 40% lo quyền riêng tư ảnh → xem mục 9.
- 70% lo ngại màu online khác màu thật → cần **mô tả màu kỹ + gợi ý lựa chọn thay thế** thay vì chỉ 1 sản phẩm duy nhất.

---

## 11. Vận hành liên tục sau khi ra mắt (không phải tính năng one-off, cần quy trình)

| Hoạt động | Nội dung | Tần suất |
|---|---|---|
| Quản lý hệ thống AI | Kiểm tra khả năng phân tích ảnh, xử lý lỗi | Liên tục |
| Cập nhật dữ liệu mỹ phẩm | Bổ sung sản phẩm, mã màu, giá | Hằng tuần |
| Chăm sóc người dùng | Tiếp nhận phản hồi, xử lý vấn đề | Liên tục |
| Phân tích hành vi | Theo dõi traffic, tỷ lệ hoàn thành phân tích, tỷ lệ nâng cấp gói | Hằng tuần |
| Cải tiến sản phẩm | Điều chỉnh UI/tính năng/chất lượng gợi ý | Theo từng đợt cập nhật |
| QA chất lượng AI | Đối chiếu kết quả AI với đánh giá chuyên gia trên bộ ảnh mẫu chuẩn | Định kỳ |
| QC dữ liệu mỹ phẩm | Swatch tester thực tế trên nhiều tông da (không chỉ dựa ảnh quảng cáo) | Định kỳ |

---

## 12. Chỉ tiêu để đối chiếu khi phát triển (KPI mục tiêu Năm 1)

| Chỉ tiêu | Mục tiêu Năm 1 |
|---|---|
| Tỷ lệ hoàn thành phân tích | ≥70% |
| Độ hài lòng người dùng | ≥75% |
| Đối tác mỹ phẩm/nhà bán lẻ | 2–3 |
| Nguồn doanh thu | Affiliate (thử nghiệm) |

Mục tiêu thử nghiệm giai đoạn ra mắt tại FPT Hòa Lạc: tiếp cận ≥300 sinh viên, ≥100 lượt trải nghiệm, ≥70% tỷ lệ hoàn thành phân tích trong số người bắt đầu, ≥50 phản hồi hợp lệ.

---

## Ghi chú nguồn
Toàn bộ nội dung trên được tổng hợp từ file **Final_Report_V-Color.pdf** (báo cáo cuối kỳ, lecturer Nguyen Hoang Ly, lớp SE1986) — các phần: Định nghĩa cốt lõi (Ch.1), Vấn đề kinh doanh & khảo sát (Ch.2), Business Model Canvas & Financial Model (Ch.3), Market Entry Strategy (Ch.4), Risk Analysis & 3-Year Development Plan (Ch.5), và mô tả Prototype/MVP.
