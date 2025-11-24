import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateMedicineDto {
  @IsString()
  name: string;

  @IsString()
  dosage: string;

  @IsOptional()
  @IsNumber()
  stock?: number;

  @IsOptional()
  @IsNumber()
  patientId?: number;

  @IsOptional()
  @IsNumber()
  caregiverId?: number;
}
