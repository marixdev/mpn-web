---
title: Nhật ký
description: Xem và tìm kiếm nhật ký truy cập, lỗi và ứng dụng của website.
---

:::note
Dịch vụ nền systemd, vhost tùy chỉnh thô và hướng dẫn log systemd áp dụng cho Debian/Ubuntu và EL, không áp dụng cho Alpine. Trên Alpine dùng log website hiện có. Chỉnh sửa vhost thô trên hệ hỗ trợ chỉ dành cho quản trị viên toàn cục.
:::

Tab **Nhật ký** hiển thị những dòng cuối cùng của nhật ký website, dòng mới nhất nằm cuối. Tab chỉ đọc, không sửa hay xoá được gì.

## Các loại nhật ký

Chọn loại ở góc trên bên phải:

- **Truy cập**: ghi từng yêu cầu gửi đến website.
- **Lỗi**: lỗi của nginx.
- **Ứng dụng**: chỉ có với website Node.js và Python, lấy từ dịch vụ systemd của website.

## Tìm kiếm và số dòng

- Ô **Tìm kiếm** lọc các dòng chứa chuỗi bạn nhập (tối đa 100 ký tự).
- Ô **Số dòng** chọn số dòng cuối cần hiển thị.
- Nhấn **Hiển thị** để áp dụng.

Phía trên khung nhật ký có đường dẫn tệp, dung lượng, số dòng khớp và nhãn **Đã cắt bớt** nếu kết quả quá dài. Nếu tệp chưa tồn tại, panel báo rõ đường dẫn đang tìm.

## Xoay vòng

Nhật ký cũ được xoay vòng hằng ngày và giữ 14 bản.

:::tip
Khi website trả lỗi 500 hoặc 502, mở nhật ký **Lỗi** trước, sau đó là **Ứng dụng** (với Node.js, Python) để thấy nguyên nhân.
:::
