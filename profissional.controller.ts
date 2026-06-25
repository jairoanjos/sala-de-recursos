import { Body, Controller, Get, Param, Post, Redirect, Render} from '@nestjs/common';
import { ProfissionalService } from './profissional.service';

@Controller('profissional')
export class ProfissionalController {
  constructor(
    private readonly profissionalService: ProfissionalService,
  ) {}

  @Get()
  @Render('profissional/inicial')
  async inicial() {
    const profissionais = await this.profissionalService.findAll();

    return {
      titulo: 'Consulta de Profissionais',
      profissionais,
    };
  }

  @Get('criar')
  @Render('profissional/formulario')
  criar() {
    return {
      titulo: 'Novo Profissional',
      profissional: {},
    };
  }

  @Post('criar')
  @Redirect('/profissional')
  async salvar(@Body() profissional: any) {
    await this.profissionalService.create(profissional);
  }

  @Get(':id/editar')
  @Render('profissional/formulario')
  async editar(@Param('id') id: number) {
    const profissional = await this.profissionalService.findOne(id);

    return {
      titulo: 'Editar Profissional',
      profissional,
    };
  }

  @Get(':id/excluir')
  @Redirect('/profissional')
  async excluir(@Param('id') id: number) {
    await this.profissionalService.remove(id);
  }
}