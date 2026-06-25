import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Aluno } from './aluno.entity';

@Injectable()
export class AlunoService {
  constructor(
    @Inject('ALUNO_REPOSITORY')
    private alunoRepository: Repository<Aluno>,
  ) {}

  async findAll(): Promise<Aluno[]> {
    return this.alunoRepository.find();
  }

  async create(aluno: Partial<Aluno>) {
    return this.alunoRepository.save(aluno);
  }

  async findOne(id: number) {
    return this.alunoRepository.findOneBy({ id });
  }

  async remove(id: number) {
    return this.alunoRepository.delete(id);
  }
}