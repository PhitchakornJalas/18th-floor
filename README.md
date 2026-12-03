# 18th-floor
**แพลตฟอร์มเว็บบอร์ดสำหรับพูดคุย ปรึกษา แลกเปลี่ยนความรู้ และอัปเดตข่าวสาร สำหรับชาวชั้น 18 <br>ภาควิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยศรีนครินทรวิโรฒ**

## Key Features
* **การแยกห้องพูดคุย :** จัดหมวดหมู่กระทู้ตามความสนใจ เช่น พูดคุยทั่วไป, ไอที & เทคโนโลยี, เขียนโปรแกรม / Dev และเกี่ยวกับรายวิชา พร้อมระบบแสดงกระทู้แนะนำ และประกาศข่าวสาร
* **การตั้งกระทู้ :** สร้างกระทู้ใหม่ เลือกหมวดหมู่ห้อง เขียนเนื้อหา และกำหนด **Tags** เพื่อให้ง่ายต่อการค้นหาและจัดกลุ่ม
* **ระบบความคิดเห็นและตอบกลับย่อย :** ร่วมแสดงความคิดเห็นในแต่ละกระทู้ พร้อมฟีเจอร์ **ตอบกลับย่อย** ภายในคอมเมนต์เพื่อการสนทนา
* **การโต้ตอบและแสดงความรู้สึก :** รองรับการกด Action ได้ทั้งในระดับตัวกระทู้หลักและในแต่ละความคิดเห็น
* **การค้นหาข้อมูล :** ค้นหากระทู้จากคำสำคัญ ชื่อผู้ตั้งกระทู้ หรือกรองดูเฉพาะห้องที่สนใจ

## Use Case Diagram
<img src="UseCaseDiagram.png" alt="Use Case Diagram" width="500" />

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
```
                              [User]
                                 │
              ┌──────────────────┴──────────────────┐
              │ Loads UI (HTTP)                     │ Interacts (HTTP)
              ▼                                     ▼
┌───────────────────────────────────────────────────────────────────┐
│ 18th-floor [Software System]                                      │
│                                                                   │
│  [Tier 1: Presentation Layer]                                     │
│  ┌──────────────────────────┐       ┌──────────────────────────┐  │
│  │ 📁 Static Content        │──────▶│ 🖥️ Single-Page App (UI)  │  │
│  │ (Vite Build: HTML/CSS/JS)│       │ (React.js + TypeScript)  │  │
│  └──────────────────────────┘       └─────────────┬────────────┘  │
│                                                   │ JSON / HTTP   │
│  [Tier 2: Application / Domain Layer]             ▼               │
│                                     ┌──────────────────────────┐  │
│                                     │ ⚙️ Backend REST API      │  │
│                                     │ (C# / ASP.NET Core)      │  │
│                                     └─────────────┬────────────┘  │
│                                                   │ EF Core (SQL) │
│  [Tier 3: Data Layer]                             ▼               │
│                                     ┌──────────────────────────┐  │
│                                     │ 🗄️ Relational Database   │  │
│                                     │ (PostgreSQL)             │  │
│                                     └──────────────────────────┘  │
└───────────────────────────────────────────────────────────────────┘
```

## Database Diagram
<img src="DatabaseDiagram.png" alt="Use Case Diagram" width="1000" />

## Database Dictionary
### 1. `Users`
เก็บข้อมูลบัญชีผู้ใช้งานและชื่อที่แสดงผลในระบบเว็บบอร์ด

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสประจำตัวผู้ใช้งาน |
| `Username` | `VARCHAR(50)` | `UNIQUE`, `NOT NULL` | ชื่อบัญชีสำหรับเข้าสู่ระบบ |
| `Password` | `VARCHAR(255)` | `NOT NULL` | รหัสผ่านสำหรับเข้าสู่ระบบ |
| `DisplayName` | `VARCHAR(100)` | `NOT NULL` | ชื่อที่แสดงผลบนหน้ากระทู้และคอมเมนต์ |

---

