-- CreateEnum
CREATE TYPE "TransactionType" AS ENUM ('BUY', 'SELL');

-- CreateEnum
CREATE TYPE "AssetType" AS ENUM ('CRYPTO', 'STOCK');

-- CreateEnum
CREATE TYPE "SourceType" AS ENUM ('MANUAL', 'API');

-- CreateTable
CREATE TABLE "transaction" (
    "id" UUID NOT NULL,
    "userId" UUID,
    "assetSymbol" VARCHAR(10) NOT NULL,
    "assetType" "AssetType" NOT NULL,
    "transactionType" "TransactionType" NOT NULL,
    "quantity" DECIMAL(18,8) NOT NULL,
    "unitPrice" DECIMAL(18,8) NOT NULL,
    "quoteCurrency" VARCHAR(5) NOT NULL,
    "feeAmount" DECIMAL(18,8),
    "feeCurrency" VARCHAR(10),
    "fxFeeAmount" DECIMAL(18,8),
    "fxFeeCurrency" VARCHAR(10),
    "broker" VARCHAR(50),
    "transactionDate" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),
    "source" "SourceType" NOT NULL,

    CONSTRAINT "transaction_pkey" PRIMARY KEY ("id")
);
