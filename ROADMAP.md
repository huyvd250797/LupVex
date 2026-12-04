# LUPVEX — Roadmap

Tên chính thức: LUPVEX — Land Use Planning & Valuation EXplorer. Lộ trình giữ nguyên theo Boss, không tự triển khai phiên bản sau.

**Quy ước bàn giao Boss đã chốt:** mỗi lần bàn giao phiên bản phải hiển thị toàn bộ roadmap V1.0.0–V4.0.0 trong phản hồi, giữ đầy đủ tên phiên bản, ghi rõ bản đã xây dựng/bàn giao và bản chưa triển khai; mô tả riêng phiên bản kế tiếp. Không chỉ liệt kê các bản gần nhất.

| Phiên bản | Tên phiên bản | Nội dung phát triển | Trạng thái |
|---|---|---|---|
| V1.0.0 | Core Map Foundation | Khung ứng dụng, bản đồ, GPS, tìm kiếm, đo đạc, responsive | Đã xây dựng và bàn giao |
| V1.1.0 | National Administrative Data | Địa giới hành chính, tìm kiếm địa danh cũ và mới | Đã xây dựng và bàn giao |
| V1.2.0 | Official Planning Integration | Tích hợp hồ sơ quy hoạch chính thống | Đã xây dựng và bàn giao |
| V1.3.0 | Multi-Layer Planning GIS | Bản đồ nhiều lớp, chú giải, điều chỉnh độ trong suốt | Bản này: bàn giao bộ quản lý lớp; GIS quy hoạch chưa tích hợp |
| V1.4.0 | Planning Time Machine | Quy hoạch theo mốc thời gian và so sánh | Chưa triển khai |
| V1.5.0 | Parcel & Land Inspector | Số tờ, số thửa, phân tích khu đất | Chưa triển khai |
| V1.6.0 | Government Land Price | Bảng giá đất Nhà nước, tra cứu theo tuyến đường | Chưa triển khai |
| V1.7.0 | Market Price Intelligence | Giá thị trường, thống kê, biến động giá | Chưa triển khai |
| V1.8.0 | Land Price Heatmap | Bản đồ nhiệt giá đất | Chưa triển khai |
| V1.9.0 | Infrastructure Tracker | Cao tốc, sân bay, metro, cầu, cảng | Chưa triển khai |
| V2.0.0 | Nationwide Planning Explorer | Mở rộng độ phủ dữ liệu quy hoạch toàn quốc | Chưa triển khai |
| V2.1.0 | Planning News & Events | Trung tâm sự kiện quy hoạch | Chưa triển khai |
| V2.2.0 | Legal Document Center | Kho văn bản pháp lý và lịch sử điều chỉnh | Chưa triển khai |
| V2.3.0 | Environmental Risk Map | Ngập lụt, sạt lở, hành lang an toàn | Chưa triển khai |
| V2.4.0 | Area Intelligence | Phân tích tiềm năng khu vực | Chưa triển khai |
| V2.5.0 | Property Comparison | So sánh các khu đất và khu vực | Chưa triển khai |
| V2.6.0 | Watchlist & Notifications | Lưu khu đất, cảnh báo tự động | Chưa triển khai |
| V2.7.0 | Auction Intelligence | Theo dõi đấu giá quyền sử dụng đất | Chưa triển khai |
| V2.8.0 | Historical Satellite Explorer | So sánh ảnh vệ tinh lịch sử | Chưa triển khai |
| V2.9.0 | 3D Urban Explorer | Bản đồ địa hình và đô thị 3D | Chưa triển khai |
| V3.0.0 | AI Land Intelligence | Trợ lý AI phân tích và tổng hợp dữ liệu | Chưa triển khai |
| V3.1.0 | Smart Land Valuation | Ước tính giá đất từ dữ liệu tham khảo | Chưa triển khai |
| V3.2.0 | Area Development Scenarios | Mô phỏng các kịch bản phát triển | Chưa triển khai |
| V3.3.0 | Automated Data Quality | Kiểm tra chất lượng và độ mới dữ liệu | Chưa triển khai |
| V3.4.0 | Professional Land Report | Xuất báo cáo phân tích PDF | Chưa triển khai |
| V4.0.0 | Vietnam Land Intelligence Platform | Hoàn thiện nền tảng GIS và phân tích bất động sản | Chưa triển khai |

## V1.0.0 — Phạm vi và điều kiện nghiệm thu
- Bản đồ OSM thật, kéo/zoom, scale và nguồn hiển thị liên tục. Không bản đồ giả khi lỗi.
- Tìm địa danh trực tiếp bằng Photon/OSM hoặc tọa độ WGS84. Không gợi ý cứng giả làm dữ liệu thật.
- GPS chủ động, có sai số, thông báo từ chối/quá hạn. Cần HTTPS hoặc localhost.
- Đo đường/vùng, hoàn tác, xóa và xuất GeoJSON. Từ chối vùng tự giao/thẳng hàng.
- Giao diện desktop và bottom sheet mobile; Light/Dark/System.
- Cần nghiệm thu GPS trên thiết bị thật. Nguồn OSM là cộng đồng, chưa có dữ liệu đất chính thức.

