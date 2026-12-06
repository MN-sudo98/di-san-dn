# Hướng dẫn thiết kế Theme & Khung Prompt chuẩn (Dành cho AI và nhóm thực hiện)

Tài liệu này quy định chuẩn giao diện khi tích hợp thêm di tích mới vào bộ khung **Di sản số và văn hóa số**, đảm bảo:
- **Đồng nhất hệ thống:** Giữ nguyên bố cục cốt lõi (`app.js`, cấu trúc `.app`, `.hero`, `.admin`, `.tabs`, `.main`, `.footer`), giúp người dùng nhận diện chung một dự án.
- **Có bản sắc riêng từng di tích:** Mỗi di tích mới **bắt buộc** có bảng màu, hoa văn nền (`--pattern`) và 1–2 điểm nhấn thị giác phù hợp với tính chất lịch sử – văn hóa của di tích đó.

---

## 1. Quy ước bắt buộc khi thêm Theme mới vào `style.css`

Mỗi di tích có theme riêng khai báo dưới selector `html[data-theme="<theme-name>"]` trong `style.css`:

1. **Không để `--pattern: none`:**
   - Mọi theme **phải** tự định nghĩa biến `--pattern: url("data:image/svg+xml,...")` bằng SVG inline gọn nhẹ, lặp lại tự nhiên, độ mờ thấp (`opacity` khoảng `0.12–0.24`) để không làm rối chữ khi đọc.
   - Áp dụng trực tiếp cho nền ngoài:
     ```css
     html[data-theme="<theme-name>"] body {
       background: <màu-nền-ngoài> var(--pattern);
     }
     ```
   - Màu `<màu-nền-ngoài>` nên đậm hoặc trầm hơn `--cream` một chút để khung `.app` ở giữa nổi khối rõ trên màn hình desktop/tablet.

2. **Thêm 1–2 điểm nhấn riêng trong phạm vi `html[data-theme="<theme-name>"]`:**
   - Chọn các chi tiết tinh tế không phá vỡ HTML chung, ví dụ:
     - Khung `.hero__inner` (viền mảnh, đệm, hoặc bóng chữ) và sắc độ `.hero__shade` / `.seal`.
     - Đường viền nhấn của `.app` (trên `@media (min-width: 768px)`), `.admin`, `.card`, hoặc `.block__title::before`.
     - Phong cách chuyển động hoặc tĩnh (ví dụ: khu tưởng niệm tắt animation rung/nhấn mạnh; khu sinh thái/lịch sử có điểm nhấn tự nhiên, vẫn tôn trọng `@media (prefers-reduced-motion: reduce)`).

3. **An toàn kỹ thuật & khả năng đọc:**
   - **Không** sửa lại `:root` (theme của Văn Miếu Trấn Biên) hay các block `html[data-theme="..."]` khác.
   - **Không** viết lại `app.js` hay `style.css` từ đầu; chỉ thêm hàm nhận diện `is<TenDiTich>()` (nếu cần) và block CSS riêng.
   - Đảm bảo độ tương phản chữ/nền đạt chuẩn dễ đọc trên cả điện thoại và máy tính.
   - Luôn tuân thủ song song các quy tắc tên gọi và địa danh trong `LUU-Y-DON-VI-HANH-CHINH.md`.
   - Khi tạo file fallback offline, ưu tiên dùng `node tools/build-fallback.mjs` thay cho lệnh PowerShell có `-ExecutionPolicy Bypass`.

---

## 2. Bảng gợi ý sắc thái & hoa văn theo loại hình di tích

Khi nhận một di tích mới, AI tự phân loại sắc thái phù hợp nhất (hoặc phối hợp) trước khi viết CSS:

