# LUPVEX V1.3.0 — Multi-Layer Planning GIS: kiểm tra phát hành

Ngày 04/12/2026. Nền nâng cấp: đúng ZIP LUPVEX-V1.2.0-Official-Planning-Integration.zip Boss đính kèm. Node 24.22.3, npm 11.19.1.

## Kết quả kiểm tra

| Hạng mục | Kết quả và bằng chứng |
|---|---|
| Logic / data | 30/30 đạt: giữ 21 kiểm tra cũ và thêm 9 kiểm tra registry, quyền/CRS/extent, opacity, restore, reorder và trạng thái |
| Production build | npm run build thành công |
| Registry thực tế | 1 nguồn quy hoạch khảo sát ghi restricted; 0 entry approved; mọi hồ sơ V1.2.0 giữ planningGeometry null |
| Nguồn GIS | Metadata chính thức và WMS GetCapabilities đã đọc; HTTP 200 XML 1.136.033 byte. Lưu SHA-256; không gọi GetMap cho nguồn hạn chế |
| Desktop panel | Mở/đóng, checkbox, opacity, reorder, nguồn, trạng thái tích hợp và footer hoạt động |
| Opacity / thứ tự | Kéo ranh về 0 bằng bàn phím; DOM pane opacity 0, z-index đổi theo thứ tự; không sửa dữ liệu hình học |
| Tắt bản đồ nền | Checkbox tắt, không còn img tile trong tile pane; ranh vẫn tồn tại, có trạng thái đang tắt |
| Cấu hình thiết bị | Reload giữ nền tắt, ranh opacity 0 và thứ tự mới; Khôi phục bật nền/ranh, opacity 100, thứ tự mặc định |
| Lựa chọn độc lập | Mở Hà Nội từ hồ sơ → bản đồ, tắt ranh toàn quốc còn đúng 1 path lựa chọn, tắt lựa chọn không còn ranh; không dùng lớp quy hoạch giả |
| Ghi công | Sau tắt toàn bộ lớp OCHA, attribution chỉ còn Leaflet/OSM; bật lại OCHA có ghi công; không tích lũy số lần addAttribution |
| Chú giải | Khi chỉ nền bật, chú giải chỉ còn OSM; khi bật ranh/lựa chọn có ký hiệu tương ứng, không phải mã loại đất |
| Mobile | Khung iframe 390×844: mở bảng lớp dạng bottom sheet, footer Đóng trái/Xem bản đồ phải, nút tìm kiếm ẩn khi bảng lớp mở; Light và Dark đọc được |
| Đo đạc regression | Mobile chọn chế độ khoảng cách, thêm 2 điểm qua map, thấy kết quả 523,09 km và nút Xuất GeoJSON khả dụng; pane đo riêng phía trên lớp phủ |
| Hồ sơ quy hoạch regression | Tab vẫn tải danh mục 14 hồ sơ, đúng 5/34 địa phương và 0 lớp quy hoạch; bộ dữ liệu không thay đổi |
| Full roadmap | Browser đủ 26 phiên bản; V1.0–V1.2 đã bàn giao, V1.3 ghi bộ quản lý lớp bàn giao/GIS chưa tích hợp, V1.4–V4.0 chưa triển khai |
| ZIP | Kiểm tra CRC, file bắt buộc, version và đối chiếu dataset với ZIP đầu vào; không node_modules/dist/secret/trang QA/XML nghiên cứu/raster |
| Database / ENV | Không cần migration mới hoặc ENV mới |
| GitHub / deploy | Chưa push/deploy; cấu hình Vercel giữ trong source |

## Giới hạn xác minh
- Không có lớp quy hoạch đủ quyền/metadata để nghiệm thu GetMap tại runtime. Adapter WMS có source và kiểm tra điều kiện, chưa được xác nhận hoạt động end-to-end trên dịch vụ quy hoạch được cấp quyền.
- Trạng thái lỗi/thử lại và race tải ranh có xử lý source; chưa mô phỏng đầy đủ mọi lỗi mạng, CORS, PNG rỗng hoặc tình huống request chậm trên mọi trình duyệt. Không tuyên bố 30 tests là E2E hay xác nhận pháp lý.
- Mobile là khung 390px, chưa kiểm tra cảm ứng/GPS trên thiết bị thật. Chưa kiểm thử lại mọi quyền GPS, full screen hoặc tải file trên iOS.
- Extent xem Việt Nam của lớp OCHA là vùng nhìn xấp xỉ; không phải tọa độ ranh pháp lý. Giới hạn polygon xã/thửa/hiệu lực văn bản từ V1.2.0 tiếp tục áp dụng.
- Lưu cấu hình chỉ trên thiết bị. Nếu chặn/xóa localStorage sẽ trở về mặc định, không có đồng bộ tài khoản.
- Không xác nhận cập nhật pháp lý toàn quốc hoặc văn bản hiện còn áp dụng toàn bộ. Hồ sơ PDF giữ snapshot V1.2.0; nguồn GIS khảo sát là metadata của dataset có mốc cũ, không phải lớp hiện hành toàn TP.HCM.
