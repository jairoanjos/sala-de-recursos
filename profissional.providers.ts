import { DataSource } from 'typeorm';
import { Profissional } from './profissional.entity';
import { DATABASE_SOURCE } from '../config/constants/database-source';

export const profissionalProviders = [
  {
    provide: 'PROFISSIONAL_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Profissional),
    inject: [DATABASE_SOURCE],
  },
];