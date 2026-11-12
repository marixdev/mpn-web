---
title: WordPress và mã nguồn
description: Cài WordPress hoặc framework PHP, quản lý plugin, giao diện và cập nhật.
---

## Cài mã nguồn

Với website PHP, khi tạo mới ([Thêm website](/websites/add/)) hoặc sau đó ở tab Tổng quan, bạn có thể chọn mã nguồn để panel tải về và cấu hình sẵn:

| Mã nguồn | Thư mục gốc | Ghi chú |
|---|---|---|
| **WordPress** | `htdocs` | Có thêm tab **WordPress** để quản lý |
| **Laravel** | `public` | Tạo sẵn `.env` và cơ sở dữ liệu |
| **CodeIgniter 4** | `public` | Tạo sẵn `.env` và cơ sở dữ liệu |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Chạy ở chế độ sản xuất |

Mỗi mã nguồn có yêu cầu phiên bản PHP tối thiểu; nếu website dùng PHP cũ hơn, panel báo và bạn đổi phiên bản ở tab Tổng quan.

- Thư mục web phải **đang trống**. Panel không ghi đè tệp của bạn.
- Mã nguồn được tải về từ nguồn chính thức và kiểm tra mã checksum.
- Với WordPress, nhập tiêu đề, tên quản trị, email và ngôn ngữ. Mật khẩu quản trị được tạo ngẫu nhiên và hiện **một lần** ở trang kết quả. Việc cài đặt mất khoảng một đến vài phút.
- Nếu cài lỗi, panel dọn phần đã tải, website vẫn còn và bạn thử lại ở tab Tổng quan.

Chọn "Trống, tôi tự đưa mã lên" nếu muốn tự tải mã bằng SFTP hoặc tab Tệp.

## Tab WordPress

Chỉ có với website cài WordPress bằng panel. Panel chạy WP-CLI bằng chính tài khoản của website, nên tệp luôn thuộc đúng chủ sở hữu. Nên [sao lưu](/websites/backups/) trước khi cập nhật.

- **Phiên bản**, địa chỉ và liên kết **Mở wp-admin**. Nếu có bản mới, nút **Cập nhật lên x.y.z**.
- **Cài plugin hoặc giao diện**: tìm trên wordpress.org rồi nhấn **Cài đặt**, hoặc nhập tên gói (slug), ví dụ `contact-form-7`. Chỉ cài từ wordpress.org.
- **Plugin** và **Giao diện** đã cài: xem phiên bản, trạng thái, và **Bật / Tắt / Cập nhật / Xoá**. Xoá gỡ luôn tệp của mục đó.
