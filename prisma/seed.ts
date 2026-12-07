import * as argon2 from 'argon2';
import { PrismaService } from '../src/prisma/prisma.service';

async function main() {
  const prisma = new PrismaService();

  try {
    const { count } = await prisma.book.createMany({
      data: [
        { name: 'إيكادولي', author: 'حنان لاشين', year: 2017 },
        { name: 'أوبال', author: 'حنان لاشين', year: 2018 },
        { name: 'عزازيل', author: 'يوسف زيدان', year: 2008 },
      ],
    });
    const username = 'admin';
    const passwordHash = await argon2.hash('Password!1');

    await prisma.user.upsert({
      where: { username },
      update: {},
      create: {
        username,
        password: passwordHash,
      },
    });

console.log(`Seeded user: ${username}`);
    console.log(`Added ${count} books`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});