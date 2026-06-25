import { Column, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('professor')
export class Professor {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column()
  cpf!: string;

  @Column({ nullable: true })
  telefone!: string;

  @Column({ nullable: true })
  email!: string;

  @Column({ nullable: true })
  especialidade!: string;
}