import { Controller, Post, Body, Get, Patch, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BorrowService } from './borrow.service';
import { BorrowBookDto } from './dto/borrow-book.dto';

@ApiTags('Borrow')
@Controller('borrow')
export class BorrowController {
  constructor(private readonly borrowService: BorrowService) {}

  @Post()
  @ApiOperation({ summary: 'Peminjaman buku' })
  borrowBook(@Body() dto: BorrowBookDto) {
    return this.borrowService.borrowBook(dto);
  }

  @Patch(':id/return')
  @ApiOperation({ summary: 'Pengembalian buku' })
  returnBook(@Param('id') id: string) {
    return this.borrowService.returnBook(Number(id));
  }

  @Get()
  @ApiOperation({ summary: 'Lihat semua peminjaman' })
  findAll() {
    return this.borrowService.findAll();
  }
}
