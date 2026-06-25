import { Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Atendimento } from './atendimento.entity';

@Injectable()
export class AtendimentoService {
  constructor(
    @Inject('ATENDIMENTO_REPOSITORY')
    private atendimentoRepository: Repository<Atendimento>,
  ) {}

  async findAll(): Promise<Atendimento[]> {
    return this.atendimentoRepository.find({
      relations: {
        aluno: true,
        professor: true,
        profissional: true,
        cid: true,
      },
    });
  }

  async create(atendimento: Partial<Atendimento>) {
    return this.atendimentoRepository.save(atendimento);
  }

  async update(
  id: number,
  dados: Partial<Atendimento>,
  ) {
  return this.atendimentoRepository.update(
    id,
    dados,
  );
  }

  async findOne(id: number) {
    return this.atendimentoRepository.findOne({
      where: { id },
      relations: {
        aluno: true,
        professor: true,
        profissional: true,
        cid: true,
      },
    });
  }

  async remove(id: number) {
  return this.atendimentoRepository.delete(id);
}

async removeByAluno(alunoId: number) {
  return this.atendimentoRepository.delete({
    alunoId,
  });
}

}