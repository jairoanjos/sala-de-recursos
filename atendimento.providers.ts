import { DataSource } from 'typeorm';
import { Atendimento } from './atendimento.entity';
import { DATABASE_SOURCE } from '../config/constants/database-source';

export const atendimentoProviders = [
  {
    provide: 'ATENDIMENTO_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Atendimento),
    inject: [DATABASE_SOURCE],
  },
];