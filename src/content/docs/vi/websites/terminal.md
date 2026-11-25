---
title: Terminal
description: Dòng lệnh ngay trong trình duyệt, đăng nhập bằng tài khoản của website.
---

Tab **Terminal** mở một phiên dòng lệnh trong trình duyệt, đăng nhập bằng chính tài khoản hệ thống của website. Phiên chỉ có quyền của tài khoản đó, không chạm được vào website khác.

Bảng điều khiển không lưu gì bạn gõ hay thấy trong terminal.

## Điều kiện

Terminal cần bật đăng nhập SSH/SFTP cho website, xem [SSH/SFTP](/vi/websites/ssh/). Nếu đang tắt, tab hiện thông báo kèm liên kết về Tổng quan để bật.

## Trạng thái phiên

- **Đang kết nối…** rồi **Đã kết nối**.
- **Phiên đã kết thúc**: bạn gõ `exit` hoặc phiên bị đóng.
- **Không kết nối được**: thường do khoá của bảng điều khiển hỏng. Mở mục SSH/SFTP trong tab Tổng quan và nhấn **Khôi phục khoá**.

Terminal và Tệp nối SSH tới chính máy chủ, ở cổng mà sshd đang nghe. Cổng khác 22 do nhà cung cấp đặt hoặc do bạn đổi ở [Tường lửa › Cổng dịch vụ](/vi/firewall/#cổng-dịch-vụ) đều được tự nhận.

Số terminal mở cùng lúc có giới hạn. Nếu báo "quá nhiều terminal", đóng bớt phiên cũ rồi thử lại.
