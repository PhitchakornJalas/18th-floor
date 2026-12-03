-- 1. ล้างข้อมูลเก่าและรีเซ็ตเลข Serial Id ให้เริ่มที่ 1 ใหม่ทั้งหมด
TRUNCATE TABLE "Reactions", "Comments", "TopicTags", "Tags", "Topics", "Categories", "Users" RESTART IDENTITY CASCADE;

-- 2. เพิ่มข้อมูล Users (ผู้ใช้งาน)
INSERT INTO "Users" ("Username", "Password", "DisplayName") VALUES
('cs0001', '0x1', 'อาจารย์เองครับ'),
('cs0010', '0x2', 'ดาวเสาร์'),
('cs0011', '0x3', 'ใจฟู'),
('cs0100', '0x4', 'โอตาคุเถื่อน'),
('cs0101', '0x5', 'ป้าเก่งป้าสตรองมาก'),
('cs0110', '0x6', 'ปลาน้อย');

-- 3. Images

-- 4. Categories
INSERT INTO "Categories" ("Name", "Slug", "CoverImageId") VALUES
('พูดคุยทั่วไป', 'general', null),
('เทคโนโลยี', 'tech', null),
('เขียนโปรแกรม', 'dev', null),
('วิชา CP353', 'cp353', null);

