import Fastify from 'fastify';

const app = Fastify({
  logger: true
});

app.post('/transactions', async () => {
  return { message: 'Transaction creada' };
});

app.get('/summary', async () => {
  return { total: 0 };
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