| Loại hình / Không gian di tích | Sắc thái chủ đạo | Gợi ý bảng màu | Gợi ý hoa văn `--pattern` | Gợi ý điểm nhấn riêng |
| --- | --- | --- | --- | --- |
| **Đình, miếu, văn hiến cổ truyền** *(mẫu: Văn Miếu Trấn Biên)* | Cổ kính, trang nhã | Ngọc lưu ly (`#0a4a50`), vàng đồng (`#c49a3a`), nền kem (`#f9f4e6`) | Hình thoi/chấm vàng kiểu hoa văn cổ | Dải vàng ở `.hero`, `.admin`, số thứ tự tròn ánh kim |
| **Tưởng niệm, nghĩa trang, chứng tích đau thương** *(mẫu: Mộ tập thể 3000 người)* | Trang nghiêm, tĩnh lặng | Xám đá (`#2c3136`), vàng đồng trầm (`#b08946`), kem dịu (`#f6f5f0`) | Lưới bia đá / dấu chữ thập tối giản nét mảnh | Khung viền mảnh trong `.hero__inner`, tắt animation thừa |
| **Núi rừng, sinh thái, danh thắng thiên nhiên** *(mẫu: Núi Bà Rá)* | Khoáng đạt, xanh mát | Xanh rừng (`#1e4d3b`, `#2d6a4f`), vàng đất (`#c58f36`), nền sáng (`#f7f8f5`) | Đường đồng mức địa hình / sóng núi xếp lớp | Thẻ lộ trình độ cao `.altitude-stepper`, bộ lọc ảnh, viền xanh dịu |
| **Chiến khu, căn cứ cách mạng, nhà lao** *(ví dụ: Căn cứ Tà Thiết, Nhà lao Tân Hiệp)* | Kiên cường, hào hùng, dấu ấn tư liệu | Xanh quân phục/rừng già (`#263B2A`) hoặc nâu xám tư liệu, vàng đồng (`#B58938`), đỏ cờ (`#9B2226`) | Lưới tọa độ bản đồ dã chiến / đường đồng mức kết hợp ngôi sao/lá rừng mờ | Khung `.hero__inner` kiểu hồ sơ chỉ huy, dải nhấn đỏ-vàng quân hiệu |
| **Làng nghề, buôn sóc, văn hóa cộng đồng** *(ví dụ: Sóc Bom Bo, Chùa Ông)* | Ấm áp, sinh động, bản địa | Nâu đất/gỗ trầm, đỏ son hoặc cam đất ấm, vàng nghệ | Họa tiết dệt thổ cẩm / sóng chày nhịp điệu / vân gốm | Nhấn mạnh màu ấm ở `.tag`, `.seal`, và dải nhấn tiêu đề mục |

---

## 3. Khung Prompt Chuẩn (Copy – Paste cho lần sau)

Thay các phần trong `[...]` bằng thông tin của di tích mới rồi gửi cho AI:

```text
Hãy đọc `LUU-Y-DON-VI-HANH-CHINH.md`, `HUONG-DAN-THEME-VA-PROMPT.md`, `data/di-tich/[TEN-FILE-JSON].json`, `tran-bien.html`, `tools/build-fallback.mjs`, và phần xử lý theme trong `app.js` + `style.css` để tích hợp giao diện cho **[TÊN DI TÍCH]** vào đúng bộ khung dùng chung hiện có của dự án "Di sản số và văn hóa số".

QUAN TRỌNG: KHÔNG viết lại `app.js` hay `style.css` từ đầu và KHÔNG làm ảnh hưởng tới các trang di tích đang chạy tốt (`tran-bien.html`, `mo-tap-the-3000-nguoi.html`, `nui-ba-ra.html`, ...).

Hãy thực hiện đúng 4 việc sau:

1. TẠO FILE FALLBACK OFFLINE (chống lỗi CORS khi mở `file:///`):
   - Chạy script Node có sẵn của dự án (không dùng PowerShell `-ExecutionPolicy Bypass` để tránh bị chặn ở chế độ Auto):
     `node tools/build-fallback.mjs data/di-tich/[TEN-FILE-JSON].json data/fallback-[SLUG].js`
   - Đảm bảo file `data/fallback-[SLUG].js` được sinh ra hợp lệ với `window.FALLBACK_HERITAGE_DATA_BY_ID["[ID-TRONG-JSON]"]`.

