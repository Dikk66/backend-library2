import { Controller, Post, Patch, Get, Body, Param } from '@nestjs/common';
import { LoansService } from './loans.service';
import { BorrowLoanDto } from './dto/borrow-loan.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Loans')
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Post('borrow')
  @ApiOperation({ summary: 'Pinjam buku' })
  borrow(@Body() dto: BorrowLoanDto) {
    return this.loansService.borrow(dto);
  }

  @Patch('return/:id')
  @ApiOperation({ summary: 'Kembalikan buku' })
  returnBook(@Param('id') id: string) {
    return this.loansService.returnBook(+id);
  }

  @Get()
  @ApiOperation({ summary: 'Lihat semua peminjaman' })
  findAll() {
    return this.loansService.findAll();
  }
}
