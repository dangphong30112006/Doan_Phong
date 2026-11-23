---
name: sams-01-requirement
description: Bước 1 SAMS-2026 — chuyển Project Charter thành Project Requirement (FR, BR, NFR, phạm vi, truy vết). Dùng khi người dùng yêu cầu viết hoặc cập nhật Project Requirement, yêu cầu chức năng, quy tắc nghiệp vụ.
---
# Bước 1: Prompt → Project Requirement

## Đầu vào bắt buộc
docs/00-source/charter.md. Nếu thiếu file, dừng và yêu cầu người dùng thêm.

## Ràng buộc
- Chỉ dùng thông tin trong Charter. Chỗ thiếu ghi "[ĐỀ XUẤT]" kèm giá trị gợi ý.
- Không thêm tính năng ngoài HR-1…HR-6. Mục bị loại nằm ở "ngoài phạm vi" / "chưa lên kế hoạch".
- Tuân thủ AGENTS.md (công nghệ, ưu tiên, phạm vi).
- Mỗi yêu cầu: ID duy nhất, MoSCoW, kiểm chứng được.

## Việc cần làm
1. Đọc Charter, liệt kê ràng buộc và điểm mâu thuẫn (ví dụ Waterfall vs Sprint).
2. Ghi docs/01-project-requirement.md đủ 9 mục: tổng quan và mục tiêu O-1..O-3; tác nhân; FR-xx (truy vết HR-x, MoSCoW, release); BR-xx; NFR-1..5 có chỉ tiêu đo được; thực thể dữ liệu; phạm vi trong/ngoài/chưa lên kế hoạch; giả định, phụ thuộc, rủi ro; bảng truy vết 6 tiêu chí nghiệm thu §2.2.
3. Cuối file: danh sách câu hỏi mở cho Business Rep.

## Kiểm tra trước khi báo xong
- Mọi HR có ít nhất 1 FR; mọi FR có MoSCoW.
- Không có số liệu nào thiếu nhãn "[ĐỀ XUẤT]" mà Charter không cung cấp.

## Dừng chờ duyệt
"CHỜ DUYỆT: BA soạn, PO xác nhận, PM baseline (mốc M2)." Không sang bước 2 khi chưa được duyệt.
