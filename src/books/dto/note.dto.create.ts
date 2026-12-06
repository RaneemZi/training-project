import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import { Transform } from "class-transformer";

export class CreateNoteDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(200)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    note: string;
}