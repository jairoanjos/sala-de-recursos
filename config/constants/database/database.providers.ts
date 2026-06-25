import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { DATABASE_SOURCE } from '../database-source';

const toBoolean = (value: string | undefined, fallback: boolean): boolean => {
  if (value === undefined) return fallback;
  return ['true', '1', 'yes', 'on'].includes(value.toLowerCase());
};

export const databaseProviders = [
  {
    provide: DATABASE_SOURCE,
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
  console.log('Conectando ao banco...');

  const dataSource = new DataSource({
    type: 'mysql',
    host: configService.get<string>('DB_HOST', 'localhost'),
    port: Number(configService.get<string>('DB_PORT', '3306')),
    username: configService.get<string>('DB_USERNAME', 'root'),
    password: configService.get<string>('DB_PASSWORD', 'root'),
    database: configService.get<string>('DB_NAME', 'sala_recursos3'),
    entities: [__dirname + '/../../../**/*.entity{.ts,.js}'],
    synchronize: true,
    logging: true,
  });

    console.log('Inicializando DataSource...');

    await dataSource.initialize();

    console.log('Banco conectado!');

    return dataSource;
    },
  },
];
