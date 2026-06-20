import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoriesService } from '../categories/categories.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    private readonly categoriesService: CategoriesService,
  ) {}

  findAll(categoryId?: number) {
    return this.productsRepository.find({
      where: categoryId ? { category: { id: categoryId } } : {},
      relations: { category: true },
    });
  }

  async findOne(id: number) {
    const product = await this.productsRepository.findOne({
      where: { id },
      relations: { category: true },
    });
    if (!product) {
      throw new NotFoundException(`Mahsulot #${id} topilmadi`);
    }
    return product;
  }

  async create(dto: CreateProductDto) {
    const category = await this.categoriesService.findOne(dto.categoryId);

    const exists = await this.productsRepository.findOneBy({
      slug: dto.slug,
    });
    if (exists) {
      throw new ConflictException(`"${dto.slug}" slug allaqachon bor`);
    }

    const product = this.productsRepository.create({
      name: dto.name,
      slug: dto.slug,
      price: dto.price,
      stock: dto.stock,
      category,
    });

    return this.productsRepository.save(product);
  }

  async update(id: number, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    const { categoryId, ...rest } = dto;

    if (categoryId !== undefined) {
      product.category = await this.categoriesService.findOne(categoryId);
    }

    Object.assign(product, rest);
    await this.productsRepository.save(product);
    return this.findOne(id);
  }

  async remove(id: number) {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
    return { message: `Mahsulot #${id} o'chirildi` };
  }
}
