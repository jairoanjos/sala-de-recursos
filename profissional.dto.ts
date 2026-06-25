import { IsEmail, IsNotEmpty, IsString} from 'class-validator';

export class CreateProfissionalDto {

  @IsNotEmpty()
  @IsString()
  nome!: string;

  @IsNotEmpty()
  @IsString()
  especialidade!: string;

  @IsNotEmpty()
  @IsString()
  registro!: string;

  @IsString()
  telefone!: string;

  @IsEmail()
  email!: string;
}