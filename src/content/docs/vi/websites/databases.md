---
title: Cơ sở dữ liệu
description: Tạo, đổi mật khẩu, xoá cơ sở dữ liệu và mở phpMyAdmin.
---

Tab **Cơ sở dữ liệu** quản lý các cơ sở dữ liệu của website. Mỗi cơ sở dữ liệu có một người dùng riêng, chỉ truy cập được chính nó.

## Danh sách

Bảng liệt kê **Cơ sở dữ liệu và người dùng** (cùng một tên) kèm các thao tác **phpMyAdmin**, **Đổi mật khẩu** và **Xoá**.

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
