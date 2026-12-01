# 18th-floor
**แพลตฟอร์มเว็บบอร์ดสำหรับพูดคุย ปรึกษา แลกเปลี่ยนความรู้ และอัปเดตข่าวสาร สำหรับชาวชั้น 18 <br>ภาควิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยศรีนครินทรวิโรฒ**

## Key Features
* **การแยกห้องพูดคุย :** จัดหมวดหมู่กระทู้ตามความสนใจ เช่น พูดคุยทั่วไป, ไอที & เทคโนโลยี, เขียนโปรแกรม / Dev และเกี่ยวกับรายวิชา พร้อมระบบแสดงกระทู้แนะนำ และประกาศข่าวสาร
* **การตั้งกระทู้ :** สร้างกระทู้ใหม่ เลือกหมวดหมู่ห้อง เขียนเนื้อหา และกำหนด **Tags** เพื่อให้ง่ายต่อการค้นหาและจัดกลุ่ม
* **ระบบความคิดเห็นและตอบกลับย่อย :** ร่วมแสดงความคิดเห็นในแต่ละกระทู้ พร้อมฟีเจอร์ **ตอบกลับย่อย** ภายในคอมเมนต์เพื่อการสนทนา
* **การโต้ตอบและแสดงความรู้สึก :** รองรับการกด Action ได้ทั้งในระดับตัวกระทู้หลักและในแต่ละความคิดเห็น
* **การค้นหาข้อมูล :** ค้นหากระทู้จากคำสำคัญ ชื่อผู้ตั้งกระทู้ หรือกรองดูเฉพาะห้องที่สนใจ

## Use Case Diagram
flowchart LR
    %% กำหนด Actor
    User(("👤 User"))

    %% ขอบเขตระบบ (System Boundary)
    subgraph System ["18th-floor Webboard System (18F)"]
        direction TB
        
        %% Use Cases ระดับ Sea Level
        UC_Login(["Login"])
        UC_Browse(["Browse and Search Topics"])
        UC_Create(["Create Topic"])
        UC_Read(["Read Topic"])
        UC_React(["React"])
        UC_Comment(["Comment and Reply"])
        UC_Delete(["Delete Topic or Comment"])
    end

    %% เส้นความสัมพันธ์จาก Actor ไปยัง Use Case หลัก
    User --> UC_Login
    User --> UC_Browse
    User --> UC_Create
    User --> UC_Read

    %% ความสัมพันธ์แบบ Extend (ทำเพิ่มเติมเมื่อเปิดอ่านกระทู้อยู่)
    UC_React -.->|"<<extend>>"| UC_Read
    UC_Comment -.->|"<<extend>>"| UC_Read
    UC_Delete -.->|"<<extend>>"| UC_Read

    %% ตกแต่งสไตล์กล่องและเส้น
    style System fill:#fdf2f2,stroke:#9d0208,stroke-width:2px,color:#03071e
    style User fill:#ffba08,stroke:#d00000,stroke-width:2px,color:#03071e
    
    classDef ucStyle fill:#ffffff,stroke:#e85d04,stroke-width:1.5px,color:#03071e;
    class UC_Login,UC_Browse,UC_Create,UC_Read,UC_React,UC_Comment,UC_Delete ucStyle;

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