import { Body, Controller, Get, Param, Post, Redirect,  Render} from '@nestjs/common';
import { Inject, forwardRef } from '@nestjs/common';
import { AlunoService } from './aluno.service';
import { EscolaService } from './escola.service';
import { ProfessorService } from './professor.service';
import { CidService } from './cid.service';
import { AtendimentoService } from './atendimento.service';

@Controller('aluno')
export class AlunoController {
  constructor(
    private readonly alunoService: AlunoService,
    private readonly escolaService: EscolaService,
    private readonly professorService: ProfessorService,
    private readonly cidService: CidService,
    @Inject(forwardRef(() => AtendimentoService))
    private readonly atendimentoService: AtendimentoService,
  ) {}

  // Listagem
  @Get()
  @Render('aluno/inicial')
  async inicial(): Promise<object> {
    const alunos = await this.alunoService.findAll();

    return {
      titulo: 'Consulta de Alunos',
      alunos,
    };
  }

  // Formulário de criação
  @Get('criar')
  @Render('aluno/formulario')
  async criar() {
    return {
    titulo: 'Novo Aluno', 
    aluno: {},
    escolas: await this.escolaService.findAll(),
    professores: await this.professorService.findAll(),
    cids: await this.cidService.findAll(),
  };
}

  // Salvar novo aluno
  @Post('criar')
@Redirect('/aluno')
async salvar(@Body() aluno: any) {

  console.log(aluno);

  await this.alunoService.create(aluno);
}

  // Formulário de edição
  @Get(':id/editar')
  @Render('aluno/formulario')
  async editar(@Param('id') id: number): Promise<object> {
    const aluno = await this.alunoService.findOne(id);
    const escolas = await this.escolaService.findAll();
    const professores = await this.professorService.findAll();
    const cids = await this.cidService.findAll();

    return {
      titulo: 'Editar Aluno',
      aluno,
      escolas,
      professores,
      cids,
    };
  }

  // Salvar edição
  @Post(':id/editar')
  @Redirect('/aluno')
  async atualizar(
    @Param('id') id: number,
    @Body() dados: any,
  ) {
    await this.alunoService.create({
      id,
      ...dados,
    });
  }

  // Tela de exclusão
 @Get(':id/excluir')
@Render('aluno/remover')
async excluir(@Param('id') id: number) {

  return {
    titulo: 'Excluir Aluno',
    aluno: await this.alunoService.findOne(id),
  };

}


// Confirmar exclusão
@Post(':id/excluir')
@Redirect('/aluno')
async remover(@Param('id') id: number) {

  await this.atendimentoService.removeByAluno(id);

  await this.alunoService.remove(id);

}
  
}

