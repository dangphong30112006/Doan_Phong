---
name: sams-02-backlog-spec
description: Bước 2 SAMS-2026 — từ Requirement tạo Product Backlog, User Story spec và bảng Acceptance Criteria Given/When/Then. Dùng khi cần viết hoặc sửa backlog, user story, acceptance criteria, ước lượng SP.
---
# Bước 2: Product Backlog → US spec → Acceptance Criteria

## Đầu vào
docs/01-project-requirement.md đã được duyệt. Thiếu thì dừng, yêu cầu chạy skill sams-01-requirement.

## Ràng buộc
- US-n ứng với FR-n. Story không có FR thì không tạo.
- Mỗi story có: câu chuyện (Là…, tôi muốn…, để…), điều kiện trước, luồng chính, quy tắc áp dụng (BR/NFR), người làm chính/nghiệm thu, mã AC.
- AC dạng Given/When/Then, kiểm được bằng một test case, ghi loại test (UI, INT, SEC). Mỗi story ≥ 2 AC.
- Điểm SP theo Fibonacci, ghi "[ĐỀ XUẤT]" cho đến khi nhóm planning poker.
- Story Must xếp trước Should/Could. Story ngoài phạm vi Charter ghi "Chưa lên kế hoạch", không viết AC.
- Sprint nằm trong WBS 4, kết thúc Sprint 3 đúng mốc M4 (25/10/2026).

## Việc cần làm
1. docs/02-product-backlog.md: bảng ID, epic, hạng mục, HR, MoSCoW, SP, sprint, làm chính, phối hợp; bảng kế hoạch Sprint; tổng SP MVP và Release 1.0.
2. docs/03-us-spec.md: spec từng story.
3. docs/04-acceptance-criteria.md: một bảng cho mỗi epic.
4. Kiểm phủ: đếm AC theo epic, đối chiếu 6 tiêu chí nghiệm thu §2.2.

## Kiểm tra trước khi báo xong
- Tổng SP từng sprint khớp bảng backlog; mọi AC-nn.m thuộc một US tồn tại.
- Không có story nào thiếu AC (trừ story chưa lên kế hoạch).

## Dừng chờ duyệt
"CHỜ DUYỆT: PO xác nhận BR đánh dấu [ĐỀ XUẤT]; QA kiểm AC viết test được; PM chốt backlog và Sprint."
