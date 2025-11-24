import { PartialType } from '@nestjs/mapped-types';
import { CreateReminderDto } from './create-reminders.dto';

export class UpdateReminderDto extends PartialType(CreateReminderDto) {}
