# 02 — Product Backlog và kế hoạch Sprint

### 2.1 Product Backlog

Viết tắt vai trò: BA, TL (Tech Lead), BE/FE (Developer back-end/front-end), UX, QA, PO (Business Rep), OPS (DevOps/IT Rep), PM. Điểm story (SP) là đề xuất theo dãy Fibonacci, chờ nhóm xác nhận bằng planning poker.

| ID | Epic | Hạng mục | HR | MoSCoW | SP | Sprint | Làm chính | Phối hợp |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TS-01 | Nền tảng | Khởi tạo solution ASP.NET Core MVC, layout, repo Git | — | Must | 3 | S1 | TL, BE | OPS |
| TS-02 | Nền tảng | Lược đồ CSDL (ERD → EF Core migration) và seed data salon, dịch vụ, beautician | — | Must | 5 | S1 | BE | TL, BA, PO |
| US-01 | E1 Tài khoản | Đăng ký tài khoản | HR-1 | Must | 3 | S1 | BE, FE | BA, UX, QA |
| US-02 | E1 Tài khoản | Đăng nhập, đăng xuất | HR-1 | Must | 2 | S1 | BE, FE | QA |
| US-03 | E1 Tài khoản | Kiểm soát truy cập dữ liệu cá nhân | HR-1, NFR-2 | Must | 2 | S1 | TL, BE | QA |
| US-04 | E2 Xem thông tin | Xem danh sách salon/spa | HR-2 | Must | 2 | S1 | FE, BE | UX |
| US-05 | E2 Xem thông tin | Xem chi tiết salon/spa | HR-2 | Must | 2 | S1 | FE, BE | UX |
| US-06 | E2 Xem thông tin | Xem dịch vụ của salon | HR-2 | Must | 3 | S1 | FE, BE | UX, PO |
| US-07 | E2 Xem thông tin | Xem beautician/consultant | HR-2 | Must | 2 | S1 | FE, BE | UX |
| US-09 | E3 Đặt lịch | Chọn nhiều dịch vụ | HR-3 | Must | 3 | S2 | FE, BE | UX |
| US-10 | E3 Đặt lịch | Chọn beautician | HR-3 | Must | 3 | S2 | BE, FE | BA |
| US-11 | E3 Đặt lịch | Chọn ngày và khung giờ còn trống | HR-3 | Must | 5 | S2 | BE, FE | TL, UX |
| US-12 | E3 Đặt lịch | Xem tóm tắt và xác nhận đặt lịch | HR-3 | Must | 3 | S2 | BE, FE | QA |
| US-13 | E3 Đặt lịch | Chặn đặt trùng lịch beautician | HR-3 | Must | 5 | S2 | TL, BE | QA |
| US-14 | E4 Lịch của tôi | Xem danh sách lịch đã đặt | HR-4 | Must | 3 | S3 | FE, BE | QA |
| US-15 | E4 Lịch của tôi | Xem chi tiết lịch đã đặt | HR-4 | Must | 2 | S3 | FE, BE | QA |
| TS-03 | Nền tảng | Triển khai bản demo lên IIS (Windows), nạp dữ liệu mẫu, chuẩn bị demo M4 | — | Must | 3 | S3 | OPS | BE, PM |
| US-08 | E2 Xem thông tin | Tìm kiếm và lọc salon, dịch vụ | HR-2 | Should | 2 | S3 (nếu còn năng lực) | FE | BE |
| US-16 | E5 Feedback | Gửi feedback cho lịch đã sử dụng | HR-5 | Should | 5 | S4 | BE, FE | BA, QA |
| US-17 | E5 Feedback | Xem lại feedback đã gửi | HR-5 | Could | 2 | S4 | FE | BE |
| TS-04 | Nền tảng | Sửa lỗi sau Code Review và System Testing | — | Must | 3 | S4 | BE, FE | TL, QA |
| US-18 | E6 Sản phẩm | Mua sản phẩm làm đẹp online | HR-6 | Could | — | Chưa lên kế hoạch | — | Cần Change Request |

#### Kế hoạch Sprint (nằm trong nhóm WBS 4, giữ nguyên 8 mốc Charter)

| Sprint | Thời gian | Mục tiêu | Hạng mục | SP |
| --- | --- | --- | --- | --- |
| S1 | 01/10 – 08/10/2026 | Khách đăng ký, đăng nhập và xem salon, dịch vụ, beautician | TS-01, TS-02, US-01…US-07 | 24 |
| S2 | 09/10 – 16/10/2026 | Khách đặt được lịch nhiều dịch vụ, không trùng lịch | US-09…US-13 | 19 |
| S3 | 17/10 – 25/10/2026 | Xem lịch đã đặt và demo chạy trên IIS; kết thúc ở M4 Demo/MVP (25/10/2026) | US-14, US-15, TS-03, US-08 (Should) | 10 (8 Must + 2 Should) |
| S4 | 26/10 – 01/11/2026 | Feedback và sửa lỗi; chạy song song Code Review và System Testing (WBS 4.5, 5.2–5.4) | US-16, US-17, TS-04 | 10 |

MVP (chỉ Must) = 51 SP; Release 1.0 = 63 SP. Sprint 3 nhẹ hơn có chủ ý để chừa đệm trước mốc M4, vì Time là ràng buộc ưu tiên 1. Nếu trễ, cắt theo thứ tự: US-08, US-17, rồi US-16 (US-16 nằm trong tiêu chí nghiệm thu nên chỉ cắt khi Sponsor đồng ý).

### 2.2 Quy ước cho US spec

- **Định dạng:** Là một \[vai trò\], tôi muốn \[việc\], để \[lợi ích\].
- **Definition of Ready:** có AC, có wireframe (WBS 3.3), có dữ liệu mẫu (DP1), có điểm SP, có người làm chính.
- **Definition of Done (Charter §11):** chức năng được phát triển, qua test (mọi AC đạt), tài liệu liên quan được cập nhật, bên có thẩm quyền nghiệm thu (PO).
- **Ai làm gì:** BA viết spec và AC; UX làm wireframe; BE/FE viết và sửa mã; QA biến AC thành test case; PO xác nhận AC và nghiệm thu; TL duyệt mã và bảo mật; PM chốt phạm vi và lịch.
