# Nguồn dữ liệu LUPVEX V1.3.0

Không dùng dữ liệu giả, seed hay câu trả lời AI làm danh mục. Các lớp có nguồn và mốc khác nhau, không được suy diễn thành dữ liệu pháp lý mới nhất.

| Thành phần | Nguồn | Mốc và mức xác minh |
|---|---|---|
| 34 mã/tên cấp tỉnh | QĐ 19/2025/QĐ-TTg, Báo Điện tử Chính phủ | 01/07/2025; đối chiếu đủ 34 mã và tên gốc |
| Đối chiếu 63 địa danh cấp tỉnh | NQ 202/2025/QH15; bảng tổng hợp Địa Chỉ Việt | Quan hệ trước/sau sắp xếp; không thể suy ra một số nhà thuộc xã nào |
| Loại đơn vị Đồng Nai / Quảng Ninh / Bắc Ninh | NQ 30, 36, 39/2026/QH16 trên Cổng Chính phủ | Lần lượt áp dụng 30/04/2026, 01/09/2026, 20/09/2026 |
| 3.321 xã/phường/đặc khu | Địa Chỉ Việt / HuyChuong, CC BY 4.0 | Theo nguồn đến 20/09/2026, dựng 02/11/2026. Kiểm tra số lượng, mã duy nhất, quan hệ cha/con; chưa xác minh toàn bộ từng dòng với bản pháp lý gốc |
| 10.618 quan hệ xã cũ → mới | Cùng nguồn Địa Chỉ Việt | Một phần/phần còn lại/toàn bộ giữ nguyên; không tự điền mã/huyện/tỉnh cũ còn thiếu. 32 quan hệ thiếu mã cũ được giữ null |
| 34 polygon tỉnh | OCHA/HDX COD-AB v02, CC BY-IGO 3.0 | Ranh tạo 01/07/2025, valid_on 25/09/2025; metadata reviewed 30/09/2026, không có nghĩa là sửa ranh năm 2026 |
| Bản đồ nền & tìm địa điểm | OpenStreetMap / Photon | Dữ liệu cộng đồng, có thể thiếu tên mới; không dùng thay cho danh mục hành chính |

Ngày truy xuất nguồn cho bản phát hành: **04/12/2026**. Không khẳng định bao phủ mọi thay đổi sau 20/09/2026. Chưa có polygon xã/phường, không dùng OSM để đoán hoặc vẽ ranh xã.

## Nguồn và giấy phép
- Danh mục tỉnh/mã: https://xaydungchinhsach.chinhphu.vn/bang-danh-muc-va-ma-so-cua-34-tinh-thanh-moi-cac-don-vi-hanh-chinh-cap-xa-moi-11925070418263625.htm
- NQ 202/2025/QH15: https://vanban.chinhphu.vn/?classid=0&docid=213930&pageid=27160
- NQ 30/2026/QH16: https://chinhphu.vn/?classid=1&docid=218009&pageid=27160
- NQ 36/2026/QH16: https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-quyet-so-36-2026-qh16-thanh-lap-thanh-pho-quang-ninh-tu-1-9-2026-119260903082603583.htm
- NQ 39/2026/QH16: https://vanban.chinhphu.vn/?classid=1&docid=219328&pageid=27160
- Kho nghị quyết cấp xã: https://xaydungchinhsach.chinhphu.vn/toan-van-34-nghi-quyet-cua-ubtvqh-ve-sap-xep-cac-don-vi-hanh-chinh-cap-xa-119250616215143373.htm
- Nguồn tổng hợp: https://diachiviet.com/du-lieu-mo/ — Địa Chỉ Việt, CC BY 4.0. Bản ghi ở https://github.com/HuyChuong/vietnam-administrative-units, commit `17bc7dd44aa71b1aff671664c6ccb2bd21ed5e32`.
- Địa Chỉ Việt cũng dùng danh mục cũ từ thanglequoc/vietnamese-provinces-database (MIT). Giữ nguyên NOTICE/MIT ở public/licenses.
- Ranh giới: https://data.humdata.org/dataset/cod-ab-vnm ; CKAN metadata https://data.humdata.org/api/3/action/package_show?id=cod-ab-vnm
- GeoJSON resource ID `048a6012-a8c2-4fa9-be87-cb6c01e9afbf`, tệp vnm_admin_boundaries.geojson.zip, OCHA ROAP / FIS / HDX.
- License: https://creativecommons.org/licenses/by/3.0/igo/legalcode ; attribution và ghi chú biến đổi tại public/licenses/OCHA-CC-BY-IGO.txt.

