---
title: Thiết lập lần đầu
description: "Mở liên kết thiết lập mà trình cài đặt in ra và tạo tài khoản quản trị đầu tiên cho Mini Panel."
---


Sau khi [cài đặt](/vi/install/) xong, mở **liên kết thiết lập** mà bộ cài in ra, dạng `https://<ip-vps>:2610/setup?t=…`. Liên kết mang một khoá dùng một lần. Mở `/setup` không có khoá thì trang báo bị khoá, nên người khác biết địa chỉ panel cũng không tạo được tài khoản.

Mất liên kết thì đăng nhập SSH vào máy chủ và chạy lệnh dưới đây để in lại. Lời chào khi đăng nhập SSH cũng hiện liên kết cho tới khi có tài khoản.

```bash
mpn web setup-link
```

![Trang thiết lập lần đầu, với form tạo tên đăng nhập và mật khẩu quản trị](../../../assets/screenshots/vi/setup.png)

## Tạo tài khoản

Điền vào form:

- **Tên đăng nhập**: chỉ gồm chữ thường, số và dấu gạch ngang/dưới, bắt đầu bằng chữ cái.
- **Mật khẩu**: ít nhất 12 ký tự. Có thể dùng cả một câu làm mật khẩu (passphrase), ví dụ `con-meo-den-nhay-qua-hang-rao`.
- **Nhập lại mật khẩu**: phải khớp với mật khẩu trên.

Nhấn **Tạo tài khoản và đăng nhập**. Panel lưu tài khoản vào `/var/lib/mpn-web/account.json` (do panel trực tiếp quản lý, không qua root helper) và đưa bạn vào thẳng trang chính.

:::caution[Chỉ có một tài khoản]
Mini Panel hỗ trợ một tài khoản quản trị và không có phân quyền theo người dùng. Bật [xác thực hai bước](/vi/account-settings/) để bảo vệ tài khoản.
:::

## Sau khi tạo tài khoản

- Khoá thiết lập bị xoá và trang `/setup` không mở được nữa; từ nay vào panel bằng trang [đăng nhập](/vi/login/) thường.
- Bạn nên bật [xác thực hai lớp (2FA)](/vi/account-settings/) ngay, đặc biệt nếu panel mở trên địa chỉ IP công khai không có tường lửa giới hạn nguồn truy cập.
