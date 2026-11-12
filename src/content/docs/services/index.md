---
title: Dịch vụ
description: Khởi động, dừng, nạp lại và cài đặt các thành phần Mini Panel quản lý.
---

![Trang Dịch vụ](../../../assets/screenshots/vi/services.png)

Trang **Dịch vụ** liệt kê những gì Mini Panel quản lý trên máy chủ. Thành phần đã cài thì khởi động, dừng hoặc nạp lại ngay tại đây; thành phần chưa cài thì cài bằng một nút.

## Các nhóm

- **Dịch vụ chạy nền**: web server, bảo mật và các chương trình của máy chủ thư. Bộ thư và fail2ban cài ở trang riêng của chúng.
- **Máy chủ cơ sở dữ liệu**: mỗi máy dùng một loại, MariaDB hoặc MySQL. Chọn phiên bản trước khi cài; phiên bản có sẵn phụ thuộc hệ điều hành. Đã có máy chủ thì không cài thêm loại kia ở đây.
- **Phiên bản PHP**: cài thêm khi một website cần. Một phiên bản chỉ chạy khi có website dùng nó, nên phiên bản mới cài ở trạng thái đã dừng.
- **Phiên bản Node.js**: cài vào `/opt/node`. Website Node chọn phiên bản khi tạo hoặc trong cài đặt của website.
- **Công cụ**: phpMyAdmin, mở bằng nút trong tab [Cơ sở dữ liệu](/websites/databases/) của từng website.

## Trạng thái và thao tác

Trạng thái: **Chưa cài**, **Đã cài**, **Đang chạy**, **Đã dừng**, **Lỗi**.

- **Nạp lại**: đọc lại cấu hình mà không ngắt kết nối đang có.
- **Khởi động lại**: dừng rồi chạy lại.
- **Dừng**: các website dùng dịch vụ này sẽ không hoạt động đúng cho tới khi khởi động lại. Panel yêu cầu xác nhận.
- **Cài đặt**: có thể mất vài phút, đừng đóng trang.

Panel, SSH và tường lửa không nằm trong danh sách này vì dừng chúng sẽ làm bạn mất quyền truy cập.
