import { IsInt, IsString, IsOptional, IsNotEmpty, IsBoolean } from 'class-validator';

export class CreateReminderDto {
  @IsString()
  @IsNotEmpty()
  time: string;        // "08:00 AM"

  @IsString()
  @IsNotEmpty()
  days: string;        // "Lu,Ma,Mi,Ju,Vi"

  @IsOptional()
  @IsString()
  label?: string;      // opcional

  @IsOptional()
  @IsBoolean()
  repeat?: boolean;    // default true

  @IsOptional()
  @IsBoolean()
  active?: boolean;    // default true

  @IsInt()
  @IsNotEmpty()
  medicineId: number;  // ID de medicina EXISTENTE
}
