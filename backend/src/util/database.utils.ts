import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function checkIfExists(
  tableName: string,
  columnName: string,
  value: string | number
): Promise<boolean> {
  const record = await prisma.$queryRaw(
    `SELECT EXISTS (SELECT 1 FROM "${tableName}" WHERE "${columnName}" = $1) as "exists"`,
    value
  );
  return record.exists;
}
