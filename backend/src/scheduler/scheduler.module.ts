import { Module } from '@nestjs/common';
import { SchedulerServiceX } from './scheduler.service';
import { CompaniesModule } from '../companies/companies.module';
import { OrdersModule } from '../orders/orders.module';
import { ReportsModule } from '../reports/reports.module';

@Module({
  imports: [CompaniesModule, OrdersModule, ReportsModule],
  providers: [SchedulerServiceX],
})
export class SchedulerModuleX {}