import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Roles } from '../common/decorators/roles.decorators';
import { Role } from '../common/roles.enum';
import { AuthGuard } from '../common/guards/auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express } from 'express';

@Controller('products')
@UseGuards(AuthGuard, RolesGuard)
export class ProductsController {
  constructor(private service: ProductsService) {}

  @Get()
  @Roles(Role.Usuario, Role.Cliente, Role.Admin, Role.Logistica)
  list(...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.list(req.user.companyId);
  }

  @Post()
  @Roles(Role.Cliente, Role.Admin)
  create(@Body() dto: any, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    dto.companyId = req.user.companyId;
    return this.service.create(req.user.companyId, dto);
  }

  @Patch(':id')
  @Roles(Role.Cliente, Role.Admin)
  update(@Param('id') id: string, @Body() dto: any, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.update(req.user.companyId, id, dto);
  }

  @Delete(':id')
  @Roles(Role.Cliente, Role.Admin)
  remove(@Param('id') id: string, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.remove(req.user.companyId, id);
  }

  @Post(':id/photo')
  @Roles(Role.Cliente, Role.Admin)
  @UseInterceptors(FileInterceptor('file'))
  upload(@Param('id') id: string, @UploadedFile() file: Express.Multer.File, ...args: any[]) {
    const req: any = args[0].switchToHttp().getRequest();
    return this.service.uploadPhoto(req.user.companyId, id, file.buffer, file.mimetype);
  }
}