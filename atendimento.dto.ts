import {IsDateString, IsNotEmpty, IsNumber, IsString} from 'class-validator';

export class CreateAtendimentoDto {

  @IsNumber()
  alunoId!: number;

  @IsNumber()
  professorId!: number;

  @IsNumber()
  profissionalId!: number;

  @IsNumber()
  cidId!: number;

  @IsNotEmpty()
  @IsDateString()
  dataAtendimento!: string;

  @IsNotEmpty()
  @IsString()
  horario!: string;

  @IsNotEmpty()
  @IsString()
  descricao!: string;

  @IsString()
  observacoes!: string;
}