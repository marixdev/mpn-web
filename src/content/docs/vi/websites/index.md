---
title: Tổng quan Website
description: Danh sách website và các loại website Mini Panel hỗ trợ.
---

Trang **Website** là trang chính của panel — nơi liệt kê toàn bộ website đang chạy trên máy chủ.

![Trang danh sách Website với một website PHP demo-com đang chạy](../../../../assets/screenshots/vi/websites.png)

## Thông tin hiển thị mỗi website

- **Tên**: tên hệ thống của website (dùng làm tên tài khoản SSH/SFTP, tên thư mục home).
- **Loại**: PHP, Node.js, Python, Static hoặc Reverse proxy.
- **Tên miền**: tên miền chính; các tên miền phụ hiện gọn dưới dạng "+N tên miền khác".
- **Chi tiết**: phiên bản runtime (PHP 8.4, Node 22...) hoặc địa chỉ đích (với reverse proxy).
- **SSL**: có/không có chứng chỉ TLS.

## Các loại website

| Loại | Dùng cho | Thư mục gốc mặc định |
|---|---|---|
| **PHP** | WordPress, Laravel, mã PHP tự viết | `htdocs` (hoặc `public` nếu dùng khung PHP) |
| **Node.js** | Ứng dụng Node chạy thường trực (Express, Next.js...) | thư mục được chỉ định khi tạo |
| **Python** | Flask, Django, FastAPI chạy qua virtualenv riêng | thư mục được chỉ định khi tạo |
| **Static** | HTML/CSS/JS tĩnh, không cần xử lý phía server | `htdocs` |
| **Reverse proxy** | Chuyển tiếp request tới một địa chỉ khác (ứng dụng chạy ở máy/cổng khác) | không áp dụng |

Mỗi loại có các tab cấu hình khác nhau khi mở chi tiết một website — xem [Thêm website](/vi/websites/add/) và [Tab Tổng quan](/vi/websites/overview-tab/).

## Các việc có thể làm từ đây

- [Thêm website mới](/vi/websites/add/)
- Nhấn vào tên một website để mở trang chi tiết, với các tab: Tổng quan, Cơ sở dữ liệu, Sao lưu… Mục SSH/SFTP nằm trong tab Tổng quan.
- **Áp dụng**: tải lại cấu hình Nginx của website (hữu ích sau khi sửa tay, hoặc khi nghi ngờ cấu hình đang chạy không khớp với cài đặt đã lưu).
- **Gỡ**: xoá website khỏi máy chủ (có xác nhận trước khi thực hiện).
