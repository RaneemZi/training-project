import { MiddlewareConsumer, Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { RequestIdMiddleware } from '../common/middleware/request-id.middleware';
import { NotesService } from './notes.service';
import { NotesController } from './notes.controller';
import { UserBookController } from '../user-book/user-book.controller';
import { UserBookService } from '../user-book/user-book.service';
import { AccessTokenModule } from '../access-token/access-token.module';

@Module({
  imports: [PrismaModule, AccessTokenModule],
  controllers: [BooksController, NotesController, UserBookController],
  providers: [BooksService, NotesService, UserBookService],
})
export class BooksModule {
   configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RequestIdMiddleware).forRoutes(BooksController);
  }
}
