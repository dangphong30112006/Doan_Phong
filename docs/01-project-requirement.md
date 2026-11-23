# 01 — Project Requirement (SAMS-2026)

### 1.2 Project Requirement (kết quả)

#### 1.2.1 Tổng quan và mục tiêu

Hệ thống là ứng dụng web giúp khách hàng đăng ký tài khoản, xem salon/spa, dịch vụ và beautician, chọn nhiều dịch vụ, chọn beautician, đặt lịch theo ngày giờ, xem lại lịch đã đặt và gửi feedback, nhằm giảm thời gian chờ khi đến trực tiếp.

| Mã | Mục tiêu | Chỉ tiêu | Thời điểm đánh giá |
| --- | --- | --- | --- |
| O-1 | Nghiệp vụ | Khách chọn được salon, dịch vụ, beautician, ngày giờ và đặt lịch thành công | UAT |
| O-2 | Kỹ thuật/chất lượng | Mọi chức năng Must qua test/UAT, không còn lỗi Major/Critical chưa xử lý | UAT |
| O-3 | Lịch/chi phí | Đủ 8 mốc đúng hạn, trong ngân sách 40.000.000 VND | Đóng dự án |

#### 1.2.2 Tác nhân

| Tác nhân | Mô tả | Quyền |
| --- | --- | --- |
| Khách vãng lai (Guest) | Chưa đăng nhập | Đăng ký, đăng nhập, xem salon/dịch vụ/beautician |
| Khách hàng (Customer) | Đã đăng nhập | Mọi quyền của Guest, cộng đặt lịch, xem lịch của mình, gửi feedback |
| DevOps/IT (không phải người dùng cuối) | Nạp dữ liệu danh mục bằng seed script | Ngoài giao diện; không có màn hình quản trị trong Release 1.0 |

#### 1.2.3 Yêu cầu chức năng

| ID | Yêu cầu | HR | MoSCoW | Release | Tác nhân |
| --- | --- | --- | --- | --- | --- |
| FR-01 | Đăng ký tài khoản (họ tên, email, số điện thoại, mật khẩu) | HR-1 | Must | MVP | Guest |
| FR-02 | Đăng nhập, đăng xuất | HR-1 | Must | MVP | Guest, Customer |
| FR-03 | Kiểm soát truy cập: chỉ truy cập dữ liệu thuộc tài khoản của mình | HR-1, NFR-2 | Must | MVP | Customer |
| FR-04 | Xem danh sách salon/spa | HR-2 | Must | MVP | Guest, Customer |
| FR-05 | Xem chi tiết salon/spa (địa chỉ, giờ mở cửa, mô tả, hình) | HR-2 | Must | MVP | Guest, Customer |
| FR-06 | Xem dịch vụ của salon (tên, mô tả, giá, thời lượng, nhóm) | HR-2 | Must | MVP | Guest, Customer |
| FR-07 | Xem danh sách và hồ sơ beautician/consultant | HR-2 | Must | MVP | Guest, Customer |
| FR-08 | Tìm kiếm và lọc salon, dịch vụ theo từ khóa/nhóm | HR-2 | Should | Release 1.0 | Guest, Customer |
| FR-09 | Chọn nhiều dịch vụ trong một lần đặt | HR-3 | Must | MVP | Customer |
| FR-10 | Chọn beautician (cụ thể hoặc "bất kỳ") | HR-3 | Must | MVP | Customer |
| FR-11 | Chọn ngày và khung giờ còn trống | HR-3 | Must | MVP | Customer |
| FR-12 | Xem tóm tắt và xác nhận đặt lịch, nhận mã đặt lịch | HR-3 | Must | MVP | Customer |
| FR-13 | Chặn đặt trùng lịch của cùng một beautician | HR-3 | Must | MVP | Hệ thống |
| FR-14 | Xem danh sách lịch đã đặt của mình | HR-4 | Must | MVP | Customer |
| FR-15 | Xem chi tiết một lịch đã đặt | HR-4 | Must | MVP | Customer |
| FR-16 | Gửi feedback (điểm 1–5 và nhận xét) cho lịch đã sử dụng | HR-5 | Should | Release 1.0 | Customer |
| FR-17 | Xem lại feedback đã gửi | HR-5 | Could | Release 1.0 | Customer |
| FR-18 | Mua sản phẩm làm đẹp online | HR-6 | Could | Không lên kế hoạch | Customer |

FR-18 cần thanh toán và có thể cần tích hợp ngoài, mà Charter §4.2 loại tích hợp ngoài khỏi phạm vi; chỉ làm nếu Sponsor duyệt Change Request và còn ngân sách dự phòng (6.000.000 VND).

