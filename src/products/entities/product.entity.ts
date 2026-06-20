import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column('float')
  price: number;

  @Column({ default: 0 })
  stock: number;

  @ManyToOne(() => Category, { onDelete: 'RESTRICT' })
  category: Category;
}
