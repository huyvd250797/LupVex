# LUPVEX V1.3.0 — Multi-Layer Planning GIS

LUPVEX là tên chính thức được Boss chốt ngày 04/12/2026, viết tắt từ **Land Use Planning & Valuation EXplorer**: khám phá quy hoạch sử dụng đất và định giá. Đây là định hướng dài hạn; V1.0.0 mới triển khai bản đồ nền, tìm kiếm và đo đạc. Dự án độc lập với VietWards.
Bản V1.1.0 bổ sung danh mục hành chính cũ/mới và ranh giới cấp tỉnh có nguồn, giữ bản đồ, GPS, đo đạc và xuất GeoJSON của V1.0.0.

Bản V1.2.0 thêm không gian **Hồ sơ quy hoạch**: 14 hồ sơ gốc Chính phủ, nhóm tra cứu 5/34 địa phương; chưa có lớp GIS quy hoạch. Xem PLANNING-SOURCES.md để đối chiếu từng hồ sơ.

Bản V1.3.0 bổ sung quản lý lớp, opacity, thứ tự lớp phủ và chú giải. **Có 0 lớp GIS quy hoạch tích hợp**: nguồn khảo sát TP.HCM chưa đủ căn cứ quyền sử dụng và kỹ thuật để nhúng. Xem GIS-SOURCES.md.

## 1. Chức năng
- Bản đồ Leaflet/OpenStreetMap: kéo, zoom, thước tỷ lệ, về góc nhìn Việt Nam, toàn màn hình nếu trình duyệt hỗ trợ.
- Tìm địa danh bằng Photon/OSM trong khung Việt Nam; tìm tọa độ theo `vĩ độ, kinh độ`, ví dụ `10.77, 106.70`. Tên địa danh không phải danh mục hành chính pháp lý.
- Chọn vị trí, xem/copy tọa độ WGS84. Không tự suy diễn thông tin pháp lý từ vị trí.
- GPS chỉ khi nhấn nút, có bán kính sai số và xử lý từ chối/quá hạn.
- Đo đường bằng từ 2 điểm; vùng từ 3 đỉnh; hỗ trợ hoàn tác, xóa; chặn vùng tự giao/thẳng hàng. Chuyển công cụ sẽ xóa vùng đo hiện tại.
- GeoJSON dùng thứ tự `[kinh độ, vĩ độ]`, xuất hình do người dùng vẽ và kết quả tham khảo.
- Responsive: sidebar máy tính; nút Tìm kiếm & công cụ mở bottom sheet trên điện thoại; tự ẩn sheet khi chọn chế độ đo để nhấn bản đồ. Mở lại sheet để xem/xuất kết quả.
- Giao diện Light/Dark/System; lưu lựa chọn trên thiết bị, không đồng bộ tài khoản. Dark chỉ áp dụng giao diện, giữ nguyên màu bản đồ nguồn.
- Trung tâm nguồn dữ liệu và đầy đủ 26 phiên bản roadmap.

## 2. Công nghệ & môi trường
Vite 8.4.1, JavaScript ES modules, Leaflet 1.9.4, Turf 7.5.1; Node >=22.12.0, khuyến nghị Node 24 LTS. Phiên bản cài thực tế được khóa trong package-lock.json.
Không cần Supabase, tài khoản hay database cho V1.3.0. Không có SQL migration.
Cần Internet để tải bản đồ/tìm địa điểm. Không có tính năng tải bản đồ offline.

## 3. Chạy local
Giải nén, mở terminal ngay thư mục có package.json:

```bash
npm ci
npm run dev
```
Mở URL Vite in ra. Để thử điện thoại cùng Wi-Fi, dùng địa chỉ LAN Vite hiển thị; GPS trên HTTP LAN thường bị chặn, dùng bản HTTPS đã deploy để kiểm tra GPS.
Không mở index.html trực tiếp qua file://.

## 4. Cấu hình dữ liệu
Không cần `.env` hoặc API key mặc định. `public/config.json` là cấu hình công khai:

| Thuộc tính | Ý nghĩa |
|---|---|
| tileUrl | URL tile XYZ, mặc định HTTPS OSM |
| tileAttribution / tileAttributionUrl | Ghi công bắt buộc, phải sửa đúng khi đổi nhà cung cấp |
| tileMaxZoom | Độ zoom tối đa nhà cung cấp hỗ trợ |
| searchUrl | Endpoint API tương thích Photon |
| searchName / searchSourceUrl | Tên và nguồn dịch vụ tìm kiếm |

