-- ล้างตารางเก่าทั้งหมด (เรียงลำดับตาม Foreign Key เพื่อป้องกัน Error)
DROP TABLE IF EXISTS "Reactions" CASCADE;
DROP TABLE IF EXISTS "ReactionTypes" CASCADE;
DROP TABLE IF EXISTS "CommentImages" CASCADE;
DROP TABLE IF EXISTS "Comments" CASCADE;
DROP TABLE IF EXISTS "TopicTags" CASCADE;
DROP TABLE IF EXISTS "Tags" CASCADE;
DROP TABLE IF EXISTS "TopicImages" CASCADE;
DROP TABLE IF EXISTS "Topics" CASCADE;
DROP TABLE IF EXISTS "Categories" CASCADE;
DROP TABLE IF EXISTS "Images" CASCADE;
DROP TABLE IF EXISTS "Users" CASCADE;

-- 1. ตาราง Users (ข้อมูลผู้ใช้งาน)
CREATE TABLE "Users" (
    "Id" SERIAL PRIMARY KEY,
    "Username" VARCHAR(50) NOT NULL UNIQUE,
    "Password" VARCHAR(255) NOT NULL,
    "DisplayName" VARCHAR(100) NOT NULL
);

-- 2. ตาราง Images (คลังรูปภาพกลาง)
CREATE TABLE "Images" (
    "Id" SERIAL PRIMARY KEY,
    "FileName" VARCHAR(255) NOT NULL,
    "FileUrl" VARCHAR(500) NOT NULL,
    "UploadedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- 3. ตาราง Categories (หมวดหมู่ห้องพูดคุย)
CREATE TABLE "Categories" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(100) NOT NULL UNIQUE,
    "Slug" VARCHAR(50) NOT NULL UNIQUE,
    "CoverImageId" INT NULL REFERENCES "Images"("Id") ON DELETE SET NULL
);

-- 4. ตาราง Topics (กระทู้)
CREATE TABLE "Topics" (
    "Id" SERIAL PRIMARY KEY,
    "Title" VARCHAR(200) NOT NULL,
    "Content" TEXT NOT NULL,
    "Views" INT NOT NULL DEFAULT 0,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    "UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "CategoryId" INT NOT NULL REFERENCES "Categories"("Id") ON DELETE RESTRICT,
    "AuthorId" INT NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE
);

-- 5. ตาราง TopicImages (ตารางกลางเชื่อมกระทู้และรูปภาพ)
CREATE TABLE "TopicImages" (
    "TopicId" INT NOT NULL REFERENCES "Topics"("Id") ON DELETE CASCADE,
    "ImageId" INT NOT NULL REFERENCES "Images"("Id") ON DELETE CASCADE,
    "SortOrder" INT NOT NULL DEFAULT 0,
    PRIMARY KEY ("TopicId", "ImageId")
);

-- 6. ตาราง Tags (คลังป้ายกำกับ #)
CREATE TABLE "Tags" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(50) NOT NULL UNIQUE
);

-- 7. ตาราง TopicTags (ตารางกลางเชื่อมกระทู้และป้ายกำกับ)
CREATE TABLE "TopicTags" (
    "TopicId" INT NOT NULL REFERENCES "Topics"("Id") ON DELETE CASCADE,
    "TagId" INT NOT NULL REFERENCES "Tags"("Id") ON DELETE CASCADE,
    PRIMARY KEY ("TopicId", "TagId")
);

-- 8. ตาราง Comments (ความคิดเห็นและการตอบกลับ)
CREATE TABLE "Comments" (
    "Id" SERIAL PRIMARY KEY,
    "Content" TEXT NOT NULL,
    "CreatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
	"UpdatedAt" TIMESTAMP WITH TIME ZONE NULL,
    "TopicId" INT NOT NULL REFERENCES "Topics"("Id") ON DELETE CASCADE,
    "AuthorId" INT NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE,
    "ParentCommentId" INT NULL REFERENCES "Comments"("Id") ON DELETE CASCADE
);

-- 9. ตาราง CommentImages (ตารางกลางเชื่อมความคิดเห็นและรูปภาพ)
CREATE TABLE "CommentImages" (
    "CommentId" INT NOT NULL REFERENCES "Comments"("Id") ON DELETE CASCADE,
    "ImageId" INT NOT NULL REFERENCES "Images"("Id") ON DELETE CASCADE,
    "SortOrder" INT NOT NULL DEFAULT 0,
    PRIMARY KEY ("CommentId", "ImageId")
);

-- 10. ตาราง ReactionTypes (ประเภทการแสดงความรู้สึก)
CREATE TABLE "ReactionTypes" (
    "Id" SERIAL PRIMARY KEY,
    "Code" VARCHAR(20) NOT NULL UNIQUE,
    "Label" VARCHAR(50) NOT NULL,
    "Emoji" VARCHAR(50) NOT NULL
);

-- 11. ตาราง Reactions (บันทึกการกดแสดงความรู้สึก)
CREATE TABLE "Reactions" (
    "Id" SERIAL PRIMARY KEY,
    "ReactionTypeId" INT NOT NULL REFERENCES "ReactionTypes"("Id") ON DELETE RESTRICT,
    "UserId" INT NOT NULL REFERENCES "Users"("Id") ON DELETE CASCADE,
    "TopicId" INT NULL REFERENCES "Topics"("Id") ON DELETE CASCADE,
    "CommentId" INT NULL REFERENCES "Comments"("Id") ON DELETE CASCADE,
    -- บังคับให้กดได้เฉพาะกระทู้ หรือ คอมเมนต์ อย่างใดอย่างหนึ่งเท่านั้น
    CONSTRAINT chk_reaction_target CHECK (
        ("TopicId" IS NOT NULL AND "CommentId" IS NULL) OR
        ("TopicId" IS NULL AND "CommentId" IS NOT NULL)
    )
);

-- ป้องกันไม่ให้ User คนเดิมกดรีแอคชันซ้ำในกระทู้หรือคอมเมนต์เดิม
CREATE UNIQUE INDEX idx_reactions_user_topic ON "Reactions" ("UserId", "TopicId") WHERE "TopicId" IS NOT NULL;
CREATE UNIQUE INDEX idx_reactions_user_comment ON "Reactions" ("UserId", "CommentId") WHERE "CommentId" IS NOT NULL;