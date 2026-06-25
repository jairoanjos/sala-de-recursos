import { Column, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('profissional')
export class Profissional {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  especialidade!: string;

  @Column()
  registro!: string;

  @Column({ nullable: true })
  telefone!: string;

  @Column({ nullable: true })
  email!: string;
}