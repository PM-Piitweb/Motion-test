Vue CRUD Dashboard - คู่มือการติดตั้ง
==================================================

โปรเจกต์นี้เป็น **แอป Vue 3 + TailwindCSS** พร้อมคุณสมบัติ:

*   CRUD สำหรับ Products & Categories
*   ฟอร์มแบบ Modal พร้อม Alert
*   Responsive รองรับทุกขนาดหน้าจอ
*   Table & Grid view
*   ปุ่มย้อนกลับ
*   Swiper/SwiperSlide สำหรับแบนเนอร์และสไลเดอร์สินค้า/หมวดหมู่  

คู่มือนี้จะแนะนำ **วิธีติดตั้งและรันโปรเจกต์ทั้งหมด** สำหรับผู้ตรวจสอบ

ความต้องการของระบบ
------------------
*   Node.js >= 18
*   npm >= 9 (หรือใช้ yarn)
*   Vue 3
*   TailwindCSS
*   Axios
*   Swiper (ติดตั้งใน dependencies แล้ว)
*   REST API backend (แนะนำ Node.js/Express + MongoDB)

1\. Clone Repository
--------------------
```
git clone <your-repo-url>
cd <project-folder>
```

2\. ติดตั้ง Frontend Dependencies
---------------------------------
```
npm install
หรือ
yarn install
```


รวมถึง:
*   vue
*   vue-router
*   axios
*   tailwindcss
*   swiper

3\. ตัวแปรสภาพแวดล้อม (Environment Variables)
---------------------------------------------

สร้างไฟล์ .env ในโฟลเดอร์ root:
```
VITE_API_BASE_URL=http://localhost:5000/api
```
> ปรับ URL ถ้า backend รันบนพอร์ตอื่น

4\. ตั้งค่า Backend
-------------------
ถ้า backend มีอยู่ด้วย:

1.  ติดตั้ง dependencies ของ backend:
```
cd backend
npm install
```

2.  สร้างไฟล์ .env สำหรับ backend:
```
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxx.mongodb.net/mydb
```
* ใช้ MongoDB Atlas
* ต้องสร้าง cluster เอง
* ต้อง whitelist IP

3. ขั้นตอน Setup Database (ภาษาคน)
ตัวอย่าง:
* Create MongoDB Atlas account
* Create a new cluster
* Create database user
* Whitelist IP (0.0.0.0/0 for testing)
* Copy connection string to .env


4.  รัน backend:
```
npm run dev
หรือ
node server.js
```

Backend endpoints ที่ต้องมี:

### Products
*   GET /products
*   POST /product
*   PUT /product/:id
*   DELETE /product/:id    

### Categories
*   GET /categories 
*   POST /category
*   PUT /category/:id
*   DELETE /category/:id

5\. การตั้งค่า Frontend
-----------------------
1.  กำหนด API ใน src/services/api.js:
```
import axios from 'axios'
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
})
export default api
```

2.  รัน frontend:
```
npm run dev
หรือ
yarn dev
```

3.  เปิดแอปในเบราว์เซอร์:
```
http://localhost:5173
```
 
6\. การใช้งาน
-------------
*   SwiperSlide ใช้สำหรับแบนเนอร์และสไลเดอร์สินค้า/หมวดหมู่ รองรับทั้ง Desktop & Mobile
*   สลับดู Products / Categories ได้
*   เพิ่ม/แก้ไข/ลบ Products & Categories ได้
*   ปุ่มย้อนกลับนำกลับไปหน้าก่อนหน้า
*   ออกแบบ Responsive ด้วย TailwindCSS
*   หากไม่มีข้อมูล จะแสดงข้อความ “No products/categories.”

7\. หมายเหตุเพิ่มเติม
---------------------
*   ตรวจสอบให้ MongoDB รันอยู่
*   หากรัน frontend และ backend แยกกัน ต้องเปิด CORS ใน backend
*   ใช้ TailwindCSS หากแก้ไขสไตล์ ต้อง rebuild frontend
