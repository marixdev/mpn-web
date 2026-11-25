---
title: Thêm website
description: Tạo một website mới, chọn loại và cấu hình cơ bản.
---

Từ trang [Website](/vi/websites/), cuộn xuống form **Thêm website** ở cuối trang, hoặc vào trực tiếp `/sites/new`.

![Form thêm website mới với các trường tên, loại, tên miền](../../../../assets/screenshots/vi/sites-new.png)

## Các trường cần điền

- **Tên**: chữ thường, số và dấu gạch ngang, tối đa 31 ký tự. Đây cũng sẽ là tên tài khoản hệ thống (SSH/SFTP) và tên thư mục home.
- **Loại**: PHP, Node.js, Python, Static hoặc Reverse proxy — xem chi tiết từng loại ở [Tổng quan Website](/vi/websites/).
- **Tên miền**: một tên miền, ví dụ `example.com`. Cấu hình `www` và các tên miền phụ thực hiện sau trong tab Tổng quan.
- Các trường riêng theo loại:
  - **PHP**: phiên bản PHP (chỉ hiện các phiên bản đã cài qua [Dịch vụ](/vi/services/)).
  - **Node.js**: phiên bản Node.js, tệp khởi động (ví dụ `server.js`).
  - **Python**: phiên bản Python, tệp khởi động hoặc module (`-m myapp`).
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
5. Với Node.js/Python: tạo service systemd riêng, tự khởi động cùng máy chủ.

Nếu có lỗi (ví dụ tên đã tồn tại, phiên bản PHP chưa cài), panel báo lỗi ngay trên form, không tạo gì cả.

## Bước tiếp theo

- Mở website vừa tạo để xem [Tab Tổng quan](/vi/websites/overview-tab/).
- Nếu là website PHP, có thể cài sẵn WordPress hoặc một framework PHP ngay từ tab Tổng quan — xem [WordPress](/vi/websites/wordpress/).
- Thêm [SSL](/vi/websites/ssl/) nếu tên miền đã chỉ DNS về máy chủ này.
