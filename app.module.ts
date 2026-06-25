import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { DatabaseModule } from './config/constants/database/database.module';

import { AuthModule } from './modules/auth/auth.module';
import { DashboardModule } from './modules/dashboard.module';

import { AlunoModule } from './modules/aluno.module';
import { ProfessorModule } from './modules/professor.module';
import { EscolaModule } from './modules/escola.module';
import { ProfissionalModule } from './modules/profissional.module';
import { CidModule } from './modules/cid.module';
import { AtendimentoModule } from './modules/atendimento.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    DatabaseModule,

    AuthModule,
    DashboardModule,

    AlunoModule,
    ProfessorModule,
    EscolaModule,
    ProfissionalModule,
    CidModule,
    AtendimentoModule,
  ],

  controllers: [
    AppController,
  ],

  providers: [
    AppService,
  ],
})
export class AppModule {}