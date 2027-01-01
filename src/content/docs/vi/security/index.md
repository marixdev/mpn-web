---
title: Bảo mật
description: Chứng chỉ SSL của panel, tường lửa ứng dụng web ModSecurity với bộ luật OWASP, fail2ban và địa chỉ khách sau Cloudflare.
---

![Trang Bảo mật](../../../../assets/screenshots/vi/security.png)

Trang **Bảo mật** bao gồm: chứng chỉ SSL của chính panel, chặn tấn công vào website (ModSecurity với bộ luật OWASP) tự khoá địa chỉ đoán mật khẩu (fail2ban) và tuỳ chọn quét mã độc YARA.

## Chứng chỉ SSL của panel

Thẻ đầu trang cho biết panel đang dùng chứng chỉ nào. Mới cài, panel dùng chứng chỉ **tự ký**, nên trình duyệt báo không an toàn khi bạn vào bằng địa chỉ IP. Cấp chứng chỉ cho một tên miền để hết cảnh báo.

Panel (cổng 2610) và phpMyAdmin (cổng 2611) dùng chung một chứng chỉ, nên cấp một lần là cả hai cổng đều hết cảnh báo.

| Nguồn | Ý nghĩa |
|---|---|
| **Tự ký** | Mặc định. Trình duyệt cảnh báo, chỉ nên dùng khi chưa có tên miền |
| **Let's Encrypt** | Miễn phí, tự gia hạn trước khi hết hạn 30 ngày (cùng bộ hẹn giờ với chứng chỉ của các website) |
| **Chứng chỉ riêng** | Chứng chỉ bạn đã mua hoặc lấy từ nơi khác. Không tự gia hạn |

Khi đã có chứng chỉ, thẻ hiển thị tên miền, nguồn chứng chỉ và các địa chỉ truy cập. Cảnh báo xuất hiện nếu chứng chỉ **không phủ** tên miền đang dùng.

### Cấp bằng Let's Encrypt

1. Chọn một tên miền riêng cho panel, ví dụ `panel.example.com`. Không dùng tên của một website, panel sẽ từ chối.
2. Trỏ bản ghi **A** của tên miền về địa chỉ IP của máy chủ. Thẻ hiển thị sẵn IP cần dùng.
3. Mở cổng 80 ra Internet, kể cả trong tường lửa của nhà cung cấp VPS.
4. Nhập tên miền rồi nhấn **Cấp chứng chỉ**.

Panel kiểm tra DNS trước. Nếu tên miền chưa trỏ về máy chủ, panel báo lỗi thay vì gửi yêu cầu để bị từ chối. Khi xác nhận, panel mở một khối Nginx ở cổng 80 chỉ dành cho tên miền của panel, phản hồi yêu cầu xác thực của Let's Encrypt và chuyển các yêu cầu khác sang cổng của panel. Trong mục này, Mini Panel chỉ hỗ trợ cấp chứng chỉ cho tên miền.

### Cloudflare Tunnel hoặc reverse proxy

Trong **Bảo mật**, thêm tên miền công khai ở mục **Tên panel sau proxy**. Nhờ đó Mini Panel chấp nhận tên miền dù chưa cấp chứng chỉ. Cấu hình proxy giữ nguyên header Host công khai và kết nối HTTPS tới panel.

Để cấp chứng chỉ Let's Encrypt, nhập token Cloudflare có quyền **Zone:Read** và **DNS:Edit** trên zone tương ứng. Panel dùng DNS-01 để cấp và gia hạn, nên luồng này không cần HTTP-01 hay mở cổng 80. Nếu dùng Cloudflare Origin CA, dán chứng chỉ trong biểu mẫu chứng chỉ riêng và chọn ô **Cài dù chuỗi chứng chỉ không được trình duyệt tin cậy**.

Chỉ bật **Dùng IP người truy cập qua Cloudflare Tunnel** khi proxy cục bộ được tin cậy để thay thế header `CF-Connecting-IP`. Nginx kiểm tra nguồn header trước khi panel dùng IP đó để giới hạn đăng nhập.

### Dán chứng chỉ riêng

Điền tên miền, rồi ba ô **Chứng chỉ**, **Khoá riêng** và **Chuỗi trung gian** (tuỳ chọn) giống như ở tab [SSL của website](/vi/websites/ssl/). Chứng chỉ phải phủ đúng tên miền ở trên. Với chứng chỉ gốc của Cloudflare hoặc CA riêng, tick ô cài dù chuỗi không được trình duyệt tin cậy.

:::caution
Chứng chỉ riêng không tự gia hạn. Hãy dán bản mới trước khi hết hạn.
:::

### Địa chỉ truy cập

Sau khi có chứng chỉ khớp tên, thẻ liệt kê các địa chỉ dùng được:

- Panel: `https://tên-miền:2610`, phpMyAdmin: `https://tên-miền:2611`.
- Khi chứng chỉ là Let's Encrypt hoặc chứng chỉ riêng khớp tên, Nginx còn phục vụ tên miền ở cổng 443: panel ở `https://tên-miền`, phpMyAdmin ở `https://tên-miền/pma/`. Vào bằng IP thì vẫn dùng hai cổng trên.

