# 18th-floor
**แพลตฟอร์มเว็บบอร์ดสำหรับพูดคุย ปรึกษา แลกเปลี่ยนความรู้ และอัปเดตข่าวสาร สำหรับชาวชั้น 18 <br>ภาควิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยศรีนครินทรวิโรฒ**

## Key Features
* **การแยกห้องพูดคุย :** จัดหมวดหมู่กระทู้ตามความสนใจ เช่น พูดคุยทั่วไป, ไอที & เทคโนโลยี, เขียนโปรแกรม / Dev และเกี่ยวกับรายวิชา พร้อมระบบแสดงกระทู้แนะนำ และประกาศข่าวสาร
* **การตั้งกระทู้ :** สร้างกระทู้ใหม่ เลือกหมวดหมู่ห้อง เขียนเนื้อหา และกำหนด **Tags** เพื่อให้ง่ายต่อการค้นหาและจัดกลุ่ม
* **ระบบความคิดเห็นและตอบกลับย่อย :** ร่วมแสดงความคิดเห็นในแต่ละกระทู้ พร้อมฟีเจอร์ **ตอบกลับย่อย** ภายในคอมเมนต์เพื่อการสนทนา
* **การโต้ตอบและแสดงความรู้สึก :** รองรับการกด Action ได้ทั้งในระดับตัวกระทู้หลักและในแต่ละความคิดเห็น
* **การค้นหาข้อมูล :** ค้นหากระทู้จากคำสำคัญ ชื่อผู้ตั้งกระทู้ หรือกรองดูเฉพาะห้องที่สนใจ

## Use Case Diagram
<iframe src="https://mermaid.live/embed?theme=redux-color&look=classic&mode=light#pako:eNqNVN1qE0EUfpVhQiCBTUmixbgtAdvqVa_6c2OnyHb3bBK62QmzG9vQFowEWsEboaG2hUrVIigF_8DZt5lH8BFkzmyyiUHpXiTn5ztnz5zvmz2gLveA2tQP-J7bdERMVtdYSAgh-TxRsq_kDyW_KHmu5Cl55MZcmOxmBKJQYPT3uzcf0WG0WGThROlLJW-VvFDJC7SHSn5Q8quOyAtSWO9FMbTJEu-GniN6RVMYdXcawuk0SZreYrRSi5slP-BckEKl9qTI6LbB6sdrCXDjFg_JxlIWzax8Xs9Glp0IIjIa4FTJb3qGdXDIKjyHIMNvLj9b5Y1WWNhiFA1Gt4tT6SXB9yLQeWMRJ_R0J-E2yQbvtNxopmRZgBNjibEMbga2Bo6nQfr_3xA3TjFuPPsi3m5DiIDUxOnWoBP0ZsArEICZyljmlYQLktZmFRB6k8xqQj-r5BWKYqDkJyW_K3mtg3qx10peoXGu5FuVvFbyBAF9Ix-ikoGSl0q-R9DxmCCCOrvBaD8TGSmV6mNeZsOGhdm4WfVsXG93SqZ3OEDST1X7eD-G0CMFJc_0vdCLuFLyp0pOdJV2h9pN7Wslf2HqFt1LTJ2iazZyjvfLiPJMyQR3eoubSVRykm5_xDspzZXqh4wuLgKOUa8zepgdaVoDdwOnzP8fO7GroR5Yb2OIRzhGHQwwfoNM99HAI8tjRN7o000oJr3ncS-A0SX3W0Fg53zPr_pVK4oF3wU799ArV8u11C3ttby4aVc7-5bLAy7sXPle-UEFJpshyWkrf8cZ19o5r6yfO7Uyv27gRNEK-KTrrmPvUVv9jNtCbd4r359uW5mb_7vxwkTPsY6tsXKtsVatdOPWiHAro9PKyEpnWqAWbYiWR-1YdMGibRBtR7v0gNG4CW1g1GZUgNfdL-FAjFqMBpzvYgLn0Z-YI2rRjhM-5bw96iV4t9Gktu8EERz9Ac3ofVM" width="100%" height="480" style="border:0" loading="lazy" title="Mermaid diagram" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>

## Use Case 

### System: ```18th-floor(18F)```
### Actor:
```
- User
```

