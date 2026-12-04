# LUPVEX V1.2.0 — Nguồn hồ sơ quy hoạch

Ngày kiểm tra nguồn: **04/12/2026**. Đây là danh mục chọn lọc, không phải kết nối trực tiếp cơ sở dữ liệu quy hoạch toàn quốc.

## Phạm vi và cách đọc
- 14 hồ sơ tại 5/34 nhóm địa phương tra cứu. 16 PDF (14 văn bản chính + 2 tài liệu đính kèm) đã tải thành công và kiểm tra header `%PDF`, kích thước, SHA-256. Không đóng gói PDF trong source; trình duyệt mở URL gốc của Chính phủ.
- `public/data/planning.json` lưu số, tên, ngày ban hành, cơ quan, người ký, phạm vi, loại hồ sơ, thời kỳ, nguồn, SHA-256 trang HTML/PDF, ngày kiểm tra và quan hệ có căn cứ.
- Có 5 căn cứ ngày hiệu lực từ Công báo; 9 hồ sơ chưa xác minh ngày này và để `null`. Có ngày hiệu lực không xác nhận văn bản hiện vẫn áp dụng toàn bộ.
- Tất cả hồ sơ đều có `legalReviewStatus: not-fully-reviewed`. Chưa rà soát đầy đủ sửa đổi/thay thế, không tự kết luận hợp pháp hoặc khả năng xây dựng/mua bán.
- `scopeBasis: issuance-boundary`: giữ phạm vi tại thời điểm ban hành. Mã địa phương hiện nay chỉ nhóm để tìm kiếm. Không mở rộng văn bản Bình Dương/BRVT ra toàn TP.HCM hoặc Quảng Nam ra toàn Đà Nẵng.
- `planningGeometry: null` cho mọi hồ sơ. Chưa có WMS/WMTS/GeoJSON/raster quy hoạch. Ranh OCHA V1.1.0 không được gắn nhãn quy hoạch.
- Nguồn gốc là các trang công bố Chính phủ và PDF được liên kết từ trang đó; không sử dụng dữ liệu mô phỏng. Nội dung đầy đủ và bản đồ trong tài liệu phải đọc tại nguồn gốc.

## Danh mục đã tích hợp

