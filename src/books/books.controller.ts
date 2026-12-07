import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseInterceptors,
  UseGuards,
  HttpCode,
  HttpStatus,
  DefaultValuePipe,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/book.dto.create';
import { UpdateBookDto } from './dto/book.dto.update';
import { PositiveIdPipe } from '../common/pipes/positive-id.pipe';
import { RequestTimingInterceptor } from '../common/interceptors/request-timing.interceptors';
import { BooksWriteGuard } from '../common/guards/books-write.guard';
import { UserAgent } from '../common/decorators/user-agent.decorator';
import { ApiNoContentResponse, ApiQuery} from '@nestjs/swagger';
import { Query } from '@nestjs/common';

@Controller('books')
@UseInterceptors(RequestTimingInterceptor)
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @UseGuards(BooksWriteGuard)
  create(@Body() book: CreateBookDto) {
    return this.booksService.create(book);
  }

  @Get()
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findAll(@UserAgent() userAgent: string, 
          @Query('page', new DefaultValuePipe(1), new ParseIntPipe({ optional: true })) page?: number, 
          @Query('limit', new DefaultValuePipe(10), new ParseIntPipe({ optional: true })) limit?: number  ) {
    console.log(`Client: ${userAgent}`);
    return this.booksService.findAll({ page, limit });
  }

   @Get('search')
   @ApiQuery({ name: 'name', required: false, type: String })
   @ApiQuery({ name: 'author', required: false, type: String })
   @ApiQuery({ name: 'year', required: false, type: Number })
  findBookByAuthor(
    @Query('author') author?: string,
    @Query('name') name?: string,
    @Query('year', new ParseIntPipe({ optional: true })) year?: number,
  ) {
  return this.booksService.findBookByAuthor(author, name, year);
  }

 @Get('stats')
  async getBooksStatsGroupByAuthor() {
    return this.booksService.getBooksStatsGroupByAuthor();
  }

  @Get(':id')
  findOne(@UserAgent() userAgent: string, @Param('id', ParseIntPipe, PositiveIdPipe) id: number) {
  console.log(`Client: ${userAgent}`);
    return this.booksService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(BooksWriteGuard)
  update(@Param('id', ParseIntPipe, PositiveIdPipe) id: number, @Body() book: UpdateBookDto) {
    return this.booksService.update(id, book);
  }

  @Delete(':id')
  @UseGuards(BooksWriteGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Book deleted successfully' })
  async remove(@Param('id', ParseIntPipe, PositiveIdPipe) id: number):Promise<void> {
  await this.booksService.remove(id);
  }

}
