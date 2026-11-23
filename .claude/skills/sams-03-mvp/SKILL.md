---
name: sams-03-mvp
description: Bước 3 SAMS-2026 — xác định phạm vi MVP, hành trình demo, exit criteria cho mốc M4. Dùng khi cần chốt hoặc điều chỉnh MVP, cắt phạm vi, chuẩn bị demo.
---
# Bước 3: MVP

## Đầu vào
docs/02-product-backlog.md, docs/04-acceptance-criteria.md.

## Ràng buộc
- MVP chỉ gồm hạng mục Must (Time là ràng buộc ưu tiên 1). Should/Could không vào MVP.
- Phải chạy được trên web (Windows + Chrome/Edge/Firefox, NFR-4) và khớp mốc M4 (25/10/2026).
- Thứ tự cắt khi trễ: US-08, US-17, rồi US-16 (US-16 chỉ cắt khi Sponsor đồng ý vì nằm trong tiêu chí nghiệm thu).
- Thay đổi ≤ 3 person-days: PM duyệt; lớn hơn: Change Request.

## Việc cần làm
Ghi docs/05-mvp.md gồm: bảng trong/ngoài MVP kèm lý do theo Charter; hành trình demo end-to-end đánh số theo US; exit criteria (số AC phải đạt, không lỗi Critical/Major, chạy trên 3 trình duyệt, dữ liệu mẫu, test IDOR, biên bản demo); đối chiếu mục tiêu và tiêu chí nghiệm thu; rủi ro và cách giảm; quy tắc thay đổi phạm vi.

## Kiểm tra trước khi báo xong
- Số AC trong exit criteria bằng tổng AC của story Must (đếm lại từ file AC).
- Không có hạng mục Should/Could trong danh sách MVP.

## Dừng chờ duyệt
"CHỜ DUYỆT: PM chốt phạm vi MVP, PO xác nhận ngưỡng dữ liệu mẫu."
