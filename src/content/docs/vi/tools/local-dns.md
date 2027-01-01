---
title: Local DNS
description: Tạo zone DNS có thẩm quyền và ghép VPS phụ bằng DNS Agent trong Mini Panel.
---

## Hỗ trợ và giới hạn của 1.5.0

- Sao lưu bao gồm snapshot SQLite nhất quán với WAL; khôi phục được kiểm tra và không ghi đè ID SQLite đã có. Trên Alpine, DNS Agent chạy OpenRC riêng; DNS có thẩm quyền cần TCP và UDP 53.

Local DNS có từ Mini Panel **1.4.0** và mặc định tắt. Đăng nhập quản trị viên rồi vào **DNS → Local DNS** để phục vụ DNS bằng BIND9 trên VPS của bạn. Với zone vẫn dùng nameserver của Cloudflare, dùng [DNS → Cloudflare](/vi/tools/cloudflare-dns/).

## Cấu hình máy chính

**Yêu cầu hệ điều hành (từ v1.4.1):** Máy chủ DNS chính hỗ trợ Debian và Ubuntu (APT) cũng như AlmaLinux, Rocky Linux, CentOS Stream và RHEL (DNF). Mini Panel tự cài gói BIND9 của hệ điều hành và cấu hình dịch vụ với nhãn SELinux trên hệ RPM. Ở v1.4.0, hệ RPM chỉ được hỗ trợ làm máy phụ DNS Agent; hãy cập nhật trước khi dùng làm máy chính.

![Mini Panel 1.4.0 · Local DNS](../../../../assets/screenshots/vi/local-dns.webp)

1. Bấm **Bật DNS cục bộ**. Mini Panel tự cài BIND9 nếu cần trên các hệ APT và DNF được hỗ trợ. Nếu cổng 53 đang được dịch vụ khác sử dụng, hãy di chuyển dịch vụ đó trước khi bật.
2. Chọn **Tạo zone → Zone chính**, nhập tên miền và nameserver. Mở **Quản lý** để thêm bản ghi. Dùng `@` cho tên miền gốc, hoặc tên như `www` cho tên miền phụ.
3. Mở cổng 53 cho cả UDP và TCP trên tường lửa của VPS và của nhà cung cấp.

## Cài DNS Agent trên một VPS phụ

![Mini Panel 1.4.0 · Local DNS](../../../../assets/screenshots/vi/local-dns-agents.webp)

1. Trên máy chính, vào **DNS → Local DNS → Máy chủ phụ**. Nhập IP, tài khoản SSH có quyền root và mật khẩu của VPS phụ, rồi bấm **Cài và ghép nối**.
2. Đối chiếu fingerprint SSH mà Panel hiển thị với fingerprint lấy trực tiếp từ console VPS phụ. Chỉ xác nhận khi trùng nhau và giữ trang mở để theo dõi các bước cài đặt.
3. Máy chính phải truy cập được cổng TCP 22 của VPS phụ. Tài khoản SSH trên VPS phụ cần cho phép đăng nhập bằng mật khẩu. Nếu IP mà máy chính dùng để kết nối SSH khác với địa chỉ mà máy phụ cần dùng để đồng bộ, mở **IP máy chủ DNS chính** và nhập IP phù hợp.
4. Khi agent đã chạy, mở zone chính rồi vào **Máy chủ DNS và đồng bộ zone**. Khai báo nameserver phụ, chọn IP VPS phụ đã lưu, bấm lưu rồi chọn **Kiểm tra đồng bộ**. Hai số serial SOA trùng nhau cho biết máy phụ đang phục vụ cùng phiên bản zone.

VPS phụ chỉ cần DNS Agent độc lập. Agent hỗ trợ Debian, Ubuntu và các bản Enterprise Linux dùng DNF. Mục **Tạo zone phụ** cấu hình máy đang chạy Panel nhận zone từ máy DNS khác. Để cài agent trên một VPS khác, dùng mục **Máy chủ phụ**.

Nếu VPS phụ dùng khóa SSH hoặc tắt đăng nhập root bằng mật khẩu, mở **Cài thủ công**. Tải binary agent từ [bản 1.4.1](https://github.com/marixdev/mini-panel/releases/tag/v1.4.1), xác minh theo bảng checksum có chữ ký và làm theo [hướng dẫn ghép nối thủ công](https://github.com/marixdev/mini-panel/blob/v1.4.1/docs/local-dns.md#add-a-secondary-server-with-the-dns-agent).

## Đổi nameserver tại nhà đăng ký

Kiểm tra cả hai nameserver trả lời qua UDP và TCP trước khi đổi ủy quyền tại nhà đăng ký. Nếu nameserver nằm trong chính tên miền được ủy quyền, tạo thêm glue record tại nhà đăng ký. Lưu bản ghi trong Panel cập nhật Local DNS, còn DNS công cộng vẫn dùng nameserver hiện được ủy quyền.