Metadata pháp lý cho cấp xã: phát hiện được 32 đường dẫn nghị quyết trong trang tổng hợp; tải đọc được 28, 4 trả lỗi HTTP; 2 không có link phù hợp được tìm thấy. Chỉ ghi liên kết nghị quyết trực tiếp đã đọc được; phần còn lại dẫn đến kho Chính phủ, không tự tạo URL. Đây không phải xác minh toàn bộ 10.618 quan hệ. Manifest public/data/provenance.json lưu kết quả và SHA-256.

## Biến đổi dữ liệu
- Chỉ giữ các trường phục vụ danh mục/quan hệ; không nhập dân số, giá đất, diện tích đề án hay bưu chính vì ngoài phạm vi bản này.
- Mã giữ chuỗi 2/5 ký tự, không chuyển số làm mất số 0 đầu.
- Join bằng mã tỉnh/xã; không join theo tên. Tên trùng giữ nguyên tỉnh/huyện.
- Địa danh cấp tỉnh trước sắp xếp lấy từ cột tỉnh cũ, kiểm tra đủ 63 tên và không có một tỉnh cũ bị ánh xạ nhiều mã tỉnh mới trong tập nguồn.
- Polygon OCHA chỉ lấy lớp admin1; đơn giản hóa bằng Shapely 2.1.2, `simplify(0.001, preserve_topology=True)`, giữ mã. Tọa độ không tạo bằng AI, không vẽ thủ công. Nhãn tỉnh hiện thời được nối theo mã, không khẳng định hình học mới năm 2026.
- Giảm chi tiết từng polygon có thể tạo sai lệch nhỏ giữa các cạnh chung. Không dùng làm căn cứ đo thửa hay biên giới pháp lý.
- Dữ liệu đóng gói ở public/data, không tải nguồn GitHub/HDX mỗi lần người dùng mở app.

## Tái tạo dữ liệu (chỉ dành cho người duy trì)
Không cần làm bước này để chạy/build app. Dữ liệu đã đóng gói đủ trong ZIP.

1. Tải đúng commit upstream nêu trên vào `data-cache/admin-upstream`.
2. Tải GeoJSON ZIP OCHA từ resource nêu trên, giải nén an toàn `vnm_admin1.geojson` vào `data-cache`.
3. Chép manifest `communeResolutions` từ public/data/provenance.json thành `data-cache/laws.json`, hoặc chạy `python3 scripts/fetch-laws.py` rồi chép laws.json của script vào data-cache (kết quả mạng mới có thể khác).
4. Cài công cụ chuẩn bị dữ liệu: `python3 -m pip install shapely==2.1.2`.
5. Chạy từ thư mục app:

```bash
python3 scripts/build-data.py --upstream-dir data-cache/admin-upstream --hdx-dir data-cache --output public/data
npm test
npm run build
```

SHA-256 tệp danh mục và GeoJSON gốc ở public/data/provenance.json; lưu/đối chiếu trước khi thay snapshot. Không tự đổi mốc hiệu lực khi chỉ tải lại cùng nguồn. Muốn cập nhật snapshot phải đọc văn bản thay đổi, cập nhật provenance, kiểm tra quan hệ và chạy lại kiểm tra.

## Hồ sơ quy hoạch V1.2.0
Xem [PLANNING-SOURCES.md](PLANNING-SOURCES.md) cho toàn bộ 14 văn bản, nguồn Công báo, 16 PDF đã kiểm tra và giới hạn độ phủ 5/34 địa phương. Bộ dữ liệu hành chính và ranh OCHA của V1.1.0 giữ nguyên; không được dùng làm lớp quy hoạch.

## Registry GIS V1.3.0
Xem [GIS-SOURCES.md](GIS-SOURCES.md): bộ quản lý lớp đã có, 0 lớp quy hoạch được tích hợp. Lớp OCHA và lớp làm nổi lựa chọn dùng cùng dataset ranh, không phải hai nguồn độc lập. Bản đồ nền OSM và toàn bộ bộ dữ liệu V1.2.0 giữ nguyên.
