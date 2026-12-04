# LUPVEX V1.0.0 — Kiểm tra thực tế

Ngày: 04/12/2026. Môi trường Node 24.22.3, npm 11.19.1.

| Hạng mục | Kết quả |
|---|---|
| npm ci / lockfile | Có package-lock.json; dependency cài thành công |
| npm test | 5/5 đạt: tọa độ, khoảng cách, diện tích/chu vi, GeoJSON, vùng không hợp lệ |
| npm run build | Production build đạt |
| Bản đồ OSM thật trên trình duyệt | Tải được tile, zoom, tỷ lệ và attribution |
| Tìm Biên Hòa | API Photon trả 8 kết quả, chọn kết quả chuyển đến 10.914213, 106.891604 |
| Đo vùng desktop | Vẽ 3 điểm hiển thị diện tích/chu vi; hoàn tác về 2 điểm khóa nút xuất |
| Tọa độ không hợp lệ | 91,106 hiển thị lỗi phạm vi; không điều hướng |
| Trung tâm nguồn | Hiển thị đúng nguồn bản đồ/tìm kiếm và giới hạn dữ liệu |
| Khung mobile 390×844 | Đã xem qua iframe viewport thật; bottom sheet, tìm tọa độ và chuyển chế độ đo hoạt động; sửa overflow ngoài trang |
| GPS phần cứng | Chưa xác minh trên điện thoại thật; cần Boss thử HTTPS và cho phép vị trí |
| Tải file GeoJSON qua trình duyệt | Mã xuất đã triển khai, hình học được unit test; chưa kiểm tra file tải trên điện thoại thật |
| Mất mạng/API giới hạn | Có xử lý lỗi/timeout; chưa mô phỏng tất cả trạng thái nhà cung cấp |
| GitHub / Vercel | Chưa push/deploy vào tài khoản Boss; source sẵn cấu hình Vercel |

Không dùng mock response, tile giả, hoặc dữ liệu quy hoạch/thửa/giá đất tạo sẵn để chạy kiểm tra giao diện. Các tọa độ tổng hợp trong unit test chỉ kiểm tra toán học, không hiển thị như dữ liệu đất trong app.

## Bản đổi tên chính thức LUPVEX — 04/12/2026
- npm test: 5/5 đạt sau khi đổi tên.
- npm run build: production build thành công sau khi đổi tên.
- Kiểm tra metadata, header, package/lockfile, prefix GeoJSON và tài liệu: LUPVEX/lupvex nhất quán.
- Giữ các khóa theme cũ chỉ để đọc dự phòng; thiết lập mới dùng lupvex-theme.
- Các kiểm tra trình duyệt ở bảng trên thực hiện trên cùng chức năng trước khi đổi tên. Lần sửa tên này kiểm tra source và production build, không chạy lại GPS trên thiết bị thật.
