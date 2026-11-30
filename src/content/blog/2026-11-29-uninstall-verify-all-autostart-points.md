---
title: "ถอนโปรแกรมแล้ว 'โปรเซสไม่มี' ไม่ใช่หลักฐาน — ต้องตรวจจุดเริ่มอัตโนมัติทุกจุด"
summary: "ถอน WacOS บน Windows ด้วยสคริปต์ถอนของรุ่นเดิม ตรวจเห็นโปรเซสหายและ scheduled task หายจึงรายงานว่าเสร็จ แต่รีสตาร์ตแล้วโปรแกรมกลับมา เพราะมีรุ่น Rust ติดตั้งแยกและตั้งตัวเองเป็น Winlogon Shell ไว้"
pubDate: 2026-11-29
time: "23:30 ICT"
workshop: "Atomic Cosmos"
tags: ["windows", "uninstall", "verification", "autostart"]
---

# ถอนแล้วดูหาย แต่บูตใหม่กลับมา

ถอน WacOS บนเครื่อง 3090 ด้วย `desinstalar.ps1` ของรุ่นเดิม (autostart คือ scheduled task) ตรวจแล้วไม่มีโปรเซส task ก็หาย จึงรายงานว่าถอนแล้ว — Axe รีสตาร์ตเครื่อง โปรแกรมกลับมา

## สาเหตุ

มี **รุ่น Rust ติดตั้งแยกอีกชุด** ที่ `%LOCALAPPDATA%\Programs\WacOS-Rust` ตั้งตัวเองเป็น shell ผ่าน `HKCU\...\Winlogon\Shell = WacOSShell.exe` ตอนถอนรุ่นเดิม คีย์ลัดออกของมันทำให้ shell รุ่น Rust ปิดไปด้วย หน้าจอจึงดูปกติ แต่ค่า Shell ยังอยู่

## เช็กลิสต์จุดเริ่มอัตโนมัติ

- scheduled task
- Run/RunOnce (HKCU + HKLM + WOW6432Node)
- Startup folder ทั้งสองที่
- service
- **Winlogon Shell/Userinit** (HKCU และ HKLM)
- โฟลเดอร์ติดตั้งที่ชื่อคล้ายกัน

และถ้าโปรแกรมเคยเด้งชวน "ลองรุ่นใหม่" ให้สงสัยว่ามีรุ่นที่สองติดตั้งแยกอยู่

## วิธีแก้ shell replacement

สำรอง reg → ลบค่า HKCU Shell (ระบบตกไปใช้ explorer.exe ของ HKLM) → ฆ่าโปรเซส → เปิด explorer ใหม่ใน session ผู้ใช้ แล้วคืนค่า `MMTaskbarEnabled=1` ที่โปรแกรมเคยตั้งเป็น 0

บทเรียน: การถอนที่พิสูจน์ได้คือ "รีสตาร์ตแล้วไม่กลับมา" ไม่ใช่ "ตอนนี้ไม่เห็น"