| Số văn bản | Ngày ban hành | Phạm vi văn bản | Nhóm tra cứu | Loại hồ sơ | Trang công bố |
|---|---|---|---|---|---|
| 1569/QĐ-TTg | 2024-12-12 | Hà Nội | Thành phố Hà Nội | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=211993) |
| 1668/QĐ-TTg | 2024-12-27 | Hà Nội | Thành phố Hà Nội | Phê duyệt điều chỉnh | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=212179) |
| 1711/QĐ-TTg | 2024-12-31 | Thành phố Hồ Chí Minh (trước sắp xếp 2025) | Thành phố Hồ Chí Minh | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=212234) |
| 1125/QĐ-TTg | 2025-06-11 | Thành phố Hồ Chí Minh (trước sắp xếp 2025) | Thành phố Hồ Chí Minh | Phê duyệt điều chỉnh | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=213900) |
| 790/QĐ-TTg | 2024-08-03 | Bình Dương (trước sắp xếp 2025) | Thành phố Hồ Chí Minh | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=210846) |
| 1629/QĐ-TTg | 2023-12-16 | Bà Rịa - Vũng Tàu (trước sắp xếp 2025) | Thành phố Hồ Chí Minh | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=209225) |
| 586/QĐ-TTg | 2024-07-03 | Đồng Nai (trước sắp xếp 2025) | Thành phố Đồng Nai | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=210547) |
| 1489/QĐ-TTg | 2023-11-24 | Bình Phước (trước sắp xếp 2025) | Thành phố Đồng Nai | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=209049) |
| 702/TTg-QHĐP | 2025-06-20 | Đồng Nai (phạm vi theo văn bản ban hành năm 2025) | Thành phố Đồng Nai | Chủ trương điều chỉnh | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=214055) |
| 1287/QĐ-TTg | 2023-11-02 | Đà Nẵng (trước sắp xếp 2025) | Thành phố Đà Nẵng | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=208885) |
| 72/QĐ-TTg | 2024-01-17 | Quảng Nam (trước sắp xếp 2025) | Thành phố Đà Nẵng | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=209543) |
| 95/QĐ-TTg | 2025-01-14 | Đà Nẵng (trước sắp xếp 2025) | Thành phố Đà Nẵng | Kế hoạch thực hiện | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=212451) |
| 1516/QĐ-TTg | 2023-12-02 | Hải Phòng (trước sắp xếp 2025) | Thành phố Hải Phòng | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=209078) |
| 1639/QĐ-TTg | 2023-12-19 | Hải Dương (trước sắp xếp 2025) | Thành phố Hải Phòng | Phê duyệt | [Chính phủ](https://vanban.chinhphu.vn/?pageid=27160&docid=209259) |

## Căn cứ ngày hiệu lực đã xác minh

| Văn bản | Ngày hiệu lực theo nguồn | Chứng cứ |
|---|---|---|
| 1569/QĐ-TTg | 2024-12-12 | [Công báo Chính phủ](https://congbao.chinhphu.vn/van-ban/quyet-dinh-so-1569-qd-ttg-43514/53457.htm) |
| 1711/QĐ-TTg | 2024-12-31 | [Công báo Chính phủ](https://congbao.chinhphu.vn/van-ban/quyet-dinh-so-1711-qd-ttg-43820/54205.htm) |
| 790/QĐ-TTg | 2024-08-03 | [Công báo Chính phủ](https://congbao.chinhphu.vn/van-ban/quyet-dinh-so-790-qd-ttg-42530/51363.htm) |
| 586/QĐ-TTg | 2024-07-03 | [Công báo Chính phủ](https://congbao.chinhphu.vn/van-ban/quyet-dinh-so-586-qd-ttg-42242/50808.htm) |
| 72/QĐ-TTg | 2024-01-17 | [Công báo Chính phủ](https://congbao.chinhphu.vn/van-ban/quyet-dinh-so-72-qd-ttg-41132/48571.htm) |

Các hồ sơ còn lại hiển thị **Chưa xác minh**. Không lấy ngày ban hành thay ngày hiệu lực.

## Phân loại và quan hệ
- 702/TTg-QHĐP: công văn chủ trương điều chỉnh Quy hoạch tỉnh Đồng Nai, không phải quyết định phê duyệt điều chỉnh. Chỉ gắn liên quan đến 586/QĐ-TTg, không đánh dấu thay thế.
- 95/QĐ-TTg: kế hoạch thực hiện Quy hoạch Đà Nẵng, không phải một đồ án quy hoạch mới. Quan hệ thực hiện với 1287/QĐ-TTg.
- Quyết định điều chỉnh Hà Nội 1668 và TP.HCM 1125 là quy hoạch chung đô thị, khác cấp với quy hoạch tỉnh. Không tự gắn quan hệ thay thế giữa hai cấp.
- Tài liệu đính kèm ngoài quyết định chính được hiển thị riêng, không tự nâng thành quyết định phê duyệt.

## Cổng tham khảo
- [Cổng văn bản Chính phủ](https://vanban.chinhphu.vn/): nguồn 14 hồ sơ.
- [Công báo Chính phủ](https://congbao.chinhphu.vn/): căn cứ 5 ngày hiệu lực.
- [Cổng quy hoạch Bộ Xây dựng](https://quyhoach.xaydung.gov.vn/vn/pages/trangchu.aspx): liên kết tra cứu bổ sung; chưa tích hợp lớp GIS hay thu thập toàn bộ hồ sơ tại cổng này.

## Quy trình rà soát và cập nhật
1. Đọc trang công bố chính thức, đối chiếu số, tiêu đề, cơ quan, người ký, ngày ban hành; lấy các liên kết PDF thực tế từ trang.
2. Tải PDF, kiểm tra chữ ký định dạng, lưu kích thước và SHA-256; đọc nội dung để phân loại phạm vi/cấp/loại hồ sơ. SHA-256 dùng nhận diện bản tải, không thay xác thực chữ ký số.
3. Ngày hiệu lực chỉ điền khi có căn cứ riêng. Nếu chưa có, giữ null; ghi rõ hạn chế tình trạng áp dụng.
4. Chỉ gắn quan hệ có chứng cứ. Không suy ra thay thế từ số/ngày văn bản hoặc việc sáp nhập địa phương.
5. Chạy `npm test` và `npm run build`. Độ phủ phải tính từ bản ghi thật. Không tạo điểm/polygon hoặc hồ sơ để lấp chỗ trống.
6. Khi nguồn thay đổi cần rà soát lại nội dung và cập nhật ngày kiểm tra; không đổi snapshot chỉ để trông mới hơn.

Có thể chạy `python3 scripts/review-planning-sources.py --output /tmp/lupvex-planning-review.json` để kiểm tra lại URL/PDF và đối chiếu SHA-256 với snapshot. Công cụ chỉ xuất báo cáo, không tự sửa catalog hoặc kết luận hiệu lực.

## Giới hạn
Việc tải thành công vào ngày kiểm tra không bảo đảm URL luôn hoạt động. Danh mục chưa đầy đủ, chưa chứng minh là bộ văn bản mới nhất. Chưa có giấy phép/tài liệu đủ điều kiện để tái phát hành lớp GIS quy hoạch; bản này chỉ liên kết tài liệu công bố gốc và đóng gói metadata trích xuất có nguồn.
