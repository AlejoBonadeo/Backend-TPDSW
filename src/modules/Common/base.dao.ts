import { Prisma, PrismaClient } from '@prisma/client';

export abstract class BaseDAO {
    constructor(protected prisma: PrismaClient | Prisma.TransactionClient) {}
    setPrisma(prisma: PrismaClient | Prisma.TransactionClient) {
        this.prisma = prisma;
    }
}
