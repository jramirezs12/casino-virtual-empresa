import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { Roles } from '../common/decorators/roles.decorators';
import { Role } from '../common/roles.enum';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('reports')
@UseGuards(AuthGuard, RolesGuard)
export class ReportsController {
  constructor(private reports: ReportsService) {}

  @Get('company/:weekKey')
  @Roles(Role.Cliente, Role.Logistica, Role.Admin)
  async getCompanyWeekReport(@Param('weekKey') weekKey: string, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    const r = await this.reports.getReport(req.user.companyId, weekKey);
    return r ? { url: r.url } : { url: null, message: 'Disponible después del sábado 00:00' };
  }
}