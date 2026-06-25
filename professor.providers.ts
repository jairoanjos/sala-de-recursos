import { DataSource } from 'typeorm';
import { Professor } from './professor.entity';
import { DATABASE_SOURCE } from '../config/constants/database-source';

export const professorProviders = [
  {
    provide: 'PROFESSOR_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Professor),
    inject: [DATABASE_SOURCE],
  },
];