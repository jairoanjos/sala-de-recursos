import { IsNotEmpty, IsString} from 'class-validator';

export class CreateCidDto {

  @IsNotEmpty()
  @IsString()
  codigo!: string;

  @IsNotEmpty()
  @IsString()
  descricao!: string;
}