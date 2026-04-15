-- Create Priority enum and categories table; add priority and category_id to Todo
BEGIN;

-- Create enum type for priority
CREATE TYPE "Priority" AS ENUM ('low','medium','high');

-- Create categories table
CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "color_hex" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- Foreign key from Category to User
ALTER TABLE "Category" ADD CONSTRAINT "Category_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Add priority column to Todo using the new enum, defaulting to 'medium'
ALTER TABLE "Todo" ADD COLUMN "priority" "Priority" NOT NULL DEFAULT 'medium';

-- Add categoryId column and foreign key to Todo
ALTER TABLE "Todo" ADD COLUMN "categoryId" TEXT;
ALTER TABLE "Todo" ADD CONSTRAINT "Todo_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;

COMMIT;
