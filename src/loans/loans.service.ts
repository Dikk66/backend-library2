import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BorrowLoanDto } from './dto/borrow-loan.dto';

@Injectable()
export class LoansService {
  constructor(private prisma: PrismaService) {}

  async borrow(dto: BorrowLoanDto) {
    const member = await this.prisma.member.findUnique({
      where: { id: dto.memberId },
    });

    if (!member) {
      throw new NotFoundException('Member not found');
    }

    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const activeLoan = await this.prisma.loan.findFirst({
    where: {
    bookId: dto.bookId,
    returnedAt: null,
},
    });

    if (activeLoan) {
      throw new BadRequestException('Book is already borrowed');
    }

    return this.prisma.loan.create({
      data: {
        memberId: dto.memberId,
        bookId: dto.bookId,
      },
    });
  }

  async returnBook(id: number) {
    const loan = await this.prisma.loan.findUnique({
      where: { id },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found');
    }

    if (loan.returnedAt) {
      throw new BadRequestException('Book already returned');
    }

    return this.prisma.loan.update({
      where: { id },
      data: {
        returnedAt: new Date(),
      },
    });
  }

  findAll() {
    return this.prisma.loan.findMany({
      include: {
        member: true,
        book: true,
      },
    });
  }
}
