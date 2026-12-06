import { PartialType } from '@nestjs/swagger';
import { CreateNoteDto } from './note.dto.create';

export class UpdateNoteDto extends PartialType(CreateNoteDto, {
  skipNullProperties: false,
}) {}