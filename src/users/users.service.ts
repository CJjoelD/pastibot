import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    try {
      return await this.prisma.user.create({
        data: {
          name: data.name,
          email: data.email,
          password: data.password || null,
          gender: data.gender || null,
          bio: data.bio || '',
          role: data.role || 'PACIENTE',
        },
      });
    } catch (error) {
      throw new BadRequestException('Error creando usuario: ' + error.message);
    }
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  findOne(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }


  update(id: number, data: any) {
  return this.prisma.user.update({
    where: { id },
    data,
  });
}

remove(id: number) {
  return this.prisma.user.delete({
    where: { id },
  });
}

}
