import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserBookService {
  constructor(private readonly prisma: PrismaService) {}

 async markAsFavorite(userId: number, bookId: number) {
  const where = { userId_bookId: { userId, bookId } };
  const existing = await this.prisma.userBook.findUnique({ where });

  if (existing?.isFavorite) {
    return "Book is already marked as favorite";
  }

  return this.prisma.userBook.upsert({
    where,
    update: { isFavorite: true },
    create: { userId, bookId, isFavorite: true },
  });
}

  async markAsNotFavorite(userId: number, bookId: number) {
    const where = { userId_bookId: { userId, bookId } };
    const existing = await this.prisma.userBook.findUnique({ where });

  if (!existing?.isFavorite) {
    return "Book is not in your favorite";
  }

    return this.prisma.userBook.update({
      where: {
        userId_bookId: {
          userId: userId,
          bookId: bookId,
        },
      },
      data: {
        isFavorite: false,
      },
    });
  }
  findFavoriteBooks(userId: number) {
    return this.prisma.userBook.findMany({
      where: {
        userId: userId,
        isFavorite: true,
      },
      include: {
        book: true,
      },
    });
  }


  }
