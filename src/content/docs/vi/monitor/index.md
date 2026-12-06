---
title: Giám sát
description: Theo dõi CPU, bộ nhớ, ổ đĩa, mạng và dịch vụ của máy chủ.
---

![Trang Giám sát](../../../../assets/screenshots/vi/monitor.png)

Trang **Giám sát** hiển thị tình trạng bộ xử lý, bộ nhớ, ổ đĩa và mạng. Số liệu được lấy mỗi 30 giây. Panel giữ dữ liệu chi tiết của 24 giờ gần nhất và lưu lịch sử tối đa 30 ngày. Panel mới cài cần vài phút để có đủ hai lần đo trước khi biểu đồ xuất hiện.

## Khoảng thời gian

Có thể chọn **1 giờ**, **6 giờ**, **24 giờ**, **7 ngày** hoặc **30 ngày** để đổi phạm vi biểu đồ. Mỗi biểu đồ cũng có thể xem ở dạng bảng.

Dữ liệu trong 24 giờ gần nhất giữ nguyên độ chi tiết lấy mẫu 30 giây. Dữ liệu cũ hơn được gộp thành giá trị trung bình theo từng khoảng 5 phút để giảm dung lượng lưu trữ. Vì vậy, những đỉnh tăng giảm diễn ra rất ngắn trong dữ liệu cũ có thể đã được làm mượt.

## Các chỉ số

- **Bộ xử lý**: mức dùng CPU và số nhân.
- **Bộ nhớ**: mức đang dùng, không tính bộ nhớ đệm hệ thống có thể thu hồi; kèm swap.
- **Tải trung bình**: trong 1 phút, so với số nhân. Bằng số nhân là đầy tải. Nhãn: Bình thường, Khá cao, Quá tải.
- **Thời gian chạy**: từ lần khởi động gần nhất.
- **Ổ đĩa**: mức dùng từng phân vùng. Nhãn **Sắp đầy** và **Gần hết chỗ** báo sớm.
- **Mạng**: tốc độ nhận và gửi qua các card mạng thật.
- **Dịch vụ**: Đang chạy, Đã dừng hoặc Lỗi. Quản lý chi tiết ở [Dịch vụ](/vi/services/).
