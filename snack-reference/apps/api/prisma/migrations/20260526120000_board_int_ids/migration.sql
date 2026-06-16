DROP TABLE IF EXISTS "BoardPostLike";
DROP TABLE IF EXISTS "BoardComment";
DROP TABLE IF EXISTS "BoardPost";

CREATE TABLE "BoardPost" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "contentPreview" TEXT NOT NULL,
    "fullContent" TEXT NOT NULL,
    "publishedAt" TIMESTAMP(3) NOT NULL,
    "likeCount" INTEGER NOT NULL DEFAULT 0,
    "authorId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "BoardPost_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BoardComment" (
    "id" SERIAL NOT NULL,
    "postId" INTEGER NOT NULL,
    "authorId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "BoardComment_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BoardPostLike" (
    "id" TEXT NOT NULL,
    "postId" INTEGER NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "BoardPostLike_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "BoardPost_companyId_publishedAt_idx" ON "BoardPost"("companyId", "publishedAt");
CREATE INDEX "BoardPost_companyId_category_idx" ON "BoardPost"("companyId", "category");
CREATE INDEX "BoardComment_postId_idx" ON "BoardComment"("postId");
CREATE INDEX "BoardPostLike_postId_idx" ON "BoardPostLike"("postId");
CREATE INDEX "BoardPostLike_userId_idx" ON "BoardPostLike"("userId");
CREATE UNIQUE INDEX "BoardPostLike_postId_userId_key" ON "BoardPostLike"("postId", "userId");

ALTER TABLE "BoardPost" ADD CONSTRAINT "BoardPost_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "BoardPost" ADD CONSTRAINT "BoardPost_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "BoardComment" ADD CONSTRAINT "BoardComment_postId_fkey" FOREIGN KEY ("postId") REFERENCES "BoardPost"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "BoardComment" ADD CONSTRAINT "BoardComment_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "BoardPostLike" ADD CONSTRAINT "BoardPostLike_postId_fkey" FOREIGN KEY ("postId") REFERENCES "BoardPost"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "BoardPostLike" ADD CONSTRAINT "BoardPostLike_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
