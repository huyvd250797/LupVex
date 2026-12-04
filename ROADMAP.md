# LUPVEX — Roadmap

Tên chính thức: LUPVEX — Land Use Planning & Valuation EXplorer. Lộ trình giữ nguyên theo Boss, không tự triển khai phiên bản sau.

| Phiên bản | Tên phiên bản | Nội dung phát triển | Trạng thái |
|---|---|---|---|
| V1.0.0 | Core Map Foundation | Khung ứng dụng, bản đồ, GPS, tìm kiếm, đo đạc, responsive | Đã xây dựng; chờ Boss nghiệm thu |
| V1.1.0 | National Administrative Data | Địa giới hành chính, tìm kiếm địa danh cũ và mới | Chưa triển khai |
| V1.2.0 | Official Planning Integration | Tích hợp hồ sơ quy hoạch chính thống | Chưa triển khai |
| V1.3.0 | Multi-Layer Planning GIS | Bản đồ nhiều lớp, chú giải, điều chỉnh độ trong suốt | Chưa triển khai |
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
