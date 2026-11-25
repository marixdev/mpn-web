---
title: Cron
description: "Đặt lịch chạy lệnh định kỳ cho website bằng cron, chạy dưới tài khoản Linux riêng của website đó."
---

Tab **Cron** quản lý các công việc định kỳ của website. Mỗi công việc chạy bằng chính tài khoản hệ thống của website, nên không đụng được vào tệp của website khác.

## Danh sách công việc

Bảng liệt kê từng công việc với bốn cột:

- **Chạy**: lịch ở dạng dễ đọc, kèm biểu thức cron gốc nếu khác.
- **Lệnh**: lệnh sẽ chạy.
- **Trạng thái**: Bật hoặc Tắt.
- **Thao tác**: **Tạm dừng** / **Tiếp tục** và **Xoá**.

Tạm dừng giữ lại công việc nhưng không chạy, tiện khi cần tắt tạm thời.

## Thêm công việc

1. Ở ô **Chạy**, chọn một lịch có sẵn (mặc định là 3 giờ sáng mỗi ngày).
2. Nếu cần lịch riêng, điền ô **Hoặc lịch tự viết** gồm năm trường cách nhau bằng dấu cách: `phút giờ ngày tháng thứ`, ví dụ `*/10 8-18 * * 1-5`. Khi ô này có nội dung, nó được dùng thay cho lựa chọn bên trái.
3. Nhập **Lệnh**, rồi nhấn **Thêm**.

Mỗi website có số công việc tối đa, hiển thị cạnh nút Thêm.

## Lưu ý khi viết lệnh

- Lệnh chạy bằng `/bin/sh`, thư mục làm việc là thư mục chính của website.
- Dùng đường dẫn đầy đủ, ví dụ `php8.4 /home/<tên-website>/htdocs/cron.php`.
- Kết quả bị bỏ đi. Muốn giữ lại, thêm `>> ~/cron.log 2>&1` ở cuối lệnh.

:::tip
Với WordPress, nên tắt `WP_CRON` mặc định và gọi `wp-cron.php` từ đây theo lịch cố định, để tác vụ không phụ thuộc vào lượt truy cập.
:::
