import { Module } from '@nestjs/common';
import { MailerServiceX } from './mailer.service';

@Module({
  providers: [MailerServiceX],
  exports: [MailerServiceX],
})
export class MailerModuleX {}