import Fastify from 'fastify';
import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';
import { TransactionRepository } from './transaction/transaction.repository';
import { TransactionService } from './transaction/transaction.service';
import { TransactionController } from './transaction/transaction.controller';

const app = Fastify({ logger: true });

const transactionRepo = new TransactionRepository();
const transactionService = new TransactionService(transactionRepo);
const transactionController = new TransactionController(transactionService);

const start = async () => {
  await app.register(swagger, {
    openapi: {
      info: {
        title: 'Portfolio API',
        description: 'API de transacciones de ejemplo',
        version: '1.0.0'
      },
      servers: [
        { url: 'http://localhost:3000', description: 'Local' }
      ]
    }
  });

  await app.register(swaggerUI, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'full'
    },
    staticCSP: true,
    transformStaticCSP: (header) => header
  });

  app.post('/transactions', {
  schema: {
    body: {
      type: 'object',
      required: ['assetSymbol', 'assetType', 'transactionType', 'quantity', 'unitPrice', 'quoteCurrency', 'transactionDate', 'source'],
      properties: {
        userId: { type: 'string' },
        assetSymbol: { type: 'string' },
        assetType: { type: 'string', enum: ['CRYPTO', 'STOCK'] },
        transactionType: { type: 'string', enum: ['BUY', 'SELL'] },
        quantity: { type: 'number' },
        unitPrice: { type: 'number' },
        quoteCurrency: { type: 'string' },
        feeAmount: { type: 'number' },
        feeCurrency: { type: 'string' },
        fxFeeAmount: { type: 'number' },
        fxFeeCurrency: { type: 'string' },
        broker: { type: 'string' },
        transactionDate: { type: 'string', format: 'date-time' },
        source: { type: 'string', enum: ['MANUAL', 'API'] }
      }
    },
    response: {
      201: {
        type: 'object'
      }
    }
  }
}, transactionController.createTransaction);

app.get('/summary', async () => {
  return { message: 'Pendiente' };
});

  try {
    await app.listen({ port: 3000 });
    console.log('Servidor en http://localhost:3000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();