import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CompaniesModule } from './companies/companies.module';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { LogisticsModule } from './logistics/logistics.module';
import { ReportsModule } from './reports/reports.module';
import { SchedulerModuleX } from './scheduler/scheduler.module';
import { FirebaseModule } from './firebase/firebase.module';
import { MailerModuleX } from './mailer/mailer.module';
import { SurveyModule } from './survey/survey.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    ScheduleModule.forRoot(),
    FirebaseModule,
    MailerModuleX,
    AuthModule,
    UsersModule,
    CompaniesModule,
    ProductsModule,
    OrdersModule,
    LogisticsModule,
    ReportsModule,
    SchedulerModuleX,
    SurveyModule,
  ],
})
export class AppModule {}