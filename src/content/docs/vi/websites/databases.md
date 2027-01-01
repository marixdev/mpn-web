---
title: Cơ sở dữ liệu
description: Tạo, đổi mật khẩu, xoá cơ sở dữ liệu và mở phpMyAdmin hoặc Adminer.
---

## Hỗ trợ và giới hạn của 1.5.0

- SQLite là tùy chọn và không cần daemon. Cài SQLite tại Dịch vụ; trên cấu hình đầy đủ, Website → Cơ sở dữ liệu cho tạo, xóa và quản lý tệp riêng ngoài web root. Trình quản lý HTML sửa bản ghi/bảng, nhập/xuất JSON, CSV và SQL INSERT giá trị trực tiếp (100 bản ghi / 64 KiB mỗi lần nhập; xuất theo trang). Không chạy SQL tùy ý hoặc khôi phục dump toàn bộ. Dùng sao lưu có chữ ký để phục hồi đầy đủ.
- Sao lưu bao gồm snapshot SQLite nhất quán với WAL; khôi phục được kiểm tra và không ghi đè ID SQLite đã có. Trên Alpine, DNS Agent chạy OpenRC riêng; DNS có thẩm quyền cần TCP và UDP 53.

Tab **Cơ sở dữ liệu** quản lý các cơ sở dữ liệu của website. Mỗi cơ sở dữ liệu có một người dùng riêng, chỉ truy cập được chính nó.

## Danh sách

Bảng liệt kê **Cơ sở dữ liệu và người dùng** (cùng một tên) kèm các thao tác **phpMyAdmin / Adminer**, **Đổi mật khẩu** và **Xoá**.

## Thêm cơ sở dữ liệu

Ô **Tên (tuỳ chọn)**:

- Để trống: dùng tên website, dấu `-` đổi thành `_`.
- Gõ phần đuôi, ví dụ `shop`: thành `<tên-website>_shop`.
- Chỉ dùng chữ thường a-z, số và dấu gạch dưới. Tên tối đa 32 ký tự, đã gồm phần tiền tố website.

Nhấn **Thêm cơ sở dữ liệu**. Mật khẩu hiện **một lần** ngay sau khi tạo. Hệ thống không lưu mật khẩu, hãy lưu lại.

## Đổi mật khẩu

Mật khẩu hiện tại ngừng hoạt động ngay. Tệp cấu hình của website (`wp-config.php`, `.env`...) phải cập nhật mật khẩu mới. Mật khẩu mới cũng chỉ hiện một lần.

## Xoá

Xoá cơ sở dữ liệu cùng toàn bộ dữ liệu và người dùng của nó, **không hoàn tác được**. Hãy [sao lưu](/vi/websites/backups/) trước nếu dữ liệu quan trọng.

## phpMyAdmin

Nhấn **phpMyAdmin** để mở phiên quản trị trong tab mới. Lượt đăng nhập dùng một tài khoản tạm chỉ có quyền trên cơ sở dữ liệu đó, tự hết hạn sau 30 phút hoặc khi bạn đăng xuất khỏi phpMyAdmin. Mật khẩu thật của cơ sở dữ liệu không bị đụng tới và không được lưu ở đâu.

## PostgreSQL và quản lý qua trình duyệt

Từ bản 1.2.7, cài **PostgreSQL 17 hoặc 18** tại **Dịch vụ**. Gói lấy từ kho PGDG và có thể chạy cùng MariaDB hoặc MySQL. PostgreSQL chỉ lắng nghe trên địa chỉ loopback và xác thực mật khẩu bằng SCRAM.

Khi thêm cơ sở dữ liệu, chọn máy chủ lưu nó. Lựa chọn được lưu cố định cho cơ sở dữ liệu đó, không thể đổi trực tiếp sau khi tạo; chuyển hệ quản trị cần di chuyển dữ liệu riêng. Bảng trong tab Cơ sở dữ liệu hiển thị máy chủ tương ứng.

- **MariaDB / MySQL:** mở **phpMyAdmin**.
- **PostgreSQL:** mở **Adminer**, được cài cùng PostgreSQL. Biểu mẫu đăng nhập riêng của Adminer bị tắt.

Cả hai nút đều mở tab mới bằng tài khoản tạm chỉ có quyền trên cơ sở dữ liệu đã chọn, hết hạn sau 30 phút hoặc khi đăng xuất. Trong ứng dụng, dùng tài khoản cơ sở dữ liệu thông thường của website, không dùng tài khoản tạm này.

phpMyAdmin có giao diện **Harbor** mới; Adminer dùng giao diện đồng bộ với panel. Cả hai hỗ trợ sáng/tối. Trên máy chủ đã cài từ trước, chạy `sudo mpn panel migrate -apply` để cài hoặc cập nhật giao diện phpMyAdmin.

Sao lưu PostgreSQL dùng `pg_dump`, khôi phục dùng `psql`. Xem [Sao lưu](/vi/websites/backups/).
