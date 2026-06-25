import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Redirect,
  Render
} from '@nestjs/common';

import { ProfessorService } from './professor.service';

@Controller('professor')
export class ProfessorController {

  constructor(
    private readonly professorService: ProfessorService,
  ) {}

  @Get()
  @Render('professor/inicial')
  async inicial(): Promise<object> {

    const professores = await this.professorService.findAll();

    return {
      titulo: 'Consulta de Professores',
      professores,
    };
  }

  @Get('criar')
  @Render('professor/formulario')
  criar() {

    return {
      titulo: 'Novo Professor',
      professor: {},
    };
  }

  @Post('criar')
  @Redirect('/professor')
  async salvar(@Body() professor: any) {

    await this.professorService.create(professor);

  }

  @Get(':id/excluir')
  @Redirect('/professor')
  async excluir(@Param('id') id: number) {

    await this.professorService.remove(id);

  }

}