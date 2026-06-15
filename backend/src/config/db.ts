import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

export let isDbConnected = false;

export async function checkDatabaseConnection() {
  try {
    await prisma.$connect();
    isDbConnected = true;
    console.log('✅ Connected to MySQL database successfully via Prisma.');
  } catch (error) {
    isDbConnected = false;
    console.warn('⚠️  MySQL Database connection failed. Backend will run in grace/fallback mode using in-memory mock storage.');
    console.error(error);
  }
}
