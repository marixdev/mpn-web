---
title: Dịch vụ nền
description: Giữ chương trình chạy lâu dài của website, như bộ xử lý hàng đợi hoặc bộ lập lịch, luôn chạy bằng systemd dưới tài khoản riêng của website.
---

:::note
Dịch vụ nền systemd, vhost tùy chỉnh thô và hướng dẫn log systemd áp dụng cho Debian/Ubuntu và EL, không áp dụng cho Alpine. Trên Alpine dùng log website hiện có. Chỉnh sửa vhost thô trên hệ hỗ trợ chỉ dành cho quản trị viên toàn cục.
:::

![Tab Dịch vụ nền](../../../../assets/screenshots/vi/site-background.png)

Tab **Dịch vụ nền** thêm các chương trình mà systemd giữ cho luôn chạy, ví dụ bộ xử lý hàng đợi (`php artisan queue:work`), bộ lập lịch hoặc một máy chủ Node.js nhỏ. Việc chạy theo lịch rồi dừng thì dùng [Cron](/vi/websites/cron/).

Chương trình chạy bằng tài khoản của website, không có quyền root. Nếu nó dừng, systemd tự khởi động lại.

## Thêm dịch vụ

1. Nhập **Tên** cho dịch vụ.
2. Đặt **Giới hạn bộ nhớ**: `0` là mặc định của máy chủ này (xem [Phần bộ nhớ](#phần-bộ-nhớ)), hoặc từ 32 đến 4096 MB.
3. Nhập **Tham số**. Tham số đầu tiên là tệp chương trình, tính từ thư mục của website. Panel thêm trình thông dịch phía trước: PHP, Node.js hoặc python của website. Ví dụ với website Laravel, `artisan queue:work --tries=3` sẽ chạy `php artisan queue:work --tries=3`.
4. Để nguyên ô **Chạy ngay và giữ cho nó luôn chạy** nếu muốn chạy luôn.
5. Nhấn **Thêm**.

Dùng dấu nháy cho tham số có dấu cách. Không được dùng các ký tự shell như `` ; | & $ ` ( ) { } < > ``, vì tham số được chuyển thẳng cho chương trình, không qua shell.

Người dùng có vai trò **Quản lý** hoặc **Toàn quyền** trên website được thêm và sửa dịch vụ nền của nó. Xem [Người dùng](/vi/users/).

## Phần bộ nhớ

Tất cả dịch vụ nền của mọi website dùng chung một nhóm systemd, `mpn-bg.slice`. Mặc định, tổng bộ nhớ của nhóm bị giới hạn ở 40% RAM máy chủ. Đây là một giới hạn chung cho cả máy chủ, không phải 40% cho từng website hay từng dịch vụ.

**MariaDB/MySQL, PHP-FPM, nginx, panel và tiến trình web chính của website Node.js/Python nằm ngoài nhóm này.** 40% là trần sử dụng, không phải lượng RAM được cấp sẵn. 60% còn lại không được đặt trước hoặc bảo đảm dành cho các dịch vụ khác. VPS 1 GB vẫn có thể hết RAM nếu tổng nhu cầu của các tiến trình vượt khả năng máy chủ.

Dịch vụ có **Giới hạn bộ nhớ** bằng `0` dùng mức mặc định: một phần tư giới hạn chung, tối thiểu 32 MB. Tab ghi mức này là "(mặc định)". Giới hạn riêng không cho phép dịch vụ vượt qua trần chung của nhóm. Trước khi chạm trần cứng, `MemoryHigh` gây áp lực thu hồi bộ nhớ; nếu không thu hồi đủ tại trần cứng, kernel có thể kết thúc tiến trình trong nhóm. systemd có thể khởi động lại theo chính sách của dịch vụ.

Cấu hình buffer và số kết nối database, chế độ chạy theo yêu cầu của PHP-FPM và số worker tối đa được điều chỉnh riêng. Những thiết lập đó không phải trần RAM tổng của database và PHP. Thông báo Telegram giúp phát hiện sự cố, không thực thi giới hạn bộ nhớ hay ngăn máy chủ hết RAM.

### Xem và thay đổi giới hạn

Qua SSH, bằng root, xem tỷ lệ hiện tại:

```sh
mpn bg limit
```

Ví dụ, hạ giới hạn chung xuống 20% RAM máy chủ:

```sh
mpn bg limit -percent 20 -apply
```

Giá trị hợp lệ là 10–90%. Ví dụ này không phải mức khuyến nghị đã được kiểm chứng cho mọi VPS 1 GB. Chọn giới hạn dựa trên nhu cầu bộ nhớ của hệ điều hành, website, database và các dịch vụ khác khi chạy tải đại diện; giới hạn thấp hơn có thể khiến worker cần nhiều RAM bị dừng.

### Cập nhật dịch vụ đã có

Sau khi cập nhật lên 1.2.6, ghi lại các dịch vụ do phiên bản cũ tạo để chúng tham gia nhóm và nhận giới hạn tương ứng:

```sh
mpn bg sync -all -apply
```

Không có `-apply`, lệnh chỉ in kế hoạch và không thay đổi gì. Dịch vụ có giới hạn RAM riêng vẫn giữ thiết lập đó, đồng thời chịu giới hạn chung của nhóm.

Từ bản 1.2.7, Redis và Memcached riêng của website cũng nằm trong nhóm này, dùng chung hạn mức tổng. PostgreSQL, cũng như MariaDB/MySQL và PHP-FPM, vẫn nằm ngoài nhóm.
