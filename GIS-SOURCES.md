# LUPVEX V1.3.0 — Nguồn và điều kiện tích hợp GIS

Ngày khảo sát: **04/12/2026**. Bản này bàn giao bộ quản lý lớp. **0 lớp GIS quy hoạch được nhúng**; không có dữ liệu quy hoạch giả để minh họa chức năng.

## Các lớp đang dùng

| Lớp | Nguồn | Mốc và CRS | Quyền / phạm vi |
|---|---|---|---|
| OpenStreetMap | OSM, endpoint trong public/config.json | EPSG:3857 tiles; không xác minh mốc hiệu lực từng tile | Dữ liệu ODbL; tuân thủ tile policy. Không bulk/offline/prefetch |
| Ranh tỉnh OCHA | public/data/provinces.geojson từ OCHA/HDX | WGS84 EPSG:4326 → EPSG:3857; valid_on 25/09/2025 | CC BY-IGO. 34 tỉnh; không địa chính/quy hoạch |
| Địa phương đang chọn | Một feature từ cùng bộ OCHA | Cùng mốc/hệ tọa độ với lớp ranh | Lớp làm nổi lựa chọn, không phải nguồn dữ liệu mới |

Màu xanh và vàng là ký hiệu hiển thị của ứng dụng cho ranh và lựa chọn. Không phải hệ mã màu mục đích sử dụng đất. Hình do người dùng đo vẫn được giữ riêng, không gắn vào bộ dữ liệu hành chính/quy hoạch.

## Nguồn quy hoạch khảo sát: TP.HCM

- [Metadata chính thức — Dữ liệu quy hoạch phân khu 1/2000, lớp sử dụng đất](https://geoportal-stnmt.tphcm.gov.vn/geonetwork/srv/api/records/c6a3f541-64ea-4782-91da-2ae0f52eaede)
- [Dịch vụ GetCapabilities công khai của GeoServer](https://geodata-stnmt.tphcm.gov.vn/geoserver/wms?service=WMS&version=1.1.1&request=GetCapabilities)
- [Cổng GIS xây dựng TP.HCM](https://gisxaydung.tphcm.gov.vn/tracuuttqh)
- [Thông tin công bố cổng mới từ Trung tâm Báo chí TP.HCM](https://ttbc-hcm.gov.vn/tp-hcm-van-hanh-thu-nghiem-cong-thong-tin-cong-khai-du-lieu-quy-hoach-tren-nen-tang-gis-1021375.html)

Metadata dataset ghi bản 5/2022, ngày sửa metadata 01/05/2023 và hệ WGS84/VN2000; liên kết dịch vụ nêu dữ liệu khu vực Thủ Đức. Không tự coi đó là độ phủ/mốc pháp lý của toàn TP.HCM sau sắp xếp. Metadata của dataset cũ và việc công bố cổng mới là hai thông tin khác nhau; không tự gắn 14 hồ sơ PDF V1.2.0 vào lớp này.

**Điều kiện sử dụng theo metadata:** có phạm vi khai thác miễn phí dành cho cơ quan, tổ chức quản lý nhà nước phục vụ nghiên cứu, học thuật, phi lợi nhuận; trường hợp ngoài mục đích đó cần ý kiến chấp thuận bằng văn bản của đơn vị quản lý. LUPVEX chưa có bằng chứng chấp thuận tương ứng.

Đã tải GetCapabilities HTTP 200, định dạng WMS XML, 1.136.033 byte. SHA-256 được lưu trong public/data/layers.json. Việc endpoint công khai hoặc tải được capabilities không cấp quyền nhúng dữ liệu. Chưa xác minh đầy đủ chính xác layer name/extent/legend của lớp có thể tích hợp; không đoán thông số này.

Do đó, registry ghi `integrationStatus: restricted`, `permissionVerified: false`, `technicalVerified: false`. Ở runtime ứng dụng chỉ hiển thị metadata và liên kết cổng; không gọi GetMap, tải ảnh legend hoặc sao chép hình học quy hoạch từ nguồn này. Không đóng gói capabilities XML hay raster.

## Hợp đồng tích hợp cho quản trị source

Registry là cấu hình công khai **do quản trị source kiểm soát**, không phải nơi người dùng tự nhận đã có quyền. Các cờ kiểm tra là kết quả rà soát thủ công của quản trị, không phải tự động xác nhận giấy phép.

Adapter hiện có: **WMS 1.1.1, EPSG:3857, image/png trong suốt**. Các trường cần có để một entry approved được chấp nhận:

| Trường | Yêu cầu |
|---|---|
| id, title | ID duy nhất, không trùng base/administrative/focus; tên theo nguồn |
| type / version / crs | wms / 1.1.1 / EPSG:3857 |
| url, layerName | URL HTTPS gov.vn từ metadata; layer name đã xác minh trong capabilities |
| bounds | [west, south, east, north] WGS84 hợp lệ trong phạm vi WebMercator |
| sourceUrl, sourceDate, reviewedAt | Metadata gốc, mốc nguồn thật và ngày rà soát YYYY-MM-DD |
| integrationStatus | approved chỉ sau khi đủ điều kiện |
| technicalVerified | true sau kiểm tra GetMap PNG, vị trí, extent, CRS, min/max zoom, browser và chú giải |
| permissionVerified / permissionEvidenceUrl | true và liên kết chính thức đến giấy phép/chấp thuận áp dụng cho app |
| attribution | Chuỗi ghi công dạng text, hiển thị khi bật lớp |
| legendUrl | Ảnh chú giải từ HTTPS gov.vn đã đối chiếu, không dùng bảng màu tự tạo |
| scope / minZoom / maxZoom | Ghi phạm vi theo nguồn và giới hạn dùng thực tế |

Không chỉ đổi restricted thành approved để bỏ qua điều kiện. Không nhúng secret/token vào JSON. Nếu nhà cung cấp yêu cầu credential bí mật cần backend phù hợp ở bản sau, không đưa vào client. Nguồn hợp pháp trên domain khác cần rà soát và thay điều kiện allowlist có kiểm tra, không tùy tiện bỏ kiểm tra URL.

WMS chỉ trả ảnh hiển thị, không có nghĩa đã có polygon để tính toán diện tích hoặc xác nhận chức năng pháp lý. Bản này chưa có GetFeatureInfo, truy vấn thửa, WMTS client, chuyển VN-2000, đọc GeoTIFF, tự gắn tọa độ PDF hay API nhập URL tự do. Adapter WMS chưa được nghiệm thu với một lớp quy hoạch đã có quyền tích hợp, vì chưa có nguồn đủ điều kiện trong release.

## Xác minh khi bổ sung lớp thật
1. Lưu căn cứ nguồn/quyền, đối chiếu thời điểm và phạm vi ban hành.
2. Kiểm tra capabilities, layer name, CRS và extent; thử GetMap, legend và ghi công đúng nguồn.
3. Kiểm tra browser tải đúng PNG, không trang lỗi, ngoài phạm vi/zoom được báo đúng, tắt lớp không tiếp tục tải vùng mới.
4. Thử opacity, thứ tự lớp, viewport desktop/mobile, trạng thái lỗi/thử lại.
5. Cập nhật registry, nguồn, tests và VALIDATION; chỉ tăng số lớp theo entry đủ điều kiện thực sự. Không khẳng định toàn quốc hoặc hiện hành khi chưa đối chiếu.
