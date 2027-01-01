---
title: Cài đặt tài khoản
description: Đổi mật khẩu quản trị và bật xác thực hai bước (2FA).
---

## Hỗ trợ và giới hạn của 1.5.0

- Cài đặt tài khoản cho phép dùng TOTP chỉ đăng nhập hoặc bảo vệ các thao tác nhạy cảm được chọn, có thể thay đổi về sau. Quyền được cấp không áp dụng lại khi tạo lại website. Cấu hình nginx thô chỉ dành cho quản trị viên toàn cục. Vé trình quản lý DB giới hạn phạm vi và thời hạn.

![Trang Cài đặt tài khoản](../../../assets/screenshots/vi/settings.png)

Mở menu **Tài khoản** ở góc trên, chọn **Cài đặt**. Trang này quản lý mật khẩu và xác thực hai bước của tài khoản quản trị.

## Đổi mật khẩu

Nhập **Mật khẩu hiện tại**, **Mật khẩu mới** hai lần rồi nhấn **Đổi mật khẩu**. Mật khẩu mới phải khác mật khẩu hiện tại và dài từ mức tối thiểu hiển thị trên trang đến 256 ký tự. Sau khi đổi, các trình duyệt khác đang đăng nhập bằng mật khẩu cũ bị đăng xuất.

## Xác thực hai bước (2FA)

Ngoài mật khẩu, đăng nhập còn cần mã 6 số từ ứng dụng xác thực trên điện thoại như Google Authenticator, Microsoft Authenticator hoặc Authy.

### Bật 2FA

1. Nhấn **Bật 2FA**.
2. Quét mã QR bằng ứng dụng xác thực, hoặc nhập **Khoá nhập tay** vào ứng dụng.
3. Nhập mã 6 số đang hiện và nhấn **Xác nhận và bật**.

Từ lần đăng nhập sau, sau khi nhập đúng mật khẩu, panel hỏi mã 6 số. Nhập sai quá nhiều lần thì phải đăng nhập lại từ đầu.

### Tắt 2FA

Cần cả mật khẩu và mã hiện tại, để người khác lấy được phiên đăng nhập của bạn cũng không tắt được.

### Mất ứng dụng xác thực

Đăng nhập vào máy chủ bằng SSH rồi chạy lệnh được hiển thị ở trang Cài đặt để tắt 2FA, sau đó đăng nhập chỉ bằng mật khẩu.

## Cập nhật panel

Cập nhật có trang riêng: nhấn **Thông tin & cập nhật** trên menu chính. Trang này cho biết phiên bản đang chạy. Nhấn **Kiểm tra bản mới**; nếu có bản mới, nhấn **Cập nhật**. Xem [Cài đặt › Cập nhật](/vi/install/#cập-nhật) để biết panel kiểm chữ ký và quay lại bản cũ thế nào.
