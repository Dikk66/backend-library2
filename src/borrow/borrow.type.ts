export interface Borrow {
  id: number;
  bookId: number;
  userId: number;
  borrowDate: Date;
  returnDate?: Date;
}
