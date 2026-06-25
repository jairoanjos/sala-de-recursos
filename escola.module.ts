import { Module } from '@nestjs/common';
import { DatabaseModule } from '../config/constants/database/database.module';
import { EscolaController } from './escola.controller';
import { EscolaService } from './escola.service';
import { escolaProviders } from './escola.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [EscolaController],
  providers: [
    EscolaService,
    ...escolaProviders,
  ],
  exports: [EscolaService], // <- adicionar
})
export class EscolaModule {}