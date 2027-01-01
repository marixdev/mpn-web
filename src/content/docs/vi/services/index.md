---
title: Dịch vụ
description: Khởi động, dừng, nạp lại và cài đặt các thành phần Mini Panel quản lý.
---

## Hỗ trợ và giới hạn của 1.5.0

- RAM tối thiểu 256 MiB; khuyến nghị 512 MiB. Ở 256 MiB có website tĩnh, reverse proxy, PHP và CLI SQLite; quản lý cơ sở dữ liệu, dịch vụ nặng và ứng dụng nền bị ẩn. 128 MiB chỉ cố gắng hoạt động, không hỗ trợ chính thức.
- Alpine Linux 3.25 (amd64/arm64) dùng OpenRC và gói musl gốc. Panel HTTPS cố định cổng 2610; website mặc định công khai (80/443), SSH/SFTP độc lập. Alpine chưa có MySQL; MariaDB, PostgreSQL và Valkey (giao thức Redis) có trên cấu hình đầy đủ.
- Nginx 1.30.9 trên mọi họ hệ điều hành. PageSpeed có trên Debian/Ubuntu, EL và Alpine amd64/arm64 với cấu hình RAM đầy đủ (từ 512 MiB danh định); ModSecurity là tùy chọn. Giữ SELinux ở chế độ enforcing.
- PHP 5.6, 7.0–7.4, 8.0–8.5 và Node.js 18/20/22/24/26; bản cũ chỉ để tương thích. Tổng quan website → Tiện ích PHP cho bật/tắt theo website; ionCube được chuẩn bị khi tương thích, mặc định không tải cho tới khi bật. Module tích hợp sẵn hoặc không khả dụng không thể bật/tắt.
- SQLite là tùy chọn và không cần daemon. Cài SQLite tại Dịch vụ; trên cấu hình đầy đủ, Website → Cơ sở dữ liệu cho tạo, xóa và quản lý tệp riêng ngoài web root. Trình quản lý HTML sửa bản ghi/bảng, nhập/xuất JSON, CSV và SQL INSERT giá trị trực tiếp (100 bản ghi / 64 KiB mỗi lần nhập; xuất theo trang). Không chạy SQL tùy ý hoặc khôi phục dump toàn bộ. Dùng sao lưu có chữ ký để phục hồi đầy đủ.

![Trang Dịch vụ](../../../../assets/screenshots/vi/services.png)

Trang **Dịch vụ** liệt kê những gì Mini Panel quản lý trên máy chủ. Thành phần đã cài thì khởi động, dừng hoặc nạp lại ngay tại đây; thành phần chưa cài thì cài bằng một nút.

## Các nhóm

- **Dịch vụ chạy nền**: web server, bảo mật và các chương trình của máy chủ thư. Bộ thư và fail2ban cài ở trang riêng của chúng.
- **Máy chủ cơ sở dữ liệu**: chọn MariaDB hoặc MySQL (một trong hai), có thể cài thêm PostgreSQL chạy cùng. Chọn phiên bản trước khi cài.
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

## PostgreSQL và bộ nhớ đệm (1.2.7)

Cài PostgreSQL 17 hoặc 18 từ kho PGDG bên cạnh MariaDB hoặc MySQL. Adminer được cài cùng PostgreSQL; phpMyAdmin được cài cùng MariaDB/MySQL. Mở công cụ tương ứng tại tab [Cơ sở dữ liệu](/vi/websites/databases/) của website.

Cài Redis hoặc Memcached ở đây, sau đó bật tiến trình riêng cho từng website tại tab [Tổng quan](/vi/websites/overview-tab/). Chỉ cài gói phần mềm chưa có nghĩa mọi website đã được bật cache.

### PHP cũ với MySQL 8

Cài PHP 7.3 trở xuống sẽ bật plugin mật khẩu cũ của MySQL trong `99-mpn_legacy.cnf` và khởi động lại MySQL. Nếu MySQL không khởi động được, panel xoá tệp đó và chạy lại MySQL. Người dùng cơ sở dữ liệu đã có vẫn giữ cơ chế xác thực mạnh hơn cho tới khi đặt lại mật khẩu ở tab Cơ sở dữ liệu hoặc qua `mpn db passwd`; lần đặt lại này chuyển họ sang plugin cũ. Chỉ dùng cách tương thích này cho ứng dụng thực sự cần.

## Gỡ dịch vụ

Có thể gỡ phiên bản PHP, Node.js, fail2ban, Redis, Memcached và PostgreSQL tại đây khi không còn được sử dụng. Gõ tên để xác nhận. Trước khi gỡ, đổi runtime của website đang dùng, tắt các tiến trình cache tương ứng hoặc xoá cơ sở dữ liệu PostgreSQL liên quan.

phpMyAdmin và Adminer không có nút Gỡ riêng vì đi cùng máy chủ cơ sở dữ liệu. MariaDB, MySQL và dịch vụ thư không gỡ tại đây. Gỡ toàn bộ panel là thao tác riêng: xem [Gỡ Mini Panel](/vi/install/#gỡ-mini-panel). Mỗi lần gỡ được ghi trong [nhật ký hoạt động](/vi/activity/).
