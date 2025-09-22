import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @IsOptional() @IsString() fullName?: string;
  @IsOptional() @IsBoolean() active?: boolean;
  @IsOptional() @IsString() password?: string;
}