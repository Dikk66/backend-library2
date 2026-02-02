import { Injectable, NotFoundException } from '@nestjs/common';
import { Borrow } from './borrow.type';
import { BorrowBookDto } from './dto/borrow-book.dto';

@Injectable()
export class BorrowService {
  private borrows: Borrow[] = [];
  private nextId = 1;

  // PINJAM BUKU
  borrowBook(dto: BorrowBookDto): Borrow {
    const borrow: Borrow = {
      id: this.nextId++,
      bookId: dto.bookId,
      userId: dto.userId,
      borrowDate: new Date(),
    };

    this.borrows.push(borrow);
    return borrow;
  }

  // KEMBALIKAN BUKU
  returnBook(id: number): Borrow {
    const borrow = this.borrows.find(b => b.id === id);

    if (!borrow) {
      throw new NotFoundException('Data peminjaman tidak ditemukan');
    }

    borrow.returnDate = new Date();
    return borrow;
  }

  // LIST SEMUA PEMINJAMAN
  findAll(): Borrow[] {
    return this.borrows;
  }
}
