import { TransactionRepository } from './transaction.repository';
import { CreateTransactionInput, CreateTransactionData } from '../types/transaction';
import { Transaction } from '../generated/prisma/client';

export class TransactionService {
  constructor(private repo: TransactionRepository) {}

  async createTransaction(data: CreateTransactionInput): Promise<Transaction> {
    const transactionData: CreateTransactionData = {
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
    };

    return this.repo.createTransaction(transactionData);
  }
}