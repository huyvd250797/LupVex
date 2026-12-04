# LUPVEX V1.0.0 — Core Map Foundation

LUPVEX là tên chính thức được Boss chốt ngày 04/12/2026, viết tắt từ **Land Use Planning & Valuation EXplorer**: khám phá quy hoạch sử dụng đất và định giá. Đây là định hướng dài hạn; V1.0.0 mới triển khai bản đồ nền, tìm kiếm và đo đạc. Dự án độc lập với VietWards.
Bản đầu có bản đồ thật, tìm kiếm, GPS, đo khoảng cách/diện tích và xuất GeoJSON.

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
Không cần Supabase, tài khoản hay database cho V1.0.0. Không có SQL migration.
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
- Chưa có quy hoạch, địa giới chuẩn, thông tin thửa, giá đất, vệ tinh hay pháp lý. Không có dữ liệu giả/seed/demo trong sản phẩm.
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
git commit -m "LUPVEX V1.0.0 Core Map Foundation"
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
Không cần migration. Trước khi đổi source, xuất các vùng đo cần giữ và lưu ZIP bản hiện tại. Có thể redeploy commit/bản V1.0.0 để quay lại. Không reset database vì bản này không có database.

## 10. Lỗi thường gặp
- Bản đồ không tải: kiểm tra Internet, bộ chặn nội dung và tileUrl/attribution. Dùng nút Thử lại; không dùng file://. Không thay bản đồ lỗi bằng ảnh minh họa.
- Tìm kiếm chậm/không thấy: đợi tối đa 12 giây, thử từ khóa khác hoặc tọa độ; Photon có thể thiếu địa danh mới. Không suy diễn thành tên hành chính chính thức.
- GPS không hoạt động: cần HTTPS/localhost, quyền vị trí, GPS thiết bị bật. Mạng trong nhà có thể cho sai số lớn.
- Xuất GeoJSON bị khóa: thêm đủ điểm, bỏ cạnh cắt nhau/thẳng hàng.
- Copy không được: trình duyệt có thể chặn Clipboard trên HTTP; chọn tọa độ hiển thị và copy thủ công.
- Popup chỉ scroll bên trong; Escape hoặc Đóng để đóng.

## 11. Phiên bản sau
V1.1.0 — National Administrative Data: danh mục chính thức, quan hệ địa danh cũ/mới, nguồn/ngày hiệu lực và hình học có căn cứ. Xem ROADMAP.md.
Để nâng cấp, gửi lại ZIP mới nhất và nêu phiên bản cần thực hiện. Không mặc định nguồn của phiên làm việc cũ còn tồn tại.

## Nhận diện chính thức
- Tên hiển thị và prefix file xuất: `LUPVEX`.
- Tên package và khóa cấu hình giao diện: `lupvex`, `lupvex-theme`.
- ZIP source: `LUPVEX-V1.0.0-Core-Map-Foundation.zip`.
- Bản sửa tên giữ version V1.0.0; chưa triển khai V1.1.0.
- Khi cập nhật trên cùng tên miền, lựa chọn giao diện cũ được đọc dự phòng để giữ thiết lập thiết bị.
