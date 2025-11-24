import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicineDto } from './dto/create-medicines.dto';
import { UpdateMedicineDto } from './dto/update-medicines.dto';

@Injectable()
export class MedicinesService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateMedicineDto) {
    console.log("DATA RECIBIDA:", data);

    const { name, dosage, stock, patientId, caregiverId } = data;

    const payload = {
      name,
      dosage,
      stock: stock ?? null,
      patientId: patientId || null,
      caregiverId: caregiverId || null,
    };

    return this.prisma.medicine.create({
      data: payload,
      include: {
        patient: true,
        caregiver: true,
      },
    });
  }

  async findAll(includeRelations: boolean = false) {
    const includeOptions = includeRelations ? {
      patient: true,
      caregiver: true,
      reminders: true,
    } : {};

    return this.prisma.medicine.findMany({
      include: includeOptions,
    });
  }

  async findOne(id: number) {
    try {
      const medicine = await this.prisma.medicine.findUnique({
        where: { id },
        include: {
          patient: true,
          caregiver: true,
          reminders: true,
        },
      });

      if (!medicine) {
        throw new Error(`Medicamento con ID ${id} no encontrado.`);
      }

      return medicine;
    } catch (error) {
      throw new Error(`Error al buscar el medicamento: ${error.message}`);
    }
  }

  async update(id: number, data: UpdateMedicineDto) {
    const { name, dosage, stock, patientId, caregiverId } = data;

    const payload = {
      name,
      dosage,
      stock: stock ?? null,
      patientId: patientId || null,
      caregiverId: caregiverId || null,
    };

    return this.prisma.medicine.update({
      where: { id },
      data: payload,
      include: {
        patient: true,
        caregiver: true,
        reminders: true,
      },
    });
  }

  async remove(id: number) {
    try {
      const medicine = await this.prisma.medicine.delete({
        where: { id },
      });

      return medicine;
    } catch (error) {
      throw new Error(`Error al eliminar el medicamento: ${error.message}`);
    }
  }
}
