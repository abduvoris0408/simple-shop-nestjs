import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: "Nom bo'sh bo'lmasin" })
  @MinLength(2, { message: "Kamida 2 ta harf bo'lsin" })
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;
}
