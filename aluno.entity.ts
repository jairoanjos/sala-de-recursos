import { Entity, PrimaryGeneratedColumn, Column} from 'typeorm';

@Entity('aluno')
export class Aluno {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column({
  type: 'date',
  nullable: true,
  })
  dataNascimento!: Date;

  @Column()
  escolaId!: number;

  @Column()
  professorId!: number;

  @Column()
  cidId!: number;

  @Column({
    type: 'text',
    nullable: true,
  })
  observacoes!: string;
}