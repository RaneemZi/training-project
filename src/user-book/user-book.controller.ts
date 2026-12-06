import { ApiBearerAuth } from '@nestjs/swagger';
import { Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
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

    @Get('is-favorite/:userId')
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    isFavoriteBook(@Param('userId') userId: number, @Req() request: AuthenticatedRequest) {
        if (request.user.sub !== userId) {
              throw new ForbiddenException('You can only view your own account');
            }
        return this.userBookService.findFavoriteBooks(userId);
    }
}
