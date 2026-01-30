import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { Member } from './interfaces/member.interface';

@Injectable()
export class MembersService {
  private members: Member[] = [];
  private idCounter = 1;

  create(dto: CreateMemberDto): Member {
    const member: Member = {
      id: this.idCounter++,
      ...dto,
    };
    this.members.push(member);
    return member;
  }

  findAll(): Member[] {
    return this.members;
  }

  findOne(id: number): Member {
    const member = this.members.find((m) => m.id === id);
    if (!member) {
      throw new NotFoundException('Member not found');
    }
    return member;
  }

  update(id: number, dto: UpdateMemberDto): Member {
    const member = this.findOne(id);
    Object.assign(member, dto);
    return member;
  }

  remove(id: number) {
    const index = this.members.findIndex((m) => m.id === id);
    if (index === -1) {
      throw new NotFoundException('Member not found');
    }
    this.members.splice(index, 1);
    return { message: `Member with id ${id} deleted` };
  }
}
