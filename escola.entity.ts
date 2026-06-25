import { Column, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('escola')
export class Escola {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  endereco!: string;

  @Column({ nullable: true })
  telefone!: string;

  @Column({ nullable: true })
  diretor!: string;
}