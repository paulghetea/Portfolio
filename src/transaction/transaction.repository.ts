import { PrismaClient } from '@prisma/client';
import { CreateTransactionData } from '../types/transaction';
import { Transaction } from '../generated/prisma/client';

const prisma = new PrismaClient();

export class TransactionRepository {
  async createTransaction(data: CreateTransactionData): Promise<Transaction> {
    return prisma.transaction.create({
      data
    });
  }
}