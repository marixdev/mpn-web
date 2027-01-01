---
title: SSH/SFTP
description: Bật đăng nhập SSH/SFTP, đặt lại mật khẩu và khoá của bảng điều khiển.
---

:::note
Trên Alpine, cấu hình đầy đủ (từ 512 MiB RAM danh định) hỗ trợ trình quản lý WordPress và cài ứng dụng PHP một lần nhấp trên Nginx hoặc Apache Hybrid, dùng PHP gốc hoặc biên dịch từ nguồn theo yêu cầu tối thiểu của từng ứng dụng (WordPress ≥7.4; Laravel/Yii ≥8.2; CodeIgniter/CakePHP ≥8.2; phpBB ≥7.2). PHP 8.1/8.2 dùng mô-đun intl đã xác minh khi cần. Khuyến nghị 1 GiB RAM cho ứng dụng Composer. PHP cũ chỉ dành cho tương thích; trình cài không bỏ qua kiểm tra bảo mật dependency. SSH/SFTP bật riêng theo website.
:::

SSH/SFTP là một thẻ trong tab [Tổng quan](/vi/websites/overview-tab/), không phải tab riêng. Địa chỉ cũ `/sites/<tên>/ssh` vẫn dùng được và chuyển về Tổng quan.

Dùng để tải tệp lên và quản lý website bằng dòng lệnh hoặc phần mềm SFTP.

## Thông tin kết nối

Thẻ hiển thị **Máy chủ**, **Cổng**, **Tài khoản** và **Trạng thái** (Đang bật / Đang tắt). Nhấn vào từng ô để sao chép giá trị.

## Bật đăng nhập

Nhấn **Bật đăng nhập**. Panel tạo mật khẩu ngẫu nhiên và hiện **một lần duy nhất** trên trang kết quả. Panel không lưu mật khẩu ở đâu, hãy sao chép ngay.

## Đặt lại mật khẩu

**Đặt lại mật khẩu** làm mật khẩu cũ ngừng dùng được ngay. Phần mềm SFTP hoặc người đang dùng tài khoản phải nhập mật khẩu mới, và mật khẩu mới cũng chỉ hiện một lần.

## Tắt đăng nhập

**Tắt đăng nhập** khoá mật khẩu: tài khoản không vào được bằng SSH hay SFTP nữa. Website vẫn chạy bình thường. Bật lại sẽ tạo mật khẩu mới.

Khi đăng nhập đang tắt, [Terminal](/vi/websites/terminal/) và trình quản lý tệp của bảng điều khiển cũng không dùng được.

## Khoá của bảng điều khiển

Terminal và trình quản lý tệp đăng nhập bằng một khoá riêng nên không cần mật khẩu ở trên. Trạng thái khoá có ba dạng:

- **Đăng nhập được**: bình thường.
- **Không đăng nhập được, hãy khôi phục**: nhấn **Khôi phục khoá** để panel cài lại khoá.
- **Chưa kiểm tra**.
