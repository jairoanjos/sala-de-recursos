import { Body, Controller, Get, Param, Post, Redirect, Render} from '@nestjs/common';
import { CidService } from './cid.service';

@Controller('cid')
export class CidController {
  constructor(
    private readonly cidService: CidService,
  ) {}

  @Get()
  @Render('cid/inicial')
  async inicial(): Promise<object> {
    const cids = await this.cidService.findAll();

    return {
      titulo: 'Consulta de CIDs',
      cids,
    };
  }

  @Get('criar')
  @Render('cid/formulario')
  criar() {
    return {
      titulo: 'Novo CID',
      cid: {},
    };
  }

  @Post('criar')
  @Redirect('/cid')
  async salvar(@Body() cid: any) {
    await this.cidService.create(cid);
  }

  @Get(':id/editar')
  @Render('cid/formulario')
  async editar(@Param('id') id: number) {
    return {
      titulo: 'Editar CID',
      cid: await this.cidService.findOne(id),
    };
  }

  @Post(':id/editar')
  @Redirect('/cid')
  async atualizar(
    @Param('id') id: number,
    @Body() cid: any,
  ) {
    await this.cidService.create({
      id,
      ...cid,
    });
  }

  @Get(':id/excluir')
  @Render('cid/remover')
  async excluir(@Param('id') id: number) {
    return {
      titulo: 'Excluir CID',
      cid: await this.cidService.findOne(id),
    };
  }

  @Post(':id/excluir')
  @Redirect('/cid')
  async remover(@Param('id') id: number) {
    await this.cidService.remove(id);
  }
}