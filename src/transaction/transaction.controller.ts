import { FastifyRequest, FastifyReply } from 'fastify';
import { TransactionService } from './transaction.service';
import { CreateTransactionInput } from '../types/transaction';

export class TransactionController {
  constructor(private service: TransactionService) {}

  createTransaction = async (request: FastifyRequest, reply: FastifyReply) => {
    const body = request.body as CreateTransactionInput;

    const result = await this.service.createTransaction(body);

    reply.code(201);
    return result;
  };
}