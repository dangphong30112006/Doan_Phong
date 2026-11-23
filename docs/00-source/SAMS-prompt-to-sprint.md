# SAMS-2026 — Từ Prompt đến Sprint (Bước 1–4)

Nov 4, 2026 · @Phổng

## 0. Dữ liệu đã ghi nhớ và ràng buộc áp dụng

Cả 4 bước bên dưới bám theo bảng phấn (Prompt → Requirement → Backlog/US spec/AC → MVP → chọn 1 Sprint → Gen App/Sys, Human in the Loop) và 3 tài liệu: Project Charter v1.0, PERT/WBS, sơ đồ WBS 6 nhóm. Dự án SAMS-2026 chạy từ 06/09/2026 đến 20/12/2026 (105 ngày), ngân sách 40.000.000 VND.

### 0.1 Vai trò và phần việc trong quy trình 4 bước

Charter §0 nêu tên 4 người ký; §10.2 để trống tên cho các vai trò còn lại, nên việc được gán theo vai trò. Điền tên thành viên nhóm vào cột "Người đảm nhiệm".

| Vai trò (Charter §10.2) | Người đảm nhiệm | % thời gian | Phần việc ở bước 1–4 | Hoạt động WBS |
| --- | --- | --- | --- | --- |
| Project Sponsor | Đặng Chiều Phổng | Khi cần | Duyệt thay đổi lớn (CR), duyệt việc áp dụng Sprint trong giai đoạn code | 1.1 |
| Project Manager | Hồ Tuấn Hùng | 100% | Chốt phạm vi MVP, chọn Sprint, kiểm soát lịch M4, duyệt CR ≤ 3 person-days | 1.2–1.5 |
| Business Analyst | \[điền tên\] | 50% | Viết Requirement, Backlog, US spec, Acceptance Criteria; soát prompt | 2.1–2.5 |
| Technical Lead / Architect | \[điền tên\] | 50% | Chốt tech stack, kiến trúc, soát prompt kỹ thuật và mã AI sinh ra | 3.1, 3.2, 3.4, 3.5 |
| Developers (FE / BE) | \[điền tên\] | 100% | Chạy prompt Gen, đọc hiểu, sửa và tích hợp mã; fix lỗi theo AC | 4.1–4.5 |
| QA / Tester | \[điền tên\] | 50% | Biến AC thành test case, kiểm thử Sprint, ghi lỗi | 5.1–5.6 |
| UI/UX Designer | \[điền tên\] | 30% | Wireframe/mockup làm đầu vào cho prompt giao diện | 3.3 |
| Business Unit Rep / User Rep (PO) | Thái Tuấn Việt | 30% | Cung cấp dữ liệu salon/dịch vụ/beautician (DP1), xác nhận AC, nghiệm thu demo | 2.1, 5.5 |
| IT Rep / DevOps | Cao Đình Thức | 20% | Môi trường Windows, IIS, SQL Server; nạp seed data (DP2) | 6.1, 6.2 |

Giả định: Thái Tuấn Việt giữ cả vai Business Unit Representative và Product Owner; Cao Đình Thức giữ cả vai IT Representative và DevOps. Cần xác nhận.

### 0.2 Ràng buộc của Charter và tác động lên 4 bước

| Ràng buộc (nguồn) | Nội dung | Cách xử lý trong tài liệu này |
| --- | --- | --- |
| Thứ tự ưu tiên §2.3 | Thời gian (1) > Phạm vi (2) > Chất lượng (3) > Chi phí (4) | MVP chỉ gồm Must; Should/Could bị cắt trước khi lùi lịch |
| Công nghệ C3 §7.2, NFR-4 | ASP.NET/C#, môi trường Windows, trình duyệt hiện đại | Mọi prompt yêu cầu ASP.NET Core MVC + C#, chạy trên Windows |
| Phạm vi §4.2 | Không có quản trị chuyên sâu, không tích hợp ngoài | Danh mục salon nạp bằng seed data; không có thanh toán, email, SMS |
| Mốc M4 §5 | Demo/MVP xong ngày 25/10/2026 | 3 Sprint đầu kết thúc đúng ngày 25/10/2026 |
| Ngân sách §6 | Công cụ/giấy phép 2.000.000 VND; vượt 10% tổng ngân sách cần Sponsor duyệt | Dùng gói miễn phí của Z.ai và Google AI Studio |
| Definition of Done §11 | Code xong, qua test, cập nhật tài liệu, bên có thẩm quyền nghiệm thu | Đưa vào mọi US spec ở Bước 2 |
| Quyền PM §10.1 | PM duyệt thay đổi ≤ 3 person-days | Ghi vào quy tắc thay đổi phạm vi MVP |
| Tiêu chí nghiệm thu §2.2 | 6 tiêu chí, gồm cả gửi feedback và tài liệu bàn giao | Truy vết từng tiêu chí sang US và AC |

### 0.3 Bốn điểm cần xác nhận trước khi dùng

