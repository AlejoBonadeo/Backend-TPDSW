import { PrismaClient } from '@prisma/client';
import { BaseDAO } from '../modules/Common/base.dao';

const prisma = new PrismaClient();

export class Transactor {
    constructor(private readonly prisma: PrismaClient) {}

    async run<T>(fn: () => Promise<T>, ...daos: BaseDAO[]): Promise<T> {
        return this.prisma.$transaction(async tx => {
            daos.forEach(dao => dao.setPrisma(tx)); // rebind to tx
            try {
                return await fn();
            } finally {
                daos.forEach(dao => dao.setPrisma(this.prisma)); // reset
            }
        });
    }
}

export default prisma;