File được tải lúc mở ứng dụng; có thể thay riêng file này trên máy chủ static mà không sửa mã JS. Trên Vercel qua Git thì cập nhật file rồi push để deploy lại.
Chỉ điền nguồn tin cậy do quản trị kiểm soát. Không đặt secret trong config hoặc biến VITE_: chúng đều công khai ở trình duyệt. Nếu dịch vụ cần khóa bí mật, tích hợp backend ở phiên bản sau.

## 5. Nguồn dữ liệu & giới hạn vận hành
- Bản đồ: https://www.openstreetmap.org/copyright — dữ liệu cộng đồng theo giấy phép ODbL; **không phải dữ liệu địa chính Nhà nước**.
- Tile policy: https://operations.osmfoundation.org/policies/tiles/ — giữ attribution và Referer, cache theo HTTP trình duyệt, không prefetch/bulk/offline, không đảm bảo SLA. App tải tile trong vùng xem, dùng browser cache, không service worker.
- Tìm kiếm: https://github.com/komoot/photon — API demo https://photon.komoot.io/api/ dùng OSM. Dịch vụ chỉ cho mức sử dụng hợp lý, có thể throttle/chặn/ngừng. App tìm khi submit, giới hạn thao tác và cache trong phiên; không crawler/auto-complete. Khi có nhiều người dùng, cần endpoint Photon riêng hoặc nhà cung cấp được phép, cấu hình searchUrl tương ứng.
- Không dùng public Nominatim làm dịch vụ tìm kiếm generic.
- Thời điểm truy xuất không phải ngày hiệu lực hoặc ngày cập nhật hồ sơ. Tile không có thời điểm hiệu lực từng khu vực được xác minh; ứng dụng không tự tạo ngày cập nhật.
- GPS được thiết bị cung cấp. Truy vấn tìm kiếm gửi đến Photon, vùng bản đồ xem/IP được nhà cung cấp tile nhìn thấy. Không có backend thu thập GPS của ứng dụng. Theme lưu localStorage; vùng đo chỉ ở bộ nhớ và mất khi tải lại trang trừ khi đã xuất GeoJSON.
- V1.2.0 có danh mục hành chính, ranh tỉnh tham khảo OCHA và 14 hồ sơ quy hoạch chính thống; chưa có polygon cấp xã, lớp GIS quy hoạch, thông tin thửa, giá đất, vệ tinh hoặc kết luận pháp lý. Không có dữ liệu giả/seed/demo trong sản phẩm.
- Đo geodesic trên mô hình cầu bằng Turf, không phải phép đo chiếu VN-2000; không tính cao độ. Chỉ tham khảo; không thay thế trích đo địa chính, diện tích trên giấy chứng nhận hay kết luận pháp lý.

## 6. Kiểm tra & build
```bash
npm test
npm run build
npm run preview
```
`npm test` kiểm tra phạm vi tọa độ, khoảng cách chuẩn xích đạo, diện tích/chu vi, thứ tự GeoJSON và hình tự giao/thẳng hàng. Build thành công tạo `dist/`.
Xem VALIDATION.md cho kết quả thực tế và phần chưa xác minh.

## 7. GitHub
Tạo repository trống trong tài khoản của Boss, thay URL đích thật:
```bash
git init
git add .
git commit -m "LUPVEX V1.3.0 Multi-Layer Planning GIS"
git branch -M main
git remote add origin https://github.com/YOUR_ACCOUNT/YOUR_REPOSITORY.git
git push -u origin main
```
Nếu repo đã có source, clone trước; sao lưu, chép source vào checkout, xem diff và giữ công việc ngoài phạm vi. Nếu `fetch first`, chạy `git fetch origin`, xem `git log --oneline --all --graph`, merge/rebase phù hợp, giải quyết xung đột rồi push. Không force push mặc định.

## 8. Deploy Vercel
1. Import repository GitHub từ Vercel, chọn branch main.
2. Root directory là thư mục chứa package.json (nếu có wrapper LUPVEX thì chọn đúng thư mục trong repo).
3. Framework Vite; Install `npm ci`; Build `npm run build`; Output `dist`; Node 24.x. Không cần ENV/database/callback đăng nhập.
4. Deploy, mở URL HTTPS thực tế, thử tìm địa điểm, đo và GPS trên điện thoại.
5. Những lần sau push main sẽ kích hoạt deploy nếu đã bật Git integration.
Có vercel.json. Có thể dùng Netlify: Build `npm run build`, Publish `dist`; không cần backend. Tích hợp Git cho cả hai được thiết lập trong tài khoản hosting của Boss; source này chưa được push/deploy vào tài khoản nào.

