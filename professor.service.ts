import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Professor } from './professor.entity';

@Injectable()
export class ProfessorService {
  constructor(
    @Inject('PROFESSOR_REPOSITORY')
    private professorRepository: Repository<Professor>,
  ) {}

  async findAll(): Promise<Professor[]> {
    return this.professorRepository.find();
  }

  async create(professor: Partial<Professor>) {
    return this.professorRepository.save(professor);
  }

  async findOne(id: number) {
    return this.professorRepository.findOneBy({ id });
  }

  async remove(id: number) {
    return this.professorRepository.delete(id);
  }
}