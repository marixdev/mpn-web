---
title: Email
description: Máy chủ thư riêng với Postfix, Dovecot và OpenDKIM; tên miền, hộp thư, bí danh.
---

![Trang Email của panel](../../../../assets/screenshots/vi/email.png)

Trang **Email** quản lý máy chủ thư của cả máy: nhận và gửi thư cho tên miền của các website, hộp thư đọc qua IMAP. Máy chủ thư chỉ được cài khi bạn bật.

## Bật máy chủ thư

Khi bật, panel cài Postfix (nhận và gửi), Dovecot (hộp thư, IMAP) và OpenDKIM (ký thư). Ba dịch vụ này tốn khoảng 40 đến 80 MB RAM. Tắt lại thì dịch vụ dừng, hộp thư và khoá DKIM vẫn được giữ.

1. Nhập **Tên máy chủ thư**, ví dụ `mail.example.com`.
2. Trỏ bản ghi **A** của tên này về IP máy chủ, và đặt **PTR** (reverse DNS) của IP trùng với tên đó ở nơi thuê máy chủ.
3. Nhấn **Bật máy chủ thư**.

Panel mở các cổng thư trong tường lửa nếu tường lửa của panel đang bật. Nhiều nhà cung cấp VPS chặn cổng 25 gửi ra, hãy hỏi họ mở nếu thư không đi được.

Nếu máy đang có Exim, Sendmail hoặc OpenSMTPD chiếm cổng 25, hãy gỡ chúng trước.

## Chứng chỉ TLS

Chứng chỉ ban đầu là loại tự ký nên ứng dụng thư sẽ cảnh báo. Nhấn **Lấy chứng chỉ Let's Encrypt** cho tên máy chủ thư trước khi dùng thật. Cần bản ghi A đã trỏ đúng và Nginx chạy ở cổng 80. Panel tự gia hạn.

## Tên miền thư

Thêm tên miền ở mục **Tên miền thư**. Panel tạo khoá DKIM và hiện các bản ghi DNS cần thêm (MX, SPF, DKIM, DMARC). DMARC bắt đầu ở chế độ theo dõi (`p=none`).

Nếu tên miền dùng Cloudflare, xem [Thêm DNS qua Cloudflare](/vi/email/cloudflare/).

## Hộp thư và bí danh

Bạn cũng có thể quản lý hộp thư và bí danh trong tab **Email** của từng website.

- **Hộp thư**: tên, mật khẩu 10 đến 128 ký tự (panel chỉ lưu bản băm), dung lượng tối đa tuỳ chọn.
- **Bí danh**: thư gửi tới bí danh được chuyển tới tối đa 20 địa chỉ đích, kể cả ở tên miền khác.
- Xoá tên miền sẽ xoá mọi hộp thư và bí danh của nó khỏi panel; tick thêm ô để xoá luôn thư đã lưu trên đĩa.

### Tạo hộp thư từ tệp

Trong tab **Email** của website, form tạo hộp thư điền sẵn mật khẩu ngẫu nhiên và cho phép sửa. Để tạo hàng loạt, tải tệp CSV UTF-8, Excel `.xlsx` hoặc TXT UTF-8 chứa tối đa 50 hộp thư, dung lượng tối đa 256 KiB. CSV và trang tính đầu tiên của Excel dùng các cột `address,password,quota_mb` theo thứ tự. TXT ghi một địa chỉ mỗi dòng. Bạn có thể nhập tên hộp thư hoặc địa chỉ đầy đủ thuộc tên miền email của website. Để trống mật khẩu nếu muốn hệ thống tự sinh và sao chép mật khẩu từ kết quả trước khi rời trang.

## Cấu hình ứng dụng thư

- **Nhận (IMAP)**: máy chủ thư của bạn, cổng 993 (SSL/TLS).
- **Gửi (SMTP)**: cổng 465 (SSL/TLS) hoặc 587 (STARTTLS).
- Tên đăng nhập là địa chỉ email đầy đủ.

Xem tiếp [Webmail](/vi/email/webmail/).
