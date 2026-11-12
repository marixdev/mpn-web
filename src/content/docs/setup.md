---
title: Thiết lập lần đầu
description: Tạo tài khoản quản trị đầu tiên cho panel.
---



Sau khi [cài đặt](/install/) xong, mở địa chỉ panel (`https://<ip-vps>:2610`). Vì chưa có tài khoản nào, panel tự chuyển bạn tới trang `/setup`.

![Trang thiết lập lần đầu, với form tạo tên đăng nhập và mật khẩu quản trị](../../assets/screenshots/vi/setup.png)

## Tạo tài khoản

Điền vào form:

- **Tên đăng nhập**: chỉ gồm chữ thường, số và dấu gạch ngang/dưới, bắt đầu bằng chữ cái.
- **Mật khẩu**: ít nhất 12 ký tự. Có thể dùng cả một câu làm mật khẩu (passphrase), ví dụ `con-meo-den-nhay-qua-hang-rao`.
- **Nhập lại mật khẩu**: phải khớp với mật khẩu trên.

Nhấn **Tạo tài khoản và đăng nhập**. Panel lưu tài khoản vào `/var/lib/mpn-web/account.json` (chỉ panel đọc được, không qua root helper) và đưa bạn vào thẳng trang chính.

<Aside type="caution" title="Chỉ có một tài khoản">
Mini Panel chỉ hỗ trợ một tài khoản quản trị duy nhất, không có khái niệm nhiều người dùng hay phân quyền. Nếu cần chia sẻ quyền truy cập, hãy chia sẻ mật khẩu một cách an toàn, hoặc bật [xác thực hai lớp](/account-settings/) để tăng bảo mật.
</Aside>

## Sau khi tạo tài khoản

- Trang `/setup` không còn hiển thị nữa; truy cập panel từ nay dùng trang [đăng nhập](/login/) thường.
- Bạn nên bật [xác thực hai lớp (2FA)](/account-settings/) ngay, đặc biệt nếu panel mở trên địa chỉ IP công khai không có tường lửa giới hạn nguồn truy cập.
