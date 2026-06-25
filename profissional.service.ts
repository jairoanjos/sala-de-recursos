import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Profissional } from './profissional.entity';

@Injectable()
export class ProfissionalService {
  constructor(
    @Inject('PROFISSIONAL_REPOSITORY')
    private profissionalRepository: Repository<Profissional>,
  ) {}

  async findAll(): Promise<Profissional[]> {
    return this.profissionalRepository.find();
  }

  async create(profissional: Partial<Profissional>) {
    return this.profissionalRepository.save(profissional);
  }

  async findOne(id: number) {
    return this.profissionalRepository.findOneBy({ id });
  }

  async remove(id: number) {
    return this.profissionalRepository.delete(id);
  }
}