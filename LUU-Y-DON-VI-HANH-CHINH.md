# Lưu ý chuẩn hóa tên gọi & đơn vị hành chính (Dành cho AI và nhóm thực hiện)

Tài liệu này tổng hợp các quy ước bắt buộc về tên dự án, đối tượng thực hiện và địa giới hành chính của **thành phố Đồng Nai** để tránh nhầm lẫn với dữ liệu cũ khi cập nhật mã nguồn, JSON dữ liệu, nội dung thuyết minh hoặc bổ sung thẻ di sản mới.

---

## 1. Thông tin cố định của dự án

- **Tên / lĩnh vực dự án:** `Di sản số và văn hóa số` *(không ghi là "Văn hóa số – Lịch sử số")*.
- **Đối tượng thực hiện:** **Học sinh lớp 10** *(không ghi lớp 11 hay nhiều khối khác)*.
- **Đơn vị hành chính cấp trên hiện hành:** **Thành phố Đồng Nai** *(thành phố trực thuộc Trung ương — không ghi là "tỉnh Đồng Nai" cho hiện tại)*.

---

## 2. Hai mốc thay đổi hành chính cần phân biệt rõ

AI thường bị nhầm giữa 3 giai đoạn dưới đây vì dữ liệu cũ trước 2025–2026 gọi Đồng Nai là "tỉnh" và còn cấp huyện. Khi viết nội dung, cần phân biệt chính xác theo từng mốc thời gian:

### Giai đoạn A — Trước ngày 01/07/2025 *(Chỉ dùng khi nêu "Địa danh cũ / trước sáp nhập")*
- Tồn tại cấp **tỉnh** (`tỉnh Đồng Nai`, `tỉnh Bình Phước`) và cấp **huyện / thành phố thuộc tỉnh** (ví dụ: `thành phố Biên Hòa`).
- Ví dụ địa danh cũ của Văn Miếu Trấn Biên: `Phường Bửu Long, thành phố Biên Hòa, tỉnh Đồng Nai`.
- **Quy tắc:** Chỉ được dùng `"tỉnh Đồng Nai"` hoặc `"thành phố Biên Hòa"` khi chú thích rõ là **địa danh trước 01/07/2025 / trước đây**, hoặc khi làm phương án nhiễu (đáp án sai) trong câu hỏi trắc nghiệm.

### Giai đoạn B — Từ ngày 01/07/2025 *(Hợp nhất tỉnh, bỏ cấp huyện, sắp xếp cấp xã)*
- **Hợp nhất cấp tỉnh:** Tỉnh Bình Phước và tỉnh Đồng Nai hợp nhất; vận hành mô hình chính quyền địa phương **2 cấp** (bỏ cấp huyện trung gian).
- **Tổng số đơn vị cấp xã:** Sắp xếp lại thành **95 đơn vị hành chính cấp xã** (giai đoạn đầu từ 01/07/2025 gồm **72 xã** và **23 phường**; riêng khu vực Bình Phước cũ cấu trúc lại thành 40 xã, phường).
- **Ví dụ Văn Miếu Trấn Biên:** Thuộc **Phường Trấn Biên**, được thành lập theo **Nghị quyết số 1662/NQ-UBTVQH15** ngày 16/06/2025 của Ủy ban Thường vụ Quốc hội (hiệu lực từ **01/07/2025**), hợp nhất từ 6 phường cũ của TP. Biên Hòa trước đây:
  1. Phường Bửu Long
  2. Phường Quang Vinh
  3. Phường Trung Dũng
  4. Phường Thống Nhất
  5. Phường Hiệp Hòa
  6. Phường An Bình

