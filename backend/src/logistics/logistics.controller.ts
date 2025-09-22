import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorators';
import { Role } from '../common/roles.enum';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { OrdersService } from '../orders/orders.service';

@Controller('logistics')
@UseGuards(AuthGuard, RolesGuard)
export class LogisticsController {
  constructor(private orders: OrdersService) {}

  @Post('delivered')
  @Roles(Role.Logistica, Role.Admin)
  markDelivered(@Body() body: { userId: string; weekKey: string; date: string; delivered: boolean }, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.orders.toggleDelivered(req.user.companyId, body);
  }
}