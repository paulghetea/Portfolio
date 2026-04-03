export interface CreateTransactionInput {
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
}

export interface CreateTransactionData {
  userId?: string | null;
  assetSymbol: string;
  assetType: 'CRYPTO' | 'STOCK';
  transactionType: 'BUY' | 'SELL';
  quantity: number;
  unitPrice: number;
  quoteCurrency: string;
  feeAmount?: number | null;
  feeCurrency?: string | null;
  fxFeeAmount?: number | null;
  fxFeeCurrency?: string | null;
  broker?: string | null;
  transactionDate: Date;
  source: 'MANUAL' | 'API';
}