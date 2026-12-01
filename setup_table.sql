-- ล้างตารางเก่า (เรียงตามลำดับ Foreign Key เผื่อต้องการรันใหม่ทั้งหมด)
DROP TABLE IF EXISTS "Reactions" CASCADE;
DROP TABLE IF EXISTS "Comments" CASCADE;
DROP TABLE IF EXISTS "TopicTags" CASCADE;
DROP TABLE IF EXISTS "Tags" CASCADE;
DROP TABLE IF EXISTS "Topics" CASCADE;
DROP TABLE IF EXISTS "Categories" CASCADE;
DROP TABLE IF EXISTS "Users" CASCADE;

-- 1. ตาราง Users (ผู้ใช้งาน)
CREATE TABLE "Users" (
    "Id" SERIAL PRIMARY KEY,
    "Username" VARCHAR(50) NOT NULL UNIQUE,
    "Password" VARCHAR(255) NOT NULL,
    "DisplayName" VARCHAR(100) NOT NULL
);

-- 2. ตาราง Categories (หมวดหมู่ห้องพูดคุย)
CREATE TABLE "Categories" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(100) NOT NULL UNIQUE,
    "Slug" VARCHAR(50) NOT NULL UNIQUE
);

-- 3. ตาราง Topics (กระทู้)
CREATE TABLE "Topics" (
    "Id" SERIAL PRIMARY KEY,
    "Title" VARCHAR(200) NOT NULL,
    "Content" TEXT NOT NULL,
    "Views" INT NOT NULL DEFAULT 0,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "CategoryId" INT NOT NULL REFERENCES "Categories"("Id") ON DELETE RESTRICT,
    "AuthorId" INT NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE
);

-- 4. ตาราง Tags (คลังป้ายกำกับ #)
CREATE TABLE "Tags" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(50) NOT NULL UNIQUE
);

-- 5. ตาราง TopicTags (ตารางเชื่อม Many-to-Many ระหว่าง Topics กับ Tags)
CREATE TABLE "TopicTags" (
    "TopicId" INT NOT NULL REFERENCES "Topics"("Id") ON DELETE CASCADE,
    "TagId" INT NOT NULL REFERENCES "Tags"("Id") ON DELETE CASCADE,
    PRIMARY KEY ("TopicId", "TagId")
);

-- 6. ตาราง Comments (ความคิดเห็นหลัก และ ตอบกลับย่อย)
CREATE TABLE "Comments" (
    "Id" SERIAL PRIMARY KEY,
    "Content" TEXT NOT NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "TopicId" INT NOT NULL REFERENCES "Topics"("Id") ON DELETE CASCADE,
    "AuthorId" INT NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE,
    "ParentCommentId" INT NULL REFERENCES "Comments"("Id") ON DELETE CASCADE
);

-- 7. ตาราง Reactions (ประวัติการกดถูกใจ/รีแอค)
CREATE TABLE "Reactions" (
    "Id" SERIAL PRIMARY KEY,
    "UserId" INT NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE,
    "TopicId" INT NULL REFERENCES "Topics"("Id") ON DELETE CASCADE,
    "CommentId" INT NULL REFERENCES "Comments"("Id") ON DELETE CASCADE,
    -- บังคับว่าต้องกดอย่างใดอย่างหนึ่ง (กระทู้ หรือ คอมเมนต์) ห้ามว่างทั้งคู่และห้ามใส่พร้อมกัน
    CONSTRAINT chk_reaction_target CHECK (
        ("TopicId" IS NOT NULL AND "CommentId" IS NULL) OR
        ("TopicId" IS NULL AND "CommentId" IS NOT NULL)
    )
);

-- ป้องกันไม่ให้ User คนเดิมกด Like กระทู้หรือคอมเมนต์เดิมซ้ำ
CREATE UNIQUE INDEX idx_reactions_user_topic ON "Reactions" ("UserId", "TopicId") WHERE "TopicId" IS NOT NULL;
CREATE UNIQUE INDEX idx_reactions_user_comment ON "Reactions" ("UserId", "CommentId") WHERE "CommentId" IS NOT NULL;