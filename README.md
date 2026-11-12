# mpn-web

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

Triển khai: đưa nội dung `dist/` lên hosting của `mpanel.biz`.

Ảnh chụp panel trong `src/assets/screenshots/` được chụp bằng `scripts/shoot-all.mjs` từ một panel đang chạy (`MPN_BASE`, `MPN_USER`, `MPN_PASS`).
