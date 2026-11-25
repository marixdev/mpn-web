---
title: Nhật ký hoạt động
description: Xem ai đã làm gì trong panel, từ địa chỉ IP nào và kết quả ra sao.
---

![Trang Nhật ký hoạt động](../../../../assets/screenshots/vi/activity.png)

Trang **Nhật ký** ghi lại những gì đã làm qua panel: đăng nhập, tạo hoặc xóa website, sửa tệp, cơ sở dữ liệu, SSL, sao lưu, tường lửa và bảo mật. Mỗi dòng có thời gian, địa chỉ IP, website và kết quả thành công hay thất bại. Dòng mới nhất ở trên cùng.

Mỗi website cũng có tab **Nhật ký** chỉ gồm các dòng của website đó.

## Lọc

- **Website**, **Loại** và **Địa chỉ IP** thu hẹp danh sách.
- **Từ** và **Đến** chọn khoảng ngày.
- **Xuất CSV** tải về tối đa 1000 dòng mới nhất khớp với bộ lọc.

Dòng có nhãn **Quan trọng** là thay đổi khó hoàn tác, ví dụ xóa website hoặc cơ sở dữ liệu, đổi mật khẩu, tắt tường lửa, gỡ dịch vụ. Khi bật [cảnh báo Telegram](/vi/notify/), các dòng này cũng được gửi lên Telegram.

## Những gì được ghi

- Nhật ký giữ trong **90 ngày**.
- Mật khẩu, khóa, chứng chỉ, nội dung tệp và những gì gõ trong terminal **không bao giờ** được ghi. Với terminal, chỉ ghi việc mở phiên.
- Chỉ tiến trình root của panel ghi nhật ký, nên không ai sửa hoặc xóa được qua panel.
- Việc panel tự làm, như sao lưu hằng đêm, có địa chỉ IP là **system**.