## 9. Nâng cấp và quay lại
Không cần migration. Trước khi đổi source, xuất các vùng đo cần giữ và lưu ZIP bản hiện tại. Có thể redeploy commit/bản V1.2.0 để quay lại. Không reset database vì bản này không có database.

## 10. Lỗi thường gặp
- Bản đồ không tải: kiểm tra Internet, bộ chặn nội dung và tileUrl/attribution. Dùng nút Thử lại; không dùng file://. Không thay bản đồ lỗi bằng ảnh minh họa.
- Tìm kiếm chậm/không thấy: đợi tối đa 12 giây, thử từ khóa khác hoặc tọa độ; Photon có thể thiếu địa danh mới. Không suy diễn thành tên hành chính chính thức.
- GPS không hoạt động: cần HTTPS/localhost, quyền vị trí, GPS thiết bị bật. Mạng trong nhà có thể cho sai số lớn.
- Xuất GeoJSON bị khóa: thêm đủ điểm, bỏ cạnh cắt nhau/thẳng hàng.
- Copy không được: trình duyệt có thể chặn Clipboard trên HTTP; chọn tọa độ hiển thị và copy thủ công.
- Popup chỉ scroll bên trong; Escape hoặc Đóng để đóng.

## 11. Phiên bản sau
V1.4.0 — Planning Time Machine: mốc thời gian hồ sơ và so sánh những bản/lớp có thời điểm xác minh. Không tự tạo lớp lịch sử khi chưa có nguồn. Chưa triển khai. Xem full ROADMAP.md.
Để nâng cấp, gửi lại ZIP mới nhất và nêu phiên bản cần thực hiện. Không mặc định nguồn của phiên làm việc cũ còn tồn tại.

## Nhận diện chính thức
- Tên hiển thị và prefix file xuất: `LUPVEX`.
- Tên package và khóa cấu hình giao diện: `lupvex`, `lupvex-theme`.
- ZIP source: `LUPVEX-V1.3.0-Multi-Layer-Planning-GIS.zip`.
- Bản hiện tại V1.3.0: đã bàn giao bộ quản lý lớp; phần GIS quy hoạch chờ nguồn đủ điều kiện. V1.0.0–V1.2.0 đã bàn giao; V1.4.0 trở đi chưa triển khai.
- Khi cập nhật trên cùng tên miền, lựa chọn giao diện cũ được đọc dự phòng để giữ thiết lập thiết bị.

## 12. Dùng tra cứu hành chính V1.1.0
1. Mở tab **Địa danh hành chính**. Nhập tên có/không dấu hoặc mã đơn vị; kết quả tìm ngay trên danh mục đóng gói, không gọi API cho mỗi phím.
2. Lọc tỉnh/thành sau sắp xếp, cấp tỉnh/cấp xã và tên cũ/hiện tại. Để tất cả bộ lọc khi muốn tìm toàn quốc.
3. Nhấn một kết quả để xem hồ sơ, nguồn và các quan hệ liên quan. Ví dụ Bình Dương cũ → TP.HCM; Bến Nghé → Sài Gòn; Cống Vị có phần vào nhiều đơn vị, không tự kết luận một số nhà thuộc đích nào.
4. **Xem tỉnh trên bản đồ** zoom đến polygon cấp tỉnh có nguồn OCHA. Chưa có polygon xã, nên không đặt marker hoặc vẽ ranh xã giả.
5. Công tắc **Ranh tỉnh · OCHA** bật/tắt lớp ranh. Nhấn một tỉnh trên lớp để xem hồ sơ. Khi đo đạc, nhấn bản đồ sẽ thêm điểm đo như V1.0.0.
6. Tab **Địa điểm / tọa độ** giữ tìm địa điểm Photon và tìm WGS84. Không coi kết quả Photon là xác nhận hành chính pháp lý.
7. **Nguồn & chất lượng dữ liệu** nêu rõ các mốc; bảng roadmap trong app đánh dấu bản đã bàn giao/chưa triển khai.

