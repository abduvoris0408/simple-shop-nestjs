import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  findByEmail(email: string) {
    return this.usersRepository.findOneBy({ email });
  }

  findById(id: number) {
    return this.usersRepository.findOneBy({ id });
  }

  create(data: {
    fullName: string;
    email: string;
    password: string;
    phone?: string;
  }) {
    const user = this.usersRepository.create(data);
    return this.usersRepository.save(user);
  }

  async update(id: number, data: { fullName?: string; phone?: string }) {
    await this.usersRepository.update(id, data);
    return this.findById(id);
  }
}
