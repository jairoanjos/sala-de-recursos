import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Escola } from './escola.entity';

@Injectable()
export class EscolaService {
  constructor(
    @Inject('ESCOLA_REPOSITORY')
    private escolaRepository: Repository<Escola>,
  ) {}

  async findAll(): Promise<Escola[]> {
    return this.escolaRepository.find();
  }

  async create(escola: Partial<Escola>) {
    return this.escolaRepository.save(escola);
  }

  async findOne(id: number) {
    return this.escolaRepository.findOneBy({ id });
  }

  async remove(id: number) {
    return this.escolaRepository.delete(id);
  }
}