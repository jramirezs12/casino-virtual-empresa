import { ArrayMaxSize, IsArray, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class DayDto {
  @IsString() date: string; // yyyy-MM-dd
  @IsString() productId: string;
}

export class UpsertProgramDto {
  @IsString() weekKey: string;
  @IsArray() @ArrayMaxSize(6) @ValidateNested({ each: true }) @Type(() => DayDto)
  days: DayDto[];
}