---
title: Tab Tổng quan
description: Trạng thái, cấu hình PHP/Node.js/Python/Go và các tuỳ chọn của website.
---

Mở một website từ trang [Website](/vi/websites/) để vào tab **Tổng quan** — tab mặc định của trang chi tiết website.

## Đổi loại website

Từ Mini Panel 1.3.9, quản trị viên có thể chuyển website hiện có giữa **PHP**, **Node.js**, **Python**, **Go / binary Linux**, **Static** và **Reverse proxy**.

1. Mở **Website → website cần đổi → Tổng quan**, rồi tìm mục **Đổi loại website**.
2. Chọn loại mới và nhấn **Cấu hình**. Điền thông số phù hợp, ví dụ phiên bản runtime và tệp khởi chạy hoặc địa chỉ máy chủ đích HTTP(S).
3. Nhấn **Đổi loại website** để áp dụng.

Cài runtime cần thiết và chuẩn bị tệp ứng dụng trước. Nếu đã chỉnh cấu hình Nginx thủ công, hãy lưu một bản sao và khôi phục cấu hình do panel tạo trước khi đổi loại.

Website giữ nguyên tên miền, TLS, tài khoản hệ thống, tệp, cơ sở dữ liệu và bản sao lưu. Panel kiểm tra ứng dụng Node.js, Python hoặc Go có trả lời HTTP trước khi chuyển Nginx. Nếu chuyển đổi lỗi, panel thử khôi phục cấu hình trước đó. Khi chuyển khỏi Static, tính năng tự động triển khai tạm dừng. Bạn có thể bật lại từ tab **Triển khai** sau khi chuyển về Static.

## Thông tin trạng thái

- **Trạng thái**: Đang chạy / Đã dừng (với Node.js, Python và Go — PHP và static luôn "chạy" vì chạy qua nginx/PHP-FPM dùng chung).
- **Dung lượng đĩa**: tổng dung lượng thư mục home của website. Với thư mục rất lớn, panel chỉ báo "quá lớn để đo nhanh" để tránh treo trang.
- **Chứng chỉ SSL**: còn bao nhiêu ngày, hoặc "Chưa có chứng chỉ".
- **Bản sao lưu gần nhất**: thời điểm sao lưu thành công gần nhất.

## Cấu hình theo loại website

### PHP

- **Phiên bản PHP**: đổi nhanh giữa các phiên bản đã cài.
- **Cài đặt thường dùng**: `memory_limit`, `max_execution_time`, `upload_max_filesize`... — panel chỉ cho phép thay đổi các thiết lập PHP được hỗ trợ.
- **Cài đặt khác**: các tuỳ chọn php.ini ít dùng hơn, ẩn mặc định.

### Node.js

- **Phiên bản Node.js**
- **Tệp khởi động**: đường dẫn tương đối từ thư mục gốc, ví dụ `server.js` hoặc `dist/index.js`.
- **Cổng ứng dụng**: để trống thì ứng dụng nghe trên socket Unix `/run/mpn-app/<website>/app.sock` mà chỉ Nginx kết nối được (mặc định cho website mới từ 1.2.0). Đường dẫn nằm trong biến `SOCKET`, và `PORT` cũng mang đúng đường dẫn đó, nên `server.listen(process.env.PORT)` của Node.js vẫn chạy. Nhập một số cổng thì ứng dụng nghe `127.0.0.1` tại cổng `PORT`. Trên AlmaLinux, Rocky Linux và CentOS Stream, ứng dụng luôn dùng cổng.
- **RAM tối đa**: ứng dụng vượt ngưỡng này bị dừng và tự khởi động lại.

### Python

- **Phiên bản Python**
- **Tệp khởi động**: đường dẫn hoặc `-m tên_module`. Chạy trong virtualenv riêng (`~/venv`) của website.
- **Cổng ứng dụng**: như Node.js, để trống là dùng socket Unix. Ứng dụng Python đọc đường dẫn từ biến `SOCKET`, ví dụ `gunicorn --bind unix:$SOCKET app:app`.

### Go / binary Linux

- Đường dẫn tệp thực thi tương đối với thư mục gốc, ví dụ `app`. Ứng dụng phải lắng nghe trên `127.0.0.1` tại cổng trong biến môi trường `PORT`; biến `HOST` cũng được đặt là `127.0.0.1`.
- Panel chạy tệp thực thi bằng systemd dưới tài khoản riêng của website, tại thư mục gốc, không truyền tham số dòng lệnh. Nginx chuyển tiếp HTTP đến cổng TCP tự cấp, không dùng socket Unix.
- Cổng hiện tại được hiển thị trong tab Tổng quan. Có thể đổi đường dẫn tệp thực thi và RAM tối đa; đảm bảo tài khoản website có quyền chạy tệp mới.

### Reverse proxy

- **Địa chỉ đích**: địa chỉ HTTP/HTTPS Nginx chuyển tiếp request tới.

## Thư mục gốc

