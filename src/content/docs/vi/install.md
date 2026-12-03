---
title: Cài đặt
description: "Cài Mini Panel lên VPS Debian, Ubuntu, AlmaLinux hoặc Rocky Linux chỉ bằng một lệnh, và cập nhật khi có bản mới."
---

## Yêu cầu

- VPS chạy Debian 12/13, Ubuntu 22.04/24.04/26.04, hoặc AlmaLinux, Rocky Linux, CentOS Stream 9/10; kiến trúc x86_64 hoặc arm64 (aarch64).
- Tối thiểu 1 GB RAM.
- Quyền root (hoặc `sudo`).
- Một địa chỉ IP công khai; tên miền là tùy chọn, có thể thêm sau.

## Cài đặt

Đăng nhập vào VPS bằng SSH với quyền root, rồi chạy:

```bash
curl -fsSL https://mpanel.biz/install.sh | sh
```

Bộ cài sẽ:

1. Kiểm tra hệ điều hành và kiến trúc, dừng lại nếu không được hỗ trợ.
2. Tải chương trình `mpn` từ [bản phát hành mới nhất trên GitHub](https://github.com/marixdev/mini-panel/releases/latest) rồi kiểm tra. `SHA256SUMS` chỉ được tin sau khi chữ ký minisign của nó được xác minh bằng khóa phát hành (dùng `openssl`, không tải thêm gì), sau đó chương trình phải khớp mã SHA-256. Thiếu hoặc sai chữ ký, hoặc không khớp, thì bộ cài dừng và không cài gì.
3. Cài Nginx 1.30.7 (phiên bản cố định từ nginx.org) cùng mô-đun pagespeed. Mô-đun ModSecurity được build cho đúng bản Nginx này và chỉ cài khi bạn bật tường lửa ứng dụng web trong tab [Bảo mật](/vi/security/), vì nó tốn thêm RAM.
4. Cài panel thành hai dịch vụ: `mpn-web` (không có quyền root, nghe trên socket Unix mà chỉ Nginx mở được) và `mpn-root` (helper có quyền root), cùng chứng chỉ TLS tự ký để panel chạy HTTPS ngay từ đầu.
5. In ra hướng dẫn và **liên kết thiết lập**, dạng `https://<ip-của-bạn>:2610/setup?t=…`. Liên kết có khoá dùng một lần để tạo tài khoản quản trị.

Quá trình cài mất vài phút tùy tốc độ mạng.

Bộ cài **không** cài PHP, Node.js hay cơ sở dữ liệu. Bạn chọn những gì website cần ở trang [Dịch vụ](/vi/services/) sau khi đăng nhập: PHP 7.0 đến 8.5, Node.js 18 đến 24, MariaDB hoặc MySQL, phpMyAdmin.

<span id="installation-statistics"></span>

## Thống kê lượt cài đặt

Khi **cài mới hoàn tất và liên kết thiết lập tài khoản đã được in ra**, `install.sh` tự động gửi một báo cáo nhỏ qua HTTPS tới `https://mpanel.biz/api/installations`. Không có thiết lập bật/tắt. Tải bộ cài, cài lỗi trước bước này, cập nhật hoặc chạy lại trên máy đã có panel không tạo thêm báo cáo cài mới. Bộ cài in thông báo trước khi gửi.

Báo cáo chỉ gồm mã nhận diện một chiều dành riêng cho Mini Panel, loại nguồn tạo mã (`hardware`, `machine` hoặc `random`) phiên bản panel vừa cài và nhãn nhà cung cấp được nhận diện từ thông tin cục bộ (hoặc `unknown`). Không gửi liên kết/khóa đăng ký, thông tin đăng nhập, hostname, tên miền, mã nguồn website hoặc nội dung database. UUID phần cứng và `/etc/machine-id` nguyên gốc không được gửi đi. Máy chủ nhận ghi thêm thời điểm tiếp nhận báo cáo.

Để chống trùng, bộ cài ưu tiên UUID máy ảo hợp lệ; nếu không có thì tạo mã dành riêng cho Mini Panel từ `/etc/machine-id`; cuối cùng mới dùng mã ngẫu nhiên. Mã được lưu tại `/var/lib/mpn/install-statistics/`, chỉ root được truy cập. Cùng một mã chỉ được tính một lần dù đổi IP. Các mã khác nhau vẫn có thể được tính từ cùng IP để không loại nhầm VPS dùng chung hoặc được cấp lại địa chỉ.

**Đây là số lượt cài được ghi nhận ước tính, không phải số người dùng hay số máy chủ duy nhất được bảo đảm chính xác.** UUID có thể được giữ qua lần cài lại hệ điều hành, tùy nhà cung cấp. Cài lại hoặc nhân bản hệ điều hành có thể làm thay đổi hoặc trùng mã; bộ cài không thể xác định chắc chắn việc VPS đổi chủ. Báo cáo cũng không chứng minh một lần cài thật, nên vẫn có thể bị cố tình làm sai số liệu. Chỉ bắt đầu đếm từ khi tính năng được triển khai, không cộng bù các lần cài trước đó.

API nhìn thấy IP của kết nối. Để hạn chế spam, hệ thống tạm lưu HMAC của địa chỉ với khóa bí mật trên server (IPv6 được gom theo /64), không lưu IP nguyên dạng; đây vẫn là một mã dẫn xuất để đối chiếu. Các nhóm giới hạn hết hạn sau 48 giờ và được dịch vụ dọn định kỳ. Endpoint thống kê không ghi access log hoặc nội dung yêu cầu; nhà cung cấp hạ tầng như Cloudflare có thể xử lý thông tin kết nối riêng. Hiện giới hạn tối đa 60 mã mới mỗi mạng nguồn mỗi giờ và 3.000 mã mới toàn hệ thống mỗi ngày UTC. Báo cáo lỗi hoặc vượt giới hạn không được cộng.

Yêu cầu mạng chờ tối đa ba giây. API lỗi hoặc từ chối báo cáo không làm gián đoạn cài đặt; liên kết thiết lập vẫn dùng bình thường. Không có báo cáo định kỳ, dịch vụ chạy nền hay tự động gửi lại. Bộ đếm không cài thêm database lên VPS của người dùng. Trên máy chủ dự án, API lưu dữ liệu trong database MySQL riêng. Landing page hiển thị tổng đã ghi nhận, có thể cache tối đa năm phút và ẩn nếu không lấy được dữ liệu.


### Thống kê nhà cung cấp VPS

Báo cáo còn có nhãn nền tảng/nhà cung cấp đã chuẩn hóa, ví dụ `hetzner` hoặc `digitalocean`. Bộ cài chỉ đọc dấu hiệu cloud-init và DMI có sẵn trên máy; không gọi dịch vụ metadata, tra cứu IP, cài thêm cloud-init hoặc gửi dữ liệu nhận diện nguyên gốc. Các tên chung như QEMU, KVM, Hyper-V, OpenStack hay NoCloud không được coi là tên nhà cung cấp. Không tìm được dấu hiệu cụ thể được hỗ trợ thì ghi `unknown`.

Đây là nhận diện nền tảng gần đúng, không xác minh công ty thu tiền của người dùng: đại lý có thể dùng hạ tầng của công ty khác. Báo cáo cũ chưa có trường nhà cung cấp được ghi là `unknown`, không suy đoán hoặc tự điền tên. Bảng thống kê nhà cung cấp chỉ dùng báo cáo đã ghi nhận và giữ nhóm chưa xác định. Lượt truy cập trước đây và dữ liệu kiểm thử không được chèn thành lượt cài thật hoặc dữ liệu nhà cung cấp.

### Tùy chọn

| Biến | Ý nghĩa |
|---|---|
| `MPN_VERSION` | Cài một bản cố định, ví dụ `1.0.0`. Mặc định là bản mới nhất. |
| `MPN_PANEL_PORT` | Cổng HTTPS của panel. Mặc định `2610`. |

Ví dụ:

```bash
curl -fsSL https://mpanel.biz/install.sh | MPN_VERSION=1.0.0 sh
```

Muốn xem trước tệp cài đặt thì tải về rồi chạy:

```bash
curl -fsSLO https://mpanel.biz/install.sh
less install.sh
sh install.sh
```

Bộ cài không cài chương trình mà nó không xác minh được. Muốn tự kiểm tra chữ ký, tải `SHA256SUMS` và `SHA256SUMS.minisig` từ bản phát hành rồi chạy [minisign](https://jedisct1.github.io/minisign/) với khóa phát hành:

```bash
minisign -Vm SHA256SUMS -P RWR/zqnM9qPM+hqG8NyZykVj+a3YkFsV4sFO2zhtHGAcaTPA145/bH07
```

Chữ ký đúng có trusted comment dạng `mpn <phiên bản>`. Khóa này cũng là khóa mà `mpn update` dùng.

## AlmaLinux, Rocky Linux và CentOS Stream

Trên các hệ này, Mini Panel làm thêm vài việc so với Debian và Ubuntu:

- Nginx 1.30.7 lấy từ kho nginx.org và được khoá phiên bản bằng `dnf versionlock`, để `dnf upgrade` không thay nó.
- PHP 7.4 trở lên lấy từ kho Remi (cần EPEL, bộ cài tự bật). PHP 7.0 đến 7.3 và mô-đun ModSecurity do dự án tự build, có kiểm mã SHA-256.
- MariaDB lấy từ rpm.mariadb.org, MySQL từ repo.mysql.com. Trên bản 10 chỉ có MySQL 8.4, vì repo.mysql.com không phát hành MySQL 8.0 cho hệ này.
- **SELinux vẫn bật.** Panel tự gán nhãn cho thư mục website, log, socket PHP-FPM và cổng của panel, nên bạn không cần tắt SELinux.
- **firewalld bị tắt.** Panel quản lý tường lửa bằng nftables ở trang [Tường lửa](/vi/firewall/).
- PHP 7.0 đến 7.3 trên bản 10 không có tiện ích `intl`.

## Sau khi cài

1. Mở liên kết thiết lập mà bộ cài in ra và tạo tài khoản quản trị. Xem [Thiết lập lần đầu](/vi/setup/).
2. Vào trang [Dịch vụ](/vi/services/) để cài PHP, Node.js và cơ sở dữ liệu theo nhu cầu.
3. [Thêm website](/vi/websites/add/), trỏ tên miền về IP của máy chủ rồi bật [SSL](/vi/websites/ssl/).

Nếu nhà cung cấp VPS có tường lửa riêng, hãy mở các cổng TCP 80, 443 và cổng panel (mặc định là 2610).

:::caution
Bộ cài **không** tạo sẵn tài khoản quản trị. Trang thiết lập chỉ mở bằng liên kết có khoá, nên người khác biết địa chỉ panel cũng không tạo được tài khoản. Hãy giữ liên kết cho riêng bạn và tạo tài khoản ngay. Mất liên kết thì đăng nhập SSH và chạy `mpn web setup-link`.
:::

## Cập nhật

Từ bản 1.2.0, cập nhật ngay trong panel: nhấn **Cập nhật** trên menu chính, rồi nhấn **Kiểm tra bản mới** rồi **Cập nhật**. Từ terminal thì chạy:

```bash
mpn update -apply
```

Panel chỉ cài bản phát hành có chữ ký khớp với khoá dựng sẵn trong chương trình, nên một tệp bị sửa trên đường tải về sẽ bị từ chối. Bản đang chạy được giữ ở `/usr/local/bin/mpn.prev`, và nếu panel không trả lời sau khi cập nhật thì bản đó được đặt lại. Panel khởi động lại trong lúc cập nhật; tải lại trang sau khoảng một phút.

Máy đang chạy 1.1.x trở về trước chưa có lệnh này: chạy lại lệnh cài đặt một lần. Bộ cài tải bản mới nhất, thay chương trình `mpn` và `mpn-cloud` rồi chạy `mpn panel migrate` để đưa cấu hình về đúng bản mới. Website, cơ sở dữ liệu và tài khoản quản trị được giữ nguyên.
