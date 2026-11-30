---
title: Dịch vụ nền
description: Giữ chương trình chạy lâu dài của website, như bộ xử lý hàng đợi hoặc bộ lập lịch, luôn chạy bằng systemd dưới tài khoản riêng của website.
---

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

Mọi dịch vụ nền của mọi website cộng lại dùng tối đa 40% bộ nhớ máy chủ, để cơ sở dữ liệu và các website còn phần còn lại. Dịch vụ không có giới hạn riêng được một phần tư của phần này (tab ghi là "(mặc định)"), và không bao giờ dưới 32 MB. Khi các dịch vụ cộng lại chạm phần này, systemd làm chậm chúng trước và dừng những dịch vụ vượt quá.

Qua SSH, bằng root: `mpn bg limit` cho biết phần này, `mpn bg limit -percent 30 -apply` đổi nó (từ 10 đến 90). Sau khi cập nhật lên 1.2.6, chạy `mpn bg sync -all` một lần để các dịch vụ do bản cũ ghi nhận mặc định.