2. TẠO TRANG MỞ NHANH `[SLUG].html`:
   - Tạo theo đúng mẫu các trang hiện có, thay:
     * `<meta name="theme-color" content="[MA-MAU-CHU-DAO]">`
     * `<body data-default-id="[ID-TRONG-JSON]">`
     * Nhúng `<script src="data/fallback-[SLUG].js"></script>` trước `<script src="app.js"></script>`.

3. THÊM CHỦ ĐỀ `[THEME-NAME]` VÀO `style.css` & `app.js`:
   - Trong `app.js`:
     * Thêm hàm kiểm tra `function is[TenHam]() { return state.id === '[ID-TRONG-JSON]'; }` và gán `document.documentElement.setAttribute('data-theme', '[THEME-NAME]')` trong `init(d)`.
     * Kiểm tra cách render Hero, Gallery, Audio Guide, Quiz, và Hành trình: đảm bảo nếu JSON có nhiều ảnh hoặc có mục chưa có URL (`url: null` / `IMG-REQ`), giao diện vẫn hiển thị sạch sẽ, không tạo khung ảnh vỡ, và giữ nguyên tên huy hiệu hoàn thành Quiz theo `CONFIG.BADGE_NAME` (*"Công dân số Thành phố Đồng Nai"*) trừ khi có yêu cầu riêng.
     * Nếu phù hợp với dữ liệu di tích, có thể bổ sung khối tóm tắt ngắn hoặc bộ lọc ảnh tinh gọn mà không làm rối bố cục chung.
   - Trong `style.css`:
     * Tự phân tích tính chất của **[TÊN DI TÍCH]** (tham khảo bảng trong `HUONG-DAN-THEME-VA-PROMPT.md`) để chọn sắc thái phù hợp (trang nghiêm / sinh thái / chiến khu / văn hóa bản địa / ...), rồi thêm block `html[data-theme="[THEME-NAME]"]`:
       - Bảng màu riêng hài hòa, độ tương phản tốt cho chữ và thẻ nội dung (có thể gợi ý cụ thể hoặc để AI tự chọn: [GỢI Ý MÀU NẾU CÓ, HOẶC ĐỂ TRỐNG CHO AI TỰ ĐỀ XUẤT]).
       - HOA VĂN NỀN (`--pattern`): **Bắt buộc** tự thiết kế 1 họa tiết SVG inline đặc trưng cho di tích (KHÔNG dùng `--pattern: none`) và áp vào `html[data-theme="[THEME-NAME]"] body { background: <màu-nền-ngoài> var(--pattern); }`.
       - ĐIỂM NHẤN RIÊNG: Thiết kế thêm 1–2 chi tiết thị giác đặc trưng chỉ áp dụng trong phạm vi `html[data-theme="[THEME-NAME]"]` (như khung `.hero__inner`, màu viền `.app` trên desktop, `.admin`, `.seal`, `.block__title::before`, trạng thái tĩnh/chuyển động phù hợp sắc thái), đảm bảo đồng bộ tổng thể dự án.

4. KIỂM TRA CHÉO SAU KHI CODE XONG:
   - Xác nhận mở `[SLUG].html` trực tiếp qua `file:///` lẫn qua HTTP server đều tải đủ dữ liệu, hoa văn nền hiển thị rõ nhưng dịu mắt, không có lỗi console/JS.
   - Kiểm tra nhanh các trang hiện có (`tran-bien.html`, `mo-tap-the-3000-nguoi.html`, `nui-ba-ra.html`, ...) để chắc chắn không bị vỡ giao diện.
```
