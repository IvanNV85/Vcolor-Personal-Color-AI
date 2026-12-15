## Quy tắc frontend
- File page chỉ ghép component và điều phối dữ liệu, tối đa ~100 dòng.
- Mỗi component một file, tối đa ~150 dòng.
- Gọi API và logic state phức tạp đưa vào hooks/ hoặc services/.
- UI lặp lại từ 2 lần trở lên phải tách component.
- Trước khi tạo mới, kiểm tra components/ui để tái sử dụng.

## Cấu trúc
```text
src/
  components/ui/          # Button, Input, Modal
  features/<tên>/         # components, hooks, api của tính năng
  pages/                  # chỉ ghép lại
```
