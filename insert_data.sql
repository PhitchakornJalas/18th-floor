-- 1. ล้างข้อมูลเก่าและรีเซ็ตเลข Serial Id ให้เริ่มที่ 1 ใหม่ทั้งหมด
TRUNCATE TABLE "Reactions", "ReactionTypes", "CommentImages", "Comments", "TopicTags", "Tags", "TopicImages", "Topics", "Categories", "Images", "Users"
RESTART IDENTITY CASCADE;

-- 2. เพิ่มข้อมูล Users (ผู้ใช้งาน)
INSERT INTO "Users" ("Username", "Password", "DisplayName") VALUES
('cs0001', '0x1', 'อาจารย์เองครับ'),
('cs0010', '0x2', 'ดาวเสาร์'),
('cs0011', '0x3', 'ใจฟู'),
('cs0100', '0x4', 'โอตาคุเถื่อน'),
('cs0101', '0x5', 'ป้าเก่งป้าสตรองมาก'),
('cs0110', '0x6', 'ปลาน้อย');

-- 3. Images
INSERT INTO "Images" ("FileName", "FileUrl") VALUES
('cover-general.jpg', '/uploads/cover-general.jpg'),
('cover-tech.jpg', '/uploads/cover-tech.jpg'),
('cover-dev.jpg', '/uploads/cover-dev.jpg'),
('cover-cp353.jpg', '/uploads/cover-cp353.jpg'),
('5.jpg', '/uploads/5.jpg'),
('6.jpg', '/uploads/6.jpg'),
('7.jpg', '/uploads/7.jpg');

-- 4. Categories
INSERT INTO "Categories" ("Name", "Slug", "CoverImageId") VALUES
('พูดคุยทั่วไป', 'general', 1),
('เทคโนโลยี', 'tech', 2),
('เขียนโปรแกรม', 'dev', 3),
('วิชา CP353 SASD', 'cp353', 4);

-- 5. Topics
INSERT INTO "Topics" ("Title", "Content", "Views", "CreatedAt", "CategoryId", "AuthorId") VALUES
('ยินดีต้อนรับสู่เว็บบอร์ด 18th-floor!', 'สวัสดีชาววิทย์คอมทุกคนครับ พื้นที่นี้สร้างขึ้นเพื่อแลกเปลี่ยนความรู้ พูดคุยเรื่องเรียน ไอที และเรื่องทั่วไป สามารถติด #Tag เพื่อให้ค้นหากระทู้ข้ามห้องได้ง่ายขึ้นนะครับ', 999, NOW() - INTERVAL '3 days', 1, 3),
('นำเสนอโปรเจค กลุ่ม 3', 'โปรเจคของพวกเรานะครับทำเกี่ยวกับ แพลตฟอร์มเว็บบอร์ดสำหรับพูดคุย ปรึกษา แลกเปลี่ยนความรู้ และอัปเดตข่าวสาร สำหรับชาวชั้น 18
ภาควิชาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยศรีนครินทรวิโรฒ โดยสมาชิกทีมมี 1.ดาวเสาร์ 2.ใจฟู 3.โอตาคุเถื่อน 4.ป้าเก่งป้าสตรองมาก 5.ปลาน้อย', 6, NOW(), 4, 3);

-- 6. TopicImages
INSERT INTO "TopicImages" ("TopicId", "ImageId", "SortOrder") VALUES
(1, 5, 1),
(1, 6, 2);

-- 7. Tags
INSERT INTO "Tags" ("Name") VALUES
('announcement'), ('welcome');

-- 8. TopicTags
INSERT INTO "TopicTags" ("TopicId", "TagId") VALUES
(1, 1), (1, 2);

-- 9. Comments
INSERT INTO "Comments" ("Content", "CreatedAt", "TopicId", "AuthorId", "ParentCommentId") VALUES
('เยี่ยมมากครับ ทำออกมาได้ดี แต่ว่า.....', NOW() + INTERVAL '1 hours', 2, 1, NULL),
('ขอบพระคุณมากค่ะอาจารย์', NOW() + INTERVAL '2 hours', 2, 2, 1),
('เริ่ด', NOW() + INTERVAL '3 hours', 2, 5, NULL);

-- 10. CommentImages
INSERT INTO "CommentImages" ("CommentId", "ImageId", "SortOrder") VALUES
(3, 7, 1);

-- 11. ReactionTypes
INSERT INTO "ReactionTypes" ("Code", "Label", "Emoji") VALUES
('like', 'ถูกใจ', 'fa-regular fa-thumbs-up'),
('love', 'รักเลย', 'fa-regular fa-heart'),
('haha', 'ฮ่าๆ', 'fa-regular fa-face-grin-squint-tears'),
('wow', 'ว้าว', 'fa-regular fa-face-surprise'),
('sad', 'เศร้า', 'fa-regular fa-face-sad-cry');

-- 12. Reactions
INSERT INTO "Reactions" ("ReactionTypeId", "UserId", "TopicId", "CommentId") VALUES
(4, 1, 1, NULL), -- 1 wow กระทู้ 1
(2, 4, 1, NULL), -- 4 love กระทู้ 1
(1, 6, 1, NULL), -- 6 like กระทู้ 1
(4, 2, 1, NULL), -- 2 wow กระทู้ 1

(2, 1, 2, NULL), -- love กระทู้ 2
(2, 2, 2, NULL), -- love กระทู้ 2
(2, 3, 2, NULL), -- love กระทู้ 2
(2, 4, 2, NULL), -- love กระทู้ 2
(2, 5, 2, NULL), -- love กระทู้ 2
(2, 6, 2, NULL), -- love กระทู้ 2

(2, 3, NULL, 1), -- 3 love คอมเมนต์ 1
(1, 1, NULL, 2), -- 1 like คอมเมนต์ 2
(3, 4, NULL, 3); -- 4 haha คอมเมนต์ 3
