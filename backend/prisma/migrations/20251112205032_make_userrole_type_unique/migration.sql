/*
  Warnings:

  - A unique constraint covering the columns `[type]` on the table `user_role` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "user_role_type_key" ON "user_role"("type");