### 2. `Images`
เก็บข้อมูลไฟล์รูปภาพที่อัปโหลดเข้าสู่ระบบ เพื่อนำไปใช้อ้างอิงเป็นรูปปกห้องพูดคุย รูปประกอบกระทู้ หรือรูปประกอบความคิดเห็น

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสประจำตัวรูปภาพ |
| `FileName` | `VARCHAR(255)` | `NOT NULL` | ชื่อไฟล์รูปภาพ |
| `FileUrl` | `VARCHAR(500)` | `NOT NULL` | URL หรือ Relative Web Path สำหรับเรียกแสดงผลรูปภาพผ่าน HTTP (เช่น `/uploads/pic.jpg`) |
| `UploadedAt` | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()` | วันและเวลาที่อัปโหลดรูปภาพ |

---

### 3. `Categories`
เก็บข้อมูลห้องหลักสำหรับจัดหมวดหมู่กระทู้

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสประจำตัวหมวดหมู่ |
| `Name` | `VARCHAR(100)` | `UNIQUE`, `NOT NULL` | ชื่อห้องพูดคุยภาษาไทย (เช่น พูดคุยทั่วไป, เขียนโปรแกรม) |
| `Slug` | `VARCHAR(50)` | `UNIQUE`, `NOT NULL` | รหัสข้อความภาษาอังกฤษสำหรับอ้างอิงใน URL (เช่น `general`, `dev`) |
| `CoverImageId` | `INT` | `FOREIGN KEY`, `NULL` | อ้างอิงรหัสรูปภาพหน้าปกห้องพูดคุยจากตาราง `Images(Id)` (`ON DELETE SET NULL`) |

---

### 4. `Topics`
เก็บเนื้อหาหลักของกระทู้ที่ผู้ใช้งานตั้งขึ้น

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสประจำตัวกระทู้ |
| `Title` | `VARCHAR(200)` | `NOT NULL` | หัวข้อกระทู้ |
| `Content` | `TEXT` | `NOT NULL` | รายละเอียดเนื้อหาของกระทู้ |
| `Views` | `INT` | `NOT NULL`, `DEFAULT 0` | จำนวนครั้งที่มีผู้เข้าเปิดอ่านกระทู้ |
| `CreatedAt` | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()` | วันและเวลาที่สร้างกระทู้ |
| `UpdatedAt` | `TIMESTAMPTZ` | `NULL` | วันและเวลาที่แก้ไขล่าสุด (เป็น `NULL` หากยังไม่เคยถูกแก้ไข) |
| `CategoryId` | `INT` | `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสห้องพูดคุยจากตาราง `Categories(Id)` (`ON DELETE RESTRICT`) |
| `AuthorId` | `INT` | `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสผู้ตั้งกระทู้จากตาราง `Users(Id)` (`ON DELETE CASCADE`) |

---

### 5. `TopicImages`
ตารางกลางสำหรับจัดการความสัมพันธ์แบบ Many-to-Many ระหว่างกระทู้และรูปภาพประกอบ

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `TopicId` | `INT` | `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสกระทู้จากตาราง `Topics(Id)` (`ON DELETE CASCADE`) |
| `ImageId` | `INT` | `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสรูปภาพจากตาราง `Images(Id)` (`ON DELETE CASCADE`) |
| `SortOrder` | `INT` | `NOT NULL`, `DEFAULT 0` | ลำดับการแสดงผลของรูปภาพภายในกระทู้ |

---

### 6. `Tags`
เก็บรายการคำค้นย่อยหรือแฮชแท็กสำหรับติดป้ายกำกับกระทู้ข้ามหมวดหมู่

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสประจำตัวป้ายกำกับ |
| `Name` | `VARCHAR(50)` | `UNIQUE`, `NOT NULL` | ชื่อป้ายกำกับ (เช่น `labweek1`, `midterm ตึงๆ`) |

---

### 7. `TopicTags`
ตารางกลางสำหรับจัดการความสัมพันธ์แบบ Many-to-Many ระหว่างกระทู้และป้ายกำกับ

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `TopicId` | `INT` | `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสกระทู้จากตาราง `Topics(Id)` (`ON DELETE CASCADE`) |
| `TagId` | `INT` | `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสป้ายกำกับจากตาราง `Tags(Id)` (`ON DELETE CASCADE`) |

---

