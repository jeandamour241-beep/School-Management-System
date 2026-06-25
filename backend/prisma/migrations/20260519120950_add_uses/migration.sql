/*
  Warnings:

  - A unique constraint covering the columns `[studentId,quizId,attemptNumber]` on the table `StudentQuiz` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "StudentQuiz_studentId_quizId_key";

-- AlterTable
ALTER TABLE "Answer" ADD COLUMN     "textAnswer" TEXT,
ALTER COLUMN "selectedOptionId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Option" ADD COLUMN     "order" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "marks" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "order" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Quiz" ADD COLUMN     "allowRetry" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "duration" INTEGER,
ADD COLUMN     "endDate" TIMESTAMP(3),
ADD COLUMN     "isPublished" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "maxAttempts" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "passingScore" INTEGER DEFAULT 50,
ADD COLUMN     "startDate" TIMESTAMP(3),
ADD COLUMN     "totalMarks" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "StudentQuiz" ADD COLUMN     "attemptNumber" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "attempts" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "completed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "submittedAt" TIMESTAMP(3),
ADD COLUMN     "timeTaken" INTEGER,
ALTER COLUMN "score" SET DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX "StudentQuiz_studentId_quizId_attemptNumber_key" ON "StudentQuiz"("studentId", "quizId", "attemptNumber");
