import { PasswordHasher } from '@nestjs/authentication';
import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { AuthDto } from './dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  checkUserByEmail() {
    // Проверить наличие такого пользователя
  }

  async createUser({ email, password }: AuthDto) {
    return this.prisma.user.create({
      data: {
        email,
        passwordHash: await this.passwordHasher.hash(password),
      },
    });
  }

  createUserSession() {
    // Валидация введенных данных с созданием УЗ
  }
}
