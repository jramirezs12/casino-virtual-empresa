import { IsBoolean, IsOptional, IsString } from 'class-validator';
export class UpdateProductDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() photoUrl?: string;
  @IsOptional() @IsBoolean() enabled?: boolean;
}