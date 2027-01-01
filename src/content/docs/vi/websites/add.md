---
title: Thêm website
description: Tạo một website mới, chọn loại và cấu hình cơ bản.
---

## Hỗ trợ và giới hạn của 1.5.0

- RAM tối thiểu 256 MiB; khuyến nghị 512 MiB. Ở 256 MiB có website tĩnh, reverse proxy, PHP và CLI SQLite; quản lý cơ sở dữ liệu, dịch vụ nặng và ứng dụng nền bị ẩn. 128 MiB chỉ cố gắng hoạt động, không hỗ trợ chính thức.
- Alpine Linux 3.25 (amd64/arm64) dùng OpenRC và gói musl gốc. Panel HTTPS cố định cổng 2610; công khai website (80/443) là tùy chọn riêng, SSH/SFTP độc lập. Alpine chưa có MySQL và PageSpeed; MariaDB, PostgreSQL và Valkey (giao thức Redis) có trên cấu hình đầy đủ.
- PHP 5.6, 7.0–7.4, 8.0–8.5 và Node.js 18/20/22/24/26; bản cũ chỉ để tương thích. Tổng quan website → Tiện ích PHP cho bật/tắt theo website; ionCube được chuẩn bị khi tương thích, mặc định không tải cho tới khi bật. Module tích hợp sẵn hoặc không khả dụng không thể bật/tắt.

Từ trang [Website](/vi/websites/), cuộn xuống form **Thêm website** ở cuối trang, hoặc vào trực tiếp `/sites/new`.

![Thêm website — PHP, Node.js, Python, Go, Tĩnh, Proxy ngược](../../../../assets/screenshots/vi/sites-new.png)

## Các trường cần điền

- **Tên**: chữ thường, số và dấu gạch ngang, tối đa 31 ký tự. Đây cũng sẽ là tên tài khoản hệ thống (SSH/SFTP) và tên thư mục home.
- **Loại**: PHP, Node.js, Python, Go / binary Linux, Static hoặc Reverse proxy — xem chi tiết từng loại ở [Tổng quan Website](/vi/websites/).
- **Tên miền**: một tên miền, ví dụ `example.com`. Cấu hình `www` và các tên miền phụ thực hiện sau trong tab Tổng quan.
- Các trường riêng theo loại:
  - **PHP**: phiên bản PHP (chỉ hiện các phiên bản đã cài qua [Dịch vụ](/vi/services/)).
  - **Node.js**: phiên bản Node.js, tệp khởi động (ví dụ `server.js`).
  - **Python**: phiên bản Python, tệp khởi động hoặc module (`-m myapp`).
  - **Go / binary Linux**: Đường dẫn tệp thực thi tương đối với thư mục gốc, ví dụ `app`. Ứng dụng phải lắng nghe trên `127.0.0.1` tại cổng trong biến môi trường `PORT`; biến `HOST` cũng được đặt là `127.0.0.1`.
  - **Reverse proxy**: địa chỉ đích (HTTP hoặc HTTPS) để chuyển tiếp request.

## Tài khoản SSH/SFTP

Mỗi website có một tài khoản hệ thống riêng. Mật khẩu có thể để trống để panel tự sinh ngẫu nhiên, hoặc nhập tay (12–64 ký tự, không khoảng trắng/ngoặc kép/backtick).

:::caution
Mật khẩu chỉ hiện **một lần duy nhất** trên trang kết quả ngay sau khi tạo. Panel không lưu lại mật khẩu ở đâu — hãy sao chép và lưu lại ngay.
:::

## Sau khi tạo

Nhấn **Tạo và áp dụng**. Panel sẽ:

1. Tạo tài khoản hệ thống (nếu chưa có).
2. Tạo thư mục home và thư mục web (`htdocs` hoặc thư mục bạn chỉ định).
3. Sinh cấu hình Nginx và áp dụng ngay (`nginx -t` trước khi reload).
4. Với PHP: cấp sẵn pool PHP-FPM riêng cho website.
5. Với Node.js/Python/Go: tạo service systemd riêng, tự khởi động cùng máy chủ.

Nếu có lỗi (ví dụ tên đã tồn tại, phiên bản PHP chưa cài), panel báo lỗi ngay trên form, không tạo gì cả.

## Triển khai Go hoặc binary Linux

Từ Mini Panel 1.3.8, chọn loại này cho ứng dụng HTTP đã biên dịch; panel không tự biên dịch mã nguồn.

1. Biên dịch tệp thực thi phù hợp với kiến trúc Linux của máy chủ (amd64 cho x86-64, arm64 cho ARM64). Tải tệp lên thư mục gốc bằng trình quản lý tệp và cấp quyền thực thi cho tài khoản website, ví dụ quyền `0700`.
2. Mở tab Tổng quan, nhấn Áp dụng để khởi động dịch vụ. Nếu không chạy, xem Nhật ký → Ứng dụng. Trỏ DNS về máy chủ rồi cấp chứng chỉ trong tab SSL.

Panel chạy tệp thực thi bằng systemd dưới tài khoản riêng của website, tại thư mục gốc, không truyền tham số dòng lệnh. Nginx chuyển tiếp HTTP đến cổng TCP tự cấp, không dùng socket Unix.

## Bước tiếp theo

- Mở website vừa tạo để xem [Tab Tổng quan](/vi/websites/overview-tab/).
- Nếu là website PHP, có thể cài sẵn WordPress hoặc một framework PHP ngay từ tab Tổng quan — xem [WordPress](/vi/websites/wordpress/).
- Thêm [SSL](/vi/websites/ssl/) nếu tên miền đã chỉ DNS về máy chủ này.
