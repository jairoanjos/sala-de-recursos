import { DataSource } from 'typeorm';
import { Cid } from './cid.entity';
import { DATABASE_SOURCE } from '../config/constants/database-source';

export const cidProviders = [
  {
    provide: 'CID_REPOSITORY',
    useFactory: (dataSource: DataSource) =>
      dataSource.getRepository(Cid),
    inject: [DATABASE_SOURCE],
  },
];
