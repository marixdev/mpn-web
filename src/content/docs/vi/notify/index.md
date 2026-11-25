---
title: Cảnh báo Telegram
description: Nhận tin Telegram khi máy chủ hoặc website có sự cố, cho một máy hay nhiều máy.
---

![Trang Telegram](../../../../assets/screenshots/vi/notify.png)

Mini Panel có thể nhắn Telegram khi có sự cố: một dịch vụ ngừng, website không trả lời, ổ đĩa sắp đầy, hoặc có người đăng nhập từ địa chỉ mới. Một panel làm **máy trung tâm**. Máy này giữ bot, nhận báo cáo của các máy chủ khác (**máy con**) và gửi tin của tất cả vào một chat.

Cảnh báo chạy trong dịch vụ riêng `mpn-notify`, nên vẫn hoạt động khi panel khởi động lại hay cập nhật.

## Đặt máy trung tâm

1. Trên Telegram, nhắn `/newbot` cho [@BotFather](https://t.me/BotFather) và làm theo hướng dẫn. Bạn sẽ nhận được token.
2. Mở **Telegram** trên menu của panel. Ở mục **Máy này là máy trung tâm**, dán token, đặt tên máy và chọn ngôn ngữ của tin nhắn.
3. Nhắn `/start` cho bot. Muốn gửi vào nhóm thì thêm bot vào nhóm rồi gửi `/start` trong nhóm.
4. Tải lại trang, chọn chat rồi bấm **Gửi cảnh báo vào chat này**. Một tin thử sẽ đến.

Nếu chỉ có một máy chủ thì làm đến đây là xong.

## Thêm máy chủ

1. Trên máy trung tâm, ở mục **Thêm máy**, nhập tên máy mới và địa chỉ panel của máy trung tâm mà máy kia truy cập được (ví dụ `https://203.0.113.10:2610`). Bấm **Tạo mã ghép nối**.
2. Chép mã. Mã chỉ hiện một lần, dùng được một lần và hết hạn sau 1 giờ.
3. Trên máy kia, mở **Telegram**, dán mã vào mục **Máy này báo về một máy trung tâm** rồi bấm **Kết nối**.

Máy con báo về mỗi phút. Mã chứa dấu vân tay chứng chỉ của máy trung tâm, nên chứng chỉ tự ký vẫn dùng được và không máy nào khác giả làm máy trung tâm được. Máy kia phải mở được cổng panel của máy trung tâm qua HTTPS.

Trang của máy trung tâm liệt kê mọi máy kèm CPU, RAM, ổ đĩa, phiên bản và lần báo cuối. **Gỡ máy** sẽ thu hồi khóa của máy đó.

## Báo những gì

| Loại | Khi nào |
| --- | --- |
| Tài nguyên | CPU hoặc RAM vượt ngưỡng nhiều phút liền (mặc định 90% trong 5 phút), ổ đĩa vượt ngưỡng (mặc định 90%) |
| Dịch vụ | nginx, PHP-FPM, cơ sở dữ liệu, mail hoặc fail2ban ngừng |
| Website | website không trả lời qua nginx, kiểm tra 2 phút một lần |
| Bảo mật | đăng nhập từ IP mới, nhiều lần đăng nhập sai, fail2ban chặn một địa chỉ |
| Vận hành | sao lưu thành công hoặc lỗi, chứng chỉ sắp hết hạn hoặc gia hạn lỗi, có bản Mini Panel mới |
| Thay đổi quan trọng | các dòng có nhãn Quan trọng trong [nhật ký hoạt động](/vi/activity/) |

Một sự cố phải thấy ở hai lần kiểm tra liên tiếp mới được gửi, nên trục trặc thoáng qua không bị báo. Bạn nhận một tin khi sự cố bắt đầu, một tin nhắc mỗi 30 phút khi sự cố còn, và một tin khi hết.

Ngưỡng và loại tin đặt một lần trên máy trung tâm, ở mục **Báo những gì**. Mỗi máy có thể có ngưỡng riêng: bấm **Chỉnh** ở dòng của máy đó.

## Khi một máy im lặng

- Máy con không báo về trong **3 phút** sẽ bị báo là mất liên lạc, và có tin khi nó trở lại.
- Khi chính máy trung tâm ngừng, mỗi máy con nhận ra sau 3 phút và tự gửi cảnh báo lên Telegram bằng bot mà máy trung tâm đã chia sẻ. Khi máy trung tâm trả lời lại, máy con báo một lần.

## Lệnh của bot

Nhắn `/status` cho bot trong chat đã chọn để xem tóm tắt mọi máy. Bot chỉ trả lời chat đó.

## Tắt cảnh báo

Ở mục **Tắt cảnh báo**, gõ `off` rồi xác nhận. Trên máy trung tâm, bot ngừng gửi và báo cáo của máy con sẽ lỗi; danh sách máy con vẫn được giữ. Trên máy con, máy ngừng báo về; hãy gỡ máy đó trên máy trung tâm.

Token chỉ lưu trong `/etc/mpn/notify.json`, chỉ root đọc được. Máy con giữ một bản để tự gửi khi máy trung tâm ngừng.
