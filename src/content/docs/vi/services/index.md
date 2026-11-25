---
title: Dịch vụ
description: Khởi động, dừng, nạp lại và cài đặt các thành phần Mini Panel quản lý.
---

![Trang Dịch vụ](../../../../assets/screenshots/vi/services.png)

Trang **Dịch vụ** liệt kê những gì Mini Panel quản lý trên máy chủ. Thành phần đã cài thì khởi động, dừng hoặc nạp lại ngay tại đây; thành phần chưa cài thì cài bằng một nút.

## Các nhóm

- **Dịch vụ chạy nền**: web server, bảo mật và các chương trình của máy chủ thư. Bộ thư và fail2ban cài ở trang riêng của chúng.
- **Máy chủ cơ sở dữ liệu**: mỗi máy dùng một loại, MariaDB hoặc MySQL. Chọn phiên bản trước khi cài; phiên bản có sẵn phụ thuộc hệ điều hành. Đã có máy chủ thì không cài thêm loại kia ở đây.
- **Phiên bản PHP**: cài thêm khi một website cần. Một phiên bản chỉ chạy khi có website dùng nó, nên phiên bản mới cài ở trạng thái đã dừng.
- **Phiên bản Node.js**: cài vào `/opt/node`. Website Node chọn phiên bản khi tạo hoặc trong cài đặt của website.
- **Công cụ**: phpMyAdmin, mở bằng nút trong tab [Cơ sở dữ liệu](/vi/websites/databases/) của từng website. Từ bản 1.2.0, cài MariaDB hoặc MySQL thì phpMyAdmin được cài kèm.

## Trạng thái và thao tác

Trạng thái: **Chưa cài**, **Đã cài**, **Đang chạy**, **Đã dừng**, **Lỗi**.

- **Nạp lại**: đọc lại cấu hình mà không ngắt kết nối đang có.
- **Khởi động lại**: dừng rồi chạy lại.
- **Dừng**: các website dùng dịch vụ này sẽ không hoạt động đúng cho tới khi khởi động lại. Panel yêu cầu xác nhận.
- **Cài đặt**: có thể mất vài phút, đừng đóng trang.
- **Gỡ**: xem bên dưới.

Panel, SSH và tường lửa không nằm trong danh sách này vì dừng chúng sẽ làm bạn mất quyền truy cập.

## Gỡ dịch vụ

Từ bản 1.3.0, phiên bản PHP, phiên bản Node.js, phpMyAdmin và fail2ban có nút **Gỡ**. Gõ tên để xác nhận. Chương trình bị gỡ nhưng cấu hình được giữ, nên cài lại từ trang này là dùng tiếp được.

- Phiên bản PHP hoặc Node.js đang có website dùng sẽ hiện **Đang dùng** thay cho nút. Rê chuột lên để xem website nào; đổi các website đó sang phiên bản khác trước.
- PHP 8.3 được tính là đang dùng khi còn phpMyAdmin, vì phpMyAdmin chạy trên phiên bản này.
- MariaDB, MySQL và các chương trình mail không gỡ được ở đây, vì cơ sở dữ liệu và hộp thư sẽ mất theo.

Mỗi lần gỡ được ghi với nhãn Quan trọng trong [nhật ký hoạt động](/vi/activity/).