### 8. `Comments`
เก็บข้อมูลความคิดเห็นหลักใต้กระทู้และความคิดเห็นตอบกลับย่อย

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสประจำตัวความคิดเห็น |
| `Content` | `TEXT` | `NOT NULL` | ข้อความแสดงความคิดเห็น |
| `CreatedAt` | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()` | วันและเวลาที่ส่งความคิดเห็น |
| `UpdatedAt` | `TIMESTAMPTZ` | `NULL` | วันและเวลาที่แก้ไขล่าสุด (เป็น `NULL` หากยังไม่เคยถูกแก้ไข) |
| `TopicId` | `INT` | `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสกระทู้จากตาราง `Topics(Id)` (`ON DELETE CASCADE`) |
| `AuthorId` | `INT` | `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสผู้แสดงความคิดเห็นจากตาราง `Users(Id)` (`ON DELETE CASCADE`) |
| `ParentCommentId` | `INT` | `FOREIGN KEY`, `NULL` | อ้างอิง `Comments(Id)` กรณีเป็นการตอบกลับคอมเมนต์ย่อย (เป็น `NULL` หากเป็นคอมเมนต์หลัก) |

---

### 9. `CommentImages`
ตารางกลางสำหรับจัดการความสัมพันธ์แบบ Many-to-Many ระหว่างความคิดเห็นและรูปภาพประกอบ

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `CommentId` | `INT` | `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสความคิดเห็นจากตาราง `Comments(Id)` (`ON DELETE CASCADE`) |
| `ImageId` | `INT` | `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสรูปภาพจากตาราง `Images(Id)` (`ON DELETE CASCADE`) |
| `SortOrder` | `INT` | `NOT NULL`, `DEFAULT 0` | ลำดับการแสดงผลของรูปภาพภายในความคิดเห็น |

---

### 10. `ReactionTypes`
ตารางข้อมูลหลักเก็บรายการอีโมจิและความรู้สึกที่ระบบรองรับ

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสประจำตัวประเภทความรู้สึก |
| `Code` | `VARCHAR(20)` | `UNIQUE`, `NOT NULL` | รหัสอ้างอิงในระบบ (เช่น `like`, `love`, `haha`, `wow`, `sad`) |
| `Label` | `VARCHAR(50)` | `NOT NULL` | คำอธิบายความรู้สึกภาษาไทย (เช่น ถูกใจ, รักเลย, ฮ่าๆ) |
| `Emoji` | `VARCHAR(50)` | `NOT NULL` | สัญลักษณ์ที่แสดงผลบนหน้าเว็บ |

---

### 11. `Reactions`
เก็บประวัติการกดแสดงความรู้สึกของผู้ใช้งานต่อกระทู้หรือความคิดเห็น

| Column | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `Id` | `SERIAL (INT)` | `PRIMARY KEY`, `NOT NULL` | รหัสรายการกดแสดงความรู้สึก |
| `ReactionTypeId` | `INT` | `FOREIGN KEY`, `NOT NULL` | อ้างอิงประเภทความรู้สึกจากตาราง `ReactionTypes(Id)` (`ON DELETE RESTRICT`) |
| `UserId` | `INT` | `FOREIGN KEY`, `NOT NULL` | อ้างอิงรหัสผู้กดจากตาราง `Users(Id)` (`ON DELETE CASCADE`) |
| `TopicId` | `INT` | `FOREIGN KEY`, `NULL` | อ้างอิงรหัสกระทู้จาก `Topics(Id)` (เป็น `NULL` หากเป็นการกดให้คอมเมนต์) |
| `CommentId` | `INT` | `FOREIGN KEY`, `NULL` | อ้างอิงรหัสคอมเมนต์จาก `Comments(Id)` (เป็น `NULL` หากเป็นการกดให้กระทู้) |

## Project Structure
```text
18th-floor/
├── database/                         # สคริปต์ฐานข้อมูล PostgreSQL
│   ├── setup_table.sql               # สร้างโครงสร้างตารางทั้งหมด 11 ตาราง + Constraints & Indexes
│   └── insert_data.sql               # ข้อมูลตั้งต้น (Seed Data) สำหรับทดสอบระบบ
│
├── server/                           # ฝั่ง Backend (ASP.NET Core Web API + EF Core)
│   └── Floor18.Api/
│       ├── Controllers/              # จัดการ RESTful API Endpoints
│       │   ├── AuthController.cs     # เข้าสู่ระบบและดึงข้อมูลผู้ใช้งาน
│       │   ├── CategoriesController.cs # ดึงรายการห้องพูดคุย รูปปก และจำนวนกระทู้
│       │   ├── TopicsController.cs   # จัดการกระทู้ แท็ก รีแอคชัน และระบบค้นหา/กรอง
│       │   ├── CommentsController.cs # จัดการคอมเมนต์หลัก ตอบกลับย่อย และรีแอคชันคอมเมนต์
│       │   └── ImagesController.cs   # อัปโหลดไฟล์รูปภาพ (Single & Multiple Upload)
│       │
│       ├── Data/
│       │   └── AppDbContext.cs       # ตั้งค่า EF Core DbContext และความสัมพันธ์ของตาราง
│       │
│       ├── DTOs/                     # Data Transfer Objects สำหรับ Request & Response
│       │   ├── AuthDtos.cs
│       │   ├── CategoryDtos.cs
│       │   ├── TopicDtos.cs
│       │   └── CommentDtos.cs
│       │
│       ├── Models/                   # Entity Models แมปตรงกับตารางใน PostgreSQL (10 Models)
│       │   ├── User.cs
│       │   ├── Image.cs
│       │   ├── Category.cs
│       │   ├── Topic.cs
│       │   ├── TopicImage.cs
│       │   ├── Tag.cs
│       │   ├── Comment.cs
│       │   ├── CommentImage.cs
│       │   ├── ReactionType.cs
│       │   └── Reaction.cs
│       │
│       ├── wwwroot/
│       │   └── uploads/              # โฟลเดอร์เก็บรูปภาพตั้งต้นและรูปที่ผู้ใช้อัปโหลดจริง
│       │
│       ├── appsettings.json          # ตั้งค่า Connection String เชื่อมต่อ PostgreSQL
│       ├── Floor18.Api.http          # ไฟล์สำหรับยิงทดสอบ API Endpoints ทั้งหมด
│       └── Program.cs                # ตั้งค่า Services, CORS, Static Files และ Middleware
│
├── client/                           # ฝั่ง Frontend (React + TypeScript + Vite)
│   └── src/
│       ├── pages/                    # หน้าจอหลักของแอปพลิเคชัน
│       │   ├── LoginPage.tsx         # หน้าเข้าสู่ระบบ
│       │   ├── LoginPage.css
│       │   ├── DashboardPage.tsx     # หน้าฟีดกระทู้ ห้องพูดคุย แท็กยอดนิยม และค้นหา
│       │   ├── DashboardPage.css
│       │   ├── CreateTopicPage.tsx   # หน้าตั้งกระทู้ใหม่ พร้อมแนบรูปภาพและแท็ก
│       │   ├── CreateTopicPage.css
│       │   ├── TopicDetailPage.tsx   # หน้าอ่านกระทู้ รีแอคชัน คอมเมนต์ซ้อนชั้น และแก้ไข/ลบ
│       │   └── TopicDetailPage.css
│       │
│       ├── api.ts                    # ศูนย์รวม API Base URL, TypeScript Interfaces และ Helper Functions
│       ├── App.tsx                   # จัดการ Session ผู้ใช้ (localStorage) และเปลี่ยนหน้า (Routing)
│       ├── index.css                 # ธีมสีหลักและ Global Styles
│       └── main.tsx                  # จุดเริ่มต้นการทำงานของ React
│
└── README.md                         # เอกสารอธิบายโปรเจกต์ คู่มือติดตั้ง และ Database Dictionary
```

## Getting Started

ทำตามขั้นตอนต่อไปนี้เพื่อติดตั้งและรันโปรเจกต์ **18th-floor** บนเครื่องของคุณ

---

### 1. ตั้งค่าฐานข้อมูล
1. เปิดโปรแกรม **pgAdmin 4** และสร้างฐานข้อมูลใหม่ชื่อ **`floor18_db`**
2. คลิกขวาที่ `floor18_db` > เลือก **Query Tool**
3. เปิดและรันไฟล์ **`database/setup_table.sql`** เพื่อสร้างโครงสร้างตารางทั้ง 11 ตาราง
4. เปิดและรันไฟล์ **`database/insert_data.sql`** เพื่อเพิ่มข้อมูลตั้งต้นสำหรับทดสอบระบบ

---

### 2. ตั้งค่าการเชื่อมต่อฝั่ง Backend (`appsettings.json`)
เข้าไปที่โฟลเดอร์ `server/Floor18.Api` และสร้างไฟล์ **`appsettings.json`** (หรือแก้ไขจากไฟล์ตัวอย่าง) โดยระบุ `Username` และ `Password` ของ PostgreSQL ให้ถูกต้อง:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=floor18_db;Username=your_username;Password=your_password"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

---

### 3. รันระบบ (Run Application)

เปิด Terminal แยกเป็น 2 หน้าต่างเพื่อรันทั้งฝั่ง Backend และ Frontend พร้อมกัน:

#### 🔹 Terminal 1: รัน Backend (ASP.NET Core Web API)
```bash
cd server/Floor18.Api
dotnet run
```
> ระบบ API จะพร้อมใช้งานที่ `http://localhost:5068`

#### 🔹 Terminal 2: รัน Frontend (React + Vite)
```bash
cd client
npm install
npm run dev
```
> เปิดเบราว์เซอร์ไปที่ `http://localhost:5173` เพื่อเริ่มใช้งานเว็บบอร์ด
