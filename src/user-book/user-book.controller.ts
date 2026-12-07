import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { UserBookService } from './user-book.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { AuthenticatedRequest } from '../auth/jwt-auth.guard';
import { ForbiddenException } from '@nestjs/common';

@Controller('user-book')
export class UserBookController {

    constructor(private readonly userBookService: UserBookService) {}

    @Post('favorite/:bookId')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    markAsFavorite(@Param('bookId') bookId: number, @Req() request: AuthenticatedRequest) {
        const userId = request.user.sub;
        return this.userBookService.markAsFavorite(userId, bookId);
    }

    @Post('not-favorite/:bookId')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    markAsNotFavorite(@Param('bookId') bookId: number, @Req() request: AuthenticatedRequest) {
        const userId = request.user.sub;
        return this.userBookService.markAsNotFavorite(userId, bookId);
    }

    @Get('favorite')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    findFavoriteBooks(@Req() request: AuthenticatedRequest) {
        const userId = request.user.sub;
        return this.userBookService.findFavoriteBooks(userId);
    }

    @Get("count")
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    countUserBooks(@Req() request: AuthenticatedRequest) {
        const userId = request.user.sub;
        return this.userBookService.countUserBook(userId);
    }

    @Get('is-favorite/:userId')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    isFavoriteBook(@Param('userId') userId: number, @Req() request: AuthenticatedRequest) {
        if (request.user.sub !== userId) {
              throw new ForbiddenException('You can only view your own account');
            }
        return this.userBookService.findFavoriteBooks(userId);
    }

    @Post('add-book-with-note/:bookId')
    @ApiBearerAuth()
    @ApiBody({
        schema: {
            type: 'object',
            required: ['note'],
            properties: {
            note: { type: 'string', example: 'أول ملاحظة على الكتاب' },
            },
        },
    })
    @UseGuards(JwtAuthGuard)
    addBookWithFirstNote(@Param('bookId', new ParseIntPipe()) bookId: number, 
                         @Req() request: AuthenticatedRequest,
                         @Body('note') note: string) {
        const userId = request.user.sub;

        return this.userBookService.addBookWithFirstNote(userId, bookId, note);
    }
}
