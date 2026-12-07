import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/book.dto.create';
import { UpdateBookDto } from './dto/book.dto.update';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  create(book: CreateBookDto) {
    return this.prisma.book.create({
      data: book,
    });
  }

  findAll({
  page = 1,
  limit = 10,
}: {
  page?: number;
  limit?: number;
} = {}) {
    return this.prisma.book.findMany({
      orderBy:{ id: 'asc'},
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
    });

    if (!book) {
      throw new NotFoundException('Book With ID ' + id + ' Not Found');
    }
    return book;
  }

  findBookByAuthor(author?: string, name?: string, year?: number) {
    return this.prisma.book.findMany({
      where: {
        name: {
          contains:name,
        },
        author: {
          contains: author,
        },
        year: {
          equals: year,
        }
      },
    });
  }

   update(id: number, book: UpdateBookDto) {
   return this.prisma.book.update({
      where: { id },
      data: book,
    });

  }

  async remove(id: number) {
    await this.prisma.book.delete({
      where: { id },
    });

    return 'The Book Has Been Deleted';
  }

    async getBooksStatsGroupByAuthor() {
    const [stats, byAuthor] = await Promise.all([
       this.prisma.book.aggregate({  
      _count: { _all: true },
      _min: { year: true },
      _max: { year: true },
    }),
     this.prisma.book.groupBy({
      by: ['author'],
      _count: { author: true },
      orderBy: { _count: { author: 'desc' } },
    }),
    ]);
    
    return { stats, byAuthor };

  }

}
