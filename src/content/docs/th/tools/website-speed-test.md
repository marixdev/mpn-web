---
title: ทดสอบความเร็วเว็บไซต์
description: ทดสอบความเร็วเว็บไซต์ · Mini Panel v1.3.6
---

![ทดสอบความเร็วเว็บไซต์](../../../../assets/screenshots/th/website-speed-test.webp)

เปิด Website Speed Test จากเมนูหลัก เลือกโดเมนและมือถือหรือเดสก์ท็อป แล้วเริ่มทดสอบ ผลแสดงสถานะ HTTP เวลา DNS, TTFB (เวลาถึงไบต์แรก) เวลารวมและจำนวนไบต์ตอบกลับ ไม่ใช่เวลาโหลดทั้งหน้าในเบราว์เซอร์ เปิด CheckHost เพื่อดูผลจากภูมิภาคอื่น

## PageSpeed Insights

ผู้ดูแลเปิด PageSpeed Insights API ใน Google Cloud Console สร้างคีย์ที่ Credentials จำกัดให้ใช้กับ API นี้และบันทึกในแผง เปิด PageSpeed Insights เพื่อดูคะแนน Lighthouse ด้านประสิทธิภาพ การเข้าถึง แนวปฏิบัติที่ดี SEO และค่า LCP, CLS, TBT, INP, FCP, Speed Index ที่มีอยู่ ค่าที่ไม่มีไม่ใช่ศูนย์ ส่งออก CSV หรือ HTML ได้

- [Google Cloud Console](https://console.cloud.google.com/apis/library/pagespeedonline.googleapis.com)
- [Credentials](https://console.cloud.google.com/apis/credentials)