Mặc định là `htdocs`. Có thể đổi sang thư mục con, ví dụ `public` cho Laravel. Panel tự tạo thư mục nếu chưa tồn tại.

## Áp dụng thay đổi

Nhấn **Lưu cài đặt** để panel dựng lại và kiểm tra cấu hình trước khi tải. Nếu kiểm tra thất bại (ví dụ `nginx -t` báo lỗi), panel **giữ nguyên cấu hình đang chạy** và báo lỗi chi tiết — website không bị gián đoạn.

## Xoá website

Mục **Xoá website** ở cuối tab, có xác nhận bằng cách gõ lại tên website. Theo mặc định chỉ xoá cấu hình và gỡ khỏi panel; tick thêm ô "Đồng thời xoá tài khoản hệ thống, thư mục home và toàn bộ tệp" nếu muốn xoá sạch.

## Redis và Memcached riêng cho từng website

Từ bản 1.2.7, cài **Redis** hoặc **Memcached** tại trang **Dịch vụ**, sau đó mở tab **Tổng quan** của website để bật bộ nhớ đệm cần dùng. Chọn dung lượng từ **16 đến 2048 MB**; biểu mẫu mặc định **64 MB**. Panel hiển thị đường dẫn socket để khai báo trong ứng dụng. Bạn vẫn cần cấu hình ứng dụng hoặc plugin kết nối tới socket đó; bật bộ nhớ đệm không tự thiết lập cache cho mã nguồn.

Mỗi website có tiến trình riêng chạy bằng tài khoản hệ thống của website, dùng Unix socket riêng. Đây không phải một bộ nhớ đệm chung mở cổng TCP công khai.

Tiến trình cache nằm trong cùng `mpn-bg.slice` với các dịch vụ nền của website, nên RAM được tính vào hạn mức chung (mặc định 40% RAM máy chủ), không phải một khoản RAM được cộng thêm. MariaDB/MySQL, PostgreSQL và PHP-FPM vẫn nằm ngoài nhóm này. Xem [Dịch vụ nền](/vi/websites/background/) trước khi phân bổ cache trên VPS nhỏ.

Tắt bộ nhớ đệm tại chính tab Tổng quan khi website không còn cần dùng.

## WHOIS và hạn tên miền

Nhấn **WHOIS** cạnh **Mở website** để xem thông tin đăng ký do registry cung cấp. Khi có ngày hết hạn, Mini Panel hiện số ngày còn lại cạnh tên miền và ghim cảnh báo từ 30 ngày trở xuống. Bật nhóm cảnh báo **Website** trong [Telegram](/vi/notify/) để nhận nhắc ở các mốc 30, 7, 1 ngày và khi hết hạn.

## Khả năng tương thích ionCube (1.5.0)

Mini Panel 1.5.0 hiển thị khả năng sử dụng ionCube khi chọn PHP và tại Tổng quan website → PHP Extensions. Loader được cài sẵn nếu có và chỉ có thể bật khi vượt qua kiểm tra tương thích; không bảo đảm mọi bản PHP đã vá hoặc mọi hệ thống. Bảng dưới đây ghi nhận kết quả kiểm thử ứng viên phát hành, không phải cam kết hỗ trợ của nhà cung cấp. Giữ SELinux ở chế độ enforcing. Alpine vẫn là thử nghiệm.

Vẫn có thể dùng PHP mà không cần ionCube. Hãy chọn phiên bản tương thích nếu ứng dụng yêu cầu. Loader tương thích chưa có hoặc không vượt qua kiểm tra runtime.

| Hệ điều hành | Kiến trúc | Đã xác minh (PHP) | Có điều kiện / chờ xác minh (PHP) | Không hỗ trợ (PHP) |
| --- | --- | --- | --- | --- |
| Debian 12/13; Ubuntu 22.04/24.04/26.04 | amd64 / arm64 | 5.6, 7.0–7.4, 8.1–8.2 | 8.3–8.5 | 8.0 |
| EL 9/10 (AlmaLinux, Rocky Linux, CentOS Stream) | amd64 | 5.6, 7.0–7.4, 8.1–8.2, 8.4 | 8.3, 8.5 | 8.0 |
| EL 9 | arm64 | 8.1–8.2 | 8.3–8.5 | 5.6, 7.0–7.4, 8.0 |
| EL 10 | arm64 | — | 8.1–8.5 | 5.6, 7.0–7.4, 8.0 |
| Alpine Linux (experimental) | amd64 | 7.1–7.4, 8.1–8.5 | — | 5.6, 7.0, 8.0 |
| Alpine Linux (experimental) | arm64 | — | — | 5.6, 7.0–7.4, 8.0–8.5 |

- Bộ cài không có loader tương thích PHP 8.0.
- Bộ cài không có loader tương thích Alpine ARM64 (musl).
- Bộ cài không có loader Alpine tương thích PHP 5.6 hoặc 7.0.
- Loader ARM64 cũ không tương thích SELinux enforcing trên EL9/10.

