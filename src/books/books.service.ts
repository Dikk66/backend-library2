import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './book.type';

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private nextId = 1;

  // CREATE
  create(dto: CreateBookDto): Book {
    const book: Book = {
      id: this.nextId++,
      title: dto.title,
      author: dto.author,
      year: dto.year,
    };

    this.books.push(book);
    return book;
  }

  // READ ALL
  findAll(): Book[] {
    return this.books;
  }

  // READ ONE
  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return book;
  }

  // UPDATE
  update(id: number, dto: UpdateBookDto): Book {
    const book = this.findOne(id);

    if (dto.title !== undefined) {
      book.title = dto.title;
    }

    if (dto.author !== undefined) {
      book.author = dto.author;
    }

    if (dto.year !== undefined) {
      book.year = dto.year;
    }

    return book;
  }

  // DELETE
  remove(id: number): void {
    const index = this.books.findIndex((b) => b.id === id);

    if (index === -1) {
      throw new NotFoundException('Book not found');
    }

    this.books.splice(index, 1);
  }
}
