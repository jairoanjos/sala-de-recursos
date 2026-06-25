import { DataSource } from 'typeorm';
import { Escola } from './escola.entity';
import { DATABASE_SOURCE } from '../config/constants/database-source';

export const escolaProviders = [
  {
    provide: 'ESCOLA_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Escola),
    inject: [DATABASE_SOURCE],
  },
];