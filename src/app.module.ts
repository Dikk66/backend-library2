import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { BooksModule } from './books/books.module';
import { BorrowModule } from './borrow/borrow.module';

@Module({
  imports: [
    AuthModule,
    BooksModule,
    BorrowModule, // ⬅️ WAJIB ADA
  ],
})
export class AppModule {}
