import { IsEmail, IsInt, IsNotEmpty, IsString, Min } from 
'class-validator';

export class CreateMemberDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsInt()
  @Min(1)
  age: number;
}

