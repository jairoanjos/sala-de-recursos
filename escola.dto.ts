import {IsNotEmpty, IsString} from 'class-validator';

export class CreateEscolaDto {

  @IsNotEmpty()
  @IsString()
  nome!: string;

  @IsNotEmpty()
  @IsString()
  endereco!: string;

  @IsString()
  telefone!: string;

  @IsString()
  diretor!: string;
}