import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: any) {}

  async findOne(id: string) {}

  async create(user: any, body: any) {}

  async update(id: string, user: any, body: any) {}

  async remove(id: string, user: any) {}
}
