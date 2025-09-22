import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Roles } from '../common/decorators/roles.decorators';
import { Role } from '../common/roles.enum';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { UpsertProgramDto } from './dto/upsert-program.dto';

@Controller('orders')
@UseGuards(AuthGuard, RolesGuard)
export class OrdersController {
  constructor(private service: OrdersService) {}

  @Get('me/:weekKey')
  @Roles(Role.Usuario)
  getMyWeek(@Param('weekKey') weekKey: string, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.getUserWeek(req.user.sub, req.user.companyId, weekKey);
  }

  @Post('me/upsert')
  @Roles(Role.Usuario)
  upsertMyProgram(@Body() dto: UpsertProgramDto, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.upsertProgram(req.user, dto);
  }

  @Get('company/:weekKey')
  @Roles(Role.Cliente, Role.Logistica, Role.Admin)
  getCompanyWeek(@Param('weekKey') weekKey: string, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.getCompanyWeek(req.user.companyId, weekKey);
  }
}