# 05 — MVP

## Bước 3. MVP

MVP là bản chạy được trên Windows/IIS cho phép một khách đăng ký, xem salon, đặt lịch nhiều dịch vụ không trùng và xem lại lịch; gồm 14 User Story Must và 3 hạng mục nền tảng Must, tổng 51 SP, hoàn thành đúng mốc M4 Demo/MVP ngày 25/10/2026 (Sprint 1–3). Phạm vi này lấy từ Charter: Time xếp hạng 1 nên chỉ đưa Must vào MVP, Scope xếp hạng 2 nên Should/Could đứng ngoài.

### 3.1 Quyết định trong/ngoài MVP

| Nhóm | Trong MVP? | Lý do |
| --- | --- | --- |
| HR-1 đăng ký, đăng nhập (US-01, 02, 03) | Có | Must; điều kiện để đặt lịch và để đạt NFR-2 |
| HR-2 xem salon, dịch vụ, beautician (US-04, 05, 06, 07) | Có | Must; đầu vào của luồng đặt lịch |
| HR-2 tìm kiếm, lọc (US-08) | Không | Should; làm nếu còn năng lực ở Sprint 3 |
| HR-3 đặt lịch (US-09…US-13) | Có | Must; lõi của mục tiêu O-1 và rủi ro R3 |
| HR-4 xem lịch đã đặt (US-14, US-15) | Có | Must; tiêu chí nghiệm thu số 4 |
| Nền tảng (TS-01, TS-02, TS-03) | Có | Cần để chạy được demo trên IIS với dữ liệu thật |
| HR-5 feedback (US-16, US-17) | Không | Should/Could; vào Release 1.0 ở Sprint 4 |
| HR-6 mua sản phẩm (US-18) | Không | Could; cần tích hợp ngoài, thuộc ngoài phạm vi |
| Trang quản trị, hủy/đổi lịch, quên mật khẩu, thông báo | Không | Ngoài phạm vi Charter §4.2, cần Change Request |

### 3.2 Hành trình demo end-to-end của MVP

Khách hàng đi hết chuỗi này mà không cần ai can thiệp; QA chạy đúng chuỗi này làm kịch bản demo M4.

1. Mở trang Salon, xem danh sách và chọn một salon (US-04, US-05).
2. Xem dịch vụ và beautician của salon (US-06, US-07).
3. Bấm Đặt lịch, hệ thống yêu cầu đăng nhập; đăng ký tài khoản mới rồi đăng nhập (US-01, US-02, US-03).
4. Chọn 2 dịch vụ, thấy tổng tiền và thời lượng (US-09).
5. Chọn beautician hoặc "bất kỳ" (US-10).
6. Chọn ngày và khung giờ còn trống (US-11).
7. Xem tóm tắt, xác nhận, nhận mã đặt lịch (US-12).
8. Thử đặt lại đúng khung đó bằng tài khoản khác, hệ thống từ chối (US-13).
9. Mở Lịch của tôi, thấy lịch vừa đặt và xem chi tiết (US-14, US-15).

### 3.3 Điều kiện hoàn thành MVP (exit criteria của M4)

| # | Điều kiện | Cách kiểm | Người xác nhận |
| --- | --- | --- | --- |
| 1 | 47 AC của 14 story Must đều đạt (E1 11, E2 11 không tính US-08, E3 18, E4 7) | QA chạy test case được viết từ AC | QA |
| 2 | Không còn lỗi Critical/Major trên chức năng MVP (mục tiêu O-2) | Sổ theo dõi lỗi | QA, PM |
| 3 | Chạy được toàn bộ hành trình 3.2 trên bản IIS (Windows) bằng Chrome, Edge và Firefox | Chạy kịch bản demo | QA, OPS |
| 4 | Có dữ liệu mẫu thật: đề xuất tối thiểu 3 salon, mỗi salon ≥ 8 dịch vụ thuộc ≥ 3 nhóm và ≥ 3 beautician | Đối chiếu danh sách DP1 | PO |
| 5 | Test IDOR và anti-forgery đạt (AC-03.2, AC-03.3) | Kiểm thử bảo mật cơ bản | TL |
| 6 | Demo cho PO và ghi nhận phản hồi (Demo/Review mỗi mốc, Charter §12.1) | Biên bản demo | PO, PM |

Các ngưỡng ở dòng 4 là đề xuất của tài liệu này, chờ PO xác nhận.

### 3.4 MVP đối chiếu với Charter

| Mục Charter | MVP đáp ứng | Ghi chú |
| --- | --- | --- |
| Mục tiêu O-1 (đặt lịch) | Đủ | Kiểm chính thức ở UAT |
| Tiêu chí nghiệm thu 1–4 (§2.2) | Đủ | Tài khoản, xem thông tin, đặt lịch, xem lịch |
| Tiêu chí nghiệm thu 5 (feedback) | Chưa | Sprint 4, trước System Testing cuối |
| Tiêu chí nghiệm thu 6 (user manual, bàn giao) | Chưa | WBS 6.5, 6.6 |
| Mốc M4, 25/10/2026 | Đúng hạn nếu Sprint 1–3 xong | Theo PERT, M4 có xác suất kịp khoảng 57%, là mốc rủi ro cao thứ hai |

### 3.5 Rủi ro của MVP và cách giảm

| Rủi ro | Liên quan | Cách giảm |
| --- | --- | --- |
| M4 chỉ có 57% xác suất đúng hạn (PERT) | Time xếp hạng 1 | Giữ Sprint 3 nhẹ (10 SP) làm đệm; cắt US-08 trước; PM duyệt thay đổi ≤ 3 person-days |
| Yêu cầu đổi giữa Sprint | R1 | Baseline backlog đầu mỗi Sprint; thay đổi lớn đi qua Change Control |
| Môi trường Windows/IIS chưa sẵn | R2, DP2 | OPS kiểm tra từ Sprint 1; có phương án chạy bằng Visual Studio trên máy dựng demo |
| Lỗi luồng đặt lịch, đặc biệt trùng lịch | R3 | US-13 ở mức Must; test chồng lấn và đồng thời bắt buộc trước khi demo |
| Lỗi bảo mật (IDOR, thiếu anti-forgery) | R4 | TL duyệt mã AI sinh ra; test AC-03.2 và AC-03.3 |
| Mã do AI sinh ra sai, không chạy hoặc lệch yêu cầu | Rủi ro mới từ quy trình Gen | Human in the Loop ở Bước 4: đối chiếu từng AC, không nhận mã chưa chạy thử |

### 3.6 Quy tắc thay đổi phạm vi MVP

- Thêm hoặc bớt việc ≤ 3 person-days: PM duyệt (Charter §10.1).
- Lớn hơn 3 person-days hoặc đưa hạng mục ngoài danh sách 3.1 vào MVP: Change Control, trình Sponsor (§12.3).
- Thứ tự cắt khi trễ: US-08, US-17, rồi US-16 (chỉ khi Sponsor đồng ý vì nằm trong tiêu chí nghiệm thu).
