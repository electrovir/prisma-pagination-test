import {type SelectFrom} from '@augment-vir/common';
import {createPrismaClient, PrismaDatabaseEngine} from 'prisma-vir';
import {postgresSchemaFilePath} from './file-paths.js';
import {PrismaClient, type User} from './generated/postgres/client.js';
import {skip, SortOrder} from './generated/postgres/internal/prismaNamespace.js';

const {prismaClient} = await createPrismaClient(PrismaDatabaseEngine.Postgres, PrismaClient, {
    connection: {
        dev: {
            resetDatabase: true,
        },
    },
    schemaPath: postgresSchemaFilePath,
    async seedScript({prismaClient}) {
        for (let i = 0; i < 100; i++) {
            await prismaClient.user.create({
                data: {
                    name: String(i),
                },
            });
        }
    },
});

let cursor: string | undefined;
let batch;

const allUsers: SelectFrom<
    User,
    {
        id: true;
        name: true;
    }
>[] = [];

do {
    batch = await prismaClient.user.findMany({
        select: {
            id: true,
            name: true,
        },
        orderBy: {
            id: SortOrder.asc,
        },
        take: 5,
        skip: cursor ? 1 : skip,
        cursor: cursor
            ? {
                  id: cursor,
              }
            : skip,
    });

    cursor = batch[batch.length - 1]?.id;

    console.info(batch, cursor);

    allUsers.push(...batch);
} while (cursor);

console.info(allUsers.length);
