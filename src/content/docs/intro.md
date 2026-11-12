---
title: Giới thiệu
description: Mini Panel là gì và dành cho ai.
---

Mini Panel (`mpn`) là panel quản trị máy chủ web, viết bằng Go, chạy dưới dạng một binary duy nhất. Thiết kế cho VPS cấu hình thấp (từ 1 GB RAM), không cần container, không phụ thuộc runtime nào khác ngoài chính nó.

## Mini Panel quản lý gì

- **Website**: PHP, Node.js, Python, static, reverse proxy — mỗi loại một tab cấu hình riêng.
- **Cơ sở dữ liệu**: MariaDB hoặc MySQL, mỗi database một người dùng riêng.
- **Email**: Postfix + Dovecot + OpenDKIM, webmail riêng theo từng tên miền.
- **SSL**: Let's Encrypt tự động gia hạn, hoặc chứng chỉ tự đưa lên.
- **Sao lưu**: tự động mỗi đêm, giữ 7 bản gần nhất, đồng bộ lên Google Drive.
- **Tường lửa**: dựa trên nftables, không khóa nhầm cổng SSH/panel.
- **Bảo mật**: ModSecurity + OWASP CRS, fail2ban chặn dò mật khẩu.
- **Giám sát**: CPU, RAM, disk, network theo thời gian thực.

## Mini Panel sinh ra để làm gì

Mini Panel dành cho người tự quản một hoặc vài VPS nhỏ và muốn chạy website, cơ sở dữ liệu, email trên đó mà không phải gõ lệnh cho từng việc. Panel lo các việc lặp lại hằng ngày: tạo website, cấp SSL, sao lưu, mở cổng tường lửa, xem nhật ký.

Panel giữ cho mình phần tài nguyên nhỏ nhất, để RAM và CPU dành cho website. Panel không cần MySQL hay PHP để tự chạy. Toàn bộ panel là một file Go binary, dùng dưới 50 MB RAM khi chạy, nên vẫn chạy tốt trên VPS 1 GB RAM.

## Kiến trúc tổng quan

Panel gồm hai phần tách biệt:

1. **`mpn-web`** — chạy không có quyền root, chỉ phục vụ giao diện HTTP(S).
2. **`mpn-root`** (helper) — chạy với quyền root, thực thi các lệnh hệ thống thật (tạo website, cài dịch vụ...).

Giao diện web không bao giờ chạm trực tiếp vào máy: mọi thay đổi đi qua một `ctl.Request` gửi tới root helper, giúp giảm diện tích tấn công nếu giao diện web có lỗ hổng.

## Bước tiếp theo

- [Cài đặt](/install/) trên VPS của bạn.
- [Thiết lập lần đầu](/setup/) để tạo tài khoản quản trị.
