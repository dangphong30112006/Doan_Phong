---
name: sams-04-sprint-gen
description: Bước 4 SAMS-2026 — sửa/bổ sung code React + Express + MySQL có sẵn để đạt Acceptance Criteria của một Sprint, qua các cổng Human in the Loop G1–G6. Dùng khi người dùng muốn code, sửa lỗi theo AC, thêm tính năng, review mã, chuẩn bị deploy.
---
# Bước 4: Chọn 1 Sprint → code theo AC (Human in the Loop)

## Đầu vào
Số sprint N. docs/GAP-AUDIT.md (danh sách khoảng trống so với AC), docs/03-us-spec.md, docs/04-acceptance-criteria.md, docs/05-mvp.md.

## Ràng buộc
- Tuân thủ AGENTS.md. Giữ stack React/Vite/Tailwind + Express + MySQL. Không thêm gói nặng; mỗi gói mới phải nêu lý do và chờ duyệt.
- Mỗi lần chỉ sửa MỘT khoảng trống (một dòng trong GAP-AUDIT), trên nhánh riêng `sprintN/<mã-gap>`. Không đụng file không liên quan.
- Thay đổi schema: viết file migration riêng trong database/migrations/NNN_ten.sql, không sửa dữ liệu mẫu đang dùng.
- Validate ở server (không chỉ ở giao diện). Thông báo lỗi tiếng Việt.
- Không tự đánh dấu AC đạt; chỉ ghi bằng chứng (lệnh đã chạy, kết quả, ảnh chụp) để QA duyệt.

## Quy trình cho mỗi khoảng trống
1. Nêu AC liên quan và kế hoạch sửa ≤ 5 dòng, liệt kê file sẽ đổi. → G2: "CHỜ DUYỆT: TL".
2. Sửa mã. Chạy `npm run build` ở frontend và khởi động backend, in kết quả. → G3 (Dev).
3. Hướng dẫn QA test tay theo đúng Given/When/Then của AC. → G4: "CHỜ DUYỆT: QA".
4. Tự review bảo mật: SQL có tham số, kiểm quyền req.user.id, không lộ bí mật, validate server. → G5: "CHỜ DUYỆT: TL".
5. Sau khi gộp PR: cập nhật docs/GAP-AUDIT.md (đóng dòng), docs/STATUS.md, docs/hitl-log.md. Demo cho PO ở cuối Sprint → G6.

## Dừng và hỏi khi
Cần đổi framework hoặc thêm dịch vụ trả phí; yêu cầu mâu thuẫn AC; lỗi lặp lại quá 3 lần cùng nguyên nhân; việc nằm ngoài phạm vi Charter (xin Change Request).
