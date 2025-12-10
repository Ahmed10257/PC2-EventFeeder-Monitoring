import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health.controller';
import { ConfigModule } from '@nestjs/config';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';
import { Pc2Module } from './infrastructure/pc2/pc2.module';
import { EventProcessorModule } from './core/events/event-processor.module';
import { MetricsModule } from './metrics/metrics.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    PrometheusModule.register({
      path: '/metrics',
      defaultMetrics: { enabled: true },
    }),
    MetricsModule,
    EventProcessorModule,
    Pc2Module,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}
