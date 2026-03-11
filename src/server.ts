import app from './app';
import { env } from './config/env';
import { getSqlPool } from './config/sqlserver';
import { connectMongo } from './config/mongo';

async function bootstrap() {
  await getSqlPool();
  await connectMongo();

  app.listen(env.port, () => {
    console.log(`API running on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start application', error);
  process.exit(1);
});