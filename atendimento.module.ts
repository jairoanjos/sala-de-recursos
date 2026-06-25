import { Module, forwardRef } from '@nestjs/common';
import { DatabaseModule } from '../config/constants/database/database.module';

import { AtendimentoController } from './atendimento.controller';
import { AtendimentoService } from './atendimento.service';
import { atendimentoProviders } from './atendimento.providers';

import { AlunoModule } from './aluno.module';
import { ProfessorModule } from './professor.module';
import { ProfissionalModule } from './profissional.module';
import { CidModule } from './cid.module';


@Module({
  imports: [
    DatabaseModule,
    forwardRef(() => AlunoModule),
    ProfessorModule,
    ProfissionalModule,
    CidModule,
  ],
  controllers: [AtendimentoController],
  providers: [
    AtendimentoService,
    ...atendimentoProviders,
  ],
  exports: [AtendimentoService], // IMPORTANTE
})
export class AtendimentoModule {}