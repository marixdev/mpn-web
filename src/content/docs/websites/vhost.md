---
title: vHost tuỳ chỉnh
description: Xem và tự sửa cấu hình nginx của một website.
---

Tab **vHost** hiển thị toàn bộ cấu hình nginx của website và cho phép bạn tự viết lại khi cần quy tắc rewrite, header hoặc location đặc biệt.

## Mặc định và tuỳ chỉnh

Nhãn ở đầu tab cho biết trạng thái:

- **Mặc định**: cấu hình do panel sinh. Mọi thay đổi ở tab [Tổng quan](/websites/overview-tab/) và [SSL](/websites/ssl/) tự cập nhật vào đây.
- **Tuỳ chỉnh**: sau khi bạn lưu một nội dung khác bản panel sinh.

## Sửa cấu hình

1. Sửa nội dung trong ô **Cấu hình**.
2. Nhấn lưu.

Panel kiểm tra bằng `nginx -t` trước khi áp dụng. Nếu nginx báo lỗi, **cấu hình đang chạy được giữ nguyên** và lỗi chi tiết hiện ngay trên trang. Dung lượng tối đa được ghi dưới ô nhập.

:::caution
Nếu website đang có SSL, giữ nguyên đoạn `location /.well-known/acme-challenge/` để chứng chỉ Let's Encrypt gia hạn được.
:::

## Khi đang dùng cấu hình tuỳ chỉnh

Các thay đổi sau **không tự cập nhật** vào cấu hình tự viết, và panel sẽ từ chối cho tới khi bạn về mặc định:

- đổi tên miền,
- bật hoặc gỡ SSL,
- đổi chuyển hướng HTTPS.

Gia hạn Let's Encrypt vẫn chạy bình thường.

## Về mặc định

Khi vHost đang ở trạng thái tuỳ chỉnh, mục **Về cấu hình mặc định** xuất hiện ở cuối tab. Nhấn nút trong mục này để bỏ cấu hình tự viết và để panel sinh lại. Nội dung tự viết bị mất, nên hãy sao chép ra nơi khác trước nếu còn cần.