### Kite Level:
```
Participate in Community Discussion
  - System: 18F
  - Primary Actor: User
  - Goal Level: Kite Level

1. User LoginU
2. User Browse and Search Topics
3. User Create Topic
4. User Read Topic, React, Comment and Reply, or Delete Own Content
```

### Sea Level:
```
Login
  - System: 18F
  - Primary Actor: User
  - Goal Level: Sea Level

1. User กรอกชื่อผู้ใช้และรหัสผ่านที่หน้าเข้าสู่ระบบ
2. User กดปุ่มเข้าสู่ระบบ
3. ระบบตรวจสอบความถูกต้องของข้อมูล
4. ระบบพาเข้าสู่หน้าหลักของเว็บบอร์ด
```

```
Browse and Search Topics
  - System: 18F
  - Primary Actor: User
  - Goal Level: Sea Level

1. User เลือกหมวดหมู่ห้องพูดคุย หรือพิมพ์คำค้นหาในช่องค้นหา
2. ระบบดึงข้อมูลกระทู้ที่ตรงกับเงื่อนไขจากฐานข้อมูล
3. ระบบแสดงรายการกระทู้ที่เกี่ยวข้องบนหน้าจอ
```

```
Create Topic
  - System: 18F
  - Primary Actor: User
  - Goal Level: Sea Level

1. User กดปุ่มตั้งกระทู้ใหม่
2. ระบบแสดงแบบฟอร์มสำหรับสร้างกระทู้
3. User เลือกห้องพูดคุย กรอกหัวข้อ เนื้อหา และระบุแท็ก
4. User กดปุ่มเผยแพร่กระทู้
5. ระบบบันทึกข้อมูลกระทู้และแท็กลงฐานข้อมูล
6. ระบบพา User กลับไปยังหน้าหลักและแสดงกระทู้ใหม่
```

```
Read Topic
  - System: 18F
  - Primary Actor: User
  - Goal Level: Sea Level

1. User คลิกเลือกกระทู้ที่ต้องการอ่าน
2. ระบบอัปเดตยอดเข้าชม และดึงเนื้อหากระทู้พร้อมความคิดเห็นทั้งหมดมาแสดง
3. User กดปุ่มถูกใจที่ตัวกระทู้หรือความคิดเห็น
4. ระบบบันทึกสถานะการกดถูกใจและอัปเดตจำนวนบนหน้าจอ
```

```
React
  - System: 18F
  - Primary Actor: User
  - Goal Level: Sea Level
  - Trigger: เมื่อ User เปิดอ่านรายละเอียดกระทู้อยู่

1. User กดปุ่มรีแอคที่ตัวกระทู้หรือความคิดเห็น
2. ระบบบันทึกสถานะรีแอคและอัปเดตจำนวนบนหน้าจอ
```

```
Comment and Reply
  - System: 18F
  - Primary Actor: User
  - Goal Level: Sea Level
  - Trigger: เมื่อ User เปิดอ่านรายละเอียดกระทู้อยู่

1. User พิมพ์ข้อความลงในช่องแสดงความคิดเห็นหลัก หรือกดปุ่มตอบกลับใต้ความคิดเห็นที่มีอยู่
2. User กดปุ่มส่งข้อความ
3. ระบบบันทึกความคิดเห็นหรือการตอบกลับย่อยลงฐานข้อมูลโดยผูกกับกระทู้และคอมเมนต์ต้นทาง
ระบบแสดงความคิดเห็นใหม่ต่อท้ายรายการทันที
```

```
Delete Topic or Comment
  - System: 18F
  - Primary Actor: User
  - Goal Level: Sea Level
  - Trigger: เมื่อ User เปิดอ่านรายละเอียดกระทู้ที่เป็นเจ้าของกระทู้ หรือเป็นเจ้าของความคิดเห็นนั้น

1. User กดปุ่มลบที่กระทู้หรือความคิดเห็นของตนเอง
2. ระบบแสดงหน้าต่างยืนยันการลบ
3. User กดยืนยันการลบ
4. ระบบลบข้อมูลกระทู้หรือความคิดเห็นนั้นออกจากฐานข้อมูล
5. ระบบอัปเดตหน้าแสดงผล (หากลบกระทู้ให้พากลับหน้าหลัก หากลบความคิดเห็นให้นำรายการนั้นออกจากหน้าจอ)
```

## C4 Container

## Tech Stack & Architecture

## Project Structure

## Getting Started