---
title: Tổng quan Website
description: Danh sách website và các loại website Mini Panel hỗ trợ.
---

## Hỗ trợ và giới hạn của 1.5.0

- RAM tối thiểu 256 MiB; khuyến nghị 512 MiB. Ở 256 MiB có website tĩnh, reverse proxy, PHP và CLI SQLite; quản lý cơ sở dữ liệu, dịch vụ nặng và ứng dụng nền bị ẩn. 128 MiB chỉ cố gắng hoạt động, không hỗ trợ chính thức.
- Alpine Linux 3.25 (amd64/arm64) dùng OpenRC và gói musl gốc. Panel HTTPS cố định cổng 2610; công khai website (80/443) là tùy chọn riêng, SSH/SFTP độc lập. Alpine chưa có MySQL và PageSpeed; MariaDB, PostgreSQL và Valkey (giao thức Redis) có trên cấu hình đầy đủ.
- PHP 5.6, 7.0–7.4, 8.0–8.5 và Node.js 18/20/22/24/26; bản cũ chỉ để tương thích. Tổng quan website → Tiện ích PHP cho bật/tắt theo website; ionCube được chuẩn bị khi tương thích, mặc định không tải cho tới khi bật. Module tích hợp sẵn hoặc không khả dụng không thể bật/tắt.

Trang **Website** là trang chính của panel — nơi liệt kê toàn bộ website đang chạy trên máy chủ.

![Trang danh sách Website với một website PHP demo-com đang chạy](../../../../assets/screenshots/vi/websites.png)

## Thông tin hiển thị mỗi website

- **Tên**: tên hệ thống của website (dùng làm tên tài khoản SSH/SFTP, tên thư mục home).
- **Loại**: PHP, Node.js, Python, Go / binary Linux, Static hoặc Reverse proxy.
- **Tên miền**: tên miền chính; các tên miền phụ hiện gọn dưới dạng "+N tên miền khác".
- **Chi tiết**: phiên bản runtime (PHP 8.4, Node 22...) hoặc địa chỉ đích (với reverse proxy).
- **SSL**: có/không có chứng chỉ TLS.

## Các loại website

| Loại | Dùng cho | Thư mục gốc mặc định |
|---|---|---|
| **PHP** | WordPress, Laravel, mã PHP tự viết | `htdocs` (hoặc `public` nếu dùng khung PHP) |
| **Node.js** | Ứng dụng Node chạy thường trực (Express, Next.js...) | thư mục được chỉ định khi tạo |
| **Python** | Flask, Django, FastAPI chạy qua virtualenv riêng | thư mục được chỉ định khi tạo |
| **Go / binary Linux** | Chạy ứng dụng HTTP viết bằng Go hoặc binary Linux khác dưới dạng dịch vụ website. | thư mục được chỉ định khi tạo |
| **Static** | HTML/CSS/JS tĩnh, không cần xử lý phía server | `htdocs` |
| **Reverse proxy** | Chuyển tiếp request tới một địa chỉ khác (ứng dụng chạy ở máy/cổng khác) | không áp dụng |

Mỗi loại có các tab cấu hình khác nhau khi mở chi tiết một website — xem [Thêm website](/vi/websites/add/) và [Tab Tổng quan](/vi/websites/overview-tab/).

## Các việc có thể làm từ đây

- [Thêm website mới](/vi/websites/add/)
- Nhấn vào tên một website để mở trang chi tiết, với các tab: Tổng quan, Cơ sở dữ liệu, Sao lưu… Mục SSH/SFTP nằm trong tab Tổng quan.
- **Áp dụng**: tải lại cấu hình Nginx của website (hữu ích sau khi sửa tay, hoặc khi nghi ngờ cấu hình đang chạy không khớp với cài đặt đã lưu).
- **Gỡ**: xoá website khỏi máy chủ (có xác nhận trước khi thực hiện).

## Quản lý tiến trình Node.js bằng PM2

Trong website Node.js, mở **PM2**. Nhập đường dẫn tuyệt đối đến tệp thực thi PM2. Nếu dùng thư mục riêng, nhập `PM2_HOME` của tài khoản Linux của website. Nhấn **List processes** để xem các tiến trình có thư mục làm việc bên trong website. Bạn có thể bật, dừng hoặc khởi động lại từng tiến trình.

Khi tiếp quản ứng dụng có sẵn, giữ nguyên upstream của Nginx. Nếu systemd đang khởi động ứng dụng, hãy bố trí thời điểm chuyển sang PM2 để chỉ một trình quản lý khởi động ứng dụng.

## Triển khai website tĩnh từ CI

Trên Debian hoặc Ubuntu, mở **Deployment** của website tĩnh có HTTPS công khai và dùng cấu hình Nginx do panel tạo. Bật triển khai rồi đưa URL và token chỉ hiện một lần vào cấu hình CI dưới tên `DEPLOY_URL` và `DEPLOY_TOKEN`. Lưu token dưới dạng secret.

Sau khi build, nén nội dung thư mục đầu ra thành ZIP, đặt `index.html` ở gốc. Giới hạn là 64 MiB cho tệp nén và 256 MiB sau giải nén.

```bash
(cd dist && zip -qr ../website.zip .)
digest="$(sha256sum website.zip | cut -d ' ' -f 1)"
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${DEPLOY_TOKEN}" \
  -H "X-Artifact-SHA256: ${digest}" \
  --data-binary @website.zip "${DEPLOY_URL}"
```

Dùng tab này để quay lại bản build trước hoặc đổi token.

## Công cụ website

- **Cloudflare DNS** trong menu chính cho phép quản trị viên quản lý bản ghi của các zone. Tạo token Cloudflare có quyền **Zone Read** và **DNS Edit** trên các zone cần quản lý, rồi lưu theo hướng dẫn trên trang.
- **Website Speed Test** trong menu chính đo phản hồi HTTP từ máy chủ Mini Panel. Chọn tên miền và thiết bị, bật **CheckHost** để đo theo vị trí hoặc **PageSpeed Insights** để xem điểm Lighthouse. Quản trị viên thêm Google Cloud API key dùng chung trên trang nếu muốn bật phép đo Google. Kết quả có thể xuất CSV hoặc HTML.
- Dùng [Tìm kiếm nhanh](/vi/quick-search/) từ thanh đầu trang hoặc phím **Ctrl+K** (**⌘K** trên macOS).
