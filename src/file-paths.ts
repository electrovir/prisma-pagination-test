import {join, resolve} from 'node:path';

export const repoDirPath = resolve(import.meta.dirname, '..');
export const prismaDirPath = join(repoDirPath, 'prisma');
export const postgresSchemaFilePath = join(prismaDirPath, 'postgres.prisma');
