import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicineDto } from './create-medicines.dto';

export class UpdateMedicineDto {
  name?: string;
  dosage?: string;
  stock?: number | null;
  patientId?: number | null;
  caregiverId?: number | null;
}
