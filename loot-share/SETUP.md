# 🎯 Loot Share Setup Guide

## 1. สร้าง Google Sheet

- ไปที่ https://sheets.google.com และสร้าง Sheet ใหม่
- ตั้งชื่อ Sheet (เช่น "Loot Share")
- สร้าง 3 tabs (แผ่นงาน) โดยตั้งชื่อว่า: `rounds`, `participants`, `drops`
- คัดลอก **Spreadsheet ID** จาก URL: `https://docs.google.com/spreadsheets/d/<ID_HERE>/edit`

## 2. ตั้งค่า Google Cloud & Service Account

1. ไปที่ https://console.cloud.google.com
2. สร้าง Project ใหม่ (หรือใช้ project ที่มี)
3. ไปที่ **APIs & Services > Library**
4. ค้นหาและ **Enable** "Google Sheets API"
5. ไปที่ **APIs & Services > Credentials**
6. คลิก **Create Credentials > Service Account**
7. ตั้งชื่อ service account แล้วกด Create
8. คลิกที่ Service Account ที่สร้าง > **Keys** tab > **Add Key > Create New Key**
9. เลือก **JSON** แล้วกด Create — จะดาวน์โหลดไฟล์ JSON มา
10. เปิดไฟล์ JSON ที่ได้ จะมีค่าประมาณนี้:
    ```json
    {
      "type": "service_account",
      "project_id": "...",
      "private_key_id": "...",
      "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
      "client_email": "xxx@xxx.iam.gserviceaccount.com",
      ...
    }
    ```

## 3. แชร์ Sheet ให้ Service Account

- เปิด Google Sheet ที่สร้าง
- กด **Share** (ขวาบน)
- ใส่ `client_email` จาก JSON (เช่น `xxx@xxx.iam.gserviceaccount.com`)
- ให้สิทธิ์ **Editor**
- กด Send

## 4. สร้างไฟล์ .env.local

คัดลอกไฟล์ `.env.example` ไปเป็น `.env.local`:

```bash
cp .env.example .env.local
```

แล้วใส่ค่าจาก JSON:

```
GOOGLE_SHEET_ID=<Spreadsheet ID>
GOOGLE_SERVICE_ACCOUNT_EMAIL=<client_email>
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

**สำคัญ**: `GOOGLE_PRIVATE_KEY` ต้องครอบด้วย `"..."` (double quotes) เพราะมีขึ้นบรรทัดใหม่ (\n)

## 5. รัน!

```bash
npm run dev
```

เปิด `http://localhost:3000` ใน browser

## Deploy ขึ้น Vercel (ฟรี)

1. push ขึ้น GitHub
2. ไปที่ https://vercel.com
3. Import repo
4. ใส่ Environment Variables (GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY)
5. Deploy!
