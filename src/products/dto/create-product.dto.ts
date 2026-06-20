import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: "Nom bo'sh bo'lmasin" })
  @MinLength(2, { message: "Kamida 2 ta harf bo'lsin" })
  name: string;

  @IsString()
  @IsNotEmpty()
  slug: string;

  @IsNumber()
  @IsPositive({ message: "Narx 0 dan katta bo'lishi kerak" })
  price: number;

  @IsInt()
  @Min(0, { message: "Qoldiq manfiy bo'lishi mumkin emas" })
  stock: number;

  @IsInt()
  @IsNotEmpty()
  categoryId: number;
}