### Các nguồn có mốc khác nhau
- Danh mục tỉnh/mã: đối chiếu QĐ 19/2025/QĐ-TTg và thay đổi loại đơn vị tại NQ 30, 36, 39/2026/QH16.
- 3.321 xã/phường/đặc khu và 10.618 quan hệ: tổng hợp Địa Chỉ Việt, CC BY 4.0, commit cố định; mốc theo nguồn 20/09/2026, dựng 02/11/2026. Chưa xác minh toàn bộ từng quan hệ với toàn văn nghị quyết.
- Hình học 34 tỉnh: OCHA/HDX COD-AB v02, valid_on 25/09/2025, nguồn tạo 01/07/2025; metadata reviewed 30/09/2026. Nhãn tỉnh được nối theo mã; reviewed không có nghĩa là ranh mới năm 2026.
- Không khẳng định cập nhật mọi thay đổi sau 20/09/2026; xem DATA-SOURCES.md và public/data/provenance.json.
- Bản đồ ranh OCHA là tham khảo. Giảm chi tiết 0,001 độ để hiển thị; không dùng làm căn cứ đo diện tích pháp lý.

### Triển khai bản nâng cấp
Thay source V1.2.0 bằng ZIP V1.3.0 đầy đủ, chạy `npm ci`, `npm test`, `npm run build`; push repo như bình thường. Giữ toàn bộ thư mục public/data và public/licenses. Không chỉ chép JS mà bỏ dữ liệu.
Không cần chạy migration mới, không cần ENV mới. Danh mục và ranh giới được phục vụ cùng ứng dụng static; bản đồ nền và tìm địa điểm vẫn cần Internet. Chưa có chế độ offline/PWA hoàn chỉnh.

Phạm vi tên cũ: danh mục trước sắp xếp 01/07/2025 theo nguồn, không phải toàn bộ địa danh qua mọi thời kỳ lịch sử.

## 13. Dùng hồ sơ quy hoạch V1.2.0
1. Trên máy tính chọn **Hồ sơ quy hoạch**; trên điện thoại mở **Tìm kiếm & công cụ**, sau đó chọn cùng mục.
2. Tìm số văn bản, tên cũ hoặc từ khóa; lọc địa phương hiện nay, quy hoạch tỉnh/đô thị. Bộ lọc nâng cao có loại hồ sơ, năm ban hành, có/chưa xác minh ngày hiệu lực và sắp xếp.
3. Nhấn kết quả để xem cơ quan, người ký, phạm vi tại thời điểm ban hành, thời kỳ, ngày hiệu lực và nguồn kiểm chứng. Mở trang Chính phủ/PDF gốc để đọc nội dung đầy đủ.
4. **Xem địa phương trên bản đồ** chỉ mở ranh hành chính OCHA; không thể hiện chức năng sử dụng đất. Có thể mở hồ sơ quy hoạch từ hồ sơ hành chính.
5. **Độ phủ & nguồn dữ liệu** liệt kê đủ 34 địa phương và số hồ sơ thực tế. Địa phương trống được báo chưa tích hợp, không suy diễn chưa có quy hoạch.

### Phạm vi bàn giao
- 14 hồ sơ: Hà Nội 2, Hải Phòng 2, Đà Nẵng 3, Đồng Nai 3, TP.HCM 4 theo nhóm tra cứu hiện nay. Giữ nguyên phạm vi văn bản cũ (Bình Dương, BRVT, Bình Phước, Quảng Nam, Hải Dương...).
- Phân biệt phê duyệt, phê duyệt điều chỉnh, kế hoạch thực hiện và chủ trương điều chỉnh. Công văn 702/TTg-QHĐP không được coi là phê duyệt quy hoạch điều chỉnh.
- 5 hồ sơ có căn cứ ngày hiệu lực từ Công báo; 9 hồ sơ chưa xác minh nên để trống. Không lấy ngày ban hành thay ngày hiệu lực. Tất cả chưa rà soát đầy đủ tình trạng áp dụng hiện nay.
- Kiểm tra nguồn ngày 04/12/2026: 14 trang công bố và 16 PDF đính kèm đã tải/kiểm tra header PDF, kích thước, SHA-256. Đây là kiểm tra theo đợt, không bảo đảm cập nhật liên tục hoặc hồ sơ còn hiệu lực toàn bộ.
- Danh mục quy hoạch mới chỉ tải khi mở mục này. PDF mở trực tiếp từ Chính phủ, không đóng gói vào ZIP. Dữ liệu hành chính cũ giữ nguyên, chưa tách nhỏ.
- Không có lớp GIS quy hoạch, truy vấn quy hoạch theo tọa độ/thửa, OCR bản đồ, kết luận pháp lý hoặc giá đất trong V1.2.0.
- Không ENV mới, không migration, không cần tài khoản. Không tự push GitHub hoặc deploy.