1. **Waterfall và Sprint mâu thuẫn.** Charter §11 chọn Waterfall và ghi "Sprints are not applied", còn bảng phấn yêu cầu chọn 1 Sprint. Cách xử lý ở đây: giữ Waterfall cho toàn dự án và 8 mốc M1–M8; "Sprint" chỉ là lát cắt 8 ngày trong nhóm WBS 4 (Software development) để ra MVP đúng M4. PM nên ghi nhận ngoại lệ này vào Charter hoặc Change Request.
2. **Công cụ Gen và ràng buộc C3.** Chế độ Build của Google AI Studio mặc định sinh web React với Node.js và không nói hỗ trợ ASP.NET ([Google AI Studio Build mode](https://ai.google.dev/gemini-api/docs/aistudio-build-mode?hl=en)). Vì vậy prompt Bước 4 yêu cầu công cụ xuất mã nguồn ASP.NET Core; người thực hiện chạy bằng Visual Studio trên Windows (đúng vai trò Human in the Loop).
3. **Feedback là Should nhưng nằm trong tiêu chí nghiệm thu.** HR-5 xếp Should, nhưng tiêu chí "Users can submit feedback" vẫn có trong §2.2, nên không loại bỏ được. Feedback nằm ngoài MVP, vào Sprint 4 của Release 1.0.
4. **Các con số đề xuất.** Điểm story, ngưỡng hiệu năng, giờ hoạt động, số ngày đặt trước là đề xuất của tài liệu này vì Charter không cho số liệu; mỗi mục ghi rõ "đề xuất" để BA và PO xác nhận.

## Bước 1. Prompt → Project Requirement

Bước này biến Charter thành một Project Requirement có thể kiểm chứng: 18 yêu cầu chức năng (FR-01…FR-18) truy vết về HR-1…HR-6, 13 quy tắc nghiệp vụ, 5 yêu cầu phi chức năng có chỉ tiêu. BA soạn, PM baseline, Business Rep xác nhận (RACI §10.3: BA và PM làm, User chịu trách nhiệm duyệt SRS ở mốc M2, 20/09/2026).

### 1.1 Prompt dùng để sinh Project Requirement

Dán prompt vào Z.ai hoặc Google AI Studio, kèm toàn bộ Charter v1.0. Người duyệt kết quả: BA và Business Rep (Human in the Loop).

```text
# VAI TRÒ
Bạn là Business Analyst cao cấp, chuyên viết tài liệu Project Requirement cho đồ án phần mềm, đi từ Project Charter sang yêu cầu kiểm chứng được.

# BỐI CẢNH
- Dự án: Beauty Salon Management System (mã SAMS-2026), ứng dụng web cho khách hàng đặt lịch dịch vụ salon/spa online.
- Thời gian 06/09/2026 – 20/12/2026; ngân sách 40.000.000 VND.
- Mô hình Waterfall; riêng giai đoạn lập trình chia Sprint 8 ngày để ra MVP đúng mốc M4 (25/10/2026).
- Công nghệ bắt buộc: ASP.NET/C#, chạy trên Windows, trình duyệt hiện đại.
- Thứ tự ưu tiên ràng buộc: Time (1) > Scope (2) > Quality (3) > Cost (4).
- Yêu cầu cấp cao (MoSCoW): HR-1 đăng ký/đăng nhập (Must); HR-2 xem salon, dịch vụ, beautician (Must); HR-3 chọn nhiều dịch vụ, chọn beautician, đặt lịch (Must); HR-4 xem danh sách lịch đã đặt (Must); HR-5 gửi feedback (Should); HR-6 mua sản phẩm online (Could).
- Ngoài phạm vi: quản trị chuyên sâu, tích hợp hệ thống ngoài, tính năng ngoài yêu cầu đã duyệt.
- Phi chức năng: NFR-1 hiệu năng, NFR-2 bảo mật (user chỉ thấy dữ liệu của mình), NFR-3 khả dụng, NFR-4 tương thích Windows và trình duyệt hiện đại, NFR-5 tuân thủ pháp lý về dữ liệu cá nhân.
- Vai trò nhóm: Sponsor, PM, BA, Tech Lead, Developers, QA, UI/UX, Product Owner, DevOps.
- [DÁN TOÀN VĂN PROJECT CHARTER v1.0 Ở ĐÂY]

# NHIỆM VỤ
Viết tài liệu "Project Requirement" gồm 9 mục:
1. Tổng quan và mục tiêu (O-1, O-2, O-3).
2. Tác nhân (actor).
3. Yêu cầu chức năng FR-xx, mỗi dòng truy vết về HR-x, kèm MoSCoW và release.
4. Quy tắc nghiệp vụ BR-xx.
5. Yêu cầu phi chức năng, mỗi yêu cầu có chỉ tiêu đo được.
6. Thực thể dữ liệu mức cao.
7. Phạm vi: trong phạm vi, ngoài phạm vi, chưa lên kế hoạch.
8. Giả định, phụ thuộc, rủi ro.
9. Bảng truy vết 6 tiêu chí nghiệm thu (Charter §2.2) sang FR.

# QUY TẮC
- Chỉ dùng thông tin trong Charter. Chỗ thiếu thì ghi "[ĐỀ XUẤT]" kèm giá trị gợi ý, không khẳng định như sự thật.
- Không thêm tính năng ngoài HR-1…HR-6; những thứ bị loại phải nằm ở mục "ngoài phạm vi".
- Mỗi yêu cầu có ID duy nhất, mức MoSCoW, và đủ rõ để viết test.
- Tiếng Việt; thuật ngữ kỹ thuật giữ tiếng Anh; dùng bảng Markdown.
- Cuối bài, liệt kê các câu hỏi cần Business Representative trả lời.
```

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

## Bước 2. Product Backlog → US spec → Acceptance Criteria

Backlog gồm 17 User Story được lên kế hoạch (US-01…US-17), 1 story chưa lên kế hoạch (US-18) và 4 hạng mục nền tảng (TS-01…TS-04); mỗi story có spec và bảng Acceptance Criteria dạng Given/When/Then để QA viết test trực tiếp. FR-n trong Bước 1 tương ứng US-n.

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

### 2.3 US spec

Mỗi story có: câu chuyện, điều kiện trước, luồng chính, quy tắc áp dụng, người làm chính và người nghiệm thu, và mã AC (chi tiết ở mục 2.4). Người nghiệm thu luôn là PO (Thái Tuấn Việt) theo Charter §4.3 và RACI §10.3.

#### Epic E1 — Tài khoản (HR-1)

**US-01 — Đăng ký tài khoản** · FR-01 · Must · 3 SP · S1

- **Câu chuyện:** Là khách vãng lai, tôi muốn đăng ký tài khoản bằng họ tên, email, số điện thoại và mật khẩu, để đặt lịch và xem lịch của mình.
- **Điều kiện trước:** Chưa đăng nhập.
- **Luồng chính:** Mở trang Đăng ký → nhập họ tên, email, số điện thoại, mật khẩu, nhập lại mật khẩu, tick đồng ý xử lý dữ liệu cá nhân → bấm Đăng ký → chuyển sang trang Đăng nhập kèm thông báo thành công.
- **Quy tắc:** BR-01, BR-02, BR-13, NFR-2.
- **Làm chính / nghiệm thu:** BE, FE / PO.
- **AC:** AC-01.1 … AC-01.4.

**US-02 — Đăng nhập, đăng xuất** · FR-02 · Must · 2 SP · S1

- **Câu chuyện:** Là khách hàng có tài khoản, tôi muốn đăng nhập và đăng xuất, để sử dụng chức năng dành riêng cho tài khoản của tôi.
- **Điều kiện trước:** Đã có tài khoản (US-01).
- **Luồng chính:** Nhập email và mật khẩu → đăng nhập → quay lại trang đang xem hoặc trang chủ; header hiển thị tên và nút Đăng xuất.
- **Quy tắc:** NFR-2 (thông báo lỗi chung, khóa tạm sau 5 lần sai).
- **Làm chính / nghiệm thu:** BE, FE / PO.
- **AC:** AC-02.1 … AC-02.4.

**US-03 — Kiểm soát truy cập dữ liệu cá nhân** · FR-03 · Must · 2 SP · S1

- **Câu chuyện:** Là khách hàng, tôi muốn chỉ mình tôi xem được lịch và feedback của tôi, để thông tin cá nhân được bảo vệ.
- **Điều kiện trước:** US-02 hoàn thành.
- **Luồng chính:** Không có màn hình riêng. Áp dụng cho mọi trang cần đăng nhập: bắt buộc đăng nhập, lọc dữ liệu theo UserId, anti-forgery token trên mọi form POST.
- **Quy tắc:** NFR-2, rủi ro R4.
- **Làm chính / nghiệm thu:** TL, BE / PO và QA (test IDOR).
- **AC:** AC-03.1 … AC-03.3.

#### Epic E2 — Xem thông tin (HR-2)

**US-04 — Xem danh sách salon/spa** · FR-04 · Must · 2 SP · S1

- **Câu chuyện:** Là khách, tôi muốn xem danh sách salon/spa, để chọn nơi phù hợp.
- **Điều kiện trước:** Có dữ liệu salon (seed, TS-02). Không cần đăng nhập (BR-03).
- **Luồng chính:** Mở trang Salon → thấy các thẻ salon (ảnh, tên, địa chỉ, giờ mở cửa) sắp theo tên A–Z, phân trang 12 salon mỗi trang.
- **Quy tắc:** BR-03.
- **Làm chính / nghiệm thu:** FE, BE / PO.
- **AC:** AC-04.1 … AC-04.3.

**US-05 — Xem chi tiết salon/spa** · FR-05 · Must · 2 SP · S1

- **Câu chuyện:** Là khách, tôi muốn xem chi tiết một salon, để biết địa chỉ, giờ làm việc và dịch vụ trước khi đặt lịch.
- **Điều kiện trước:** US-04.
- **Luồng chính:** Bấm Xem chi tiết → thấy tên, địa chỉ, số điện thoại, giờ mở/đóng cửa, mô tả, ảnh, hai khu Dịch vụ và Beautician, nút Đặt lịch (Guest bấm sẽ được yêu cầu đăng nhập).
- **Quy tắc:** BR-03, BR-12.
- **Làm chính / nghiệm thu:** FE, BE / PO.
- **AC:** AC-05.1, AC-05.2.

**US-06 — Xem dịch vụ của salon** · FR-06 · Must · 3 SP · S1

- **Câu chuyện:** Là khách, tôi muốn xem dịch vụ của salon kèm giá và thời lượng, để biết mình sẽ chọn gì và tốn bao lâu.
- **Điều kiện trước:** US-05.
- **Luồng chính:** Trong trang chi tiết salon, dịch vụ được gom theo nhóm, mỗi dịch vụ có tên, mô tả ngắn, giá (1.200.000 ₫), thời lượng (phút).
- **Quy tắc:** BR-05, BR-12.
- **Làm chính / nghiệm thu:** FE, BE / PO (xác nhận giá và nhóm dịch vụ).
- **AC:** AC-06.1 … AC-06.3.

**US-07 — Xem beautician/consultant** · FR-07 · Must · 2 SP · S1

- **Câu chuyện:** Là khách, tôi muốn xem danh sách và hồ sơ beautician, để chọn người phù hợp.
- **Điều kiện trước:** US-05.
- **Luồng chính:** Trong trang chi tiết salon thấy các beautician (ảnh, họ tên, chuyên môn); bấm vào để xem tiểu sử và các dịch vụ người đó thực hiện.
- **Quy tắc:** BR-06.
- **Làm chính / nghiệm thu:** FE, BE / PO.
- **AC:** AC-07.1 … AC-07.3.

**US-08 — Tìm kiếm và lọc salon, dịch vụ** · FR-08 · Should · 2 SP · S3 (nếu còn năng lực)

- **Câu chuyện:** Là khách, tôi muốn tìm theo từ khóa và lọc theo nhóm dịch vụ, để nhanh chóng thấy đúng thứ tôi cần.
- **Điều kiện trước:** US-04, US-06.
- **Luồng chính:** Ô tìm kiếm trên trang Salon; bộ lọc nhóm và ô tìm kiếm trên khu Dịch vụ; nút Xóa bộ lọc.
- **Quy tắc:** Không phân biệt hoa thường.
- **Làm chính / nghiệm thu:** FE / PO.
- **AC:** AC-08.1 … AC-08.3.

#### Epic E3 — Đặt lịch (HR-3)

Luồng đặt lịch gồm 4 bước liên tiếp: chọn dịch vụ → chọn beautician → chọn ngày giờ → xác nhận. Đây là lõi của mục tiêu O-1 và rủi ro R3.

**US-09 — Chọn nhiều dịch vụ** · FR-09 · Must · 3 SP · S2

- **Câu chuyện:** Là khách hàng đã đăng nhập, tôi muốn chọn nhiều dịch vụ trong một lần đặt, để làm xong cùng một lượt đến salon.
- **Điều kiện trước:** Đã đăng nhập (US-02); salon có dịch vụ (US-06).
- **Luồng chính:** Từ trang salon bấm Đặt lịch → Bước 1: tick các dịch vụ; khung tạm tính tự cập nhật tổng tiền và tổng thời lượng → Tiếp tục.
- **Quy tắc:** BR-04, BR-05.
- **Làm chính / nghiệm thu:** FE, BE / PO.
- **AC:** AC-09.1 … AC-09.3.

**US-10 — Chọn beautician** · FR-10 · Must · 3 SP · S2

- **Câu chuyện:** Là khách hàng, tôi muốn chọn beautician tôi tin tưởng hoặc để hệ thống xếp người bất kỳ còn trống, để được phục vụ đúng người hoặc đúng giờ.
- **Điều kiện trước:** US-09 hoàn thành bước 1.
- **Luồng chính:** Bước 2: thấy các beautician làm được tất cả dịch vụ đã chọn, cộng mục "Bất kỳ beautician còn trống" → chọn một → Tiếp tục.
- **Quy tắc:** BR-06.
- **Làm chính / nghiệm thu:** BE, FE / PO (xác nhận "bất kỳ").
- **AC:** AC-10.1 … AC-10.3.

**US-11 — Chọn ngày và khung giờ còn trống** · FR-11 · Must · 5 SP · S2

- **Câu chuyện:** Là khách hàng, tôi muốn chọn ngày và giờ còn trống, để đặt đúng thời điểm tôi rảnh.
- **Điều kiện trước:** US-10 hoàn thành bước 2.
- **Luồng chính:** Bước 3: chọn ngày trên lịch → hệ thống liệt kê khung 30 phút còn trống (khung kín thì mờ) → chọn khung → Tiếp tục.
- **Quy tắc:** BR-07, BR-08, BR-09, BR-12.
- **Làm chính / nghiệm thu:** BE, FE / PO (xác nhận giờ mở cửa và giới hạn đặt trước).
- **AC:** AC-11.1 … AC-11.4.

**US-12 — Xem tóm tắt và xác nhận đặt lịch** · FR-12 · Must · 3 SP · S2

- **Câu chuyện:** Là khách hàng, tôi muốn xem lại toàn bộ lựa chọn trước khi xác nhận và nhận mã đặt lịch, để chắc chắn lịch đã được ghi nhận.
- **Điều kiện trước:** US-11 hoàn thành bước 3.
- **Luồng chính:** Bước 4: màn tóm tắt (salon, từng dịch vụ và giá, beautician, giờ bắt đầu–kết thúc, tổng tiền, tổng thời lượng) → Xác nhận → trang thành công có mã đặt lịch → lịch xuất hiện trong Lịch của tôi.
- **Quy tắc:** BR-04, BR-05, BR-10.
- **Làm chính / nghiệm thu:** BE, FE / PO.
- **AC:** AC-12.1 … AC-12.4.

**US-13 — Chặn đặt trùng lịch beautician** · FR-13 · Must · 5 SP · S2

- **Câu chuyện:** Là chủ salon, tôi muốn hệ thống không cho hai khách đặt cùng một beautician cùng một lúc, để không xảy ra xếp lịch chồng nhau.
- **Điều kiện trước:** US-11, US-12.
- **Luồng chính:** Không có màn hình riêng. Kiểm tra chồng lấn khi hiển thị khung giờ và kiểm tra lại lúc lưu (trong giao dịch CSDL) để chặn hai yêu cầu gần như đồng thời.
- **Quy tắc:** BR-09, rủi ro R3.
- **Làm chính / nghiệm thu:** TL, BE / PO và QA.
- **AC:** AC-13.1 … AC-13.4.

#### Epic E4 — Lịch của tôi (HR-4)

**US-14 — Xem danh sách lịch đã đặt** · FR-14 · Must · 3 SP · S3

- **Câu chuyện:** Là khách hàng, tôi muốn xem danh sách lịch mình đã đặt, để nhớ giờ đến và xem lại lịch sử.
- **Điều kiện trước:** Đã đăng nhập.
- **Luồng chính:** Mục Lịch của tôi trên menu → danh sách gồm mã, salon, ngày giờ, tổng tiền, trạng thái; "Sắp tới" ở trên (gần nhất trước), "Đã sử dụng" ở dưới (mới nhất trước).
- **Quy tắc:** BR-10, NFR-2.
- **Làm chính / nghiệm thu:** FE, BE / PO.
- **AC:** AC-14.1 … AC-14.4.

**US-15 — Xem chi tiết lịch đã đặt** · FR-15 · Must · 2 SP · S3

- **Câu chuyện:** Là khách hàng, tôi muốn xem chi tiết một lịch đã đặt, để biết chính xác dịch vụ, người làm và địa chỉ.
- **Điều kiện trước:** US-14.
- **Luồng chính:** Bấm một lịch → thấy mã, salon (địa chỉ, số điện thoại), từng dịch vụ và giá, beautician, giờ bắt đầu–kết thúc, tổng tiền, trạng thái, ngày tạo.
- **Quy tắc:** BR-05, BR-10, NFR-2.
- **Làm chính / nghiệm thu:** FE, BE / PO.
- **AC:** AC-15.1 … AC-15.3.

#### Epic E5 — Feedback (HR-5)

**US-16 — Gửi feedback cho lịch đã sử dụng** · FR-16 · Should · 5 SP · S4

- **Câu chuyện:** Là khách hàng, tôi muốn chấm điểm và nhận xét sau khi dùng dịch vụ, để salon biết mức độ hài lòng của tôi.
- **Điều kiện trước:** Có lịch ở trạng thái "Đã sử dụng" (giờ kết thúc đã qua) chưa có feedback.
- **Luồng chính:** Trong chi tiết lịch bấm Gửi đánh giá → chọn 1–5 sao, nhập nhận xét (không bắt buộc, tối đa 500 ký tự) → Gửi → thông báo cảm ơn.
- **Quy tắc:** BR-10, BR-11, NFR-2.
- **Làm chính / nghiệm thu:** BE, FE / PO. Nằm trong tiêu chí nghiệm thu số 5 của Charter.
- **AC:** AC-16.1 … AC-16.5.

**US-17 — Xem lại feedback đã gửi** · FR-17 · Could · 2 SP · S4

- **Câu chuyện:** Là khách hàng, tôi muốn xem lại đánh giá đã gửi, để biết mình đã gửi gì.
- **Điều kiện trước:** US-16.
- **Luồng chính:** Điểm và nhận xét hiển thị ngay trong chi tiết lịch tương ứng.
- **Quy tắc:** NFR-2.
- **Làm chính / nghiệm thu:** FE, BE / PO.
- **AC:** AC-17.1, AC-17.2.

#### Epic E6 — Sản phẩm (HR-6)

**US-18 — Mua sản phẩm làm đẹp online** · FR-18 · Could · Chưa lên kế hoạch

- **Câu chuyện:** Là khách hàng, tôi muốn mua sản phẩm làm đẹp online, để không phải đến salon mua trực tiếp.
- **Trạng thái:** Charter chỉ ghi "nếu triển khai" và loại tích hợp ngoài khỏi phạm vi. Chưa viết AC, chưa ước lượng; chỉ mở lại khi Sponsor duyệt Change Request và còn ngân sách dự phòng.

### 2.4 Acceptance Criteria (bảng Given / When / Then)

Mỗi dòng là một tiêu chí kiểm được bằng một test case. Loại test: UI (thao tác giao diện), INT (tích hợp, gọi qua CSDL), SEC (bảo mật). QA lấy các dòng này làm test case cho WBS 5.1.

#### E1 — Tài khoản

| AC | Given (cho trước) | When (khi) | Then (thì) | Test |
| --- | --- | --- | --- | --- |
| AC-01.1 | Khách ở trang Đăng ký | Nhập họ tên, email chưa dùng, số điện thoại và mật khẩu hợp lệ, tick đồng ý, bấm Đăng ký | Tài khoản được tạo, mật khẩu lưu dạng băm, chuyển sang trang Đăng nhập kèm thông báo "Đăng ký thành công" | UI, INT |
| AC-01.2 | Đã có tài khoản dùng email A | Đăng ký thêm với email A (không phân biệt hoa thường) | Báo "Email đã được sử dụng", không tạo tài khoản, giữ lại các trường đã nhập trừ mật khẩu | UI, INT |
| AC-01.3 | Khách ở trang Đăng ký | Mật khẩu dưới 8 ký tự hoặc thiếu chữ hoặc thiếu số, hoặc số điện thoại sai định dạng, hoặc mật khẩu nhập lại không khớp | Hiển thị lỗi cạnh đúng trường, không tạo tài khoản | UI |
| AC-01.4 | Khách ở trang Đăng ký | Bấm Đăng ký khi chưa tick đồng ý xử lý dữ liệu cá nhân | Bị chặn, hiển thị yêu cầu đồng ý (BR-13) | UI |
| AC-02.1 | Có tài khoản hợp lệ | Nhập đúng email và mật khẩu | Đăng nhập thành công, header hiển thị tên người dùng, quay lại trang đang xem trước đó hoặc trang chủ | UI |
| AC-02.2 | Khách ở trang Đăng nhập | Nhập sai email hoặc sai mật khẩu | Thông báo chung "Email hoặc mật khẩu không đúng", không nói rõ cái nào sai, không đăng nhập | UI, SEC |
| AC-02.3 | Một tài khoản đã đăng nhập sai 5 lần liên tiếp | Thử đăng nhập lần thứ 6 trong vòng 5 phút | Tài khoản bị khóa tạm 5 phút kèm thông báo, kể cả khi nhập đúng mật khẩu | INT, SEC |
| AC-02.4 | Đang đăng nhập | Bấm Đăng xuất | Phiên kết thúc, về trang chủ; dùng nút Back vào trang cá nhân thì bị yêu cầu đăng nhập | UI, SEC |
| AC-03.1 | Khách chưa đăng nhập | Truy cập trang Đặt lịch hoặc Lịch của tôi | Chuyển sang trang Đăng nhập; đăng nhập xong quay lại đúng trang đó | UI, SEC |
| AC-03.2 | Khách hàng A đã đăng nhập, lịch #X thuộc khách hàng B | A đổi ID trên URL để mở lịch #X | Trả về 404, không lộ bất kỳ dữ liệu của B | SEC |
| AC-03.3 | Khách hàng đã đăng nhập | Gửi form POST thiếu anti-forgery token | Yêu cầu bị từ chối (HTTP 400), không thay đổi dữ liệu | SEC |

#### E2 — Xem thông tin

| AC | Given (cho trước) | When (khi) | Then (thì) | Test |
| --- | --- | --- | --- | --- |
| AC-04.1 | Có ít nhất 1 salon, người xem chưa đăng nhập | Mở trang Salon | Thấy các thẻ salon gồm ảnh, tên, địa chỉ, giờ mở cửa, nút Xem chi tiết; sắp theo tên A–Z | UI |
| AC-04.2 | Không có salon nào | Mở trang Salon | Hiển thị "Chưa có salon nào", không lỗi, không trang trống | UI |
| AC-04.3 | Có hơn 12 salon | Mở trang Salon | Hiển thị 12 salon mỗi trang và điều hướng phân trang hoạt động | UI |
| AC-05.1 | Salon tồn tại | Bấm Xem chi tiết | Thấy tên, địa chỉ, số điện thoại, giờ mở/đóng cửa, mô tả, ảnh, khu Dịch vụ, khu Beautician và nút Đặt lịch | UI |
| AC-05.2 | ID salon không tồn tại | Mở URL chi tiết với ID đó | Hiển thị trang 404 thân thiện, có liên kết về danh sách salon | UI |
| AC-06.1 | Salon có dịch vụ | Mở khu Dịch vụ của salon | Mỗi dịch vụ hiển thị tên, mô tả ngắn, giá dạng 1.200.000 ₫, thời lượng tính bằng phút; chỉ gồm dịch vụ của salon đó | UI |
| AC-06.2 | Salon có dịch vụ thuộc nhiều nhóm | Mở khu Dịch vụ | Dịch vụ được gom dưới tiêu đề từng nhóm | UI |
| AC-06.3 | Salon chưa có dịch vụ | Mở chi tiết salon | Hiển thị "Salon chưa có dịch vụ" và nút Đặt lịch bị vô hiệu | UI |
| AC-07.1 | Salon có beautician | Mở khu Beautician | Thấy ảnh, họ tên, chuyên môn, mô tả ngắn; chỉ beautician của salon đó | UI |
| AC-07.2 | Đang xem danh sách beautician | Bấm một beautician | Thấy tiểu sử và danh sách dịch vụ người đó thực hiện | UI |
| AC-07.3 | Salon chưa có beautician | Mở chi tiết salon | Hiển thị "Chưa có beautician" | UI |
| AC-08.1 | Đang ở trang Salon | Nhập từ khóa vào ô tìm kiếm | Chỉ hiển thị salon có tên hoặc địa chỉ chứa từ khóa, không phân biệt hoa thường | UI |
| AC-08.2 | Đang ở khu Dịch vụ | Chọn một nhóm hoặc nhập từ khóa; sau đó bấm Xóa bộ lọc | Lọc đúng theo điều kiện; Xóa bộ lọc khôi phục đầy đủ danh sách | UI |
| AC-08.3 | Từ khóa không khớp mục nào | Thực hiện tìm kiếm | Hiển thị "Không tìm thấy kết quả phù hợp" | UI |

#### E3 — Đặt lịch

| AC | Given (cho trước) | When (khi) | Then (thì) | Test |
| --- | --- | --- | --- | --- |
| AC-09.1 | Khách hàng ở Bước 1 của một salon | Tick từ 2 dịch vụ trở lên | Khung tạm tính hiển thị ngay tổng tiền và tổng thời lượng bằng tổng các dịch vụ đã chọn | UI |
| AC-09.2 | Chưa chọn dịch vụ nào | Bấm Tiếp tục | Bị chặn, báo "Chọn ít nhất 1 dịch vụ" | UI |
| AC-09.3 | Đã chọn dịch vụ của salon A | Đổi sang đặt lịch ở salon B | Lựa chọn dịch vụ cũ bị xóa và có cảnh báo, vì dịch vụ thuộc từng salon (BR-04) | UI |
| AC-10.1 | Đã chọn dịch vụ | Vào Bước 2 | Chỉ liệt kê beautician làm được TẤT CẢ dịch vụ đã chọn, cộng lựa chọn "Bất kỳ beautician còn trống" (BR-06) | UI, INT |
| AC-10.2 | Không beautician nào làm đủ các dịch vụ đã chọn | Vào Bước 2 | Thông báo và gợi ý bỏ bớt dịch vụ, không cho Tiếp tục | UI |
| AC-10.3 | Khách chọn "Bất kỳ" | Ở Bước 4 xác nhận | Hệ thống gán beautician đủ điều kiện, rảnh, đứng đầu theo tên A–Z; màn tóm tắt hiển thị tên người được gán | INT |
| AC-11.1 | Đã chọn dịch vụ và beautician | Chọn một ngày | Liệt kê các khung 30 phút mà giờ bắt đầu cộng tổng thời lượng không vượt giờ đóng cửa và beautician không bận | UI, INT |
| AC-11.2 | Hôm nay là ngày D | Xem khung giờ ngày D và ngày D+31 | Khung trước "giờ hiện tại + 2 giờ" không chọn được; ngày quá 30 ngày không chọn được (BR-08) | UI, INT |
| AC-11.3 | Một khung đã có lịch của beautician | Xem danh sách khung | Khung đó hiển thị mờ và không chọn được | UI |
| AC-11.4 | Ngày đã kín hoàn toàn | Chọn ngày đó | Hiển thị "Ngày này đã kín lịch", không cho Tiếp tục | UI |
| AC-12.1 | Đã chọn đủ salon, dịch vụ, beautician, ngày giờ | Vào Bước 4 | Thấy salon, từng dịch vụ và giá, beautician, giờ bắt đầu–kết thúc, tổng tiền, tổng thời lượng | UI |
| AC-12.2 | Ở màn tóm tắt hợp lệ | Bấm Xác nhận | Lịch được lưu với giá và thời lượng tại thời điểm đặt (BR-05); trang thành công có mã đặt lịch duy nhất; lịch có trong Lịch của tôi | UI, INT |
| AC-12.3 | Ở màn tóm tắt | Bấm Xác nhận hai lần liên tiếp hoặc nhấn F5 sau khi gửi | Chỉ tạo 1 lịch | INT |
| AC-12.4 | Phiên đăng nhập hết hạn | Bấm Xác nhận | Không tạo lịch, yêu cầu đăng nhập lại | UI, SEC |
| AC-13.1 | Beautician X có lịch 10:00–11:00 | Khách khác xác nhận đặt X lúc 10:30 | Bị từ chối, báo "Khung giờ vừa được đặt, vui lòng chọn giờ khác" | INT |
| AC-13.2 | Beautician X có lịch 10:00–11:00 | Đặt X lúc 11:00 | Thành công, vì khoảng \[bắt đầu, kết thúc) không chồng lấn (BR-09) | INT |
| AC-13.3 | Hai khách cùng chọn một khung của cùng một beautician | Cả hai bấm Xác nhận gần như đồng thời | Chỉ 1 lịch được tạo, người còn lại nhận thông báo như AC-13.1 (kiểm tra trong giao dịch CSDL) | INT |
| AC-13.4 | Khách chọn "Bất kỳ" và beautician đứng đầu đang bận | Xác nhận đặt | Gán beautician rảnh đủ điều kiện kế tiếp; nếu không ai rảnh thì báo hết chỗ | INT |

#### E4 — Lịch của tôi

| AC | Given (cho trước) | When (khi) | Then (thì) | Test |
| --- | --- | --- | --- | --- |
| AC-14.1 | Khách hàng có nhiều lịch | Mở Lịch của tôi | Thấy mã, salon, ngày giờ, tổng tiền, trạng thái; "Sắp tới" ở trên theo thời gian tăng dần, "Đã sử dụng" ở dưới, mới nhất trước | UI |
| AC-14.2 | Khách hàng chưa có lịch | Mở Lịch của tôi | Hiển thị "Bạn chưa có lịch hẹn" và nút Đặt lịch | UI |
| AC-14.3 | Có lịch của nhiều khách hàng trong hệ thống | Mỗi khách mở Lịch của tôi | Mỗi người chỉ thấy lịch của chính mình (NFR-2) | INT, SEC |
| AC-14.4 | Lịch có giờ kết thúc đã qua | Mở Lịch của tôi | Lịch có nhãn "Đã sử dụng", lịch chưa qua có nhãn "Sắp tới" (BR-10) | INT |
| AC-15.1 | Khách hàng có một lịch | Bấm vào lịch đó | Thấy mã, salon (địa chỉ, số điện thoại), từng dịch vụ và giá, beautician, giờ bắt đầu–kết thúc, tổng tiền, trạng thái, ngày tạo | UI |
| AC-15.2 | Lịch thuộc người khác hoặc không tồn tại | Mở URL chi tiết | Trả về 404 (cùng cơ chế với AC-03.2) | SEC |
| AC-15.3 | Lịch đã sử dụng, chưa có feedback | Mở chi tiết lịch | Hiển thị nút Gửi đánh giá (nút này xuất hiện từ Sprint 4; trước đó ẩn) | UI |

#### E5 — Feedback

| AC | Given (cho trước) | When (khi) | Then (thì) | Test |
| --- | --- | --- | --- | --- |
| AC-16.1 | Lịch của mình ở trạng thái "Đã sử dụng", chưa có feedback | Chọn 1–5 sao, nhập nhận xét không quá 500 ký tự, bấm Gửi | Feedback được lưu gắn với lịch và người gửi; hiển thị "Cảm ơn bạn đã đánh giá" | UI, INT |
| AC-16.2 | Lịch ở trạng thái "Sắp tới" | Mở chi tiết lịch hoặc gõ thẳng URL gửi feedback | Không có nút Gửi; truy cập URL trực tiếp bị từ chối | UI, SEC |
| AC-16.3 | Lịch đã có feedback | Gửi thêm feedback lần hai | Bị từ chối, chỉ giữ feedback đầu tiên (BR-11) | INT |
| AC-16.4 | Đang ở form feedback | Không chọn điểm, hoặc nhận xét dài hơn 500 ký tự | Hiển thị lỗi, không lưu | UI |
| AC-16.5 | Lịch thuộc khách hàng khác | Gửi feedback cho lịch đó | Bị từ chối, không lưu (NFR-2) | SEC |
| AC-17.1 | Đã gửi feedback cho một lịch | Mở chi tiết lịch đó | Thấy điểm, nhận xét và ngày gửi | UI |
| AC-17.2 | Lịch đã sử dụng, chưa gửi feedback | Mở chi tiết lịch đó | Thấy nút Gửi đánh giá thay cho nội dung feedback | UI |

### 2.5 Kiểm tra phủ

Tổng cộng 57 AC cho 17 story đã lên kế hoạch: E1 11, E2 14, E3 18, E4 7, E5 7. Mọi yêu cầu FR-01…FR-17 có ít nhất 2 AC; 5 trong 6 tiêu chí nghiệm thu của Charter §2.2 (tài khoản, xem thông tin, đặt lịch, xem lịch, feedback) được phủ bằng AC; tiêu chí số 6 (user manual, biên bản bàn giao) là sản phẩm D5, D6 nên đi theo WBS 6.5 và 6.6, không có AC.

**Human in the Loop ở Bước 2:** BA soạn → PO (Thái Tuấn Việt) đọc và xác nhận các BR đánh dấu "PO xác nhận" → QA kiểm AC có viết test được không → PM chốt backlog và Sprint.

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

## Bước 4. Chọn 1 Sprint → Gen App/Sys (Human in the Loop)

Sprint được chọn là **Sprint 1** (01/10–08/10/2026, 24 SP, 22 AC): nền tảng ASP.NET Core, CSDL có dữ liệu mẫu, đăng ký/đăng nhập và xem salon, dịch vụ, beautician. Phần này có bộ prompt sẵn để dán vào Z.ai hoặc Google AI Studio, các cổng kiểm của con người, và danh sách kiểm AC cho QA.

### 4.1 Vì sao chọn Sprint 1

| Lý do | Giải thích |
| --- | --- |
| Mọi Sprint sau phụ thuộc vào nó | Đặt lịch (Sprint 2) cần tài khoản đăng nhập và dữ liệu salon, dịch vụ, beautician; không có Sprint 1 thì không chạy nổi Sprint nào khác |
| Rủi ro nghiệp vụ thấp | Chưa có logic chống trùng lịch (R3), nên dùng để kiểm chứng cách Gen mã ASP.NET và quy trình Human in the Loop trước khi đụng phần khó |
| Demo được độc lập | Người xem thấy ngay trang web chạy: đăng ký, đăng nhập, danh sách salon và chi tiết |
| Kích thước vừa | 24 SP chia được thành 3 lát Gen nhỏ, tránh để công cụ sinh quá nhiều mã trong một lần rồi bị cắt |
| Khớp ngày tháng | Sprint 1 bắt đầu cùng WBS 4.1–4.2 (ngày 25 theo PERT) |

Sprint 1 gồm 3 lát Gen:

| Lát | Hạng mục | Kết quả cần có | AC |
| --- | --- | --- | --- |
| P1 Nền tảng | TS-01, TS-02 | Solution chạy được, CSDL và migration, dữ liệu mẫu, layout chung | — |
| P2 Tài khoản | US-01, US-02, US-03 | Đăng ký, đăng nhập, đăng xuất, chặn truy cập trái quyền | AC-01.x, 02.x, 03.x (11 AC) |
| P3 Xem thông tin | US-04, US-05, US-06, US-07 | Danh sách salon, chi tiết, dịch vụ, beautician | AC-04.x … 07.x (11 AC) |

### 4.2 Quy trình Gen và Human in the Loop

Công cụ AI sinh mã, con người quyết định mã nào được nhận. Mỗi cổng dưới đây có người chịu trách nhiệm rõ theo vai trò ở mục 0.1.

1. **G1 — Duyệt prompt** (BA, TL): prompt đủ bối cảnh, đúng ràng buộc ASP.NET/Windows, có AC, không đưa việc ngoài phạm vi.
2. **G2 — Duyệt kế hoạch** (TL): dán P0, yêu cầu công cụ tóm tắt ràng buộc và đề xuất cây thư mục, chưa sinh mã; TL kiểm cây thư mục và gói thư viện.
3. **Gen theo lát** (BE, FE): chạy P1, rồi P2, rồi P3; mỗi lát mới ở cùng cuộc trò chuyện để công cụ nhớ các lát trước.
4. **G3 — Build và chạy** (BE, FE): chép mã vào Visual Studio, `dotnet build` không lỗi, migration chạy, dữ liệu mẫu được nạp, ứng dụng khởi động.
5. **G4 — Test theo AC** (QA): chạy danh sách kiểm 22 AC ở mục 4.6; lỗi đưa lại cho công cụ bằng prompt P4, rồi quay về G3.
6. **G5 — Review mã và bảo mật** (TL): đọc toàn bộ mã, dùng P5 để công cụ thứ hai đánh giá chéo, rồi tự xác nhận.
7. **G6 — Demo và nghiệm thu** (PO): xem demo theo hành trình bước 1–3 của mục 3.2; PM ghi nhận Sprint 1 đạt Definition of Done (Charter §11).

### 4.3 Chọn công cụ Gen

Ràng buộc C3 yêu cầu ASP.NET/C#, trong khi các công cụ Gen thường đi kèm trình xem trước cho web JavaScript. Vì vậy công cụ chỉ được dùng để sinh **mã nguồn dạng văn bản**, còn chạy thử luôn làm trên máy Windows.

| Công cụ | Dùng để | Điều đã kiểm chứng |
| --- | --- | --- |
| Google AI Studio | Sinh mã ASP.NET Core qua khung chat; làm người đánh giá chéo | Chế độ Build mặc định dùng React và Node.js, tài liệu không nói hỗ trợ ASP.NET; xuất mã dạng ZIP hoặc đồng bộ GitHub ([nguồn](https://ai.google.dev/gemini-api/docs/aistudio-build-mode?hl=en)) |
| Z.ai | Sinh mã ASP.NET Core qua khung chat; làm người đánh giá chéo | Mình chưa xác minh được từ tài liệu chính thức việc Z.ai chạy được C#; chỉ thấy mô tả của bên thứ ba về chế độ tạo web app full-stack. Nhóm nên thử trực tiếp |

Cách dùng đề xuất: chọn một công cụ làm nơi sinh mã (cả hai đều nhận cùng prompt), dùng công cụ còn lại để chấm mã bằng P5. Máy chạy cần Visual Studio 2022 trở lên, .NET 10 SDK (bản LTS; .NET 8 và .NET 9 hết hỗ trợ ngày 10/11/2026 theo [Microsoft](https://devblogs.microsoft.com/dotnet/dotnet-8-9-end-of-support/)) và SQL Server LocalDB. Nếu muốn xem giao diện ngay trong trình xem trước của công cụ, chỉ làm bản mẫu giao diện để PO góp ý, không tính là sản phẩm giao vì trái C3. Dùng gói miễn phí; nếu phải trả phí thì tính vào mục công cụ 2.000.000 VND, PM duyệt tối đa 2.000.000 VND mỗi lần.

### 4.4 Bộ prompt cho Sprint 1

Dùng theo thứ tự P0 → P1 → P2 → P3 trong cùng một cuộc trò chuyện. P4 và P5 dùng khi cần. Thay phần trong dấu \[ngoặc vuông\] trước khi gửi.

#### P0 — Prompt nền (gửi đầu tiên, chưa sinh mã)

Người dùng: BE hoặc FE, sau khi BA và TL đã qua cổng G1. Kết quả đi qua cổng G2.

```text
# VAI TRÒ
Bạn là Senior .NET Developer. Bạn viết mã ASP.NET Core sạch, an toàn, dễ đọc cho một đồ án sinh viên và luôn trả về mã đầy đủ, chạy được.

# DỰ ÁN
Beauty Salon Management System (SAMS-2026): web cho khách hàng đặt lịch dịch vụ salon/spa. Sprint 1 gồm: nền tảng, đăng ký/đăng nhập, xem salon/dịch vụ/beautician. CHƯA làm: đặt lịch, feedback, tìm kiếm/lọc, trang quản trị, mua sản phẩm.

# RÀNG BUỘC BẮT BUỘC (không được vi phạm)
1. C# và ASP.NET Core MVC (Razor Views) trên .NET 10 LTS. Chạy trên Windows với Visual Studio 2022 trở lên. Không dùng Node.js, React, Docker.
2. CSDL SQL Server (LocalDB khi phát triển) qua Entity Framework Core, code-first, có migration.
3. Đăng nhập bằng ASP.NET Core Identity: ApplicationUser kế thừa IdentityUser, thêm FullName và ConsentAt.
4. Giao diện tiếng Việt, Bootstrap 5, responsive từ 360 px, chạy tốt trên Chrome, Edge, Firefox. Tên lớp, biến, bảng đặt bằng tiếng Anh.
5. Chỉ dùng gói NuGet chính thức của Microsoft và liệt kê rõ danh sách gói. Không tích hợp dịch vụ ngoài (thanh toán, email, SMS).
6. Không để bí mật trong mã. Chuỗi kết nối LocalDB đặt trong appsettings.Development.json.
7. Mọi form POST có anti-forgery token (AutoValidateAntiforgeryToken toàn cục). Truy vấn dùng EF Core có tham số. Bật HTTPS redirection.
8. Múi giờ Asia/Ho_Chi_Minh; tiền VND hiển thị dạng 1.200.000 ₫ (culture vi-VN).

# MÔ HÌNH DỮ LIỆU (tạo đủ bằng 1 migration; Sprint 1 chỉ dùng giao diện của Salon, Service, Beautician, User)
- ApplicationUser: Id, FullName (≤100, bắt buộc), Email (duy nhất), PhoneNumber, PasswordHash, ConsentAt (UTC)
- Salon: Id, Name (≤120), Address (≤250), Phone, OpenTime (TimeOnly), CloseTime (TimeOnly), Description (≤1000), ImageUrl
- ServiceCategory: Id, Name
- Service: Id, SalonId, CategoryId, Name (≤120), Description (≤500), Price (decimal 18,0, VND), DurationMinutes (int)
- Beautician: Id, SalonId, FullName, Specialty, Bio (≤1000), PhotoUrl
- BeauticianService: BeauticianId, ServiceId (khóa kép)
- Appointment: Id, Code (duy nhất), UserId, SalonId, BeauticianId, StartAt, EndAt, TotalPrice, TotalDurationMinutes, CreatedAt; chỉ mục (BeauticianId, StartAt)
- AppointmentService: AppointmentId, ServiceId, PriceAtBooking, DurationAtBooking (khóa kép)
- Feedback: Id, AppointmentId (duy nhất), UserId, Rating (1–5), Comment (≤500), CreatedAt
Quan hệ: Salon 1–n Service; Salon 1–n Beautician; Service n–n Beautician qua BeauticianService; User 1–n Appointment; Appointment 1–n AppointmentService; Appointment 0..1 Feedback. Dùng DeleteBehavior.Restrict.

# QUY ƯỚC MÃ
- Thư mục: Controllers, Data (AppDbContext, SeedData), Models, ViewModels, Views, wwwroot.
- Controller mỏng; không viết logic phức tạp trong View. Dùng async/await; AsNoTracking cho trang chỉ đọc.
- Lỗi nhập liệu hiển thị tiếng Việt cạnh từng trường.
- Không dùng "..." hay "phần còn lại giống trên". Mỗi file trả về đầy đủ nội dung.
- Gặp chỗ mơ hồ, chọn cách đơn giản nhất và ghi vào mục "Giả định" cuối câu trả lời.

# ĐỊNH DẠNG TRẢ LỜI LƯỢT NÀY
1. Tóm tắt 5 gạch đầu dòng các ràng buộc bạn hiểu.
2. Đề xuất cây thư mục và danh sách gói NuGet.
3. Hỏi lại tối đa 3 câu nếu thực sự thiếu thông tin; nếu không, ghi "Không có câu hỏi".
4. CHƯA sinh mã ở lượt này. Chờ tôi gửi lát tiếp theo.
```

#### P1 — Lát 1: Nền tảng (TS-01, TS-02)

```text
Thực hiện LÁT 1: Nền tảng (TS-01, TS-02). Áp dụng toàn bộ ràng buộc, mô hình dữ liệu và cây thư mục đã thống nhất ở lượt trước.

Yêu cầu:
1. Tạo solution "Sams.Web" (ASP.NET Core MVC, .NET 10) theo cây thư mục đã đề xuất.
2. Tạo các entity, AppDbContext (kế thừa IdentityDbContext<ApplicationUser>), cấu hình Fluent API (độ dài, khóa, chỉ mục, DeleteBehavior.Restrict).
3. Program.cs: đăng ký DbContext SQL Server; Identity với email duy nhất, mật khẩu tối thiểu 8 ký tự và bắt buộc có chữ số, thêm validator tùy chỉnh bắt buộc có ít nhất 1 chữ cái, khóa tài khoản 5 phút sau 5 lần sai; cookie HttpOnly, hết hạn 30 phút trượt; AutoValidateAntiforgeryToken; HTTPS redirection; culture vi-VN; tự chạy migration và SeedData khi khởi động ở môi trường Development.
4. SeedData: tối thiểu 3 salon mẫu (tên giả định, không dùng thương hiệu thật), giờ mở cửa 08:00–20:00; mỗi salon ≥ 8 dịch vụ thuộc ≥ 3 nhóm (Tóc, Da mặt, Móng, Massage, Trang điểm), giá 80.000–1.500.000 ₫, thời lượng 30/45/60/90/120 phút; mỗi salon ≥ 3 beautician, mỗi beautician làm ≥ 3 dịch vụ, và có ít nhất 2 beautician cùng làm được cùng 2 dịch vụ. Seed phải chạy lại không nhân đôi dữ liệu.
5. _Layout chung: thanh điều hướng (Trang chủ, Salon, Lịch của tôi, Đăng nhập/Đăng ký hoặc tên người dùng cùng nút Đăng xuất), footer, hiển thị TempData, trang lỗi 404 và 500 thân thiện tiếng Việt.
6. Tạo vài ảnh SVG placeholder trong wwwroot/images; ImageUrl trỏ tới đó.
7. Trang chủ: giới thiệu ngắn và nút "Xem salon".

Trả về theo thứ tự: .csproj, Program.cs, Models, Data, Views/Shared, Views/Home, lệnh chạy (dotnet ef migrations add InitialCreate; dotnet ef database update; dotnet run), cuối cùng là mục "Giả định".
```

#### P2 — Lát 2: Tài khoản (US-01, US-02, US-03)

Gửi sau khi P1 đã qua cổng G3 (build và chạy được).

```text
Thực hiện LÁT 2: Tài khoản (US-01, US-02, US-03), dựa trên mã ở lát 1.

Màn hình và hành vi:
- Đăng ký (/Account/Register): họ tên, email, số điện thoại, mật khẩu, nhập lại mật khẩu, checkbox đồng ý xử lý dữ liệu cá nhân. Thành công thì lưu ConsentAt = giờ UTC hiện tại, chuyển sang /Account/Login kèm TempData "Đăng ký thành công".
- Đăng nhập (/Account/Login): email + mật khẩu, "Ghi nhớ đăng nhập" (tùy chọn); lockoutOnFailure = true. Đăng nhập xong chuyển về returnUrl nếu là URL nội bộ (kiểm tra Url.IsLocalUrl), nếu không thì về trang chủ. Header hiển thị họ tên.
- Đăng xuất (POST /Account/Logout): kết thúc phiên, về trang chủ.
- Các trang tạm có [Authorize] để kiểm quyền truy cập: /Booking/Start (hiển thị "Chức năng đặt lịch sẽ có ở Sprint 2"), /Appointments (hiển thị "Bạn chưa có lịch hẹn"), /Appointments/Details/{id} (truy vấn Appointment theo Id VÀ UserId của người đang đăng nhập; không thấy thì trả NotFound, không phân biệt "không tồn tại" với "của người khác").

Quy tắc kiểm tra (thông báo tiếng Việt cạnh trường):
- Họ tên bắt buộc, ≤ 100 ký tự. Email đúng định dạng và chưa dùng (không phân biệt hoa thường), thông báo "Email đã được sử dụng".
- Số điện thoại: đúng 10 chữ số, bắt đầu bằng 0.
- Mật khẩu ≥ 8 ký tự, có chữ và số; nhập lại phải khớp.
- Chưa tick đồng ý thì chặn, thông báo "Bạn cần đồng ý xử lý dữ liệu cá nhân".
- Khi lỗi, giữ lại dữ liệu đã nhập trừ mật khẩu.
- Đăng nhập sai: chỉ báo chung "Email hoặc mật khẩu không đúng". Bị khóa: "Tài khoản bị khóa tạm thời 5 phút do nhập sai nhiều lần".

Bảo mật: mọi POST có anti-forgery; không ghi mật khẩu vào log; trang đăng nhập không tiết lộ email có tồn tại hay không.

Tiêu chí chấp nhận cần thỏa: AC-01.1 … AC-01.4, AC-02.1 … AC-02.4, AC-03.1 … AC-03.3 (nội dung chính xác như tôi dán bên dưới).
[DÁN VÀO ĐÂY 11 DÒNG AC-01.x, AC-02.x, AC-03.x TỪ BẢNG 2.4]

Trả về: các file mới và file sửa, đầy đủ nội dung; cuối cùng là bảng "AC → file và phương thức đáp ứng".
```

#### P3 — Lát 3: Xem thông tin (US-04, 05, 06, 07)

Gửi sau khi P2 đã qua G3.

```text
Thực hiện LÁT 3: Xem thông tin (US-04, US-05, US-06, US-07), dựa trên mã các lát trước. Các trang này công khai, không cần đăng nhập. KHÔNG làm tìm kiếm/lọc (US-08).

Màn hình:
- /Salons: lưới thẻ salon (ảnh, tên, địa chỉ, giờ mở cửa dạng 08:00–20:00, nút "Xem chi tiết"), sắp theo tên A–Z, phân trang 12 salon mỗi trang (tự viết bộ phân trang, không thêm gói). Không có salon: hiển thị "Chưa có salon nào".
- /Salons/Details/{id}: tên, địa chỉ, số điện thoại, giờ mở/đóng cửa, mô tả, ảnh; khu "Dịch vụ" và khu "Beautician"; nút "Đặt lịch" trỏ tới /Booking/Start?salonId={id} (khách chưa đăng nhập bấm sẽ bị chuyển sang đăng nhập). Id không tồn tại: trang 404 thân thiện có liên kết về /Salons.
- Khu Dịch vụ: gom theo nhóm (mỗi nhóm một tiêu đề); mỗi dịch vụ gồm tên, mô tả ngắn, giá dạng 1.200.000 ₫, thời lượng dạng "60 phút". Chỉ dịch vụ của salon đó. Salon chưa có dịch vụ: hiển thị "Salon chưa có dịch vụ" và vô hiệu nút Đặt lịch.
- Khu Beautician: ảnh, họ tên, chuyên môn, mô tả ngắn; bấm vào mở /Beauticians/Details/{id}: tiểu sử, danh sách dịch vụ người đó thực hiện (kèm giá và thời lượng), liên kết về salon. Chưa có beautician: hiển thị "Chưa có beautician".

Kỹ thuật: ViewModel riêng, AsNoTracking, Include chỉ phần cần thiết, không truy vấn N+1; định dạng tiền và giờ bằng một helper dùng chung.

Tiêu chí chấp nhận cần thỏa: AC-04.1 … AC-04.3, AC-05.1 … AC-05.2, AC-06.1 … AC-06.3, AC-07.1 … AC-07.3.
[DÁN VÀO ĐÂY 11 DÒNG AC-04.x … AC-07.x TỪ BẢNG 2.4]

Trả về: các file mới và file sửa, đầy đủ nội dung; cuối cùng là bảng "AC → file và phương thức đáp ứng".
```

#### P4 — Sửa lỗi theo AC (dùng khi G4 phát hiện lỗi)

Người dùng: BE hoặc FE, dựa trên phiếu lỗi của QA.

```text
Sửa lỗi sau trong dự án Sams.Web. Chỉ sửa đúng lỗi, không đổi phần khác, không thêm tính năng.

- AC không đạt: [AC-xx.x]
- Các bước tái hiện: [1 … 2 … 3 …]
- Kết quả mong đợi (phần Then của AC): […]
- Kết quả thực tế: [mô tả và dán nguyên văn thông báo lỗi/stack trace]
- File liên quan (dán nội dung hiện tại): [đường dẫn và mã]

Trả về: (1) nguyên nhân trong 2–3 câu; (2) chỉ các file đã sửa, đầy đủ nội dung; (3) cách kiểm lại; (4) có file nào khác có thể bị ảnh hưởng không.
```

#### P5 — Đánh giá chéo mã (dùng công cụ thứ hai, cổng G5)

Người dùng: TL. Kết quả chỉ là ý kiến thứ hai; TL tự đọc mã và quyết định.

```text
Bạn là reviewer bảo mật ASP.NET Core. Dưới đây là mã Sprint 1 của dự án Sams.Web (đăng ký, đăng nhập, xem salon). Đánh giá theo checklist; mỗi mục trả lời Đạt / Không đạt / Không xác định kèm tên file và dòng:
1. Cấu hình Identity: độ dài mật khẩu, khóa tài khoản, lockoutOnFailure khi đăng nhập.
2. Anti-forgery toàn cục; không có action POST nào bị miễn.
3. Chuyển hướng returnUrl chỉ trong nội bộ (open redirect).
4. Mọi truy vấn dữ liệu cá nhân lọc theo UserId; không thể đổi ID để xem dữ liệu người khác.
5. Không có chuỗi kết nối bí mật, mật khẩu hay dữ liệu cá nhân trong log hoặc mã.
6. Truy vấn EF Core có tham số, không nối chuỗi SQL.
7. Không có TODO, placeholder, "..." hay mã chưa chạy được.
8. Có chỗ nào vượt phạm vi Sprint 1 (đặt lịch, feedback, quản trị, tích hợp ngoài) không?
Cuối cùng liệt kê tối đa 5 lỗi nghiêm trọng nhất cần sửa trước.

[DÁN MÃ VÀO ĐÂY]
```
