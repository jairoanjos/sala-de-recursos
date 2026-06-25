import { IsEmail, IsNotEmpty, IsString} from 'class-validator';

export class CreateProfessorDto {

  @IsNotEmpty()
  @IsString()
  nome!: string;

  @IsNotEmpty()
  @IsString()
  cpf!: string;

  @IsString()
  telefone!: string;

  @IsEmail()
  email!: string;

  @IsString()
  especialidade!: string;
}