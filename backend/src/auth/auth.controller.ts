/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { Roles } from '../common/decorators/roles.decorators';
import { Role } from '../common/roles.enum';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @Post('register')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin, Role.Cliente)
  register(@Body() dto: RegisterDto, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    if (req.user.role === Role.Cliente) dto.role = Role.Usuario;
    if (req.user.role === Role.Cliente) dto.companyId = req.user.companyId;
    return this.auth.register(dto);
  }
}