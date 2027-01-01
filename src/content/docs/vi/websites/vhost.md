---
title: vHost tuỳ chỉnh
description: "Xem và tự sửa cấu hình Nginx của một website, biết giới hạn của cấu hình viết tay và cách trả về mặc định."
---

:::note
Dịch vụ nền systemd, vhost tùy chỉnh thô và hướng dẫn log systemd áp dụng cho Debian/Ubuntu và EL, không áp dụng cho Alpine. Trên Alpine dùng log website hiện có. Chỉnh sửa vhost thô trên hệ hỗ trợ chỉ dành cho quản trị viên toàn cục.
:::

Tab **vHost** hiển thị toàn bộ cấu hình Nginx của website và cho phép bạn tự viết lại khi cần quy tắc rewrite, header hoặc location đặc biệt.

## Mặc định và tuỳ chỉnh

Nhãn ở đầu tab cho biết trạng thái:

- **Mặc định**: cấu hình do panel sinh. Mọi thay đổi ở tab [Tổng quan](/vi/websites/overview-tab/) và [SSL](/vi/websites/ssl/) tự cập nhật vào đây.
- **Tuỳ chỉnh**: sau khi bạn lưu một nội dung khác bản panel sinh.

## Sửa cấu hình

1. Sửa nội dung trong ô **Cấu hình**.
2. Nhấn lưu.

Panel kiểm tra bằng `nginx -t` trước khi áp dụng. Nếu Nginx báo lỗi, **cấu hình đang chạy được giữ nguyên** và lỗi chi tiết hiện ngay trên trang. Dung lượng tối đa được ghi dưới ô nhập.

:::caution
Nếu website đang có SSL, giữ nguyên đoạn `location /.well-known/acme-challenge/` để chứng chỉ Let's Encrypt gia hạn được.
:::

## Giới hạn của cấu hình tự viết

Nginx mở tệp log bằng quyền root trước khi đổi sang tài khoản worker, nên panel kiểm thêm cấu hình tự viết (từ bản 1.2.0):

- `access_log` và `error_log` chỉ được ghi vào tệp trong `/var/log/mpn/sites/<website>/` (hoặc `off`, `stderr`, `syslog:`).
- Các chỉ thị đọc tệp khác hoặc ảnh hưởng tới cả máy bị từ chối: `include` (trừ các tệp tham số của Nginx và của panel), `load_module`, `ssl_certificate` ngoài thư mục chứng chỉ của website, `*_temp_path`, `*_cache_path`, `user`, `pid` và các chỉ thị tương tự.

Panel báo đúng dòng bị từ chối. Website đang có cấu hình tự viết vi phạm các giới hạn này sẽ báo lỗi ở lần áp dụng tiếp theo, cho tới khi bạn sửa dòng đó.

## Khi đang dùng cấu hình tuỳ chỉnh

Các thay đổi sau **không tự cập nhật** vào cấu hình tự viết, và panel sẽ từ chối cho tới khi bạn về mặc định:

- đổi tên miền,
- bật hoặc gỡ SSL,
- đổi chuyển hướng HTTPS.

Gia hạn Let's Encrypt vẫn chạy bình thường.

## Về mặc định

Khi vHost đang ở trạng thái tuỳ chỉnh, mục **Về cấu hình mặc định** xuất hiện ở cuối tab. Nhấn nút trong mục này để bỏ cấu hình tự viết và để panel sinh lại. Nội dung tự viết bị mất, nên hãy sao chép ra nơi khác trước nếu còn cần.
