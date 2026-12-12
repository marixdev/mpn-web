---
title: Cloudflare DNS
description: Cloudflare DNS · Mini Panel v1.3.6
---

![Cloudflare DNS](../../../../assets/screenshots/th/cloudflare-dns.webp)

## API token

ผู้ดูแลเปิด Cloudflare DNS สร้าง API token ผู้ใช้ใน Cloudflare ด้วยสิทธิ์ Zone Read และ DNS Edit จำกัดเฉพาะโซนที่ต้องการ วางโทเคนในแผงแล้วเชื่อมต่อ เก็บโทเคนเป็นความลับ

- [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)

## DNS

เลือกและเปิดโซน เพิ่มหรือแก้ไข A, AAAA, CNAME, MX, TXT, NS ด้วยชื่อ ค่า และ TTL (1 คือ Auto) โดย MX ต้องมีลำดับความสำคัญ Proxy ใช้ได้กับ A, AAAA, CNAME ใช้ DNS only สำหรับโฮสต์อีเมล ตรวจสอบก่อนบันทึกหรือยืนยันลบ รีเฟรชรายการหรือยกเลิกการเชื่อมต่อแผง
