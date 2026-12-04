# Changelog

## V1.3.0 — Multi-Layer Planning GIS — 2026-12-04
- Thêm bảng quản lý lớp desktop/mobile và chú giải trên bản đồ; bật/tắt, opacity 0–100%, đổi thứ tự lớp phủ, metadata và đến phạm vi.
- Tách ranh toàn quốc và làm nổi địa phương thành hai lớp điều khiển độc lập. Giữ vùng đo/marker phía trên lớp phủ.
- Lưu opacity/thứ tự/nền/ranh theo thiết bị, khôi phục mặc định; giữ giá trị 0%, xử lý dữ liệu localStorage hỏng.
- Tải ranh dùng chung, không nhân bản layer sau mỗi lần bật; chống tải muộn bật lại sau thao tác tắt; ghi công theo trạng thái layer.
- Khảo sát metadata/WMS Chính phủ TP.HCM: registry ghi restricted, 0 lớp quy hoạch tích hợp; không gọi GetMap hay tạo chú giải giả.
- Có adapter WMS 1.1.1 EPSG:3857 với cổng kiểm tra metadata/quyền dùng/extent; chưa nghiệm thu adapter bằng dịch vụ được cấp quyền.
- Thêm 9 kiểm tra layer; tổng 30 kiểm tra logic/data. Giữ nguyên dataset hành chính và 14 hồ sơ V1.2.0.
- Không dependency, ENV hoặc migration mới. Không push/deploy.

## V1.2.0 — Official Planning Integration — 2026-12-04
- Thêm không gian hồ sơ quy hoạch, 14 văn bản chính thống, bộ lọc, phân trang, chi tiết và PDF gốc.
- Tra cứu 5/34 địa phương; giữ phạm vi văn bản cũ, công bố phần chưa tích hợp và 0 lớp GIS quy hoạch.
- 16 PDF đã kiểm tra header/kích thước/SHA-256; 5 ngày hiệu lực có chứng cứ Công báo, 9 chưa xác minh.
- Phân biệt phê duyệt, điều chỉnh, kế hoạch thực hiện, chủ trương; không tự suy diễn tình trạng còn hiệu lực.
- Liên kết hồ sơ hành chính → quy hoạch và quy hoạch → ranh tỉnh tham khảo.
- Danh mục quy hoạch tải khi mở, PDF không thêm vào ZIP. Giữ nguyên bộ dữ liệu V1.1.0.
- Thêm 8 kiểm tra dữ liệu/quy tắc, tổng 21; cập nhật full roadmap, nguồn và hướng dẫn.
- Không dependency/ENV/database migration mới.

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
