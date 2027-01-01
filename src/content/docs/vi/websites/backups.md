---
title: Sao lưu
description: Sao lưu hằng đêm và sao lưu ngay, chọn số bản giữ lại, khôi phục, và chép bản sao lưu ra Google Drive, S3, B2, SFTP cùng hơn 50 nơi lưu trữ khác.
---

## Hỗ trợ và giới hạn của 1.5.0

- Sao lưu bao gồm snapshot SQLite nhất quán với WAL; khôi phục được kiểm tra và không ghi đè ID SQLite đã có. Trên Alpine, DNS Agent chạy OpenRC riêng; DNS có thẩm quyền cần TCP và UDP 53.

Tab **Sao lưu** quản lý bản sao lưu tệp và cơ sở dữ liệu của website.

## Sao lưu tự động

Mỗi đêm khoảng 03:30, mọi website được sao lưu. Các bản nằm ngay trên máy chủ này (`/var/backups/mpn`), nên **không bảo vệ được khi mất máy chủ**. Hãy bật [chép ra ngoài máy chủ](#sao-lưu-ra-ngoài-máy-chủ) bên dưới.

## Số bản sao lưu giữ lại

Thẻ **Số bản sao lưu giữ lại** chọn số bản mới nhất của website được giữ, từ 1 đến 365. Chưa đổi thì là 7.

- Bản sao lưu hằng đêm, bản tạo bằng nút **Sao lưu** và bản chép ra nơi lưu trữ ngoài đều giữ đúng số này.
- Giảm số thì các bản cũ hơn của website bị xoá ngay.
- Mỗi website có số riêng.

Qua SSH: `mpn backup keep -site TÊN -n 3 -apply` (bỏ `-n` để xem số hiện tại).

## Giữ trên máy chủ

Khi [sao lưu ra ngoài máy chủ](#sao-lưu-ra-ngoài-máy-chủ) đã bật cho website, thẻ này có thêm ô **Giữ trên máy chủ**, từ 0 đến số bản ở trên. Các bản vượt quá số này bị xoá khỏi máy chủ, nhưng chỉ sau khi bản sao của từng bản trên nơi lưu trữ được kiểm tra đủ; bản nào không kiểm tra được thì được giữ lại. Nơi lưu trữ vẫn giữ đủ số bản.

- Lưu số này sẽ chạy ngay một lần sao chép, nên các bản cũ mất trong vài phút, không phải chờ đêm sau. Trang không tự làm mới: hãy tải lại.
- 0 nghĩa là không giữ bản nào trên máy chủ lâu hơn thời gian sao chép. Bản nào sao chép lỗi thì vẫn ở lại máy chủ.
- Nếu một lần sao chép đang chạy, số vẫn được lưu và các bản cũ mất sau lần sao chép kế tiếp.

Qua SSH: `mpn backup local -site TÊN -n 2 -apply` (bỏ `-n` để xem số hiện tại). Chỉ dùng được cho website đã bật sao chép ra ngoài.

## Danh sách bản sao lưu

Mỗi dòng gồm **Thời điểm**, **Trạng thái** (Hoàn tất / Dở dang / Không đọc được), **Nội dung** (Tệp, CSDL) và **Dung lượng**.

## Sao lưu ngay

Nhấn **Sao lưu** trong mục **Sao lưu ngay** để tạo một bản thủ công, ví dụ trước khi cập nhật WordPress.

## Khôi phục

Nhấn **Khôi phục** ở bản cần dùng, chọn khôi phục tệp, cơ sở dữ liệu hoặc cả hai.

:::caution
Khi khôi phục, các tệp và bảng hiện có cùng tên sẽ bị ghi đè bằng nội dung trong bản sao lưu. Tệp và bảng tạo sau thời điểm sao lưu vẫn còn. Nếu trạng thái hiện tại quan trọng, hãy sao lưu mới trước.
:::

## Sao lưu ra ngoài máy chủ

Sau mỗi lần sao lưu hằng đêm, bản mới được chép ra nơi lưu trữ bạn chọn, nên bản sao lưu vẫn còn khi máy chủ hỏng. Kết nối dùng chung cho mọi website; mỗi website bật hoặc tắt riêng.

### Các nơi lưu trữ

Danh sách **Chọn nơi lưu trữ** có ô tìm kiếm, gồm:

| Nơi lưu trữ | Cần chuẩn bị |
|---|---|
| **Google Drive** | Client ID và Client secret tạo trong Google Cloud Console. Xem [Google Drive](#google-drive). |
| **Google Drive (rclone token)** | Token lấy bằng `rclone authorize "drive"` trên máy tính của bạn. Xem [Lấy token](#lấy-token-bằng-rclone-authorize). |
| **S3** (Cloudflare R2, AWS, Wasabi, DigitalOcean, Linode, Scaleway, Hetzner, IDrive, BizflyCloud, MinIO, Ceph, S3 khác) | Access key ID, secret access key, bucket; endpoint và region tuỳ nhà cung cấp. Với Cloudflare R2, endpoint là `https://<account id>.r2.cloudflarestorage.com`. |
| **Backblaze B2** | Key ID và application key, nên giới hạn trong một bucket. Bucket phải có sẵn. |
| **SFTP** | Máy chủ, cổng, tài khoản, mật khẩu hoặc khoá riêng không có mật khẩu, và **khoá máy chủ** dạng `ssh-ed25519 AAAA…` (lấy bằng `ssh-keyscan -t ed25519 <máy chủ>` trên một máy tin cậy). |
| **WebDAV** (Nextcloud, ownCloud, SharePoint…) | Địa chỉ WebDAV và tài khoản. Với Nextcloud, địa chỉ là `https://<máy chủ>/remote.php/dav/files/<tài khoản>/`; nên dùng app password. |
| **FTP** | Máy chủ, cổng, tài khoản, mật khẩu. Mặc định dùng TLS (FTPS); chỉ tắt khi máy chủ FTP không có, vì khi đó mật khẩu và dữ liệu đi qua mạng không mã hoá. |

Tiếp theo là các nơi lưu trữ khác mà rclone hỗ trợ. Các ô của chúng là tuỳ chọn của chính rclone, bằng tiếng Anh.

- **Đăng nhập qua trình duyệt** (xem [Đăng nhập nơi lưu trữ](#đăng-nhập-nơi-lưu-trữ)): Microsoft OneDrive, Dropbox, Box, pCloud, Yandex Disk, Zoho, Jottacloud, Infomaniak kDrive, HiDrive, Huawei Drive, Citrix ShareFile, Put.io, premiumize.me, Google Cloud Storage.
- **Dùng khoá, tài khoản hoặc địa chỉ**: Microsoft Azure Blob Storage, Microsoft Azure Files, Oracle Cloud Object Storage, OpenStack Swift (OVH, Rackspace, Memset, Blomp), QingStor, Akamai NetStorage, Storj, Sia, Mega, Proton Drive, iCloud Drive, Internxt, Koofr (và Digi Storage), Mail.ru Cloud, OpenDrive, PikPak, Pixeldrain, Linkbox, 1Fichier, Gofile, Uloz.to, FileLu, Filen, Files.com, Enterprise File Fabric, Quatrix, Seafile, SugarSync, Internet Archive, Cloudinary, ImageKit, Drime, dosya.dev, Shade, SMB / CIFS (thư mục chia sẻ Windows, NAS), Hadoop HDFS.

### Kết nối

1. Trong tab **Sao lưu**, thẻ **Sao lưu ra ngoài máy chủ**, mục **Chọn nơi lưu trữ**, chọn một loại và điền các ô. **Thư mục trong nơi lưu trữ** không bắt buộc; nó đặt bản sao lưu vào một thư mục riêng, ví dụ `server1`.
2. Nhấn **Kết nối và kiểm tra**. Panel ghi một tệp nhỏ, đọc lại rồi xoá nó; kết nối chỉ được lưu khi cả ba bước thành công. Nếu không, panel báo bước nào hỏng và không lưu gì.
3. Với từng website, nhấn **Bật chép ra ngoài**. Có thể nhấn **Chép ngay** để chạy nền một lần.

Bản sao lưu nằm trong thư mục `mpn-backups/<website>/<thời điểm>/`. Nơi lưu trữ giữ số bản bằng [Số bản sao lưu giữ lại](#số-bản-sao-lưu-giữ-lại) của website, bản cũ hơn tự bị xoá. Một lần chép bị ngắt sẽ tiếp tục phần còn thiếu ở lần sau.

### Đăng nhập nơi lưu trữ

Với nơi lưu trữ đăng nhập qua trình duyệt (Google Drive, OneDrive, Dropbox, Box, pCloud và các nơi khác trong danh sách trên), chọn nơi đó rồi nhấn **Đăng nhập …**. Không cần cài gì trên máy tính của bạn.

1. Nhấn liên kết mà panel hiện ra và cho phép truy cập.
2. Nơi lưu trữ sẽ hiện một mã, hoặc trình duyệt hiện một trang không truy cập được (`localhost:53682`). Đó là bình thường. Sao chép mã đó, hoặc toàn bộ địa chỉ trên thanh địa chỉ.
3. Dán vào panel rồi nhấn **Kết nối**. Panel kiểm tra nơi lưu trữ bằng một tệp nhỏ.

Lần đăng nhập có thể hoàn tất đến thời điểm panel hiện ra, và có thể hủy. **Dùng app riêng** nhận client ID và secret của bạn. Không dùng thì lần đăng nhập dùng app của rclone, mà mọi người dùng rclone cùng dùng chung và nhà cung cấp có thể làm chậm.

Nếu cách này không chạy với một nơi lưu trữ nào đó, hãy tạo token trên máy tính của bạn như hướng dẫn bên dưới rồi dán vào.

### Lấy token bằng rclone authorize

Panel chạy trên máy chủ không có trình duyệt. Nơi lưu trữ đăng nhập qua trình duyệt (Google Drive dùng token, OneDrive, Dropbox, Box, pCloud…) cần một token tạo trên máy tính của bạn bằng [rclone](https://rclone.org/downloads/). Không cần cài gì lên máy chủ.

Các lệnh dưới đây dùng `drive` (Google Drive). Với nơi lưu trữ khác, thay bằng loại của nó:

| Nơi lưu trữ | Loại |
|---|---|
| Google Drive | `drive` |
| Microsoft OneDrive | `onedrive` |
| Dropbox | `dropbox` |
| Box | `box` |
| pCloud | `pcloud` |
| Yandex Disk | `yandex` |
| Zoho | `zoho` |
| Jottacloud | `jottacloud` |
| Google Cloud Storage | `"google cloud storage"` |

**1. Tải rclone cho máy tính của bạn và giải nén.**

| Hệ điều hành | Tải về |
|---|---|
| Windows (64-bit) | [rclone-current-windows-amd64.zip](https://downloads.rclone.org/rclone-current-windows-amd64.zip) |
| Windows trên ARM | [rclone-current-windows-arm64.zip](https://downloads.rclone.org/rclone-current-windows-arm64.zip) |
| macOS (Apple Silicon: M1, M2…) | [rclone-current-osx-arm64.zip](https://downloads.rclone.org/rclone-current-osx-arm64.zip) |
| macOS (Intel) | [rclone-current-osx-amd64.zip](https://downloads.rclone.org/rclone-current-osx-amd64.zip) |
| Linux (64-bit) | [rclone-current-linux-amd64.zip](https://downloads.rclone.org/rclone-current-linux-amd64.zip) |
| Linux (ARM 64-bit) | [rclone-current-linux-arm64.zip](https://downloads.rclone.org/rclone-current-linux-arm64.zip) |

**2. Mở terminal trong thư mục vừa giải nén và chạy rclone authorize.**

- **Windows**: mở thư mục chứa `rclone.exe`, bấm vào thanh địa chỉ, gõ `cmd` rồi Enter. Cửa sổ Command Prompt mở ngay trong thư mục đó. Chạy:

  ```bat
  rclone.exe authorize "drive"
  ```

- **macOS**: trong Terminal, vào thư mục (gõ `cd `, kéo thư mục vào cửa sổ, Enter). Lần đầu, gỡ cờ cách ly của tệp tải về, rồi chạy rclone:

  ```sh
  xattr -d com.apple.quarantine rclone
  ./rclone authorize "drive"
  ```

- **Linux**: trong terminal, ở thư mục vừa giải nén:

  ```sh
  chmod +x rclone
  ./rclone authorize "drive"
  ```

  Có Homebrew (macOS) hoặc trình quản lý gói thì có thể cài rclone (`brew install rclone`, hoặc `sudo -v ; curl https://rclone.org/install.sh | sudo bash`) rồi chạy `rclone authorize "drive"` ở bất kỳ đâu.

**3. Cho phép trong trình duyệt.**

rclone mở trình duyệt. Đăng nhập tài khoản sẽ chứa bản sao lưu và nhấn **Allow** (Cho phép). Trình duyệt hiện *Success!* ở địa chỉ `http://127.0.0.1:53682/`. Nếu trình duyệt không tự mở, chép đường dẫn `http://127.0.0.1:53682/auth?state=…` trong terminal vào trình duyệt trên cùng máy. Giữ terminal mở cho đến khi nó in token.

**4. Chép token.**

Terminal in ra:

```text
Paste the following into your remote machine --->
{"access_token":"ya29.…","token_type":"Bearer","refresh_token":"1//0g…","expiry":"2026-11-25T10:00:00+07:00"}
<---End paste
```

Chép đoạn JSON từ `{` đến `}`. Chép cả hai dòng mũi tên cũng được, panel tự bỏ chúng.

**5. Dán vào panel.**

Trong **Chọn nơi lưu trữ**, mở **Google Drive (rclone token)**, dán JSON vào ô **OAuth Access Token as a JSON blob** (ô `token`), để trống các ô khác và nhấn **Kết nối và kiểm tra**.

:::note
- Để trống **Google Application Client Id** và **Client Secret** thì rclone dùng khoá chung. Vẫn chạy được, nhưng Google giới hạn tốc độ chung cho mọi người dùng rclone, nên bản sao lưu lớn có thể chậm. Muốn đủ tốc độ, [tạo client ID riêng](https://rclone.org/drive/#making-your-own-client-id), chạy `rclone authorize "drive" "<client id>" "<client secret>"`, rồi điền cùng ID và secret đó vào panel.
- Token từ `rclone authorize "drive"` có quyền trên toàn bộ Drive. Nếu muốn panel chỉ thấy tệp của nó, hãy dùng [OAuth client của riêng bạn](#google-drive).
- Token là chìa khoá vào tài khoản. Đừng gửi cho ai; panel giữ nó trong tệp chỉ root đọc được.
:::

### Google Drive

Có hai cách kết nối Google Drive:

- **Bằng token** (ở trên): nhanh nhất, không cần thiết lập gì ở Google.
- **Bằng OAuth client của bạn**: panel chỉ xin quyền `drive.file`, nên chỉ thấy các tệp do nó tạo.

Với OAuth client của bạn:

1. Trong [Google Cloud Console](https://console.cloud.google.com/), tạo một project (hoặc chọn project có sẵn).
2. **APIs & Services → Library**: tìm **Google Drive API** và nhấn **Enable**.
3. **APIs & Services → OAuth consent screen** (Google Auth Platform): chọn **External**, điền tên ứng dụng và email, rồi ở **Audience** thêm tài khoản Google của bạn làm **Test user** (hoặc nhấn **Publish app**).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID**, loại **TVs and Limited Input devices**. Chép **Client ID** và **Client secret**.
5. Trong panel, mở **Google Drive** (không phải mục "rclone token"), nhập cả hai và nhấn **Kết nối Google Drive**.
6. Mở địa chỉ hiển thị, đăng nhập Google và nhập mã, rồi quay lại nhấn **Tôi đã cho phép**.

:::note
Khi ứng dụng còn ở chế độ **Testing**, Google cắt đăng nhập sau 7 ngày và việc chép dừng lại kèm thông báo cần kết nối lại. Hãy Publish ứng dụng (bước 3) để tránh việc đó; Google không cần xác minh một ứng dụng chỉ mình bạn dùng.
:::

### Khôi phục từ nơi lưu trữ ngoài

Nhấn **Xem các bản ở nơi lưu trữ** để xem bản sao lưu của website, rồi **Tải về máy chủ** ở bản cần dùng. Việc tải chạy nền. Panel kiểm từng tệp, và chỉ nhận bản có chữ ký của chính máy này (xem bên dưới). Tải xong, khôi phục bản đó từ danh sách ở đầu tab như mọi bản khác.

### Chữ ký của bản sao lưu

Từ bản 1.2.0, MANIFEST của mỗi bản sao lưu ghi SHA-256 của từng tệp và một chữ ký HMAC bằng khoá riêng của máy, `/etc/mpn/backup.key` (chỉ root đọc được). Nhờ vậy, ai sửa được nơi lưu trữ cũng không đưa được bản sao lưu giả vào máy chủ của bạn.

:::caution
Bản sao lưu làm bằng 1.1.x trở về trước chưa có chữ ký, nên không tải về từ nơi lưu trữ ngoài được. Bản nằm trên máy vẫn khôi phục được như cũ. Khi chuyển sang máy chủ mới, chép cả `/etc/mpn/backup.key` sang nếu muốn tải các bản cũ về máy đó.
:::

:::note
Bản sao lưu gồm cả cơ sở dữ liệu và tệp của website, nên chỉ chép tới nơi lưu trữ mà bạn tin cậy. Thông tin đăng nhập của nơi lưu trữ chỉ root đọc được.
:::

**Ngắt kết nối** làm panel xoá thông tin đăng nhập khỏi máy chủ (với Google Drive dùng OAuth client của bạn thì thu hồi luôn quyền ở Google). Các bản đã có ở nơi lưu trữ vẫn còn. Việc này áp dụng cho mọi website.

## Cơ sở dữ liệu PostgreSQL

Từ bản 1.2.7, bản sao lưu website bao gồm cả cơ sở dữ liệu PostgreSQL: xuất bằng `pg_dump`, khôi phục bằng `psql`. Panel chọn công cụ theo hệ quản trị đã lưu của cơ sở dữ liệu. Máy chủ khôi phục cần cài hệ quản trị tương ứng; chức năng này không chuyển dữ liệu PostgreSQL sang MySQL hay ngược lại.