### Giai đoạn C — Từ ngày 30/04/2026 đến nay *(Thành lập Thành phố Đồng Nai trực thuộc Trung ương)*
- **Thành lập thành phố trực thuộc Trung ương:** Theo **Nghị quyết số 30/2026/QH16** của Quốc hội khóa XVI (thông qua ngày 24/04/2026, hiệu lực từ **30/04/2026**), chính thức thành lập **Thành phố Đồng Nai** trên cơ sở toàn bộ diện tích tự nhiên và quy mô dân số của tỉnh Đồng Nai trước đó.
- **Nâng cấp 10 xã lên phường:** Theo **Nghị quyết số 237/NQ-UBTVQH16** của Ủy ban Thường vụ Quốc hội (hiệu lực từ **30/04/2026**), chuyển đổi nguyên trạng 10 xã thành 10 phường mới: *Dầu Giây, Đồng Phú, Long Thành, Lộc Ninh, Nhơn Trạch, Tân Khai, Tân Phú, Trảng Bom, Trị An, Xuân Lộc*.
- **Cơ cấu hiện hành:** **95 đơn vị hành chính cấp xã**, gồm **62 xã** và **33 phường** (mô hình 2 cấp: **Thành phố → Xã/Phường**, không có cấp huyện/quận).
- **Trung tâm hành chính:** Đặt tại khu vực **Trấn Biên** (Biên Hòa cũ).
- **Địa chỉ hiện nay của Văn Miếu Trấn Biên:** `Phường Trấn Biên, thành phố Đồng Nai`.

---

## 3. Danh sách lỗi AI dễ mắc phải & quy tắc kiểm tra

| Lỗi dễ gặp | Thực tế đúng phải dùng |
| --- | --- |
| Ghi địa chỉ hiện tại là *"..., tỉnh Đồng Nai"* | Phải ghi là **`..., thành phố Đồng Nai`** |
| Ghi mô hình 2 cấp là *"Tỉnh → Xã/Phường"* | Phải ghi là **`Thành phố → Xã/Phường (bỏ cấp huyện)`** |
| Vẫn gán di tích thuộc *"TP. Biên Hòa"* hay *"huyện ..."* cho hiện tại | Cấp huyện đã bỏ từ **01/07/2025**; chỉ gắn trực tiếp tên **xã/phường mới + thành phố Đồng Nai** |
| Dùng số liệu cũ *"72 xã và 23 phường"* cho hiện tại | Từ **30/04/2026**, tổng vẫn là **95 đơn vị**, gồm **62 xã và 33 phường** |
| Gọi *Lộc Ninh, Long Thành, Trảng Bom, Xuân Lộc, Nhơn Trạch...* là xã/huyện cũ | Từ **30/04/2026**, 10 đơn vị nêu ở mục 2C đã là **phường** (ví dụ: *phường Lộc Ninh*) |
| Tự suy đoán tên xã/phường mới khi làm thẻ di tích khác | **Không tự suy đoán.** Phải tra cứu web đối chiếu theo Nghị quyết 1662/NQ-UBTVQH15 (2025) và Nghị quyết 237/NQ-UBTVQH16 (2026) |
| Ghi tên dự án là *"Văn hóa số – Lịch sử số"* hoặc học sinh *"lớp 10, 11"* | Dự án là **`Di sản số và văn hóa số`**, do **học sinh lớp 10** thực hiện |

---

## 4. Quy trình bắt buộc khi AI cập nhật dữ liệu trong project

1. **Khi sửa file JSON dữ liệu** (như `data/tran-bien.json`):
   - Dùng khóa `"thanh_pho": "Thành phố Đồng Nai"` và `"dia_chi_hien_nay": "<Phường/Xã mới>, thành phố Đồng Nai"`.
   - Sau khi sửa JSON, **bắt buộc chạy lại** script nhúng dữ liệu offline vào `app.js`:
     ```powershell
     powershell -ExecutionPolicy Bypass -File tools/embed-data.ps1
     ```
2. **Khi thêm di tích mới** (Chiến khu Đ, Cù lao Phố, Căn cứ Tà Thiết, Sóc Bom Bo, Vườn quốc gia Bù Gia Mập, Nhà Giao tế Lộc Ninh...):
   - Tra cứu web xác minh chính xác tên **xã/phường mới** hiện hành sau cả hai mốc **01/07/2025** và **30/04/2026** trước khi ghi vào dữ liệu hoặc bản thuyết minh.
3. **Khi chỉnh sửa giao diện / tài liệu Word (`.docx`):**
   - Kiểm tra lại toàn bộ các từ khóa `"tỉnh"`, `"huyện"`, `"thành phố Biên Hòa"`, `"72 xã"`, `"23 phường"`, `"lớp 11"`, `"Lịch sử số"` để chắc chắn không có nội dung cũ sót lại ngoài ngữ cảnh lịch sử trước sáp nhập.
