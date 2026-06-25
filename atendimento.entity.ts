import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn} from 'typeorm';
import { Aluno } from './aluno.entity';
import { Professor } from './professor.entity';
import { Profissional } from './profissional.entity';
import { Cid } from './cid.entity';

@Entity('atendimento')
export class Atendimento {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  alunoId!: number;

  @ManyToOne(() => Aluno)
  @JoinColumn({ name: 'alunoId' })
  aluno!: Aluno;

  @Column()
  professorId!: number;

  @ManyToOne(() => Professor)
  @JoinColumn({ name: 'professorId' })
  professor!: Professor;

  @Column()
  profissionalId!: number;

  @ManyToOne(() => Profissional)
  @JoinColumn({ name: 'profissionalId' })
  profissional!: Profissional;

  @Column()
  cidId!: number;

  @ManyToOne(() => Cid)
  @JoinColumn({ name: 'cidId' })
  cid!: Cid;

  @Column({
  type: 'date',
  nullable: true,
  })
  dataAtendimento!: Date; 

  @Column()
  horario!: string;

  @Column('text')
  descricao!: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  observacoes!: string;
}