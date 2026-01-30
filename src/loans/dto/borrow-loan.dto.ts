import { IsInt, Min } from 'class-validator';

export class BorrowLoanDto {
  @IsInt()
  @Min(1)
  memberId: number;

  @IsInt()
  @Min(1)
  bookId: number;
}
