import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({ origin: '*' });

  const port = parseInt(process.env.PORT || '3000', 10);

  try {
    await app.listen(port);
    console.log(`\n✓ NestJS Application started successfully`);
    console.log(`✓ Server running on: http://localhost:${port}`);
    console.log(`✓ Health check: http://localhost:${port}/health`);
    console.log(`✓ Metrics: http://localhost:${port}/metrics\n`);
  } catch (err) {
    console.error('Failed to start application:', err);
    process.exit(1);
  }
}

void bootstrap().catch((err) => {
  console.error('Fatal error during bootstrap:', err);
  process.exit(1);
});
