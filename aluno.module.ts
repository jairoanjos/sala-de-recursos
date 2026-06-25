import { DatabaseModule } from '../config/constants/database/database.module';
import { AlunoController } from './aluno.controller';
import { AlunoService } from './aluno.service';
import { alunoProviders } from './aluno.providers';
import { EscolaModule } from './escola.module';
import { ProfessorModule } from './professor.module';
import { CidModule } from './cid.module';
import { Module, forwardRef } from '@nestjs/common';
import { AtendimentoModule } from './atendimento.module';

@Module({
  imports: [
    DatabaseModule,
    EscolaModule,
    ProfessorModule,
    CidModule,
    forwardRef(() => AtendimentoModule),
  ],
  controllers: [AlunoController],
  providers: [
    AlunoService,
    ...alunoProviders,
  ],
  exports: [AlunoService],
})
export class AlunoModule {}