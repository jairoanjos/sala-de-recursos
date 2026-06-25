import { Module } from '@nestjs/common';
import { DatabaseModule } from '../config/constants/database/database.module';
import { ProfissionalController } from './profissional.controller';
import { ProfissionalService } from './profissional.service';
import { profissionalProviders } from './profissional.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [ProfissionalController],
  providers: [
    ProfissionalService,
    ...profissionalProviders,
  ],
  exports: [ProfissionalService],
})
export class ProfissionalModule {}