## 14. Dùng quản lý lớp V1.3.0
1. Nhấn **Lớp bản đồ** trên bản đồ, hoặc **Lớp bản đồ & chú giải** trong công cụ. Trên mobile bảng này mở ở đáy màn hình, tự đóng sheet tìm kiếm để tránh chồng nhau.
2. Tick bật/tắt OpenStreetMap, Ranh tỉnh OCHA và Địa phương đang chọn. Lớp địa phương chỉ bật được sau khi xem một địa phương trên bản đồ từ hồ sơ hành chính/quy hoạch.
3. Kéo **Độ hiển thị**: 100% hiện nguyên lớp, 0% làm lớp trong suốt. Không thay đổi dữ liệu hoặc diện tích nguồn.
4. Dùng **Lên/Xuống** đổi thứ tự lớp phủ theo danh sách trên xuống dưới. Bản đồ nền luôn dưới các lớp phủ; vùng đo và marker ở trên các lớp này.
5. Mở **Nguồn, phạm vi & chú giải** để xem cơ quan, mốc hình học, CRS, điều kiện dùng và giới hạn. **Đến phạm vi lớp** của OCHA mở vùng nhìn Việt Nam xấp xỉ, không phải một kết luận ranh pháp lý.
6. **Chú giải lớp đang bật** nằm dưới nút lớp trên bản đồ, chỉ liệt kê lớp đang bật. Màu xanh/vàng là ký hiệu ranh và lựa chọn của LUPVEX, không phải mã mục đích sử dụng đất.
7. **Khôi phục** đưa opacity về 100%, thứ tự mặc định, bật nền/ranh và lớp lựa chọn nếu đã có. Đóng trái, Xem bản đồ phải; Escape đóng bảng.
8. Lưu tự động trên thiết bị: opacity, thứ tự lớp phủ, bật/tắt nền và ranh. Không lưu địa phương đang chọn, tọa độ GPS, vùng đo hoặc việc bật lớp WMS. Không đồng bộ thiết bị.

### Dữ liệu và phạm vi kỹ thuật
- `public/data/layers.json`: registry nguồn GIS. Dữ liệu đã khảo sát của TP.HCM có status restricted, không được tạo tile layer, gọi GetMap hoặc tải chú giải ở runtime.
- Có adapter WMS 1.1.1 EPSG:3857, ảnh PNG trong suốt, bounds WGS84, nguồn/chú giải/quyền sử dụng từ registry đủ điều kiện. Chưa có entry approved trong bản bàn giao; adapter chưa được nghiệm thu với lớp quy hoạch được cấp quyền.
- Chưa có giao diện thêm URL tự do, reprojection VN-2000, adapter WMTS, upload GeoTIFF hay georeference PDF. Không coi hệ thống hỗ trợ mọi chuẩn GIS.
- Khi một nguồn lỗi, có thông báo và thử lại cho từng lớp; không thay bằng ảnh minh họa. Mất registry quy hoạch không làm mất lớp nền/hành chính.
- Danh mục 14 văn bản của V1.2.0 giữ nguyên snapshot, không gắn nhãn đã tái rà soát pháp lý trong V1.3.0.
- Không thay dependency, ENV hay database. **Không cần chạy migration mới.** Giữ tất cả public/data và public/licenses khi thay source.

### Khắc phục quản lý lớp
- Bản đồ trống: kiểm tra tick lớp và độ hiển thị 0%; dùng Khôi phục. Bản đồ nền tắt sẽ không tải tile cho vùng nhìn mới.
- Lớp địa phương đang chọn bị khóa: mở một hồ sơ hành chính và chọn Xem ranh tỉnh trên bản đồ.
- Không thấy quy hoạch: bản này ghi rõ 0 lớp đủ điều kiện tích hợp. Dùng liên kết cổng chính thức hoặc hồ sơ văn bản để tra cứu; không coi vùng trống là không có quy hoạch.
- Không giữ cấu hình: trình duyệt có thể chặn hoặc xóa localStorage. Các chức năng xem lớp vẫn hoạt động trong phiên.
