# SAMS-2026 — Beauty Salon Management System (quy tắc cho agent)

## Nguồn sự thật (đọc trước khi làm)
- docs/00-source/charter.md  (Project Charter v1.0)
- docs/00-source/pert-wbs.md (WBS, PERT, mốc)
- docs/00-source/SAMS-prompt-to-sprint.md (Requirement, Backlog, US spec, AC, MVP, Sprint 1, prompt P0–P5)
Khi các file mâu thuẫn: Charter thắng; tài liệu khác ghi chú rõ chỗ lệch.

## Ràng buộc cứng (không được vi phạm)
1. Công nghệ (theo repo thực tế, đã đổi so với Charter C3 — cần Change Request): React 18 + Vite + Tailwind (frontend/), Node.js + Express (backend/), MySQL (database/schema.sql), JWT + bcryptjs. Deploy: Vercel (frontend), Render (API), TiDB Cloud/Aiven (MySQL). KHÔNG đổi framework, KHÔNG thêm TypeScript/ORM nếu chưa được duyệt.
2. Phạm vi Release 1.0: đăng ký/đăng nhập, xem salon/dịch vụ/beautician, đặt lịch nhiều dịch vụ, xem lịch đã đặt, feedback.
3. Ngoài phạm vi: trang quản trị, tích hợp ngoài (thanh toán, email, SMS), hủy/đổi lịch, quên mật khẩu, mua sản phẩm (cần Change Request).
4. Ưu tiên: Time (1) > Scope (2) > Quality (3) > Cost (4). Thiếu thời gian thì cắt Should/Could trước.
5. Charter ghi Waterfall; "Sprint" chỉ là lát cắt 8 ngày trong giai đoạn code (WBS 4), giữ nguyên 8 mốc M1–M8.
6. Không commit .env hay bí mật; truy vấn SQL luôn có tham số (?); route dữ liệu cá nhân luôn lọc theo req.user.id; giá luôn tính ở server; mật khẩu băm bcrypt.

## Quy ước
- ID: FR-nn, BR-nn, NFR-n, US-nn (US-n ứng với FR-n), TS-nn, AC-nn.m. Không tự đặt ID mới nếu chưa thêm vào backlog.
- Giá trị không có trong Charter phải ghi "[ĐỀ XUẤT]" để BA/PO xác nhận. Không bịa số liệu.
- Tài liệu tiếng Việt, thuật ngữ kỹ thuật giữ tiếng Anh. Mã: tên tiếng Anh, giao diện tiếng Việt.
- Thay đổi phạm vi: ≤ 3 person-days do PM duyệt; lớn hơn phải Change Request gửi Sponsor.

## Vai trò (gán theo vai trò, điền tên vào docs/team.md)
Sponsor, PM, BA, Tech Lead, Developer (FE/BE), QA, UI/UX, PO (Business Rep), DevOps (IT Rep).

## Human in the Loop (bắt buộc)
Agent KHÔNG tự chuyển bước. Sau mỗi cổng G1–G6 phải dừng, nêu rõ "CHỜ DUYỆT: <vai trò>" và đợi người dùng trả lời.
G1 duyệt prompt (BA, TL) · G2 duyệt kế hoạch/cây thư mục (TL) · G3 build+chạy (Dev) · G4 test theo AC (QA) · G5 review bảo mật (TL) · G6 demo nghiệm thu (PO).
Không đánh dấu hoàn thành khi chưa có bằng chứng chạy được (lệnh đã chạy và kết quả).

## Definition of Done (Charter §11)
Chức năng được phát triển, qua test (mọi AC đạt), tài liệu liên quan cập nhật, bên có thẩm quyền nghiệm thu.

## Cấu trúc thư mục
docs/ (01-project-requirement.md, 02-product-backlog.md, 03-us-spec.md, 04-acceptance-criteria.md, 05-mvp.md, 06-sprint-N-plan.md, prompts/, hitl-log.md) · salon-booking/ (frontend/, backend/, database/) · docs/GAP-AUDIT.md

## Quy tắc làm việc với code có sẵn
Repo đã có bản chạy được. Việc mặc định là: đối chiếu với AC (docs/GAP-AUDIT.md), sửa từng khoảng trống nhỏ, mỗi khoảng trống một nhánh và một PR. Không viết lại từ đầu.

## Lưu ý về tài liệu nguồn viết cho ASP.NET
- docs/00-source/SAMS-prompt-to-sprint.md mục 4.4 (prompt P0–P5) và các chỗ nhắc ASP.NET, Identity, EF Core, IIS là cho phương án C# cũ. BỎ QUA chúng; dùng stack ở "Ràng buộc cứng".
- AC-03.3 (anti-forgery token) áp dụng cho JS thành: API từ chối request thiếu hoặc sai JWT (HTTP 401) và không cho đọc/ghi dữ liệu của người khác (HTTP 404/403).
- Các file docs/01…05 đã có sẵn từ doc gốc: skill 01–03 chỉ rà soát và cập nhật, không viết lại từ đầu.
- Khi làm việc luôn bắt đầu từ docs/GAP-AUDIT.md và docs/STATUS.md.
