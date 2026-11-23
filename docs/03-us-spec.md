# 03 — User Story spec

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
