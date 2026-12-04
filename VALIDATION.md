# LUPVEX V1.2.0 — Official Planning Integration: kiểm tra phát hành

Ngày 04/12/2026. Nâng cấp từ ZIP LUPVEX-V1.1.0-National-Administrative-Data(1).zip Boss đính kèm. Node 24.22.3, npm 11.19.1.

| Hạng mục | Kết quả thực tế |
|---|---|
| Unit/data tests | 21/21 đạt: giữ 13 kiểm tra đo đạc/hành chính, thêm 8 kiểm tra quy hoạch |
| Production build | `npm run build` thành công |
| Nguồn | 14 trang công bố Chính phủ được đọc/đối chiếu; 16 PDF tải thành công, kiểm tra header/kích thước/SHA-256; không đóng gói PDF |
| Ngày hiệu lực | 5 căn cứ Công báo; 9 chưa xác minh để null, không lấy ngày ban hành thay thế |
| Độ phủ | Tính từ bản ghi: 14 hồ sơ, 5/34 địa phương, 0 lớp GIS quy hoạch; bộ chọn gọn khớp 34 mã/tên bộ dữ liệu hành chính |
| Tìm kiếm desktop | Tìm không dấu binh duong + TP.HCM trả đúng 790/QĐ-TTg, giữ phạm vi Bình Dương trước sắp xếp |
| Hồ sơ desktop | Hiển thị cơ quan/người ký/ngày/phạm vi/tài liệu gốc; hồ sơ 702 có cảnh báo chủ trương, ngày hiệu lực chưa xác minh và liên kết 586 |
| Địa phương trống | Cao Bằng báo chưa tích hợp, không kết luận địa phương không có quy hoạch; có link cổng Bộ Xây dựng |
| Bảng độ phủ | Đủ 34 địa phương, số hồ sơ 2/2/3/3/4 ở 5 nơi, còn lại chưa tích hợp |
| Mobile | Iframe 390×844: mở sheet, hồ sơ hành chính Hà Nội → hồ sơ quy hoạch lọc đúng 2 kết quả; mở 1569 có nguồn hiệu lực Công báo, footer đọc được; xem địa phương tự ẩn sheet và báo ranh hành chính tham khảo |
| Roadmap | Browser hiển thị đủ 26 phiên bản, V1.0–V1.2 đã bàn giao, V1.3–V4.0 chưa triển khai |
| Regression | Giữ nguyên 13 kiểm tra cũ và bộ dữ liệu hành chính/ranh tỉnh; không thay engine đo đạc/GPS |
| ZIP | CRC và danh mục file đã kiểm tra; đủ source, dữ liệu, giấy phép, lockfile, tài liệu; không node_modules/dist/PDF nghiên cứu/trang QA |
| Database / ENV | Không migration hoặc ENV mới |
| GitHub / Vercel | Chưa push/deploy vào tài khoản Boss; cấu hình Vercel giữ trong ZIP |

## Giới hạn xác minh
- Kiểm tra mobile là khung hiển thị 390px trong browser, chưa phải thiết bị cảm ứng/GPS thật. Chưa thử lại GPS phần cứng hay mọi trạng thái mạng/trình duyệt.
- 21 kiểm tra là logic/data cục bộ; không phải kiểm thử trực tuyến xác nhận pháp lý. Bộ lọc kết hợp và sắp xếp kiểm tra qua unit tests, không khẳng định mọi tổ hợp UI đã thử thủ công.
- Không rà soát đầy đủ mọi văn bản sửa đổi/thay thế hoặc xác nhận văn bản hiện áp dụng toàn bộ. Nguồn kiểm tra theo đợt ngày 04/12/2026, không đồng bộ liên tục.
- Không có polygon cấp xã, quy hoạch hoặc thửa đất. OCHA là ranh tham khảo theo mốc riêng. Các giới hạn nguồn hành chính V1.1.0 tiếp tục áp dụng ở DATA-SOURCES.md.
- Không khẳng định toàn bộ 3.321 đơn vị và 10.618 quan hệ đã đối chiếu pháp lý; không khẳng định bộ văn bản mới nhất/toàn quốc.
