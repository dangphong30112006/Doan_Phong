# 04 — Acceptance Criteria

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
