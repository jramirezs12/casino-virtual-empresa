import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Company } from '../companies/schemas/company.schema';
import { OrdersService } from '../orders/orders.service';
import { ReportsService } from '../reports/reports.service';
import { getCurrentAndNextWeeks, isSaturdayMidnight } from '../common/utils/week.util';

@Injectable()
export class SchedulerServiceX {
  private readonly logger = new Logger(SchedulerServiceX.name);
  constructor(
    @InjectModel(Company.name) private companyModel: Model<Company>,
    private orders: OrdersService,
    private reports: ReportsService,
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async hourly() {
    const companies = await this.companyModel.find({}).lean();
    const nowUTC = new Date();

    for (const c of companies) {
      try {
        const tz = c.timezone || process.env.DEFAULT_TZ || 'America/Bogota';
        if (!isSaturdayMidnight(nowUTC, tz)) continue;

        const { next } = getCurrentAndNextWeeks(nowUTC, tz);

        await this.orders.assignDefaultsForMissing(c._id as any, next);
        await this.orders.lockWeek(c._id as any, next);
        const rep = await this.reports.ensureCompanyWeekCsv(c._id as any, next);
        this.logger.log(`CSV generado para ${c.name} semana ${next}: ${rep.url}`);
      } catch (e) {
        this.logger.error(`Scheduler error: ${c.name} -> ${e}`);
      }
    }
  }
}