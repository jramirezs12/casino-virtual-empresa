import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { Roles } from '../common/decorators/roles.decorators';
import { Role } from '../common/roles.enum';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
@UseGuards(AuthGuard, RolesGuard)
export class UsersController {
  constructor(private service: UsersService) {}

  @Get()
  @Roles(Role.Cliente, Role.Admin)
  async list(...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.listByCompany(req.user.companyId);
  }

  @Post()
  @Roles(Role.Cliente, Role.Admin)
  create(@Body() dto: CreateUserDto, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    if (req.user.role === Role.Cliente) {
      dto.companyId = req.user.companyId;
      if (dto.role !== Role.Usuario) dto.role = Role.Usuario;
    }
    return this.service.create(dto);
  }

  @Patch(':id')
  @Roles(Role.Cliente, Role.Admin)
  update(@Param('id') id: string, @Body() dto: UpdateUserDto, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.update(req.user.companyId, id, dto);
  }

  @Delete(':id')
  @Roles(Role.Cliente, Role.Admin)
  remove(@Param('id') id: string, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.remove(req.user.companyId, id);
  }
}