:::note
Phiên đăng nhập gắn với địa chỉ nó được tạo. Sau khi đổi chứng chỉ, hãy mở panel bằng tên miền mới và đăng nhập lại.
:::

### Quay về chứng chỉ tự ký

Mở mục **Quay về chứng chỉ tự ký** rồi nhấn **Dùng chứng chỉ tự ký**. Panel không trả lời bằng tên miền đó nữa, chỉ còn truy cập được bằng địa chỉ IP với chứng chỉ tự ký.

## Tường lửa ứng dụng web

Kiểm tra từng yêu cầu gửi tới website để chặn SQL injection, XSS, đọc tệp trái phép, chạy lệnh từ xa và công cụ dò quét. Áp dụng cho mọi website; panel và phpMyAdmin được miễn.

| Chế độ | Ý nghĩa |
|---|---|
| **Tắt** | Không kiểm tra gì, chưa cài gói nào |
| **Chỉ ghi nhận** | Ghi lại yêu cầu bộ luật sẽ chặn nhưng vẫn cho đi qua |
| **Chặn** | Chặn yêu cầu vi phạm và trả lỗi 403 |

:::tip
Chạy **Chỉ ghi nhận** vài ngày trước khi chuyển sang **Chặn**, để xem có chặn nhầm plugin hoặc mã tự viết không.
:::

Lần đầu, panel cài `libnginx-mod-http-modsecurity` và `modsecurity-crs`, bộ luật tốn khoảng 30 đến 60 MB RAM. Yêu cầu bắt được nằm trong `/var/log/mpn/modsec_audit.log` (giữ 7 ngày). Yêu cầu bị chặn thật còn ghi vào `/var/log/mpn/sites/<website>/error.log`.

Trên Alpine 3.25 (AMD64/ARM64), ModSecurity với OWASP CRS khả dụng ở cấu hình RAM đầy đủ (từ 512 MiB danh định). Chọn Ghi nhận hoặc Chặn trong Bảo mật để tự cài module native Nginx 1.30.9 đã kiểm tra SHA-256. Tắt sẽ gỡ module khỏi Nginx; tính năng được ẩn ở mức 256 MiB. Nhật ký Alpine: `/var/log/mpn-modsec/audit.log`.

## Địa chỉ khách sau Cloudflare

Khi website đi qua proxy của Cloudflare, Nginx chỉ thấy địa chỉ của Cloudflare. Bật thẻ **Địa chỉ khách sau Cloudflare** thì nhật ký, fail2ban và tường lửa thấy địa chỉ thật của khách. Từ terminal: `mpn security cloudflare -on -apply`.

Nginx chỉ lấy địa chỉ trong header `CF-Connecting-IP` trên kết nối đến từ các dải mạng Cloudflare công bố; header do người khác gửi bị bỏ qua. Mặc định tắt.

## fail2ban

Tự chặn địa chỉ IP sau nhiều lần đăng nhập SSH hoặc panel sai, và sau nhiều yêu cầu bị bộ luật OWASP chặn. Địa chỉ bị khoá 1 giờ.

- **Địa chỉ không bao giờ bị chặn**: mỗi dòng một IP hoặc một mạng. IP hiện tại của bạn luôn được thêm khi bật.
- **Các jail**: SSH, Đăng nhập panel, Bị bộ luật OWASP chặn. Bảng cho biết số lần sai, số địa chỉ đang bị chặn và tổng đã chặn.
- **Bỏ chặn**: gỡ chặn ngay một địa chỉ.

## Quét mã độc bằng YARA

Từ bản 1.2.7, mục **Bảo mật → Quét mã độc** kiểm tra mã PHP và JavaScript của website để tìm dấu hiệu webshell, backdoor và mã đào tiền trong Node.js. Bật chức năng để cài YARA và lên lịch quét hằng đêm; nhấn **Quét ngay** để kiểm tra ngay. Kết quả được chia theo website; có thể bỏ qua một phát hiện sau khi kiểm tra.

Lượt quét hằng đêm chạy ở mức ưu tiên CPU và ổ đĩa thấp, giới hạn 25% của một lõi CPU. Thông thường chỉ đọc tệp mới hoặc đã thay đổi, bỏ qua `node_modules`, `vendor` và tệp lớn hơn 2 MB. Vì vậy, chức năng không kiểm tra mọi tệp. Phát hiện cần được xác minh; không có phát hiện cũng không đồng nghĩa website chắc chắn sạch mã độc. Công cụ chỉ báo cáo, không cách ly, xoá hay sửa tệp website.

Các lệnh SSH (chạy bằng root):

```sh
mpn scan status
mpn scan enable -apply
mpn scan run -all -apply
mpn scan run -site example-com -full -apply
mpn scan disable -apply
```

Để bỏ qua phát hiện đã kiểm tra: `mpn scan ignore -site example-com -file path/to/file.php -apply`. Đường dẫn tính từ thư mục gốc phục vụ web của website.
