import { Body, Controller, Get, Param, Post, Redirect, Render} from '@nestjs/common';
import { EscolaService } from './escola.service';

@Controller('escola')
export class EscolaController {

  constructor(
    private readonly escolaService: EscolaService,
  ) {}

  @Get()
  @Render('escola/inicial')
  async inicial(): Promise<object> {

    const escolas = await this.escolaService.findAll();

    return {
      titulo: 'Consulta de Escolas',
      escolas,
    };
  }

  @Get('criar')
  @Render('escola/formulario')
  criar() {
    return {
      titulo: 'Nova Escola',
      escola: {},
    };
  }

  @Post('criar')
  @Redirect('/escola')
  async salvar(@Body() escola: any) {
    await this.escolaService.create(escola);
  }

  @Get(':id/editar')
  @Render('escola/formulario')
  async editar(@Param('id') id: number) {

    return {
      titulo: 'Editar Escola',
      escola: await this.escolaService.findOne(id),
    };
  }

  @Post(':id/editar')
  @Redirect('/escola')
  async atualizar(
    @Param('id') id: number,
    @Body() escola: any,
  ) {

    await this.escolaService.create({
      id,
      ...escola,
    });
  }

  @Get(':id/excluir')
  @Render('escola/remover')
  async excluir(@Param('id') id: number) {

    return {
      titulo: 'Excluir Escola',
      escola: await this.escolaService.findOne(id),
    };
  }

  @Post(':id/excluir')
  @Redirect('/escola')
  async remover(@Param('id') id: number) {

    await this.escolaService.remove(id);
  }

}