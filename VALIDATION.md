# LUPVEX V1.1.0 — National Administrative Data: kiểm tra phát hành

Ngày 04/12/2026. Nâng cấp từ đúng ZIP LUPVEX V1.0.0 Boss đính kèm. Node 24.22.3, npm 11.19.1.

| Hạng mục | Kết quả thực tế |
|---|---|
| Unit/data tests | 13/13 đạt: 8 kiểm tra hành chính/hình học + 5 kiểm tra đo đạc cũ |
| Production build | `npm run build` thành công |
| Dữ liệu danh mục | 34 mã tỉnh duy nhất, 3.321 mã xã duy nhất, 10.618 quan hệ, 63 tên tỉnh trước sắp xếp; kiểm tra số lượng theo tỉnh và đích liên kết, không tự điền trường thiếu |
| Ranh giới | 34 feature OCHA, join đủ 34 mã tỉnh, polygon ring khép kín, tọa độ hợp lệ; Shapely kiểm tra topology sau giảm chi tiết |
| Search desktop | Tìm không dấu Cống Vị hiển thị nhiều đích Giảng Võ/Ngọc Hà, phạm vi một phần/phần còn lại, source và mã đúng tập nguồn |
| Provincial alias | Tìm Bình Dương với bộ lọc cấp tỉnh trả một đích TP.HCM; xem hồ sơ và zoom đúng ranh tỉnh |
| Filter & pagination | Unit test lọc tỉnh/cấp/mốc, tìm mã có 0 đầu, tên trùng ở nhiều tỉnh và phân trang không lặp |
| V1.0.0 regression browser | Đo khoảng cách với ranh tỉnh bật vẫn thêm được 2 điểm, có kết quả và nút xuất; kiểm tra tính toán địa lý cũ vẫn đạt |
| Mobile | Xem khung iframe 390×844: mở/đóng sheet, tìm Bến Nghé, mở hồ sơ Sài Gòn, đọc nguồn, nút Đóng trái/Xem tỉnh phải, chuyển đến bản đồ và tự ẩn sheet |
| Full roadmap | Browser hiển thị đủ 26 phiên bản; V1.0.0 và V1.1.0 đánh dấu bàn giao, V1.2.0–V4.0.0 chưa triển khai |
| Browser error log | Trong phần log xem được chỉ thấy lỗi tiện ích trình duyệt; không thấy lỗi source LUPVEX ở các luồng đã thử |
| ZIP | Kiểm tra CRC, đủ source/dataset/licenses/lockfile/tài liệu, không có node_modules/dist/secret |
| Database | Không dùng database; không có migration mới |
| GitHub/Vercel | Chưa push/deploy vào tài khoản Boss; giữ cấu hình Vercel trong ZIP |

## Giới hạn xác minh còn lại
- Chưa thử GPS phần cứng trên điện thoại thật, mọi trình duyệt hoặc mọi trạng thái mất mạng. Không có kiểm thử thiết bị thật để khẳng định cảm ứng/GPS hoàn hảo.
- Không tuyên bố đối chiếu pháp lý đầy đủ 3.321 đơn vị và 10.618 quan hệ. Chi tiết nguồn, trường thiếu, lỗi tải một số nghị quyết và mốc dữ liệu ở DATA-SOURCES.md.
- Không có polygon cấp xã. OCHA là ranh giới tham khảo cấp tỉnh theo mốc nguồn, không phải bản đồ địa chính.
- Không khẳng định cập nhật mọi văn bản sau 20/09/2026.
