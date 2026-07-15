import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client/extension';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    super({
      datasources: {
        db: {
          url: 'postgres://nest_user:nest_secure_password@localhost:5434/nest?schema=public',
        },
      },
    });
  }
}