#### 1.2.4 Quy tắc nghiệp vụ (BR)

| ID | Quy tắc | Trạng thái |
| --- | --- | --- |
| BR-01 | Email là duy nhất. Mật khẩu tối thiểu 8 ký tự, có chữ và số, lưu dạng băm | Đề xuất |
| BR-02 | Số điện thoại Việt Nam gồm 10 chữ số, bắt đầu bằng 0 | Đề xuất |
| BR-03 | Xem salon/dịch vụ/beautician không cần đăng nhập; đặt lịch, xem lịch, feedback bắt buộc đăng nhập | Đề xuất, PO xác nhận |
| BR-04 | Một lượt đặt thuộc đúng 1 salon, có từ 1 dịch vụ của salon đó, 1 beautician và 1 giờ bắt đầu | Từ Charter |
| BR-05 | Tổng thời lượng bằng tổng thời lượng các dịch vụ; tổng tiền bằng tổng giá (VND, số nguyên). Giá và thời lượng được lưu lại tại thời điểm đặt | Đề xuất |
| BR-06 | Beautician chỉ được chọn nếu làm được tất cả dịch vụ đã chọn; "bất kỳ" thì hệ thống gán beautician rảnh đầu tiên đáp ứng điều kiện | Đề xuất |
| BR-07 | Khung giờ cách nhau 30 phút, nằm trong giờ mở cửa của salon, và lịch phải kết thúc trước giờ đóng cửa | Đề xuất |
| BR-08 | Chỉ đặt từ 2 giờ sau hiện tại đến tối đa 30 ngày tới | Đề xuất, PO xác nhận |
| BR-09 | Hai lịch của cùng một beautician không được chồng lấn khoảng \[bắt đầu, kết thúc) | Từ R3 Charter |
| BR-10 | Trạng thái lịch tự suy ra: "Sắp tới" nếu giờ kết thúc chưa qua, "Đã sử dụng" nếu đã qua; Release 1.0 không có hủy hoặc đổi lịch | Đề xuất |
| BR-11 | Feedback chỉ do chủ lịch gửi, chỉ cho lịch "Đã sử dụng", mỗi lịch một feedback, điểm 1–5, nhận xét tối đa 500 ký tự | Đề xuất |
| BR-12 | Múi giờ Asia/Ho\_Chi\_Minh (UTC+7); tiền tệ VND, định dạng 1.200.000 ₫ | Đề xuất |
| BR-13 | Khi đăng ký phải đồng ý thông báo xử lý dữ liệu cá nhân; chỉ thu thập họ tên, email, số điện thoại | Từ NFR-5 |

BR-10 giải quyết việc Release 1.0 không có màn hình quản trị để đánh dấu lịch đã hoàn thành: trạng thái được tính từ giờ kết thúc.

#### 1.2.5 Yêu cầu phi chức năng

| ID | Loại | Yêu cầu và chỉ tiêu đo được | Cách kiểm tra |
| --- | --- | --- | --- |
| NFR-1 | Hiệu năng | Đề xuất: trang danh sách phản hồi ≤ 2 giây, đăng nhập ≤ 2 giây, xác nhận đặt lịch ≤ 3 giây với 50 người dùng đồng thời trên môi trường UAT | Kiểm thử tải nhẹ ở System Testing |
| NFR-2 | Bảo mật | Mật khẩu băm (ASP.NET Core Identity), HTTPS, anti-forgery token trên mọi form, truy vấn có tham số, khóa tạm 5 phút sau 5 lần đăng nhập sai; mọi truy vấn lịch/feedback lọc theo UserId | Test IDOR: đổi ID trên URL phải bị từ chối |
| NFR-3 | Khả dụng | Đề xuất: phục vụ từ 06:00 đến 23:00 hằng ngày, đạt ≥ 99% trong giờ đó khi UAT và bảo hành. IT Rep xác nhận giờ vận hành | Theo dõi khi UAT |
| NFR-4 | Tương thích | Windows 10/11; Chrome, Edge, Firefox bản mới; giao diện co giãn từ 360 px | Test trên 3 trình duyệt |
| NFR-5 | Pháp lý | Chỉ thu thập dữ liệu tối thiểu; có thông báo và đồng ý khi đăng ký; tuân thủ quy định của đơn vị triển khai, tham chiếu Luật Bảo vệ dữ liệu cá nhân (Luật số 91/2025/QH15) | Rà soát checklist cùng IT Rep |

#### 1.2.6 Thực thể dữ liệu mức cao

