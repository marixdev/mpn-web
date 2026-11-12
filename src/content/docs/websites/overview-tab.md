---
title: Tab Tổng quan
description: Trạng thái, cấu hình PHP/Node.js/Python và các tuỳ chọn của website.
---

Mở một website từ trang [Website](/websites/) để vào tab **Tổng quan** — tab mặc định của trang chi tiết website.

## Thông tin trạng thái

- **Trạng thái**: Đang chạy / Đã dừng (với Node.js, Python — PHP và static luôn "chạy" vì chạy qua nginx/PHP-FPM dùng chung).
- **Dung lượng đĩa**: tổng dung lượng thư mục home của website. Với thư mục rất lớn, panel chỉ báo "quá lớn để đo nhanh" để tránh treo trang.
- **Chứng chỉ SSL**: còn bao nhiêu ngày, hoặc "Chưa có chứng chỉ".
- **Bản sao lưu gần nhất**: thời điểm sao lưu thành công gần nhất.

## Cấu hình theo loại website

### PHP

- **Phiên bản PHP**: đổi nhanh giữa các phiên bản đã cài.
- **Cài đặt thường dùng**: `memory_limit`, `max_execution_time`, `upload_max_filesize`... — chỉ các giá trị này được phép đổi, để một website không thể vượt qua giới hạn cách ly của website khác.
- **Cài đặt khác**: các tuỳ chọn php.ini ít dùng hơn, ẩn mặc định.

### Node.js

- **Phiên bản Node.js**
- **Tệp khởi động**: đường dẫn tương đối từ thư mục gốc, ví dụ `server.js` hoặc `dist/index.js`.
- **Cổng ứng dụng**: nginx chuyển tiếp request tới cổng này; ứng dụng phải lắng nghe đúng cổng (qua biến môi trường `PORT`).
- **RAM tối đa**: ứng dụng vượt ngưỡng này bị dừng và tự khởi động lại.

### Python

- **Phiên bản Python**
- **Tệp khởi động**: đường dẫn hoặc `-m tên_module`. Chạy trong virtualenv riêng (`~/venv`) của website.

### Reverse proxy

- **Địa chỉ đích**: địa chỉ HTTP/HTTPS nginx chuyển tiếp request tới.

## Thư mục gốc

Mặc định là `htdocs`. Có thể đổi sang thư mục con, ví dụ `public` cho Laravel. Panel tự tạo thư mục nếu chưa tồn tại.

## Áp dụng thay đổi

Nhấn **Lưu cài đặt** để panel dựng lại và kiểm tra cấu hình trước khi tải. Nếu kiểm tra thất bại (ví dụ `nginx -t` báo lỗi), panel **giữ nguyên cấu hình đang chạy** và báo lỗi chi tiết — website không bị gián đoạn.

## Xoá website

Mục **Xoá website** ở cuối tab, có xác nhận bằng cách gõ lại tên website. Theo mặc định chỉ xoá cấu hình và gỡ khỏi panel; tick thêm ô "Đồng thời xoá tài khoản hệ thống, thư mục home và toàn bộ tệp" nếu muốn xoá sạch.
