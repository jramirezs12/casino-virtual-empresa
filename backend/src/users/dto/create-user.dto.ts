import { IsEmail, IsEnum, IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Role } from '../../common/roles.enum';

export class CreateUserDto {
  @IsString() @IsNotEmpty() fullName: string;
  @IsString() @IsNotEmpty() documentId: string;
  @IsEmail() email: string;
  @IsString() @IsNotEmpty() password: string;
  @IsEnum(Role) role: Role;
  @IsMongoId() companyId: string;
}