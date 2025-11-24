import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReminderDto } from './dto/create-reminders.dto';
import { UpdateReminderDto } from './dto/update-reminders.dto';

@Injectable()
export class RemindersService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateReminderDto) {
    try {
      // Validar el ID del medicamento primero
      const medicine = await this.prisma.medicine.findUnique({
        where: { id: data.medicineId },
      });

      if (!medicine) {
        throw new BadRequestException(
          `El medicamento con ID ${data.medicineId} no existe.`
        );
      }

      return await this.prisma.reminder.create({
        data: {
          time: data.time,
          days: data.days,
          label: data.label ?? '',
          repeat: data.repeat ?? true,
          active: data.active ?? true,
          medicineId: data.medicineId,
        },
      });
    } catch (error) {
      throw new BadRequestException(
        `Error creando recordatorio: ${error.message}`
      );
    }
  }

  findAll() {
    return this.prisma.reminder.findMany({
      include: { medicine: true },
    });
  }

  findOne(id: number) {
    return this.prisma.reminder.findUnique({
      where: { id },
      include: { medicine: true },
    });
  }

  update(id: number, data: UpdateReminderDto) {
    return this.prisma.reminder.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.reminder.delete({
      where: { id },
    });
  }
}
