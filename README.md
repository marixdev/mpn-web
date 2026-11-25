# mpn-web

## GoatCounter

The default endpoint is `https://mpanel.goatcounter.com/count` for `mpanel.biz`.
No environment configuration or API key is needed. To use another GoatCounter
site, copy `.env.example` to `.env` and set `PUBLIC_GOATCOUNTER_ENDPOINT` to
the `data-goatcounter` URL from its installation code.

Run `npm run build` and upload `dist/`. Tracking is enabled only in production
builds, and is shared across all languages.
The footer displays the site-wide total using GoatCounter's public counter.
Enable "Allow adding visitor counts on your website" in GoatCounter site
settings. Until enabled, or if the request fails, the footer shows a dash.
Counts can be cached by GoatCounter for up to four hours. Detailed statistics
remain available in your GoatCounter dashboard.
After deploying, visit the website and check the dashboard with your ad blocker
disabled. Set the endpoint to an empty string to build without tracking.

Trang giới thiệu và tài liệu của Mini Panel tại [mpanel.biz](https://mpanel.biz), dựng bằng Astro Starlight. Tiếng Việt là ngôn ngữ chính (`src/content/docs/`), tiếng Anh nằm ở `src/content/docs/en/`.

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

Triển khai: đưa nội dung `dist/` lên hosting của `mpanel.biz`. Không có quyền root thì dùng `scripts/deploy-fm.mjs`: nén `dist/` thành zip rồi chạy script, script tải zip lên `htdocs` qua trình quản lý tệp của panel, giải nén có ghi đè rồi xoá zip (`MPN_BASE`, `MPN_USER`, `MPN_PASS`, `MPN_SITE`). Cách này không xoá tệp cũ đã bị bỏ khỏi bản build.

Ảnh chụp panel trong `src/assets/screenshots/` được chụp bằng `scripts/shoot-all.mjs` từ một panel đang chạy (`MPN_BASE`, `MPN_USER`, `MPN_PASS`).
