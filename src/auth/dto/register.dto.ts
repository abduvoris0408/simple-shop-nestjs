import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(2, { message: "Kamida 2 ta harf bo'lsin" })
  fullName: string;

  @IsEmail({}, { message: "Email noto'g'ri formatda" })
  email: string;

  @IsString()
  @MinLength(6, { message: "Parol kamida 6 ta belgidan iborat bo'lsin" })
  password: string;

  @IsString()
  @IsOptional()
  phone?: string;
}
