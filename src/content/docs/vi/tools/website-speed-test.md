---
title: Kiểm tra tốc độ website
description: Kiểm tra tốc độ website · Mini Panel v1.3.6
---

![Kiểm tra tốc độ website](../../../../assets/screenshots/vi/website-speed-test.webp)

Mở Website Speed Test từ menu chính, chọn tên miền và thiết bị Mobile hoặc Desktop rồi chạy kiểm tra. Kết quả từ máy chủ gồm mã HTTP, thời gian DNS, TTFB (thời gian tới byte đầu tiên), tổng thời gian và số byte phản hồi. Đây không phải thời gian tải toàn bộ trang trong trình duyệt. Bật CheckHost để xem mã HTTP và thời gian từ các khu vực khác.

## PageSpeed Insights

Quản trị viên bật PageSpeed Insights API trong Google Cloud Console, tạo API key tại Credentials, giới hạn key cho API này rồi lưu tại mục PageSpeed API key trong panel. Bật PageSpeed Insights để xem điểm Lighthouse (hiệu năng, khả năng tiếp cận, thực hành tốt, SEO) và các chỉ số có sẵn LCP, CLS, TBT, INP, FCP, Speed Index. Chỉ số thiếu không có nghĩa là 0. Sau khi chạy, xuất CSV hoặc HTML.

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
