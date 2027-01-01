---
title: Giới thiệu
description: "Mini Panel là bảng điều khiển VPS gọn nhẹ trong một tệp Go, quản lý website, cơ sở dữ liệu, email, SSL và sao lưu."
---

## Hỗ trợ và giới hạn của 1.5.0

- RAM tối thiểu 256 MiB; khuyến nghị 512 MiB. Ở 256 MiB có website tĩnh, reverse proxy, PHP và CLI SQLite; quản lý cơ sở dữ liệu, dịch vụ nặng và ứng dụng nền bị ẩn. 128 MiB chỉ cố gắng hoạt động, không hỗ trợ chính thức.
- Alpine Linux 3.25 (amd64/arm64) dùng OpenRC và gói musl gốc. Panel HTTPS cố định cổng 2610; công khai website (80/443) là tùy chọn riêng, SSH/SFTP độc lập. Alpine chưa có MySQL và PageSpeed; MariaDB, PostgreSQL và Valkey (giao thức Redis) có trên cấu hình đầy đủ.

Mini Panel (`mpn`) là panel quản trị máy chủ web, viết bằng Go, chạy dưới dạng một binary duy nhất. Thiết kế cho VPS cấu hình thấp (từ 256 MiB RAM), không cần container hay môi trường chạy Go cài riêng.

## Mini Panel quản lý gì

- **Website**: PHP, Node.js, Python, Go / binary Linux, static, reverse proxy — mỗi loại một tab cấu hình riêng.
- **Cơ sở dữ liệu**: MariaDB, MySQL hoặc PostgreSQL, mỗi cơ sở dữ liệu có tài khoản riêng; quản lý trên trình duyệt qua phpMyAdmin hoặc Adminer.
- **Redis / Memcached**: Redis và Memcached chạy riêng theo tài khoản website, dùng socket riêng và giới hạn RAM tuỳ chỉnh.
- **Email**: Postfix + Dovecot + OpenDKIM, webmail riêng theo từng tên miền.
- **SSL**: Let's Encrypt tự động gia hạn, hoặc chứng chỉ tự đưa lên.
- **Sao lưu**: tự động mỗi đêm, giữ 7 bản gần nhất, chép ra Google Drive, S3, Backblaze B2, SFTP, WebDAV hoặc FTP.
- **Tường lửa**: dựa trên nftables, giữ mở các cổng SSH và panel trong quy tắc mặc định.
- **Bảo mật**: ModSecurity, fail2ban và tuỳ chọn quét YARA để báo mã PHP, JavaScript đáng ngờ mà không tự xoá tệp.
- **Giám sát**: CPU, RAM, ổ đĩa và mạng theo thời gian thực.

## Mini Panel sinh ra để làm gì

Mini Panel dành cho người tự quản một hoặc vài VPS nhỏ và muốn chạy website, cơ sở dữ liệu, email trên đó mà không phải gõ lệnh cho từng việc. Panel lo các việc lặp lại hằng ngày: tạo website, cấp SSL, sao lưu, mở cổng tường lửa, xem nhật ký.

Mini Panel được thiết kế để dùng ít tài nguyên. Bản thân panel không cần MySQL hay PHP để chạy. VPS cần tối thiểu 256 MiB RAM để cài đặt. Lượng RAM cần khi vận hành phụ thuộc vào các website và dịch vụ bạn bật.

## Kiến trúc tổng quan

Panel gồm hai phần tách biệt:

1. **`mpn-web`** — chạy không có quyền root, chỉ phục vụ giao diện HTTP(S).
2. **`mpn-root`** (helper) — chạy với quyền root, thực thi các lệnh hệ thống thật (tạo website, cài dịch vụ...).

Khi cần thực hiện thao tác hệ thống có quyền root, giao diện web gửi `ctl.Request` tới tiến trình trợ giúp. Việc tách quyền giúp giảm bề mặt tấn công của tiến trình web.

## Bước tiếp theo

- [Cài đặt](/vi/install/) trên VPS của bạn.
- [Thiết lập lần đầu](/vi/setup/) để tạo tài khoản quản trị.
