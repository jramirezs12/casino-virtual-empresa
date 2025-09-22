import { Module } from '@nestjs/common';
import { LogisticsController } from './logistics.controller';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [OrdersModule],
  controllers: [LogisticsController],
})
export class LogisticsModule {}