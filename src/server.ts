import Fastify from 'fastify';
import { TransactionService } from './transaction/transaction.service';

const app = Fastify({ logger: true });
const transactionService = new TransactionService();

app.post('/transactions', async (request, reply) => {
  const body = request.body as {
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
  };

  const result = await transactionService.createTransaction(body);

  reply.code(201);
  return result;
});

app.get('/summary', async () => {
  return { message: 'Pendiente' };
});

const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log('Servidor en http://localhost:3000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();