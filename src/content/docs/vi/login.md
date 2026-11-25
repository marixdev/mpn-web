---
title: Đăng nhập
description: Đăng nhập vào panel, kể cả khi dùng xác thực hai lớp.
---

Sau khi đã có [tài khoản](/vi/setup/), mở `https://<ip-vps>:2610/login`.

![Trang đăng nhập với form tên đăng nhập và mật khẩu](../../../assets/screenshots/vi/login.png)

## Đăng nhập thường

Nhập tên đăng nhập và mật khẩu, nhấn **Đăng nhập**.

Nếu sai quá nhiều lần, panel tạm khóa địa chỉ IP của bạn trong vài chục giây — đây là cơ chế chống dò mật khẩu tích hợp sẵn, không cần cài fail2ban riêng cho trang đăng nhập (dù fail2ban vẫn được dùng ở [trang Bảo mật](/vi/security/) cho SSH).

## Đăng nhập với xác thực hai lớp (2FA)

Nếu đã bật 2FA ở [Cài đặt tài khoản](/vi/account-settings/), sau khi nhập đúng mật khẩu, panel hiện thêm bước nhập mã 6 chữ số từ ứng dụng xác thực (Google Authenticator, Authy...).

Bước này có thời hạn: nếu chờ quá lâu hoặc nhập sai nhiều lần, phiên đăng nhập hết hạn và bạn phải nhập lại mật khẩu từ đầu.

## Quên mật khẩu

Mini Panel không có chức năng "quên mật khẩu" qua email, vì panel không bắt buộc có máy chủ email. Để đặt lại mật khẩu khi bị khóa ngoài, đăng nhập SSH vào VPS với quyền root và chạy:

```bash
mpn web passwd
```

Lệnh này hỏi tên đăng nhập và mật khẩu mới trực tiếp trên terminal, ghi đè tài khoản cũ.
