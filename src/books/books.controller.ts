import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';

@ApiTags('Books')
@ApiBearerAuth()
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({ summary: 'Menampilkan semua buku' })
  findAll() {
    return this.booksService.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Menambahkan buku' })
  create(@Body() dto: CreateBookDto) {
    return this.booksService.create(dto);
  }
}
