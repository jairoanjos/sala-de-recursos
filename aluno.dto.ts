import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';

export class CreateAlunoDto {

  @IsNotEmpty()
  @IsString()
  nome!: string;

  @IsNotEmpty()
  @IsDateString()
  dataNascimento!: string;

  @IsNotEmpty()
  @IsNumber()
  escolaId!: number;

  @IsNotEmpty()
  @IsNumber()
  professorId!: number;

  @IsNotEmpty()
  @IsNumber()
  cidId!: number;

  @IsString()
  observacoes!: string;
}