import { Body, Controller, Get, Param, Post, Redirect, Render} from '@nestjs/common';
import { AtendimentoService } from './atendimento.service';
import { AlunoService } from './aluno.service';
import { ProfessorService } from './professor.service';
import { ProfissionalService } from './profissional.service';
import { CidService } from './cid.service';

@Controller('atendimento')
export class AtendimentoController {

  constructor(
    private readonly atendimentoService: AtendimentoService,
    private readonly alunoService: AlunoService,
    private readonly professorService: ProfessorService,
    private readonly profissionalService: ProfissionalService,
    private readonly cidService: CidService,
) {}
  @Get()
  @Render('atendimento/inicial')
  async inicial(): Promise<object> {

    const atendimentos = await this.atendimentoService.findAll();

    return {
      titulo: 'Consulta de Atendimentos',
      atendimentos,
    };
  }

  @Get('criar')
@Render('atendimento/formulario')
async criar() {

  return {
    titulo: 'Novo Atendimento',
    atendimento: {},
    alunos: await this.alunoService.findAll(),
    professores: await this.professorService.findAll(),
    profissionais: await this.profissionalService.findAll(),
    cids: await this.cidService.findAll(),
  };

}

  @Post('criar')
  @Redirect('/atendimento')
  async salvar(@Body() atendimento: any) {

    await this.atendimentoService.create(atendimento);

  }

  @Get(':id/editar')
@Render('atendimento/formulario')
async editar(@Param('id') id: number) {

  return {
    titulo: 'Editar Atendimento',
    atendimento: await this.atendimentoService.findOne(id),
    alunos: await this.alunoService.findAll(),
    professores: await this.professorService.findAll(),
    profissionais: await this.profissionalService.findAll(),
    cids: await this.cidService.findAll(),
  };

}

  @Post(':id/editar')
@Redirect('/atendimento')
async atualizar(
  @Param('id') id: number,
  @Body() atendimento: any,
) {

  await this.atendimentoService.update(
    Number(id),
    atendimento,
  );

}

  @Get(':id/excluir')
  @Render('atendimento/remover')
  async excluir(@Param('id') id: number) {

    return {
      titulo: 'Excluir Atendimento',
      atendimento: await this.atendimentoService.findOne(id),
    };

  }

  @Post(':id/excluir')
  @Redirect('/atendimento')
  async remover(@Param('id') id: number) {

    await this.atendimentoService.remove(id);

  }

}