/*
  Warnings:

  - The values [SINGLE_CLASS] on the enum `AnnouncementTarget` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AnnouncementTarget_new" AS ENUM ('ALL_CLASSES', 'CLASS', 'TEACHERS');
ALTER TABLE "Announcement" ALTER COLUMN "targetType" TYPE "AnnouncementTarget_new" USING ("targetType"::text::"AnnouncementTarget_new");
ALTER TYPE "AnnouncementTarget" RENAME TO "AnnouncementTarget_old";
ALTER TYPE "AnnouncementTarget_new" RENAME TO "AnnouncementTarget";
DROP TYPE "public"."AnnouncementTarget_old";
COMMIT;
