# คู่มือการใช้งาน

**Node**: v22.11.0  
**Vue**: v3.5.21  
**Npm**: v11.5.2  
**Vite**: v7.1.5  

## 1. Docker
- สำหรับผู้ใช้ **Windows**: สามารถรัน `docker compose up -d` ได้เลย 
- สำหรับผู้ใช้ **Linux**: ก่อนรัน `docker compose up -d` ให้ตั้งสิทธิ์ไฟล์ด้วยคำสั่ง  
  ```bash
  chmod +x mysql-healthcheck.sh

## 2. URL
- Website หลังจาก build แล้วเข้าดูได้ที่: http://localhost:8080/
- Database (phpMyAdmin) เข้าดูได้ที่: http://localhost:8081/
    Username: root
    Password: clicknexttest

## 3. Website Login
- สามารถ login ได้ด้วย:
    Username: testuser@gmail.com
    Password: 123456