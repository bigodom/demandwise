/*
  Warnings:

  - The primary key for the `Cabinet` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Changed the type of `number` on the `Cabinet` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Cabinet" DROP CONSTRAINT "Cabinet_pkey",
DROP COLUMN "number",
ADD COLUMN     "number" INTEGER NOT NULL,
ADD CONSTRAINT "Cabinet_pkey" PRIMARY KEY ("number");
