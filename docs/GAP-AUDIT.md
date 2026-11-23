# Khoảng trống giữa code hiện có và Acceptance Criteria
Nguồn: đọc tĩnh repo Viet2110/BeauTy-Salon (commit 4484a95), CHƯA chạy thử. Mỗi dòng cần được Dev xác nhận khi chạy thật.
Ưu tiên theo Charter: Must trước; Time là ràng buộc số 1.

| Mã | Khoảng trống | AC/BR liên quan | Ưu tiên | Trạng thái |
| --- | --- | --- | --- | --- |
| GAP-01 | Mật khẩu chỉ cần ≥ 6 ký tự; yêu cầu là ≥ 8, có chữ và số | BR-01, AC-01.3 | Must | Mở |
| GAP-02 | Chưa khóa tài khoản sau 5 lần đăng nhập sai (thêm giới hạn lần thử) | AC-02.3, NFR-2 | Must | Mở |
| GAP-03 | Chưa có ô đồng ý xử lý dữ liệu cá nhân và cột lưu thời điểm đồng ý | BR-13, AC-01.4, NFR-5 | Must | Mở |
| GAP-04 | Chưa kiểm số điện thoại 10 số, bắt đầu bằng 0 | BR-02, AC-01.3 | Must | Mở |
| GAP-05 | Beautician là tuỳ chọn; chưa có "bất kỳ beautician" tự gán; chưa có bảng beautician–dịch vụ nên chưa lọc beautician làm được mọi dịch vụ đã chọn | BR-06, AC-10.1, AC-10.3 | Must | Mở |
| GAP-06 | Khi không chọn beautician thì không kiểm trùng lịch | BR-09, AC-13.4 | Must | Mở |
| GAP-07 | Chưa giới hạn đặt trước tối thiểu 2 giờ, tối đa 30 ngày; khung giờ 30 phút | BR-07, BR-08, AC-11.2 | Must | Mở |
| GAP-08 | Chưa chặn bấm Xác nhận hai lần | AC-12.3 | Must | Mở |
| GAP-09 | Trạng thái lịch đổi bằng SQL; cần suy ra "Sắp tới/Đã sử dụng" từ giờ kết thúc và cho phép feedback khi đã qua giờ | BR-10, BR-11, AC-14.4, AC-16.1, AC-16.2 | Must/Should | Mở |
| GAP-10 | Feedback: kiểm 1 feedback mỗi lịch, nhận xét ≤ 500 ký tự, đúng chủ lịch | BR-11, AC-16.3–16.5 | Should | Cần kiểm |
| GAP-11 | Chưa có tìm kiếm/lọc và phân trang 12 salon | US-08, AC-04.3, AC-08.x | Should | Mở |
| GAP-12 | Đã có chức năng Hủy lịch nhưng Charter không có (ngoài phạm vi). Giữ lại cần PM ghi nhận hoặc Change Request | Charter §4.2 | Quyết định | Chờ PM |
| GAP-13 | Chưa thấy helmet, giới hạn kích thước body; JWT sống 7 ngày | NFR-2 | Should | Cần kiểm |
| GAP-14 | Đổi stack so với Charter C3 (ASP.NET/C#) | Charter C3 | Quyết định | Chờ Sponsor |
| GAP-15 | Deploy: Vercel chỉ chứa frontend; API cần Render, DB cần TiDB/Aiven; đặt VITE_API_URL, CLIENT_ORIGIN, DB_SSL | NFR-3 | Must | Cần kiểm |
