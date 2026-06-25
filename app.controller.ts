// import { Controller, Get, Render } from '@nestjs/common';
// import { AppService } from './app.service';

// @Controller()
// export class AppController {
//   constructor(private readonly appService: AppService) {}

//   @Get()
//   @Render('inicial')
//   getInicial(): object {

//     const modulos = [
//       { nome: 'Aluno', descricao: 'Cadastro e gerenciamento de alunos.' },
//       { nome: 'Professor', descricao: 'Cadastro dos professores responsáveis.' },
//       { nome: 'Escola', descricao: 'Cadastro das escolas vinculadas.' },
//       { nome: 'Profissional', descricao: 'Profissionais de apoio e acompanhamento.' },
//       { nome: 'CID', descricao: 'Classificação Internacional de Doenças.' },
//       { nome: 'Atendimento', descricao: 'Registro dos atendimentos realizados.' },
//     ];

//     return {
//       titulo: 'Sistema Sala de Recursos',
//       horaAgora: new Date().toLocaleString('pt-BR'),
//       listaModulos: modulos,
//     };
//   }

//   @Get('sobre')
//   @Render('sobre')
//   getSobre(): object {
//     return {
//       titulo: 'Sobre o Sistema Sala de Recursos',
//     };
//   }

//   @Get('login')
//   @Render('autenticacao/login')
//   login(): object {
//     return {
//       layout: false,
//     };
//   }
// }

import { Controller, Get, Redirect } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  @Redirect('/login')
  inicio() {
    return;
  }

}