| Thực thể | Thuộc tính chính | Quan hệ |
| --- | --- | --- |
| User | Id, FullName, Email, PhoneNumber, PasswordHash, ConsentAt | 1 User — n Appointment, n Feedback |
| Salon | Id, Name, Address, Phone, OpenTime, CloseTime, Description, ImageUrl | 1 Salon — n Service, n Beautician |
| ServiceCategory | Id, Name | 1 Category — n Service |
| Service | Id, SalonId, CategoryId, Name, Description, Price, DurationMinutes | n Service — n Beautician (qua BeauticianService) |
| Beautician | Id, SalonId, FullName, Specialty, Bio, PhotoUrl | n Beautician — n Service |
| Appointment | Id, Code, UserId, SalonId, BeauticianId, StartAt, EndAt, TotalPrice, TotalDurationMinutes, CreatedAt | 1 Appointment — n AppointmentService, 0..1 Feedback |
| AppointmentService | AppointmentId, ServiceId, PriceAtBooking, DurationAtBooking | Chi tiết dịch vụ của một lượt đặt |
| Feedback | Id, AppointmentId (duy nhất), UserId, Rating, Comment, CreatedAt | Thuộc 1 Appointment |

#### 1.2.7 Phạm vi

| Trong phạm vi Release 1.0 | Ngoài phạm vi (Charter §4.2) | Chưa lên kế hoạch, cần Change Request |
| --- | --- | --- |
| Đăng ký, đăng nhập | Quản trị chuyên sâu (CRUD salon, dịch vụ, báo cáo) | Hủy hoặc đổi lịch |
| Xem salon, dịch vụ, beautician | Tích hợp hệ thống ngoài (thanh toán, email, SMS) | Quên mật khẩu, xác thực email |
| Đặt lịch nhiều dịch vụ, chọn beautician, ngày giờ | Nâng cấp phần cứng | Mua sản phẩm online (HR-6) |
| Xem lịch đã đặt, gửi feedback | Tính năng ngoài yêu cầu đã duyệt | Thông báo nhắc lịch |

#### 1.2.8 Giả định, phụ thuộc, rủi ro

| Mã Charter | Nội dung | Tác động lên bước 1–4 | Người xác nhận |
| --- | --- | --- | --- |
| A1 / DP1 | Business Rep cung cấp thông tin quy trình đặt lịch và danh sách salon, dịch vụ, beautician trước 20/09/2026 | Thiếu dữ liệu thì seed data và AC không chốt được | Business Rep |
| A3 / DP2 | Máy và môi trường phát triển đạt yêu cầu kỹ thuật | Cần Visual Studio, .NET SDK, SQL Server LocalDB trên Windows để chạy mã Gen | IT Rep |
| DP3 | Sponsor/PM duyệt tài liệu baseline | Chậm duyệt thì trễ các mốc sau | Sponsor, PM |
| R1 | Yêu cầu đổi làm ảnh hưởng phạm vi và lịch | Baseline SRS, dùng change control | PM |
| R3 | Lỗi chức năng đặt lịch làm hỏng trải nghiệm | Đặt BR-09, FR-13 và AC chống trùng lịch ở mức Must | QA |
| R4 | Dữ liệu người dùng bảo vệ kém | NFR-2, FR-03 và test IDOR | Tech Lead |

#### 1.2.9 Truy vết tiêu chí nghiệm thu (Charter §2.2)

| # | Tiêu chí nghiệm thu | FR | User Story (Bước 2) |
| --- | --- | --- | --- |
| 1 | Đăng ký và đăng nhập bằng tài khoản cá nhân | FR-01, FR-02, FR-03 | US-01, US-02, US-03 |
| 2 | Xem salon/spa, dịch vụ, danh sách beautician | FR-04…FR-07 | US-04…US-07 |
| 3 | Chọn nhiều dịch vụ và đặt lịch theo ngày giờ mong muốn | FR-09…FR-13 | US-09…US-13 |
| 4 | Xem danh sách lịch đã đặt | FR-14, FR-15 | US-14, US-15 |
| 5 | Gửi feedback | FR-16 | US-16 |
| 6 | Hoàn tất user manual và biên bản bàn giao | Không phải chức năng; là sản phẩm D5, D6 | Hoạt động WBS 6.5, 6.6 |

#### 1.2.10 Câu hỏi mở cho Business Representative

1. Khách chưa đăng nhập có được xem giá dịch vụ không (BR-03)?
2. Giờ mở cửa thực tế và bước khung giờ 30 phút có đúng với các salon (BR-07)?
3. Giới hạn đặt trước 30 ngày và tối thiểu 2 giờ có phù hợp (BR-08)?
4. Có cho khách chọn beautician "bất kỳ" không (BR-06)?
5. Giờ vận hành mong muốn của hệ thống (NFR-3)?
