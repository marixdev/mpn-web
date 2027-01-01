---
title: WordPress và mã nguồn
description: Cài WordPress hoặc framework PHP, quản lý plugin, giao diện và cập nhật.
---

:::note
Trên Alpine, cấu hình đầy đủ (từ 512 MiB RAM danh định) hỗ trợ trình quản lý WordPress và cài ứng dụng PHP một lần nhấp trên Nginx hoặc Apache Hybrid, dùng PHP gốc hoặc biên dịch từ nguồn theo yêu cầu tối thiểu của từng ứng dụng (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2). PHP 8.1/8.2 dùng mô-đun intl đã xác minh khi cần. Khuyến nghị 1 GiB RAM cho ứng dụng Composer. PHP cũ chỉ dành cho tương thích; trình cài không bỏ qua kiểm tra bảo mật dependency. SSH/SFTP bật riêng theo website.
:::

## Cài mã nguồn

Với website PHP, khi tạo mới ([Thêm website](/vi/websites/add/)) hoặc sau đó ở tab Tổng quan, bạn có thể chọn mã nguồn để panel tải về và cấu hình sẵn:

| Mã nguồn | Thư mục gốc | Ghi chú |
|---|---|---|
| **WordPress** | `htdocs` | Có thêm tab **WordPress** để quản lý |
| **Laravel** | `public` | Tạo sẵn `.env` và cơ sở dữ liệu |
| **CodeIgniter 4** | `public` | Tạo sẵn `.env` và cơ sở dữ liệu |
| **CakePHP** | `webroot` | |
| **Yii 2** | `web` | Chạy ở chế độ sản xuất |
| **phpBB** | `htdocs` | Diễn đàn. Tạo sẵn cơ sở dữ liệu; bạn hoàn tất ở trình cài đặt của phpBB (xem dưới) |

Mỗi mã nguồn có yêu cầu phiên bản PHP tối thiểu; nếu website dùng PHP cũ hơn, panel báo và bạn đổi phiên bản ở tab Tổng quan.

- Thư mục web phải **đang trống**. Panel không ghi đè tệp của bạn.
- Mã nguồn được tải về từ nguồn chính thức và kiểm tra mã checksum.
- Với WordPress, nhập tiêu đề, tên quản trị, email và ngôn ngữ. Mật khẩu quản trị được tạo ngẫu nhiên và hiện **một lần** ở trang kết quả. Việc cài đặt mất khoảng một đến vài phút.
- Nếu cài lỗi, panel dọn phần đã tải, website vẫn còn và bạn thử lại ở tab Tổng quan.

Chọn "Trống, tôi tự đưa mã lên" nếu muốn tự tải mã bằng SFTP hoặc tab Tệp.

## phpBB

Panel tải phpBB 3.3.19 từ phpbb.com, kiểm SHA-256, tạo cơ sở dữ liệu và viết cấu hình nginx riêng cho phpBB: đường dẫn đẹp qua `app.php`, PATH_INFO, và chặn người xem vào các thư mục `config`, `cache`, `files`, `includes`, `store`, `vendor`.

phpBB tự cài đặt bằng trình cài của nó, nên panel dừng sớm hơn một bước so với WordPress:

1. Trang kết quả hiện tên, user và mật khẩu cơ sở dữ liệu. Hãy lưu lại.
2. Mở `http://ten-mien/install/`. Ở bước cơ sở dữ liệu chọn **MySQL with MySQLi**, máy chủ `localhost`, để trống cổng, rồi nhập tên, user và mật khẩu ở trang kết quả.
3. Làm hết các bước và tạo tài khoản quản trị.

Trong vòng một phút sau khi có tài khoản quản trị, panel gỡ đường dẫn `/install/` khỏi nginx và xóa thư mục `install`. Trước đó, tab Tổng quan có liên kết tới trình cài đặt.

## Tab WordPress

Chỉ có với website cài WordPress bằng panel. Panel chạy WP-CLI bằng chính tài khoản của website, nên tệp luôn thuộc đúng chủ sở hữu. Nên [sao lưu](/vi/websites/backups/) trước khi cập nhật.

- **Phiên bản**, địa chỉ và liên kết **Mở wp-admin**. Nếu có bản mới, nút **Cập nhật lên x.y.z**.
- **Cài plugin hoặc giao diện**: tìm trên wordpress.org rồi nhấn **Cài đặt**, hoặc nhập tên gói (slug), ví dụ `contact-form-7`. Chỉ cài từ wordpress.org.
- **Plugin** và **Giao diện** đã cài: xem phiên bản, trạng thái, và **Bật / Tắt / Cập nhật / Xoá**. Xoá gỡ luôn tệp của mục đó.
