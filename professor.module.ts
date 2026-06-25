import { Module } from '@nestjs/common';
import { DatabaseModule } from '../config/constants/database/database.module';
import { ProfessorController } from './professor.controller';
import { ProfessorService } from './professor.service';
import { professorProviders } from './professor.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [ProfessorController],
  providers: [
    ProfessorService,
    ...professorProviders,
  ],
  exports: [ProfessorService],
})
export class ProfessorModule {}