import { IsEmail, IsEnum, IsMongoId, IsNotEmpty, IsString } from 'class-validator';
import { Role } from '../../common/roles.enum';
export class RegisterDto {
  @IsString() @IsNotEmpty() fullName: string;
  @IsString() @IsNotEmpty() documentId: string;
  @IsEmail() email: string;
  @IsString() password: string;
  @IsEnum(Role) role: Role;
  @IsMongoId() companyId: string;
}