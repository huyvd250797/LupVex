# Changelog

## V1.1.0 — National Administrative Data — 2026-12-04
- Thêm danh mục 34 tỉnh/thành, 3.321 xã/phường/đặc khu và 10.618 quan hệ cũ/mới từ nguồn có dẫn xuất, giấy phép.
- Tra cứu tên không dấu/mã, lọc cấp/tỉnh/mốc; giữ nhiều đích khi địa danh cũ bị chia.
- Thêm ranh tỉnh OCHA/HDX, chọn polygon, tooltip, zoom và bật/tắt. Không có polygon cấp xã.
- Hồ sơ địa danh có văn bản, thời điểm, nguồn và giới hạn xác minh.
- Cập nhật full roadmap với trạng thái bàn giao.
- Thêm kiểm tra dữ liệu, tìm kiếm, quan hệ và hình học, giữ kiểm tra đo đạc V1.0.0.
- Không database/migration; thay source rồi build lại, không xóa dữ liệu trên thiết bị.


## V1.0.0 — Core Map Foundation — 2026-12-04
- Tạo mới LUPVEX, bản đồ Leaflet/OSM và tìm kiếm Photon thật.
- Thêm GPS, chọn vị trí, tìm tọa độ, đo đường/vùng, hoàn tác, xóa, xuất GeoJSON.
- Giao diện desktop/mobile, Light/Dark/System, thông tin nguồn, roadmap 26 phiên bản.
- Thêm trạng thái tải/lỗi/rỗng, timeout, kiểm tra tọa độ và vùng tự giao.
- Cấu hình Vercel, lockfile, hướng dẫn GitHub/deploy.
- Không database/migration; chưa có lớp quy hoạch/thửa/giá đất chính thức.

### Chốt nhận diện LUPVEX — 2026-12-04
- Đổi tên ứng dụng theo quyết định của Boss: LUPVEX (Land Use Planning & Valuation EXplorer).
- Đồng bộ header, title/description, package/lockfile, prefix GeoJSON, khóa theme, README và roadmap.
- Giữ V1.0.0 — Core Map Foundation và toàn bộ chức năng đã có. Không có migration mới.
