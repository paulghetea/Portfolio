import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class TransactionService {
  async createTransaction(data: {
    userId?: string;
    assetSymbol: string;
    assetType: 'CRYPTO' | 'STOCK';
    transactionType: 'BUY' | 'SELL';
    quantity: number;
    unitPrice: number;
    quoteCurrency: string;
    feeAmount?: number;
    feeCurrency?: string;
    fxFeeAmount?: number;
    fxFeeCurrency?: string;
    broker?: string;
    transactionDate: string;
    source: 'MANUAL' | 'API';
  }) {
    return prisma.transaction.create({
      data: {
        userId: data.userId ?? null,
        assetSymbol: data.assetSymbol,
        assetType: data.assetType,
        transactionType: data.transactionType,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        quoteCurrency: data.quoteCurrency,
        feeAmount: data.feeAmount ?? null,
        feeCurrency: data.feeCurrency ?? null,
        fxFeeAmount: data.fxFeeAmount ?? null,
        fxFeeCurrency: data.fxFeeCurrency ?? null,
        broker: data.broker ?? null,
        transactionDate: new Date(data.transactionDate),
        source: data.source
      }
    });
  }
}