/*
  Warnings:

  - A unique constraint covering the columns `[name,group]` on the table `Class` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Class_name_group_key" ON "Class"("name", "group");
