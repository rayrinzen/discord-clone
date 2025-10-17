import { PrismaClient } from "@prisma/client";

// Объявляем глобальную переменную для Prisma, чтобы при Hot Reload не создавать новый экземпляр
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// Если Prisma уже существует (например, после Hot Reload), используем его
export const db = globalThis.prisma || new PrismaClient();

// Присваиваем глобально в режиме разработки
if (process.env.NODE_ENV !== "production") globalThis.prisma = db;
