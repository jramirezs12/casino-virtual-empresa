import { Module } from '@nestjs/common';
import { SurveyController } from './survey.controller';
import { MailerModuleX } from '../mailer/mailer.module';

@Module({
  imports: [MailerModuleX],
  controllers: [SurveyController],
})
export class SurveyModule {}