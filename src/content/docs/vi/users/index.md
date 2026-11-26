---
title: Người dùng
description: Tạo tài khoản panel cho người khác và chọn website mà mỗi người được xem, quản lý hoặc toàn quyền.
---

![Trang Người dùng](../../../../assets/screenshots/vi/users.png)

Trang **Người dùng** tạo tài khoản để người khác đăng nhập vào panel. Mỗi người chỉ thấy các website được cấp, và trên mỗi website chỉ làm được những gì vai trò cho phép. Tài khoản quản trị tạo ở bước [thiết lập lần đầu](/vi/setup/) không nằm trong danh sách này và luôn có toàn quyền.

## Vai trò

Mỗi website cấp cho người dùng có một trong ba vai trò. Vai trò sau gồm mọi quyền của vai trò trước.

| Vai trò | Người dùng làm được gì trên website đó |
|---|---|
| **Xem** | Xem trang, tệp, bản sao lưu, log và hoạt động của website. Không thay đổi được gì. |
| **Quản lý** | Thêm quyền sửa tệp, cơ sở dữ liệu, cron, [dịch vụ nền](/vi/websites/background/), WordPress và email. |
| **Toàn quyền** | Thêm quyền sửa SSL, vHost, SSH, mở terminal và khôi phục bản sao lưu. |

Các trang của cả máy chủ như Tường lửa, Dịch vụ, Bảo mật, Người dùng và Cập nhật chỉ dành cho quản trị viên.

## Thêm người dùng

1. Mở **Thêm người dùng**.
2. Nhập **Tên người dùng**: chữ thường, số, `-` và `_`, bắt đầu bằng một chữ cái.
3. Nhập **Mật khẩu** hai lần, ít nhất 12 ký tự.
4. Nhấn **Thêm người dùng**.

Nhãn ở góc trên bên phải cho biết số người dùng hiện có và số tối đa.

## Sửa người dùng

Nhấn **Cài đặt** ở dòng của người dùng.

- **Website và vai trò**: chọn **Không có quyền**, **Xem**, **Quản lý** hoặc **Toàn quyền** cho từng website, rồi nhấn **Lưu website**.
- **Đăng nhập**: **Đặt mật khẩu mới** đổi mật khẩu của người dùng.
- **Quyền truy cập**: **Tắt** chặn đăng nhập nhưng giữ tài khoản. **Cho phép mở trình quản lý cơ sở dữ liệu** cho người dùng mở trình quản lý cơ sở dữ liệu của website mình. Tắt quyền này sẽ đăng xuất các phiên panel của người dùng. Cửa sổ trình quản lý đang mở vẫn chạy cho đến khi tài khoản cơ sở dữ liệu tạm hết hạn, sau 30 phút kể từ lúc mở.
- **Xóa người dùng**: nhập tên người dùng để xác nhận, rồi nhấn **Xóa người dùng**.

Việc mỗi người làm được ghi trong [nhật ký hoạt động](/vi/activity/) dưới tên của họ.
