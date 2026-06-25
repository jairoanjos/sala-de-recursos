import { DataSource } from 'typeorm';
import { Aluno } from './aluno.entity';
import { DATABASE_SOURCE } from '../config/constants/database-source';

export const alunoProviders = [
  {
    provide: 'ALUNO_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Aluno),
    inject: [DATABASE_SOURCE],
  },
];