---
title: Cài đặt
description: "Cài Mini Panel lên VPS Debian, Ubuntu, AlmaLinux hoặc Rocky Linux chỉ bằng một lệnh, và cập nhật khi có bản mới."
---

:::note
Alpine 3.25: nếu thiếu curl, chạy `apk add curl`. Website mặc định công khai qua IPv4 và IPv6 (80/443); mở các cổng tương ứng trên tường lửa nhà cung cấp. Panel cố định cổng 2610. Sao lưu trước khi nâng cấp; phục hồi chương trình không phải phục hồi toàn bộ dữ liệu. Alpine hỗ trợ gỡ Mini Panel từ trang Cập nhật hoặc bằng lệnh `mpn uninstall`, có tùy chọn sao lưu website trước. Hãy xuất dữ liệu email và DNS riêng trước khi gỡ.
:::

## Hỗ trợ và giới hạn của 1.5.0

- RAM tối thiểu 256 MiB; khuyến nghị 512 MiB. Ở 256 MiB có website tĩnh, reverse proxy, PHP và CLI SQLite; quản lý cơ sở dữ liệu, dịch vụ nặng và ứng dụng nền bị ẩn. 128 MiB chỉ cố gắng hoạt động, không hỗ trợ chính thức.
- Alpine Linux 3.25 (amd64/arm64) dùng OpenRC và gói musl gốc. Panel HTTPS cố định cổng 2610; website mặc định công khai (80/443), SSH/SFTP độc lập. Alpine chưa có MySQL; MariaDB, PostgreSQL và Valkey (giao thức Redis) có trên cấu hình đầy đủ.
- Sửa nhận diện RAM trên systemd: giới hạn bộ nhớ của tiến trình Panel không còn làm ẩn tính năng trên VPS đủ RAM.
- Nginx 1.30.9 trên mọi họ hệ điều hành. PageSpeed có trên Debian/Ubuntu, EL và Alpine amd64/arm64 với cấu hình RAM đầy đủ (từ 512 MiB danh định); ModSecurity với OWASP CRS có trên cả ba họ hệ điều hành; trên Alpine với cấu hình RAM đầy đủ, tự cài khi chọn ghi nhận/chặn và không nạp module khi tắt. Giữ SELinux ở chế độ enforcing.

## Yêu cầu

- VPS chạy Debian 12/13, Ubuntu 22.04/24.04/26.04, hoặc AlmaLinux, Rocky Linux, CentOS Stream 9/10; kiến trúc x86_64 hoặc arm64 (aarch64). Alpine Linux 3.25 (OpenRC, amd64/arm64).
- Tối thiểu 256 MiB RAM.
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
3. Nginx 1.30.9 trên mọi họ hệ điều hành. PageSpeed có trên Debian/Ubuntu, EL và Alpine amd64/arm64 với cấu hình RAM đầy đủ (từ 512 MiB danh định); ModSecurity với OWASP CRS có trên cả ba họ hệ điều hành; trên Alpine với cấu hình RAM đầy đủ, tự cài khi chọn ghi nhận/chặn và không nạp module khi tắt. Giữ SELinux ở chế độ enforcing.
4. Cài panel thành hai dịch vụ: `mpn-web` (không có quyền root, nghe trên socket Unix mà chỉ Nginx mở được) và `mpn-root` (helper có quyền root), cùng chứng chỉ TLS tự ký để panel chạy HTTPS ngay từ đầu.
5. In ra hướng dẫn và **liên kết thiết lập**, dạng `https://<ip-của-bạn>:2610/setup?t=…`. Liên kết có khoá dùng một lần để tạo tài khoản quản trị.

Quá trình cài mất vài phút tùy tốc độ mạng.

Bộ cài kiểm chữ ký minisign của SHA256SUMS và checksum chương trình. PHP, Node.js và cơ sở dữ liệu là tùy chọn. PHP 5.6, 7.0–7.4, 8.0–8.5 và Node.js 18/20/22/24/26; bản cũ chỉ để tương thích. Tổng quan website → Tiện ích PHP cho bật/tắt theo website; ionCube được chuẩn bị khi tương thích, mặc định không tải cho tới khi bật. Module tích hợp sẵn hoặc không khả dụng không thể bật/tắt.

<span id="installation-statistics"></span>

## Thống kê lượt cài đặt

Khi **cài mới thành công**, `install.sh` gửi một báo cáo HTTPS tới `https://mpanel.biz/api/installations` để landing page hiển thị số lượt cài Mini Panel. Bộ cài in thông báo trước khi gửi. Cập nhật, chạy lại hoặc cài lỗi không được tính.

- **Có gửi:** mã nhận diện một chiều, nguồn tạo mã (`hardware`, `machine` hoặc `random`), phiên bản panel và nền tảng VPS nhận diện được (hoặc `unknown`).
- **Không gửi:** liên kết thiết lập, thông tin đăng nhập, hostname, tên miền, file website, nội dung database, UUID phần cứng hay `/etc/machine-id` nguyên gốc.
- **Chỉ tính một lần:** mã được lưu tại `/var/lib/mpn/install-statistics/` (chỉ root truy cập), nên một máy chỉ được tính một lần dù đổi IP.
- **Quyền riêng tư:** không lưu hay ghi log IP gốc. Hệ thống chỉ giữ mã băm có khóa để chống spam và xóa sau 48 giờ.
- **Không ảnh hưởng cài đặt:** yêu cầu chờ tối đa ba giây. Gửi lỗi thì việc cài vẫn hoàn tất. Không có báo cáo định kỳ hay dịch vụ chạy nền.

Con số chỉ là ước tính số lượt cài được ghi nhận, không phải số người dùng hay số máy chủ duy nhất: cài lại hoặc nhân bản hệ điều hành có thể làm đổi hoặc trùng mã.

### Tùy chọn

| Biến | Ý nghĩa |
|---|---|
| `MPN_VERSION` | Cài một bản cố định, ví dụ `1.0.0`. Mặc định là bản mới nhất. |
| `MPN_PANEL_PORT` | Cổng HTTPS của panel. Mặc định `2610`. Alpine: 2610. |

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

- Nginx 1.30.9 lấy từ kho nginx.org và được khoá phiên bản bằng `dnf versionlock`, để `dnf upgrade` không thay nó.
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

## Gỡ Mini Panel

Từ bản 1.2.7, mở trang **Cập nhật** và chọn **Gỡ cài đặt**. Chọn chế độ rồi nhập hostname của máy chủ để xác nhận:

- **Sao lưu trước:** sao lưu mọi website vào `/root/mpn-backups-<time>`, kèm khoá ký bản sao lưu, rồi mới gỡ panel và các thành phần do panel quản lý. Nếu có bản sao lưu thất bại, quá trình dừng trước khi xoá.
- **Xoá toàn bộ:** gỡ panel và các thành phần do panel quản lý mà không tạo những bản sao lưu trên.

Đây là thao tác gỡ trên toàn máy chủ, không phải xoá riêng một website hay một dịch vụ. Hãy chép bản sao lưu quan trọng ra ngoài VPS trước. Panel sẽ ngừng truy cập được trong quá trình gỡ.

Để xem kế hoạch qua SSH mà chưa thay đổi gì:

```sh
sudo mpn uninstall -mode backup
```

Chỉ sau khi kiểm tra kế hoạch, thêm `-confirm YOUR_HOSTNAME -apply` để thực hiện, thay `YOUR_HOSTNAME` bằng hostname thực tế của máy chủ. Chế độ `all` bỏ qua bước sao lưu.
