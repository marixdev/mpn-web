---
title: Thêm DNS qua Cloudflare
description: Để panel thêm giúp các bản ghi DNS của tên miền thư vào Cloudflare.
---

Nếu tên miền thư dùng máy chủ tên của Cloudflare, panel có thể thêm giúp các bản ghi DNS (MX, SPF, DKIM, DMARC) để bạn không phải sao chép tay. Nút **Thêm DNS qua Cloudflare** nằm cạnh tên miền ở trang [Email](/vi/email/) hoặc thẻ Email của website.

## Tạo API token

1. Vào trang tạo API token của Cloudflare.
2. Chọn **Create Token**, dùng mẫu **Edit zone DNS**.
3. Ở **Zone Resources**, chọn đúng zone của tên miền. Quyền cần có: **Zone · DNS · Edit** và **Zone · Zone · Read**.
4. Tạo token, sao chép và dán vào ô **API token** của panel, rồi nhấn **Thêm bản ghi**.

Token chỉ dùng cho lần này và **không được lưu** trên máy chủ. Dùng xong nên xoá token trong Cloudflare.

## Kết quả từng bản ghi

- **Đã thêm**
- **Đã có sẵn**: giữ nguyên.
- **Khác với bản ghi đang có**: có bản ghi khác đứng ở chỗ này; panel không ghi đè hay xoá. Kiểm tra và sửa tay trong Cloudflare nếu muốn đổi.
- **Lỗi**

Nếu tên máy chủ thư chưa có bản ghi A và máy có IP công khai, panel thêm cả bản ghi A **không qua proxy** của Cloudflare, vì thư không đi qua proxy.

## Lỗi thường gặp

| Thông báo | Cách xử lý |
|---|---|
| Cloudflare không chấp nhận token | Kiểm tra lại token đã sao chép đủ |
| Token không đủ quyền | Cần Zone · DNS · Edit và Zone · Zone · Read |
| Không thấy zone nào của tên miền | Chọn đúng zone khi tạo token |
| Cloudflare giới hạn số yêu cầu | Thử lại sau một phút |
