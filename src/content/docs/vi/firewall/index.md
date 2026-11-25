---
title: Tường lửa
description: Kiểm soát kết nối đến máy chủ và chặn địa chỉ IP hoặc dải mạng.
---

![Trang Tường lửa](../../../../assets/screenshots/vi/firewall.png)

Trang **Tường lửa** chặn mọi kết nối vào máy chủ trừ những gì bạn cho phép. Panel dùng nftables.

## Luôn mở

Cổng **SSH** và cổng **panel** (cùng phpMyAdmin) luôn mở và không xoá được, để bạn không tự khoá mình. Chúng được đọc từ sshd và nginx mỗi lần nạp luật, nên cổng SSH khác 22 do nhà cung cấp đặt sẵn cũng được mở ngay từ đầu.

## Cổng dịch vụ

Thẻ **Cổng dịch vụ** chuyển SSH, panel, phpMyAdmin hoặc webmail sang cổng khác. Nhập cổng mới cạnh dịch vụ rồi bấm **Đổi**. Luật tường lửa và jail fail2ban tự cập nhật theo.

SSH và panel đổi qua hai bước để cổng sai không khoá bạn ra ngoài:

1. Cổng mới mở cạnh cổng cũ. Cả hai đều dùng được.
2. Kiểm tra cổng mới. Với SSH, mở một phiên SSH mới ở cổng đó; các phiên đang mở vẫn giữ nguyên. Với panel, bấm **Mở panel ở cổng …**.
3. Đóng cổng cũ: bấm **Vào được, đóng …** cho SSH, hoặc **Đóng cổng …** trên trang panel mở ở cổng mới. **Hủy, giữ cổng cũ** để quay lại.

Nếu không làm gì trong 10 phút, hệ thống tự trả về cổng cũ.

phpMyAdmin và webmail đổi trong một bước. Đổi cổng panel không làm đổi cổng của hai dịch vụ này. Cổng webmail đặt khi webmail đang tắt sẽ được dùng khi bật lên. Khi truy cập qua tên miền của panel (`/pma/`, `/webmail/`) thì cổng không ảnh hưởng.

| Dịch vụ | Cổng cho phép |
|---|---|
| SSH | 1 đến 65535 |
| Panel, phpMyAdmin, webmail | 1024 đến 65535 |

Panel từ chối cổng đang dùng cho website (80, 443), mail, MySQL, PHP-FPM, dịch vụ khác, website Node.js hoặc Python, hay bất kỳ chương trình nào khác.

:::caution
Nếu nhà cung cấp có tường lửa riêng (security group, cloud firewall), hãy mở cổng mới ở đó trước khi đổi. Panel không đổi được tường lửa đó.
:::

Có thể làm tương tự qua SSH, hữu ích khi không vào được panel:

```sh
mpn port status
mpn port set -service ssh -port 2222 -apply
mpn port finish -service ssh -apply     # hoặc: mpn port cancel -service ssh -apply
```

Cổng SSH được ghi vào `/etc/ssh/sshd_config.d/00-mpn-port.conf`. Các dòng `Port` ở tệp khác được chuyển thành chú thích, tệp gốc được giữ ở `/var/backups/mpn-ssh-port`. Nếu `sshd -t` không chấp nhận kết quả, mọi tệp được đặt lại như cũ. Nếu dòng `ListenAddress` ghi kèm cổng riêng, panel không đổi cấu hình đó; hãy sửa bằng tay.

## Bật tường lửa

Nhấn **Bật tường lửa**. Lần đầu, panel cài nftables nếu chưa có và mở sẵn cổng 80, 443 (website), cùng cổng SSH và panel. Máy vẫn truy cập ra ngoài bình thường.

**Tắt tường lửa** giữ lại các luật, chỉ ngừng áp dụng. Nếu máy đang chạy ufw, hãy tắt nó trước, vì hai tường lửa chạy cùng nhau làm luật khó đoán. Trên AlmaLinux, Rocky Linux và CentOS Stream, bộ cài đã tự tắt firewalld.

## Thêm luật

| Trường | Ý nghĩa |
|---|---|
| **Hành động** | Cho phép hoặc Chặn |
| **Giao thức** | TCP, UDP hoặc cả hai |
| **Cổng** | Một cổng (`443`), một dải (`8000-8100`), hoặc để trống cho mọi cổng |
| **Từ địa chỉ** | Một IP (`203.0.113.7`) hoặc một mạng (`203.0.113.0/24`); để trống cho mọi địa chỉ |
| **Ghi chú** | Tuỳ chọn |

Có giới hạn số luật tối đa, hiển thị cạnh nút thêm.

## Chặn một địa chỉ

Mục **Chặn một địa chỉ** chặn một IP hoặc một mạng khỏi toàn bộ máy chủ, ví dụ một địa chỉ đang dò mật khẩu.

:::note
Trang hiển thị địa chỉ IP hiện tại của bạn. Luật nào chặn địa chỉ này khỏi SSH hoặc panel sẽ bị từ chối.
:::
