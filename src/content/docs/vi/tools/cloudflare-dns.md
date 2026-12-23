---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.4.0
---

![Cloudflare DNS](../../../../assets/screenshots/vi/cloudflare-dns.webp)

Dùng [Local DNS](/vi/tools/local-dns/) nếu muốn phục vụ zone từ máy chủ BIND9 của bạn.

## API token

Đăng nhập quản trị viên và mở **DNS → Cloudflare** từ menu chính. Tạo API token người dùng tại Cloudflare với quyền Zone Read và DNS Edit, chỉ giới hạn ở các zone cần quản lý. Dán token vào API token rồi kết nối. Giữ bí mật token.

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

Chọn zone rồi mở. Thêm hoặc sửa bản ghi A, AAAA, CNAME, MX, TXT, NS với tên, giá trị và TTL (1 là Auto); MX cần thêm độ ưu tiên. Proxy chỉ dành cho A, AAAA, CNAME. Dùng DNS only cho bản ghi máy chủ thư. Kiểm tra trước khi lưu hoặc xác nhận xóa. Làm mới để tải lại bản ghi; ngắt kết nối để bỏ liên kết với panel.
