---
title: Sao lưu
description: Sao lưu tự động hằng đêm, sao lưu ngay, khôi phục và đồng bộ lên Google Drive.
---

Tab **Sao lưu** quản lý bản sao lưu tệp và cơ sở dữ liệu của website.

## Sao lưu tự động

Mỗi đêm khoảng 03:30, mọi website được sao lưu và giữ **7 bản mới nhất**. Các bản nằm ngay trên máy chủ này (`/var/backups/mpn`), nên **không bảo vệ được khi mất máy chủ**. Hãy sao chép chúng ra nơi khác, hoặc bật đồng bộ Google Drive bên dưới.

## Danh sách bản sao lưu

Mỗi dòng gồm **Thời điểm**, **Trạng thái** (Hoàn tất / Dở dang / Không đọc được), **Nội dung** (Tệp, CSDL) và **Dung lượng**.

## Sao lưu ngay

Nhấn **Sao lưu** trong mục **Sao lưu ngay** để tạo một bản thủ công, ví dụ trước khi cập nhật WordPress.

## Khôi phục

Nhấn **Khôi phục** ở bản cần dùng, chọn khôi phục tệp, cơ sở dữ liệu hoặc cả hai.

:::caution
Khi khôi phục, các tệp và bảng hiện có cùng tên sẽ bị ghi đè bằng nội dung trong bản sao lưu. Tệp và bảng tạo sau thời điểm sao lưu vẫn còn. Nếu trạng thái hiện tại quan trọng, hãy sao lưu mới trước.
:::

## Xoá các bản cũ

Mục **Xoá các bản cũ** giữ lại số bản mới nhất bạn chọn và xoá phần còn lại. Cần gõ tên website để xác nhận.

## Đồng bộ lên Google Drive

Sau mỗi lần sao lưu hằng đêm, bản mới được chép lên Google Drive của bạn, nên bản sao lưu vẫn còn khi máy chủ hỏng.

1. Tạo trong Google Cloud Console: bật Google Drive API, cấu hình màn hình đồng ý OAuth, rồi tạo **OAuth client ID** loại **TVs and Limited Input devices**.
2. Nhập **Client ID** và **Client secret**, nhấn **Kết nối Google Drive**.
3. Mở địa chỉ hiển thị, đăng nhập Google và nhập mã. Quay lại nhấn **Tôi đã cho phép**.
4. Với từng website, nhấn **Bật đồng bộ**. Có thể nhấn **Đồng bộ ngay** để chạy nền một lần.

Panel chỉ xin quyền `drive.file`, tức chỉ thấy các tệp do chính nó tạo, trong thư mục `mpn-backups`. Kết nối dùng chung cho mọi website, mỗi website bật hoặc tắt riêng. Trên Drive giữ 7 bản mới nhất, bản cũ hơn tự bị xoá.

:::note
Bản sao lưu gồm cả cơ sở dữ liệu và tệp của website, nên chỉ đồng bộ lên tài khoản Google mà bạn tin cậy.
:::

**Ngắt kết nối Google Drive** làm panel quên kết nối và thu hồi quyền ở Google. Các tệp đã có trên Drive vẫn còn. Việc này áp dụng cho mọi website.
