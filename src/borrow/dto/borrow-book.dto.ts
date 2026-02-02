import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class BorrowBookDto {
  @ApiProperty({
    example: 1,
    description: 'ID buku yang dipinjam',
  })
  @IsInt()
  @IsPositive()
  bookId: number;

  @ApiProperty({
    example: 10,
    description: 'ID user yang meminjam',
  })
  @IsInt()
  @IsPositive()
  userId: number;
}
