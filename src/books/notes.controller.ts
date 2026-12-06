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
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/note.dto.create';
import { UpdateNoteDto } from './dto/note.dto.update';
import { PositiveIdPipe } from '../common/pipes/positive-id.pipe';
import { RequestTimingInterceptor } from '../common/interceptors/request-timing.interceptors';
import { UserAgent } from '../common/decorators/user-agent.decorator';
import { ApiNoContentResponse } from '@nestjs/swagger';

@Controller('notes')
@UseInterceptors(RequestTimingInterceptor)
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Post(':userBookId')
  create(@Body() note: CreateNoteDto, @Param('userBookId', ParseIntPipe, PositiveIdPipe) userBookId: number) {
    return this.notesService.create(userBookId, note);
  }

  @Get()
  findAll(@UserAgent() userAgent: string) {
    console.log(`Client: ${userAgent}`);
    return this.notesService.findAll();
  }

  @Get(':id')
  findOne(@UserAgent() userAgent: string, @Param('id', ParseIntPipe, PositiveIdPipe) id: number) {
  console.log(`Client: ${userAgent}`);
    return this.notesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe, PositiveIdPipe) id: number, @Body() note: UpdateNoteDto) {
    return this.notesService.update(id, note);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'Note deleted successfully' })
  async remove(@Param('id', ParseIntPipe, PositiveIdPipe) id: number):Promise<void> {
  await this.notesService.remove(id);
  }
}