## V1.1.0 — National Administrative Data
- Lập danh mục tỉnh/thành, xã/phường theo văn bản chính thức và thời điểm hiệu lực.
- Đối chiếu địa danh cũ/mới; lưu quan hệ đổi tên, hợp nhất, chia tách có căn cứ.
- Nguồn, số văn bản, ngày hiệu lực và ngày truy xuất cho từng tập dữ liệu.
- Phân biệt danh mục pháp lý và hình học địa giới; chỉ hiển thị polygon có nguồn/giấy phép.
- Tìm tên cũ/mới và đồng bộ vị trí bản đồ; không tự suy diễn ranh giới từ tên.
- Chưa có nguồn thì báo thiếu, không vẽ polygon giả hoặc gán dữ liệu OSM thành hồ sơ Nhà nước.

## Kết quả V1.1.0
- Danh mục tổng hợp: 34 tỉnh/thành, 3.321 xã/phường/đặc khu, 10.618 quan hệ cũ → mới.
- Tìm có/không dấu, mã đơn vị, lọc tỉnh, cấp hành chính và tên cũ/hiện tại; giữ một tên cũ có nhiều đích.
- Hình học cấp tỉnh OCHA/HDX, chọn polygon, tooltip và zoom; chưa có polygon cấp xã.
- Tên/mã cấp tỉnh đối chiếu Chính phủ và các thay đổi loại đơn vị năm 2026; danh mục xã/quan hệ tổng hợp không được gắn nhãn đã xác minh toàn bộ.
- Nguồn, giấy phép, mốc danh mục 20/09/2026, mốc hình học 25/09/2025, ngày truy xuất 04/12/2026; không khẳng định cập nhật mọi thay đổi sau mốc dữ liệu.
- Full roadmap có trong source và hộp thoại ứng dụng, đánh dấu bản đã bàn giao và bản chưa triển khai.

## V1.2.0 — Official Planning Integration: đã xây dựng
- 14 hồ sơ Chính phủ, 16 PDF gốc đã kiểm tra tải; danh mục chỉ tải khi mở tra cứu quy hoạch.
- 5/34 địa phương có hồ sơ, số lượng theo nhóm tra cứu: Hà Nội 2, Hải Phòng 2, Đà Nẵng 3, Đồng Nai 3, TP.HCM 4. Không đồng nghĩa phủ toàn bộ diện tích địa phương.
- Tìm kiếm, bộ lọc, phân trang, hồ sơ chi tiết, nguồn/PDF và hồ sơ liên quan có căn cứ.
- 5 ngày hiệu lực có nguồn Công báo, 9 để chưa xác minh; tình trạng áp dụng hiện nay chưa rà soát đầy đủ.
- Giữ phạm vi văn bản trước sắp xếp; không biến công văn chủ trương thành quyết định phê duyệt.
- Chưa có GIS quy hoạch; bản đồ chỉ có ranh hành chính tham khảo. Xem PLANNING-SOURCES.md.

## V1.3.0 — Multi-Layer Planning GIS: bản này

| Hạng mục | Trạng thái bàn giao |
|---|---|
| Bật/tắt lớp nền, ranh tỉnh, lựa chọn | Đã xây dựng và kiểm tra |
| Độ hiển thị 0–100%, thứ tự lớp phủ | Đã xây dựng và kiểm tra |
| Chú giải lớp đang bật, metadata, phạm vi | Đã xây dựng và kiểm tra |
| Lưu cấu hình thiết bị và Khôi phục | Đã xây dựng và kiểm tra |
| Desktop/mobile, trạng thái lỗi/thử lại | Đã xây dựng; giới hạn kiểm tra ở VALIDATION.md |
| Adapter WMS 1.1.1 EPSG:3857 có điều kiện | Có source; chưa nghiệm thu với dịch vụ quy hoạch được cấp quyền |
| Lớp GIS quy hoạch thực tế | **Chưa tích hợp: 0 lớp** |

Nguồn khảo sát TP.HCM có metadata yêu cầu chấp thuận bằng văn bản ngoài các mục đích cho phép; chưa xác minh đủ layer/extent/legend được nhúng. Chỉ lưu metadata và dẫn đến cổng chính thức. Xem GIS-SOURCES.md. Không đánh dấu phần độ phủ GIS hoàn thành.

## V1.4.0 — Planning Time Machine: phiên bản tiếp theo, chưa triển khai
- Dòng thời gian hồ sơ theo ngày ban hành/ngày hiệu lực có căn cứ; phân biệt hai mốc này và mốc cập nhật nguồn.
- Chọn hai hồ sơ/mốc để đối chiếu phạm vi, cơ quan, thời kỳ và loại văn bản; quan hệ sửa đổi/thay thế chỉ khi có chứng cứ.
- Bộ lọc địa phương/cấp quy hoạch dùng chung với hồ sơ V1.2.0.
- So sánh lớp bản đồ tại hai thời điểm chỉ khi có hai nguồn GIS được phép sử dụng, cùng phạm vi và mốc xác minh. Chưa có thì báo thiếu dữ liệu, không tự tạo ảnh lịch sử.
- Chưa kết luận hiệu lực hiện hành tự động hoặc phân tích pháp lý theo thửa.

Tiến độ: **đã bàn giao 4 gói phiên bản; 3 bản trước hoàn thành phạm vi đã nêu, V1.3.0 đã có bộ quản lý lớp nhưng còn phần GIS quy hoạch chưa tích hợp. 22 phiên bản V1.4.0–V4.0.0 chưa triển khai.** Không quy đổi thành % hoàn thiện dữ liệu toàn quốc.
