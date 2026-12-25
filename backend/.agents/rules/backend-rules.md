# Backend: Spring Boot (Maven, Java) + PostgreSQL

## Cấu trúc
```text
com.vcolor
  common/   config, exception, response, util
  auth/ user/ analysis/ recommendation/ product/ beautycard/ affiliate/ subscription/
```
- Mỗi module có: `controller`, `service`, `repository`, `dto`, `entity`.
- Migration: `src/main/resources/db/migration/Vn__mo_ta.sql`

## Quy tắc code
- Controller mỏng: nhận request, `@Valid`, gọi service, trả response. Nghiệp vụ nằm ở service.
- Repository chỉ truy vấn. Không để nghiệp vụ trong repository hay entity.
- Không trả Entity ra ngoài; dùng DTO. Không trả các trường nhạy cảm (mật khẩu, token).
- Lỗi xử lý tập trung ở `@RestControllerAdvice`, trả `{code, message}`; không để lộ stack trace.
- Dùng constructor injection (`@RequiredArgsConstructor`), không `@Autowired` trên field.
- Danh sách phải phân trang bằng `Pageable`.

## Cơ sở dữ liệu
- Schema đổi bằng Flyway; `spring.jpa.hibernate.ddl-auto=validate`.
- Không sửa file migration đã chạy; thêm file `V` mới.
- Truy vấn dùng tham số hóa (JPQL/Spring Data), không nối chuỗi SQL.
- Tránh N+1: dùng `@EntityGraph` hoặc `JOIN FETCH` khi cần tải quan hệ.

## Riêng cho V-Color
- Phân tích tone đi qua interface `ColorAnalyzer` (`RuleBasedAnalyzer`, `AiAnalyzer`), để đổi cách phân tích không phải sửa nơi gọi.
- Quy tắc "tone nào hợp màu nào" đặt ở một chỗ (`ToneShadeRule` hoặc file dữ liệu).
- Xử lý selfie trong bộ nhớ hoặc file tạm và xóa bằng `try/finally`; entity kết quả không có trường ảnh.
- Chỉ gợi ý sản phẩm có trong DB (có giá, shade, nguồn bán). Không để AI tự bịa tên sản phẩm hoặc giá.
- Mọi link mua đi qua `GET /go/{id}`: ghi `ClickEvent` rồi redirect.
- Tập trung phân khúc 100-300k VND, nhóm son trước.

## Bảo mật
- Mật khẩu băm bằng BCrypt; JWT secret lấy từ biến môi trường.
- Endpoint công khai và endpoint cần đăng nhập khai báo rõ trong `SecurityConfig`; mặc định là cần đăng nhập.
- CORS chỉ cho phép origin của frontend, không để `*` ở môi trường thật.
- Giới hạn `spring.servlet.multipart.max-file-size`, kiểm tra loại file ảnh (không chỉ dựa vào đuôi file).
- API key của dịch vụ AI chỉ để ở biến môi trường, không log.
- Không log dữ liệu cá nhân hay nội dung ảnh.

## Tài liệu và kiểm thử
- Cập nhật Swagger (springdoc) khi đổi API.
- Logic nghiệp vụ (phân tích, gợi ý) phải có unit test; endpoint chính có test cơ bản.
- Xong một việc khi: `mvn test` pass, ứng dụng khởi động được, không để code chết.
- Không thêm dependency mới vào `pom.xml` khi chưa hỏi.
