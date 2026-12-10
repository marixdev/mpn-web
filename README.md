# mpn-web

Trang giới thiệu và tài liệu của Mini Panel tại [mpanel.biz](https://mpanel.biz), dựng bằng Astro Starlight. Tiếng Anh là ngôn ngữ mặc định (`src/content/docs/`), tiếng Việt nằm ở `src/content/docs/vi/`, tiếng Trung ở `src/content/docs/zh/`.

`public/install.sh` là bộ cài một dòng, phục vụ ở `https://mpanel.biz/install.sh`:

```sh
curl -fsSL https://mpanel.biz/install.sh | sh
```

## Lệnh

| Lệnh | Việc |
|---|---|
| `npm install` | Cài thư viện |
| `npm run dev` | Chạy thử ở `localhost:4321` |
| `npm run build` | Dựng trang tĩnh vào `dist/` |
| `npm run preview` | Xem bản đã dựng |

## Triển khai

Đưa nội dung `dist/` lên hosting của `mpanel.biz`. Không có quyền root thì dùng `scripts/deploy-fm.mjs`: nén `dist/` thành zip rồi chạy script, script tải zip lên `htdocs` qua trình quản lý tệp của panel, giải nén có ghi đè rồi xoá zip (`MPN_BASE`, `MPN_USER`, `MPN_PASS`, `MPN_SITE`). Cách này không xoá tệp cũ đã bị bỏ khỏi bản build.

## Ảnh chụp panel

Ảnh trong `src/assets/screenshots/<ngôn ngữ>/` được chụp bằng `scripts/shoot-all.mjs` từ một panel đang chạy:

```sh
MPN_BASE=https://<máy chủ>:2610 MPN_USER=... MPN_PASS=... MPN_SITE=<website> node scripts/shoot-all.mjs
```

- `MPN_SITE` là website dùng cho ảnh các tab website (mặc định `demo-com`).
- `MPN_SHOW_NAME` là tên hiển thị thay cho tên đăng nhập thật trong ảnh (mặc định `admin`).
- `MPN_LANGS` chọn ngôn ngữ (mặc định `vi,en,zh`).

Trang nào không trả về 200 đúng địa chỉ yêu cầu thì bị bỏ qua, ảnh cũ được giữ nguyên.

Để chụp đủ giao diện demo và màn hình thiết lập bằng dữ liệu mẫu, chạy từ repo này với bản checkout `mpn-demo` đã có submodule và Chromium:

```sh
CHROME=/path/to/chrome sh scripts/refresh-screenshots.sh ../mpn-demo
```

Workflow **Refresh Mini Panel screenshots** chạy khi đẩy nhánh `screenshots/vX.Y.Z`. Workflow kiểm tra tag của demo, chụp 14 ngôn ngữ, build site, lưu gói `mpanel-biz-dist` và đồng bộ ảnh lên `main` bằng fast-forward. Gói `dist` được triển khai riêng lên máy chủ mpanel.biz.

## GoatCounter

Điểm thu mặc định là `https://mpanel.goatcounter.com/count` cho `mpanel.biz`, không cần cấu hình hay khoá API. Muốn dùng site GoatCounter khác, chép `.env.example` thành `.env` và đặt `PUBLIC_GOATCOUNTER_ENDPOINT` bằng địa chỉ `data-goatcounter` trong mã cài đặt của site đó. Đặt chuỗi rỗng để dựng không có theo dõi.

Theo dõi chỉ bật trong bản dựng production và dùng chung cho mọi ngôn ngữ. Chân trang hiển thị tổng lượt xem toàn site qua bộ đếm công khai của GoatCounter. Cần bật "Allow adding visitor counts on your website" trong cài đặt site GoatCounter; khi chưa bật hoặc yêu cầu lỗi, chân trang hiện dấu gạch. GoatCounter có thể lưu đệm số đếm tối đa bốn giờ. Thống kê chi tiết vẫn xem trong bảng điều khiển GoatCounter.

Sau khi triển khai, mở website và kiểm tra bảng điều khiển với trình chặn quảng cáo đã tắt.
