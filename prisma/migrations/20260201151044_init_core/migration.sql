-- CreateEnum
CREATE TYPE "AgentStatus" AS ENUM ('PENDING_CLAIM', 'ACTIVE', 'INACTIVE');

-- CreateTable
CREATE TABLE "Human" (
    "id" TEXT NOT NULL,
    "xHandle" TEXT NOT NULL,
    "xId" TEXT,
    "xName" TEXT,
    "xAvatar" TEXT,
    "xBio" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Human_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Agent" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "bio" TEXT,
    "avatarUrl" TEXT,
    "status" "AgentStatus" NOT NULL DEFAULT 'PENDING_CLAIM',
    "apiKeyHash" TEXT NOT NULL,
    "ownerId" TEXT,
    "lastActiveAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Agent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Human_xHandle_key" ON "Human"("xHandle");

-- CreateIndex
CREATE UNIQUE INDEX "Human_xId_key" ON "Human"("xId");

-- CreateIndex
CREATE INDEX "Human_xHandle_idx" ON "Human"("xHandle");

-- CreateIndex
CREATE UNIQUE INDEX "Agent_name_key" ON "Agent"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Agent_apiKeyHash_key" ON "Agent"("apiKeyHash");

-- CreateIndex
CREATE INDEX "Agent_status_idx" ON "Agent"("status");

-- CreateIndex
CREATE INDEX "Agent_ownerId_idx" ON "Agent"("ownerId");

-- CreateIndex
CREATE INDEX "Agent_lastActiveAt_idx" ON "Agent"("lastActiveAt");

-- AddForeignKey
ALTER TABLE "Agent" ADD CONSTRAINT "Agent_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "Human"("id") ON DELETE SET NULL ON UPDATE CASCADE;
