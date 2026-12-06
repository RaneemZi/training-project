import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNoteDto } from './dto/note.dto.create';
import { UpdateNoteDto } from './dto/note.dto.update';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  create(userBookId: number, dto: CreateNoteDto) {
    return this.prisma.note.create({
      data: {
        note: dto.note,
        userBook: { connect: { id: userBookId } },
      },
    });
  }

  findAll() {
    return this.prisma.note.findMany({
      orderBy:{ id: 'asc'},
    });
  }

  async findOne(id: number) {
    const note = await this.prisma.note.findUnique({
      where: { id },
    });

    if (!note) {
      throw new NotFoundException('Note With ID ' + id + ' Not Found');
    }
    return note;
  }

   update(id: number, note: UpdateNoteDto) {
   return this.prisma.note.update({
      where: { id },
      data: note,
    });

  }

  async remove(id: number) {
    await this.prisma.note.delete({
      where: { id },
    });

    return 'The Note Has Been Deleted';
  }
}
