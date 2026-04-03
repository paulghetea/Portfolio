import { PrismaClient } from '@prisma/client';

export class TransactionService {
  async createTransaction(data: any) {
    return await prisma.transaction.create({
      data: {
        asset: data.asset,
        type: data.type,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        fee: data.fee ?? null,
        feeCurrency: data.feeCurrency ?? null,
        transactionDate: new Date(data.transactionDate),
        notes: data.notes ?? null
      }
    });
  }
}