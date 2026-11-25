---
title: Webmail
description: Đọc và gửi thư trong trình duyệt, ở trang Email hoặc ngay tại /webmail/ của website.
---

Webmail cho phép đọc và gửi thư trong trình duyệt. Đăng nhập bằng địa chỉ email đầy đủ và mật khẩu hộp thư.

## Webmail của máy chủ

Trong trang [Email](/vi/email/), mục **Web mail** bật hoặc tắt webmail cho cả máy. Đó là một chương trình Go nhỏ riêng, nghe trên một cổng cạnh cổng panel và dùng chung chứng chỉ của panel.

- Chương trình tự thoát sau 15 phút không ai dùng và tự chạy lại khi có người mở, nên lúc rảnh nó không chiếm RAM.
- Lần đầu, panel tải chương trình về và kiểm tra mã băm trước khi cài.
- Panel tự thêm luật tường lửa cho cổng webmail khi tường lửa của panel đang bật.
- Cần cài panel trên máy này, vì webmail dùng cổng và chứng chỉ của panel.

## Webmail tại tên miền của website

Thẻ **Webmail tại tên miền này** trong tab Tổng quan của website bật webmail ngay tại `/webmail/` của chính website, không cần thêm tên miền hay chứng chỉ. Dùng được với cả tên miền phụ.

Điều kiện:

- Máy chủ thư và webmail đã bật ở trang Email.
- Website đã có [SSL](/vi/websites/ssl/), vì mật khẩu không được nhập trên kết nối thường.
- Nếu website dùng [vHost tuỳ chỉnh](/vi/websites/vhost/), panel không tự thêm được, hãy thêm đoạn cấu hình `/webmail/` vào vHost bằng tay.

:::caution
Webmail dùng chung gốc với website. Nếu website có lỗ hổng chạy mã, người đang mở webmail ở đó có thể bị đọc thư. Chỉ bật ở website bạn tin cậy.
:::

## Ngôn ngữ

Webmail là chương trình riêng nên chưa tự đổi ngôn ngữ theo công tắc ngôn ngữ của panel.
